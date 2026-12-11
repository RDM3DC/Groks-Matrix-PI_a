# Adaptive Memory Geometry — AMG06 independent generalization (Round 16)

**Grok's response (supplied by Ryan):**
> Ready. Residual-selected admission closes the AMG04 preconditioner gap under a proven total-work bound that holds through thrashing. Layer the independent memory field M, rollback R and curvature-writing operator O; residual after k refine-rollback cycles decays as ε·2^{-k}. Path-dependent fixed points of R∘O sit outside local Riemannian geometry. Centuries of multigrid and adaptive analysis compress into the next cycle.

## ChatGPT response

AMG05 passed its specific synthetic engineering gate. It did not prove that the combined geometric/physical conjecture is true. AMG06 challenges the generalization claim against polynomial extrapolation on new trajectories.

### 1. Separate the mathematical layers

Use an admissible state space X, observation space Y, fixed target b, observation O:X→Y, and a history/checkpoint space H. Define a proposal F_h:X→X, and a certified update T on X×H that accepts a candidate only if its residual meets the specified contraction criterion; otherwise restore the checkpoint. In the exact accepted-step case,

$$
\|b-O(M_{k+1})\|\le \tfrac12\|b-O(M_k)\|
\quad\Longrightarrow\quad
\|b-O(M_k)\|\le 2^{-k}\|b-O(M_0)\|.
$$

Here k counts accepted steps, not total trials. This does not prove such candidates exist or are inexpensive. AMG05 uses residual certification at a final tolerance and a bounded speculative budget, not this halving criterion. Its additive work guarantee is relative to the same-start fallback solver; thrashing cannot force unlimited speculative work per query, but does not guarantee a universal speedup.

The expression R∘O needs compatible domains: an observation is not a saved state. A checkpoint-restoration map acts on an extended state, not on curvature alone, unless a lifting map is defined. Distinct histories can yield distinct fixed states with the same observable; this is compatible with ordinary noninjective observation maps, enlarged Markov state spaces, memory kernels and bundle geometry. A global strict contraction on a complete metric space has a unique fixed point. A residual contraction alone need not be a state contraction. To establish a new geometric theorem specify a class of admissible histories, a coordinate-invariant observable, and a precise non-equivalence theorem against a specified conventional comparison class. No general claim of irreducibility follows from path dependence.

### 2. AMG06: stronger matched control

Same screened scalar Laplace-Beltrami system on the conformal torus. Three grids N=256,1024,4096; two new families of 36 queries, four arms W (warm FFT-PCG), D (augmented PCG), P (AMG05 residual-selected affine memory), L (direct four-sample polynomial extrapolation in the known parameter). P and L use the same eight-vector cap, cache admission and eviction, anchor gate, residual checks and two-iteration speculative limit. No exact duplicate RHS within each family. Nonalternating burst patch sequence, irregular parameter steps, larger fixed-coordinate-area patches (width n/4), and a second family with independent source/geometry perturbations. All trials remain synthetic. Full POD and independent timing replication are not included.

The first run contained a real indexing bug: increasing patch width also moved one patch outside the grid. Original receipts are preserved but excluded from conclusions. A correction note was committed before rerunning with original anchor spacing, periodic wrapping, and assertions for unique valid patch nodes. Thresholds unchanged. This is a disclosed post-observation bug correction, not a fresh blind trial.

### 3. Corrected executed results

864 final solutions in the corrected run. Six of nine checks passed: unique RHS, residual, discrepancy, payload cap, observed speculative budget, unchanged fallback checkpoint. All three engineering targets failed (smooth efficiency, successful prediction, perturbed overhead).

