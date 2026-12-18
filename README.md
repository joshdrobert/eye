# Ophthalmology

[Open the calculator site](https://joshdrobert.github.io/eye/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [Spherical equivalent](https://joshdrobert.github.io/eye/spherical-equivalent/)

Summarize a single eye’s spherocylindrical refraction in diopters.

Sphere + cylinder ÷ 2

Signed sphere (D) = -3.0 · Signed cylinder (D) = -1.5 → -3.75 D

Keep the cylinder sign. The result omits axis and residual astigmatism.

[Prescription for astigmatic ametropia revisited.](https://pmc.ncbi.nlm.nih.gov/articles/PMC11826581/)

[Further reading on PubMed](https://pubmed.ncbi.nlm.nih.gov/36943975/) · Spherical equivalent section, algebraic addition of half the cylinder.

### [Snellen to logMAR](https://joshdrobert.github.io/eye/snellen-to-logmar/)

Convert a complete Snellen line to logarithmic visual acuity.

log₁₀(denominator ÷ numerator)

Snellen numerator (ft or m) = 20.0 · Snellen denominator (same unit) = 40.0 → 0.301 logMAR

Use the same units for both values. Partial lines and nonchart acuities are excluded.

[Color vision in anterior ischemic optic neuropathy.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7453125/)

[Further reading on PubMed](https://pubmed.ncbi.nlm.nih.gov/22913870/) · Visual acuity conversion equation for Snellen fractions.

### [LASIK residual stromal bed](https://joshdrobert.github.io/eye/lasik-residual-stromal-bed/)

Estimate remaining stromal thickness after flap creation and ablation.

Preoperative thickness − flap thickness − ablation depth

Preoperative corneal thickness (µm) = 540.0 · Flap thickness (µm) = 110.0 · Ablation depth (µm) = 85.0 → 345.0 µm

Use matched central thickness measurements. Residual thickness alone cannot establish surgical eligibility.

[Diffuse lamellar keratitis after laser in situ keratomileusis with femtosecond laser flap creation.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3360807/)

[Further reading on PubMed](https://pubmed.ncbi.nlm.nih.gov/35858196/) · Methods, calculated residual bed thickness after femtosecond flap creation.

### [LASIK percent tissue altered](https://joshdrobert.github.io/eye/lasik-percent-tissue-altered/)

Express flap thickness and ablation depth as a share of central corneal thickness.

100 × (flap thickness + ablation depth) ÷ central corneal thickness

Preoperative central corneal thickness (µm) = 540.0 · Flap thickness (µm) = 110.0 · Ablation depth (µm) = 85.0 → 36.111 %

Use matched central thickness measurements. This metric alone cannot predict ectasia.

[Ectasia risk factors in refractive surgery.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4844427/)

[Further reading on PubMed](https://pubmed.ncbi.nlm.nih.gov/30690129/) · LASIK PTA equation using central corneal thickness, expressed here as a percentage.

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.

### [Vertex distance conversion](./vertex-distance/)

Convert one principal meridian from the spectacle plane to the corneal plane.

Corneal power = spectacle power ÷ (1 − distance in mm × spectacle power ÷ 1000)

[Evaluation of Ocular Residual Astigmatism in Eyes with Myopia and Myopic Astigmatism and Its Interaction with Other Forms of Astigmatism](https://pmc.ncbi.nlm.nih.gov/articles/PMC9762676/)

[Further reading on PubMed](https://pubmed.ncbi.nlm.nih.gov/19278459/)
