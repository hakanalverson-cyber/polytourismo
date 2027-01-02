/* ===== Poly GT layer: "press any button" title screen before the main menu (also what lets the music start) ===== */
(function title(){
'use strict';
const P=window.PT8;if(document.getElementById('ptTitle'))return;
const st=document.createElement('style');st.textContent=`
body.ptTitle #menu{opacity:0!important;pointer-events:none!important}
#menu{transition:opacity .9s ease .25s}
#ptTitle{position:fixed;inset:0;z-index:99990;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f3f5f4;font-family:system-ui,sans-serif;cursor:pointer;user-select:none;transition:opacity .9s ease;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,.1) 0%,rgba(0,0,0,.55) 62%,rgba(0,0,0,.88) 100%)}
#ptTitle.out{opacity:0;pointer-events:none}
#ptTitle .bar{margin:0;display:block;position:absolute;left:-4px;width:calc(100% + 8px);height:calc(9vh + 4px);background:#000;transform:scaleY(0);transition:transform 1.1s cubic-bezier(.7,0,.2,1)}
#ptTitle .bar.t{top:-4px;transform-origin:top}#ptTitle .bar.b{bottom:-4px;transform-origin:bottom}
#ptTitle.on .bar{transform:none}
#ptTitle .lg{font:900 italic min(12vw,150px)/.86 system-ui,sans-serif;letter-spacing:.01em;text-align:center;opacity:0;transform:translateY(14px) scale(.98);transition:opacity 1.2s ease .5s,transform 1.6s cubic-bezier(.2,.7,.2,1) .5s;
 background:linear-gradient(100deg,#fff 0%,#fff 38%,#9fb0b4 50%,#fff 62%,#fff 100%);background-size:260% 100%;padding:0 .16em 0 .06em;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ptSheen 5.5s ease-in-out 1.8s infinite}
#ptTitle .lg i{display:block;color:transparent;background:linear-gradient(100deg,#8a98a0,#5b6a72);-webkit-background-clip:text;background-clip:text}
#ptTitle.on .lg{opacity:1;transform:none}
#ptTitle .sub{margin-top:2.2vh;font:600 min(1.5vw,13px)/1 system-ui,sans-serif;letter-spacing:.7em;margin-right:-.7em;opacity:0;transition:opacity 1s ease 1.1s;color:#b9c4c6}
#ptTitle.on .sub{opacity:.85}
#ptTitle .ln{width:0;height:1px;margin-top:3.2vh;background:linear-gradient(90deg,transparent,#e9d9a6,transparent);transition:width 1.4s cubic-bezier(.2,.7,.2,1) 1.2s}
#ptTitle.on .ln{width:min(34vw,420px)}
#ptTitle .pr{position:absolute;bottom:53px;font:700 min(1.7vw,15px)/1 system-ui,sans-serif;letter-spacing:.55em;margin-right:-.55em;opacity:0;color:#fff}
#ptTitle.on .pr{animation:ptBlink 2.2s ease-in-out 2.2s infinite}
#ptTitle .vv{position:absolute;right:28px;bottom:53px;font:600 10px/1 system-ui,sans-serif;letter-spacing:.3em;opacity:0;transition:opacity 1s ease .4s}#ptTitle.on .vv{opacity:.45}
#ptTitle .bg{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#000}
#ptTitle .bg div{position:absolute;inset:-2%;background-size:cover;background-position:center;opacity:0;transition:opacity 1.6s ease;will-change:transform,opacity}
#ptTitle .bg div.on{opacity:1}
#ptTitle .bg div.kb{animation:ptKB 8.5s linear forwards}
#ptTitle .sh{position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,.35) 0%,rgba(0,0,0,.6) 55%,rgba(0,0,0,.92) 100%),linear-gradient(0deg,rgba(0,0,0,.7),transparent 35%,transparent 70%,rgba(0,0,0,.45));pointer-events:none}
#ptTitle .gr{position:absolute;inset:0;z-index:-1;opacity:.07;pointer-events:none;background-image:repeating-linear-gradient(0deg,#fff 0 1px,transparent 1px 3px);mix-blend-mode:overlay}
#ptTitle .lg{clip-path:inset(0 100% 0 0);transition:opacity .3s ease .4s,transform 1.6s cubic-bezier(.2,.7,.2,1) .4s,clip-path 1.1s cubic-bezier(.7,0,.2,1) .45s}
#ptTitle.on .lg{clip-path:inset(0 0 0 0)}
#ptTitle .st{margin-top:1.6vh;font:700 10px/1 system-ui,sans-serif;letter-spacing:.42em;margin-right:-.42em;color:#e9d9a6;opacity:0;transition:opacity 1s ease 1.6s}
#ptTitle.on .st{opacity:.8}
#ptTitle .cap{position:absolute;left:3vw;bottom:11vh;font:600 10px/1.5 system-ui,sans-serif;letter-spacing:.3em;color:#fff;opacity:0;transition:opacity .6s}
#ptTitle .cap.on{opacity:.7}#ptTitle .cap b{display:block;font-size:13px;letter-spacing:.24em;opacity:1}
#ptTitle .tk{position:absolute;right:3vw;top:11vh;display:flex;gap:5px}
#ptTitle .tk i{display:block;width:10px;height:2px;background:#ffffff40;transition:background .4s}#ptTitle .tk i.on{background:#fff}
#ptTitle .sl{position:absolute;left:0;right:0;top:50%;height:0;z-index:-1;pointer-events:none}
#ptTitle .sl i{position:absolute;height:1px;width:22vw;left:-25vw;background:linear-gradient(90deg,transparent,#ffffffaa,transparent);opacity:0}
#ptTitle.on .sl i{animation:ptStreak 3.8s cubic-bezier(.5,0,.5,1) infinite}
#ptTitle.ov .pr{left:4.5vw;right:auto;bottom:5.4vh;margin:0;font:500 clamp(15px,2.5vh,26px)/1 var(--gt,Inter,system-ui,sans-serif);letter-spacing:0;text-transform:none;color:#fff;text-shadow:0 1px 12px #000c}#ptTitle.ov .vv,#ptTitle.ov .sl{display:none}
#ptTitle.ov{background:none}#ptTitle.ov .bg,#ptTitle.ov .sh,#ptTitle.ov .gr,#ptTitle.ov .lg,#ptTitle.ov .sub,#ptTitle.ov .st,#ptTitle.ov .ln,#ptTitle.ov .tk,#ptTitle.ov .cap,#ptTitle.ov .bar{display:none}
@keyframes ptKB{from{transform:scale(1.14) translate(var(--x0),var(--y0))}to{transform:scale(1.02) translate(var(--x1),var(--y1))}}
@keyframes ptStreak{0%{left:-25vw;opacity:0}10%{opacity:.9}60%{opacity:.6}100%{left:105vw;opacity:0}}
@keyframes ptSheen{0%,50%{background-position:175% 0}100%{background-position:-175% 0}}
@keyframes ptBlink{0%,100%{opacity:.25}50%{opacity:1}}`;document.head.appendChild(st);
const d=document.createElement('div');d.id='ptTitle';d.innerHTML='<div class="bg"></div><div class="sh"></div><div class="gr"></div><div class="sl">'+[[-14,0],[9,1.3],[-4,2.4],[17,.7],[-21,3.1]].map(([y,t])=>'<i style="top:'+y+'vh;animation-delay:'+t+'s"></i>').join('')+'</div><div class="bar t"></div><div class="bar b"></div><div class="lg">POLY<i>GT</i></div><div class="sub">GRAND TOUR</div><div class="st"></div><div class="ln"></div><div class="pr">Press any button</div><div class="cap"></div><div class="tk"></div><div class="vv">MOTOR DIVISION</div>';
document.body.appendChild(d);document.body.classList.add('ptTitle');
/* stills behind the title, Brand Central style: the action shots on the real circuits when the build has them, slowly drifting
   (Ken Burns) and crossfading, with the circuit's name in the corner */
const CN={bat:'MOUNT PANORAMA \u00b7 BATHURST',hun:'HUNGARORING',imo:'IMOLA',lag:'LAGUNA SECA',nur:'N\u00dcRBURGRING',ra0:'ROAD ATLANTA',spa:'SPA-FRANCORCHAMPS',suz:'SUZUKA'};
/* mostly the photoshoot stills (the same ones the loading screen pans over), with a few hand-picked track shots spaced between them */
const PICK=['bat0','suz0','nur0'];
let SL=[];try{const nm=window.BBG_NAMES||[],bb=typeof BBG_B64!=='undefined'?BBG_B64:[],U=b=>'url(data:image/jpeg;base64,'+b+')',shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const ph=shuf((window.PT8_BOOTBG||[]).map(b=>({u:U(b),n:''})));let tr=PICK.map(k=>nm.indexOf(k)).filter(i=>i>=0).map(i=>({u:U(bb[i]),n:CN[nm[i].slice(0,3)]||''}));
 if(!tr.length)tr=[3,2].filter(i=>bb[i]).map(i=>({u:U(bb[i]),n:''}));tr=shuf(tr);
 if(window.PT8_BOOTI!=null&&ph.length>1){/* don't open on the still the loading screen was just showing */const cur=U(window.PT8_BOOTBG[window.PT8_BOOTI]),k=ph.findIndex(x=>x.u===cur);if(k===0)ph.push(ph.shift())}
 SL=ph.slice();tr.forEach((t,k)=>SL.splice(Math.min(SL.length,3+k*4),0,t))}catch(e){SL=[]}
/* the loading screen already shows the logo over the stills: the title then only adds its prompt on top of it, and the hand-picked track
   shots join the loading screen's slideshow */
const BT=document.getElementById('ptBoot');if(BT)d.classList.add('ov');
const bg=d.querySelector('.bg'),cap=d.querySelector('.cap'),tk=d.querySelector('.tk');tk.innerHTML=SL.map(()=>'<i></i>').join('');
let si=-1,slT=0;const R=()=>(Math.random()*4-2).toFixed(2)+'%';
function slide(){if(!SL.length||done)return;si=(si+1)%SL.length;const x=SL[si],e=document.createElement('div');e.style.backgroundImage=x.u;e.style.setProperty('--x0',R());e.style.setProperty('--y0',R());e.style.setProperty('--x1',R());e.style.setProperty('--y1',R());
 bg.appendChild(e);void e.offsetWidth;e.classList.add('kb','on');const old=[...bg.children].filter(c=>c!==e);setTimeout(()=>old.forEach(c=>c.remove()),1800);
 cap.classList.remove('on');setTimeout(()=>{cap.innerHTML=x.n?'<b>'+x.n+'</b>NOW SHOWING':'';cap.classList.toggle('on',!!x.n)},500);
 [...tk.children].forEach((t,k)=>t.classList.toggle('on',k===si));slT=setTimeout(slide,6500)}
d.querySelector('.st').textContent='VERSION '+(P.VERSION||'0.01');
/* 0.02: the loading screen waits only for what is already kept: every picture that has to be rendered (the first start after an update) is queued and made behind the
   title instead, the scenes the menu shows first. The pictures are kept in IndexedDB, so later starts just load them */
const SC=(()=>{let dbp;const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('polygt-shots',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const get=k=>db().then(d=>new Promise(res=>{const q=d.transaction('s').objectStore('s').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})).catch(()=>null);
 const put=(k,v)=>db().then(d=>new Promise(res=>{const t=d.transaction('s','readwrite');t.objectStore('s').put(v,k);t.oncomplete=res;t.onerror=res;t.onabort=res})).catch(()=>{});
 const blob=cv=>new Promise(r=>{try{cv.toBlob(b=>r(b),'image/jpeg',.97)}catch(e){r(null)}});
 const canvas=async b=>{const im=await createImageBitmap(b),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);return c};
 const key=(t,i)=>{const d=D[i];let n=0;try{n=JSON.stringify(d).length}catch(e){}return t+'|r3|'+d.name+'|'+n};
 /* Nov 2: the version is no longer in the keys. A new build used to throw every kept picture away and re-render them all behind the menu,
   which dropped the menu to a crawl after every update. The keys already change when a scene or a track changes; PROMO_REV forces a full refresh */
 /* each one answers true when the picture is in (loaded from the kept copy, or rendered), false when it is not kept and co (cache only) is set */
 const OLD={};
 return{track:async(i,co)=>{const k=key('t',i),hit=await get(k);if(hit&&P.trackShotSeed){try{P.trackShotSeed(i,await canvas(hit));return true}catch(e){}}
   /* Nov 13: the circuit pictures were re-made with the new look; until the new one is rendered (quietly, one at a time, later) the old one stands in, so the circuit select is never empty */
   if(co){const old=await get(k.replace('|r3|','|r2|'));if(old&&P.trackShotSeed){try{P.trackShotSeed(i,await canvas(old));OLD[i]=1}catch(e){}}return false}
   if(OLD[i]&&P.trackShotReset){delete OLD[i];P.trackShotReset(i)}
   const cv=await P.trackShot(i);if(cv){const b=await blob(cv);if(b)put(k,b)}return true},
  menu:async(k,co)=>{const kk='mn|s2|'+P.PROMO_REV+'|'+JSON.stringify(P.MENU_SCENES[k]),i=P.menuTrack(k),kk2=key(kk,i),hit=await get(kk2);if(hit&&P.menuShotSeed){try{P.menuShotSeed(k,await canvas(hit));return true}catch(e){}}if(co)return false;
   const cv=await P.menuShot(k);if(cv){const b=await blob(cv);if(b)put(kk2,b)}return true},
  loc:async(k,co)=>{const kk='lc|'+P.PROMO_REV+'|'+k+'|m',hit=await get(kk);if(hit&&P.locShotSeed){try{P.locShotSeed(k,'m',await canvas(hit));return true}catch(e){}}if(co)return false;
   const cv=await P.locShot(k,'m');if(cv){const b=await blob(cv);if(b)put(kk,b)}return true},
  promo:async(k,co)=>{const kk='p|'+P.PROMO_REV+'|'+JSON.stringify(P.PROMO_SCENES[k]),hit=await get(kk);if(hit&&P.promoShotSeed){try{P.promoShotSeed(k,await canvas(hit));return true}catch(e){}}if(co)return false;
   const cv=await P.promoShot(k);if(cv){const b=await blob(cv);if(b)put(kk,b)}return true},
  stage:async(i,co)=>{const k=key('s',i),hit=await get(k);if(hit&&hit.m&&P.stageSeed){try{const pois=[];for(const p of hit.p||[])pois.push({n:p.n,c:await canvas(p.b)});P.stageSeed(i,await canvas(hit.m),pois);return true}catch(e){}}if(co)return false;
   const cv=await P.stageRender(i);if(cv){const m=await blob(cv),p=[];for(const q of cv.pois||[]){const b=await blob(q.c);if(b)p.push({n:q.n,b})}if(m)put(k,{m,p})}return true},get,put}})();
const REST=[];
window.PT8_BOOT=new Promise(res=>{const run=()=>setTimeout(async()=>{try{const BP=window.PT8_BP||(()=>{});
  const J=[],job=(pri,label,fn)=>J.push([pri,label,fn]);const isC=i=>typeof D!=='undefined'&&D[i]&&D[i].cartoon;
  /* the order the pictures are needed in once the menu is up: the main menu's own scenes first, then the circuit select, then Quickplay, the stages, the rest */
  if(P.menuShot&&!window.PT8_NOSCENE){P.MENU_SCENES.forEach((x,k)=>{/* a build without circuits has nothing to photograph */if(typeof D!=='undefined'&&D[P.menuTrack(k)])job(1,'MENU',co=>SC.menu(k,co))});if(P.locShot)P.MENU_LOC.forEach((k,i)=>job(i<4?1:2,'MENU',co=>SC.loc(k,co)))}
  /* Nov 15 (Hakan: "make sure all track previews are loaded"): the circuit pictures are marked must-have: one that is not kept yet is rendered
     here, behind the loading screen, instead of later behind the menu, so the circuit select never opens on map drawings */
  const MUST=new Set();for(const i of(P.TRK_TRACKS||[]))if(isC(i)&&P.trackShot){job(2,D[i].name,co=>SC.track(i,co));MUST.add(J[J.length-1])}
  if(P.promoShot&&!window.PT8_NOSCENE){for(let q=0;q<7;q++)for(const k of P.promoFor(q))job(3,'QUICKPLAY',co=>SC.promo(k,co))}
  for(const i of(P.STAGES||[]))if(P.stageRender&&typeof D!=='undefined'&&D[i])job(4,D[i].name,co=>SC.stage(i,co));
  if(P.quickTracks&&P.trackShot&&!window.PT8_FAST)for(const i of P.quickTracks())if(!isC(i)){job(5,D[i].name,co=>SC.track(i,co));MUST.add(J[J.length-1])}
  /* the card pictures of the main menu and the Quickplay setup previews are decoded now, so nothing pops in on the menu after loading */
  for(const u of(P.menuImgs||[])){const m=/^url\((.*)\)$/.exec(u);if(m)job(0,'MENU',()=>{const im=new Image();im.src=m[1];return im.decode().then(()=>true)})}
  /* loading the kept pictures: four at a time; the ones that are not kept wait in REST */
  job(0,'MENU',()=>P.prepWarm?P.prepWarm():true);job(0,'CARS',()=>{try{const ids=Object.keys(P.BYID||{});if(P.carThumb&&ids.length)P.carThumb(ids[0])}catch(e){}return true});
  J.sort((a,b)=>a[0]-b[0]);BP(.5);let n=0,ix=0;
  const NOW=[],worker=async()=>{while(ix<J.length){const j=J[ix++];let ok=false;try{ok=await Promise.race([j[2](true),new Promise(r=>setTimeout(()=>r(false),20000))])}catch(e){}if(!ok)(MUST.has(j)?NOW:REST).push(j);BP(.5+.4*(++n)/J.length)}};
  await Promise.all([worker(),worker(),worker(),worker()]);
  /* the must-have pictures that were not kept: one at a time (each builds its circuit), the bar fills over them */
  for(let k=0;k<NOW.length;k++){let ok=false;try{ok=await Promise.race([NOW[k][2](false),new Promise(r=>setTimeout(()=>r(false),90000))])}catch(e){console.error('picture',NOW[k][1],e)}if(!ok)REST.push(NOW[k]);BP(.9+.1*(k+1)/NOW.length)}
 }catch(e){console.error('boot warm-up',e)}res();
 /* behind the title: the pictures that had to be rendered, one at a time, never while a race is running */
 setTimeout(async()=>{REST.sort((a,b)=>a[0]-b[0]);const sl=ms=>new Promise(r=>setTimeout(r,ms));
  /* Nov 7: also never while the Career garage or a bike ride is on screen (the render, the JPEG encode and the shader builds were eating the garage's frames) */
  const busy=()=>typeof scr!=='undefined'&&(scr==='game'||scr==='pause'||scr==='bike'||scr==='bikeprep'||scr==='s8career');
  /* Nov 15 (Hakan: "all tracks loaded by the time the player reaches those checkpoints"): every circuit's meshes are made now, while the player is
   still in the menus, so picking a circuit, the loading cinematic and the race start only have to place them (P.warmPack keeps them on the pack) */
  if(P.warmPack)for(const i of(P.TRK_TRACKS||[]))if(typeof D!=='undefined'&&D[i]&&D[i].cartoon&&!D[i].cartoon._m){while(busy())await sl(1500);try{P.warmPack(D[i].cartoon)}catch(e){}await sl(400)}
  for(const j of REST){while(busy())await sl(1500);try{await Promise.race([j[2](false),sl(120000)])}catch(e){console.error('picture',j[1],e)}await sl(2600)}P.picsDone=1},1200)},400);if(document.readyState==='complete')run();else addEventListener('load',run)});
window.PT8_BOOT.then(()=>{P.bootDone=1});window.PT8_BOOT.then(()=>setTimeout(()=>{d.classList.add('on');if(!BT)slide()},400));
let done=false;
function go(e){/* the boot warning cards take the first presses: each one skips a card */{const w=document.getElementById('ptWarn');if(w&&getComputedStyle(w).visibility!=='hidden'&&getComputedStyle(w).opacity>.05){w.classList.add(w.classList.contains('s1')?'s2':'s1');if(e){try{e.preventDefault();e.stopImmediatePropagation()}catch(x){}}return}}
 if(done||!P.bootDone)return;done=true;const bt=document.getElementById('ptBoot');
 /* Nov 15 (Hakan: every loading screen linked by a black fade): the title fades to black, the menu comes up out of the black */
 const K=document.createElement('div');K.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2147482600;transition:opacity .35s ease';document.body.appendChild(K);void K.offsetWidth;K.style.opacity='1';
 setTimeout(()=>{if(bt){bt.style.transition='none';bt.style.opacity=0;setTimeout(()=>bt.remove(),60)}},380);if(e){try{e.preventDefault();e.stopImmediatePropagation()}catch(x){}}
 /* the menu keeps the title's photo behind it until its own first picture is ready (the very first start has to make them), so the backdrop never goes dark in between */
 try{const L=window.PT8_BOOTBG,x=L&&L[window.PT8_BOOTI];if(x&&x.charAt(0)==='u'&&x.charAt(1)===','){const im=new Image();im.onload=()=>{P.bootCv=im};im.src='data:image/jpeg;base64,'+x.slice(2)}}catch(x){}
 try{P.audioReady&&P.audioReady();P.sfx&&P.sfx('select')}catch(x){}
 clearTimeout(slT);setTimeout(()=>{d.style.transition='none';d.classList.add('out');document.body.classList.remove('ptTitle');setTimeout(()=>d.remove(),100);setTimeout(()=>{K.style.transition='opacity .8s ease';K.style.opacity='0';setTimeout(()=>K.remove(),900)},350)},380);for(const ev of EV)removeEventListener(ev,go,true);clearInterval(gp)}
const EV=['keydown','pointerdown','mousedown','touchstart','click'];for(const ev of EV)addEventListener(ev,go,true);
/* game pads count as buttons too */
const gp=setInterval(()=>{try{for(const g of(navigator.getGamepads?navigator.getGamepads():[]))if(g&&g.buttons.some(b=>b.pressed))go()}catch(x){}},150);
})();

