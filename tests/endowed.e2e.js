// Progrès offert (endowed.js) : la 1re case d'une barre neuve = un vrai pas déjà fait : node tests/endowed.e2e.js  (serveur : python3 -m http.server 8154)
const { chromium } = require("playwright");
const URL = process.env.URL || "http://localhost:8154/";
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
  const show = async f => { await p.waitForTimeout(250); await clean(); await p.evaluate(f); await p.waitForTimeout(500); };
  const eoOf = sel => p.evaluate(sel => { const e = document.querySelector(sel); return e && { gift: e.querySelector(".eo-gift").textContent, em: e.querySelector("em").textContent, segs: e.querySelectorAll(".eo-segs i").length, on: e.querySelectorAll(".eo-segs i.on").length, txt: e.textContent } }, sel);

  // point de départ : rien d'entamé, voyage neutralisé, aucun parcours commencé
  await p.evaluate(() => { localStorage.removeItem("hn_resume"); S.cyber.done = {}; S.parc.les = {}; S.parc.exam = {}; S.games.sudoku = null; S.games.cw = null; S.kai = S.kai || {}; S.kai.spent = S.xp; S.hn.v = 0; delete S.hn.kr; delete S.hn.cn; S.hn.dest = "jp"; save() });
  await show(() => go("home"));
  ok(!(await p.$("#view .eo")), "aucun niveau ouvert par un examen : pas de pas offert");
  await show(() => R.course("cy"));
  ok(!(await p.$("#view .eo-first")), "1er niveau : pas de case offerte (rien n'a été fait avant)");

  // 1. Cyber : examen de l'Introduction réussi aujourd'hui, niveau « Les bases » tout neuf
  const N = await p.evaluate(() => NOC.cyberBases.length);
  const rw0 = await p.evaluate(() => ({ xp: S.xp, tk: S.hn.tk || 0 }));
  await p.evaluate(() => { NOC.cyber.forEach((_, i) => S.cyber.done[i] = 1); S.parc.exam["cy-intro"] = { ok: true, last: today() }; save() });
  await show(() => go("home"));
  let c = await p.evaluate(() => { const e = document.querySelector("#view .rs-card"); return e && { kind: e.dataset.kind, t: e.textContent } });
  ok(c && c.kind === "new" && /Les bases/.test(c.t) && /Nouveau niveau/.test(c.t), "accueil : la carte Reprendre propose le niveau neuf");
  let e = await eoOf("#view .rs-card .eo");
  ok(e && e.gift === "✓ Introduction", "sa barre commence par « ✓ Introduction » (l'examen réussi)");
  ok(e && e.em === `0/${N} leçons` && e.segs === N && e.on === 0, `et le compte reste juste : 0/${N} leçons, aucune case de leçon remplie`);
  ok(await p.evaluate(() => document.querySelectorAll("#view .rs-card").length === 1 && !document.querySelector("#view .rs-card .rs-bar")), "une seule carte, une seule barre");

  await show(() => R.parcours());
  e = await eoOf(`#view button.tile[onclick="R.course('cy')"] .eo`);
  ok(e && e.gift === "✓ Introduction" && e.em === `0/${N} leçons`, "Mes parcours : la tuile Cyber commence par « ✓ Introduction », 0/" + N);
  ok(await p.evaluate(() => !document.querySelector(`#view button.tile[onclick="R.course('en')"] .eo`)), "Anglais A1 (rien avant) : barre normale");

  await show(() => R.course("cy"));
  const first = await p.evaluate(() => { const f = document.querySelector("#view .eo-first"); return f && { t: f.textContent, next: (f.nextElementSibling || {}).className } });
  ok(first && /Examen « Introduction » réussi/.test(first.t) && /check/.test(first.next), "écran du parcours : 1re ligne cochée « Examen « Introduction » réussi », avant la leçon 1");
  ok(await p.evaluate(() => document.querySelectorAll("#view .eo-first").length === 1), "une seule case offerte (seulement le niveau en cours)");

  // le bouton Commencer mène à la 1re leçon du niveau (vrai toucher)
  await show(() => go("home"));
  await p.tap("#view .rs-go"); await p.waitForTimeout(500);
  ok(await p.evaluate(() => (document.querySelector("#view h2") || {}).textContent === NOC.cyberBases[0].t), "« Commencer » ouvre la 1re leçon des bases");

  // deux leçons réussies : les cases se remplissent pour de vrai
  await p.evaluate(() => { S.parc.les["cy-bases"] = [0, 1]; save() });
  await show(() => R.parcours());
  e = await eoOf(`#view button.tile[onclick="R.course('cy')"] .eo`);
  ok(e && e.em === `2/${N} leçons` && e.on === 2, `2 leçons faites : 2/${N}, 2 cases pleines`);
  await show(() => R.course("cy"));
  ok(await p.evaluate(() => /2\/\d+/.test(document.querySelector("#view .eo").textContent)), "même compte dans l'écran du parcours");

  // un vieil examen (plus de 21 jours) ne relance pas l'accueil
  await p.evaluate(() => { S.parc.les["cy-bases"] = []; S.parc.exam["cy-intro"].last = "2026-10-01"; localStorage.removeItem("hn_resume"); save() });
  await show(() => go("home"));
  ok(!(await p.evaluate(() => { const e = document.querySelector("#view .rs-card"); return e && e.dataset.kind === "new" })), "examen ancien : pas de carte « Nouveau niveau »");

  // 2. Voyage : la Corée commence par le Japon traversé
  await p.evaluate(() => { S.hn.v = 20; S.hn.kr = { v: 0, d: today() }; S.hn.dest = "kr"; S.hn.thSeen = { jp: 9, kr: 9, cn: 9 }; save() });
  await show(() => go("voyage"));
  e = await eoOf("#view .eo");
  ok(e && e.gift === "✓ Japon" && e.em === "0/20 étapes" && e.segs === 20 && e.on === 0, "Corée : « ✓ Japon » puis 0/20 étapes");
  ok(await p.evaluate(() => !!document.querySelector("#kgo") && document.querySelector("#kgo").closest(".card").contains(document.querySelector(".eo"))), "dans la carte « Prochaine étape »");
  await p.evaluate(() => { S.hn.kr.v = 3; save() });
  await show(() => R.voyage());
  e = await eoOf("#view .eo");
  ok(e && e.em === "3/20 étapes" && e.on === 3, "3 étapes en Corée : 3/20, 3 cases pleines");

  // 3. Thème : la route classique ouvre la bande
  const T = await p.evaluate(() => NOC.themes.jp[0].st.length);
  await show(() => hnTheme("jp", "table"));
  const th = await p.evaluate(() => { const s = document.querySelector("#view .rtstrip"); return s && { first: s.firstElementChild.className, n: s.children.length, ok: s.querySelectorAll(".rtpc.ok:not(.eo-pre)").length, cap: (document.querySelector("#view .eo-cap") || {}).textContent } });
  ok(th && /eo-pre/.test(th.first) && th.n === T + 1 && th.ok === 0, `thème « À table » : 1re case = route classique ✓, puis ${T} cartes, aucune cochée`);
  ok(th && /route classique du Japon/.test(th.cap), "avec une phrase qui dit d'où vient ce pas");
  ok(await p.evaluate(() => /Étape 1\//.test(document.querySelector("#view").textContent)), "le compteur d'étapes du thème reste « Étape 1/… »");

  const rw1 = await p.evaluate(() => ({ xp: S.xp, tk: S.hn.tk || 0 }));
  ok(rw1.xp === rw0.xp && rw1.tk === rw0.tk, "aucune récompense ne bouge (pétales et billets identiques)");
  ok(errs.length === 0, "zéro erreur de page " + errs.join(" | "));

  // captures jour et nuit : accueil (niveau neuf) et voyage
  await p.evaluate(() => { S.hn.dest = "jp"; S.hn.v = 0; delete S.hn.kr; S.parc.exam["cy-intro"].last = today(); localStorage.removeItem("hn_resume"); save() });
  await show(() => go("home")); await p.evaluate(() => document.querySelector("#view .rs-card").scrollIntoView({ block: "center" })); await p.waitForTimeout(1500);
  await p.screenshot({ path: process.env.SHOT_DAY || "/tmp/endowed-day.png" });
  await p.evaluate(() => document.documentElement.classList.add("night")); await p.waitForTimeout(500);
  await p.screenshot({ path: process.env.SHOT_NIGHT || "/tmp/endowed-night.png" });
  await p.evaluate(() => { S.hn.v = 20; S.hn.kr = { v: 3, d: today() }; S.hn.dest = "kr"; save() }); await show(() => go("voyage"));
  await p.evaluate(() => document.querySelector("#view .eo").scrollIntoView({ block: "center" })); await p.waitForTimeout(800);
  await p.screenshot({ path: process.env.SHOT_VOY || "/tmp/endowed-voy-night.png" });
  await p.evaluate(() => document.documentElement.classList.remove("night")); await show(() => R.course("cy"));
  await p.screenshot({ path: process.env.SHOT_COURSE || "/tmp/endowed-course-day.png" });
  await b.close(); console.log(fail ? fail + " échec(s)" : "OK"); process.exit(fail ? 1 : 0);
})();
