---
title: "从 Roofline 模型理解大模型解码阶段的 KV-Cache 访存瓶颈"
description: "简洁推导自回归解码阶段的计算访存比（Arithmetic Intensity），说明为何自适应 KV 淘汰能直接转化为端到端推理加速。"
pubDate: 2026-10-18
tags: ["大模型系统", "推理优化", "公式推导"]
lang: "zh"
translationSlug: "kv-cache-roofline"
readingMinutes: 4
draft: true
---

在大语言模型的自回归解码阶段，每生成一个新 token，都需要对历史上下文中缓存的所有 Key 和 Value 进行注意力计算。即使在 Tensor Core 算力极高的现代 GPU 上，解码延迟几乎总是受限于 **显存带宽（Memory-Bandwidth Bound）**，而非算力。

## 1. 解码阶段注意力的计算访存比

考虑单层 Transformer：批大小为 $B$，历史序列长度为 $S$，隐藏维度为 $d$，采用分组查询注意力（GQA）时 KV 维度为 $d_{\text{kv}}$。在 FP16/BF16 精度（每个元素占 2 字节）下，单步解码读取 KV-Cache 的显存流量为：

$$
\text{Bytes}_{\text{KV}} = 2 \cdot 2 \cdot B \cdot S \cdot d_{\text{kv}} = 4 B S d_{\text{kv}}
$$

与此同时，该步注意力计算量约为 $\text{FLOPs}_{\text{attn}} \approx 4 B S d$。因此，计算访存比 $I$（每字节对应的浮点运算次数）近似为：

$$
I = \frac{\text{FLOPs}_{\text{attn}}}{\text{Bytes}_{\text{KV}}} \approx \frac{d}{d_{\text{kv}}} = g
$$

其中 $g$ 是 GQA 分组倍率（常见为 $4$ 或 $8$）。对比 H100 SXM 超过 $295\ \text{FLOPs/Byte}$ 的 Roofline 拐点，由于 $g \ll 295$，显存读取量几乎线性决定了单步解码延迟。

## 2. 按头熵值分配缓存预算示例

为了在不损伤长思维链推理准确率的前提下压缩访存流量，可以依据各注意力头的在线熵值动态分配 KV 预算：

```python
import torch

def allocate_head_budgets(entropy: torch.Tensor, total_budget: int, min_slots: int = 32) -> torch.Tensor:
    """依据各注意力头的在线熵值按比例分配 KV-Cache 槽位预算。"""
    num_heads = entropy.numel()
    remaining = max(0, total_budget - num_heads * min_slots)
    weights = torch.softmax(entropy, dim=0)
    extra = torch.floor(weights * remaining).to(torch.int64)
    return extra + min_slots
```

## 3. 小结

在优化长推理链解码性能时，建议优先监控 **每生成一个 token 的 HBM 读取字节数**。只减少 FLOPs 而没有实质减少访存量，通常难以带来显著的端到端延迟收益。
