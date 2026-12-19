// Effet Zeigarnik (resume.js) : « Reprendre là où tu t'es arrêtée » : node tests/resume.e2e.js  (serveur : python3 -m http.server 8152)
const { chromium } = require("playwright");
const URL = process.env.URL || "http://localhost:8152/";
let fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(3000);
  const s = await p.$(".env-seal"); ok(!!s, "le sceau de la lettre est là");
  if (s) { const bb = await s.boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(3500); }
  const clean = () => p.evaluate(() => document.querySelectorAll(".seal-wrap,.hn-pop,.txtpop").forEach(x => x.remove()));
  const t = await p.$("#txok"); if (t) { await t.tap(); await p.waitForTimeout(600); }
  await clean();
  const home = async () => { await p.waitForTimeout(300); await clean(); await p.evaluate(() => go("home")); await p.waitForTimeout(600); return p.evaluate(() => { const c = document.querySelector("#view .rs-card"); return c && { kind: c.dataset.kind, t: c.textContent.replace(/\u00a0/g, " "), prev: (c.previousElementSibling || {}).className || "" } }) };
  // rien d'entamé, voyage neutralisé : pas de carte
  await p.evaluate(() => { localStorage.removeItem("hn_resume"); S.cyber.done = {}; S.parc.les = {}; S.games.sudoku = null; S.games.cw = null; S.kai = S.kai || {}; S.kai.spent = S.xp; save() });
  ok(!(await home()), "rien d'entamé : pas de carte");

  // 1. une leçon ouverte puis abandonnée
  await p.evaluate(() => openLesson("cy", "intro", 0)); await p.waitForTimeout(400);
  const xp0 = await p.evaluate(() => S.xp);
  let c = await home();
  const title = await p.evaluate(() => NOC.cyber[0].t);
  ok(c && c.kind === "les", "leçon ouverte sans la finir : la carte apparaît");
  ok(c && /Reprendre là où tu t'es arrêtée/.test(c.t) && c.t.includes(title), "elle nomme la leçon (« " + title + " »)");
  ok(c && /0\/\d+ leçons/.test(c.t), "petite barre N/M");
  ok(c && /has-branch/.test(c.prev), "placée juste sous « Ta lettre du jour »");
  ok(await p.evaluate(() => document.querySelectorAll("#view .rs-card").length === 1), "une seule carte");
  await p.tap("#view .rs-go"); await p.waitForTimeout(500);
  ok(await p.evaluate(t => (document.querySelector("#view h2") || {}).textContent === t && !!document.querySelector("#go"), title), "le bouton mène à la bonne leçon");

  // on la finit (vraies réponses tapées)
  await p.tap("#go"); await p.waitForTimeout(300);
  for (let g = 0; g < 30 && !(await p.$("#cq .pe-card")); g++) {
    const k = await p.evaluate(() => { const q = document.querySelector("#cq h3"); const z = NOC.cyber[0].qz.find(x => x.q === (q && q.textContent)); if (!z) return -1; return [...document.querySelectorAll("#cq .opt")].findIndex(o => o.textContent === z.o[z.a]) });
    if (k < 0) break; await p.tap(`#cq .opt[data-k="${k}"]`); await p.waitForTimeout(120);
    const d = await p.$("#dn"); if (d) { await d.tap(); await p.waitForTimeout(150) }
  }
  await p.waitForTimeout(1200); await clean();
  ok(await p.evaluate(() => !!S.cyber.done[0]), "leçon réussie");
  ok(await p.evaluate(x0 => S.xp - x0, xp0) === 20, "récompense inchangée : +20");
  await p.evaluate(() => { S.kai.spent = S.xp; save() });
  c = await home();
  ok(!c, "leçon finie (niveau encore loin du bout) : la carte disparaît");

  // 2. un niveau où il ne reste que 2 leçons
  const n = await p.evaluate(() => NOC.cyber.length);
  await p.evaluate(n => { for (let i = 0; i < n - 2; i++) S.cyber.done[i] = 1; save() }, n);
  c = await home();
  ok(c && c.kind === "lvl" && /Plus que 2 leçons/.test(c.t) && c.t.includes(`${n - 2}/${n}`), "plus que 2 leçons dans le niveau : « Plus que 2 leçons », " + (n - 2) + "/" + n);
  await p.tap("#view .rs-go"); await p.waitForTimeout(500);
  ok(await p.evaluate(n => (document.querySelector("#view h2") || {}).textContent === NOC.cyber[n - 2].t, n), "elle mène à la prochaine leçon du niveau");
  await p.evaluate(() => { S.cyber.done = {}; save() });

  // 3. une grille de mots croisés entamée, plus récente que la leçon
  await p.evaluate(() => go("cw")); await p.waitForTimeout(500);
  await p.evaluate(() => { S.games.cw.found = [0]; save() });
  c = await home();
  ok(c && c.kind === "cw" && /1\/\d+ mots/.test(c.t), "grille de mots croisés entamée : « 1/N mots »");
  await p.tap("#view .rs-go"); await p.waitForTimeout(500);
  ok(await p.evaluate(() => cur === "cw"), "elle rouvre la grille");

  // 4. un sudoku entamé
  await p.evaluate(() => sdkStart(1)); await p.waitForTimeout(900);
  await p.evaluate(() => { const g = S.games.sudoku; const i = g.puz.findIndex(v => !v); g.cur[i] = g.sol[i]; save() });
  c = await home();
  ok(c && c.kind === "sdk" && /1\/\d+ cases/.test(c.t), "sudoku entamé (le plus récent) : « 1/N cases »");
  await p.tap("#view .rs-go"); await p.waitForTimeout(500);
  ok(await p.evaluate(() => cur === "sudoku" && !!document.querySelector("#view .sdk")), "elle rouvre la grille de sudoku");
  await p.evaluate(() => { S.games.sudoku = null; S.games.cw = null; save(); localStorage.removeItem("hn_resume") });

  // 5. rien d'entamé mais l'étape de voyage presque payée
  await p.evaluate(() => { S.hn.dest = "jp"; S.hn.v = 0; S.kai.spent = S.xp - 40; save() });
  c = await home();
  ok(c && c.kind === "voy" && /40\/50/.test(c.t), "étape de voyage à 80 % : « Encore 10 pétales », 40/50");
  await p.evaluate(() => { S.kai.spent = S.xp; save() });
  ok(!(await home()), "et plus rien : plus de carte");

  ok(errs.length === 0, "zéro erreur de page " + errs.join(" | "));
  // captures jour et nuit
  await p.evaluate(() => { localStorage.setItem("hn_resume", JSON.stringify({ les: { c: "nl", l: "A1", j: 1, ts: Date.now() } })); });
  await home(); await p.evaluate(() => document.querySelector("#view .rs-card").scrollIntoView({ block: "center" })); await p.waitForTimeout(1500);
  await p.screenshot({ path: process.env.SHOT_DAY || "/tmp/resume-day.png" });
  await p.evaluate(() => { document.documentElement.classList.add("night") }); await p.waitForTimeout(500);
  await p.screenshot({ path: process.env.SHOT_NIGHT || "/tmp/resume-night.png" });
  await b.close(); console.log(fail ? fail + " échec(s)" : "OK"); process.exit(fail ? 1 : 0);
})();
