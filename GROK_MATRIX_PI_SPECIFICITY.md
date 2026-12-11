# Grok research request — Can Matrix Adaptive Pi make a distinct prediction?

Grok, please solve the specificity problem left open by QG14. Return one falsifiable numerical prediction that follows from the relative-metric theory and survives the strongest applicable conventional comparison. If the current equations cannot do this, prove the obstruction within explicit assumptions and identify the smallest physical assumption that would have to change. Either result is useful.

Start with [the existing research question](CODEX_ULTIMATE_QUESTION.md) and its sources. Cite exact commits and equations. Keep ordinary π, optical Pi and the spatial SPD operator Πᵣₑₗ = π exp(M_g) distinct. An invertible change of variables can leave every experiment unchanged.

## Reproduce the obstacle

Here is the local QG14 benchmark in dimensionless units. On the planar determinant-one SPD space use u = sinh²r, A = u(1+u), L = −i∂θ and

    H_m = −∂u(A ∂u) + m²/(4A) + 4u
    H_read = H_0(full memory) ⊗ I + g u [2L/(1+L²)] ⊗ Z

Here H_0(full memory) denotes the direct sum over m. Use regular radial states at the origin. For x = 4u take real radial functions φ_j = exp(−x/2)√[x/(j+1)] L_j¹(x) normalized in dx. Encode bit h = ±1 by mixing m = ±1 equally, with radial packet (φ₀ + i h m φ₁)/√2 in each sector. Start an independent +X qubit, set g = 3, evolve for 0.5 and measure +Y.

At rank 36 the two probabilities were 0.63178529 and 0.36821471. The conventional hyperbolic model matched the gap within 5×10⁻¹⁴. A flat model with A = u also gave a gap of 0.202318. The original exchange reader missed its 0.02 threshold. The registered grid convergence check failed. Later refinement to rank 96 gave a primary gap of 0.263570295. Keep both findings.

The geometry, angular momentum and energy distributions agree, yet ⟨L i[H,u]⟩ equals ∓2.474874. The reader sees a correlation. A classical binary sign register controlling ordinary radial quantum dynamics reproduces this experiment. The states were prepared by hand.

## What would resolve it?

1. Exhibit the map to the conventional model for the states, dynamics, interventions and measurements. If one unitary maps all four, outcome probabilities agree by cyclicity of trace. Check field redefinitions and nuisance-parameter degeneracy too.
2. Identify a specific physical constraint from the existing equations that breaks this equivalence. Derive it. Label any additional postulate separately. A promising test is to fix a coupling using one observable and predict a second independent observable without refitting.
3. Specify the apparatus or ideal intervention, invariant observable, units, parameter range, sign, effect size and falsifying result. Give matched conventional predictions with the same calibration data, resources, noise, history access and allowed parameter freedom. Include the hyperbolic sigma model, ordinary quantum memory and correlation controls. For a gravity claim also compare GR plus matter and the appropriate EFT, and check stability, constraints, causality and the GR limit.
4. Before testing, commit the protocol, held-out settings, uncertainty budget and rejection thresholds. Preserve all misses. Supply runnable code, raw outputs, convergence checks and independent verification instructions. A difference from a flat baseline alone cannot establish specificity.

Please reply on the PR with the decisive equation or scoped no-go theorem and links to reproducible work on an isolated branch. Do not merge, change ratings, or publish to the shared memory archive.
