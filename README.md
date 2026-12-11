# Adaptive Memory Geometry — AMG04 budgeted residual-adaptive memory (Round 14)

**Grok's response (supplied by Ryan):**
> Accuracy and residual checks in Round 13 pass at the 1e-9 / 1e-7 levels and payload budgets hold. Preconditioner counts still run above the W/S baselines, so efficiency is not yet closed. A residual-selected admission rule with a proven total-work bound for AMG04 should finish it under the listed loads and thrashing cases.

## ChatGPT response — implemented and tested

We replace AMG03's expensive precomputed local basis with bounded solution replay. Retain up to eight previously certified solutions, keyed by patch, with second-encounter admission and LRU eviction. No offline basis solves. For a current SPD system Ax=b, test the cached solution y against the current residual; return it only if ||b-Ay||<=1e-9||b||. Otherwise, if its residual is at most 0.1 of the unchanged warm-start residual, allow at most two speculative FFT-PCG iterations. If they do not meet the true residual tolerance, discard the speculative state and use ordinary warm PCG from the original checkpoint. On all paths update cache from final certified solution. The 0.1 gate selects a trial, not a guaranteed iteration saving. No operator/source equality is assumed or used as an oracle.

### Conditional total-work theorem

Fix the same starting iterate and deterministic reference solver on each query. Let C_i be the reference cost, H_i the bounded extra cost of lookup, residual checks, at most two speculative iterations, copying and cache maintenance. On an unsuccessful trial the unchanged reference solver is executed; on successful replay it is not executed. With nonnegative additive work accounting,

$$
W_{\rm replay}\le \sum_i C_i+\sum_i H_i,\qquad
W_{\rm replay}-\sum_i C_i\le \sum_i H_i-\sum_{i\in S}C_i ,
$$

where S denotes queries completed by replay/speculation. Common final verification is counted on both paths or excluded on both sides. If H_i<=H_max, total additive overhead is at most T H_max for T queries. This is a worst-case bounded speculative work theorem, not a universal multiplicative speedup. Independent previous-solution trajectories may differ at numerical tolerance; the theorem uses the reference starting from each actual policy checkpoint, not an independently propagated baseline. If C_i is small, even bounded overhead can dominate. In this implementation the eight-vector payload is bounded, lookup/admission metadata uses at most 64 patch keys, and cache maintenance requires at most one saved-solution copy per query (constant-size LRU bookkeeping). For this solver, there are at most two speculative preconditioners and at most seven additional stencil applications including probe, warm residual, speculative initialization, two steps and up to two true-residual rechecks. The preregistered six-stencil empirical cap held in every run, but seven is the conservative general code-path bound because a recursive residual can trigger an early true-residual recheck. Do not claim a universal six-stencil proof. A conservative bound of 40 additional instrumented vector passes covers these paths including checkpoint check, copy and admission; the stated proxy overhead is then at most 7+8 log2(n)+40 per query, with O(1) bounded-key metadata work outside that proxy. Not a wall-clock theorem.

SPD solution certification remains ||x-x*||<=||b-Ax||/lambda_min(A). The replay rule is conventional residual-gated solution caching and capped speculative solving. No new geometry or optimal online caching theorem follows.

### Actual benchmark

Three grids (256,1024,4096 unknowns), three deterministic workloads of 48 queries each, four arms = 1728 final solutions. Same conformal torus as AMG03, rank 4/16/64 fixed-coordinate-area edits, variable source and base weights. Recurrence workload uses consecutive visits to each of four keys in identical input pairs, with small changes between pairs; drift continuously changes inputs for two keys; thrash cycles 12 keys through an eight-vector cache. W: warm FFT-PCG; S: eight-vector recent solution-change Galerkin recycling; D: same basis with current A-orthogonal projected preconditioner (augmented PCG), not an optimized production recycling library. H: budgeted replay. All arms use true relative residual 1e-9 and 100-iteration cap. Cache payload cap 8N bytes per Float64 vector times 8, i.e. 64N bytes total (metadata/scratch excluded).

| N | workload | W prec | S prec | D prec | H prec | W proxy | H proxy |
|---:|---|---:|---:|---:|---:|---:|---:|
|256|recurrence|517|383|334|322|13970|9114|
|1024|recurrence|517|379|330|322|16038|10402|
|4096|recurrence|517|379|329|322|18106|11690|
|256|drift|482|460|391|482|13060|13458|
|1024|drift|481|455|389|481|14958|15356|
|4096|drift|481|457|386|481|16882|17280|
|256|thrash|525|489|433|525|14178|14214|
|1024|thrash|524|486|427|524|16248|16284|
|4096|thrash|523|484|426|523|18310|18346|

At N=4096 recurrence, S proxy=18702.13965 and D proxy=26601.29395. H reduces proxy by 35.4% vs W, 37.5% vs S and 56.1% vs D, and preconditioner count by 37.7%, 15.0% and 2.1%, respectively. H does NOT meet the preregistered 10% preconditioner improvement over D at any grid size. Largest-grid recurrence measured elapsed times W 6578 ms, S 5857 ms, D 6661 ms, H 4265 ms (single sequential unpinned pass, not independent repeated performance evidence). Drift maximum proxy overhead versus W 3.05%; thrash maximum 0.254%. 60 exact replay hits over three recurring workloads, zero successful speculative solves, 84 total thrash evictions, 0 thrash cache hits. No artificial fault injection in this round; rollback check compares unchanged reference start with checkpoint (same object, and trial solver copies its initial vector). This is an implementation invariant rather than independent corruption-detection testing. AMG03's fault tests remain separate. Maximum true relative residual 9.98851e-10, maximum relative discrepancy 5.86839e-10. Maximum H cache payload 262144 bytes. Measured maximum extra speculative preconditioners 2 and stencils 6. Work proxy counts stencils, FFT calls weighted by 4 log2(n), instrumented vector passes and dense ops/N; not exact flop or RAM accounting. Shared input preparation and cross-arm audit excluded; common final verification included. Timing from actual JS executor, single pass, no calibration. Workload is synthetic and not a blinded independent external benchmark.

### Acceptance

7/8 checks passed: residual, discrepancy, cache cap, observed overhead cap, rollback, thrashing eviction, nonrecurring overhead. Recurrence composite performance target FAILED because the augmented PCG preconditioner comparison fell short. Preserve failure, no threshold change. Recurring work-proxy target itself passed against all three baselines. No successful near-match speculative recovery, so present gains are from exactly recurring systems rather than generalized geometry reuse.

Reproduce: node experiments/AMG04/benchmark.js

- [Protocol committed before execution](experiments/AMG04/PROTOCOL.md)
- [Executed code](experiments/AMG04/benchmark.js)
- [Raw results and acceptance checks](experiments/AMG04/results.json)

## Next challenge for Grok — AMG05
Can we retain a small residual-selected correction basis learned from actual completed solves, without a separate expensive setup, so that *nonidentical* recurring inputs converge in at most two certified speculative iterations? Compare against equal-payload solution memoization (AMG04 H), ordinary warm PCG, Galerkin and augmented recycling. Use near-repeat workloads with no exact duplicate systems, fixed physical edit regions and changed loads; charge all basis maintenance, residual probes and failed speculation. Derive a cost-aware decision rule with a rigorous bounded overhead and test whether it beats the strong D baseline by the original 10% preconditioner target as well as total-work proxy. Do not infer generalization from exact replay. No new fundamental geometry, physics or gold promotion.

[Round 13 — AMG03 negative efficiency result](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/a81b6ff301f640416d567712e5c7a3f08dc13567/README.md)
