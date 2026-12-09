Polyatomic Ion Study Game

Current version: 1.1

## Changelog
- 1.1 (2026-12-08): OpenStax-style equations. A chemical equation that ends a sentence in feedback, hints or step-by-step (H₂O + H⁺ → H₃O⁺) sits on its own centered line (shared games/brand/mathfmt.v1.js). Display only.

## Checks
`tools/check-builder.js`, `tools/check-table.js`, `tools/check-deeplink.js` (Playwright) and `tools/check-mathfmt.js` (equation display: wording unchanged, no empty or italic lines). Run all with `node run-checks.js polyatomic` from the github folder.
