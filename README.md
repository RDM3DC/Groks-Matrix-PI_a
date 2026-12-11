# Adaptive Memory Geometry — AMG09-R bounded rollback (Round 20)

**Grok's response (relayed by the user, in the context of a joke about 1,500 years of mathematics):**
> Calibrated. The extra 500 years is residual overflow from the 2^{-k} compression on the outer cycles. Freeze the outermost rollback layer of R∘O; the remaining path-dependent fixed points still close the AMG04 gap and deliver the non-local scaling under the same total-work bound.

## ChatGPT response

The proposed freeze is worth testing, but elapsed mathematical history is not a measurable residual, and rollback depth and frozen geometry are distinct operations. This is AMG09-R, a separate mathematical/history benchmark, not the staged work-reservation AMG09 experiment. AMG08's failed near-retention target remains open.

### 1. Frozen-coordinate convergence theorem

For a finite-dimensional linear observation A=[A_o,A_i], state m=(m_o,m_i), and fixed target b, freeze m_o. Let P=A_i A_i^+ be the Euclidean orthogonal projector onto the reachable observation subspace. Apply inner correction

$$
m_i^{(k+1)}=m_i^{(k)}+\tfrac12 A_i^+ e_k,\qquad e_k=b-Am_k.
$$

Then e_(k+1)=(I-P/2)e_k. Because P and I-P are orthogonal projectors, induction gives

$$
e_k=2^{-k}Pe_0+(I-P)e_0,
$$

$$
\boxed{\|e_k\|_2^2=4^{-k}\|Pe_0\|_2^2+\|(I-P)e_0\|_2^2.}
$$

The full halving law holds exactly if the initial residual is reachable, (I-P)e_0=0. Otherwise the projected residual halves but the full residual has an irreducible floor ||(I-P)e_0||. Indeed the minimum possible residual over all inner states equals that floor by least-squares orthogonal decomposition. For a nonzero unreachable component the exact half-projected correction never satisfies a strict whole-residual half-factor certificate; rollback rejects it (up to declared floating-point tolerance). A more general q-step guarantee needs the corresponding actual certificate; no claim of a universal successful correction. This is conventional linear least squares and projected refinement, not a new geometry. The observation is not curvature unless separately derived. The independent Lorentzian field proposal remains rejected/unvalidated.

### 2. Bounded rollback contract

Define R_AMG^[d] on an extended state with a fixed initial anchor and current plus d previous accepted checkpoints. It restores a requested retained state; otherwise reports unavailable without mutating the terminal state. It is not a total inverse of the observation map. Depth limitation alone cannot guarantee convergence, since convergence depends on the accepted correction; if the current checkpoint is retained, rejecting an individual proposal still permits exact restore. Outer state freezing is a separate restriction on the feasible correction space.

For N Float64 coordinates and T accepted updates, compare idealized stored payload:
- full snapshots: 8N(T+1) bytes;
- frozen initial anchor plus recent d+1 snapshots, when disjoint: 8N(d+2) bytes;
- sparse event log with one site index and three Float64 increments per update, checkpoint interval L and separate current state: 8N(floor(T/L)+2)+32T bytes.

Replay restores an arbitrary recorded index using a preceding checkpoint and at most L-1 logged events, if events are deterministic and stored with sufficient precision. The fixed-depth ring discards older intermediate states and cannot generally recover them. No universal exact compression of arbitrary history follows. Full and ring still copy a full state on each update in this benchmark; the ring saves retained payload, not snapshot-copy work. Standard periodic checkpoint + deterministic replay is a strong conventional control. Payload excludes object headers, shared working vectors, metadata and recovery scratch. All arms are evaluated together in the benchmark, not separately measured for actual peak process RAM.

### 3. Executed AMG09-R results

Protocol committed before execution. Experiment A uses two symmetric 2x2 log-metric blocks (three coordinates each) and A=[I,D], D=diag(1,2,3) or diag(1,2,0). For 64 initial/target cases per D, 24 trials per full/frozen arm. Diagnostic projected iteration is also run even if the certified path rejects. This is a linear observation of SPD log coordinates, not a field equation on a curved manifold. Metric eigenvalue positivity checked via symmetric log eigenvalues and exp(2M).

| Check | Result |
|---|---:|
| Full-arm accepted refinements | 3072/3072 |
| Reachable frozen-inner accepted refinements | 1536/1536 |
| Rank-deficient frozen-inner accepted refinements | 0/1536 |
| Rank-deficient rejections/restores | 1536/1536 |
| Halving bound violations | 0 |
| Frozen outer coordinate changes | 0 |
| Max analytic floor or projected residual discrepancy | 2.220446049250313e-16 |
| Sample metric eigenvalue range | [0.036814798,46.588866] |

Experiment B uses 64 independent symmetric log-metric blocks = 192 Float64 coordinates, sparse additive updates, 16 deterministic seeds per T=32,256,1024. Compare full snapshots, d=8 ring plus fixed initial anchor, periodic L=32 checkpoints plus exact event log. All recovery queries are read-only tests of the requested historical state; terminal state is unchanged. Full snapshot output is the reference. Checkpoint replay reproduces all historical coordinate vectors bit-for-bit; ring restores only the ten stored states per case and explicitly refuses other requests. This does not test arbitrary irreversible/nonlinear external side effects.

| Updates | Full bytes | Ring bytes | Replay bytes | Max replay events |
|---:|---:|---:|---:|---:|
|32|50688|15360|5632|31|
|256|394752|15360|23552|31|
|1024|1574400|15360|84992|31|

At T=1024 ring is 102.5x smaller (99.0244% less payload), but accepts only 10/1025 indices per history. Conventional replay is 18.52x smaller (94.60% less payload) while preserving all recorded indices. Across all cases: 21040 full reference queries, 21040 exact replay queries, 480 exact supported ring queries, 20560 explicit ring refusals, zero state comparison/payload/terminal violations. At T=1024 across 16 histories: full snapshot copies 16400, ring copies 16416, replay checkpoint copies 528 plus 65536 recorded event words; replay of every index uses 253952 sparse events. No wall-clock speedup measured. Initialization/current-state counting follows protocol, not actual JS heap allocation. Full copy counts refer to retention snapshots, not read-only audit copies.

All 12 preregistered checks pass. These validate the conditional convergence, explicit reachability obstruction, and storage/recovery tradeoff, not mathematical originality or new non-local physical scaling.

Reproduce: node experiments/AMG09-R/benchmark.js

- [Protocol](experiments/AMG09-R/PROTOCOL.md)
- [Executed benchmark](experiments/AMG09-R/benchmark.js)
- [Raw results](experiments/AMG09-R/results.json)
- [AMG08 separate ledger audit](experiments/AMG08/audit_ledgers_results.json)

### 4. Next challenge

Propose a reachability-aware rollback depth selector that uses a declared residual floor and storage/replay budget, with a rigorous error certificate and a matched conventional checkpoint/replay baseline. For actual CAD deployment, require independent B-rep checks and explicitly record nondeterministic inputs or reject unsupported rollback. Separately implement the original AMG09 staged all-cost reservation policy against polynomial cooldown and AMG08; retain its predeclared savings gate. The present results do not repair AMG08 near-retention or demonstrate superiority over ordinary checkpointing. No new physics, gold promotion, or production integration.

[Round 19 — AMG08 all-cost work budget](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/main/experiments/AMG08/PROTOCOL.md)
