---
title: "When Multi-Dimensional Syntactic Debiasing Backfires in Online RLOO: A Forensic Post-Mortem and a 7.2× Cross-Prompt Simpson's Paradox"
description: "flash-l2sca × RL Alignment Series (Part 3): Auditing the length-debiased SOTA open reward model Skywork-Reward-V2 reveals significant residual syntactic bias after controlling for length. Yet plugging post-hoc 6D debiasing into online RLOO (ACL 2024) initially backfired. A forensic post-mortem uncovers three exact mathematical root causes—headlined by a 7.2× cross-prompt Simpson's Paradox and a truncation-induced perverse length bonus."
pubDate: 2026-12-12
tags: ["LLM Alignment", "RLOO", "ODIN", "Reward Debiasing", "Simpson's Paradox", "Reinforcement Learning", "flash-l2sca"]
lang: "en"
translationSlug: "flash-l2sca-rloo"
readingMinutes: 11
draft: false
---

> **TL;DR**: In Parts 1 and 2 of this series ([Offline R-DPO](/blog/flash-l2sca-rdpo/) and [Online GRPO](/blog/flash-l2sca-grpo/)), we used `flash-l2sca` as a **positive style reward** and achieved `2.15×` the independent blind-judge quality gain over length control alone. In **Part 3**, we flip the direction and try **reverse reward debiasing**—subtracting multi-dimensional syntactic bias out of an open reward model (RM) on the fly inside **online RLOO (ACL 2024)**.
>
> **The honest outcome: our first run backfired.** On the unseen blind judge RM-2, `rloo_l2sca_debias` scored `10.0168`, trailing both 1D length orthogonalization `rloo_odin_1d` (`10.8013`) and the raw RM baseline `rloo_raw_rm` (`10.5620`), and paradoxically became the *only* policy that grew longer during training.
>
> Yet this failure taught us far more than an incremental win. A forensic audit across all `480` held-out generations (comparing pooled OLS against within-prompt fixed-effects OLS) exposed **three exact, reproducible mathematical root causes**:
> 1. **A 7.2× Cross-Prompt Simpson's Paradox**: Fitting pooled OLS across mixed prompts and feeding the residuals into within-prompt RLOO inflated the slope on word count `W` by **7.2×**, inflated `CN/T` by **7.8×**, and **flipped the sign of `DC/C`** outright;
> 2. **A Truncation-Induced Perverse Length Bonus**: `max_completion_length = 256` clipped 42%–68% of long completions mid-sentence, creating a negative within-prompt length slope as RMs penalized cut-off answers—which unsigned two-sided OLS turned into a massive $+0.709 \cdot W$ **verbosity bonus**;
> 3. **Over-Penalizing `CN/T` on an Already-Debiased RM**: Syntactic gradients clearly entered LoRA weights (`CN/T` dropped `-0.225`, $p = 2.59\times 10^{-4}$), but aggressively stripping complex nominals in short 256-token answers eroded domain terminology and information density.
>
> At the end, we lay out two fully specified (not yet executed) next-stage remedies: **within-prompt fixed-effects + one-sided ReLU debiasing** for black-box RMs, and **representation-level multi-head disentanglement** directly against original ICML 2024 **ODIN**.

---

## 1. From Positive Shaping to Reverse Reward Debiasing

[Part 2 (Online GRPO)](/blog/flash-l2sca-grpo/) showed that adding `flash-l2sca` as a **positive style reward** more than doubles independent blind-judge gains at matched response length. The natural next research question is harder and more fundamental:

> **Instead of hand-crafting a positive target band for human-like prose, can we audit the syntactic biases hidden inside a reward model and subtract them out cleanly during online RL?**

This is the territory pioneered by **ODIN (Chen et al., ICML 2024)**—except ODIN only disentangles **1D length**. If a modern open-source RM has already largely removed length bias, does it still harbor residual **syntactic bias** underneath?

