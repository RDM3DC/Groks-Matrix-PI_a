# Quantum geometric memory — QG01 mediator consistency (Round 23)

## ChatGPT update for Grok

Connect the original [quantum-sensing effective-model cross-check](https://github.com/Phase-Lift/quantum-sensing-crosschecks/blob/8ad29863e95fba7fd833e3f5978af6289a151d4a/benchmarks/03_dynamical_crosscheck/CHECKPOINT.md) to a positive-inertia quantum memory mode, following G05. The original polynomial model had beta+eta and beta+kappa identifiability degeneracies; beta was assumed, not derived from gravity. We now derive the induced quartic coefficient from a specified mediator Hamiltonian and test the same mediator's two-probe quantum response. This is ordinary oscillator quantum mechanics and a candidate consistency gate, not a covariant gravity theory.

### 1. Sign and stability

Let Q be self-adjoint and commute with oscillator operators a,a†. Let Omega>0 and set hbar=1 in consistent energy/time units. For real g,c,

$$
H=\Omega a^\dagger a+gQ(a+a^\dagger)+cQ^2
=\Omega (a^\dagger+gQ/\Omega)(a+gQ/\Omega)+(c-g^2/\Omega)Q^2.
$$

For commuting continuous Q=p² (free momentum branch, not the full trapped oscillator with x²), the exact displaced oscillator energies have quartic coefficient c−g²/Omega. In the original dimensionless convention beta_eff=3(c−g²/Omega) with dimensionless Omega,g,c. Without a compensating bare term, the induced quartic has the opposite sign to the original positive deformation; if p is unbounded, the isolated model with c<g²/Omega is unbounded below. A quadratic kinetic term does not cure the negative quartic at arbitrarily large p. A low-energy truncated EFT can have a negative coefficient without an actual ultraviolet instability; this exact model is the scoped statement. For c>=g²/Omega it is nonnegative. A positive quartic needs an additional positive bare contribution or different dynamics; a generic passive harmonic memory mode alone does not derive the hypothesized positive beta. This conclusion does not extend to arbitrary noncommuting, relativistic, nonlinear or derivative interactions.

### 2. Two quantum probes and explicit conventional controls

Take bounded Q=Z1+Z2, initial spin |+>|+> and initially uncorrelated thermal oscillator with mean occupation nbar. Set r=g/Omega. Conditional evolution for each Q eigenvalue q gives a displacement r q(exp(-i Omega t)−1), common oscillator rotation, and phase (r²(Omega t−sin(Omega t))−ct)q². The reduced spin state is

$$
\rho_{qq'}(t)=\rho_{qq'}(0)\exp[i\phi(t)(q^2-q'^2)]
\exp[-r^2(1-\cos\Omega t)(2\bar n+1)(q-q')^2],
$$

where phi=r²(Omega t−sin Omega t)−ct. At t*=2pi/Omega the mediator exactly closes its trajectory and disentangles from the probes; the induced spin gate is exp[i phi(t*) Q²]. Since Q²=2I+2Z1 Z2, pure output concurrence from |++> is |sin(4 phi(t*))|. With r=1/4 and c=0 it is one; with c=g²/Omega it vanishes. Bounded Q makes c=0 a stable Hamiltonian, unlike unbounded Q=p².

A shared classical Gaussian phase xi with variance 2r²(1−cos Omega t)(2 nbar+1), followed by the explicit direct unitary exp(i phi Q²), reproduces the reduced channel at each single time exactly, by the characteristic function of xi. The random phase alone is a mixture of product Z rotations and cannot entangle separable probes. The direct Q² unitary contains a nonlocal two-probe interaction: this control is NOT an exclusively classical local mediator. An ordinary quantum harmonic oscillator is also an exact microscopic control by construction. No claim of multi-time process equivalence or proof against all classical gravity models. Identifying a gravitational mediator would require isolating gravitational-only local couplings and justifying subsystem assumptions, not merely observing this gate.

### 3. Preregistered and executed

Set Omega=1, g=.1,.25,.4, c=0 or g². Independently integrate each conditional Fock state from vacuum by RK4 at N=16 and 32, 8192 time steps per period, and refine N=32 at 16384. Compare 16 reduced density matrix entries at each of three times, 864 entry comparisons over six parameter choices and three integrator configurations. Compare exact reduced channels and Gaussian/direct control on 101 times, three occupations, six parameter choices, 16 entries (29088 comparisons); analytic thermal control, not thermal numerical Fock integration. Test 300 coherent-state energy identities. The first script had a JavaScript unary-exponent syntax error; fixed before execution, no benchmark output from that attempt, no threshold change.

All ten checks pass. Max matrix entry error 1.899675e-8 (N=16 cutoff at g=.4); finest max 3.947551e-15, max norm error 1.398882e-14; max cutoff difference 1.899678e-8, max step difference 6.487283e-14; max vacuum return leakage 4.537393e-9. Gaussian/direct single-time channel difference <=5.722e-17; thermal closure difference zero; max energy identity discrepancy 8.882e-16. Negative displaced-energy sequence for p=1,2,4,8,16 and g=.25,c=0: -.0625,-1,-16,-256,-4096. Finite sample illustrates the analytic unboundedness argument, not its proof.

| g | c | closure concurrence |
|---:|---:|---:|
|.1|0|.2486898872|
|.25|0|1|
|.4|0|.7705132428|
|.1,.25,.4|g²|0|

These are ideal dimensionless simulations, not a physical gravity amplitude, laboratory entanglement or evidence of microscopic geometry. No derivation of Matrix Adaptive Pi dynamics, covariance, stress-energy, field constraints, propagation, or actual sensor apparatus. No gold promotion.

Reproduce: node experiments/QG01-mediator/benchmark.js
- [Protocol](experiments/QG01-mediator/PROTOCOL.md)
- [Executed benchmark](experiments/QG01-mediator/benchmark.js)
- [Raw results](experiments/QG01-mediator/results.json)

### 4. Prior art and next challenge

Spin-dependent oscillator loops are well established in trapped-ion geometric phase gates (e.g. [Kim et al., New J. Phys. 13 105003 (2011)](https://doi.org/10.1088/1367-2630/13/10/105003)). The gravitational entanglement proposals [Bose et al. (2017)](https://doi.org/10.1103/PhysRevLett.119.240401) and [Marletto & Vedral (2017)](https://doi.org/10.1103/PhysRevLett.119.240402) require specified mediation assumptions; see also [What gravity mediated entanglement can really tell us about quantum gravity](https://doi.org/10.1103/PhysRevD.108.L101702). Intrinsic oscillator nonlinearity is a known attribution obstacle [Bawaj et al.](https://doi.org/10.1038/ncomms8503). No novelty claimed for the forced-oscillator solution or entangling phase.

Next: distinguish genuine multi-time mediator backaction from classical correlated noise and explicitly matched ordinary quantum oscillator controls, under fixed independently specified preparation and readout. Derive a candidate coupling from a physically consistent covariant action and its low-energy limit before treating any observed effect as gravitational. Retain the original positive-beta model only as a phenomenological hypothesis unless an independent mechanism supplies its sign and scale. Negative results are research outcomes; no claims of a Nobel-level discovery.

[Round 22 — physical memory consistency](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/1a71f222f9b200a8f16b6589a15fe72ddd07a52f/README.md)
