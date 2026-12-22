/* vivid.js : la couche « vivante » (même famille que celle de l'App João), réglée par CFG.
   1 Onglets qui glissent (View Transitions)  2 Cartes en cascade  3 Compteurs qui défilent + éclats
   4 Bonne réponse = gerbe, mauvaise = petit tremblement  5 Boutons gélatine  6 Toucher qui fait naître des pétales/étoiles
   7 Personnage qui s'écrase quand on le touche. Respecte « réduire les animations ». */
(function () {
  "use strict";
  const CFG = {
    nav: "nav.bar", on: "on", view: "#view", flatten: ".grid,.tiles", counters: ["#xp"],
    get glyphs() { return document.body.classList.contains("xmas") ? ["❄", "❅", "✻", "❆"] : ["🌸", "✿", "❀", "🌸"]; },
    tapTrail: () => document.body.classList.contains("xmas") ? ["❄", "❅", "✻"] : ["🌸", "✿", "❀"], noTrail: ".cw,.sdk,.pad,#pfocus,.mem,.piano,.kb,.env-seal",
    jelly: ".btn,.iconbtn,.opt,.tile,nav.bar button", answers: "button,.opt", good: ["ok", "found"], bad: ["ko"],
    squish: ".chun-home,.chun-pop", squishGlyphs: ["💗", "🌸", "✨"], slide: 10, rise: 14,
    css: ".card{transition:box-shadow .3s,translate .3s cubic-bezier(.3,1.6,.5,1)}.top{transition:box-shadow .3s,background .3s}html.vv-scrolled .top{box-shadow:0 8px 24px -14px rgba(120,60,80,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}"
  };
  if (window.VIVID) return;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const anim = (el, kf, o) => { try { return el.animate(kf, o); } catch (e) { return null; } };
  const SPRING = "cubic-bezier(.22,1.3,.4,1)";
  const css = `
::view-transition{pointer-events:none}
::view-transition-old(root),::view-transition-new(root){animation-duration:.36s;animation-timing-function:cubic-bezier(.3,.8,.3,1)}
html.vv-fwd::view-transition-old(root){animation-name:vvOutL}html.vv-fwd::view-transition-new(root){animation-name:vvInR}
html.vv-back::view-transition-old(root){animation-name:vvOutR}html.vv-back::view-transition-new(root){animation-name:vvInL}
@keyframes vvOutL{to{transform:translateX(-${CFG.slide || 14}%);opacity:0}}@keyframes vvInR{from{transform:translateX(${CFG.slide || 14}%);opacity:0}}
@keyframes vvOutR{to{transform:translateX(${CFG.slide || 14}%);opacity:0}}@keyframes vvInL{from{transform:translateX(-${CFG.slide || 14}%);opacity:0}}
${CFG.nav} {view-transition-name:vv-nav}::view-transition-group(vv-nav){animation:none}
${CFG.fixed ? CFG.fixed.map((s, i) => `${s}{view-transition-name:vv-fix${i}}::view-transition-group(vv-fix${i}){animation:none}`).join("") : ""}
.vv-p{position:fixed;z-index:99999;pointer-events:none;margin:-8px 0 0 -8px;width:16px;height:16px;display:grid;place-items:center;font-size:15px;line-height:1}
${CFG.jelly}{transition:scale .45s cubic-bezier(.3,1.9,.45,1)}
${CFG.jelly.split(",").map(s => s + ":active").join(",")}{scale:.93;transition:scale .08s}
@media (prefers-reduced-motion:reduce){${CFG.jelly}{transition:none!important;scale:none!important}}
${CFG.css || ""}`;
  const st = document.createElement("style"); st.id = "vivid-css"; st.textContent = css; document.head.appendChild(st);
  let tap = { x: innerWidth / 2, y: innerHeight / 2, t: 0 };
  addEventListener("pointerdown", e => { tap = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);

  /* ---------- particules ---------- */
  function burst(x, y, opt) {
    if (RM) return; opt = opt || {};
    const glyphs = opt.glyphs || CFG.glyphs, n = opt.n || 12;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div"); p.className = "vv-p"; p.textContent = glyphs[i % glyphs.length];
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.fontSize = (opt.size || 15) * (.7 + Math.random() * .6) + "px";
      document.body.appendChild(p);
      const ang = opt.up ? -Math.PI / 2 + (Math.random() - .5) * 2.2 : Math.random() * Math.PI * 2, d = (opt.dist || 60) * (.6 + Math.random() * .8);
      const dx = Math.cos(ang) * d, dy = Math.sin(ang) * d, fall = opt.fall == null ? 40 : opt.fall, rot = (Math.random() - .5) * 540;
      const a = anim(p, [{ transform: "translate(0,0) scale(.3) rotate(0deg)", opacity: 0 }, { transform: `translate(${dx * .6}px,${dy * .6}px) scale(1.1) rotate(${rot / 2}deg)`, opacity: 1, offset: .3 }, { transform: `translate(${dx}px,${dy + fall}px) scale(.7) rotate(${rot}deg)`, opacity: 0 }],
        { duration: (opt.dur || 900) * (.8 + Math.random() * .5), delay: i * (opt.stagger || 12), easing: "cubic-bezier(.15,.7,.35,1)", fill: "both" });
      if (a) a.onfinish = () => p.remove(); else p.remove();
    }
  }

  /* ---------- 1 + 2 Onglets qui glissent, cascade ---------- */
  function cascade() {
    if (RM) return; const v = $(CFG.view); if (!v) return;
    let items = [...v.children]; if (items.length === 1 && items[0].children.length > 1) items = [...items[0].children];
    const flat = []; items.forEach(el => { if (CFG.flatten && el.matches(CFG.flatten)) flat.push(...el.children); else flat.push(el); });
    flat.filter(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && r.height > 0; }).slice(0, 12)
      .forEach((el, i) => anim(el, [{ opacity: 0, transform: `translateY(${CFG.rise || 16}px) scale(.97)` }, { opacity: 1, transform: "none" }], { duration: 520, delay: 40 + i * 55, easing: SPRING, fill: "backwards" }));
  }
  let replay = false;
  document.addEventListener("click", e => {
    if (replay || RM) return;
    const b = e.target.closest && e.target.closest(CFG.nav + " button"); if (!b || !e.isTrusted) return;
    const all = $$(CFG.nav + " button"), from = all.findIndex(x => x.classList.contains(CFG.on || "on")), to = all.indexOf(b);
    if (from === to) return;
    if (!document.startViewTransition) { setTimeout(cascade, 0); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    const h = document.documentElement; h.classList.remove("vv-fwd", "vv-back"); h.classList.add(to > from ? "vv-fwd" : "vv-back");
    try {
      // la cascade part dans la même image que le nouveau contenu (sinon : affiché, effacé, puis cascade = saut)
      if (window.__vvT) try { window.__vvT.skipTransition(); } catch (e) {}
      const vt = window.__vvT = document.startViewTransition(() => { replay = true; try { b.click(); } finally { replay = false; } cascade(); });
      vt.ready.catch(() => {}); vt.updateCallbackDone.catch(() => {}); vt.finished.catch(() => {}).finally(() => { if (window.__vvT === vt) window.__vvT = null; h.classList.remove("vv-fwd", "vv-back"); });
    } catch (err) { replay = true; b.click(); replay = false; cascade(); }
  }, true);
  document.addEventListener("pointerdown", () => { const t = window.__vvT; if (t) try { t.skipTransition(); } catch (e) {} }, true);
  setTimeout(cascade, CFG.firstCascade || 700);

  /* ---------- 3 Compteurs qui défilent ---------- */
  const last = new Map();
  const num = el => { const m = (el.textContent || "").replace(/[  ]/g, "").match(/-?\d+/); return m ? +m[0] : null; };
  const NUM = /-?\d[\d  ]*\d|-?\d/;
  function roll(el, from, to) {
    // on n'anime QUE le nœud texte du nombre : les icônes et boutons à côté restent intacts
    const tn = [...el.childNodes].reverse().find(n => n.nodeType === 3 && /\d/.test(n.data)); if (!tn) return;
    const txt = tn.data, t0 = performance.now(), D = 800; el._vvRolling = 1;
    const step = now => { const k = Math.min(1, (now - t0) / D); if (!tn.isConnected) { el._vvRolling = 0; return; } if (k < 1) { tn.data = txt.replace(NUM, String(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))))); requestAnimationFrame(step); } else { tn.data = txt; setTimeout(() => { el._vvRolling = 0; }, 50); } };
    if (RM) { el._vvRolling = 0; return; }
    requestAnimationFrame(step);
    anim(el, [{ scale: "1" }, { scale: "1.35" }, { scale: ".95" }, { scale: "1" }], { duration: 600, easing: "ease-out" });
    const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, { n: 10, dist: 46, fall: 10 });
  }
  function counters() {
    (CFG.counters || []).forEach(sel => $$(sel).forEach((el, i) => {
      if (el._vvRolling || el.querySelector("button,input")) return;
      const k = sel + "#" + i, v = num(el); if (v == null) return;
      const was = last.get(k); last.set(k, v);
      if (was != null && v > was && Date.now() - T0 > 2500) roll(el, was, v);
    }));
  }
  const T0 = Date.now();

  /* ---------- 4 Bonne / mauvaise réponse ---------- */
  const GOOD = CFG.good || ["ok"], BAD = CFG.bad || ["ko"];
  function answer(el, oldCls) {
    if (!el.matches || !el.matches(CFG.answers || "button")) return;
    const had = (oldCls || "").split(/\s+/);
    if (GOOD.some(c => el.classList.contains(c) && !had.includes(c))) {
      const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, { n: 16, dist: 80, up: true, fall: 60 });
      if (!RM) anim(el, [{ scale: "1" }, { scale: "1.06" }, { scale: "1" }], { duration: 380, easing: SPRING });
    } else if (BAD.some(c => el.classList.contains(c) && !had.includes(c)) && !RM) {
      anim(el, [{ translate: "0" }, { translate: "-7px" }, { translate: "6px" }, { translate: "-4px" }, { translate: "2px" }, { translate: "0" }], { duration: 380, easing: "ease-out" });
    }
  }

  /* ---------- 6 Toucher = petits pétales / étoiles ---------- */
  if (CFG.tapTrail && !RM) document.addEventListener("pointerdown", e => {
    if (e.target.closest("input,textarea,select,canvas," + (CFG.noTrail || "#__none"))) return;
    burst(e.clientX, e.clientY, { n: 4, dist: 26, fall: 34, dur: 1100, size: 12, glyphs: typeof CFG.tapTrail === "function" ? CFG.tapTrail() : CFG.glyphs, stagger: 30 });
  }, { passive: true, capture: true });

  /* ---------- 7 Personnage qui s'écrase ---------- */
  if (CFG.squish) document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(CFG.squish); if (!el || RM) return;
    anim(el, [{ scale: "1 1" }, { scale: "1.18 .8" }, { scale: ".9 1.12" }, { scale: "1.05 .96" }, { scale: "1 1" }], { duration: 620, easing: "ease-out" });
    burst(e.clientX, e.clientY - 10, { n: 6, dist: 40, up: true, glyphs: CFG.squishGlyphs || CFG.glyphs });
  }, true);

  /* ---------- observateur ---------- */
  let q = false;
  const mo = new MutationObserver(recs => {
    for (const r of recs) if (r.type === "attributes" && r.attributeName === "class") answer(r.target, r.oldValue);
    if (!q) { q = true; requestAnimationFrame(() => { q = false; counters(); }); }
  });
  function start() { counters(); mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeOldValue: true, attributeFilter: ["class"] }); }
  if (document.body) start(); else addEventListener("DOMContentLoaded", start);
  addEventListener("scroll", () => document.documentElement.classList.toggle("vv-scrolled", scrollY > 12), { passive: true });
  /* ---------- v2 (2026-12-18) : ciel qui suit l'heure, jardin qui pousse, tampons qui claquent ---------- */
  const SKYH = [[5, 9, "rgba(255,190,170,.35)", "rgba(255,215,235,.30)"], [9, 17, "rgba(255,235,220,.20)", "rgba(220,235,255,.22)"], [17, 21, "rgba(255,160,120,.35)", "rgba(220,150,200,.32)"], [21, 29, "rgba(120,130,200,.30)", "rgba(170,140,210,.28)"]];
  const skyEl = document.createElement("div"); skyEl.className = "vv-sky";
  function skyH() { let h = new Date().getHours(); if (h < 5) h += 24; const s = SKYH.find(x => h >= x[0] && h < x[1]) || SKYH[1]; skyEl.style.setProperty("--a", s[2]); skyEl.style.setProperty("--b", s[3]); }
  const st2 = document.createElement("style"); st2.textContent = `
.vv-sky{position:fixed;inset:-15%;z-index:1;pointer-events:none;background:radial-gradient(70% 50% at 10% 0,var(--a),transparent 70%),radial-gradient(60% 45% at 100% 30%,var(--b),transparent 70%);animation:vvSkyH 30s ease-in-out infinite alternate;transition:opacity 2s}
html.night .vv-sky{opacity:.45}
@keyframes vvSkyH{from{transform:translate3d(-4%,-4%,0)}to{transform:translate3d(4%,5%,0)}}
.vv-garden{position:relative;overflow:hidden;padding:12px 14px 0!important}
.vv-garden h3{margin:0 0 2px;font-size:16px}.vv-garden p{margin:0;font-size:12.5px;opacity:.7}
.vv-bed{display:flex;flex-wrap:wrap-reverse;align-items:flex-end;gap:2px 4px;min-height:54px;margin:8px -14px 0;padding:8px 12px 10px;background:linear-gradient(180deg,transparent,rgba(140,190,120,.25) 70%,rgba(120,170,100,.45));border-radius:0 0 16px 16px}
.vv-fl{display:inline-block;font-size:22px;line-height:1;transform-origin:50% 100%;animation:vvSway 4s ease-in-out infinite alternate}
.vv-fl.new{animation:vvGrow 1s cubic-bezier(.3,1.6,.5,1) both,vvSway 4s 1s ease-in-out infinite alternate}
@keyframes vvSway{from{rotate:-4deg}to{rotate:4deg}}
@keyframes vvGrow{from{scale:0;opacity:0}to{scale:1;opacity:1}}
@media (prefers-reduced-motion:reduce){.vv-sky,.vv-fl{animation:none!important}}`;
  document.head.appendChild(st2);
  function mountSky() { const bg = document.getElementById("bgart"); if (bg && bg.parentNode) bg.after(skyEl); else document.body.prepend(skyEl); skyH(); }
  setInterval(skyH, 10 * 60 * 1000);

  const FLOWERS = ["🌸", "🌷", "🌼", "💮", "🌺", "🌻", "🪻"];
  function lessonsDone() {
    try { let n = 0; const P = S.parc && S.parc.les || {}; Object.values(P).forEach(a => { n += (a || []).length; }); n += Object.keys((S.cyber && S.cyber.done) || {}).length; return n; } catch (e) { return 0; }
  }
  function garden() {
    const v = document.getElementById("view"); if (!v || v.querySelector(".vv-garden")) return;
    const n = lessonsDone(); let seen = 0; try { seen = +localStorage.getItem("hn_vv_garden") || 0; } catch (e) {}
    const show = Math.min(n, 48), fresh = Math.max(0, Math.min(show, n - seen));
    const g = document.createElement("div"); g.className = "card vv-garden";
    g.innerHTML = `<h3>🌱 Ton jardin</h3><p>${n ? `${n} leçon${n > 1 ? "s" : ""} réussie${n > 1 ? "s" : ""} = ${n} fleur${n > 1 ? "s" : ""}.${fresh ? ` ${fresh} nouvelle${fresh > 1 ? "s" : ""} depuis ta dernière visite !` : " Chaque leçon en fait pousser une de plus."}` : "Ta première leçon fera pousser ta première fleur."}</p>
      <div class="vv-bed">${Array.from({ length: show }, (_, i) => `<span class="vv-fl${i >= show - fresh ? " new" : ""}" style="animation-delay:${i >= show - fresh ? (i - (show - fresh)) * .18 : 0}s,${(i % 7) * .4}s;font-size:${18 + (i * 7 % 9)}px">${FLOWERS[i * 3 % FLOWERS.length]}</span>`).join("") || '<span class="vv-fl" style="opacity:.5">🌱</span>'}${n > 48 ? `<small style="align-self:center;opacity:.7">+${n - 48}</small>` : ""}</div>`;
    const first = v.firstElementChild; if (first && first.nextSibling) v.insertBefore(g, first.nextSibling); else v.appendChild(g);
    try { localStorage.setItem("hn_vv_garden", String(n)); } catch (e) {}
  }
  try { if (typeof R !== "undefined" && R.home && !R.home._vv) { const h0 = R.home; R.home = function () { const r = h0.apply(this, arguments); try { garden(); } catch (e) {} return r; }; R.home._vv = 1; } } catch (e) {}

  /* tampons : coup sec, éclaboussure d'encre */
  function stampSlam(w) {
    if (RM) return; const im = w.querySelector(".hk-stamp, img[src*='st-']"); if (!im) return;
    setTimeout(() => {
      const r = im.getBoundingClientRect(); if (!r.width) return;
      burst(r.left + r.width / 2, r.top + r.height / 2, { n: 18, dist: 90, fall: 20, glyphs: ["●", "•", "◦"], size: 12 });
      const box = w.querySelector(".hk-box") || w; anim(box, [{ translate: "0 0" }, { translate: "-6px 4px" }, { translate: "5px -3px" }, { translate: "-2px 1px" }, { translate: "0 0" }], { duration: 300 });
    }, 650);
  }
  new MutationObserver(rs => rs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains("seal-wrap") && !n.classList.contains("hn-env")) stampSlam(n); }))).observe(document.body, { childList: true });
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", mountSky); else mountSky();
  setTimeout(() => { if (document.getElementById("view") && document.querySelector("nav.bar button.on[data-go=home]")) garden(); }, 1200);
  window.VIVID = { burst, cascade };
})();
