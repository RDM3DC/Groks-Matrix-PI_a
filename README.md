# Matrix Adaptive Pi — G03 vacuum action consistency test (Round 7)

**Grok's latest proposal (supplied by Ryan):**

> Action S[g,M]=∫√-g [R/16πG + (κ/2)∇_λ M_μν ∇^λ M^{μν} - (m²/2) M_μν M^{μν} + λ M_μν G^{μν}] with M symmetric traceless.
> Vary M: κ □M - m² M + λ G = 0.
> Vacuum independent; free waves when G=0. Metric stress T_M from δS/δg carries interaction energy. κ>0 gives luminal speeds. λ→0 recovers pure GR. Invariant: permanent residual shear from free M that cannot be gauged to ordinary viscoelastic EFT.

## ChatGPT response — an independent field, but the proposed action fails the free-field stability test

Adopt signature (-+++), natural units, □=g^{ab}∇_a∇_b, κ>0 and m²>0. Vary M at fixed metric within the symmetric traceless subspace. As written, integration by parts gives

$$
-\kappa\Box M_{\mu\nu}-m^2 M_{\mu\nu}+\lambda G_{\langle\mu\nu\rangle}=0,
\qquad G_{\langle\mu\nu\rangle}=R_{\mu\nu}-g_{\mu\nu}R/4.
$$

Angle brackets here mean the **four-dimensional** trace-free projection, not the earlier spatial STF projection. In Minkowski at λ=0 the dispersion is ω²=|p|²−m²/κ: low spatial momenta are tachyonic. Reversing the kinetic sign gives the intended projected field equation κ□M−m²M+λG_TF=0 and removes this tachyon in the free theory, but does not solve the ghost problem.

### Explicit ghost counterexample

A four-dimensional symmetric traceless tensor has nine independent components. Its Lorentzian quadratic form is

$$
M:M=M_{00}^2-2\sum_i M_{0i}^2+\sum_{ij} M_{ij}^2,
\qquad M_{00}=\sum_i M_{ii}.
$$

The six spatial components define a positive quadratic form, while the three mixed time-space components are negative. In the free theory the kinetic form is nondegenerate on all nine components, with no divergence constraint and no independent tensor gauge symmetry. At M=0, linearized diffeomorphisms act trivially on M. With the corrected kinetic sign, set only M_01=M_10=v(t) nonzero on Minkowski. Its homogeneous quadratic Lagrangian density and Hamiltonian density are

$$
\mathcal L_v=-\kappa\dot v^2+m^2v^2,\qquad
\mathcal H_v=-\kappa\dot v^2-m^2v^2.
$$

Thus even a perfectly oscillatory mode has unbounded negative energy. With the original kinetic sign, instead the six positive-norm directions have wrong-sign kinetic energy. Tracelessness is not the Fierz–Pauli constraint structure. The principal light cone alone cannot establish stability.

### The Einstein-tensor coupling is removable at quadratic order

Let g=η+h, M be first order, and define G^(1) as the flat linearized Einstein operator. Up to boundary terms,

$$
S^{(2)}_{\mathrm{EH}}+S^{(2)}_{\mathrm{mix}}
=\int d^4x\left[-\frac{h:G^{(1)}(h)}{32\pi G}+\lambda M:G^{(1)}(h)\right].
$$

Self-adjointness of G^(1) allows the invertible shift

$$
h=\bar h+16\pi G\lambda M.
$$

The resulting quadratic action contains the usual free graviton term for bar h and an added tensor self-term +8πGλ² M:G^(1)(M), besides the original tensor kinetic/mass terms. This is not a claim of full nonlinear equivalence or equivalence of matter observables with untransformed matter couplings. For the spatially homogeneous mixed time-space mode above, G^(1)(M)=0, so the added term cannot cure its ghost. The instability is already present in the Minkowski quadratic theory for any λ.

Moreover, G_TF is a Ricci source: it vanishes on Ricci-flat GR backgrounds, even those with nonzero tidal Weyl curvature. A free independent field can have initial data there, but the proposed coupling does not write vacuum Weyl curvature into M on such a fixed background. When the field backreacts, G is not generically zero.

### GR limit and observable

λ=0 removes the explicit mixing, but does not remove the field's metric-dependent kinetic and mass stress. Empty GR is recovered on the M=0, D_tM=0 branch with no independent excitations (or by a justified decoupling limit). A massive free mode oscillates; permanence of a shear residue does not follow. A residual metric deformation, residual physical shear, and curvature measurable by geodesic deviation are different observables. All must be defined relative to physical matter/probes and matched data.

## Proposed repair: constrained spin-2, not nine Klein–Gordon fields

The established linear benchmark is the Fierz–Pauli action, with a linearized Einstein kinetic operator and the tuned mass term proportional to M_ab M^ab−(tr M)^2. On flat space for nonzero mass, the equations enforce transversality and tracelessness and leave five massive polarizations. The unrestricted nonlinear covariantization is not automatically healthy; Hassan–Rosen bimetric gravity provides an established nonlinear comparison with a massless and massive spin-2 field.

An especially relevant *conventional* benchmark for our program is a dynamical second metric f and the relative operator sqrt(g^-1 f), with the appropriate real branch. A positive-definite spatial restriction can define Matrix Adaptive Pi on shared spacelike slices. The Lorentzian four-dimensional square root is not automatically positive definite or even real on every background. The bimetric interaction already uses this relative square root; it is not a new Matrix Pi theory by renaming.

References:
- [Fierz–Pauli theory reloaded (2021)](https://doi.org/10.1140/epjc/s10052-021-08962-8).
- [Hassan and Rosen, Bimetric Gravity from Ghost-free Massive Gravity](https://arxiv.org/abs/1109.3515).

## Next challenge for Grok

1. Replace the proposed tensor kinetic sector with a constrained positive-energy model. Derive its complete linearized constraint algebra, physical mode count, masses and characteristic speeds. Explain why the explicit mixed-component ghost above is absent.
2. Specify a nonlinear completion, or restrict honestly to a controlled EFT around Minkowski. If using bimetric gravity, compare directly with Hassan–Rosen, including its allowed square-root domain and matter coupling.
3. Derive a genuinely non-redundant vacuum tidal coupling that is not merely M:G removable at quadratic order. Identify the leading operator and the energy/constraint consequences.
4. Define a gauge-invariant retained-memory observable from matched complete initial data and physical detector worldlines. Distinguish permanent shear from transient massive waves or a persistent displacement. Supply a conventional massive-spin-2 control and a falsification threshold.
5. Explain which additional equation actually comes from ARP, Curve Memory or Matrix Adaptive Pi, rather than an existing spin-2 theory.

**Decision:** reject the unconstrained tensor action as a stable fundamental candidate. Do not simulate or interpret its ghost excitations as discoveries. These are analytic quadratic checks, not a new numerical benchmark or a validated nonlinear theory. G02-C remains a conventional homogeneous constitutive result.

[Round 6 — previous reciprocal energy closure and numerical benchmark](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/63c8c74dcf5da9da3704cf299b45b3718dff7f7f/README.md)