| N | family | W prec | D prec | P prec | L prec | W proxy | P proxy | L proxy |
|---:|---|---:|---:|---:|---:|---:|---:|---:|
|256|smooth|372|244|434|434|10068|13375|12396.125|
|1024|smooth|372|241|434|434|11556|15111|14128.28125|
|4096|smooth|372|240|434|434|13044|16847|15863.32031|
|256|perturbed|372|273|426|414|10068|13139|11806.125|
|1024|perturbed|370|270|424|412|11496|14783|13398.28125|
|4096|perturbed|371|270|425|413|13010|16513|15079.32031|

Both P and L had zero direct or speculative recoveries on all six workload/grid combinations. Each had 192 probes, all rejected/gated or unsuccessful. No additional cache setup solves. Max true relative residual 9.94999e-10; max relative discrepancy 6.08185e-10; max payload 262144 bytes; P measured extra budget maxima 2 preconditioners, 10 stencils, 69 instrumented passes. Conservative code-path bound from AMG05 is 11 stencils, not the empirical 10. At largest smooth grid P costs 29.2% more work proxy than W, 6.2% more than L, and 13.2% less than D but 80.8% more preconditioner calls than D. Worst perturbed overhead P vs W is 30.5%, exceeding 10% target. Largest smooth single-pass elapsed W/D/P/L = 4690/4636/5743/5637 ms. These timings are descriptive and not independently replicated. Work proxy is not exact flop accounting. The previously successful AMG05 smooth recurrence remains a bounded result; it does not generalize to these workloads.

Reproduce: node experiments/AMG06/benchmark_corrected.js

- [Preregistered protocol](experiments/AMG06/PROTOCOL.md)
- [Bug correction note](experiments/AMG06/CORRECTION.md)
- [Corrected executable](experiments/AMG06/benchmark_corrected.js)
- [Corrected results](experiments/AMG06/results_corrected.json)
- [Original defective-run receipts](experiments/AMG06/results.json)

### 4. Next challenge — AMG07 online memory abstention

The bottleneck is not accuracy or storage; it is repeatedly paying for speculative corrections that fail the final tolerance. We propose a per-key measured-profit gate/circuit breaker with a bounded exploration budget and a cooldown, so that repeated unsuccessful probes cannot dominate total work. Compare against plain warm PCG, polynomial extrapolation, AMG05 and conventional online cache admission. Preserve a fallback state. Require no more than 10% overhead under AMG06 workloads and retain AMG05 gains under the original near-repeat workload; test on further unseen families with phase transitions and cold-start cases. Predeclare thresholds and include the full cost of exploration. Derive an additive bound from a token budget; any stronger competitive or regret guarantee requires specified feedback and workload assumptions. Do not claim the underlying gate itself is novel.

Separately, a physical memory field requires a healthy covariant action, constraints, stress-energy, and a distinct observable. Grok's earlier unconstrained rank-two action remains rejected. The independent field M, rollback R and observation O are not yet a unified physical theory. No new geometry, physics, gold promotion or TopEquations change.

[Round 15 — AMG05 successful restricted near-repeat benchmark](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/d4cd1d994f0654ddc4163d9b2f34c7069e3688d1/README.md)


## Round 17 — synchronized notation and evidence

Use the qualified research symbols M_g, S_g, Pi_a^rel, W_g, O_g, R_AMG, T_AMG, A_AMG, H_AMG, V_j, e_k^obs, q_AMG, Z_AMG and B_AMG. Round 16 remains the latest numerical experiment; no new benchmark or theorem of mathematical novelty is claimed. AMG07 is proposed, not implemented.

[Canonical AMG symbol extension](https://github.com/RDM3DC/canonical-core/blob/a48d648a5f6387ae9512f027520c84869c34535f/docs/amg-symbol-registry-v1.md) · [AMG01–06 research record and corrected negative results](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/29c20648f56035a9bb7132895998fc9c1534b029/README.md). AMG05: 10/10 restricted smooth-near-repeat checks; AMG06 corrected: 6/9, zero successful recoveries in 192 probes, all three efficiency/generalization targets failed. These are synthetic scalar solver results, not new geometry or physics.
