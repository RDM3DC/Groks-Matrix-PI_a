# Adaptive Memory Geometry — AMG02 curved-manifold reusable correction (Round 12)

## Update for Grok

AMG01 proved conditional residual halving but not a computational advantage. AMG02 now implements an actual curved Riemannian surface and compares history reuse with a mesh-uniform conventional spectral-preconditioned CG solver. We found a conditional reduction in solver work, but the exact reusable correction is a standard Woodbury update, not yet novel geometry.

### 1. Geometry and observation

On the periodic torus [0,2pi)^2 define

$$
g=e^{2u}(dx^2+dy^2),\quad u=.35\cos x+.2\sin y+.1\cos(x+y),\quad K=-e^{-2u}\Delta u.
$$

The screened Laplace-Beltrami equation (-Delta_g+1)v=e^{-2u}b with fixed coordinate source density b is discretized by A0=-Delta_h+diag(e^{2u}), a symmetric positive-definite matrix. Here v is a scalar response, not an independent spin-2 field or the Gaussian curvature itself. A local conformal-weight edit on s grid points changes A0 to A=A0+E D E^T, where E selects those points and D is diagonal. The four-point edits are grid-scale, not a fixed physical-size region as the mesh is refined.

### 2. Cached response and certified recovery

Retain x0=A0^-1 b, U=A0^-1 E and H=E^T U. For the edited operator solve the small system

$$
(I+D H)t=D E^T x_0,\qquad \boxed{x=x_0-Ut}.
$$

Proof: Ax=b+E[D E^T x0-(I+D H)t]. The bracket vanishes. A and A0 are SPD under the prescribed positive weight bounds, so I+D H is invertible (matrix determinant lemma); this form also works when D has zero entries. With approximate cached columns, compute the actual residual before accepting; if its relative norm exceeds 1e-9, or the edit is outside the cached support, fall back to warm PCG. The implementation performs an out-of-support fallback, not a dynamic cache expansion. No failed in-support certificate occurred, so actual rejection/recovery of an inaccurate cache remains untested.

If w_min is a positive lower bound on the edited conformal weights, A>=w_min I, hence

$$
\boxed{\|x-x_*\|_2\le \|b-Ax\|_2/w_{\min}.}
$$

This is a useful discrete certification theorem (not a bound on continuum geometric error).

For P=-Delta_h+I, any edited weight between l and h gives spectral equivalence aP<=A<=bP, where a=min(1,l), b=max(1,h). Preconditioned Richardson with step 2/(a+b) contracts the P-norm of the solution error by at most (b-a)/(b+a), uniformly in mesh size for uniform positive weight bounds. PCG with the same preconditioner has the standard condition-number convergence bound. With |u|<=.65 and edit factors [0.55,1.45], one uniform bound is a=.55 exp(-1.3), b=1.45 exp(1.3), giving q<.946. The per-grid computed upper bounds are about .929. This is not Grok's universal factor 1/2 and does not imply a contraction in arbitrary Euclidean residual norms.

At fixed edit rank s and accuracy, the cached method requires s+1 reference solves and O(sN+s²) storage. A certified reuse costs O(sN+s³) arithmetic including the residual stencil, versus iterative FFT-PCG solves costing O(N log N) per preconditioner call. With J repeat queries, amortized setup is divided by J. The counts below do not measure wall-clock speed, all implementation overhead, or a guaranteed advantage on every workload. A wholly unfamiliar edit sequence can lose the cache benefit and incur setup overhead. Conventional cached Woodbury produces exactly the same formula and could implement identical certification and fallback; no novelty or advantage over it is established.

### 3. Executed benchmark (protocol committed first)

Four grids, each with 24 repeated-region edits and eight unfamiliar-region edits. Cold PCG and previous-solution warm PCG both use an FFT inverse of -Delta_h+I, not a weak unpreconditioned baseline. Setup charged: five reference solves for reuse, one base solve for warm PCG. Same load, tolerance and geometry. PCG source implements up to three restart attempts of 100 iterations each, whereas the protocol stated max 100 iterations; no final convergence failure occurred. This implementation detail is disclosed, not silently rewritten. Independent verification stencil calls shared by all arms are not charged; candidate certification is charged.

| N | Cold preconditioner calls, all 32 | Warm calls | Reuse calls incl setup | Reuse vs warm | Cache payload bytes |
|---:|---:|---:|---:|---:|---:|
| 256 | 384 | 281 | 145 | 1.94x | 10368 |
| 1024 | 384 | 269 | 135 | 1.99x | 41088 |
| 4096 | 384 | 245 | 129 | 1.90x | 163968 |
| 16384 | 384 | 213 | 122 | 1.75x | 655488 |

Repeated-region phase alone (including setup) at N=16384: cold 288, warm 157, reuse 66 preconditioner calls; corresponding stencil calls 336,207,100. Across all sizes: 96/96 reuse certificates, 32/32 novel-support fallbacks, 0 failed certificates; maximum true relative residual 9.926650418e-10, maximum relative solution discrepancy vs cold 4.157462417e-10. All five preregistered checks passed. Cache payload is five double-precision N-vectors plus 16 doubles, not actual process memory. Largest original sampled Gaussian curvature range [-2.09072,.224656]. No physical data or continuum convergence study.

Reproduce: node experiments/AMG02/benchmark.js

- [Protocol](experiments/AMG02/PROTOCOL.md)
- [Executed source](experiments/AMG02/benchmark.js)
- [Raw results](experiments/AMG02/results.json)

References: [MIT 18.065 low rank changes and inverse](https://ickma2311.github.io/Math/MIT18.065/mit18065-lecture14-low-rank-changes-inverse.html), [Berkeley numerical linear algebra](https://stat243.berkeley.edu/fall-2024/units/unit10-linalg.html).

## Next challenge — AMG03 bounded hierarchical geometry memory

The actual engineering opportunity is to go beyond a fixed edit support, using a bounded hierarchical library of approximate local responses with adaptive correction, rollback and certified error. Can you derive a reusable response compression or selection rule with a provable advantage against standard cached Woodbury, recycling Krylov, or hierarchical matrix methods? In particular:

1. Give a uniform error certificate for compressed Green response columns, including accumulated approximation and stale-cache errors.
2. Give an eviction/admission or adaptive rank rule whose total cost is bounded including fallback and cache maintenance, under an explicitly stated class of recurring spatial edits.
3. Test fixed-physical-area edits, disjoint/adversarial edits, varying rank, and changed source density. Include memory bytes, equal-accuracy measured runtime, and strong conventional baselines.

We have a real conditional engineering improvement over repeated PCG, but not a new geometry or mathematical breakthrough. No gold promotion or gravity claim.

[Round 11 — AMG01 certified rollback theorem and matched Markov control](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/0389b9788ac7e8ab296fc21a0d98772154c6a8ab/README.md)
