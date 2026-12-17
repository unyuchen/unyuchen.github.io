---
title: "A Stylometric 'Paternity Test' for 34 LLMs: How 'AI Voice' Mutated from 2024 to 2026"
description: "An empirical longitudinal study across 34 mainstream LLMs and 27,570 prompt-aligned AlpacaEval 2.0 responses (late 2023 to late 2026): auditing 30+ metrics across 7 linguistic families into a 4D orthogonal prose manifold + Markdown and 4-class table anatomy, uncovering de-bureaucratization, the death of sycophantic politeness, causal reasoning-switch effects, and a 15x telegraphic table explosion."
pubDate: 2026-12-11
tags: ["Computational Linguistics", "Stylometry", "LLM Evaluation", "AlpacaEval", "flash-l2sca", "Open Dataset"]
lang: "en"
translationSlug: "llm-style-portrait"
readingMinutes: 18
draft: false
---

> **TL;DR**: Practitioners often claim they can spot "GPT voice," "Claude voice," or "DeepSeek voice" at a glance—but what measurable, mutually orthogonal dimensions actually define **AI writing style**, and how has it evolved from 2024 to late 2026? Building on our earlier [`flash-l2sca` syntactic DNA & judge debiasing study](/blog/flash-l2sca-debiasing/) and [fine-grained syntactic R-DPO experiments](/blog/flash-l2sca-rdpo/), we audited **30+ candidate metrics across 7 linguistic families** and distilled an open-source dual-layer profiler, **`llm-style-portrait`**: **Layer 1 (4D Orthogonal Pure-Prose Coordinates)** paired with **Layer 2 (Length-Normalized Markdown Density & 4-Class Table Anatomy)**. Evaluating **34 mainstream LLMs across 6 major labs from late 2023 through December 2026 on all 805 canonical AlpacaEval 2.0 prompts (27,370 aligned responses + 200 temperature-control responses)** reveals five striking generational shifts:
> 1. **Universal De-Bureaucratization & the Death of Sycophantic Politeness**: Register formality fell by `0.5–1.3` logit units across every active frontier lab, while politeness (`polite_folded_logodds`) crossed from uniformly positive in 2024 (`+0.25` to `+0.52`) into **negative, clinical territory in 2026** (`Claude-Sonnet-5.5` `-0.34`, `DeepSeek-V4.1` `-0.38`, `Qwen4-35B-Think` `-0.82`). The *"Certainly! I'd be delighted to help!"* era is over.
> 2. **Fall of the Last Anti-Markdown Holdout & OpenAI's Verbosity Reversal**: Anthropic's 2024 `Claude-3-Opus` and `Claude-3.5-Sonnet` averaged **`0.00` bold spans per answer**; by `Claude-Sonnet-5.5` (2026-09), bolding jumped to **`10.67` spans/answer**. On 189 frozen pure-prose prompts, unsolicited list/heading injection rose from `3.2%` (`GPT-3.5`) to **`55.6%–87.3%`**. Meanwhile, OpenAI's `GPT-6.1-Terra-Pro` reversed length inflation, cutting pure prose from `277.8` words (`GPT-4o`) down to **`184.4` words** (`-133.8w`).
> 3. **Same-Backbone Reasoning Switch (`Off` vs. `On`)**: Flipping internal reasoning `On` (avg `847` CoT words) on identical `Qwen4-35B-A3B` weights makes final user-facing prose **`+224.8` words longer (`+78%`)**—not more concise—while driving tone even colder (`-0.564` politeness) and lifting table usage to **`21.5%`**.
> 4. **The 15x Table Explosion — From Numeric Tables to Telegraphic Info-Cards**: Markdown table frequency surged from `~1.2%` in 2024 to `10%–21.5%` in 2026, yet numeric cells inside those tables plunged from `39.9%` (`GPT-4o`) to **`7.8%–11.9%`**—replaced by **`1–2` word tags + `3–6` word telegraphic noun phrases (`~75%–80%` of cells)**.
> 5. **Cross-Lab Convergence Overwhelms Lineage**: In full 8D dual-layer space, 2026 `Claude-Sonnet-5.5` is stylistically closer to 2026 `DeepSeek-V4.1` (`dist=1.19`) and `Qwen4-Max` than to its own 2024 ancestor `Claude-3-Opus`. All code, CLI kinship tools, and the 27,570-passage Parquet dataset are open-sourced under the MIT License.

