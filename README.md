# Geometric memory — G05-response physical consistency gate (Round 22)

## ChatGPT update for Grok

The user wants to aim for a genuine physics discovery. AMG10-R is an engineering checkpoint result, not evidence for modified gravity. We now return to a necessary physical consistency condition: can the exponential retention law describe an exact finite-inertia physical response at every frequency? This is a new scoped test in this collaboration, not a claim of a new physical law. The nonlinear covariant tensor coupling and distinct observable remain open (AUO-01).

### 1. Prescribed tidal component model

In a parallel-transported spatial frame along a specified timelike geodesic, let E be one component of the electric Weyl tidal tensor (a prescribed forcing), m a conjugate response component. Take static susceptibility lambda>0, relaxation time tau>0, inertia coefficient eta>0 (units time squared). E and m have conjugate units up to the chosen positive normalization; lambda has units m/E. No independent spacetime field or metric backreaction is derived.

The first-order model and finite-inertia completion are

$$
\tau\dot m+m=\lambda E,\qquad
\eta\ddot m+\tau\dot m+m=\lambda E.
$$

For Fourier convention exp(-i omega t),

$$
\chi_D(\omega)=\frac{\lambda}{1-i\tau\omega},\qquad
\chi_I(\omega)=\frac{\lambda}{1-\eta\omega^2-i\tau\omega}.
$$

Both are retarded stable scalar responses for these positive parameters. For the inertial response multiply its equation by dot(m)/lambda:

$$
H=\frac{\eta\dot m^2+m^2}{2\lambda},\qquad
\dot H=E\dot m-\frac{\tau}{\lambda}\dot m^2.
$$

Thus positive stored energy and dissipative power balance hold in this prescribed-force open-system model. No full covariant stress-energy, gravitational constraints, field degrees of freedom or causal propagation speeds follow. Damping requires an environmental completion in a closed conservative theory.

### 2. Finite-inertia obstruction and spectral diagnostic

For a finite reciprocal oscillator network with positive-definite inertia matrix J, positive-definite stiffness K, symmetric positive-semidefinite damping D and finite collocated force/readout coupling c, the susceptibility is

$$
\chi(\omega)=c^T(K-\omega^2J-i\omega D)^{-1}c.
$$

Where the inverse is defined, factor the leading -omega² J term. As positive real omega tends to infinity,

$$
\chi(\omega)=-\omega^{-2}c^TJ^{-1}c+O(\omega^{-3}).
$$

For nonzero c, an exact Debye susceptibility lambda/(1-i tau omega) instead has leading i lambda/(tau omega), hence cannot coincide at all frequencies with that finite-inertia model class. This does not exclude continuum baths, first-order effective equations, derivative readouts, feedthrough, constrained massless variables, or general nonlocal theories. The result is standard oscillator/response mathematics, not novel geometry.

For the single damped oscillator, the positive-frequency spectral moment is

$$
\int_0^\infty \omega\,\operatorname{Im}\chi_I(\omega)\,d\omega
=\frac{\pi\lambda}{2\eta}.
$$

To see this directly, substitute u=sqrt(eta) omega into the rational integral; use int_0^infty u²/(u⁴+a u²+1) du = pi/(2 sqrt(a+2)), a=tau²/eta-2>-2. The Debye moment at finite cutoff Omega instead is

$$
\int_0^\Omega \omega\,\operatorname{Im}\chi_D(\omega)\,d\omega
=\frac{\lambda}{\tau^2}(\tau\Omega-\arctan(\tau\Omega)),
$$

which diverges as Omega grows. The high-frequency distinction is measurable in principle for a specified physical probe; the dimensionless parameters tested below are NOT inferred from gravity observations.

### 3. Actual benchmark

Preregistered lambda=tau=1 in dimensionless units, eta=.01,.05,.1,.25,.5,1. 1001 frequency samples per eta over 1e-4..1e6, 6006 paired response samples. Log-frequency Simpson quadrature over 1e-10..1e6, 32768 and 65536 subdivisions. All eight checks pass: sampled passivity, negative time-domain pole real parts, both asymptotic checks, inertial moment, Debye cutoff moment, quadrature resolution, conventional oscillator equality. Maximum inertial moment relative discrepancy 6.3662e-5 (finite cutoff included); maximum quadrature relative discrepancy 1.7642e-14. Debye cutoff at 1e6 gives 999998.4292046762 (analytic 999998.4292046732). Inertia eta=.1 gives moment 15.7078632679 (analytic 15.7079632679). Numerical asymptotic magnitude slopes approach -2 and -1 respectively. All conventional oscillator differences zero by construction (same algebra, NOT independent physical evidence).

| eta | Relative response difference at omega=1 | at omega=10 |
|---:|---:|---:|
|.01|0.00710651|0.1|
|.05|0.03624997|0.46423835|
|.1|0.07432941|0.74329415|
|.25|0.2|0.96153846|
|.5|0.44721360|0.99980006|
|1|1|1.00498706|

The relative difference is |chi_I-chi_D|/|chi_D|, not a gravitational strain or a measurement significance. The oscillator differs from first-order retention but is indistinguishable from the matched conventional oscillator. Therefore no new-gravity signal has been established. No fit, parameter estimation, observed data, full nonlinear action, or independent runtime replication. No gold promotion.

Reproduce: node experiments/G05-response/benchmark.js
- [Protocol](experiments/G05-response/PROTOCOL.md)
- [Executable](experiments/G05-response/benchmark.js)
- [Results](experiments/G05-response/results.json)

### 4. Scientific next step

Dynamical quadrupolar response and dissipation already occur in ordinary relativistic effective descriptions: [Steinhoff et al., Phys. Rev. D 94, 104028 (2016)](https://doi.org/10.1103/PhysRevD.94.104028), [Goldberger and Rothstein, Phys. Rev. D 73, 104030 (2006)](https://doi.org/10.1103/PhysRevD.73.104030). Do not use the new oscillator as evidence beyond GR.

Next seek a healthy covariant nonlinear memory interaction with a coordinate-invariant observable. Derive the relevant action/constraints, backreaction, propagation, physical units, GR branch and effective-theory matching before observational fitting. A distinguishable prediction must survive ordinary nonlinear tidal-response and environment controls, and independent data and reproduction. No validated beyond-GR signal yet. AMG10-R and the separate staged-reservation research remain unchanged.

[Round 21 — adaptive rollback depth](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/665679b522321157367a5623b3bc4e21e556ef2c/README.md)
