// Nocturne — musique d'ambiance générée en direct (aucun fichier audio, aucun droit d'auteur).
// Nappes en la mineur, boîte à musique éparse, réverbération de cathédrale. Volume très bas.
"use strict";
(function(){
let ctx=null,master=null,verb=null,timers=[],on=false;
const N=n=>440*Math.pow(2,(n-69)/12); // note MIDI -> Hz
// Progression : Am, F, Dm, E (la couleur « dark romance »), puis Am, C, G, E
const CHORDS=[[57,60,64],[53,57,60],[50,53,57],[52,56,59],[57,60,64],[48,52,55],[55,59,62],[52,56,59]];
const MELO=[69,72,74,76,79,81,84,76,72]; // la mineur pentatonique, octave haute
function impulse(sec){const r=ctx.sampleRate,l=r*sec,b=ctx.createBuffer(2,l,r);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l,2.6)}return b}
function setup(){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  verb=ctx.createConvolver();verb.buffer=impulse(4.5);const vg=ctx.createGain();vg.gain.value=.7;verb.connect(vg);vg.connect(master)}
function pad(notes,t,dur){const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=780;lp.Q.value=.4;const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+3);g.gain.setValueAtTime(.16,t+dur-3);g.gain.linearRampToValueAtTime(0,t+dur+1.5);lp.connect(g);g.connect(master);g.connect(verb);
  notes.forEach(n=>[-4,4].forEach(det=>{const o=ctx.createOscillator();o.type='triangle';o.frequency.value=N(n);o.detune.value=det;o.connect(lp);o.start(t);o.stop(t+dur+2)}));
  const b=ctx.createOscillator();b.type='sine';b.frequency.value=N(notes[0]-12);const bg=ctx.createGain();bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(.12,t+2);bg.gain.linearRampToValueAtTime(0,t+dur+1.5);b.connect(bg);bg.connect(master);b.start(t);b.stop(t+dur+2)}
function bell(n,t){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o2.type='sine';o.frequency.value=N(n);o2.frequency.value=N(n)*2.01;const g2=ctx.createGain();g2.gain.value=.25;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+2.6);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(verb);g.connect(master);o.start(t);o2.start(t);o.stop(t+2.8);o2.stop(t+2.8)}
let step=0;
function loop(){if(!on)return;const t=ctx.currentTime+.05,dur=9;pad(CHORDS[step%CHORDS.length],t,dur);
  const k=2+Math.floor(Math.random()*3);for(let i=0;i<k;i++){if(Math.random()<.8)bell(MELO[Math.floor(Math.random()*MELO.length)],t+1+i*(dur/k)+Math.random()*.8)}
  step++;timers.push(setTimeout(loop,dur*1000))}
function start(){if(!ctx)setup();if(ctx.state==='suspended')ctx.resume();if(on)return;on=true;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(.55,ctx.currentTime+4);loop()}
function stop(){on=false;timers.forEach(clearTimeout);timers=[];if(ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(0,ctx.currentTime+1.5)}}
function btn(){const b=document.getElementById('mus');if(b){b.textContent=S.music?'♫':'♪';b.classList.toggle('on',!!S.music);b.title=S.music?'Couper la musique':'Musique d\'ambiance'}}
window.toggleMusic=function(){S.music=!S.music;save();S.music?start():stop();btn();toast(S.music?'Musique d\'ambiance : activée 🕯️':'Musique coupée')};
// Bouton dans l'en-tête
const top=document.querySelector('.top');const b=document.createElement('button');b.id='mus';b.className='musbtn';b.onclick=e=>{e.stopPropagation();toggleMusic()};top.insertBefore(b,top.lastElementChild);btn();
// Si elle l'avait laissée allumée : reprise au premier toucher (les navigateurs l'exigent)
if(S.music){const go1=()=>{start();document.removeEventListener('pointerdown',go1,true)};document.addEventListener('pointerdown',go1,true)}
// Pause quand l'appli passe en arrière-plan
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){ctx.suspend()}else if(S.music){ctx.resume()}});
})();