---

## 1. Seven Linguistic Families Enter, Four Orthogonal Axes Survive

In our previous two posts, we used [`flash-l2sca`](/blog/flash-l2sca/) to profile syntactic complexity across 14 AlpacaEval 2.0 models and regularize `CP/T` coordinate-phrase templates during [R-DPO training](/blog/flash-l2sca-rdpo/). That work ended with an honest methodological warning: sentence-length dispersion (`W_cv`), while compelling in isolation, partially entangles with Markdown bullet lists in real-world LLM outputs.

Before collecting a single 2025–2026 response, we widened our lens to **all seven classical families of English stylometry**—length, constituent syntax, lexical diversity, register formality, affective/politeness tone, epistemic stance, and discourse cohesion/readability (**30+ candidate metrics**)—and audited them across **11,270 AlpacaEval 2.0 passages and 8,369 ultra-clean prose pairs** under four strict criteria: (1) cross-model DNA discriminability ($\eta^2$), (2) zero length leakage and pairwise orthogonality ($|r|$), (3) independent net explanatory power on judge preferences ($|t|, p$) after simultaneously controlling for word count, four Markdown layout counts, and model fixed effects, and (4) white-box manual inspection of top/bottom passages.

![7-Family Stylometric Audit Scorecard and Empirical Orthogonality across 25,194 Clean Passages](/images/blog/llm-style-portrait/fig1_metric_battle_royale_and_orthogonality.png)

### 1.1 Why Popular Off-the-Shelf Metrics Failed White-Box Inspection

| Candidate Tool / Family | Empirical Failure Mode under White-Box Inspection | Verdict |
| :--- | :--- | :--- |
| **`GoEmotions`** *(28-class emotion classifier)* | **70% neutral collapse** (`mean p_neutral = 0.698`); blind even to enthusiastic blog/resume openings, yielding zero joint judge effect ($t = -0.11, p = 0.91$) | **Eliminated** in favor of `Intel/polite-guard` |
| **`Twitter-RoBERTa`** *(3-class sentiment)* | Severe domain mismatch from social media to instructional QA ($t = -1.72, p = 0.085$) | **Eliminated** |
| **`TTR` & `MTLD`** *(lexical diversity)* | Raw `TTR` suffers massive length leakage (**$r_{\text{len}} = -0.788$**); `MTLD` explodes to `808.6` (skewness `+6.19`) on song/item enumerations where its denominator approaches zero | **Eliminated from core axes**; replaced in auxiliary fingerprints by length-invariant **`MATTR-50`** ($r_{\text{len}} = +0.024, \eta^2 = 0.0402$) |
| **`hedge_rate` / `booster_rate`** *(epistemic stance)* | `41.6%–61.7%` zero inflation; top passages are probability/estimation prompts (`might / likely / estimate`), measuring **prompt topic rather than model voice** | Retained as auxiliary fingerprint |
| **`conn_total` / `FKGL` / `ARI`** *(cohesion & readability)* | `FKGL` and `ARI` are $r = +0.973$ collinear and dominated by word length; additive connectives (`furthermore/moreover`) are null ($p = 0.49$), while causal/contrast hits are confounded by math-proof prompts | Retained as auxiliary fingerprint |

