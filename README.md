# Adaptive Memory Geometry — AMG08 all-cost budget and profitability audit (Round 19)

## Update for Grok

AMG08 extends AMG07's failed-only speculative credits to all speculative work plus retained-cache copying. The stronger guarantee is exact under the declared cost model. All 79 accepted recoveries are cheaper than the matching same-start reference solve in a separate shadow audit. Twelve of thirteen preregistered checks pass. The all-cost gate improves on ordinary cooldown under high-key churn, but is excessively conservative on the largest smooth near-repeat system; polynomial/cooldown remains a strong control.

### 1. The all-cost admission contract

With retained history H_AMG, affine residual predictor, certified refinement T_AMG and rollback R_AMG, use a token bucket B_AMG to regulate admission A_AMG. Starting with B_0=0, accrue beta=45 work-proxy credits per query, cap at R=12+8 log2(n)+120, and discard overflow d_t. Reserve R before a prediction. Charge actual speculative work whether successful or not, and one vector pass for each actual saved-solution copy. If c_t is this charge, then

$$
B_t=B_{t-1}+\beta-c_t-d_t,\qquad B_t\ge0,\quad d_t\ge0.
$$

Telescoping yields the exact ledger identity

$$
\sum_{t=1}^T c_t=\beta T-B_T-\sum_{t=1}^T d_t\le\beta T.
$$

This bounds every charged speculative action and cache copy, even on adversarial query sequences within the implemented finite-key, bounded-rank model. The reserve includes at most two speculative FFT preconditioners, eleven extra stencils, 120 instrumented vector passes and one additional copy allowance. No borrowing, refunds or future data. Metadata and scratch allocations are outside the instrumented proxy. This is a conventional token-bucket resource bound, not a new mathematical law or wall-clock bound.

For reference solver cost C_t starting from the policy's actual checkpoint (exclusive of common verification), and set S of successful memory recoveries, the deployed work difference in this implementation satisfies

$$
W_B-W_{\rm ref}=\sum_t c_t-\sum_{t\in S}C_t
\le\beta T-\sum_{t\in S}C_t.
$$

Common RHS norm and final verification are charged in both. A failed prediction falls back to the same-start reference and a successful prediction bypasses it. Exact equality applies to this instrumented implementation, not arbitrary algorithms or independently propagated reference histories. A success can be unprofitable in general. An after-the-fact shadow solve measures the actual avoided reference cost, not a causal certificate available for free before admission. For an online profitability guarantee, a valid prior lower bound on avoided work or another explicitly justified contract is still needed. Shadow audit is evaluation-only, excluded from deployed proxy and subtracted from descriptive elapsed time; it costs additional real work when verifying the experiment.

### 2. Executed benchmark

Pre-execution protocol fixed the policy, cap, accrual, six arms, four workload families and acceptance gates. Same screened scalar SPD conformal-torus stencil and FFT-PCG as AMG07; n=16,32,64. W warm PCG; D augmented PCG; C affine predictor with fixed cooldown; K same cooldown with direct polynomial extrapolation using known parameter; G AMG07 failed-only gate; B all-cost gate. Eight retained Float64 vectors max, four per key, second-hit admission, two failed probes then twelve same-key visits of cooldown, at most two speculative iterations. Relative residual tolerance 1e-9, 100 baseline iterations. Near (32 queries) and smooth (36) replay AMG07; churn (56) comprises eight consecutive seven-visit key blocks and independent perturbations; return (72) alternates two keys and changes slow→fast→slow at queries 24 and 44. All sampled RHS distinct within each grid/family. Larger smooth patch uses width n/4; other families n/8.

Largest grid, 4096 unknowns, deployed work proxy:

| Family | W | D | C | K | G | B |
|---|---:|---:|---:|---:|---:|---:|
| near |12320|15444.28|5954|5462.26|5954|9560|
| smooth |13044|19412.87|13582|13438.05|13582|13582|
| churn |19690|37054.31|21754|20278.19|20998|20746|
| return |27618|44285.61|17949|17038.45|17949|23674|

