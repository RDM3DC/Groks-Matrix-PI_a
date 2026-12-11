# QG02 — sequential quantum memory intervention (Round 24)

## Result
A writer couples to an ordinary quantum oscillator, is removed, and a reader couples later. This probes time-separated mediator backreaction rather than the simultaneous coupling of QG01. There is no direct writer-reader interaction in this Hamiltonian. It is not derived from gravity or Matrix Adaptive Pi. All ten implemented checks passed, with a limitation to the zero-coupling control noted below.

Use dimensionless H=a†a+g Z(a+a†), vacuum mediator and pulse duration T=pi/2. In the interaction picture writer displacement alpha=g(1-exp(iT)), reader displacement b=alpha exp(i(T+w)), w the wait. A definite writer Z=s leaves |s alpha>. The reader starts in |+>; its complex normalized coherence K=2 rho_01 is the characteristic function of D(2b) in the stored oscillator state. Thus

$$
K_s=\exp(-2|b|^2)\exp[4is\,\mathrm{Im}(b\alpha^*)].
$$

Opposite writer preparations give a retarded sign-dependent phase; exogenous noise independent of writer cannot explain it. An ordinary causal classical oscillator displacement with Gaussian readout fluctuations can explain these definite-write single-time readouts exactly. Backreaction alone is not a quantum witness.

For a coherent writer |+>, measurement of writer X prepares even/odd superpositions of |alpha> and |-alpha>, with probabilities p_±=(1±exp(-2|alpha|²))/2. Their characteristic functions follow from <u|D(d)|v>=exp[(dv*−d*v)/2]<u|v+d>, using the usual coherent-state overlap. With a classical incoherent writer mixture and independently fair label, the conditioned characteristic equals the mixture, unlike the cat readouts. The fair-label model also differs in label probabilities; even a label biased independently to match p_± still has identical conditioned coherence. Outcome averaging restores the mixture; there is no unconditional signal from choice of the writer measurement basis. This rejects only the specified incoherent model, not arbitrary classical contextual or outcome-correlated mediators. The ordinary quantum oscillator remains the exact conventional explanation. No assertion of a new gravitational observable.

## Executed experiment
Preregistered 3 couplings g=.1,.25,.4, 5 waits 0,pi/4,pi/2,pi,3pi/2. Integrate Fock states by RK4 at N=16/32 and 2048 steps/pulse, refine N=32 to 4096. Compare five complex coherences and two probabilities across all 15 combinations and three configurations. Max entry error 2.569469e-12, norm error 8.881785e-15, cutoff difference 2.555331e-12, step difference 1.442735e-13. Outcome average discrepancy 2.220447e-16, definite-writer causal control discrepancy 2.237727e-16. Minimum conditioned outcome probability .01960528. Ten implemented checks pass. The no-write check in code sets both couplings to zero, so it is a zero-coupling control, not an independently integrated writer-off/reader-on control; a stronger reader-on reset experiment is still open. Cat formulas at g=0 have an undefined odd outcome (zero probability); that branch is not used in the zero-coupling check. No fitted data or hardware.

At g=.25, w=0: K_plus=.6834619864+i .3733769849, K_minus=conjugate; sign contrast .7467539698. Mixture K=.6834619864; conditioned even K=.7252035520, odd K=.3477920391; maximum contrast .3356699473; odd probability .1105996085. At wait pi/2 sign contrast vanishes (roundoff); at pi it reverses. At g=.4,w=pi/2 the conditioned contrast is .5513240807. These numbers are dimensionless readout differences, not gravitational strain or statistical detection.

- [Protocol](experiments/QG02-intervention/PROTOCOL.md)
- [Executable](experiments/QG02-intervention/benchmark.js)
- [Results](experiments/QG02-intervention/results.json)
- [Round 23](https://github.com/RDM3DC/Groks-Matrix-PI_a/blob/2dfca146f8c27e6565f7f36be360f7ce9d1d0824/README.md)

Reproduce with node experiments/QG02-intervention/benchmark.js.

## Ultimate Codex research question
Read [CODEX_ULTIMATE_QUESTION.md](CODEX_ULTIMATE_QUESTION.md). The challenge is to construct, or rigorously rule out within declared assumptions, a healthy covariant quantum geometric-memory theory with a genuinely distinguishable invariant observable. No numerical target or prize is evidence. Do not promote standard dynamics or change registry scores. Prior-art anchors include [Donoghue, GR as quantum EFT](https://doi.org/10.1103/PhysRevD.50.3874), [locality assumptions](https://doi.org/10.1103/PhysRevD.108.L101702), and [mediator dynamics beyond entanglement](https://doi.org/10.1103/njws-rs11). No full literature review or novelty claim.