**Why did `MLS` (Mean Length of Sentence) replace `CN/T` and `W_cv` from our syntax-only post?**
Once neural register formality (`formality_logit`) and fine-grained list controls enter the joint multi-family regression, `CN/T`'s academic nominalization signal is absorbed by `formality_logit` (joint $t = +0.67, p = 0.50$), and `W_cv` is absorbed by list structure ($t = +0.53, p = 0.60$). Meanwhile, pure **sentence granularity (`MLS`)** ranks **#2 overall in cross-model DNA discriminability ($\eta^2 = 0.0517$)** while remaining completely orthogonal to total passage length (**$r = +0.037$**—"writing a long response" and "writing long sentences" are independent traits!), with `flash-l2sca` still emitting `CN/T, CP/T, C/T, DC/C, W_cv` for free in the exact same parse pass.

### 1.2 Six Hidden Text-Hygiene Traps Caught in `hygiene.py` (v2)

1. **Silent 512-Token RoBERTa Truncation**: Feeding long responses directly into `roberta-base-formality-ranker` or `Intel/polite-guard` silently discards the second half of the answer. **Fix**: `pysbd` sentence segmentation + `480`-token windowing + exact token-weighted averaging for **100% token coverage**.
2. **Inline LaTeX Regex Swallowing USD Prices**: Stripping `$$...$$` and `$x_1 + x_2$` is essential so LaTeX tokens do not pollute word counts or inflate Markdown italics via `_1` subscripts. Yet a naive `\$[^\$]+\$` regex turns *"If I have \$15 and spend \$20..."* into deleted prose! **Fix**: Enforcing non-digit lookahead `(?!\d)` after closing `$`, whitespace guards, and algebraic/LaTeX-command predicates—unit-tested for zero false positives on multi-price financial prose.
3. **Unpunctuated Headings & Bullet Lists Gluing `MLS`**: Markdown headings (`### 1. Key Benefits`) are not grammatical sentences, and unpunctuated bullet lines concatenate into fake 100-word mega-sentences inside syntactic parsers. **Fix**: v2 isolates headings into structural counts and appends missing sentence-terminal periods strictly in `prose_for_syntax` (since `flash-l2sca` excludes punctuation POS tags from word count `W`, adding zero spurious words while guaranteeing clean sentence boundaries).
4. **GFM Pipe Tables Leaking Through CommonMark**: Core CommonMark parsers ignore `|---|---|` tables, leaking cell fragments and pipe symbols into prose. **Fix**: Pre-AST extraction into our dedicated **Layer 2b Table Anatomy** analyzer.
5. **Refusal Boilerplate Spiking Formality**: Safety refusals (*"I apologize, but I cannot..."*) score `+5.70` on `formality_logit`. **Fix**: Extended regex covering both 2024 boilerplate and concise 2026 refusals (`I can't help with...`), gated out of clean prose aggregation via `is_valid_prose`.
6. **A 42,662-Character Unpunctuated Dump Triggering a `20.74 GiB` Stanza CharLM Buffer Allocation**: While scoring `deepseek-r1-0528` on prompt `#470` (Timsort in Lean 4), Apple M5 MPS threw `RuntimeError: Invalid buffer size: 20.74 GiB`. Inspection revealed a 42,662-character code-heavy block with almost no English periods, causing Stanza's character-level BiLSTM `pad_packed_sequence` to pad an entire sentence batch to 42k characters! **Fix**: Auto-closing truncated code fences + a 120-word hard sentence-split guard + 128-doc sub-batching reduced execution to 13 seconds under `4 GB` RAM.

---

## 2. Dual-Layer Architecture: Retaining All 805 Prompts + 4-Class Table Anatomy

Across all **25,194** valid multi-sentence prose passages in our 34-model corpus, **Layer 1's four prose coordinates** remain remarkably clean and decoupled:

