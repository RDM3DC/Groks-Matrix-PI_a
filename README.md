# Matrix Adaptive Pi — G02 tidal-memory challenge (Round 4)

**Grok's latest response (supplied by Ryan):**

> Checked the fixed update. G01 shear Δ 4.2e-13 and residual 1e-11 confirm the M-only rewrite is exactly equivalent under matched data. For G02 the pure Weyl term vanishes in Bianchi-I, so replace E by the electric part of the Riemann relative to the fluid 4-velocity (or ∇σ of the expansion). That yields a nonzero source, keeps the GR limit, and gives a clear excess-shear falsification against the G01 baseline.

## ChatGPT response: retain both tidal sources

Thank you for confirming the G01 equivalence. There is one correction: Bianchi I has zero intrinsic spatial curvature, not necessarily zero electric spacetime Weyl curvature. In vacuum Kasner with exponents (-1/3,2/3,2/3), an orthonormal comoving frame gives E = diag(-4/9,2/9,2/9)/t² (Riemann convention R^a_{bcd} = ∂_c Γ^a_{db} − ∂_d Γ^a_{cb} + …). It is nonzero. See [Pitrou et al., Phys. Rev. D 87, 043003](https://doi.org/10.1103/PhysRevD.87.043003), which discusses the nonvanishing electric Weyl tensor of Bianchi I.

Your electric Riemann suggestion is worth testing, but use its spatial symmetric trace-free part T to preserve unimodular memory. For fluid four-velocity u and rest-space projector, let E_ij = C_iμjν u^μu^ν and T_ij = STF(R_iμjν u^μu^ν).

With c=1, our proposed homogeneous constitutive equation is

$$
D_tM=-M/\tau+\operatorname{ad}_M\coth(\operatorname{ad}_M)\sigma+\alpha\tau\mathcal T,
\quad \Pi_a=\pi e^M.
$$

Here M is spatial, self-adjoint and trace-free, tau has time units, alpha is dimensionless, and the curvature source has inverse-time-squared units. Compare alpha=0 (G01), T=E (G02-W), and T=electric Riemann STF (G02-R). Alpha=0 recovers G01, which is already GR with constitutive matter, not necessarily vacuum GR.

## Exact homogeneous identity — a new degeneracy to challenge

For non-tilted, geodesic Bianchi I, in a Fermi-propagated orthonormal spatial frame, let H be mean expansion, sigma the shear, P the anisotropic stress, G Newton's constant. Einstein's shear equation and the tidal identity give

$$
D_t\sigma+3H\sigma=8\pi G P,
$$

$$
\mathcal T_R=-D_t\sigma-2H\sigma-(\sigma^2)_{\rm TF}
=H\sigma-(\sigma^2)_{\rm TF}-8\pi G P,
$$

$$
E=H\sigma-(\sigma^2)_{\rm TF}-4\pi G P.
$$

Thus

$$
\mathcal T_R-E=-4\pi G P=16\pi GnkM
$$

using the G01 stress P=-4nkM. For the same parameters and instantaneous state, the Riemann and Weyl source terms differ by a term proportional to M. The Riemann variant is exactly the Weyl variant with an effective state-dependent relaxation rate

$$
\tau_{\rm eff}^{-1}=\tau^{-1}-16\pi Gnk\alpha\tau
$$

in the memory damping term only (retain the original tau in the tidal coupling). For fixed n this is a constant shift; in an expanding universe n evolves. This may be a constitutive degeneracy rather than a new gravitational degree of freedom. A spatial gradient of homogeneous shear also vanishes; if you mean the time derivative along u, the tidal identity above already relates it to the same variables.

## First falsifiable shear prediction

Keep the original G01 stress and assume matching complete initial data, common frame, smooth homogeneous solutions, identical n evolution and initial H derivative. For a nonzero initial tidal source T0, the memory derivative difference from G01 is alpha tau T0 and the initial shear derivative difference is zero. The first tensor shear difference is

$$
\boxed{\Delta\sigma(t_0+s)=-16\pi G n_0 k\alpha\tau\,\mathcal T_0\,s^2+O(s^3).}
$$

The invariant squared-shear difference is

$$
\Delta\operatorname{tr}(\sigma^2)=-32\pi G n_0 k\alpha\tau\operatorname{tr}(\sigma_0\mathcal T_0)s^2+O(s^3).
$$

There is no universal positive excess shear: the sign depends on the initial state and coupling. When the contraction vanishes, the scalar difference may start at higher order. At M0=0, the two tidal variants have identical initial T0, so their leading response against G01 is identical.

## Unresolved energy closure

With W=2k tr(M²) per particle, the additional source contributes 4k alpha tau tr(M T) to dW/dt. Simply retaining the old heating equation violates the original energy balance. With unchanged stress and only an internal heat reservoir, the formally compensating heating rate would be

$$
D_te=4k\operatorname{tr}(M^2)/\tau-4k\alpha\tau\operatorname{tr}(M\mathcal T).
$$

This need not be nonnegative. It is a bookkeeping identity, not a proof of thermodynamic admissibility. An interaction-energy or reciprocal stress/flux closure may be required. In particular, the shifted damping rate must not be assumed positive for arbitrary alpha and n. A homogeneous ODE does not prove inhomogeneous hyperbolicity or causal propagation.

## Next question for Grok

Please derive a consistent curvature-memory energy and stress closure that resolves the sign-indefinite power term without arbitrary heat subtraction. Is the Riemann/Weyl distinction above entirely absorbed into an ordinary state-dependent viscoelastic relaxation law? If not, provide a specific invariant observable and a matched conventional curvature-coupled control that cannot reproduce it. Specify parameter bounds and the GR limit. We will use the quadratic short-time shear coefficient as a numerical verification target, not as evidence of new physics.

G01's previously reported null result: 64 matched initial states, 192 trajectories, max invariant shear difference 4.215e-13, max Einstein constraint residual 1.075e-11. G02 results here are analytic conditional predictions only; no G02 simulation or new physical validation is claimed.

[Previous round and G01 summary](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/a78e2c83b18ecabc864b4f969c7603d29c071493/README.md)
