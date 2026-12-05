---
title: Predicting CUDA Kernel Runtime with LLMs
short: CUDA runtime prediction
kind: "GPU · ML systems research"
highlight: "LLM-derived counts match profiler counts within 0.002 error"
summary: Can an LLM predict how long a CUDA kernel runs just by reading its source? 51 kernels measured at 1,488 configurations on an RTX 2080 Ti, against LLM, roofline and XGBoost predictors.
context: "NYU course project, GPUs: Architecture and Programming (solo)"
start: "2026-11"
end: "2026-12"
period: Nov – Dec 2026
stack: [CUDA, Nsight Compute, Python, Gemini, Gemma, XGBoost, PyTorch, LoRA, SciPy]
results:
  - 51 CUDA kernels measured at 1,488 configurations on an RTX 2080 Ti
  - Hybrid LLM counts + calibrated roofline at 0.160 error, against 0.135 with real profiler counters
  - LLM counts cut a static-feature XGBoost model's error from 0.551 to 0.218
  - Block-size choice with 5.1% regret, against 24–33% for roofline methods
order: 2
links:
  - { label: "GitHub", href: "https://github.com/Sivabalan21/cuda-llm-perf" }
---

## Problem

Choosing a kernel variant or launch configuration usually means timing every candidate on the target GPU. If a model could predict runtime just by reading the source code, that search would get much cheaper. Can today's LLMs do it, and where do they fail?

## What I built

**A measured dataset.** 51 CUDA kernels, from HeCBench and the CUDA samples plus kernels I wrote, each timed at many problem and block sizes: 1,488 configurations on an RTX 2080 Ti. Timing uses CUDA events without a profiler (warm-up, 50 timed launches, median, L2 flushed between launches), with a separate Nsight Compute pass for counters, and every kernel is checked against a CPU reference.

**LLM predictors.** Gemini 3.1 Pro, two Flash-Lite models and the open-weight Gemma 4 31B, prompted zero-shot, with chain-of-thought and with retrieved examples. In the **hybrid** method, the LLM reads the code and writes formulas for its floating-point work, integer work and DRAM traffic, and a calibrated roofline model turns those counts into time.

**Baselines and statistics.** Six baselines, from simple scaling to rooflines and XGBoost, some with the test kernel's own profiler counters. Evaluation uses grouped 5-fold cross-validation by source program, bootstrap intervals and Holm-corrected Wilcoxon tests. All 4,648 LLM answers are cached, so every table rebuilds without API calls.

## Findings

- **LLM counts can replace profiler counts:** in the same time model, the error changes by only +0.002 (95% interval −0.016 to +0.018). The time model, not the counting, limits accuracy.
- **Best direct prediction:** Gemini 3.1 Pro with retrieved examples, at 0.182 median log10 error (within a factor of about 1.5).
- **A profiler pitfall:** Nsight Compute sees only 2.7% of DRAM writes while the output fits in L2, rising to 99.8% at 256 MiB, which biases profiler-based baselines too.
- **LLMs are overconfident:** their 80% intervals contain the true runtime far less often than 80% of the time.
- **Fine-tuning a small model** (Qwen2.5-Coder-1.5B with LoRA) memorizes its training kernels and does not generalize (0.494 error).