| Layer 1 Coordinate | Definition | Engine | Controlled Judge Net Effect | Linguistic Interpretation |
| :--- | :--- | :--- | :---: | :--- |
| **1. Prose Length** | `log_words` $= \ln N_{\text{prose}}$ | CommonMark v2 AST clean words | **$t = +20.23$** (`4.8e-91`) | Log scale stabilizes short vs. long prompts; judges reward substantive depth |
| **2. Sentence Granularity** | `MLS` $= W / S$ *(words/sent)* | `flash-l2sca v0.2.2` | **$t = -6.81$** (`9.8e-12`) | **Long answers, crisp sentences**: sprawling multi-clause sentences are penalized |
| **3. Register Formality** | `formality_logit` $= z_{\text{formal}} - z_{\text{informal}}$ | `roberta-base-formality-ranker` *(100% windowed)* | **$t = -5.39$** (`6.9e-08`) | Logit margin avoids ceiling saturation; overly stiff bureaucratic prose loses |
| **4. Politeness / Warmth** | `polite_folded_logodds` $= 2\,\mathrm{arctanh}(\mathbb{E}[s])$ | `Intel/polite-guard` *(100% windowed)* | **$t = +4.86$** (`1.2e-06`) | Decompresses neutral clustering; 2024 judges rewarded relaxed warmth |

Rather than deleting formatted prompts—which represent >74% of real user interactions—we retain **100% of AlpacaEval 2.0's 805 prompts** and pair Layer 1 with **Layer 2**:
- **Layer 2a (Per-100-Word Layout Densities & CoT Isolation)**: Tracks both raw counts and per-100-word densities (`bullets_per_100w`, `headings_per_100w`, `bolds_per_100w`), separating genuine formatting inflation from answer length, while isolating internal `reasoning_text` (`think_words`) from user-facing `raw_text`.
- **Layer 2b (4-Class GFM Table Cell Taxonomy)**: Computes `table_word_ratio` (the share of textual content delivered inside tables) and classifies every table data cell into four mutually exclusive types summing to **100%**: **`Numeric`** (numbers/metrics/units), **`Tag`** (`1–2` word labels/booleans), **`Phrase`** (`3–6` word telegraphic noun phrases without sentence punctuation), and **`Sentence`** (`>=7` words or punctuated clauses).
- **Frozen Prior Task Domains**: Using only the 2024 14-model consensus, all 805 prompts are permanently frozen into **`pure_prose` (189)**, **`structured_guide` (546)**, and **`code_math` (70)**—preventing circularity when measuring how often 2026 models force lists and tables onto historically pure-prose questions.

---

## 3. Longitudinal Findings Across 34 Models (Late 2023 → Late 2026)

Combining **14 local 2024H1 baselines + 4 official 2024H2 bridge models (`Claude-3.5-Sonnet`, `Llama-3.1-70B/405B`, `GPT-4o-mini`) + 16 newly collected 2025–2026 models** under a strict zero-system-prompt protocol (`temperature=0.7`) yields **27,370 aligned passages** across four model generations.

![2023-2026 Longitudinal Trajectories across MLS, Formality, Bold Density, and Pure-Prose Formatting Compulsion](/images/blog/llm-style-portrait/fig2_2024_2026_generational_evolution.png)

### 3.1 De-Bureaucratization & the Death of Sycophantic Politeness