/* 0.02: the PS3-style saving icon: a small spinning ring in the corner for a moment whenever the save file is written */
(function(){const P=window.PT8;const st=document.createElement('style');st.textContent='#ptSaving{position:fixed;right:26px;bottom:84px;z-index:99980;width:30px;height:30px;opacity:0;transition:opacity .35s;pointer-events:none;animation:psSpin 1.2s steps(12) infinite;filter:drop-shadow(0 1px 3px #000)}#ptSaving.on{opacity:.9}#ptSaving i{position:absolute;left:13px;top:0;width:4px;height:8px;border-radius:2px;background:#fff;transform-origin:2px 15px}@keyframes psSpin{to{transform:rotate(360deg)}}';document.head.appendChild(st);
 const el=document.createElement('div');el.id='ptSaving';el.innerHTML=Array.from({length:12},(_,k)=>'<i style="transform:rotate('+k*30+'deg);opacity:'+(.15+.85*k/11).toFixed(2)+'"></i>').join('');document.body.appendChild(el);
 let t=0;const show=()=>{if(!P.bootDone)return;el.classList.add('on');clearTimeout(t);t=setTimeout(()=>el.classList.remove('on'),1400)};
 try{const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){const r=si.apply(this,arguments);if(k==='pt8-save')show();return r}}catch(e){}})();
