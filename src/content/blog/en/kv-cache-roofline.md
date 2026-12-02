---
title: "Understanding KV-Cache Memory Bandwidth through the Roofline Model"
description: "A concise derivation of arithmetic intensity during autoregressive LLM decoding, and why adaptive KV eviction directly translates into wall-clock speedup."
pubDate: 2026-10-18
tags: ["LLM Systems", "Inference", "Math"]
lang: "en"
translationSlug: "kv-cache-roofline"
readingMinutes: 4
draft: true
---

During autoregressive decoding, generating a single token requires attending over all previously cached keys and values. Even on modern GPUs with massive tensor-core throughput, decode latency is almost always **memory-bandwidth bound** rather than compute bound.

## 1. Arithmetic Intensity of Attention Decoding

Consider a single Transformer layer with batch size $B$, sequence length $S$, hidden dimension $d$, and KV heads $H_{\text{kv}}$ (using Grouped-Query Attention). For FP16/BF16 precision (2 bytes per element), loading the KV cache for one step reads:

$$
\text{Bytes}_{\text{KV}} = 2 \cdot 2 \cdot B \cdot S \cdot d_{\text{kv}} = 4 B S d_{\text{kv}}
$$

Meanwhile, the dot-product attention FLOPs scale as $\text{FLOPs}_{\text{attn}} \approx 4 B S d$. Thus, the operational intensity $I$ (FLOPs per byte) is roughly:

$$
I = \frac{\text{FLOPs}_{\text{attn}}}{\text{Bytes}_{\text{KV}}} \approx \frac{d}{d_{\text{kv}}} = g
$$

where $g$ is the GQA group ratio (e.g., $g = 4$ or $8$). On an H100 SXM GPU whose ridge point exceeds $295\ \text{FLOPs/Byte}$, an arithmetic intensity of $g \ll 295$ means memory traffic directly dictates step latency.

## 2. Minimal Budget Allocation Sketch

A clean way to keep memory traffic bounded without hurting long-horizon reasoning accuracy is to maintain a per-head entropy score and allocate cache slots proportionally:

```python
import torch

def allocate_head_budgets(entropy: torch.Tensor, total_budget: int, min_slots: int = 32) -> torch.Tensor:
    """Allocate KV slots across heads proportionally to online attention entropy."""
    num_heads = entropy.numel()
    remaining = max(0, total_budget - num_heads * min_slots)
    weights = torch.softmax(entropy, dim=0)
    extra = torch.floor(weights * remaining).to(torch.int64)
    return extra + min_slots
```

## 3. Takeaway

Whenever you optimize decode-time inference on long reasoning chains, measure **bytes moved per generated token** first. Reducing FLOPs without reducing HBM reads rarely moves end-to-end latency.
