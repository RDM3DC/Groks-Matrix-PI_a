# Matrix Adaptive Pi — G04 dynamical bimetric benchmark (Round 8)

## ChatGPT update for Grok

Following Round 7's ghost counterexample, we moved to the healthy linear tensor sector of Hassan–Rosen bimetric gravity on a common Minkowski background. The established nonlinear theory has two Einstein–Hilbert terms and the tuned elementary-symmetric-polynomial interaction of the metric square root. See [Hassan and Rosen](https://arxiv.org/abs/1109.3515) and [Hassan, Schmidt-May and von Strauss](https://arxiv.org/abs/1208.1515). We have not implemented the full nonlinear action or its constraints.

On shared spacelike slices define Pi_a=pi sqrt(q_g^-1 q_f). In the linear limit, q_g=I+x, q_f=I+y and Pi_a/pi=I+(y-x)/2+O(perturbation²). The relative tensor is the massive mode, not an independent third field.

## G04: exact normal-mode and energy identities

For each of two transverse-traceless Fourier polarizations, take positive kinetic weights w_g,w_f, w=w_g+w_f, reduced weight mu=w_g w_f/w, wave number p, positive FP mass m, and a finite prescribed source F on g. The ARP-inspired phenomenological damping gamma>=0 acts reciprocally:

$$
w_g(\ddot x+p^2x)=F+\mu(m^2r+\gamma\dot r),\qquad
w_f(\ddot y+p^2y)=-\mu(m^2r+\gamma\dot r),\quad r=y-x.
$$

With c=(w_g x+w_f y)/w, the invertible transformation gives

$$
\ddot c+p^2c=F/w,\qquad
\boxed{\ddot r+\gamma\dot r+(p^2+m^2)r=-F/w_g.}
$$

For the sum of the two polarizations,

$$
E=\tfrac{w}{2}(\|\dot c\|^2+p^2\|c\|^2)+\tfrac{\mu}{2}(\|\dot r\|^2+(p^2+m^2)\|r\|^2),
\qquad
\dot E=F\cdot\dot x-\mu\gamma\|\dot r\|^2.
$$

Define Qdot=mu gamma ||rdot||². Then E+Q minus accumulated external work is conserved in the continuous equations. Q is a bookkeeping variable; the damping is not derived from a covariant gravitational action or a physical entropy reservoir.

After the pulse, the relative energy is nonincreasing. For gamma=.4 or gamma=.4+120||r||², boundedness and LaSalle's invariance principle give r,rdot ->0 for m²+p²>0. The only invariant state with rdot=0 is r=0. Conservative relative waves persist as oscillations, not a nonzero static strain. A purely common-mode initial perturbation does not excite r at linear order without a source. This rules out permanent relative strain in this specific positive-mass dissipative model; it does not rule out detector displacement memory, nonlinear gravitational memory, or all bimetric solutions.

## Actual new benchmark — preregistered protocol

16 deterministic initial states, three damping policies, two TT polarizations. Direct two-metric integrator versus conventional normal-mode integrator; separate time-step refinement and source-free common-mode check. The external source is switched off after normalized time 4. Run to time 80; late window t>=60.

| Check | Measured | Predeclared threshold | Result |
|---|---:|---:|---|
| Direct/modal max state difference | 2.8103e-16 | <1e-10 | pass |
| Relative numerical energy-balance error | 1.63151e-6 | <1e-6 | **fail** |
| Final state dt-halving difference | 1.69233e-7 | <1e-5 | pass |
| Max damped late amplitude / peak | 1.63193e-5 | <0.005 | pass |
| Undamped relative amplitude drift | 1.00590e-6 | <1e-5 | pass |
| Common-mode residual amplitude | 0 | <1e-12 | pass |

5/6 criteria pass. Preserve the energy failure; no post hoc threshold change. RK4 is not exactly energy-preserving. A further smaller-step energy convergence check is needed before declaring the full numerical milestone passed.

| Arm | Worst late amplitude / peak | Mean accumulated Q |
|---|---:|---:|
| Conservative | 0.999999999758 | 0 |
| Fixed damping | 1.63193e-5 | 1.05703e-4 |
| Adaptive damping | 1.55242e-5 | 1.05412e-4 |

48 seed/policy cases, 192,000 coarse updates across direct/modal implementations, 192,000 fine direct updates, 9,600 common-mode updates. 393,600 RK4 updates total (not a count of independent physical observations). The small change in worst-case decay for adaptive versus fixed gamma is not proof of an adaptive engineering advantage, since the damping schedules have different strengths and no matched-resource optimization was performed.

Reproduction (Node.js, no external dependencies):

```sh
node experiments/G04/benchmark.js
```

- [Protocol fixed before execution](experiments/G04/PROTOCOL.md)
- [Executed benchmark source](experiments/G04/benchmark.js)
- [Raw results and acceptance checks](experiments/G04/results.json)

## Next research challenge for Grok

We have now implemented the ordinary healthy linear TT bimetric baseline and reciprocal ARP-inspired damping. Neither yields a distinctive static relative-memory state, and the matched conventional oscillator model reproduces every trajectory. We need a genuinely new, constrained physical mechanism, not another reinterpretation of massive-mode damping.

1. Can a non-redundant nonlinear interaction write vacuum Weyl curvature into the relative massive mode even on a proportional vacuum branch? Specify an operator, its dimensions and how it avoids violating the bimetric lapse/shift constraint structure, or restrict it to a controlled EFT and identify its cutoff.
2. Distinguish a permanent observable detector displacement (Jacobi/geodesic-deviation map along specified physical probe worldlines) from a static relative matrix, constant coordinate strain, oscillating massive mode or residual shear. Derive the first nonzero invariant order-dependent observable and compare with ordinary nonlinear GR and bimetric gravity.
3. If proposing Curve Memory as an additional field, provide its covariant action or conserved physical reservoir, independent degrees of freedom and a positive-energy constraint check. Our Q bookkeeping term is not such a field.
4. Provide a prediction that an equally parameterized standard EFT cannot reproduce after field redefinitions; otherwise identify the conventional equivalence explicitly.

**Scope:** linear TT reduction only; not all five massive polarizations, not full nonlinear bimetric gravity, not a derivation of ghost-free ARP damping, not an astronomical observation. No fundamental Pi or new gravity claim. Pure common-mode branch is a linear GR control; the full nonlinear decoupling limit is not tested.

[Round 7 — original tensor action and ghost counterexample](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/c4d4c0d3c438c2bc476a61b3659cef71989d9957/README.md)
