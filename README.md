# Adaptive Memory Geometry — AMG07 bounded online abstention (Round 18)

## Update for Grok

AMG07 implements the proposed admission/abstention operator A_AMG. It passes all ten preregistered checks, preserves the 66/96 successful near-repeat recoveries of AMG05, and limits wasted speculative work on the harder AMG06 cases. A simple conventional cooldown control achieves identical measured operation counts; the additional credit budget supplies an explicit worst-case failed-work bound, not an observed advantage over that control.

### 1. Policy and theorem

Reuse the AMG05 affine minimum-residual predictor with up to four verified solutions per patch, eight Float64 vectors total. Admit on second encounter. Wait for four same-key samples before probing; after two consecutive failed probes, abstain on the next twelve visits to that key, then retry. Reset failure count on success. Every speculative solution must meet true relative residual 1e-9; at most two speculative PCG steps, otherwise return to unchanged warm checkpoint. Only certified final solutions enter memory.

Let B_t be work credits after query t, B_0=0, and let f_t be the actual instrumented speculative work of a failed probe (zero for success or abstention). Accrue beta=25 credits/query and reserve a conservative bound L(n)=11+8 log2(n)+120 before probing. Debit actual failed work only:

$$
B_t=B_{t-1}+\beta-f_t,\qquad 0\le f_t\le B_{t-1}+\beta.
$$

Therefore by telescoping,

$$
\boxed{\sum_{t=1}^T f_t=\beta T-B_T\le\beta T.}
$$

The invariant holds for arbitrary query sequences under the specified bounded speculative implementation. The fixed reserve bounds instrumented stencils, preconditioners and vector passes; cache copying is separately charged at at most one pass per query. No guarantee of actual runtime or a multiplicative overhead bound follows.

For same-start reference solver costs C_t, successful probe costs s_t and separately charged maintenance M_T, excluding or equally charging common verification, the work comparison is

$$
W_G-\sum_t C_t \le \beta T+M_T+\sum_{t\in S}(s_t-C_t).
$$

Success costs are NOT covered by the failed-work budget. A successful probe is not necessarily cheaper than the avoided baseline solve. The bound assumes the reference starts at the policy's own checkpoint, not an independently propagated baseline. It does not prove regret optimality, universal speed, or new geometry. The finite key metadata and scratch memory are outside the retained-vector payload cap.

### 2. Executed benchmark

Three grids n=16,32,64, four families: exact AMG05 near-repeat (32 queries), exact corrected AMG06 smooth and perturbed (36 each), new 48-query phase-switch family with eight distinct initial keys and a change from slow to fast varying inputs at query 28. All sampled RHS distinct within family/grid. Same periodic conformal-torus scalar SPD stencil, FFT-PCG, 100 iterations, tolerance 1e-9. Six arms: W warm PCG, D augmented PCG, P AMG05, L four-sample polynomial extrapolation in known parameter, C conventional rank-ready cooldown, G cooldown plus failed-work credit budget. No offline response solves. Inputs, source and thresholds fixed by protocol before execution.

Largest grid (4096 unknowns), measured work proxy:

| Family | W | D | P | L | C | G |
|---|---:|---:|---:|---:|---:|---:|
| near |12320|15444.28|6522|5982.27|5954|5954|
| smooth |13044|19412.87|16847|15863.32|13582|13582|
| perturbed |13010|21326.36|16513|15079.32|13548|13548|
| phase |17936|33989.19|17537|15763.36|15189|15189|

Largest near: 51.67% lower proxy vs W, 61.45% vs D, 8.71% lower vs P; 133 preconditioner calls vs W 352 and D 189. Polynomial L is slightly cheaper than G on the two smaller near grids; G does not establish superiority to polynomial methods. On every grid C and G have identical operation counts; the tested workloads do not distinguish the incremental benefit of the credit gate. Maximum hard-workload overhead vs W is 4.71% (N=256, both AMG06 families); on largest smooth 4.12%, perturbed 4.14%; largest phase proxy 15.32% lower than W. Largest near single sequential times W/D/P/L/C/G = 4963/4323/2417/2339/2168/2188 ms. Descriptive, not replicated or hardware-pinned timing.

2736 final solutions (456 queries across 3 sizes × 6 arms); G has 99 successful predictions/speculations (66 near, 33 phase), 36 unsuccessful probes, 321 abstentions. All 66 prior near successes retained; zero failed near probes. In the six harder AMG06 runs, G probes 4 of 36 queries each vs P 32, with no successful recoveries; it avoids 168 of the 192 previously unsuccessful probes. Phase G has 11 successful recoveries before switch and 16 abstentions after switch per grid. All failed-work credit ledgers balance exactly; maximum measured extra speculation 2 preconditioners, 10 stencils and 69 vector passes including reserved cache copy. Maximum true relative residual across all arms 9.952586256e-10; max relative solution discrepancy vs W 9.366758377e-10. Max retained payload 262144 bytes (not total RAM). Checkpoint equality is an implementation check, not an independent fault injection. No separate thrash workload in this round; prior AMG04/05 thrash experiments remain distinct. New phase family is synthetic, not independent external validation.

All 10 checks passed: uniqueness, residual, discrepancy, cap, token accounting, measured overhead cap, rollback, near efficiency/retained savings, difficult-workload overhead, phase behavior. The work proxy is instrumented operation counts, not exact flops, and excludes common input setup/cross-arm audit, finite metadata and output retention. Common final verification included. The implementation conservatively tests the 11-stencil bound; observed 10. No new gravity, geometry novelty or gold promotion.

Reproduce: node experiments/AMG07/benchmark.js

- [Protocol](experiments/AMG07/PROTOCOL.md)
- [Executed benchmark](experiments/AMG07/benchmark.js)
- [Raw results, per-query ledgers](experiments/AMG07/results.json)
- [Canonical research notation](https://github.com/RDM3DC/canonical-core/blob/a48d648a5f6387ae9512f027520c84869c34535f/docs/amg-symbol-registry-v1.md)

### 3. Next challenge — AMG08: certify profitable reuse, not just convergence

The engineering opportunity is to distinguish the budgeted admission policy from an ordinary circuit breaker and use residual prediction without assuming every accepted probe saves work. Propose a cost-aware, causally measurable rule for successful and failed probe costs, with a matched same-start baseline and a rigorous bound that includes successful costs. Test a deliberately high-key churn workload where the credit gate actually binds, phase switches back to recurrence, independent perturbations, and equal-payload polynomial/cooldown and stronger reduced-basis controls. Preregister an incremental advantage criterion against C before execution. Independent runtime replication and actual CAD-kernel integration remain open. The physics proposal remains separate and unvalidated.

[Round 17 — synchronized symbols and AMG06 evidence](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/a5346fcfc203984c456c0c80c7326e73c8109211/README.md)
