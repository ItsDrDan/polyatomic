#!/usr/bin/env node
/* OpenStax-style equation check (games/brand/mathfmt.v1.js). No browser: loads the game script in Node with a
   stub page, builds every ion in Write the Formula, Name the Ion and Charge Check plus many Ion Families questions,
   and runs the page's own display transform (mfDisp) on worked answers, feedback, mistake notes, hints and
   step-by-step reasons. Fails if the wording changes (ddMath.verify), an equation line is empty, or anything is
   set in italic (this game has no variables).
   Usage: node tools/check-mathfmt.js [Ion Families questions, default 600]   (MF_LIST=1 lists the centered lines) */
const fs = require('fs'), vm = require('vm'), path = require('path');
const M = require('../../games/brand/mathfmt.v1.js');
const N = +process.argv[2] || 600;
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
if (!html.includes('games/brand/mathfmt.v1.js')) { console.log('FAIL mathfmt.v1.js is not loaded by index.html'); process.exit(1); }
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'style' || k === 'dataset' || k === 'classList' ? new Proxy({}, { get: () => () => {}, set: () => true }) : k === 'value' || k === 'innerHTML' || k === 'textContent' ? '' : el(), apply: () => el(), set: () => true });
const ctx = { console, Math, JSON, Date, Number, String, Array, Object, Set, Map, RegExp, Error, Symbol, Proxy, Promise, isFinite, parseFloat, parseInt, URL, URLSearchParams,
  document: el(), navigator: { userAgent: 'node' }, location: { search: '', href: 'http://x/', pathname: '/' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, requestAnimationFrame: () => 0, addEventListener() {},
  history: { replaceState() {} }, getComputedStyle: () => ({}), Image: function () {}, fetch: () => Promise.reject(new Error('offline')), ddMath: M };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const s of scripts) { try { vm.runInContext(s, ctx, { timeout: 60000 }); } catch (e) { /* UI wiring needs a real page; the question builders are defined before it */ } }
const G = vm.runInContext('({ions, makeQ, qFamily, tip, mfDisp, MF})', ctx);
if (!G.MF) { console.log('FAIL ddMath was not picked up by the page script'); process.exit(1); }
let n = 0, eqs = 0, fails = 0; const seen = new Set(), lines = new Set();
const fail = (m, t) => { fails++; if (fails <= 15) console.log('FAIL', m, '\n     ', String(t).slice(0, 220)); };
function test(before, where, fmt) {
  if (!before) return; if (seen.has(before)) return; seen.add(before); n++;
  const after = fmt ? fmt() : G.mfDisp(before);
  for (const p of M.verify(before, after)) fail(where + ': ' + p, before);
  if (/<span class="dd-eq">\s*<\/span>/.test(after)) fail(where + ': empty equation', before);
  if (/<i class="dd-v">/.test(after)) fail(where + ': italic in a game with no variables', after);
  if (/<button[^>]*>(?:(?!<\/button>)[\s\S])*dd-eq/.test(after)) fail(where + ': equation inside a button', after);
  eqs += (after.match(/class="dd-eq"/g) || []).length;
  if (process.env.MF_LIST) for (const m of after.matchAll(/<span class="dd-eq">((?:(?!<\/span><\/span>)[\s\S])*)/g)) lines.add(M.plain(m[1]));
}
function all(q, where) {
  if (!q) return;
  if (q.solution) { test(`<b>Correct!</b> <span class="xp-pop">+17 XP</span><div class="sol">${q.solution}</div>`, where + ' solution'); test(`<b>Answer: ${q.answer}</b><div class="sol">${q.solution}</div>`, where + ' answer'); }
  if (q.hint) { const h = q.hint.startsWith('Professor Tip') ? q.hint : 'Professor Tip: ' + q.hint; test(G.tip(h), where + ' hint', () => G.tip(G.mfDisp(h))); }
  for (const c of q.choices || []) if (c.why) test(`<b>Not quite.</b> ${c.why}`, where + ' choice why');
  for (const s of q.steps || []) { const r = (s.choices || []).find(c => c.ok); if (r) test(`<b>${r.html}</b>${s.why ? '. ' + s.why : ''}`, where + ' step');
    for (const c of s.choices || []) if (!c.ok) test('Not that one. ' + (c.why || 'Try another.'), where + ' step why'); }
  if (typeof q.check === 'function') for (const w of ['SO4', 'SO4^2-', 'NO3-', 'NO2-', 'ClO3-', 'ClO4-', 'NH4+', 'NH4-', 'H3O+', 'HCO3-', 'CO3^2-', 'PO4^3-', 'HPO4^2-', 'x', 'sulfite', 'sulfate', 'nitrite', 'chlorite', '2-', '1+', '3-'])
    { let r; try { r = q.check(w); } catch (e) { continue; } if (r && r.note) test(`<b>Not quite.</b> ${r.note}`, where + ' mistake note'); }
}
for (const mode of ['n2f', 'f2n', 'charge']) for (const ion of G.ions) { let q; try { q = G.makeQ(mode, ion); } catch (e) { fail(mode + ' could not build ' + (ion && ion.name), e.message); continue; } all(q, mode); }
for (let i = 0; i < N; i++) { let q; try { q = G.qFamily({}); } catch (e) { continue; } all(q, 'family'); }
const hy = G.mfDisp('Hydronium is water plus H⁺: H₂O + H⁺ → H₃O⁺. It is positive.');
if (!/<span class="dd-eq">/.test(hy)) fail('a stand-alone chemical equation is not centered', hy);
if (process.env.MF_LIST) console.log([...lines].join('\n'));
console.log(`${fails ? 'FAILED' : 'OK'} mathfmt: ${n} distinct texts, ${eqs} centered equation lines, ${fails} problems`);
process.exit(fails ? 1 : 0);
