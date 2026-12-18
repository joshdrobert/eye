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

## Additional measures

### [Astigmatic power vectors](./power-vectors/)

J0 = −C cos(2α) ÷ 2 and J45 = −C sin(2α) ÷ 2

Minus cylinder (D): -2.0, Cylinder axis (°): 30.0 → 0.5 D · J0

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC9704684/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6853724/)

### [Keratometrical power](./k-radius/)

337.5 ÷ radius in mm

Anterior radius (mm): 7.5 → 45.0 D

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC11902320/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6849235/)

### [Induced astigmatism](./sia/)

√(pre² + post² − 2 × pre × post × cos[2 × axis difference])

Preoperative magnitude (D): 2.0, Preoperative steep axis (°): 90.0, Postoperative magnitude (D): 1.0, Postoperative steep axis (°): 90.0 → 1.0 D

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC3754433/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC13804703/)

### [Munnerlyn depth estimate](./munnerlyn/)

Magnitude × diameter² ÷ 3

Myopic correction magnitude (D): 4.0, Optical zone diameter (mm): 6.0 → 48.0 µm

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC11790861/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7856965/)

### [IOL prediction error](./iol-error/)

Postoperative SE − predicted SE

Postoperative SE (D): -0.75, Predicted SE (D): -0.25 → -0.5 D

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225474/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4828549/)

### [Endothelial cell loss](./endothelial-loss/)

100 × (baseline − follow-up) ÷ baseline

Baseline density (cells/mm²): 2500.0, Follow-up density (cells/mm²): 2250.0 → 10.0 %

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC3334211/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6090136/)

### [Mean ocular perfusion pressure](./mopp/)

⅔ × [diastolic + (systolic − diastolic) ÷ 3] − IOP

Systolic BP (mmHg): 120.0, Diastolic BP (mmHg): 75.0, Intraocular pressure (mmHg): 15.0 → 45.0 mmHg

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC2662722/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC13802815/)

### [Cup–disc asymmetry](./cup-disc/)

Absolute difference in vertical ratios

Right vertical CDR (ratio): 0.6, Left vertical CDR (ratio): 0.35 → 0.25 ratio

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC5583682/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC1705623/)

### [Axial length to radius](./al-cr/)

Axial length ÷ mean radius

Axial length (mm): 24.0, Mean corneal radius (mm): 8.0 → 3.0 ratio

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC12358280/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10123270/)

### [OCTA lateral scale](./octa-scale/)

3.382 × 0.01306 × (axial length − 1.82) × nominal length

Axial length (mm): 24.46, Nominal scan length (mm): 3.0 → 3.0 mm

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC7829168/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11297304/)

### [Prentice prism magnitude](./prentice/)

Absolute power × decentration in mm ÷ 10

Meridional power (D): -5.0, Decentration (mm): 4.0 → 2.0 Δ

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252047/) · [Related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12501063/)
