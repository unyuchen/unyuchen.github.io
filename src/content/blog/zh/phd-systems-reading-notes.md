---
title: "机器学习系统科研中的可复现基准测试清单"
description: "面向系统方向论文投稿与工程调优的实用清单：如何做好热身、显式同步、长尾延迟汇报与环境记录。"
pubDate: 2026-07-12
tags: ["科研方法", "性能评测", "系统工程"]
lang: "zh"
translationSlug: "phd-systems-reading-notes"
readingMinutes: 3
draft: true
---

高质量的系统研究离不开严谨的性能测量习惯。无论是准备顶会投稿还是排查线上性能回退，细微的测量疏漏都可能让实验结论偏差 20% 以上。

## 核心测量清单

1. **计时前充分热身（Warmup）**：CUDA 上下文初始化、Triton / `torch.compile` 即时编译以及 GPU 升频都会显著污染前几轮迭代耗时。
2. **显式同步设备流**：在计时区间前后调用 `torch.cuda.synchronize()`，或直接使用 `cudaEventRecord`，避免把异步核函数发射时间误当成执行时间。
3. **汇报分布而非单一均值**：在真实到达分布（如泊松分布或线上流量回放）下，同时记录 P50、P95、P99 尾延迟与系统吞吐。
4. **自动记录软硬件元数据**：每次实验结果的 JSON 中自动写入驱动版本、CUDA 版本、PyTorch 版本与代码 Git Commit SHA。

```bash
# 记录 GPU 型号与驱动信息以及当前代码版本
nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv
git rev-parse --short HEAD
```

从实验第一天就将这些规范脚本化，不仅能在论文 Rebuttal 阶段省下大量返工时间，也能让开源代码库真正赢得社区信任。