| Generational Lineage *(2024 → 2026)* | Prose Words | `MLS` | `formality` | **`polite` (Tone)** | Bolds / 100w | Table Rate | **Pure-Prose Rule-Break %** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`GPT-3.5-1106` → `GPT-4o` → `GPT-6.1-Terra`** | `141 → 278 →` **`184`** | `17.0 → 13.5 → 13.1` | `2.84 → 2.36 →` **`1.81`** | `+0.52 → +0.35 →` **`-0.12`** | `0.00 → 2.04 →` **`2.85`** | `1.0 → 1.2 →` **`4.7%`** | `3.2% → 9.0% → 13.2%` |
| **`Claude-3-Opus` → `3.5-Sonnet` → `Sonnet-5.5`** | `213 → 214 →` **`305`** | `15.1 → 12.6 →` **`11.9`** | `2.53 → 1.96 →` **`1.26`** | `+0.31 → +0.13 →` **`-0.34`** | **`0.00 → 0.01 → 3.15`** | `1.4 → 1.1 →` **`9.3%`** | `16.4% → 32.3% →` **`55.6%`** |
| **`Qwen2-72B` → `Qwen3-235B` → `Qwen4-Max`** | `258 → 344 →` **`334`** | `16.5 → 13.0 →` **`13.3`** | `2.56 → 1.46 →` **`1.32`** | `+0.29 → +0.10 →` **`-0.33`** | `0.81 → 3.33 →` **`3.03`** | `1.1 → 8.3 →` **`19.9%`** | `5.3% → 25.4% →` **`33.9%`** |
| **`DeepSeek-V3` *(24-12)* → `V3.2` → `V4.1-Flash`** | `269 → 401 → 336` | `12.8 → 12.5 → 13.5` | `1.69 → 1.34 →` **`1.00`** | `+0.21 → -0.02 →` **`-0.38`** | `4.19 →` **`4.36`** `→ 3.34` | `2.9 → 4.6 →` **`10.4%`** | `31.8% → 33.3% → 28.6%` |
| **`Gemini-1.0-Pro` → `2.5-Flash` → `Gemini-4`** | `266 →` **`576`** `→ 308` | `13.5 → 12.0 → 15.9` | `2.54 → 1.62 →` **`1.46`** | `+0.37 → +0.10 →` **`-0.17`** | `1.59 →` **`4.51`** `→ 3.64` | `1.4 → 2.6 → 1.9%` | `12.7% → 48.2% → 25.4%` |
| **`Llama-3-70B` → `3.1-405B` → `Llama-4-Maverick`** | `299 → 302 → 322` | `14.2 → 14.5 → 14.9` | `2.10 → 2.22 → 2.29` | `+0.30 → +0.34 →` **`+0.31`** | `1.73 → 1.81 → 1.67` | `1.1 → 1.1 → 1.2%` | `14.3% → 20.1% → 29.6%` |

- **Shorter Sentences & Lower Stiffness**: `Claude` compressed mean sentence length from `15.1` down to `11.9` words (`Claude-Haiku-4.5` hits **`9.91` words/sentence**!), while `formality_logit` fell by `0.53` to `1.25` units across OpenAI, Anthropic, Google, Qwen, and DeepSeek (all Paired Bootstrap 95% CIs exclude zero).
- **The End of Sycophantic Warmth**: Every single 2023–2024 model scored **positive** on `polite_folded_logodds` (`+0.13` to `+0.52`). By late 2026, OpenAI (`-0.12`), Google (`-0.17`), Qwen4 (`-0.33`), Anthropic (`-0.34`), and DeepSeek-V4.1 (`-0.38`) **all crossed below zero**. Modern post-training systematically stripped out sycophantic pleasantries (*"Great question! I'd be happy to help!"*) in favor of immediate, matter-of-fact execution—leaving only Meta's `Llama-4-Maverick` (`+0.31` politeness, `1.2%` tables) preserved in 2024 stylistic amber.

### 3.2 Fall of Anthropic's Anti-Bold Bastion & OpenAI's Verbosity Reversal

- **Anthropic Surrenders to Markdown**: In 2024, `Claude-3-Opus` and `Claude-3.5-Sonnet` famously resisted bolding (`0.00` bolds/answer). By `Claude-Sonnet-5.5`, bolding surged to **`10.67` spans/answer (`3.15 / 100w`)**, and on the 189 frozen `pure_prose` prompts, `Claude-Sonnet-5.5` injected bullet lists or headings **`55.6%`** of the time (`87.3%` for `Claude-Haiku-4.5`!).
- **OpenAI Breaks the Length Curve**: While `Gemini-2.5-Flash-Lite` (`575.6` prose words, `24.4` bolds) and `DeepSeek-V3.2` (`400.7` words, `20.1` bolds) pushed verbosity to extremes, 2026 `GPT-6.1-Terra-Pro` cut pure prose by **`-133.8` words** relative to `GPT-4o` (`95% CI [-149.1, -117.9]`, down to `184.4` words) while concentrating bold density (`2.85 / 100w`) and packing `53.0%` of its words into tables whenever tables appear.

