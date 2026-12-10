// Hanami : écran d'ouverture (neige de sakura, logo tamponné), jour ou nuit.
"use strict";
(function(){
const sp=document.getElementById('splash');if(!sp)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h=new Date().getHours();
const night=document.documentElement.classList.contains('night')||h>=20||h<6;
sp.classList.add(night?'sp-night':'sp-day');
// Une seule fois par lancement de l'appli
let seen=false;try{seen=sessionStorage.getItem('hn_splash')==='1';sessionStorage.setItem('hn_splash','1')}catch(e){}
if(seen){sp.remove();return}
// Neige de sakura : pétales de tailles et de vitesses variées, quelques-uns flous au premier plan
if(!RM){const box=sp.querySelector('.sp-snow');const N=innerWidth>700?46:32;
  for(let i=0;i<N;i++){const p=document.createElement('i');const z=Math.random();const s=7+z*16;
    p.style.cssText=`left:${Math.random()*110-5}%;width:${s}px;height:${s*.78}px;animation-duration:${3.2+(1-z)*3.5}s,${1.6+Math.random()*1.8}s;animation-delay:${-Math.random()*5}s,${-Math.random()*2}s;opacity:${.55+z*.45};${z>.85?'filter:blur(1.5px);':''}--dx:${40+Math.random()*120}px`;
    box.appendChild(p)}}
let done=false;
function close(){if(done)return;done=true;sp.classList.add('sp-out');setTimeout(()=>sp.remove(),700)}
sp.addEventListener('click',close);
setTimeout(close,RM?900:2600);
})();
