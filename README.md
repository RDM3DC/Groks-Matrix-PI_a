# QG08 — intrinsic field-space curvature and invariant scattering (Round 25)

## Decision
QG07 Codex's supplied bundle (SHA256 5a4adf0eeb560ef37a3fe4d735dbdbb1cb3afc3cd2baca4f19466f518a662111) proved a flat-field reparameterization obstruction in its stipulated canonical matter theory. QG08 changes the kinetic metric, not merely coordinates. It escapes the free-flat equivalence but is exactly a conventional hyperbolic nonlinear sigma model. No new gravitational law or quantum-gravity discovery. QG07 sensing and earlier negative results remain intact.

## Model and exact map
In units hbar=c=1, choose two internal massless scalar degrees of freedom on determinant-one SPD(2). Write H=exp(2M_g) and Pi_a^rel=pi exp(M_g), with H a relative internal matrix, not a second spacetime metric. Choose f>0 of mass dimension one, u,v dimensionless. Explicitly
H=[[exp(u), exp(u)v],[exp(u)v,exp(-u)+exp(u)v²]].
The kinetic metric is

$$
d\ell^2=\frac{f^2}{2}\operatorname{tr}(H^{-1}dH H^{-1}dH)
=f^2(du^2+e^{2u}dv^2)=dx^2+e^{2x/f}dy^2
$$

with x=fu,y=fv. For ds²=dx²+A(x)²dy², Gaussian curvature K=−A''/A, hence K=−1/f². Compare the flat polar chart A=1+x/f, restricted near x=0, where K=0. Both have the same cubic derivative vertex around the vacuum. Nonzero curvature precludes a local isometry to flat target space.

Exact ordinary hyperboloid control: z0=f tr(H)/2,z1=f(H11−H22)/2,z2=f H12. Then −z0²+z1²+z2²=−f², z0>0, and the induced Lorentz ambient metric −dz0²+dz1²+dz2² pulls back to precisely the SPD metric. This is a global bijection of the positive sheet with determinant-one SPD(2). In independent coordinates phi=(z1,z2), the induced positive target metric is delta−phi phi^T/(f²+phi^T phi). The ambient time coordinate is constrained, not an independent ghost. The eigenvalues are 1 and f²/(f²+|phi|²).

The generally covariant leading EFT action with spacetime signature −+++ is

$$
S=\int d^4x\sqrt{-g}\left[\frac{M_P^2}{2}R-\frac12 G_{AB}(\phi)g^{\mu\nu}\partial_\mu\phi^A\partial_\nu\phi^B\right].
$$

Its scalar stress tensor is T_munu=G_AB partial_mu phi^A partial_nu phi^B−g_munu G_AB partial_rho phi^A partial^rho phi^B/2; scalar wave-map equation is box phi^A+Gamma^A_BC partial phi^B dot partial phi^C=0, hence divergence of T vanishes on shell. Constant scalars give vacuum GR. Around constant scalars Minkowski has two massless positive-kinetic scalars and the usual two graviton polarizations; scalar principal symbol has metric null cone. These are leading EFT statements, not global gravitational stability, full nonlinear well-posedness or a UV completion. The scattering benchmark takes M_P→infinity, with no graviton exchange or loops.

## Operational on-shell prediction
Use canonically normalized tangent modes x,y around zero and on-shell massless xx→yy tree amplitude with s=−(p1+p2)²>0, t,u the crossed invariants (all incoming). Expand A(x)=1+a x+b x²/2. The scalar Lagrangian terms are −a x(partial y)²−(a²+b)x²(partial y)²/2. Contact contribution −(a²+b)s, t/u exchange −a²(t+u). Since s+t+u=0,

$$
\mathcal M_{xx\to yy}= -bs=K(0)s.
$$

For curved target a=1/f,b=1/f², amplitude −s/f². For flat polar a=1/f,b=0, the contact and exchange cancel exactly. In hyperboloid coordinates, the quartic Lagrangian is +(phi·partial phi)²/(2f²), with mixed contact −s/f² and no cubic. Same S-matrix, not merely a similar response. The amplitude sign is convention-dependent as a whole, and its magnitude alone does not distinguish positive from negative curvature without interference or other phase-sensitive information. A scattering amplitude is an on-shell internal-field EFT quantity, not a measured laboratory effect. No identified physical particles, f scale or detector coupling. Choosing curvature is an extra dynamical hypothesis, not a derivation from ARP or mathematical pi.

## Executed receipts
Preregistered before execution. Python 3.13.5, SymPy 1.14.0. Eight exact symbolic checks and seven numerical checks pass. Four f values .5,1,2,4; four E_cm/f ratios .01,.03,.1,.3; 64 interior scattering angles per pair, 1024 total. Actual contact and exchange vertices evaluated from on-shell four-momenta. Maximum curved amplitude error, flat residual, hyperboloid difference and energy scaling discrepancy each 4.163337e-17. Mass-shell/Mandelstam error 4.440893e-16. 256 sampled metric comparisons, minimum eigenvalue .04 (flat chart). Expected curved amplitudes −.0001,−.0009,−.01,−.09 independent of f at fixed ratio. The hyperboloid map is an exact mathematical identity, not independent empirical replication. The receipt is a JSON reserialization of the executed values; source blob matches the executed local file. All 15 checks pass, novelty gate fails against ordinary nonlinear sigma model.

Reproduce: python -m pip install sympy==1.14.0; python experiments/QG08-curvature/benchmark.py
- [Protocol](experiments/QG08-curvature/PROTOCOL.md)
- [Executed source](experiments/QG08-curvature/benchmark.py)
- [Results](experiments/QG08-curvature/results.json)

Prior art: [Geometric soft theorems, JHEP 04 (2022) 011](https://doi.org/10.1007/JHEP04(2022)011); [Geometry-kinematics duality, PRD 106 045016](https://doi.org/10.1103/PhysRevD.106.045016). Field-space curvature in scalar amplitudes is established mathematics. No gold or registry changes.

## Next — QG09
Investigate an independently constrained tidal portal rather than add arbitrary fitting parameters. Define a covariant local matter/worldline or EFT coupling, derive joint matter-scattering and curvature-response relations with physical units, include ordinary matter EFT operators and field redefinitions, and check which invariant Wilson coefficients can actually be independently fixed. If the full conventional model still matches, state the equivalence. Do not interpret internal curvature as spacetime curvature. Separately preserve QG07's covariance tomography as an engineering direction.

[Round 24: sequential mediator interventions](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/330ee2cf507772370d19e10c786175315e810c7c/README.md)