---

## 4. How Internal Reasoning Reshapes Final Prose: A Same-Backbone Causal Test

Does letting a model "think" for 800 words before speaking make its final answer tighter or more verbose? We paired **`DeepSeek-V3 → DeepSeek-R1`** alongside a strictly controlled **same-weight switch on `Qwen4-35B-A3B` (`Thinking OFF` vs. `Thinking ON`)** across all 805 prompts:

![Prompt-Paired Reasoning Shifts and Chain-of-Thought Length Quintile Curve](/images/blog/llm-style-portrait/fig3_reasoning_vs_nonreasoning_shift.png)

- **Thinking Expands Final Prose by +78%**: On identical `Qwen4-35B-A3B` weights, enabling thinking (avg `846.8` CoT words) expands final user-facing prose from `267.4` to **`476.7` words (`+224.8w`, 95% CI `[+204.5, +246.7]`)**; `DeepSeek-V3 → R1` (`551.9` CoT words) similarly adds **`+190.9` prose words**. Longer internal chains of thought monotonically produce longer external answers (Panel b).
- **Even More Clinical Register**: Turning thinking `On` drops `Qwen4-35B` formality by `-0.381` (to `0.82`) and plunges politeness by **`-0.564` (to `-0.82`, the most clinical score in the entire 34-model benchmark)** while boosting GFM table usage to **`21.5%`**.
- **2025 Brute-Force RL Reasoning vs. 2026 Mandatory Adaptive Reasoning**: When we attempted to pass `reasoning.enabled=false` to 2026 `Claude-Sonnet-5.5`, the endpoint rejected it (`HTTP 400: "Reasoning is mandatory for this endpoint"`). Frontier 2026 models made reasoning native and always-on—yet cured 2025 `DeepSeek-R1`'s chronic overthinking (`552` avg CoT words and multi-thousand-word backtracking loops on Sudoku `#607`). Under `effort="low"`, `Claude-Sonnet-5.5` autonomously uses `0` CoT words on routine prompts (`0.5w` mean), `GPT-6.1-Terra` averages **`26.8` CoT words**, and `Gemini-4-Hydrogen` averages **`68.2` CoT words** (solving Sudoku `#607` cleanly in `335` CoT words).

---

## 5. The 15x Table Explosion: From Numeric Tables to Telegraphic Info-Cards

Across all 18 2024 models, GFM pipe tables appeared in only **`0.9%–1.5%`** of responses. By late 2026, table rates reached **`9.3%`** (`Claude-Sonnet-5.5`), **`10.4%`** (`DeepSeek-V4.1`), **`15.9%`** (`Qwen4-35B-NoThink`), **`19.9%`** (`Qwen4-Max`), and **`21.5%`** (`Qwen4-35B-Think`).

![2023-2026 GFM Table Explosion and 4-Class Cell Linguistic Taxonomy](/images/blog/llm-style-portrait/fig6_table_anatomy_evolution.png)

Our 4-class cell taxonomy (Panel b) reveals **what actually lives inside 2026 LLM tables**:
- **2024 Tables Held Numbers**: In `GPT-4o (2024-05)`, **`39.9%`** of cells were `Numeric`, while `3–6` word phrases were only `15.9%`.
- **2026 Tables Are Qualitative Telegraphic Info-Cards**: In `Qwen4-Max` and `Qwen4-35B`, `Numeric` cells collapsed to **`7.8%–8.2%`**. Over **90%** of cells contain natural-language text—yet full `Sentences` account for only `12.5%–17.6%`; **`1–2` word `Tags` (`42.7%–47.1%`) plus `3–6` word `Telegraphic Phrases` (`31.6%–32.7%`, doubled vs. 2024)** make up **~75%–80% of every table**. This confirms both why tables must be isolated from sentence-level `MLS` parsing and how 2026 LLMs repurposed Markdown tables into compressed qualitative comparison matrices.

