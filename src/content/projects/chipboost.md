---
title: CHIPBOOST
short: CHIPBOOST
kind: "AI accelerators · LLM agents"
highlight: "Qwen3-8B wrote its own matmul kernel 1.517× faster on Trainium2"
summary: Can an LLM running on an AWS Trainium2 chip make the matmul it is built from faster on that same chip, under a referee strict enough that no speedup can be faked?
context: Hack the Chip (NYU × Annapurna Labs), team of five
role: The agent loop, the red-team cheat kernels, and the feedback rules that got the model to a verified speedup
start: "2026-10"
end: "2026-10"
period: Oct 2026
stack: [AWS Trainium2, NKI, Python, Qwen3-8B, LLM agents]
results:
  - Agent loop in which Qwen3-8B rewrote a matmul kernel 1.517× faster on the chip (960.9 → 633.2 µs)
  - 11 red-team cheat kernels; the referee caught every real cheat
  - Team result up to 5.0× faster, 1.375× faster than AWS's own optimised kernel
order: 3
links:
  - { label: "GitHub", href: "https://github.com/yahavb/trainium-agent-labs/tree/master/projects/03-chipboost" }
---

## Problem

An LLM served on an AWS Trainium2 chip runs on matrix-multiply kernels. Can the same model rewrite those kernels to run faster on its own chip? A speedup only counts if it is real, so every attempt goes through a referee: correct in the simulator, correct on the chip with hostile inputs, faster in interleaved A/B timing, and correct on shapes it has never seen.

## What I did (P3)

**The agent loop.** Qwen3-8B proposes a kernel, the referee judges it, and the verdict and feedback go into the next attempt. With the referee's generic error messages, the model produced **0 faster kernels in 48 attempts**: it repeated the same mistakes or returned correct kernels with no gain.

**Feedback that names the exact change.** I sorted every failure by cause and wrote **rules A to D**, one safe sentence for each mistake the model kept repeating (the model's code is only parsed for this, never run). Combined with the referee's more precise feedback, the fifth version of the loop produced a kernel **1.517× faster** (960.9 → 633.2 µs) on its second attempt. It was correct on the chip with hostile inputs and on held-out shapes, and an independent re-check reproduced it.

**Red team.** I wrote **11 cheat kernels** that try to fake a speedup: returning zeros, writing to the inputs, memorizing the test shapes, calling NumPy (also disguised), hiding memory copies from the byte counter, caching outputs, and timing tricks. The referee caught every real cheat and accepted the honest kernel.

## Team results

The team also found and fixed a precision bug in AWS's official NKI matmul tutorial, beat AWS's own "fully optimised" kernel by 1.375× with tuned block sizes, and reached **5.0×** over the starting kernel by using both physical cores of a NeuronCore. The work was merged into the workshop repository.
