// Lois de l'UX (elan.js) : fin de séance avec Chun + « Plus que N étapes » : node tests/ux.e2e.js  (serveur : python3 -m http.server 8140)
const { chromium } = require("playwright");
const URL = process.env.URL || "http://localhost:8140/";
let fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(3000);
  const s = await p.$(".env-seal"); if (s) { const bb = await s.boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(3500); }
  await p.evaluate(() => document.querySelectorAll(".seal-wrap,.hn-pop,.txtpop").forEach(x => x.remove()));

  // 1. une leçon cyber réussie : Chun rappelle la leçon et les pétales
  const xp0 = await p.evaluate(() => S.xp);
  await p.evaluate(() => { S.cyber.done = {}; save(); cyLesson(0) }); await p.waitForTimeout(400);
  await p.tap("#go"); await p.waitForTimeout(300);
  const n = await p.evaluate(() => NOC.cyber[0].qz.length);
  for (let i = 0; i < n; i++) {
    const a = await p.evaluate(i => NOC.cyber[0].qz[i].a, i);
    await p.tap(`#cyq .opt[data-k="${a}"]`); await p.waitForTimeout(150); await p.tap("#qn"); await p.waitForTimeout(200);
  }
  await p.waitForTimeout(600);
  const card = await p.evaluate(() => { const c = document.querySelector("#cyq .pe-card"); return c && { t: c.textContent.replace(/\u00a0/g, " "), img: c.querySelector("img").getAttribute("src") } });
  const title = await p.evaluate(() => NOC.cyber[0].t);
  ok(!!card, "fin de leçon : la carte de Chun apparaît");
  ok(card && card.t.includes(title), "elle rappelle ce qu'elle vient d'apprendre (« " + title + " »)");
  ok(card && /\+30 🌸/.test(card.t), "elle montre les pétales gagnés (+30, inchangé)");
  ok(card && /chun-fete/.test(card.img), "sans faute : Chun fait la fête");
  ok(await p.evaluate(x0 => S.xp - x0, xp0) === 30, "récompense inchangée : +30");

  // 2. une leçon de parcours (drill) : la carte apparaît aussi
  await p.evaluate(() => openLesson("cy", "bases", 0)); await p.waitForTimeout(300); await p.tap("#go"); await p.waitForTimeout(200);
  for (let g = 0; g < 30 && !(await p.$("#cq .pe-card")); g++) { const o = await p.$("#cq .opt"); if (!o) break; await o.tap(); await p.waitForTimeout(120); const d = await p.$("#dn"); if (d) { await d.tap(); await p.waitForTimeout(150) } }
  ok(!!(await p.$("#cq .pe-card")), "fin de leçon de parcours : Chun est là aussi");

  // 3. défi express
  await p.evaluate(() => runDefi("cul")); await p.waitForTimeout(300);
  for (let g = 0; g < 6; g++) { const o = await p.$("#dz .opt"); if (!o) break; await o.tap(); await p.waitForTimeout(120); const q = await p.$("#qn"); if (q) { await q.tap(); await p.waitForTimeout(150) } }
  const dz = await p.evaluate(() => (document.querySelector("#dz .pe-card") || {}).textContent || "");
  ok(/Culture éclair/.test(dz), "fin de défi express : Chun rappelle le défi");

  // 4. goal gradient : accueil et voyage
  await p.evaluate(() => { S.hn.v = 3; S.hn.dest = "jp"; save(); go("home") }); await p.waitForTimeout(700);
  const home = await p.evaluate(() => ((document.querySelector("#view .has-chun .pe-goals") || {}).textContent || "").replace(/\u00a0/g, " "));
  ok(/Plus que 2 étapes avant le mont Fuji/.test(home), "accueil : « Plus que 2 étapes avant le mont Fuji »");
  ok(/Encore \d+ pétales? avant « /.test(home), "accueil : « Encore N pétales avant <rang> »");
  await p.evaluate(() => { S.hn.v = 4; save(); go("home") }); await p.waitForTimeout(500);
  ok(await p.evaluate(() => !!document.querySelector("#view .pe-goal.near") && /Plus qu'une étape avant le mont Fuji/.test(document.querySelector("#view .pe-goals").textContent)), "à une étape : « Plus qu'une étape », la barre brille");
  await p.evaluate(() => go("voyage")); await p.waitForTimeout(700);
  ok(await p.evaluate(() => /Plus qu'une étape avant le mont Fuji/.test((document.querySelector("#view .pe-goal") || {}).textContent || "")), "voyage : le but est dans la carte « Prochaine étape »");

  ok(errs.length === 0, "zéro erreur de page " + errs.join(" | "));
  await b.close(); console.log(fail ? fail + " échec(s)" : "OK"); process.exit(fail ? 1 : 0);
})();
