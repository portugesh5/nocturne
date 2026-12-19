// Revue du 2026-12-19 : accueil complet au rechargement, pop-ups empilés, réponses mélangées, bouton retour : node tests/revue.e2e.js  (serveur : python3 -m http.server 8131)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:8131/");await p.waitForTimeout(3500);
const seal=p.locator(".env-seal");if(await seal.count()){const bb=await seal.boundingBox();await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(3000)}
await p.reload();await p.waitForTimeout(4500);
const order=await p.evaluate(()=>[...document.querySelectorAll('#view>*')].map(e=>e.className.split(' ').filter(c=>/has-|vv-|hm-|actu|card/.test(c)).join('.')||e.id));
console.log("  ordre :",order.join(" | "));
ok(await p.locator("#view .actuhome").count()===1,"après rechargement, « Le monde du jour » est sur l'accueil");
// 2 pop-ups
await p.evaluate(()=>{bonusStamp(1,'A');bonusStamp(1,'B')});await p.waitForTimeout(400);
await p.locator(".hn-pop #hnok").last().tap();await p.waitForTimeout(500);
ok(await p.locator(".hn-pop").count()===1,"deux tampons : le bouton visible ferme le sien");
await p.locator(".hn-pop #hnok").last().tap();await p.waitForTimeout(500);
ok(await p.locator(".hn-pop").count()===0,"le second se ferme aussi");
// quiz mélangé
const pos=await p.evaluate(()=>{const el=document.createElement('div');document.body.appendChild(el);const c=[0,0,0,0];for(let n=0;n<200;n++){quiz(el,[{q:'x',o:['a','b','c','d'],a:0}],{end(){}});const ks=[...el.querySelectorAll('.opt')].map(b=>+b.dataset.k);c[ks.indexOf(0)]++}el.remove();return c});
ok(pos.every(x=>x>20),"bonne réponse à toutes les places : "+pos);
const right=await p.evaluate(()=>{const el=document.createElement('div');document.body.appendChild(el);let g=null;quiz(el,[{q:'x',o:['a','b','c'],a:1}],{onAnswer(q,good){g=good},end(){}});el.querySelector('.opt[data-k="1"]').click();const r=[g,el.querySelector('.opt.ok').textContent];el.remove();return r});
ok(right[0]===true&&right[1]==='b',"cliquer la bonne réponse compte juste et la surligne");
// retour Android
await p.evaluate(()=>go('games'));await p.waitForTimeout(500);await p.evaluate(()=>go('sudoku'));await p.waitForTimeout(800);
await p.evaluate(()=>document.querySelectorAll(".hn-pop,.txtpop").forEach(e=>e.remove()));await p.goBack();await p.waitForTimeout(700);ok(await p.evaluate(()=>cur)==='games',"retour depuis le sudoku → jeux");
await p.evaluate(()=>document.querySelectorAll(".hn-pop,.txtpop").forEach(e=>e.remove()));await p.goBack();await p.waitForTimeout(700);ok(await p.evaluate(()=>cur)==='home',"retour encore → accueil");
await p.evaluate(()=>bonusStamp(1,'C'));await p.waitForTimeout(300);await p.evaluate(()=>go('voyage'));await p.waitForTimeout(500);
await p.goBack();await p.waitForTimeout(600);ok(await p.locator(".hn-pop").count()===0&&await p.evaluate(()=>cur)==='voyage',"retour ferme d'abord le pop-up");
ok(await p.evaluate(()=>NOC.series.find(s=>s.id==='dark').n)!=='Dark romance',"plus de série « Dark romance »");
ok(errs.length===0,"zéro erreur "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
