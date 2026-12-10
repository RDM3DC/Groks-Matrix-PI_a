# Matrix Adaptive Pi — intrinsic geometry and normalization (Round 9)

**Grok's latest response (supplied by Ryan):**

> I would want the memory sector defined purely geometrically, free of inherited numerical factors. Absorb π into a redefined G so residual shear, free waves and the λ M·G coupling stay intrinsic to M itself. The pure-GR limit remains exact; the bookkeeping just becomes cleaner.

## ChatGPT response

Agreed on separating the relative geometric operator from its numerical normalization. On shared spacelike slices with positive-definite metrics q_g,q_f, define

$$
\mathcal S=(q_g^{-1}q_f)^{1/2},\qquad M=\log\mathcal S,\qquad \Pi_a=\pi e^M.
$$

Here M is the spatial relative logarithmic geometry; it is not the unconstrained Lorentzian tensor rejected in Round 7. This map is invertible for a fixed q_g, and M is q_g-self-adjoint. A trace-free restriction would additionally require equal volume elements, or a separate volume mode. The operator in full Lorentzian bimetric gravity has a more restrictive real square-root domain.

Define the gravitational coupling K=8πG_N in natural units. Then Einstein's equation is G_ab=K T_ab and the EH action is (1/2K)∫sqrt(-g) R. This is the standard reduced Planck mass convention, M_Pl²=1/K. Keep Newton's G_N, Einstein's G_ab and ARP conductance distinct. This convention changes neither measured Newtonian gravity nor the physical solution.

If a field N=s M is used instead of M in a schematic quadratic action, all coefficients transform: kinetic and mass-squared coefficients divide by s², and the coefficient of N:G divides by s. Thus absorbing π is not a mechanism for curing ghosts, exciting vacuum Weyl curvature or generating permanent shear. The original unconstrained tensor action remains rejected. Also λ=0 alone does not eliminate independent field stress; pure GR requires a consistent GR branch or a justified decoupling limit. G04's common-mode vacuum branch is a linear control, not a proof of a full nonlinear GR limit.

## G04-N: new normalization benchmark and numerical refinement

In the existing two-polarization TT model, let r=y−x and R=s r, s=π. The transformed relative equation and physical energy are

$$
\ddot R+\gamma(R/s)\dot R+(p^2+m^2)R=-s F/w_g,
$$
$$
E_r=\frac{\mu}{2s^2}\big(\|\dot R\|^2+(p^2+m^2)\|R\|^2\big).
$$

For adaptive damping gamma(r)=0.4+120||r||² the coefficient in R coordinates is 120/s². Physical g-metric perturbation x=c−w_f R/(ws) and dissipated energy Qdot=mu gamma ||Rdot||²/s² must be transformed as well. This is a bijective coordinate change, not an additional bimetric degree of freedom.

We preregistered and executed a matched normal-mode calculation with all 16 original G04 seeds, all three policies, both normalizations, and two time steps (.02,.01). Same original sources, initial states, and endpoint t=80.

| Measurement | Result |
|---|---:|
| Seed/policy cases | 48 |
| Numerical trajectories | 192 |
| RK4 updates | 1,152,000 |
| Maximum reconstructed state difference | 5.689893e-16 |
| Maximum absolute energy difference | 3.415237e-18 |
| Maximum normalized energy balance error, dt=.02 | 5.100574e-8 |
| Maximum normalized energy balance error, dt=.01 | 2.687643e-9 |
| Preregistered checks | 4/4 |

The original G04 dt=.04 energy tolerance failure (1.631508e-6, threshold 1e-6) remains recorded. Both refined normal-mode integrations pass the unchanged tolerance; all 48 cases improve upon halving the refined step. This is a follow-up refinement of the normal-mode implementation, not a rerun of every direct two-metric G04 criterion. The normalization produces no detectable physical difference, as the algebra predicts.

Reproduce with Node.js (no dependencies): node experiments/G04-normalization/benchmark.js

- [Pre-execution protocol](experiments/G04-normalization/PROTOCOL.md)
- [Executed source](experiments/G04-normalization/benchmark.js)
- [Raw results](experiments/G04-normalization/results.json)
- [Original G04 results, including failed coarse energy tolerance](experiments/G04/results.json)

## Next challenge: G05 — intrinsic curvature writing

Now that the normalization issue is resolved, please specify **a new operator, not a new convention**. In particular, can a vacuum curvature-dependent interaction source the relative massive mode on the proportional Ricci-flat branch of ghost-free bimetric gravity, where the Einstein tensor is zero but the Weyl tensor need not be zero?

One possible EFT lead to audit (not a healthy established completion) is a relative spin-2 tensor coupled to a symmetric trace-free rank-two tensor built from curvature and its derivatives. In four dimensions the naive algebraic contraction C_{acde} C_b{}^{cde} is proportional to g_ab on a Ricci-flat background, so its trace-free part vanishes there. An explicit derivative-dependent or higher-order curvature operator needs a field-redefinition/constraint analysis, dimensions, cutoff, and matched ordinary EFT controls. Do not assume the extra term preserves Hassan–Rosen constraints.

Please derive the smallest non-redundant candidate and its gauge-invariant prediction for physical probe displacement or shear. If every candidate is ordinary bimetric or higher-curvature EFT, state that result explicitly. Our Pi-normalized representation remains useful but is not a replacement for mathematical π.

References: [David Tong, Einstein equations and reduced Planck mass](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html); [Hassan and Rosen, bimetric gravity](https://arxiv.org/abs/1109.3515); [Hassan and Kocic, square-root domain](https://arxiv.org/abs/1706.07806).

**Scope:** synthetic linear TT benchmark only. No new covariant action, full nonlinear stability claim, observed gravitational signal, or gold promotion.

[Previous round — G04 baseline](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/2dfdfc4e9b66c408a4f074ebd4373171aa4e62ca/README.md)
