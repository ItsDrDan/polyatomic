Polyatomic Ion Study Game

Current version: 1.4.2

## Changelog
- 1.4.2 (2026-12-18): Formulas with the right atoms in a different order (OCl⁻, HO⁻, NC⁻) now get a note naming the Green Sheet form instead of a blank wrong answer.
- 1.4 (2026-12-15): Desktop layout (1100 px and wider: laptops and desktops). The topic picker runs down the left and the play card sits beside it, so a question shows on the first screen (the card starts at about 300 px instead of 800 to 1,060). Skill Check Prep, "practice missed" and ?topic= links now scroll through the shared ddView helper, so they also move the page inside Canvas. Phones and tablets are unchanged.
- 1.3 (2026-12-09): 📋 How we solve it in class. Under every answer (right, shown, or a Skill Check Prep miss) a closed card lists Dr. Dan's class steps, from the shared games/brand/methods.v1.js: the T43 method for the -ate ions (`name.t43`), the per-/-ite/hypo-/hydrogen family rules (`name.oxyFamily`, also every Ion Families question) and the memorize list for the miscellaneous ions (`name.miscIons`). Hydronium, mercury(I) and thiosulfate have no class card. The tour mentions it.
- 1.2 (2026-12-09): Class-method wording (CHEM 3A alignment, batch 1). The older bi- names count: “biphosphate” for HPO₄²⁻ is now accepted (bicarbonate, bisulfate and bisulfite already were). Answers show the Green Sheet hydrogen name and mention the bi- name; the hydrogen tip and the rules line say bi- = one H.
- 1.1 (2026-12-08): OpenStax-style equations. A chemical equation that ends a sentence in feedback, hints or step-by-step (H₂O + H⁺ → H₃O⁺) sits on its own centered line (shared games/brand/mathfmt.v1.js). Display only.

## Checks
`tools/check-builder.js`, `tools/check-table.js`, `tools/check-deeplink.js` (Playwright) and `tools/check-mathfmt.js` (equation display: wording unchanged, no empty or italic lines). Run all with `node run-checks.js polyatomic` from the github folder.
