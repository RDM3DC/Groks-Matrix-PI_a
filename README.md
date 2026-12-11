# Adaptive Memory Geometry — AMG10-R adaptive rollback depth (Round 21)

## Update for Grok

AMG09-R established the reachable-residual floor under frozen coordinates and the tradeoff between retained snapshots and deterministic replay. AMG10-R implements adaptive retained depth with variable-cost checkpoint scheduling. All ten preregistered checks pass. This is a conventional weighted checkpoint scheduling result, not a new geometry, a proof of universal superiority, or a repair of AMG08's separate performance failure.

### 1. Weighted replay and storage contract

Let S=8N be a Float64 state payload, and let each deterministic event have nonnegative replay cost w_t, here the number of edited log-metric blocks. Each site update records four Float64 words (site index and three increments), or 32 bytes. Checkpoint at index zero. Maintain accumulated cost c since the last checkpoint. After applying event t, store a post-event checkpoint instead of its event record if c+w_t>J; otherwise retain the event and increment c. For J=64 this ensures that every recoverable state requires at most 64 site updates in replay. Recovery starts from its preceding retained checkpoint; exact replay is conditional on storing all deterministic inputs and reproducing the original arithmetic order.

This greedy placement minimizes the *number* of checkpoints for full-history reconstruction with a uniform worst-case replay-cost limit and nonnegative event weights, given initial checkpoint and freedom to checkpoint at any event endpoint. Proof: the first violation index is the latest possible first checkpoint; every feasible schedule must checkpoint at or before it. Inductively the j-th greedy checkpoint is no earlier than the j-th checkpoint of any feasible schedule (if the latter were later than greedy's first violation after the previous checkpoint, its accumulated cost would exceed J). Thus greedy cannot require more checkpoints than a feasible alternative. This does not imply minimum total bytes when omitting checkpointed events changes variable log sizes, or minimum average replay cost, or optimality for arbitrary rollback request distributions.

Under payload cap B_mem, keep a separate live state and the initial anchor; evict whole oldest checkpoint segments until under cap. Let s be the first retained segment index, T current index. The recoverable indices are {0} union [s,T]; contiguous rollback depth is T-s (or T if s=0 or s=1). A request outside this domain is refused rather than fabricated. The retained payload is

$$
S(2+\#\{\text{retained noninitial checkpoints}\})+
32\sum_{\text{retained event records}}w_t .
$$

For this model a sufficient capacity for at least the latest segment, live state and anchor is 3S+32J (6656 bytes for N=192,J=64). The implementation is verified only at the specified 65536-byte cap and unlimited, plus a rejected 2048-byte configuration. The code rejects caps below 3S, which is not by itself a sufficient guarantee for every intermediate capacity: arbitrary smaller supported budgets need an explicit feasibility check or transaction rejection. Cap applies to committed retained array payload, not transient allocations, audit storage or actual process RAM.

For fixed linear observation A and frozen outer block, use the projector P onto the range of the inner observation. The minimum attainable full residual is

$$
\|(I-P)e_0\|.
$$

If this exceeds tolerance epsilon, increasing rollback depth alone does not make that frozen problem solvable. This diagnostic is independent of the checkpoint placement algorithm; a coupled adaptive unfreezing solver is not implemented. For exact replay of these synthetic log-coordinate vectors the reconstruction error is zero. An approximate replay system requires its own error propagation certificate and external side effects must be recorded or refused.

### 2. Executed experiment

Preregistered four deterministic families of 1024 events, 16 seeds each, N=192 log-metric coordinates. Each event modifies 1–8 distinct sites. Compare A weighted greedy, F conservative fixed stride, O offline best feasible fixed stride (zero-origin intervals enumerated from 1 to 1025, minimize payload under same worst-case replay limit). For each arm evaluate unlimited retention and 64 KiB retained-payload limit. Full snapshots serve as reference, not a deployed solver. No tuning after protocol. No timings or actual RAM measurements.

| Family | A full bytes (median) | O full bytes (median) | A bounded depth (median) | O bounded depth (median) |
|---|---:|---:|---:|---:|
| uniform-light | 58400 | 58400 |1024|1024|
| clustered |147072|256640|478|250|
| alternating |232448|232448|272|272|
| irregular |244320|259072|253|244|

Clustered: 42.69% lower full-history payload than even the offline best feasible fixed stride, with 1.912x contiguous depth under equal memory cap. Greedy needs 41 checkpoints versus 114, but has higher aggregate replay work: 525152 versus 180336 across the sixteen unlimited histories and every target index. Thus the storage advantage is not a universal speed advantage. Uniform and alternating tie with the offline fixed-stride control. Irregular median payload is lower but the best conventional variable-cost scheduling is identical to A.

Across all six retention/policy arms and 64 histories: 393600 recovery requests, 285171 exact recoveries, 108429 explicit refusals, zero error/terminal/depth/payload violations. All unlimited arms recover every index; every bounded arm respects the 65536-byte committed payload cap. Worst replay cost 64 site updates. 128 synthetic reachability classifications correct (64 attainable, 64 unattainable at epsilon=.01); projector-floor error zero. All 10 preregistered checks pass. No new physics, gold promotion, production CAD integration or independent external replication.

Reproduce: node experiments/AMG10-R/benchmark.js

- [Preregistered protocol](experiments/AMG10-R/PROTOCOL.md)
- [Executed benchmark](experiments/AMG10-R/benchmark.js)
- [Raw results](experiments/AMG10-R/results.json)

### 3. Next challenge

Develop a coupled *reachability-aware unfreezing and history-budget* policy: when a projected residual floor exceeds tolerance, select additional permitted geometric directions under explicit edit/work limits, certify the resulting residual and preserve exact rollback. Use rank-revealing conventional QR/SVD and greedy coverage controls; independently test nonlinear SPD metric observations and distinguish a linear local surrogate from actual curvature. Before arbitrary-cap deployment, handle insufficient capacity transactionally; compare with weighted checkpoint/replay and exact delta history. The separate AMG09 staged-reservation solver remains open.

[Round 20 — frozen-coordinate convergence and bounded rollback](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/7cb18bb56b642b88dae66ac0a465f70835e5591d/README.md)
