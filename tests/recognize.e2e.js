// Reconnaître plutôt que se souvenir (recognize.js) : node tests/recognize.e2e.js  (serveur : python3 -m http.server 8156)
const { chromium } = require("playwright");
const URL = process.env.URL || "http://localhost:8156/";
const SHOT = process.env.SHOT || "";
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
  const txt = sel => p.evaluate(sel => { const e = document.querySelector(sel); return e ? e.textContent.replace(/\u00a0/g, " ") : null }, sel);
  // touche une option qui n'est PAS dans la liste des bonnes réponses
  const tapWrong = async goods => { const i = await p.evaluate(g => [...document.querySelectorAll("#view .opt")].findIndex(o => !g.includes(o.textContent.trim())), goods);
    if (i < 0) return false; await (await p.$$("#view .opt"))[i].tap(); await p.waitForTimeout(400); return true };
  const tapRight = async goods => { const i = await p.evaluate(g => [...document.querySelectorAll("#view .opt")].findIndex(o => g.includes(o.textContent.trim())), goods);
    if (i < 0) return false; await (await p.$$("#view .opt"))[i].tap(); await p.waitForTimeout(400); return true };

  // 0. On note la date d'une erreur (hors de S)
  await p.evaluate(() => { localStorage.removeItem("hn_reco"); delete S.cards["n:1"]; addCard("n:1"); });
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem("hn_reco")).s["n:1"] === today()), "une erreur note sa date dans hn_reco (jamais dans S)");
  ok(await p.evaluate(() => !JSON.stringify(S).includes("hn_reco") && !("reco" in S)), "S n'a pas changé de forme");

  // 1. Carnet, carte de culture : contexte + Relire après une erreur
  const F = await p.evaluate(() => ({ c: NOC.culture[0].c, t: NOC.culture[0].t, a: NOC.culture[0].a }));
  await p.evaluate(() => { S.cards = { "c:0": { b: 0, due: today() } }; const m = { s: { "c:0": addDays(today(), -1) } }; localStorage.setItem("hn_reco", JSON.stringify(m)); save() });
  await show(() => go("carnet"));
  let c = await txt("#view .rc-ctx");
  ok(c && c.includes("Culture générale · " + F.c) && /lu hier/.test(c), "Carnet : « Culture générale · " + F.c + " · lu hier » au-dessus de la question");
  ok(c && !c.includes(F.a + " ") && !c.endsWith(F.a), "le rappel ne donne pas la réponse");
  const xp0 = await p.evaluate(() => S.xp);
  ok(await tapWrong([F.a]), "mauvaise réponse touchée");
  ok(!!(await p.$("#view .rc-re")), "après l'erreur : bouton « 🌸 Relire »");
  ok(await p.evaluate(() => document.querySelector("#view .rc-box").hidden), "l'extrait est replié au départ");
  await p.tap("#view .rc-re"); await p.waitForTimeout(400);
  ok(await p.evaluate(t => { const b = document.querySelector("#view .rc-box"); return !b.hidden && b.textContent.includes(t) }, F.t), "« Relire » montre le fait d'origine en entier");
  if (SHOT) { await p.screenshot({ path: SHOT + "-day.png" }); await p.evaluate(() => document.documentElement.classList.add("night")); await p.waitForTimeout(300); await p.screenshot({ path: SHOT + "-night.png" }); await p.evaluate(() => document.documentElement.classList.remove("night")) }
  ok(await p.evaluate(x => S.xp === x, xp0), "aucune récompense ne change (erreur = 0 pétale, comme avant)");

  // bonne réponse : pas de Relire
  await p.evaluate(() => { S.cards = { "c:0": { b: 0, due: today() } }; save() });
  await show(() => go("carnet"));
  await tapRight([F.a]);
  ok(!(await p.$("#view .rc-re")), "bonne réponse : pas de bouton Relire");

  // 2. Carnet, carte de langue : d'où vient la phrase
  const ph = await p.evaluate(() => NOC.phrases[0].c);
  await p.evaluate(() => { S.cards = { "l:en:0": { b: 0, due: today() } }; const m = JSON.parse(localStorage.getItem("hn_reco")); m.s["l:en:0"] = addDays(today(), -2); localStorage.setItem("hn_reco", JSON.stringify(m)); save() });
  await show(() => go("carnet"));
  c = await txt("#view .rc-ctx");
  ok(c && c.includes("Anglais · phrases du jour · " + ph) && /à revoir/.test(c), "carte de langue : « Anglais · phrases du jour · " + ph + " · mise « à revoir » »");

  // 3. Points faibles en anglais : la leçon d'origine, puis la phrase surlignée
  const W = await p.evaluate(() => { const L = NOC.lessons.A1[2], it = L.items[0], others = NOC.lessons.A1[0].items.slice(0, 2);
    const o = [it[1], others[0][1], others[1][1]]; S.weak = [{ key: "q-test", ex: { type: "qcm", q: "Comment dis-tu : « " + it[0] + " » ?", o, a: 0, say: it[1], l: "en" }, src: "Anglais A1", n: 0 }]; save();
    return { good: it[1], title: L.t } });
  await show(() => weakReview());
  c = await txt("#view .rc-ctx");
  ok(c && c.includes("Anglais A1 · leçon 3 « " + W.title + " »"), "point faible : « Anglais A1 · leçon 3 « " + W.title + " » »");
  await tapWrong([W.good]);
  await p.tap("#view .rc-re"); await p.waitForTimeout(400);
  ok(await p.evaluate(g => { const h = document.querySelector("#view .rc-box .rc-hit"); return h && h.textContent.includes(g) }, W.good), "Relire : le point clé et les phrases de la leçon, celle de la question surlignée");
  ok(await p.evaluate(() => document.querySelectorAll("#view .rc-box .rc-say").length > 1), "chaque phrase a son 🔊");

  // 4. Révision express (cyber) : leçon + date de réussite, puis le paragraphe d'origine
  const CY = await p.evaluate(() => { const x = NOC.cyber[0]; return { t: x.t, goods: NOC.cyber.flatMap(l => l.qz.map(q => q.o[q.a])) } });
  await p.evaluate(() => { S.parc.rev = { "cy-intro-0": { d: addDays(today(), -4), n: 0 } }; save() });
  await show(() => revExpress());
  c = await txt("#view .rc-ctx");
  ok(c && c.includes("Cybersécurité · leçon 1 « " + CY.t + " »") && /réussie/.test(c), "révision express : « Cybersécurité · leçon 1 … · réussie <jour> »");
  if (await tapWrong(CY.goods)) {
    await p.tap("#view .rc-re"); await p.waitForTimeout(400);
    ok(await p.evaluate(() => { const b = document.querySelector("#view .rc-box"); return b && !b.hidden && b.querySelectorAll("p").length >= 1 }), "Relire : le passage de la leçon le plus proche de la question");
  } else ok(false, "révision express : une mauvaise réponse à toucher");

  // 5. Quiz de l'actu d'hier : d'où et quand
  await p.evaluate(() => { S.actu = S.actu || {}; S.actu.qz = {}; save() });
  await show(() => go("actu"));
  const aq = await p.$("#aqs");
  ok(!!aq, "le quiz de l'actu d'hier est proposé");
  if (aq) { await aq.tap(); await p.waitForTimeout(500);
    c = await txt("#view .rc-ctx");
    ok(c && /Le monde du jour/.test(c) && /paru/.test(c), "quiz de l'actu : « Le monde du jour · paru <jour> »");
    const goods = await p.evaluate(() => { const A = JSON.parse(localStorage.getItem("hn_actu")); const out = []; A.editions.forEach(e => ["items", "be", "bank", "good"].forEach(k => (e[k] || []).forEach(it => it.a && out.push(it.a)))); return out });
    await tapWrong(goods); await p.tap("#view .rc-re"); await p.waitForTimeout(400);
    ok(await p.evaluate(() => { const b = document.querySelector("#view .rc-box"); return b && !b.hidden && b.querySelector("b") && b.querySelector("p") }), "Relire : le titre et le résumé de l'actu");
  }

  // 6. Pas de rappel hors révision (leçon du jour, questions de nutrition du jour)
  await show(() => practiceLesson("en", "A1", 0));
  ok(!(await p.$("#view .rc-ctx")), "leçon en cours : pas de rappel (on vient de la lire)");
  await p.evaluate(() => { S.nut.done = false; save() });
  await show(() => go("nut")); const st = await p.$("#start"); if (st) { await st.tap(); await p.waitForTimeout(400) }
  ok(!(await p.$("#view .rc-ctx")), "questions de nutrition du jour : pas de rappel");

  // 7. Écran du parcours : le compte n/m une seule fois
  await p.evaluate(() => { S.cyber.done = {}; NOC.cyber.forEach((_, i) => S.cyber.done[i] = 1); S.parc.exam["cy-intro"] = { ok: true, last: today() }; S.parc.les["cy-bases"] = []; save() });
  await show(() => R.course("cy"));
  const n = await p.evaluate(() => { const card = document.querySelector("#view .eo").closest(".card"); return (card.textContent.match(/(^|[^\d])0\/\d+/g) || []).length });
  ok(n === 1, "parcours : « 0/N » apparaît une seule fois (au bout de la barre)");

  ok(errs.length === 0, "zéro erreur de page" + (errs.length ? " : " + errs.join(" | ") : ""));
  await b.close(); console.log(fail ? `\n${fail} échec(s)` : "\nTout est vert."); process.exit(fail ? 1 : 0);
})();