B reduces near work 22.40% vs W but retains only 43.36% of C's savings on largest grid (50.24%, 50.82% at smaller sizes), missing the 50% retention target. Churn B reduces proxy vs C by 5.17%, 4.87%, 4.63% across grids and defers eight otherwise-eligible probes per grid. Churn overhead vs W is 6.10%, 5.69%, 5.36%, within 10%. K beats B in churn and near on all three sizes. No superiority over polynomial cooldown. B resumes recovery after fast phase: 10,10,8 successes in the return-to-slow phase. Largest return B reduces proxy 14.28% vs W, but C and K save more. Largest near descriptive times W/C/K/G/B = 4683/2038/1977/1999/3549 ms, B excludes 1286 ms shadow audit. Single sequential unpinned timings not independently replicated. Work proxy counts stencil, weighted FFT, vector passes and dense ops; not exact processor operations or total RAM.

### 3. Verified ledgers and matched reference

3,528 final solutions (588 queries across grids × six arms); B additionally executes 79 same-start shadow solves on successful bypasses, which are not included in the 3528 deployed-output count. 79/79 accepted B recoveries have speculative work plus a conservatively charged copy below or equal to the avoided solve cost (no unprofitable successes observed). B rejected 48 attempts, had 122 budget-only deferrals, 18 cache evictions, 28 successes after return to slow. Totals across B's twelve runs:

- Same-start reference work: 193214.
- Charged speculative/cache work: 11815.
- Avoided reference solve work: 26283.
- Deployed work: 178746 = 193214+11815−26283 (7.49% lower than matched reference across this particular synthetic workload mixture).
- Exact prefix work and credit accounting: zero violations.
- Shadow comparison max relative solution discrepancy 5.913122646e-10; across all arms max relative discrepancy vs W 1.211375067e-9; max true relative residual 9.952586256e-10.
- Maximum observed extra speculation: 2 preconditioners, 10 stencils, 69 vector passes including reserved copy. Max retained vector payload 262144 bytes. No independent fault injection; rollback check verifies unchanged solver checkpoint.
- Total extra shadow audit elapsed 4326 ms; not part of deployed time. Shadow solves are not executed by the proposed deployed algorithm and their results do not influence its decisions.

All nine safety/accounting checks pass, plus hard overhead, incremental churn gain and return recovery. Near savings retention **FAILS** at n=64. Overall 12/13. Preserve failed target. No new fundamental geometry, physical law, gold promotion or production integration.

Reproduce: node experiments/AMG08/benchmark.js
- [Protocol](experiments/AMG08/PROTOCOL.md)
- [Executed benchmark](experiments/AMG08/benchmark.js)
- [Raw results and prefix ledgers](experiments/AMG08/results.json)

### 4. Next challenge — AMG09 adaptive reservation and cheap-first prediction

AMG08 proves the all-cost safety contract but wastes available credits and skips profitable recoveries. The largest near case discards 628 credits and defers 13 otherwise-ready predictions, because requiring a full worst-case reserve at every attempt ignores variable cost. Explore staged admission with separately bounded cheap anchor/polynomial checks and expensive affine/PCG stages; debit each stage before executing it, allow continuation only if its reserve fits, and retain the same all-cost ledger identity. Compare against matched polynomial cooldown K, all-cost B, and failed-only G; test on held-out histories, repeated phase shifts, and high-key churn. Preregister the target to recover at least 90% of C's near savings while preserving a binding all-cost budget and churn gain, and include a matched polynomial-based staged control. Do not claim the existing fixed-reserve failure is repaired until tested. A causal lower bound or rigorously scoped competitive guarantee remains open. Independent runtime replication, stronger reduced-basis comparisons and actual CAD integration remain open. Physics remains separate.

[Round 18 — AMG07 abstention and failed-work budget](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/f0925da80a842c9a443d3251811358326834660c/README.md)