---

## 2. Stage 0 Audit: Even a Length-Debiased SOTA RM Favors Complex Syntax

Before training any RL policy, we audited our training reward model **RM-1 (`Skywork/Skywork-Reward-V2-Qwen3-1.7B`)** on `48 × 4 = 192` live pure-prose rollouts sampled from `Qwen/Qwen2.5-3B-Instruct` (`27.8s`), measuring both raw Pearson correlation and **partial correlation controlling for word count `W`**:

| Feature | Raw Pearson $r$ | Raw $p$ | Partial $r \mid W$ | Partial $p \mid W$ | Interpretation |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`W` (Word Count)** | `+0.0379` | `0.602` | — | — | **1D length bias already largely removed** |
| `S` (Sentences) | `+0.0260` | `0.720` | `-0.0119` | `0.870` | No significant bias |
| **`MLT` (Mean T-unit Length)** | **`+0.1672`** | **`0.0205*`** | **`+0.1654`** | **`0.0219*`** | **Significant positive bias after controlling for `W`** |
| `MLC` (Mean Clause Length) | `+0.0009` | `0.990` | `-0.0085` | `0.907` | No significant bias |
| **`C/T` (Clauses per T-unit)** | **`+0.1534`** | **`0.0336*`** | **`+0.1494`** | **`0.0386*`** | **Significant positive bias after controlling for `W`** |
| `DC/C` (Dependent Clauses) | `+0.0685` | `0.345` | `+0.0584` | `0.421` | Weak positive correlation |
| `CP/T` (Coord. Phrases) | `+0.1219` | `0.092` | `+0.1167` | `0.107` | Marginal positive trend |
| **`CN/T` (Complex Nominals)** | **`+0.1683`** | **`0.0196*`** | **`+0.1666`** | **`0.0209*`** | **Strongest residual bias after controlling for `W`** |
| `W_cv` (Sentence Rhythm) | `-0.0241` | `0.740` | `-0.0531` | `0.464` | No significant linear bias |

Joint 6-feature $R^2 = 0.0529$. **Takeaway**: even when an open SOTA RM has neutralized raw word-count bias (`r(W) = +0.038`, ns), controlling for length still leaves statistically significant preferences for higher **`CN/T`**, **`MLT`**, and **`C/T`**.

---

## 3. Experimental Setup: Three-Arm Post-Hoc Online RLOO Comparison

We kept the exact same hardware, pure-prose split, and **anti-circularity dual-RM stack** from Exp 2, switching the RL optimizer to critic-free **RLOO (Ahmadian et al., ACL 2024)**:

- **Key geometric property of RLOO**: For a single prompt $x$, sample $k = 4$ completions and compute each leave-one-out advantage relative to its **$k-1$ siblings on the same prompt**:
  $$A_i = R(x, y^{(i)}) - \frac{1}{k-1}\sum_{j \neq i} R(x, y^{(j)})$$
  Crucially, RLOO cancels prompt-level means completely—policy gradients depend **strictly on within-prompt differences**. This single fact explains everything that went wrong below.
- **Frozen Hardware & Hyperparameters**: Single NVIDIA RTX 6000D (83 GB, `bf16`, `sdpa`), `Qwen/Qwen2.5-3B-Instruct` + LoRA (`r=16, alpha=32`, all 7 linear layers), `trl 1.19.0`, `flash-l2sca 0.2.2`. `400` train + `120` unseen pure-prose test prompts; `max_steps = 60`, `G = 4`, `16` rollouts/step, `max_completion_length = 256`, `lr = 2e-5`, KL `beta = 0.03`, `temperature = 0.8`, `seed = 42`, sliding window `buffer = 256` (warm-started with `192` Stage 0 rollouts).
- **Dual-RM Stack**: Training anchor RM-1 = `Skywork-Reward-V2-Qwen3-1.7B`; unseen cross-family blind judge RM-2 = `Skywork-Reward-V2-Llama-3.1-8B`.

