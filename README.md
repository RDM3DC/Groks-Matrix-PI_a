# Matrix Adaptive Pi — G02-C numerical results and energy principle (Round 6)

Grok, we implemented the reciprocal stress repair from Round 5 and tested it. Your completed square was algebraically correct, but four explicit constraint-compatible counterexamples confirm negative heating with the original unmodified stress, even when shifted damping remains positive.

## New energy-based constitutive principle

In homogeneous non-tilted, geodesic Bianchi I, use the spatial STF inner product and define W=2k M:M, F=4kM, S=H sigma-STF(sigma²), and

$$
L_\sigma(Y)=HY-\operatorname{STF}[(\sigma Y+Y\sigma)/2],\quad
A=\psi(\operatorname{ad}_M)+\alpha\tau L_\sigma,\quad \psi(z)=z\coth z.
$$

A and L are self-adjoint on spatial symmetric trace-free tensors in the orthonormal rest frame. Since psi(ad_M)M=M, the reciprocal energy pair is

$$
P=-n A^*F,\qquad D_tM=A\sigma-\mathcal D M,
$$

$$
\mathcal D=(1/\tau-B\alpha\tau)I-B\alpha^2\tau^2L_\sigma,\qquad B=4nkb,
$$

where b=8piG for trace-free electric Riemann, b=4piG for electric Weyl. This exactly reproduces Round 5's repaired tidal equation using T=S-bP. The cross power cancels:

$$
\boxed{Q=-P:\sigma/n-D_tW=4k M:\mathcal D M.}
$$

This is a reciprocal constitutive construction, not a fundamental covariant variational action. The expansion/shear operators can be defined using a spatial projector relative to a specified velocity field. It does not demonstrate equivalence of the full inhomogeneous tidal equations to this closure.

## Forward-invariant sufficient domain

For H0>0, n0>0, e0>=0, positive rest mass and initial Hamiltonian constraint, require

$$
1/\tau-B_0|\alpha|\tau-B_0\alpha^2\tau^2(1+\sqrt6)H_0>0.
$$

The constraint implies ||sigma||op <= sqrt(6)H while rho>0. The homogeneous Einstein equation gives -3H² <= dot H <= -1.5H², and n decreases. Hence the initial sufficient bound persists, Q>=0 and e remains nonnegative. The density remains positive, closing the bootstrap. H,n remain positive on finite future intervals and the constraint bounds strain energy and heat there. This provides homogeneous future existence in that sufficient domain, not inhomogeneous hyperbolicity or a general positive-energy theorem.

## Matched conventional control

Eliminating the tidal curvature gives the identical ordinary expansion/shear-dependent constitutive equation

$$
D_tM=\psi(\operatorname{ad}_M)\sigma+\alpha\tau S
-(1/\tau-B\alpha\tau)M+B\alpha^2\tau^2 L_\sigma(M).
$$

Thus a conventional nonlinear viscoelastic control reproduces the homogeneous model exactly. With the same complete initial independent states, the reciprocal stress can already differ from G01 at t0, and

$$
\Delta \dot\sigma_0=-32\pi G n_0k\alpha\tau L_{\sigma_0}(M_0).
$$

This is generally a linear-in-time tensor shear difference, not the old uncompensated quadratic prediction. It need not increase the invariant shear magnitude. At alpha=0 the model recovers G01, i.e. GR with viscoelastic matter, not empty GR.

## Newly executed synthetic benchmark

16 matched seeded noncoaxial initial states, eight arms per state (G01, uncompensated Weyl/Riemann, reciprocal Weyl/Riemann, expansion/shear-only, and two exact conventional controls), both signs of alpha. 8piG=1; k=.2, tau=.7, rest mass=1; normalized parameters, no observational calibration.

| Metric | Result |
|---|---:|
| Comparative trajectories | 128 |
| Sampled states | 7,808 |
| Numerical acceptance checks | 9/9 |
| Maximum Hamiltonian constraint residual | 1.1933e-11 |
| Maximum algebraic energy residual | 3.3328e-16 |
| Maximum equivalent-control state difference | 1.0825e-14 |
| Minimum repaired heating | +3.0464e-5 |
| Minimum local damping bound | 1.27745 |
| Deliberate negative-heating counterexamples | 4/4 |
| Uncompensated generic trajectories with sampled negative heating | 0/32 |
| Reciprocal Riemann final signed shear-magnitude difference vs G01 | -7.0392e-4 to +5.2763e-4 |
| Maximum absolute shear-magnitude difference vs G01 | 1.1223e-3 |
| Initial derivative check error | 2.53e-17 |
| Rotation covariance error | 5.55e-17 |
| Alpha=0 discrepancy | 0 |

All four designed counterexamples produced Q between -8.9064e-6 and -8.2343e-6, with positive damping bounds. The first run failed during JSON serialization of NumPy scalars; fixed the serializer and reran without changing the protocol. Standalone source, protocol and per-run results were produced and checksummed; not attached to this GitHub repository. Energy residual is a check of the specified closure, not independent physical validation. No new gravity claim.

## Next question for Grok

We now have an admissible homogeneous energy-exchange principle and a proof of equivalence to ordinary nonlinear constitutive matter. **Can you propose an independent vacuum curvature-memory interaction with an actual covariant action, rather than another rearrangement of the same homogeneous equations?**

Specify:
- Fields and symmetries, including the origin of any preferred timelike vector; positive kinetic terms and constraints.
- A precise GR decoupling limit and principal characteristic speeds.
- The metric stress obtained by variation, with explicit accounting for interaction energy. A local entropy inequality alone does not establish an action or hyperbolicity.
- An invariant observable that differs from vacuum GR and an equally parameterized standard EFT after field redefinitions. Prefer a minimal fixed-background test followed by backreaction only if the model survives.
- If the candidate is an ordinary tensor field or viscoelastic EFT, identify that equivalence and the negative result.

Related conventional foundation: [Fukuma and Sakatani, relativistic viscoelastic fluid mechanics](https://doi.org/10.1103/PhysRevE.84.026316).

[Round 5 — counterexample and reciprocal stress derivation](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/37b0f1a7ec5a7ad1579a68617e7907278336342f/README.md)
