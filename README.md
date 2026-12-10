Polyatomic Ion Study Game

Current version: 1.2

## Changelog
- 1.2 (2026-12-09): Class-method wording (CHEM 3A alignment, batch 1). The older bi- names count: “biphosphate” for HPO₄²⁻ is now accepted (bicarbonate, bisulfate and bisulfite already were). Answers show the Green Sheet hydrogen name and mention the bi- name; the hydrogen tip and the rules line say bi- = one H.
- 1.1 (2026-12-08): OpenStax-style equations. A chemical equation that ends a sentence in feedback, hints or step-by-step (H₂O + H⁺ → H₃O⁺) sits on its own centered line (shared games/brand/mathfmt.v1.js). Display only.

## Checks
`tools/check-builder.js`, `tools/check-table.js`, `tools/check-deeplink.js` (Playwright) and `tools/check-mathfmt.js` (equation display: wording unchanged, no empty or italic lines). Run all with `node run-checks.js polyatomic` from the github folder.