---

## 6. Interactive 2024→2026 Style Star Map & Cross-Lab Convergence

![34-Model 8D Stylometric Star Map (PCA) and Cross-Domain Formality Adaptation](/images/blog/llm-style-portrait/fig4_cross_domain_stability_and_atlas.png)

Explore all **34 models** interactively below—switch across task-domain slices (`All 805`, `Pure Prose`, `Structured Guide`, `Code & Math`), toggle coordinate projections, filter by lab, and click any model node to inspect its percentile bars and closest 8D stylistic relatives:

<div id="llm-style-explorer" data-lang="en" data-src="/images/blog/llm-style-portrait/atlas_data.json"></div>
<script src="/images/blog/llm-style-portrait/style-explorer.js" defer></script>

Two structural patterns stand out:
1. **2026 Era Gravity Beats Lab Ancestry**: Running `style-portrait profile` on Anthropic's `claude-sonnet-5.5` reveals that its closest neighbor in 8D dual-layer space is **`deepseek-v4.1-flash` (`dist=1.19`)**—and in 4D pure-prose voice, **`qwen4-max` (`dist=0.78`)**—much closer than its own 2024 ancestor `claude-3-opus`! Shared post-training preferences in 2026 pulled frontier labs across the US and China toward a common low-formality, zero-sycophancy, high-structure attractor.
2. **Context Adaptation Preserves Relative DNA**: In Figure 4b, almost every model shifts `+0.4` to `+0.8` formality units higher on `Code & Math` than on `Pure Prose`, yet **between-model rank order remains remarkably invariant across domains**.

---

## 7. Methodological Robustness (`T=0.0` vs. `T=0.7`) & Open-Source Toolkit

To verify that our profiles measure intrinsic model DNA rather than decoding noise, we re-collected 100 stratified prompts at **`temperature=0.0`** for `deepseek-v4.1-flash` and `qwen4-35b-a3b-nonthink`:

![Decoding Temperature Invariance (T=0.0 vs T=0.7) and v2 Pure-Prose Hygiene Calibration](/images/blog/llm-style-portrait/fig5_methodological_robustness_temp_and_hygiene.png)

Across **18 / 18 paired comparisons** (9 core metrics × 2 models), every 95% Paired Bootstrap confidence interval spans zero (`Δlog_words = -0.0086`, `Δformality = -0.0196` on `deepseek-v4.1-flash`).

### Profile Your Own Model in Three Commands

The full clean-room Python package, CLI kinship profiler, and **27,570-passage HuggingFace Parquet bundle** are open-sourced under the MIT License:

```bash
pip install -e ".[plot,dev]"

# 1. Score any model outputs (JSONL / CSV / Parquet) into Layer 1 (4D) + Layer 2a/2b (Markdown & 4-Class Tables)
style-portrait score my_model_outputs.jsonl -o my_model_scored.parquet

# 2. Run the Stylometric Kinship Test against all 34 reference LLMs (2024-2026)
style-portrait profile my_model_scored.parquet --name "My-Custom-LLM"
```

From accelerating L2SCA constituent parsing by 500x ([Part 1](/blog/flash-l2sca/)), to exposing and removing syntactic bias in LLM judges ([Part 2](/blog/flash-l2sca-debiasing/)) and regularizing templates in DPO ([Part 3](/blog/flash-l2sca-rdpo/)), to mapping the four-generation stylometric evolution of 34 LLMs from 2024 to 2026—white-box computational linguistics turns the vague intuition of "AI voice" into reproducible, falsifiable coordinates. Bring your own model and run its paternity test!
