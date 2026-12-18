// Ordre de l'accueil épuré (accueil.js) : node tests/accueil.e2e.js  (serveur : python3 -m http.server 8112)
const { chromium } = require("playwright");
const URL = process.env.URL || "http://localhost:8112/";
let fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(2500);
  const s = await p.$(".env-seal"); if (s) { const bb = await s.boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(3500); }
  const t = await p.$("#txok"); if (t) { await t.tap(); await p.waitForTimeout(800); }
  const order = () => p.evaluate(() => [...document.querySelectorAll("#view > *")].map(e => e.id || e.className.split(" ").filter(c => /^(has-|hm-|actu|vv-|krhome|cnhome)/.test(c)).join(".") || (e.querySelector("h3") || {}).textContent || e.tagName));
  // 1. un mot de Claude qui parle du parcours et des révisions
  await p.evaluate(() => { S.claude = Object.assign({}, S.claude, { mot: "Ton parcours avance bien, et ton plan du jour t’attend. Pense à réviser !" }); document.querySelectorAll(".seal-wrap,.hn-pop").forEach(x => x.remove()); go("home"); });
  await p.waitForTimeout(800);
  const o = await order(); console.log("   ", o.join(" | "));
  ok(o[1] === "motclaude", "le mot de Claude reste en haut, juste après l’accueil");
  ok(!o.some(x => /parcours/i.test(x)), "la carte parcours est rangée dans « Plus »");
  ok(await p.evaluate(() => !!document.querySelector(".hm-more .hm-in") && /parcours/i.test(document.querySelector(".hm-more .hm-in").textContent)), "« Plus » contient le parcours");
  // 2. billet pour la Corée : en haut, pas caché (accueil fabriqué, tri par HN_TIDY)
  const o2 = await p.evaluate(() => { const v = document.getElementById("view");
    v.innerHTML = '<div class="card has-chun">Bonjour</div><div id="motclaude"></div><div class="card has-branch"><h3>Ta lettre du jour</h3></div><div class="card"><h3>🎓 Ton parcours d’apprentissage</h3></div><div class="card actuhome"><h3>Le monde du jour</h3></div><div class="card krhome"><h3>Ton billet pour Séoul t’attend</h3></div>';
    HN_TIDY(); return [...v.children].map(e => e.id || e.className.replace("card ", "")); });
  console.log("   ", o2.join(" | "));
  ok(o2.indexOf("krhome") > -1 && o2.indexOf("krhome") < o2.indexOf("hm-more"), "le billet pour la Corée reste visible, hors de « Plus »");
  ok(errs.length === 0, "zéro erreur de page " + errs.join(" | "));
  await b.close(); console.log(fail ? fail + " échec(s)" : "OK"); process.exit(fail ? 1 : 0);
})();