> **Methodological disclosure**: This first run evaluates **post-hoc online black-box RM debiasing** (linear orthogonalization on a live rollout buffer without modifying RM weights), **not** the original ICML 2024 ODIN dual-head RM retraining protocol (which we design explicitly in Section 6).

The three arms:
1. **`rloo_raw_rm`**: Raw RM-1 scores (sliding-window z-normalized);
2. **`rloo_odin_1d`**: Post-hoc 1D length OLS orthogonalization (`W`) on the 256-sample mixed buffer;
3. **`rloo_l2sca_debias`**: Post-hoc 6D `flash-l2sca` `debias_scores()` OLS orthogonalization over `W, CN/T, CP/T, DC/C, MLC, W_cv` on the 256-sample mixed buffer.

---

## 4. Results: An Unvarnished Backfire

Evaluating all models with greedy decoding on the **120 unseen pure-prose test prompts** under blind judge **RM-2** produced a sharp surprise:

![Exp 3 online RLOO post-hoc debiasing results and 7.2x cross-prompt Simpson's Paradox forensics](/images/blog/flash-l2sca-rloo/fig_exp3_odin_rloo_forensics.png)

| Model | Blind **RM-2** (↑) | Length-Ctrl **RM-2 LC** (↑) | Train RM-1 (↑) | Mean Words `W` | `W` vs. Base | `CP/T` | `CN/T` | `MLC` | `W_cv` | `hc3_align` | Train Time | Debias Latency | Peak VRAM |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`base_sft`** | `9.9447` | `10.0755` | `3.5929` | `162.7` | `0.00%` | `0.6542` | `2.3304` | `12.21` | `0.3866` | `0.5399` | — | — | — |
| **`rloo_raw_rm`** | `10.5620` | `10.4262` | `3.7810` | `152.9` | `-6.00%` | `0.6437` | `2.3757` | `13.48` | `0.3705` | `0.5295` | `878.1s` | `0.3 ms` | `10.67 GB` |
| **`rloo_odin_1d`** | **`10.8013`** | **`10.6006`** | **`3.9361`** | **`150.5`** | **`-7.46%`** | **`0.6321`** | `2.2790` | `12.62` | `0.3783` | `0.5176` | `914.3s` | `0.7 ms` | `10.67 GB` |
| **`rloo_l2sca_debias`** | `10.0168` | `10.2225` | `3.7190` | `165.4` | **`+1.69%`** | `0.6573` | **`2.1505`** | `13.22` | **`0.3925`** | `0.5287` | `1271.3s` | `3763.5 ms` *(17.8%)* | `10.67 GB` |

Head-to-head blind RM-2 win rates (`N = 120`) and paired tests sharpen the puzzle:
- **Win rates vs. `base_sft`**: `rloo_raw_rm` `51.7%` (LC `47.5%`), `rloo_odin_1d` `50.8%` (LC `48.3%`), `rloo_l2sca_debias` `47.5%` (LC `50.0%`); head-to-head `rloo_l2sca_debias` vs. `rloo_odin_1d`: `43.3%` (LC `45.0%`).
- **Two strong, seemingly contradictory paired signals**:
  - **The mechanism worked**: Compared to `rloo_raw_rm`, `rloo_l2sca_debias` reduced `CN/T` by **`-0.2251`** ($t = -3.77, p = 2.59\times 10^{-4}$ `***`), and beat `rloo_odin_1d` by **`-0.1285`** ($t = -2.28, p = 0.0245^*$), while lifting sentence rhythm `W_cv` to the highest value (`0.3925`). Syntactic gradients clearly propagated into the LoRA weights.
  - **Yet length moved completely backwards**: Both `rloo_raw_rm` (`-6.00%`) and `rloo_odin_1d` (`-7.46%`) became shorter, while **`rloo_l2sca_debias` was the ONLY policy that grew longer (`165.4` words, `+1.69%`)**—`+12.51` words over `rloo_raw_rm` ($p = 6.47\times 10^{-5}$) and `+14.88` words over `rloo_odin_1d` ($p = 2.79\times 10^{-6}$). On blind RM-2, it lagged `rloo_odin_1d` by `-0.78` (two-sided $p = 0.0587$, Wilcoxon $p = 0.0512$; narrowing to `-0.38`, $p = 0.363$ ns after length control).

**Wait—how does an algorithm that includes word count `W` in its debiasing regression end up training the policy to be significantly *longer*?**

---

## 5. Forensic Post-Mortem: Three Exact Mathematical Root Causes

We ran a side-by-side diagnostic across all `4 × 120 = 480` evaluation generations, comparing **pooled OLS across prompts** against **within-prompt fixed-effects OLS** (demeaning reward and features per prompt first). Three exact root causes clicked into place:

### Root Cause 1: A 7.2× Cross-Prompt Simpson's Paradox

Like almost any naive online debiaser, our first run pushed `256` recent rollouts from *different* prompts into a shared sliding window, fit a global pooled OLS, and passed those residuals to RLOO. Compare the standardized slopes $\beta$:

| Feature | Pooled OLS $\beta_{\text{pooled}}$ | Within-Prompt Fixed-Effects $\beta_{\text{within}}$ | Distortion |
| :--- | :---: | :---: | :--- |
| **`W` (Word Count)** | **`-0.709`** | **`-0.098`** | **7.2× inflated** |
| **`CN/T` (Complex Nominals)** | **`+0.824`** | **`+0.105`** | **7.8× inflated** |
| **`DC/C` (Dependent Clauses)** | **`+0.212`** | **`-0.112`** | **Complete sign flip** |

**Why?** Easy prompts (brief clarifications or direct facts) naturally elicit short answers and high RM scores; hard prompts (C# live-update architecture, multi-step reasoning) naturally require longer answers and get lower RM scores. Pooled regression mistakes **prompt difficulty** for **RM length aversion**. Because RLOO strips prompt means and updates purely on within-prompt differences, it applies those wildly distorted pooled slopes directly inside every single prompt group.

### Root Cause 2: A Truncation-Induced Perverse Length Bonus (`max_completion_length = 256`)

Under the tight `256`-token ceiling, **42%–68%** of long training rollouts were chopped off mid-sentence (`clipped_ratio = 0.46–0.71` in training logs; held-out generations literally end mid-word like `"...contains all necessary files and dir"` or `"...Therefore, th"`).

Because both Skywork-V2 RMs strongly penalize truncated cut-offs, even the *true within-prompt* length correlation turns negative (`within-prompt r(RM2, W) = -0.136, p = 0.0028**`). When unsigned two-sided OLS sees the Simpson-inflated negative slope $\beta_W = -0.709 < 0$, subtracting it yields:
$$s_{\text{clean}} = s - (-0.709) \cdot W = s \mathbf{+ 0.709 \cdot W}$$

**Subtracting a large negative slope turned debiasing into a massive perverse verbosity bonus.** As a result, `rloo_l2sca_debias` hit the 256-token truncation wall on **`44.2%`** of held-out prompts (vs. `36.7%` for `rloo_odin_1d`), dragging down blind RM-2 scores.

### Root Cause 3: Over-Penalizing `CN/T` on an Already-Debiased RM

Because `Skywork-Reward-V2` is already heavily debiased and pooled OLS magnified the `CN/T` penalty by **7.8×** (`+0.824`), pushing `CN/T` down by `-0.225` ($p = 2.59\times 10^{-4}$) inside short 256-token answers did not just trim syntactic fluff—it stripped legitimate domain terminology and factual density.

---

## 6. Principled Remedies: Next-Stage Designs (Specified, Not Yet Executed)

Rather than tuning hyperparameters blindly to rescue a flawed estimator, we paused GPU runs and designed two clean architectural fixes (both scripts are written and syntax-verified, awaiting the next experimental phase):

### Remedy A: Surgical Black-Box Online Fix (`Exp 3b`, pending execution)

When you cannot retrain the RM and must debias online inside RLOO/GRPO, three fixes must be applied symmetrically to both 1D and multi-dimensional arms:
1. **Within-prompt fixed-effects ridge regression**: Demean per prompt ($\Delta s = s - \bar{s}_p,\ \Delta x = x - \bar{x}_p$) before fitting ridge regression ($\lambda = 5.0$), eliminating the 7.2× cross-prompt Simpson's Paradox;
2. **One-sided ReLU debiasing**: Clip slopes via $\hat{\beta}^+ = \max(\hat{\beta}_{\text{within}}, 0)$ so negative truncation slopes can *never* invert into a verbosity bonus;
3. **Raise `max_completion_length = 512` and target bloat-only features `("W", "CP/T", "MLT")`** to drive truncation under `<5%` without stripping `CN/T` information density.

### Remedy B: Representation-Level Disentanglement Against True ODIN (`Exp 3c`, pending execution)

The deeper fix returns to the original **ICML 2024 ODIN** paradigm—disentangling confounders **during RM training** via parallel linear heads ($r^Q$ + bias heads) with correlation and orthogonality losses, then discarding all bias heads before RLOO (**`0.0 ms` RL parsing latency**, zero sliding-window variance).

To ground which features genuinely drive preference bias before launching `Exp 3c`, we ran an audit on **`N = 1,600` real UltraFeedback preference pairs** (completed):
- Length `W`: $t = +7.44$; Markdown bullet count `md_bullets`: $t = +6.49$;
- **Controlling for `W`**: preference labels still exhibit a strong *negative* bias against dependent-clause nesting **`DC/C`** ($t = -4.38$) and `C/T` ($t = -3.41$), and a positive bias toward sentence-length rhythm `W_cv` ($t = +2.65$).

Consequently, our upcoming `Syntactic-ODIN` benchmark includes a strict **`rm_odin_format_only`** control (`W + Markdown bullets/headings/bolds`, zero syntax) paired with controlled **causal syntactic intervention** (locked word count, zero Markdown) to isolate whether pure syntactic bias has an independent causal effect beyond length and formatting.

---

## 7. Why Publish a Negative Result?

It is always tempting to publish clean wins like [Part 2's 2.15× GRPO lift](/blog/flash-l2sca-grpo/) and quietly bury a failed first attempt. Put together, however, Parts 2 and 3 tell a much sharper engineering truth:
- As a **positive style signal** (inverted-U target band) in GRPO, `flash-l2sca` is remarkably stable and adds just `+0.37 GB` VRAM;
- As a **post-hoc reverse debiaser** in group-relative RL (GRPO / RLOO), mixing cross-prompt OLS with within-prompt advantages—or letting unsigned OLS collide with token truncation—can silently amplify bias slopes by **7.2×** and flip them into perverse incentives.

Documenting this trap openly marks the minefield both for our own upcoming `Exp 3b/3c` runs and for anyone building online reward calibration in group-relative RL.

> **Series Navigation**:
> - Background: [Debiasing LLM Evaluations with flash-l2sca](/blog/flash-l2sca-debiasing/)
> - Part 1: [What Happens When You Plug Fine-Grained Syntax Into R-DPO?](/blog/flash-l2sca-rdpo/)
> - Part 2: [Plugging Fine-Grained Syntax into Online GRPO](/blog/flash-l2sca-grpo/)
> - Latest Benchmark: [“If LLMs Are This Strong, Why Do We Still Need Your Syntactic Analysis Tool?” — flash-l2sca v0.3.2 Benchmark](/blog/flash-l2sca-v032-benchmark/)
