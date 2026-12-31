# Obesity Subtype Calculator

Open `index.html` with internet access for Tailwind CSS and Chart.js. The bilingual form and batch CSV tool run locally in the browser using `js/ridge7.js`. No build step is required.

For research in adults with BMI ≥ 30 kg/m². Not for clinical decisions.

- Input: ID, SBP (mmHg), HbA1c (mmol/mol), TG (mmol/L), HDL-C (mmol/L), Creatinine (µmol/L), ALT (U/L), WHR (ratio).
- The UK Biobank multinomial ridge model clips raw values at fixed percentile limits, standardises them, and assigns the subtype with the highest linear score. Softmax scores describe relative fit, not disease risk.
- Output: ID and subtype (LRO, RDO, HGO, HTO or DHO). Recalculate historical results using the original measurements.
- To verify, import `examples/example_input.csv` and compare the parsed output with `examples/example_output.csv`. The last two examples test a classification boundary.
