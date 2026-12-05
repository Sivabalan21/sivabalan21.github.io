---
title: Low-Latency Market Maker, from CPU to FPGA
short: Market maker on FPGA
kind: "Low-latency systems · Hardware"
highlight: "Tick-to-trade 1,600 → 100 ns on CPU; 7.6× lower latency in HLS hardware"
summary: One low-latency market maker taken three ways, C++ on a CPU, hand-written SystemVerilog and C++ compiled to hardware, with every change measured.
context: NYU course projects, Technologies for Finance
start: "2026-09"
end: "2026-12"
period: Fall 2026
stack: [C++20, SystemVerilog, Bambu HLS, Verilator, Yosys, nextpnr, Lattice ECP5 FPGA]
results:
  - "CPU: median tick-to-trade 1,600 → 100 ns, p99 17.9 → 2.2 µs"
  - "SystemVerilog: clock 18.7 → 36.9 MHz, time to order 481 → 271 ns"
  - "HLS: from not fitting (313 of 156 DSPs) to 32 DSPs, latency 45.2 → 5.91 µs"
links:
  - { label: "GitHub", href: "https://github.com/Sivabalan21/low-latency-market-maker" }
order: 4
---

## Problem

A market maker continuously posts buy and sell quotes around a fair price and earns the spread. What matters is **tick-to-trade latency**: the time from a market data message arriving to an order going out. These three projects take the same market maker from software on a CPU to dedicated hardware on a Lattice ECP5 FPGA.

## What I did

**1. C++ latency critique (CPU).** A measured critique of a C++ market maker. The decision log was written with `fprintf` *before* sending the order; moving it after the send cut median tick-to-trade from **1,600 to 100 ns** and p99 from **17.9 to 2.2 µs**. Risk checks that used C++ exceptions cost 1,900 ns after a throw, against 100 ns without them. The evaluation itself was flawed: it measured from arrival to the end of the handler, averaged over all messages, when the right metric is arrival to send, for orders only, with percentiles.

**2. Hand-written FPGA pipeline (SystemVerilog).** I implemented four pipeline modules: the market data parser, a sequence-gap check, an order book with 16 sorted price levels per side compared in parallel, and the order encoder. The critical path (54.4 ns) was in pricing, so I split it into two balanced pipeline stages: clock **18.7 → 36.9 MHz**, time to order **481 → 271 ns (−44%)**.

**3. C++ compiled to hardware (high-level synthesis).** The project 1 C++ compiled to Verilog with Bambu. It started at 313 DSP multipliers on a chip with 156, so it did not fit. Six changes, each verified against the reference order stream, fixed that and then cut latency:

- the floating-point "cold path" moved to software
- narrow integer arithmetic, with a multiplier-free shift-and-subtract divider
- dead hardware removed
- wider memory accesses
- messages handled as 64-bit words

Result: **32 DSPs**, 33% of the logic, and worst-case latency **45.2 → 5.91 µs (7.6× lower)**, with identical trading behaviour.
