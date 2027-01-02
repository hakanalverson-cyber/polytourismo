/* ===== Poly Tourismo v9 layer: UI (menu, mode cards, setup, career hub, studio garage / Brand Central, results) ===== */
(function v9ui(){
'use strict';
const P=window.PT8,CARS=P.CARS,BYID=P.BYID,CLS=P.CLS,fmtCr=P.fmtCr,fmtT=P.fmtT,ord=P.ord,SORTED=P.SORTED;
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const root=document.createElement('div');root.id='v8';document.body.appendChild(root);
const SCREENS=['s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8show','s8res'];
const ST={mode:'ta',track:0,laps:3,rlaps:1,players:1,cpus:3,diff:1,time:120,traffic:'light',todUser:null,ret:'s8cards',cev:null,crank:null};
const SR={cat:'ALL',kind:'garage',player:0,cap:null,ret:'s8setup',id:'merc',alt:0,ang:.6,vel:0,drag:false,rally:false};P.SR=SR;
const crHTML='<div class="crbox"><small>CREDITS</small><b class="crv"></b></div>';

/* ================= pixel icons (drawn at 40x40, shown crisp) ================= */
function pxCanvas(n){const cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 const o={cv,g,r:(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},
  circ:(cx,cy,rad,c,fill)=>{g.fillStyle=c;for(let y=-rad;y<=rad;y++)for(let x=-rad;x<=rad;x++){const d=Math.hypot(x,y);if(fill?d<=rad+.2:(d<=rad+.35&&d>=rad-1.0))g.fillRect(cx+x,cy+y,1,1)}},
  line:(x0,y0,x1,y1,c)=>{g.fillStyle=c;const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(;;){g.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}}};return o}
const IC={
 ta(){const p=pxCanvas(40),W='#e6e9ee',A='#f1f3f5',G='#2a3340',Y='#f2c76b';
  p.circ(20,23,14,G,true);p.circ(20,23,14,W,false);p.circ(20,23,13,W,false);p.r(17,5,6,3,W);p.r(19,8,2,4,W);p.r(29,9,4,3,W);p.r(31,8,2,2,W);
  for(let i=0;i<12;i++){const a=i/12*6.283;const x=20+Math.round(Math.cos(a)*11),y=23+Math.round(Math.sin(a)*11);p.r(x,y,1,1,i%3?'#566070':W)}
  p.line(20,23,20,14,A);p.line(21,23,21,14,A);p.line(20,23,27,27,Y);p.circ(20,23,2,W,true);
  /* checker */p.r(2,31,2,2,W);p.r(4,33,2,2,W);p.r(6,31,2,2,W);p.r(2,35,2,2,'#566070');
  return p.cv},
 mp(){const p=pxCanvas(48),W='#e6e9ee',A='#f1f3f5',Y='#f2c76b',K='#0a1018';
  /* two cars side by side, split line between them, P1 / P2 pips */
  const car=(x,y,c,hl)=>{p.r(x+2,y,10,26,c);p.r(x+3,y-2,8,2,c);p.r(x+3,y+26,8,2,c);p.r(x,y+4,2,6,'#000');p.r(x+12,y+4,2,6,'#000');p.r(x,y+17,2,6,'#000');p.r(x+12,y+17,2,6,'#000');
   p.r(x+3,y+7,8,6,K);p.r(x+3,y+21,8,3,K);p.r(x+3,y,2,2,hl);p.r(x+9,y,2,2,hl);p.r(x+6,y+14,2,5,'#00000033')};
  car(6,8,A,'#fff6c0');car(28,12,Y,'#fff6c0');
  for(let y=2;y<46;y+=6)p.r(23,y,2,3,'#59657a');
  return p.cv},
 cu(){const p=pxCanvas(48),W='#e6e9ee',A='#f1f3f5',Y='#f2c76b',T='#7b8696',K='#0a1018',D='#4a5566';
  /* box truck in the slow lane, player squeezing past it, close-pass bracket + multiplier */
  p.r(5,10,13,26,D);p.r(5,10,13,2,T);p.r(6,36,11,9,T);p.r(8,38,7,3,K);p.r(6,44,2,2,'#000');p.r(15,44,2,2,'#000');p.r(4,14,1,6,'#000');p.r(18,14,1,6,'#000');p.r(4,28,1,6,'#000');p.r(18,28,1,6,'#000');
  p.r(27,14,8,16,A);p.r(28,13,6,1,A);p.r(28,30,6,1,A);p.r(26,17,1,4,'#000');p.r(35,17,1,4,'#000');p.r(26,25,1,4,'#000');p.r(35,25,1,4,'#000');p.r(28,17,6,4,K);p.r(28,26,6,3,K);p.r(28,14,2,1,'#fff6c0');p.r(32,14,2,1,'#fff6c0');
  p.r(20,18,1,10,Y);p.r(21,18,2,1,Y);p.r(21,27,2,1,Y);p.r(24,18,1,10,Y);p.r(22,18,2,1,Y);p.r(22,27,2,1,Y);
  /* x3 */
  const gl={x:['101','010','101'],3:['111','001','111','001','111']};
  const dr=(g,x,y,c)=>g.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')p.r(x+i*2,y+j*2,2,2,c)}));
  dr(gl.x,35,5,Y);dr(gl[3],42,3,Y);
  p.r(30,36,12,1,'#59657a');p.r(33,39,9,1,'#59657a');p.r(36,42,6,1,'#59657a');
  return p.cv},
 el(){const p=pxCanvas(48),W='#e6e9ee',A='#f1f3f5',R='#ef6a5a',T='#566070',G='#141a21';
  const car=(x,y,c)=>{p.r(x+1,y,6,12,c);p.r(x+2,y-1,4,1,c);p.r(x+2,y+12,4,1,c);p.r(x,y+2,1,3,'#000');p.r(x+7,y+2,1,3,'#000');p.r(x,y+8,1,3,'#000');p.r(x+7,y+8,1,3,'#000');p.r(x+2,y+3,4,3,'#0a1018')};
  car(6,4,A);car(20,2,W);car(34,5,W);car(13,19,T);car(27,21,T);
  /* last car, crossed out */
  car(20,34,'#2c333d');  p.circ(24,37,9,R,false);p.circ(24,37,8,R,false);for(let i=-6;i<=6;i++){p.r(23+i,36+i,2,2,R)}
  return p.cv},
 ca(){const p=pxCanvas(48),Y='#f2c76b',D='#b8923f',K='#10151b',R='#c0392b';
  const star=(cx,cy,c)=>{p.r(cx-1,cy-4,2,3,c);p.r(cx-4,cy-1,8,2,c);p.r(cx-3,cy-2,6,4,c);p.r(cx-2,cy+1,2,3,c);p.r(cx,cy+1,2,3,c);p.r(cx-1,cy-1,2,3,c)};
  /* medal on a ribbon: three rank chevrons and a star */
  p.r(13,28,8,16,R);p.r(27,28,8,16,R);p.r(13,42,3,3,K);p.r(18,42,3,3,K);p.r(27,42,3,3,K);p.r(32,42,3,3,K);
  p.circ(24,20,17,D,true);p.circ(24,20,15,Y,true);
  star(24,9,K);
  for(let k=0;k<3;k++){const base=19+k*5;for(let x=-9;x<=9;x++){p.r(24+x,base-Math.round((9-Math.abs(x))*.6),1,3,K)}}
  return p.cv},
 tk(){const p=pxCanvas(48),W='#e6e9ee',Y='#f2c76b',G='#2a3340',R='#ef6a5a';
  /* circuit outline with start gantry and apex curbs */
  const pts=[[10,36],[10,14],[16,8],[26,8],[30,13],[27,18],[22,20],[24,26],[34,22],[40,28],[38,38],[28,41],[16,41]];
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];for(let k=-1;k<=1;k++)p.line(a[0]+k,a[1],b[0]+k,b[1],G);p.line(a[0],a[1],b[0],b[1],W)}
  p.r(7,26,8,2,Y);p.r(7,24,2,6,W);p.r(13,24,2,6,W);for(let i=0;i<4;i++)p.r(9+i*2,24,2,2,i%2?W:'#10151b');
  p.r(25,18,2,2,R);p.r(36,36,2,2,R);p.r(18,40,2,2,R);
  return p.cv},
 ra(){const p=pxCanvas(48),W='#e6e9ee',A='#f1f3f5',Y='#f2c76b',K='#0a1018',B='#7fb6d9',L='#bfe0f2',M='#59657a';
  /* rally car carving through a ford: spray fans out from the wheels, waves underneath */
  for(let i=0;i<5;i++){p.r(2+i*9,40+(i%2)*2,6,1,B);p.r(5+i*9,43-(i%2)*2,5,1,M)}
  p.r(19,10,10,22,A);p.r(20,8,8,2,A);p.r(20,32,8,2,A);p.r(17,13,2,6,'#000');p.r(29,13,2,6,'#000');p.r(17,25,2,6,'#000');p.r(29,25,2,6,'#000');
  p.r(20,14,8,5,K);p.r(20,27,8,3,K);p.r(21,8,2,1,'#fff6c0');p.r(25,8,2,1,'#fff6c0');p.r(22,20,4,6,Y);p.r(23,21,2,4,K);
  [[14,24],[11,20],[9,25],[12,29],[7,18],[10,33],[5,23]].forEach(q=>p.r(q[0],q[1],2,2,i0(q)?L:B));
  [[33,24],[36,20],[38,25],[35,29],[40,18],[37,33],[42,23]].forEach(q=>p.r(q[0],q[1],2,2,i0(q)?L:B));
  p.r(15,34,5,3,B);p.r(28,34,5,3,B);
  function i0(q){return (q[0]+q[1])%2===0}
  return p.cv}
};
const evIcon={race:'<svg class="ic" viewBox="0 0 22 22"><path d="M4 20V3h2v2h12l-3 4 3 4H6v7z" fill="#e6e9ee"/></svg>',rally:'<svg class="ic" viewBox="0 0 22 22"><path d="M2 18l7-11 4 6 3-3 4 8z" fill="#c9a36a"/><rect x="16" y="3" width="3" height="3" fill="#f2c76b"/></svg>',cutup:'<svg class="ic" viewBox="0 0 22 22"><rect x="2" y="8" width="8" height="5" fill="#6a7586"/><rect x="11" y="13" width="9" height="6" fill="#f1f3f5"/><path d="M12 4l6-2" stroke="#f2c76b" stroke-width="2"/></svg>'};

root.innerHTML=`
<section class="v8s" id="s8cards"><div class="hdr"><h2>SELECT <em>MODE</em></h2><div class="sp"></div>${crHTML}</div>
<div class="cards">
 <div class="card big" data-m="quick"><span class="num">01</span><div class="ico" data-i="ta"></div><div class="tx"><h3>Quickplay</h3><div class="sub">Time attack / races / elimination / split screen</div></div></div>
 <div class="card big" data-m="rally"><span class="num">02</span><div class="ico" data-i="ra"></div><div class="tx"><h3>Rally</h3><div class="sub">Water fords / new stages / take turns</div></div></div>
 <div class="card big" data-m="track"><span class="num">03</span><div class="ico" data-i="tk"></div><div class="tx"><h3>Track</h3><div class="sub">Tarmac circuit / race cars, 200 mph</div></div></div>
</div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8">Arrows / 1-3 select &middot; Enter confirm &middot; Esc back</div><span style="width:90px"></span></div></section>

<section class="v8s" id="s8quick"><div class="hdr"><h2>QUICK PLAY</h2><div class="sp"></div>${crHTML}</div>
<div id="gxQp"><div class="qkL">
 <div class="qr" data-m="mp" data-p="1" data-d="Race the field over a few laps."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 42V7"/><path d="M12 8h24l-4 7 4 7H12"/><path d="M18 8v14M24 8v14M30 8v14M12 15h22" stroke-width="1" opacity=".55"/></svg><span>Quick Race</span><em>1 player</em></div>
 <div class="qr" data-m="mp" data-p="1" data-solo="1" data-d="Just you on the track, no opponents. Practice, learn the circuit and get faster."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="14" r="6"/><path d="M12 40c0-8 5-12 12-12s12 4 12 12"/><path d="M8 44h32" opacity=".55"/></svg><span>Solo Race</span><em>1 player</em></div>
 <div class="qr" data-m="ta" data-d="Just you and the clock. Set a lap time."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="27" r="14"/><path d="M24 27v-8M24 27l6 4"/><path d="M20 7h8M24 7v6M35 14l3-3"/></svg><span>Time Attack</span><em>Solo</em></div>
 <div class="qr" data-m="elim" data-d="The last car at the end of each lap is out."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="10" width="8" height="13" rx="2"/><rect x="20" y="10" width="8" height="13" rx="2"/><rect x="31" y="10" width="8" height="13" rx="2" opacity=".35"/><path d="M29 30l12 12M41 30L29 42"/><path d="M9 34h14" opacity=".55"/></svg><span>Elimination</span><em>1 player</em></div>
 <div class="qr" data-m="mp" data-p="2" data-d="Split screen against friends."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="11" width="16" height="26" rx="2"/><rect x="26" y="11" width="16" height="26" rx="2"/><path d="M14 30v-9M11 24l3-3 3 3M34 30v-9M31 24l3-3 3 3"/></svg><span>Versus</span><em>2 to 4 players</em></div>
 <div class="qr" data-m="track" data-d="Race the real-world circuits."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 34c0-8 6-10 12-10s8-4 8-8 3-6 7-6 4 4 2 8l-4 10c-2 5-6 9-12 9H15c-3 0-5-1-5-3z"/></svg><span>Track</span><em>Circuits</em></div>
 <div class="qr" data-m="rally" data-d="Point to point stages against the clock."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 38l13-20 8 12 6-6 13 14z"/></svg><span>Rally</span><em>Stages</em></div>
 <div class="qr" data-m="bike" data-d="An endless highway on two wheels: traffic, tricks and split screen."><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="32" r="6.5"/><circle cx="36" cy="32" r="6.5"/><path d="M12 32l8-12h10l6 12M20 20l-2-6h-4M30 20l2-6h6"/></svg><span>Highway Cut-Up</span><em>Bikes</em></div>
</div><div class="qP"><div class="qpv"><canvas id="qpShot" width="1920" height="1080"></canvas><div class="qtn"><small>QUICKPLAY</small><b id="qpName"></b><p id="qpDesc"></p></div></div><canvas id="qpRefl" width="400" height="60"></canvas></div>
</div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8">Arrows select &middot; Enter start &middot; Esc back</div><span style="width:90px"></span></div></section>

<section class="v8s" id="s8pick"><div class="hdr"><h2 id="pkTitle"></h2><div class="sp"></div>${crHTML}</div><div class="pkGrid" id="pkGrid"></div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8">Arrows select &middot; Enter next &middot; Esc back</div><button class="btn go" id="pkGo"><span>Next &gt;</span></button></div></section>

<section class="v8s" id="s8rally"><div class="hdr"><h2><em>RALLY</em> STAGE SELECT</h2><div class="sp"></div>${crHTML}</div>
<div class="rbGrid" id="rbGrid"></div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8">Arrows select &middot; Enter next &middot; Esc back</div><button class="btn go" id="rbGo"><span>Next: Setup &gt;</span></button></div></section>

<section class="v8s" id="s8setup"><div class="hdr"><h2 id="suTitle">TIME <em>ATTACK</em></h2><div class="sp"></div>${crHTML}</div>
<div class="cols"><div class="pnl"><h4>Track</h4><div id="trkList"></div></div>
<div class="pnl"><div class="prev"><canvas id="trkPrev" width="480" height="320"></canvas></div><div class="tinfo" id="trkInfo"></div><div id="trkExtra"></div></div>
<div class="pnl"><div id="suCfg"></div><div id="suTod"></div><div id="suDrv"></div></div></div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8" id="suHint"></div><button class="btn go" id="suGo"><span>Start</span></button></div></section>

<section class="v8s" id="s8career"><div class="hdr"><h2>RACE OFFICE <em id="cTitle">ROOKIE</em></h2><small id="cSub"></small><div class="sp"></div>${crHTML}</div>
<div class="cols" style="grid-template-columns:minmax(430px,56%) 1fr"><div class="pnl"><div class="rankbar" id="rankbar"></div><div class="evl" id="evList"></div></div><div class="pnl" id="evDet"></div></div>
<div class="foot8"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="hint8">Podium to clear an event &middot; final needs 3 events cleared</div><span style="width:90px"></span></div></section>

<section class="v8s clear" id="s8show"><div class="hdr"><h2 id="shTitle">GARAGE</h2><small id="shSub"></small><button class="btn" id="shCars"><span>All cars</span></button><div class="sp"></div>${crHTML}</div>
<div class="gtmk" id="shMk"></div><div class="gtstrip" id="shStrip"></div><div class="lst" id="shList"></div><div class="stat" id="shStat"></div><div class="drag">Drag to rotate</div>
<div class="bot"><button class="btn" data-a="back"><span>&lt; Back</span></button><div class="gnav" id="shNav"><button class="btn" id="shPrev"><span>&lsaquo;</span></button><em id="shPos"></em><button class="btn" id="shNext"><span>&rsaquo;</span></button></div><div class="ptabs" id="shTabs"></div><div class="sw" id="shSw"></div><button class="btn" id="shLv" style="display:none"><span>Livery</span></button><div style="flex:1"></div><button class="btn go" id="shAct"><span>Select</span></button></div><div class="flash8" id="shFlash"></div><div class="shfade" id="shFade"></div></section>

<section class="v8s" id="s8res"><div class="box" id="resBox"></div></section>`;
$$('.ico',root).forEach(e=>{e.appendChild(IC[e.dataset.i]())});

/* ================= screen switching ================= */
const rawShow=show;let prevScr='menu';
const WP=document.createElement('div');WP.id='ptWipe';document.body.appendChild(WP);
const MENUS=['menu','s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8show','s8res'];let wipeT=0;
function wipe(){try{WP.classList.remove('go');void WP.offsetWidth;WP.classList.add('go');clearTimeout(wipeT);wipeT=setTimeout(()=>WP.classList.remove('go'),600)}catch(e){}}
show=n=>{const was=scr;if(n==='s8setup'&&was!=='s8setup'){const gb=document.getElementById('gxSu'),sc=document.getElementById('s8setup');if(sc&&(!gb||!gb.firstChild||!sc.classList.contains('gxOn')))sc.classList.add('gxWait')}if(n!=='s8setup'&&n!=='ptOptions'&&ST.custom){const c=ST.custom;ST.custom=null;if(c.leave)c.leave()}if(was==='s8show'&&n==='s8setup')wipe();rawShow(n);if(was!==n&&['s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8show'].includes(n)){const e=$(n);e.classList.add('enter');clearTimeout(e._en);e._en=setTimeout(()=>e.classList.remove('enter'),900)}if(was!==n&&P.sfx&&['s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8show','s8res','menu'].includes(n))P.sfx('whoosh');for(const id of SCREENS)$(id).classList.toggle('on',id===n);
 {const b=$('v8Bg');if(b){const on=['s8cards','s8pick','s8rally','s8career','s8setup'].includes(n),was=b.classList.contains('on');b.classList.toggle('on',on);if(on&&!was&&P.v8Bg){b.textContent='';P.v8Bg()}}}
 $$('.crv',root).forEach(e=>e.textContent=fmtCr(P.SV().cr));
 if((was==='s8show'||was==='menu')&&n!=='s8show'&&n!=='menu')studioOff();
 if(['menu','s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8res'].includes(n))refreshMenuCars();
 if(n==='menu'&&P.menuStats)P.menuStats();
 /* the start-line card belongs to the race: never leave it over a menu */if(n!=='game'&&n!=='pause'&&n!=='ptOptions'){const e=document.getElementById('rlPrep');if(e)e.style.display='none';document.body.classList.remove('rprep')}};
function refreshMenuCars(){const sv=P.SV();for(let i=0;i<4;i++){const s=sv.sel[i];carChoices[i]=P.modelOf(s.id,s.alt)}}
const goBack={s8cards:()=>show('menu'),s8quick:()=>show('menu'),s8pick:()=>{if(ST.circBack){ST.circBack=false;ST.ret='menu';ST.rstep=1;GXS.step=1;renderSetup()}show(ST.ret)},s8rally:()=>show(ST.ret),s8setup:()=>{if(P.prepZoomed&&P.prepZoomed()){P.sfx&&P.sfx('back');wipe();P.prepUnzoom();return}if(ST.custom){const c=ST.custom;ST.custom=null;c.back();return}if(isNF(ST.mode)){P.sfx&&P.sfx('back');if(P.cine&&P.cine.on)return;wipe();if(GXS.step===2){setTimeout(()=>{renderPick();show('s8pick')},170)}else{setTimeout(()=>{ST.rstep=2;GXS.step=2;GXS.f=0;renderSetup()},170)}return}if(GXS.step===2){GXS.step=1;GXS.f=0;if(isRL(ST.mode))ST.rstep=1;renderSetup();return}if(ST.fromRally&&ST.mode==='rally'){openRally(true);return}if(ST.fromPick&&ST.mode!=='rally'){openPick(true);return}show(ST.ret)},s8career:()=>{if(P.frBack&&P.frBack())return;show('s8cards')},s8res:()=>resContinue()};
const leaveShow=()=>{const r=SR.ret;if(r==='s8res_back'){renderSetup();show('s8setup');return}show(r);if(r==='s8setup')renderSetup();if(r==='s8career')renderCareer()};
function fadeTo(fn){const f=$('shFade');f.classList.add('on');setTimeout(()=>{try{fn()}catch(e){console.error('fadeTo',e&&e.stack||e)}setTimeout(()=>f.classList.remove('on'),260)},230)}
const inGrid=()=>CARDS()&&SR.view==='grid',inCar=()=>CARDS()&&SR.view==='car';
function openCar(id){const box=$('shList');SR.gridScroll=box?box.scrollTop:0;P.sfx&&P.sfx('select');fadeTo(()=>{SR.id=id;SR.alt=0;SR.view='car';renderShow()})}
function flipCar(d){const ord=(SR.order||[]).map(id=>BYID[id]);if(ord.length<2)return;const i=Math.max(0,ord.findIndex(c=>c.id===SR.id));SR.id=ord[(i+d+ord.length)%ord.length].id;SR.alt=0;P.sfx&&P.sfx('select');renderShow()}
function gridMove(d){const ord=(SR.order||[]);if(!ord.length)return;const i=Math.max(0,ord.indexOf(SR.id));SR.id=ord[Math.max(0,Math.min(ord.length-1,i+d))];const box=$('shList');$$('.gc.sel',box).forEach(x=>x.classList.remove('sel'));const el=box.querySelector('.gc[data-id="'+SR.id+'"]');if(el){el.classList.add('sel');el.scrollIntoView({block:'nearest'})}}
goBack.s8show=()=>{if(x9Back())return;leaveShow();return;if(SR.kind==='brand'&&SR.mk){SR.mk=null;P.sfx&&P.sfx('back');fadeTo(()=>renderShow());return}if(inCar()){fadeTo(()=>{SR.view='grid';renderShow();$('shList').scrollTop=SR.gridScroll||0});return}leaveShow()};
root.addEventListener('click',e=>{const b=e.target.closest('[data-a="back"]');if(b){(goBack[scr]||(()=>{}))()}});
const rawEsc=esc;esc=()=>{if(goBack[scr]){goBack[scr]();return}rawEsc()};
const RACE_RET=()=>{const c=P.lastCfg;return c&&c.mode==='free'?'s8cards':c&&c.ev?'s8career':(c&&c.mode?'s8setup':'s8cards')};
toSetup=()=>{/* the main menu runs its own keys (P.menuKey): the base file's Enter-to-setup must not jump past it */if(scr==='menu')return;if(scr==='setup'){openCards();return}if(RACE)P.cleanupRace();show(RACE_RET())};
function openCards(){show('s8cards');setFoc(foc)}
let foc=0;
let kbMode=false;addEventListener('keydown',()=>{kbMode=true},true);addEventListener('mousemove',()=>{if(kbMode){kbMode=false;$$('.card.foc,.qc.foc',root).forEach(c=>c.classList.remove('foc'))}},true);
function setFoc(i,hv){const cs=$$('#s8cards .card',root);foc=(i+cs.length)%cs.length;cs.forEach((c,k)=>c.classList.toggle('foc',(kbMode||hv)&&k===foc))}
$$('#s8cards .card',root).forEach((c,k)=>{c.onmouseenter=()=>setFoc(k,1);c.onclick=()=>pickMode(c.dataset.m)});
let qf=0;const setQf=(i,hv)=>{const cs=$$('#s8quick .qr',root);qf=(i+cs.length)%cs.length;cs.forEach((c,k)=>c.classList.toggle('foc',k===qf));qPrev(cs[qf])};
/* 0.02: the selected mode's picture is the track it opens on (rendered behind the boot screen), with the menu art as a fallback */
let qv=0,qT=0;
function qPrev(c,keep){if(!c)return;clearTimeout(qT);if(!keep)qv=0;$('qpName').textContent=c.querySelector('span').textContent;$('qpDesc').textContent=c.dataset.d;
 const m=c.dataset.m,t=m==='bike'?0:okTrack(m,ST.track)?ST.track:firstTrack(m),cv=$('qpShot'),g=cv.getContext('2d'),rf=$('qpRefl');let sh=P.trackShotCached&&P.trackShotCached(t);
 /* 0.02: the mode's own action scenes (promo.js, made behind the boot screen), shown in turn */const k0=c.dataset.solo?0:[...c.parentNode.children].filter(x=>!x.dataset.solo).indexOf(c),L=P.promoFor?P.promoFor(k0):[],ks=L.length?L[qv%L.length]:-1,art=ks>=0&&P.promoShotCached(ks);
 /* Nov 3: every mode has two pictures of its own now; until they are ready the frame stays dark instead of borrowing another mode's art */
 if(art)sh=art;else if(ks>=0){sh=null;P.promoShot(ks).then(v=>{if(v&&qf===k0)qPrev(c,1)});if(!keep){g.fillStyle='#0b0e12';g.fillRect(0,0,cv.width,cv.height);return}}if(L.length>1)qT=setTimeout(()=>{if(scr==='s8quick'&&qf===k0){if(P.promoShotCached(L[(qv+1)%L.length]))qv++;qPrev(c,1)}},6500);
 const put=im=>{if(keep&&art){let n=0;const f=()=>{if(qf!==k0)return;g.globalAlpha=.16;g.drawImage(im,0,0,cv.width,cv.height);g.globalAlpha=1;if(++n<24)requestAnimationFrame(f);else{g.drawImage(im,0,0,cv.width,cv.height);refl()}};f();return}g.drawImage(im,0,0,cv.width,cv.height);refl()},refl=()=>{const r=rf.getContext('2d');r.clearRect(0,0,rf.width,rf.height);r.drawImage(cv,0,cv.height*.75,cv.width,cv.height*.25,0,0,rf.width,rf.height)};
 if(sh){put(sh);return}const bb=typeof BBG_B64!=='undefined'?BBG_B64:[],k=[...c.parentNode.children].indexOf(c),u=bb[[3,2,1,4,0,2,1,1][k]%Math.max(1,bb.length)];
 if(u){const im=new Image();im.onload=()=>{if(qf===k)put(im)};im.src='data:image/jpeg;base64,'+u}else drawTrack(cv,t,false)}
function quickPick(c){if(c.dataset.m==='bike'){P.sfx&&P.sfx('select');if(P.bikeEnter)P.bikeEnter();return}P.sfx&&P.sfx('select');if(c.dataset.p)ST.players=+c.dataset.p;if(c.dataset.solo){ST.solo=1;ST.cpus=0}else{if(ST.solo&&!ST.cpus)ST.cpus=3;ST.solo=0}pickMode(c.dataset.m);ST.ret='s8quick'}
$$('#s8quick .qr',root).forEach((c,k)=>{c.onmouseenter=()=>setQf(k,1);c.onclick=()=>quickPick(c)});
const barnIcon=d=>{const b=P.BARNS&&P.BARNS[d.name];if(!b||d.gravel)return '';const f=P.barnFound&&P.barnFound(b.car);return `<span class="bnh ${f?'got':''}" title="${f?'Barn find collected':'Barn find hidden here'}"><svg viewBox="0 0 16 16" width="15" height="15" shape-rendering="crispEdges"><path d="M8 1.5 1.5 7.5h2V14h3.6v-3.8h1.8V14h3.6V7.5h2z" fill="currentColor"/></svg></span>`};const isStg=i=>P.STAGES.indexOf(i)>=0,isTrk=i=>(P.TRK_TRACKS||[]).indexOf(i)>=0,gone=i=>!!D[i]&&(!!D[i].ring||(D[i].ra||D[i].imola||D[i].packOnly)&&!D[i].cartoon)/* the old hand-built Road Atlanta and Imola are gone: these slots only show a loaded track file; the Nordschleife was swapped for the Nürburgring GP model (round 17) */,okTrack=(m,i)=>gone(i)?false:m==='rally'?isStg(i):m==='track'?isTrk(i):isTrk(i)/* Nov 13: Quick Play uses the imported circuits only; rally and the generated maps are vaulted *//* circuits are Track-mode exclusives */,firstTrack=m=>m==='rally'?P.STAGES[0]:(m==='track'||m==='ta'||m==='mp'||m==='elim')?(P.TRK_TRACKS.find(i=>!gone(i))??P.TRK_TRACKS[0]):0,isRL=m=>m==='rally'||(m==='track'&&ST.trkType==='tt'),isNF=m=>m==='ta'||m==='mp'||m==='elim';
/* the Quickplay tracks, so the boot screen can render their setup previews up front */
P.quickTracks=()=>D.map((d,i)=>okTrack('mp',i)?i:-1).filter(i=>i>=0);/* a Track race picks cars on the setup page, like Quick Play */
/* Nov 13: Cars > black fade > the loading cinematic (the cars on the grey stage, cameras cutting through black) while the circuit is built > the drone setup.
   The cinematic itself lives in prep.js (step 3 of the live view); this only starts it and takes over when it is finished. */
function startCine(){const sec=$('s8setup');if(window.PTO&&window.PTO.prepLive===false){ST.rstep=1;GXS.step=1;GXS.f=0;renderSetup();return}wipe();setTimeout(()=>{P.cine=P.cine||{};const C=P.cine;C.on=true;C.t0=performance.now();C.ready=false;C.n=Math.max(1,Math.min(2,ST.mode==='ta'?1:(ST.players||1)));sec.classList.add('cine');
  clearTimeout(C.wd);C.wd=setTimeout(()=>{if(C.on&&C.done)C.done()},30000);C.done=()=>{clearTimeout(C.wd);C.on=false;sec.classList.remove('cine');wipe();setTimeout(()=>{ST.rstep=1;GXS.step=1;GXS.f=0;renderSetup()},170)};renderSetup()},170)}
function pickMode(m){if(m==='quick'){P.sfx&&P.sfx('select');show('s8quick');setQf(0)}else{ST.mode=m;GXS.step=1;GXS.last=null;P._to=m==='track';P._ro=m==='rally';if(isRL(m)||m==='track')ST.rstep=1;if(!okTrack(m,ST.track))ST.track=firstTrack(m);ST.ret='s8cards';if(m==='rally'&&P.rallyIntro){ST.fromPick=false;ST.fromRally=false;P.rallyIntro(()=>{if(hasStages()){if(P.warmStagePacks)P.warmStagePacks();openRally();if(P.prewarmStages)setTimeout(P.prewarmStages,1500);return}renderSetup();show('s8setup');if(P.prewarmStages)setTimeout(P.prewarmStages,1500)},ST.track)}else if(isNF(m)){/* Nov 13: circuit first, then the cars */ST.rstep=2;GXS.step=2;ST.fromPick=true;ST.ret='menu';renderPick();show('s8pick')}else openPick()}}
/* ================= TRACK PICK (Track Mode step 1): big cards with a trackside shot of a corner of each circuit, then the setup screen with room
   for the options. The shots (P.trackShot, cartoon.js) are made once per session behind a black loading fade */
const PK={list:[],cols:4,fail:{}};
const pkLoad=document.createElement('div');pkLoad.id='pkLoad';pkLoad.innerHTML='<div><b>LOADING TRACKS</b><i><u></u></i><small></small></div>';document.body.appendChild(pkLoad);
/* the loading screen waits for every shot (a slow model just keeps the bar there longer); only a shot that fails (or hangs for two
   minutes) falls back to the map drawing */
const pkRender=i=>!P.trackShot?Promise.resolve(null):Promise.race([P.trackShot(i),new Promise(r=>setTimeout(()=>r(null),120000))]).catch(()=>null);
/* Nov 10 (Hakan): no separate pick screen for any mode: the setup's live preview is the pick (arrows, Q/E), so this goes straight there */
function openPick(back){const m=ST.mode;if(!okTrack(m,ST.track))ST.track=firstTrack(m);PK.list=D.map((d,i)=>okTrack(m,i)?i:-1).filter(i=>i>=0);ST.fromPick=false;ST.fromRally=false;if(back){show(ST.ret);return}renderSetup();show('s8setup')}
function pkThumb(cv,i){const c=P.trackShotCached&&P.trackShotCached(i),g=cv.getContext('2d');if(c){const W=cv.width,H=cv.height,s=Math.max(W/c.width,H/c.height),w=c.width*s,h=c.height*s;g.drawImage(c,(W-w)/2,(H-h)/2,w,h)}else{/* the small map is already on the page: a plain ground until the photo is ready */g.fillStyle='#15181d';g.fillRect(0,0,cv.width,cv.height)}}
function renderPick(){const m=ST.mode,ry=m==='rally'&&hasStages();PK.list=D.map((d,i)=>okTrack(m,i)?i:-1).filter(i=>i>=0);if(!PK.list.includes(ST.track))ST.track=PK.list[0];$('s8pick').classList.toggle('rally4',ry);$('pkTitle').innerHTML=ry?'<em>RALLY</em> SELECT STAGE':m==='track'?'<em>TRACK</em> SELECT CIRCUIT':'<em>'+(m==='mp'?(ST.players>1?'VERSUS':ST.solo?'SOLO RACE':'QUICK RACE'):m==='ta'?'TIME ATTACK':m==='elim'?'ELIMINATION':String(MODE_NAME[m]||'').replace(/<[^>]+>/g,''))+'</em> SELECT CIRCUIT';
 const g=$('pkGrid');if(ry){const sv=P.SV();g.innerHTML=PK.list.map(i=>{const d=D[i],inf=P.stageInfo&&P.stageInfo(i),r=sv.ral&&sv.ral[i+':1'];return `<div class="pk${i===ST.track?' sel':''}" data-i="${i}"><canvas width="1280" height="800"></canvas><canvas class="pkShape" width="220" height="150"></canvas><div class="pkI"><b>${d.name}</b><small>${inf?inf.surface+' stage &middot; '+inf.km.toFixed(1)+' km &middot; '+Math.round(inf.climb)+' m climb':P.TRACK_INFO[i].s+' &middot; '+(stLen(i)/1000).toFixed(1)+' km'}${r?' &middot; best '+fmtT(r.t):''}</small></div></div>`}).join('');
  $$('#pkGrid .pk',root).forEach(e=>{const i=+e.dataset.i,a=e.querySelector('canvas'),c2=a.getContext('2d');pkShape(e.querySelector('.pkShape'),i,true);const fall=()=>{c2.fillStyle='#0c1218';c2.fillRect(0,0,a.width,a.height);if(P.rallyMap)P.rallyMap(i,a)};
   if(P.stageShot)P.stageShot(i,im=>{if(!e.isConnected)return;if(!im){fall();return}const W=a.width,H=a.height,k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;c2.drawImage(im,(W-w)/2,(H-h)/2,w,h)});else fall();
   e.onclick=()=>pickSel(i);e.ondblclick=()=>{pickSel(i);pickNext()}});
  $('pkGo').onclick=()=>pickNext();requestAnimationFrame(()=>{const cs=$$('#pkGrid .pk',root);if(cs.length>1)PK.cols=Math.max(1,cs.filter(c=>c.offsetTop===cs[0].offsetTop).length)});return}
 g.innerHTML=PK.list.map(i=>{const d=D[i],T=tr(i);return `<div class="pk${i===ST.track?' sel':''}" data-i="${i}"><canvas width="960" height="600"></canvas><canvas class="pkShape" width="220" height="150"></canvas><div class="pkI"><b>${d.name}</b><small>${P.TRACK_INFO[i].s} &middot; ${(T.L/1000).toFixed(1)} km</small></div></div>`}).join('')
  +(P.loadTrackFile?`<div class="pk pkAdd" id="pkAdd"><div class="pkPlus">+</div><div class="pkI"><b>Load circuit files</b><small id="pkAddMsg"></small></div><input type="file" multiple accept=".ptrack,.json,.gz" style="display:none"></div>`:'');
 $$('#pkGrid .pk',root).forEach(e=>{if(e.id==='pkAdd')return;const i=+e.dataset.i;pkThumb(e.querySelector('canvas'),i);pkShape(e.querySelector('.pkShape'),i);if(!(P.trackShotCached&&P.trackShotCached(i))&&P.trackShot)P.trackShot(i).then(c=>{if(c&&e.isConnected){delete PK.fail[i];pkThumb(e.querySelector('canvas'),i)}});/* a slow shot swaps in when it is ready */e.onclick=()=>pickSel(i);e.ondblclick=()=>{pickSel(i);pickNext()}});
 {const a=$('pkAdd');if(a){const inp=a.querySelector('input'),msg=a.querySelector('#pkAddMsg');a.onclick=e=>{if(e.target!==inp)inp.click()};
  inp.onchange=async()=>{const fs=[...(inp.files||[])];if(!fs.length)return;let bad='';for(let n=0;n<fs.length;n++){msg.textContent='Loading '+(n+1)+' of '+fs.length;P.pickMsg=msg.textContent;try{const r=await P.loadTrackFile(fs[n]);ST.track=r.i}catch(e){bad='Could not load '+fs[n].name;console.warn('track file',e)}}P.pickMsg=bad;renderPick()}}}
 $('pkGo').onclick=()=>pickNext();
 requestAnimationFrame(()=>{const cs=$$('#pkGrid .pk',root);if(cs.length>1)PK.cols=Math.max(1,cs.filter(c=>c.offsetTop===cs[0].offsetTop).length);const s=g.querySelector('.pk.sel');if(s)s.scrollIntoView({block:'nearest'})})}
function pickSel(i,scroll){ST.track=i;P.sfx&&P.sfx('move');$$('#pkGrid .pk',root).forEach(e=>e.classList.toggle('sel',+e.dataset.i===i));if(scroll){const s=$('pkGrid').querySelector('.pk.sel');if(s)s.scrollIntoView({block:'nearest'})}}
/* ================= RALLY STAGE SELECT (Nov 8): its own screen, not a copy of the circuit cards. The map is drawn from the stage file itself (P.rallyMap),
   the height profile and stats come from the same data, and the stage's best time sits underneath. ===== */
const hasStages=()=>!!P.rallyMap&&D.some((d,i)=>okTrack('rally',i)&&d.cartoon&&d.cartoon.stage);
const stLen=i=>{const T=tr(i);return T.stage?T.stage.len:T.L};
const RB={list:[]};
function openRally(back){ST.mode='rally';if(!okTrack('rally',ST.track))ST.track=firstTrack('rally');ST.fromRally=false;ST.fromPick=false;PK.list=D.map((d,i)=>okTrack('rally',i)?i:-1).filter(i=>i>=0);if(back){show(ST.ret);return}renderSetup();show('s8setup')}
function renderRally(){const sv=P.SV(),G=$('rbGrid');
 G.innerHTML=RB.list.map((i,n)=>{const d=D[i],inf=P.stageInfo&&P.stageInfo(i),r=sv.ral&&sv.ral[i+':1'];
  return `<div class="rb${i===ST.track?' sel':''}" data-i="${i}"><canvas class="rbCv" width="1280" height="720"></canvas><em class="rbNo">${String(n+1).padStart(2,'0')}</em>${r?`<span class="rbBest">BEST ${fmtT(r.t)}</span>`:''}
  <div class="rbI"><b>${d.name}</b><small>${inf?inf.surface+' STAGE &middot; '+inf.km.toFixed(1)+' KM &middot; '+Math.round(inf.climb)+' M CLIMB':P.TRACK_INFO[i].s+' &middot; '+(stLen(i)/1000).toFixed(1)+' KM'}</small></div></div>`}).join('');
 $$('#rbGrid .rb',root).forEach(e=>{const i=+e.dataset.i;e.onclick=()=>rbSel(i);e.ondblclick=()=>{rbSel(i);rallyNext()}});rbPaint()}
function rbPaint(){$$('#rbGrid .rb',root).forEach(e=>{const i=+e.dataset.i,a=e.querySelector('.rbCv'),g=a.getContext('2d'),draw=im=>{const W=a.width,H=a.height,s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;g.drawImage(im,(W-w)/2,(H-h)/2,w,h)};
  const fall=()=>{g.fillStyle='#0c1218';g.fillRect(0,0,a.width,a.height);if(P.rallyMap)P.rallyMap(i,a)};
  if(P.stageShot){P.stageShot(i,im=>{if(im&&e.isConnected)draw(im);else if(e.isConnected)fall()})}else fall()})}
function rbSel(i){if(i===ST.track)return;ST.track=i;P.sfx&&P.sfx('move');$$('#rbGrid .rb',root).forEach(e=>e.classList.toggle('sel',+e.dataset.i===i))}
function rallyNext(){P.sfx&&P.sfx('select');ST.rstep=1;GXS.step=1;ST.fromRally=true;renderSetup();show('s8setup')}
function pickNext(){if(!PK.list.includes(ST.track))return;if(ST.circBack){ST.circBack=false;ST.ret='menu';P.sfx&&P.sfx('select');ST.rstep=1;GXS.step=1;GXS.f=0;wipe();setTimeout(()=>{renderSetup();show('s8setup')},170);return}if(ST.mode==='rally'&&hasStages()){rallyNext();return}P.sfx&&P.sfx('select');ST.fromPick=true;if(isNF(ST.mode)){ST.rstep=2;GXS.step=2;GXS.f=0;GXS.cf=0;wipe();setTimeout(()=>{renderSetup();show('s8setup')},170);return}renderSetup();show('s8setup')}

/* ---- main menu ---- */
const mi=(n,l)=>'<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+({play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',garage:'<path d="M3 15l2-5.5C5.4 8.5 6.2 8 7.2 8h9.6c1 0 1.8.5 2.2 1.5L21 15v3h-3v-1.5H6V18H3z"/><circle cx="7.5" cy="13.2" r=".6" fill="currentColor"/><circle cx="16.5" cy="13.2" r=".6" fill="currentColor"/>',brand:'<path d="M4 12.5V5h7.5l8.5 8.5-7 7z"/><circle cx="8.2" cy="8.7" r="1.2" fill="currentColor"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',log:'<path d="M5 6h14M5 12h14M5 18h9"/>'})[n]+'</svg><span>'+l+'</span>';P.mi=mi;
(function(){const ma=document.querySelector('.menuActions'),bt=ma.querySelectorAll('button');
 bt[0].innerHTML=mi('play','Play');bt[0].style.order=1;bt[0].onclick=openCards;
 const g=document.createElement('button');g.innerHTML=mi('garage','Garage');g.style.order=2;g.onclick=()=>openShow('garage',{player:0,cap:null,ret:'menu'});
 const b=document.createElement('button');b.innerHTML=mi('brand','Brand Central');b.style.order=3;b.onclick=()=>openShow('brand',{player:0,cap:null,ret:'menu'});
 ma.append(g,b);bt[1].style.order=4;bt[1].innerHTML=mi('set','Settings');
 const lg=$('logo');if(lg)lg.innerHTML='POLY<br><span>GT</span><small>GRAN TURISMO STYLE RACING</small>';
 const mt=document.querySelector('.menuTop');if(mt){mt.querySelector('.brandMark').textContent='POLY GT';const sm=mt.querySelector('small');if(sm)sm.textContent='V9'}
 const f=document.createElement('div');f.className='mfoot';$('menu').appendChild(f);
 P.menuStats=()=>{const sv=P.SV();f.innerHTML='<span>Cars owned <b>'+Object.keys(sv.owned||{}).filter(k=>sv.owned[k]>0).length+'</b></span><span>Career <b>'+P.RANKS[P.careerRank()].n+'</b></span><span>Races <b>'+sv.stats.races+'</b></span><span>Wins <b>'+sv.stats.wins+'</b></span>'};
 P.menuStats()
 /* ---- Poly GT 0.02 main menu: a glossy black bar along the top (logo, current car as a garage card, update log, settings, credits,
    clock) and one along the bottom (the focused mode's name, then the modes as picture cards). Quickplay's modes open upward from its card ---- */
 const menu=$('menu');
 const B64=(L,i)=>L&&L[i]?'url(data:image/jpeg;base64,'+L[i]+')':'none',BB=typeof BBG_B64!=='undefined'?BBG_B64:[],PB=[];
 const nTrk=()=>D.filter((d,i)=>okTrack('track',i)).length,nStg=()=>(P.STAGES||[]).length,nOwn=()=>{const o=P.SV().owned||{};return Object.keys(o).filter(k=>o[k]>0).length},
  nMk=()=>new Set(CARS.map(c=>P.makerOf?P.makerOf(c):(c.name||'').split(' ')[0])).size;
 const TABS=[/* Free Roam is vaulted for now (code kept; re-add {k:'free',l:'Free Roam',...} here to bring it back). Highway Cut-Up (bikes.js) takes its place *//* 0.03: Career (career.js) and Quick Play; Track, Rally and Highway Cut-Up are rows on the Quick Play page */{k:'career',l:'Career',i:'career',img:B64(BB,0),cap:()=>P.gcTier?P.gcTier().n:'NEW'},{k:'quick',l:'Quick Play',i:'play',img:B64(BB,3),cap:()=>$$('#s8quick .qr',root).length+' MODES'},
  {k:'garage',l:'Garage',i:'garage',img:B64(PB,7),cap:()=>nOwn()+' / '+CARS.length+' CARS'},{k:'brand',l:'Brand Central',i:'brand',img:B64(PB,5),cap:()=>nMk()+' MAKERS'}];
 const DESC={career:'Your own racing career: a guide books races that pay for new cars.',free:'Drive the Riviera island: coast road, mountain pass and four towns.',bike:'An endless highway on two wheels: traffic, tricks and split screen for two riders.',quick:'Every mode, just for fun: races, Time Attack, Track, Rally and Highway Cut-Up. Pays no credits.',track:'Race the real-world circuits.',rally:'Point to point stages against the clock.',garage:'Your cars, paint and tuning.',brand:'New cars from every maker.',set:'Graphics, sound and controls.'};
 P.menuImgs=TABS.map(t=>t.img).filter(u=>u!=='none');
 /* 0.02: the menu background is the main menu's own action scenes (promo.js), slowly drifting and crossfading behind the glass panel (no showroom) */
 /* the stills the menus use (the main menu's own scenes on the real tracks and the Italian town); each one is drawn into a fresh canvas that fades in over the last.
    The first one of a screen appears at once (no fade from black) */
 const stills=()=>{const a=(P.MENU_SCENES||[]).map((x,k)=>P.menuShotCached&&P.menuShotCached(k)).filter(Boolean),b=(P.MENU_LOC||[]).map(k=>P.locShotCached&&P.locShotCached(k,'m')).filter(Boolean),o=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])o.push(a[i]);if(b[i])o.push(b[i])}return o};
 /* until the first real picture exists the backdrop is the title's photo (title.js); it is swapped for a real one the moment one is ready */
 const stillTo=(bg,src)=>{/* Nov 12 (Hakan: 7 fps spikes in the main menu): the backdrop copy is drawn at most 1280 wide (it is behind a vignette anyway), which shrinks the picture uploaded to the graphics card at every crossfade by more than half */const c=document.createElement('canvas'),sk=Math.min(1,1280/src.width);c.width=Math.round(src.width*sk);c.height=Math.round(src.height*sk);c.getContext('2d').drawImage(src,0,0,c.width,c.height);if(!bg.children.length)c.style.transition='none';bg.appendChild(c);void c.offsetWidth;c.className='on';
  const old=[...bg.children].filter(x=>x!==c);setTimeout(()=>old.forEach(x=>x.remove()),1600)};
 const nextStill=(bg,n)=>{const cs=stills();if(cs.length){bg.dataset.ph='';return{n:(n+1)%cs.length,src:cs[(n+1)%cs.length]}}if(P.bootCv&&!bg.children.length){bg.dataset.ph='1';return{n,src:P.bootCv}}return null};
 {const bg=document.createElement('div');bg.id='gxBg';menu.insertBefore(bg,menu.firstChild);let n=Math.random()*8|0,t=0;
  /* until a real picture is up it checks every 300 ms (nothing else is drawn behind the menu: the studio render that used to sit here is gone) */
  const step=()=>{clearTimeout(t);const x=scr==='menu'?nextStill(bg,n):null;
   if(x){n=x.n;stillTo(bg,x.src);if(!menu.classList.contains('gxBgOn')){menu.classList.add('gxBgOn');for(const e of menu.children){if(e===bg)continue;const st=getComputedStyle(e);if(st.position==='static')e.style.position='relative';if(!(+st.zIndex>0))e.style.zIndex=1}}}
   t=setTimeout(step,bg.children.length&&bg.dataset.ph!=='1'?7000:300)};
  P.menuBg=step;setTimeout(step,50)}
 /* the screens without a backdrop of their own (modes, circuit select, race office, the rally car step) sit on the same stills, dimmed under the glass */
 {const bg=document.createElement('div');bg.id='v8Bg';root.insertBefore(bg,root.firstChild);let n=Math.random()*8|0,t=0;
  const step=()=>{clearTimeout(t);const x=bg.classList.contains('on')?nextStill(bg,n):null;if(x){n=x.n;stillTo(bg,x.src)}t=setTimeout(step,bg.children.length&&bg.dataset.ph!=='1'?9000:500)};
  P.v8Bg=step}
 const SUBS=[{m:'ta',p:1,n:'Time Trial',i:'clock'},{m:'mp',p:1,n:'Solo Race',i:'race',solo:1},{m:'mp',p:2,n:'Versus',i:'vs'},{m:'elim',p:1,n:'Elimination',i:'elim'},{m:'cutup',n:'Cut-Up',i:'race',lock:1}];/* Nov 13: the Quick Play drop-down under the Quick Play row */
 const sv=(n,x)=>'<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square">'+x+'</svg>';
 const IX={career:'<path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/><circle cx="12" cy="7.5" r="4"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',rally:'<path d="M2 19l7-11 4 6 3-3 5 8z"/>',track:'<path d="M4 20V4h2v2h12l-3 4 3 4H6v6z"/>',race:'<path d="M4 20V4h2v2h12l-3 4 3 4H6v6z"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 13V8M9 3h6"/>',elim:'<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',cut:'<path d="M3 17l5-10 4 7 3-4 6 7z"/>',vs:'<rect x="3" y="5" width="8" height="14"/><rect x="13" y="5" width="8" height="14"/>',bike:'<circle cx="6" cy="16" r="3.2"/><circle cx="18" cy="16" r="3.2"/><path d="M6 16l4-6h5l3 6M10 10l-1-3H7M15 10l1-3h3"/>',cog:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',log:'<path d="M5 6h14M5 12h14M5 18h9"/>',garage:'<path d="M3 11l9-6 9 6v9H3z"/>',brand:'<path d="M3 12l9-9h7v7l-9 9z"/><circle cx="15" cy="8" r="1.2"/>'};
 const ic=k=>sv(k,IX[k]||'');
 const top=document.createElement('div');top.id='gxTop';top.className='gxbar';
 top.innerHTML='<div class="gxs gxlg">POLY <i>GT</i></div><button class="gxs gxcar" id="gxCar" title="Garage"><div class="gxcard"><canvas width="168" height="100"></canvas><u></u></div><div><small>CURRENT CAR</small><b></b></div></button><div class="gxsp"></div>'
  +'<button class="gxs gxib" id="gxLog">'+ic('log')+'<span>Update log</span><em>'+(P.VERSION||'')+'</em></button><button class="gxs gxib" id="gxSet">'+ic('cog')+'<span>Settings</span></button>'
  +'<div class="gxs"><div><small>CREDITS</small><b id="gtBal"></b></div></div><div class="gxs gxclk"><div><small id="gxDate"></small><b id="gxTime"></b></div></div>';
 const bot=document.createElement('div');bot.id='gxBot';bot.className='gxbar';
 bot.innerHTML='<div class="gxpf" id="gxPf"><div class="av"></div><div class="pt"><b id="gxPfName"></b><small id="gxPfSub"></small></div></div><div class="gxttl"><small id="gxCap"></small><b id="gxName"></b></div><div class="gxsp"></div><div class="gxdock" id="gxDock">'+TABS.map((t,i)=>'<button class="gxm" data-i="'+i+'" data-k="'+t.k+'"><i style="background-image:'+t.img+'"></i><b>'+ic(t.i)+'<span>'+t.l+'</span><em class="gxc"></em></b></button>').join('')+'</div><div class="gxds" id="gxDesc"></div><div class="gxpad"><span data-p="m"><u>&uarr;&darr;</u>Choose</span><span data-p="x"><u>Enter</u>Select</span><span data-p="o"><u>Esc</u>Back</span></div>';
 const dd=document.createElement('div');dd.id='gxDrop';
 dd.innerHTML=SUBS.map((u,i)=>'<button class="gxi'+(u.lock?' lock':'')+'" data-i="'+i+'">'+ic(u.i)+'<span>'+u.n+'</span>'+(u.lock?'<em>SOON</em>':'')+'</button>').join('');
 menu.append(top,bot);{const sh=document.createElement('div');sh.id='gxShade';menu.insertBefore(sh,bot);menu.appendChild(bot.querySelector('.gxpad'))}
 const QI=Math.max(0,TABS.findIndex(t=>t.k==='quick'));let mf=0,md=-1,open=false;{const dk=bot.querySelector('.gxdock'),qb=dk&&dk.querySelectorAll('.gxm')[QI];if(dk&&qb)qb.after(dd)}try{mf=Math.max(0,Math.min(TABS.length-1,+(localStorage.getItem('pt-gxf')||0)))}catch(e){}
 const tabs=()=>[...bot.querySelectorAll('.gxm')],items=()=>[...dd.children];
 const paint=()=>{tabs().forEach((t,i)=>{t.classList.toggle('on',i===mf);const e=t.querySelector('.gxc');if(e)e.textContent=TABS[i].cap()});const t=TABS[mf];$('gxCap').textContent=t.cap();$('gxName').textContent=t.l;$('gxDesc').textContent=DESC[t.k]||'';try{pfPaint()}catch(e){}
  dd.classList.toggle('on',mf===QI);{const pd=menu.querySelector('.gxpad'),b=bot.getBoundingClientRect();if(pd&&b.width){pd.style.left=Math.round(b.left)+'px';pd.style.width=Math.round(b.width)+'px';pd.style.top=Math.round(b.bottom+22)+'px'}}/* 0.02: no Quickplay drop-down: the row opens the Quickplay page */items().forEach((e,i)=>e.classList.toggle('foc',i===md));
  };
 const focus=i=>{setTimeout(()=>{try{paint()}catch(e){}},360);pfOn=false;if(i!==mf){mf=i;md=-1;open=false;P.sfx&&P.sfx('move');try{localStorage.setItem('pt-gxf',i)}catch(e){}}paint()};
 const goMenu=m=>{pickMode(m);ST.ret='menu'};
 const subGo=i=>{const u=SUBS[i];if(u.lock){P.sfx&&P.sfx('back');return}P.sfx&&P.sfx('select');open=false;md=-1;paint();if(u.p)ST.players=u.p;if(u.solo){ST.solo=1;ST.cpus=0}else{if(ST.solo&&!ST.cpus)ST.cpus=3;ST.solo=0}goMenu(u.m)};
 const tabGo=i=>{const k=TABS[i].k;focus(i);if(k==='quick'){open=true;md=md<0?0:md;paint();return}P.sfx&&P.sfx('select');if(k==='career'){if(P.careerEnter)P.careerEnter();return}if(k==='free'){if(P.freeEnter)P.freeEnter();return}if(k==='bike'){if(P.bikeEnter)P.bikeEnter();return}if(k==='set'){$('gxSet').click();return}if(k==='rally'||k==='track')goMenu(k);else openShow(k,{player:0,cap:null,ret:'menu'})};
 menu.querySelector('.gxpad [data-p="x"]').onclick=()=>{if(mf===QI&&open&&md>=0)subGo(md);else tabGo(mf)};menu.querySelector('.gxpad [data-p="o"]').onclick=()=>{if(open){open=false;md=-1;paint()}};
 let shut=0;const hold=()=>clearTimeout(shut);
 tabs().forEach((t,i)=>{t.onmouseenter=()=>{if(i!==mf)focus(i)};t.onclick=()=>tabGo(i)});
 /* the list stays up while the mouse is on the card or the list, and for a moment after it leaves both */
 const leave=e=>{const to=e.relatedTarget;if(to&&(dd.contains(to)||tabs()[QI].contains(to)))return;hold();shut=setTimeout(()=>{if(open){open=false;md=-1;paint()}},900)};tabs()[QI].addEventListener('mouseleave',leave);dd.addEventListener('mouseleave',leave);dd.addEventListener('mouseenter',hold);
 items().forEach((e,i)=>{e.onmouseenter=()=>{md=i;paint()};e.onclick=()=>subGo(i)});
 $('gxSet').onclick=()=>{P.sfx&&P.sfx('select');bt[1].click()};$('gxLog').onclick=()=>{P.sfx&&P.sfx('select');P.openUpdateLog&&P.openUpdateLog()};$('gxCar').onclick=()=>tabGo(TABS.findIndex(t=>t.k==='garage'));
 /* the current car, drawn by the garage's own card renderer on the garage card's tile */
 const car=()=>{try{const s=P.SV().sel[0],c=BYID[s.id];if(!c)return;top.querySelector('.gxcar b').textContent=c.name;const u=top.querySelector('.gxcard u');u.textContent=c.cls;u.className='cls '+c.cls;
  const cv=top.querySelector('.gxcard canvas'),g=cv.getContext('2d'),t=typeof CAR_MODELS!=='undefined'&&CAR_MODELS.length?thumbFor(s.id):null;g.clearRect(0,0,cv.width,cv.height);if(t)g.drawImage(t,40,26,256,152,0,0,cv.width,cv.height);else if((car.n=(car.n||0)+1)<40){clearTimeout(car.t);car.t=setTimeout(car,800)}}catch(e){if((car.n=(car.n||0)+1)<40){clearTimeout(car.t);car.t=setTimeout(car,1500)}}};
 const clk=()=>{const d=new Date();$('gxDate').textContent=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).replace(/,/g,'').toUpperCase();$('gxTime').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 clk();setInterval(clk,15000);
 const m0=P.menuStats;P.menuStats=()=>{m0();const b=$('gtBal');if(b)b.textContent=fmtCr(P.SV().cr);car();paint()};P.menuStats();
 /* 0.02: the profile card: your name (kept in the save file and used as your driver name), credits, wins and current car */
 let pfOn=false;
 const pfName=()=>{const v=(P.SV().name||'').trim();return v};
 const pfPaint=()=>{const sv=P.SV(),nm=pfName(),c=BYID[(sv.sel[0]||{}).id];$('gxPfName').textContent=nm||'Set your name';$('gxPfName').classList.toggle('unset',!nm);
  const w=(sv.stats&&sv.stats.wins)||0;$('gxPfSub').textContent=fmtCr(sv.cr)+' \u00b7 '+w+(w===1?' win':' wins')+(c?' \u00b7 '+c.name:'');$('gxPf').classList.toggle('on',pfOn)};
 const pfEdit=()=>{const b=$('gxPfName');if(b.querySelector('input'))return;const i=document.createElement('input');i.maxLength=12;i.spellcheck=false;i.value=pfName();i.placeholder='Your name';b.textContent='';b.appendChild(i);i.focus();i.select();
  let done=false;const end=ok=>{if(done)return;done=true;if(ok){const v=i.value.replace(/[<>&"]/g,'').trim().slice(0,12);P.SV().name=v;P.save();(ST.names=ST.names||[])[0]=v;P.sfx&&P.sfx('select')}pfPaint()};
  i.addEventListener('keydown',e=>{e.stopPropagation();if(e.code==='Enter'){e.preventDefault();end(true)}else if(e.code==='Escape'){e.preventDefault();end(false)}});i.addEventListener('blur',()=>end(true))};
 $('gxPfName').onclick=()=>{if(P.registerDriver){P.registerDriver(v=>{(ST.names=ST.names||[])[0]=v;pfPaint()},{rename:1});return}pfOn=true;paint();pfEdit()};
 /* 0.02: asked once, the first time the menu comes up: "What is your name?" (kept in the save file; it never asks again) */
 const askName=()=>{const sv=P.SV();if(sv.name)return;if(P.registerDriver){P.registerDriver(v=>{(ST.names=ST.names||[])[0]=v;pfPaint()});return}sv.askedName=1;P.save();document.body.classList.add('gxAsking');
  const o=document.createElement('div');o.id='gxAsk';o.innerHTML='<div class="bx"><h2>What is your name?</h2><input maxlength="12" spellcheck="false" placeholder="Your name"><div class="bt"><button class="btn go"><span>OK</span></button></div></div>';document.body.appendChild(o);
  const i=o.querySelector('input'),ok=()=>{const v=i.value.replace(/[<>&"]/g,'').trim().slice(0,12);if(v){P.SV().name=v;P.save();(ST.names=ST.names||[])[0]=v}P.sfx&&P.sfx('select');o.classList.add('out');document.body.classList.remove('gxAsking');setTimeout(()=>o.remove(),400);pfPaint()};
  i.addEventListener('keydown',e=>{e.stopPropagation();if(e.code==='Enter'){e.preventDefault();ok()}});o.querySelector('button').onclick=ok;requestAnimationFrame(()=>{o.classList.add('on');i.focus()})};
 {const iv=setInterval(()=>{if(scr==='menu'&&P.bootDone&&!document.body.classList.contains('ptTitle')){clearInterval(iv);setTimeout(()=>{if(scr==='menu')askName()},900)}},500)}
 if(pfName())(ST.names=ST.names||[])[0]=pfName();
 P.menuKey=e=>{const c=e.code,n=TABS.length;if(e.target&&e.target.tagName==='INPUT')return true;
  /* 0.02: the menu is a vertical list; Right opens the Quickplay modes beside their row, Left closes them */
  if(!open&&mf===QI&&(c==='ArrowDown'||c==='KeyS')&&!pfOn){open=true;md=0;P.sfx&&P.sfx('move');paint();return true}
  if(open&&mf===QI){
   if(c==='ArrowDown'||c==='KeyS'){if(md>=SUBS.length-1){open=false;md=-1;focus((mf+1)%n);return true}md=md+1;P.sfx&&P.sfx('move');paint();return true}
   if(c==='ArrowUp'||c==='KeyW'){if(md<=0){open=false;md=-1;P.sfx&&P.sfx('move');paint();return true}md=md-1;P.sfx&&P.sfx('move');paint();return true}
   if(c==='ArrowLeft'||c==='KeyA'){open=false;md=-1;P.sfx&&P.sfx('move');paint();return true}
   if(c==='ArrowRight'||c==='KeyD')return true}
  if(pfOn){if(c==='ArrowDown'||c==='KeyS'){pfOn=false;P.sfx&&P.sfx('move');paint();return true}if(c==='Enter'||c==='Space'){pfEdit();return true}return true}
  if((c==='ArrowUp'||c==='KeyW')&&mf===0){pfOn=true;P.sfx&&P.sfx('move');paint();return true}
  if(c==='ArrowDown'||c==='KeyS'){focus((mf+1)%n);return true}
  if(c==='ArrowUp'||c==='KeyW'){focus((mf+n-1)%n);return true}
  if(c==='ArrowRight'||c==='ArrowLeft'||c==='KeyD'||c==='KeyA')return true
  if(c==='Escape'||c==='Backspace'){if(open){open=false;md=-1;paint();return true}return false}
  if(c==='Enter'||c==='Space'){if(mf===QI&&open&&md>=0)subGo(md);else tabGo(mf);return true}
  return false};
 paint();addEventListener('resize',paint)})();

/* ================= TRACK PREVIEW (map + elevation) ================= */
const TS=[];function tr(i){return TS[i]||(TS[i]=sampleTrack(D[i]))}
P.trClear=i=>{TS[i]=undefined};
function mix3(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
/* corners for the track previews: severity per sample (0 straight .. 4 hairpin) and a numbered list in lap order */
P.SEV_COL=['#f1f3f5','#f2df6b','#f2a43a','#e8572f','#c22a4a'];
P.trackCorners=i=>{const T=tr(i);if(T._cn)return T._cn;const N=T.N,w=Math.max(1,Math.round(10/T.sp)),kap=new Float32Array(N),sev=new Uint8Array(N);
 for(let k=0;k<N;k++)kap[k]=wr(T.psi[(k+w)%N]-T.psi[(k-w+N)%N])/(2*w*T.sp);
 const sm_=new Float32Array(N),w2=Math.max(1,Math.round(8/T.sp));for(let k=0;k<N;k++){let a=0;for(let q=-w2;q<=w2;q++)a+=kap[(k+q+N)%N];sm_[k]=a/(2*w2+1)}
 const lv=r=>r>170?0:r>90?1:r>50?2:r>25?3:4;for(let k=0;k<N;k++)sev[k]=lv(1/Math.max(1e-6,Math.abs(sm_[k])));
 /* a corner is a run of curvature (gaps under ~25 m merged) that turns at least 30 degrees */
 const on=k=>Math.abs(sm_[k])>1/170,list=[];let k0=0;while(k0<N&&on(k0))k0++;
 for(let q=0;q<N;){const k=(k0+q)%N;if(!on(k)){q++;continue}let e=q,gap=0,dir=Math.sign(sm_[k]);
  while(e+1<N){const kk=(k0+e+1)%N;if(on(kk)&&Math.sign(sm_[kk])===dir){e++;gap=0}else if(gap*T.sp<25&&!(on(kk)&&Math.sign(sm_[kk])!==dir)){e++;gap++}else break}
  e-=gap;let turn=0,pk=0,pi=k;for(let j=q;j<=e;j++){const kk=(k0+j)%N;turn+=sm_[kk]*T.sp;if(Math.abs(sm_[kk])>pk){pk=Math.abs(sm_[kk]);pi=kk}}
  if(Math.abs(turn)>.52)list.push({k:pi,dir,sev:Math.max(1,sev[pi]),turn});q=e+1}
 /* corners closer together than the map can show become one number (a chicane or an S on a long track) */
 {let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let k=0;k<N;k++){x0=Math.min(x0,T.x[k]);x1=Math.max(x1,T.x[k]);z0=Math.min(z0,T.z[k]);z1=Math.max(z1,T.z[k])}
  const sep=.035*Math.max(x1-x0,z1-z0);for(let j=list.length-1;j>0;j--){const a=list[j-1],b=list[j];if(Math.hypot(T.x[a.k]-T.x[b.k],T.z[a.k]-T.z[b.k])<sep){const keep=Math.abs(a.turn)>=Math.abs(b.turn)?a:b;keep.sev=Math.max(a.sev,b.sev);keep.turn=Math.sign(keep.turn)*(Math.abs(a.turn)+Math.abs(b.turn));list.splice(j-1,2,keep)}}}
 /* long tracks: keep only the biggest corners so the numbers stay readable */
 let lim=.52;while(list.length>24){lim+=.08;for(let j=list.length-1;j>=0;j--)if(Math.abs(list[j].turn)<lim)list.splice(j,1)}
 list.sort((a,b)=>a.k-b.k);list.forEach((c,n)=>c.n=n+1);return T._cn={sev,list}};
/* Nov 9 (Hakan: the circuit selector should show the tracks in every mode): the layout's shape, white on clear, over each card's picture */
function pkShape(cv,i,open){if(!cv)return;try{const T=tr(i),g=cv.getContext('2d'),W=cv.width,H=cv.height,pad=10;g.clearRect(0,0,W,H);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let k=0;k<T.N;k++){x0=Math.min(x0,T.x[k]);x1=Math.max(x1,T.x[k]);z0=Math.min(z0,T.z[k]);z1=Math.max(z1,T.z[k])}
 const s=Math.min((W-pad*2)/(x1-x0||1),(H-pad*2)/(z1-z0||1)),ox=W/2-(x0+x1)/2*s,oz=H/2-(z0+z1)/2*s,st=Math.max(1,Math.round(T.N/400)),path=()=>{g.beginPath();const n=open?T.N-1:T.N;for(let k=0;k<=n;k+=st){const q=Math.min(k,T.N-1)%T.N;k?g.lineTo(T.x[q]*s+ox,T.z[q]*s+oz):g.moveTo(T.x[q]*s+ox,T.z[q]*s+oz)}if(!open)g.closePath()};
 g.lineJoin='round';g.lineCap='round';g.strokeStyle='#000a';g.lineWidth=7;path();g.stroke();g.strokeStyle='#fff';g.lineWidth=3;path();g.stroke();
 const x=T.x[0]*s+ox,y=T.z[0]*s+oz;g.fillStyle='#8fb4d8';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(x,y,5,0,7);g.fill();g.stroke()}catch(e){}}
function drawTrack(cv,i,full){const T=tr(i),g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);g.fillStyle='#07090c';g.fillRect(0,0,W,H);
 const mapH=full?H*.7:H,pad=full?22:3;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<T.N;k++){x0=Math.min(x0,T.x[k]);x1=Math.max(x1,T.x[k]);z0=Math.min(z0,T.z[k]);z1=Math.max(z1,T.z[k]);y0=Math.min(y0,T.y[k]);y1=Math.max(y1,T.y[k])}
 const s=Math.min((W-pad*2)/(x1-x0),(mapH-pad*2)/(z1-z0)),ox=W/2-(x0+x1)/2*s,oz=mapH/2-(z0+z1)/2*s;
 if(full){g.strokeStyle='#ffffff0a';g.lineWidth=1;for(let x=0;x<W;x+=24){g.beginPath();g.moveTo(x+.5,0);g.lineTo(x+.5,mapH);g.stroke()}for(let y=0;y<mapH;y+=24){g.beginPath();g.moveTo(0,y+.5);g.lineTo(W,y+.5);g.stroke()}}
 g.lineCap='butt';g.lineJoin='round';
 g.strokeStyle='#000';g.lineWidth=full?9:4;g.beginPath();for(let k=0;k<=T.N;k+=2){const q=k%T.N;k?g.lineTo(T.x[q]*s+ox,T.z[q]*s+oz):g.moveTo(T.x[q]*s+ox,T.z[q]*s+oz)}g.stroke();
 const yr=Math.max(1,y1-y0),cn=P.trackCorners(i);g.lineWidth=full?4.5:2.2;
 /* white track, corners tinted by how tight they are */
 g.strokeStyle=P.SEV_COL[0];g.beginPath();for(let k=0;k<=T.N;k+=2){const q=k%T.N;k?g.lineTo(T.x[q]*s+ox,T.z[q]*s+oz):g.moveTo(T.x[q]*s+ox,T.z[q]*s+oz)}g.stroke();
 g.lineCap='round';for(let k=0;k<T.N;k++){const sv=cn.sev[k];if(!sv&&!T.gap[k])continue;const b=(k+1)%T.N;g.strokeStyle=T.gap[k]?'#5d6670':P.SEV_COL[sv];g.beginPath();g.moveTo(T.x[k]*s+ox,T.z[k]*s+oz);g.lineTo(T.x[b]*s+ox,T.z[b]*s+oz);g.stroke()}g.lineCap='butt';
 {/* start line: a short tick across the track, small enough not to hide the corner next to it */const c=Math.cos(T.psi[0]),sn=Math.sin(T.psi[0]),L=full?7:3.2,x=T.x[0]*s+ox,y=T.z[0]*s+oz;g.strokeStyle='#07090c';g.lineWidth=full?4:2.4;g.beginPath();g.moveTo(x-c*L,y+sn*L);g.lineTo(x+c*L,y+sn*L*-1);g.stroke();g.strokeStyle='#f1f3f5';g.lineWidth=full?2:1.2;g.beginPath();g.moveTo(x-c*L,y+sn*L);g.lineTo(x+c*L,y-sn*L);g.stroke()}
 if(full){g.font='bold 10px monospace';g.textAlign='center';g.textBaseline='middle';const R=cn.list.length>40?6:7.5;
  const used=[],w=Math.max(2,Math.round(30/T.sp));for(const q of cn.list){const k=q.k,ax=T.x[k]*s+ox,ay=T.z[k]*s+oz,a=(k-w+T.N)%T.N,b=(k+w)%T.N;
   /* the chord between points either side of the apex lies inside the corner, so the outside is away from it */
   let nx=ax-((T.x[a]+T.x[b])/2*s+ox),ny=ay-((T.z[a]+T.z[b])/2*s+oz),nl=Math.hypot(nx,ny);if(nl<1e-3){nx=Math.cos(T.psi[k]);ny=-Math.sin(T.psi[k]);nl=1}nx/=nl;ny/=nl;
   let x,y;const tries=[R+5,R*2.6+5,-(R+5),R*4+5];for(const o of tries){x=ax+nx*o;y=ay+ny*o;if(!used.some(u=>Math.hypot(u[0]-x,u[1]-y)<R*2.05))break}used.push([x,y]);
   g.fillStyle='#07090ce0';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle=P.SEV_COL[q.sev];g.lineWidth=1;g.stroke();g.fillStyle='#f1f3f5';g.font='bold '+(R>7?10:8)+'px monospace';g.fillText(String(q.n),x,y+.5)}
  g.textBaseline='alphabetic'}
 if(full){for(const j of T.jumps||[]){g.fillStyle='#e6e9ee';g.beginPath();g.arc(T.x[j]*s+ox,T.z[j]*s+oz,4,0,7);g.fill()}
  const ph=H*.24,py=H-ph-8;g.fillStyle='#0b0e12';g.fillRect(10,py,W-20,ph);g.strokeStyle='#2a3340';g.strokeRect(10.5,py+.5,W-21,ph-1);
  g.fillStyle='#f1f3f522';g.beginPath();g.moveTo(10,py+ph);for(let k=0;k<=T.N;k+=3){const q=Math.min(k,T.N-1),x=10+(W-20)*k/T.N,y=py+ph-3-(T.y[q]-y0)/yr*(ph-10);g.lineTo(x,y)}g.lineTo(W-10,py+ph);g.fill();
  g.strokeStyle='#f1f3f5';g.lineWidth=1.6;g.beginPath();for(let k=0;k<T.N;k+=3){const x=10+(W-20)*k/T.N,y=py+ph-3-(T.y[k]-y0)/yr*(ph-10);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.fillStyle='#7b8594';g.font='9px monospace';g.textAlign='left';g.fillText('ELEV '+Math.round(y0)+'-'+Math.round(y1)+' M',16,py+12);g.textAlign='right';g.fillText(Math.round(T.L)+' M',W-16,py+12);
  {/* corner colour key */g.textAlign='left';const items=[[1,'FAST'],[2,'MEDIUM'],[3,'SLOW'],[4,'HAIRPIN']];let tw=0;for(const[,nm]of items)tw+=g.measureText(nm).width+28;let lx=W/2-tw/2;for(const[sv,nm]of items){g.fillStyle=P.SEV_COL[sv];g.fillRect(lx,py-10,10,3);g.fillStyle='#7b8594';g.fillText(nm,lx+14,py-5);lx+=g.measureText(nm).width+28}}}}

/* ================= TIME OF DAY preview (small pixel render) ================= */
const BIOME={grass:[90,150,82],sand:[214,178,122],snow:[226,234,244],city:[38,38,58],forest:[62,112,64],desert:[200,143,94],moor:[106,127,78],harbor:[168,170,168]};
const rgb=h=>[(h>>16)&255,(h>>8)&255,h&255];
const LIGHT={dawn:{t:[255,205,185],k:.9},day:{t:[255,255,255],k:1},sunset:{t:[255,150,100],k:.82},night:{t:[70,100,190],k:.34}};
function drawTod(cv,trk,tod){const g=cv.getContext('2d'),W=cv.width,H=cv.height,d=D[trk],tp=P.TOD[tod];
 const city=(d.look!=null?d.look:d.id)===3;let sk;
 if(tod==='day')sk=city?[0x6aa4e8,0xcfe6ff]:d.sky;else sk=tp.sky;if(city&&tod==='night')sk=d.sky;
 const hz=Math.round(H*.56),lt=LIGHT[tod],L=(c,k)=>c.map((v,i)=>Math.min(255,v*(lt.t[i]/255)*lt.k*(k||1)));
 const gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#'+sk[0].toString(16).padStart(6,'0'));gr.addColorStop(1,'#'+sk[1].toString(16).padStart(6,'0'));g.fillStyle=gr;g.fillRect(0,0,W,hz);
 const night=tod==='night';
 if(night){g.fillStyle='#fff';for(let i=0;i<46;i++){const x=(i*73%W),y=(i*37%Math.max(1,hz-6));g.fillRect(x,y,1,1)}}
 const sx={dawn:.78,day:.6,sunset:.2,night:.72}[tod]*W,sy={dawn:hz-9,day:10,sunset:hz-10,night:11}[tod];
 const rad=night?5:(tod==='day'?6:9);const sg=g.createRadialGradient(sx,sy,0,sx,sy,rad*3);sg.addColorStop(0,night?'#dfe8ffcc':'#fff2c0cc');sg.addColorStop(1,'#ffffff00');g.fillStyle=sg;g.fillRect(sx-rad*3,sy-rad*3,rad*6,rad*6);
 g.fillStyle=night?'#e8efff':(tod==='day'?'#fff7d8':'#ffd9a0');g.beginPath();g.arc(sx,sy,rad*.62,0,7);g.fill();
 /* mountains */
 const fog=tod==='day'?(city?[188,210,230]:rgb(d.fog)):rgb(tp.fog);
 for(let l=0;l<2;l++){const col=mix3(fog,L(BIOME[d.biome||d.off]||[100,100,100],.55),l?.55:.25);g.fillStyle=`rgb(${col[0]|0},${col[1]|0},${col[2]|0})`;g.beginPath();g.moveTo(0,hz);for(let x=0;x<=W;x+=2){const h=(Math.sin(x*.05+l*2.3)*.5+Math.sin(x*.13+l)*.3+.9)*(l?9:14);g.lineTo(x,hz-h)}g.lineTo(W,hz);g.fill()}
 /* ground */
 const gc=L(BIOME[d.biome||d.off]||[100,120,90]);g.fillStyle=`rgb(${gc[0]|0},${gc[1]|0},${gc[2]|0})`;g.fillRect(0,hz,W,H-hz);
 const gg=g.createLinearGradient(0,hz,0,H);gg.addColorStop(0,`rgba(${fog[0]|0},${fog[1]|0},${fog[2]|0},.55)`);gg.addColorStop(1,'#00000000');g.fillStyle=gg;g.fillRect(0,hz,W,H-hz);
 /* road */
 const rc=L(rgb(typeof d.road==='number'?d.road:0x3a3d44),1.1);const rcx=W*.5;
 g.fillStyle=`rgb(${rc[0]|0},${rc[1]|0},${rc[2]|0})`;g.beginPath();g.moveTo(rcx-2,hz);g.lineTo(rcx+2,hz);g.lineTo(W*.78,H);g.lineTo(W*.22,H);g.fill();
 g.fillStyle='#ffffffaa';for(let k=0;k<5;k++){const t=k/5,y0=hz+(H-hz)*(t*t),y1=hz+(H-hz)*((t+.09)*(t+.09));g.fillRect(rcx-1,y0,2,Math.max(1,y1-y0))}
 if(night){const cg=g.createLinearGradient(0,H,0,hz);cg.addColorStop(0,'#fff0c8aa');cg.addColorStop(1,'#fff0c800');g.fillStyle=cg;g.beginPath();g.moveTo(rcx-1,hz+4);g.lineTo(rcx+1,hz+4);g.lineTo(W*.7,H);g.lineTo(W*.3,H);g.fill();
  g.fillStyle='#ffe9a8';for(let k=0;k<5;k++){const t=(k+.5)/5,y=hz+(H-hz)*t*t,x=rcx+(W*.28)*t*1.15;g.fillRect(rcx-(x-rcx)-1,y-3*t-1,2,2);g.fillRect(x-1,y-3*t-1,2,2)}}
 if(tod==='sunset'||tod==='dawn'){g.fillStyle=tod==='sunset'?'#ff7a3a22':'#ffb88a22';g.fillRect(0,0,W,H)}
 if(night){g.fillStyle='#10206a33';g.fillRect(0,0,W,H)}}

/* ================= SETUP ================= */
const MODE_NAME={ta:'TIME <em>ATTACK</em>',mp:'LOCAL <em>MULTIPLAYER</em>',cutup:'CUT<em>-UP</em>',elim:'<em>ELIMINATION</em>',rally:'<em>RALLY</em>',track:'<em>TRACK</em>'};
const selCar=p=>{if(ST.mode==='rally'&&P.rallySel)return P.rallySel(p);if(ST.mode==='track'&&P.trackSel)return P.trackSel(p);const sv=P.SV();let s=sv.sel[p]||sv.sel[0];if(!P.owns(s.id,s.alt)){const o=P.ownedList()[0]||BYID.merc;s={id:o.id,alt:P.owns(o.id,0)?0:1};P.setSel(p,s.id,s.alt)}return s};
const dmgOf=m=>{const v=(ST.dmgBy||{})[m];return v!==undefined?v:'0'};
/* Nov 10 (Hakan: "maybe there should only be 1 selectable time of day, so we can perfect one"): a rally stage has one look, its own tuned daytime; the selector is not shown there (PTO.todLock===false brings it back) */
const todLock=()=>{const d=D[ST.track];return !!(d&&d.cartoon&&d.cartoon.stage)&&!(window.PTO&&window.PTO.todLock===false)};P.todLock=todLock;
const effTod=()=>todLock()?'day':ST.todUser||D[ST.track].tod0||'day';
const seg=(items,cur)=>items.map(([v,l])=>`<button class="btn sm ${v===cur?'sel':''}" data-v="${v}"><span>${l}</span></button>`).join('');
/* Track mode has two formats: time trial (drivers take turns, the original) and race (everyone at once, split screen, CPU drivers) */
const trkRace=()=>ST.trkType!=='tt';/* Race is the default */
const fmtRow=()=>`<div class="row8"><b>Format</b><span class="seg eqw" id="cFmt">${seg([['race','Race'],['tt','Time trial']],trkRace()?'race':'tt')}</span></div>`;
/* Track race: the same plain rows as Quick Play (no boxed panel), plus Format and Start */
function trackRaceCfg(){if(ST.players+(ST.cpus||0)>8)ST.cpus=8-ST.players;
 return fmtRow()+`<div class="row8"><b>Laps</b><span class="seg" id="cRL">${seg([[1,'1'],[2,'2'],[3,'3'],[5,'5']],ST.rlaps)}</span></div>`
 +`<div class="row8"><b>Drivers</b><span class="seg" id="cPl">${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],ST.players)}</span></div>`
 +`<div class="row8"><b>CPU</b><span class="seg" id="cCpu">${seg([[0,'0'],[1,'1'],[2,'2'],[3,'3'],[5,'5'],[7,'7']].filter(a=>a[0]+ST.players<=8),ST.cpus||0)}</span></div>`
 +`<div class="row8"><b>Level</b><span class="seg" id="cDif">${seg([[0,'Easy'],[1,'Normal'],[2,'Hard']],ST.diff)}</span></div>`
 +`<div class="row8"><b>CPU class</b><span class="seg" id="cCc">${seg([['auto','Auto'],['C','C'],['B','B'],['A','A'],['S','S']],ST.cc||'auto')}</span></div>`
 +`<div class="row8"><b>CPU cars</b><span class="seg" id="cCpuCar">${seg([['any','Any'],['track','Track cars']],ST.cpuCar||'any')}</span></div>`
 +`<div class="row8"><b>Start</b><span class="seg" id="cStart">${seg([['standing','Standing'],['rolling','Rolling']],ST.start||'standing')}</span></div>`}
function renderSetup(){const m=ST.mode;$('s8setup').classList.toggle('pkMode',m==='track'||(m==='rally'&&hasStages()&&!!ST.fromRally));$('suTitle').innerHTML=m==='mp'?(ST.players>1?'VERSUS':ST.solo?'SOLO RACE':'QUICK RACE'):MODE_NAME[m];
 $('trkList').innerHTML=D.map((d,i)=>!okTrack(m,i)?'':`<div class="trk ${i===ST.track?'sel':''}" data-i="${i}"><canvas width="56" height="42"></canvas><div><b>${d.name}</b><small>${P.TRACK_INFO[i].s} &middot; ${Math.round(stLen(i))} m${d.cartoon?' &middot; 3D model':''}</small></div>${barnIcon(d)}</div>`).join('')
  +(m==='track'&&P.loadTrackFile?`<div class="trk trkAdd" id="trkAdd"><div style="width:56px;text-align:center;font-size:26px;line-height:42px">+</div><div><b>Add track file</b><small id="trkAddMsg">${Object.keys(P.trackPacks||{}).length?'Loaded: '+Object.values(P.trackPacks).map(p=>p.name).join(', '):'Load a .ptrack file from your computer'}</small></div><input type="file" accept=".ptrack,.json,.gz" style="display:none"></div>`:'');
 $$('#trkList .trk',root).forEach(e=>{if(e.id==='trkAdd')return;const i=+e.dataset.i;drawTrack(e.querySelector('canvas'),i,false);e.onclick=()=>{ST.track=i;renderSetup()}});
 {const a=$('trkAdd');if(a){const inp=a.querySelector('input'),msg=a.querySelector('#trkAddMsg');a.onclick=e=>{if(e.target!==inp)inp.click()};
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;msg.textContent='Loading '+f.name+'...';
   try{const r=await P.loadTrackFile(f);ST.track=r.i;renderSetup()}catch(e){console.error(e);msg.textContent='Could not load: '+(e&&e.message||e)}}}}
 if(!okTrack(m,ST.track))ST.track=firstTrack(m);
 const T=tr(ST.track);
 if(m==='rally'&&P.rallyMap&&P.rallyMap(ST.track,$('trkPrev'))){}else if(m==='rally'&&P.stageRender){const want=ST.track,cv=$('trkPrev'),g=cv.getContext('2d'),paint=img=>{g.fillStyle='#0c1218';g.fillRect(0,0,cv.width,cv.height);if(img){const h=cv.width*img.height/img.width;g.drawImage(img,0,(cv.height-h)/2,cv.width,h)}else{g.fillStyle='#8a949c';g.font='12px monospace';g.textAlign='center';g.fillText('RENDERING STAGE MAP...',cv.width/2,cv.height/2)}},c0=P.stageCached&&P.stageCached(want);
  if(c0)paint(c0);else{paint(null);P.stageRender(want).then(img=>{if(img&&ST.track===want&&ST.mode==='rally'&&cv.isConnected)paint(img)})}}
 else drawTrack($('trkPrev'),ST.track,true);
 let y0=1e9,y1=-1e9;for(let k=0;k<T.N;k++){y0=Math.min(y0,T.y[k]);y1=Math.max(y1,T.y[k])}
 const sinf=P.stageInfo&&P.stageInfo(ST.track);if(sinf){y0=0;y1=sinf.climb}
 $('trkInfo').innerHTML=`<span class="chip">${sinf?sinf.surface:P.TRACK_INFO[ST.track].s}</span><span class="chip">${Math.round(stLen(ST.track))} m</span><span class="chip">Climb ${Math.round(y1-y0)} m</span>`+(T.jumps&&T.jumps.length&&m!=='cutup'?'<span class="chip">Jump</span>':'')+(T.fords&&T.fords.length?`<span class="chip hot">${T.fords.length} water ford${T.fords.length>1?'s':''}</span>`:'')+(P.STAGES.includes(ST.track)?'<span class="chip hot">New stage</span>':'')+(isTrk(ST.track)?'<span class="chip hot">New circuit</span>':'')+((P.BARNS&&P.BARNS[D[ST.track].name]&&!D[ST.track].gravel)?'<span class="chip bn">Barn find</span>':'');
 const car=BYID[selCar(0).id];let ex='';
 if(m==='ta'){const tk=ST.rev?'r'+ST.track:ST.track,rec=P.SV().ta[tk]||{};ex=`<h4 style="margin:8px 0 4px">Medal times &middot; ${car.name}</h4><div class="medals">`+P.MEDALS.map((md,i)=>`<div class="${rec.medal!=null&&rec.medal<=i?'got':''}"><b style="color:${md.col}">${md.n}</b>${fmtT(P.medalTime(tk,car,i))}</div>`).join('')+`</div><div style="font-size:10px;letter-spacing:.16em;color:var(--dim)">BEST LAP <b style="color:var(--ac)">${fmtT(rec.best)}</b></div>`}
 $('trkExtra').innerHTML=ex;if(m==='rally'&&P.poiStrip){const eh=document.createElement('h4');eh.style.margin='10px 0 4px';eh.textContent='Points of interest';const ph=document.createElement('div');ph.className='rl-poi';$('trkExtra').append(eh,ph);P.poiStrip(ST.track,ph)}
 let cfg='';
 if(m==='elim')cfg+=`<div class="row8"><b>Knockout every</b><span class="seg" id="cIv">${seg([[20,'20s'],[30,'30s'],[45,'45s']],ST.iv||30)}</span></div>${(D[ST.track]&&D[ST.track].cartoon)?'':`<div class="row8"><b>Direction</b><span class="seg" id="cRev">${seg([['0','Forward'],['1','Reverse']],ST.rev?'1':'0')}</span></div>`}`;
 if(m==='ta'||m==='mp')cfg+=`<div class="row8"><b>Laps</b><span class="seg" id="cLaps">${seg([[2,'2'],[3,'3'],[4,'4'],[5,'5'],[8,'8'],[10,'10']],ST.laps)}</span></div>${(D[ST.track]&&D[ST.track].cartoon)?'':`<div class="row8"><b>Direction</b><span class="seg" id="cRev">${seg([['0','Forward'],['1','Reverse']],ST.rev?'1':'0')}</span></div>`}`;
 if(m==='rally'){const isPk=!!(D[ST.track].cartoon&&D[ST.track].cartoon.stage);if(isPk)ST.rlaps=1;const dist=stLen(ST.track)*(ST.rlaps||1),wxn=(P.WX[ST.wx||'clear']||{n:'CLEAR'}).n;cfg+=`<div class="rcfg"><h4>Stage configuration</h4>${isPk?'':`<div class="row8"><b>Stage laps</b><span class="seg" id="cRL">${seg([[1,'1'],[2,'2'],[3,'3']],ST.rlaps)}</span></div>`}<div class="row8"><b>Drivers</b><span class="seg" id="cPl">${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],ST.players)}</span></div><div class="row8"><b>Weather</b><span class="seg" id="cWx">${seg(P.WX_ORDER.map(k=>[k,P.WX[k].n[0]+P.WX[k].n.slice(1).toLowerCase()]),ST.wx||'clear')}</span></div><div class="rsum"><div><small>Distance</small><b>${(dist/1000).toFixed(1)} km</b></div><div><small>Drivers</small><b>${ST.players}</b></div><div><small>Conditions</small><b>${wxn} &middot; ${(P.TOD[effTod()]||{n:''}).n}</b></div></div><small class="rnote">Drivers are released 15 s apart, one after the other. Earlier runs are driven again on the stage as ghost cars (no collisions), so you can catch them. Fastest time wins.</small></div>`}
 if(m==='track'&&trkRace())cfg+=trackRaceCfg();
 if(m==='track'&&!trkRace()){const Tn=tr(ST.track),dist=Tn.L*(ST.rlaps||1),wxn=(P.WX[ST.wx||'clear']||{n:'CLEAR'}).n;cfg+=`<div class="rcfg"><h4>Circuit configuration</h4>${fmtRow()}<div class="row8"><b>Race laps</b><span class="seg" id="cRL">${seg([[1,'1'],[2,'2'],[3,'3'],[5,'5']],ST.rlaps)}</span></div><div class="row8"><b>Drivers</b><span class="seg" id="cPl">${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],ST.players)}</span></div><div class="row8"><b>Weather</b><span class="seg" id="cWx">${seg(P.WX_ORDER.map(k=>[k,P.WX[k].n[0]+P.WX[k].n.slice(1).toLowerCase()]),ST.wx||'clear')}</span></div><div class="rsum"><div><small>Distance</small><b>${(dist/1000).toFixed(1)} km</b></div><div><small>Drivers</small><b>${ST.players}</b></div><div><small>Conditions</small><b>${wxn} &middot; ${(P.TOD[effTod()]||{n:''}).n}</b></div></div><small class="rnote">Drivers take turns, one car on the circuit at a time. Fastest total wins. Medal times follow your car.</small></div>`}
 if(m==='mp'||m==='cutup'||m==='elim')cfg+=`<div class="row8"><b>Drivers</b><span class="seg" id="cPl">${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],ST.players)}</span></div>`;
 if(m==='elim')cfg+=`<div class="row8"><b>CPU</b><span class="seg" id="cCpu">${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[7,'7']].filter(a=>a[0]+ST.players<=8),Math.max(1,ST.cpus))}</span></div><div class="row8"><b>Level</b><span class="seg" id="cDif">${seg([[0,'Easy'],[1,'Normal'],[2,'Hard']],ST.diff)}</span></div><div class="row8"><b>CPU class</b><span class="seg" id="cCc">${seg([['auto','Auto'],['C','C'],['B','B'],['A','A'],['S','S']],ST.cc||'auto')}</span></div>`;
 if(m==='mp')cfg+=`<div class="row8"><b>CPU</b><span class="seg" id="cCpu">${seg([[0,'0'],[2,'2'],[3,'3'],[4,'4']].filter(a=>a[0]+ST.players<=8),ST.cpus)}</span></div><div class="row8"><b>Level</b><span class="seg" id="cDif">${seg([[0,'Easy'],[1,'Normal'],[2,'Hard']],ST.diff)}</span></div><div class="row8"><b>CPU class</b><span class="seg" id="cCc">${seg([['auto','Auto'],['C','C'],['B','B'],['A','A'],['S','S']],ST.cc||'auto')}</span></div>`;
 if(m==='cutup')cfg+=`<div class="row8"><b>Traffic</b><span class="seg" id="cTr">${seg([['light','Light'],['heavy','Heavy']],ST.traffic)}</span></div><div class="row8"><b>Clock</b><span class="seg" id="cTime">${seg([[90,'90s'],[120,'120s'],[180,'180s']],ST.time)}</span></div>`;

 if(ST.players>=2&&m!=='rally'&&(m!=='track'||trkRace())&&m!=='ta'){const kc=(l,c)=>`<i class="kc${c?' '+c:''}">${l}</i>`,np=P.p2Keys==='numpad';cfg+=`<div class="p2kb"><h4>Player 2 keys <small>click a layout</small></h4><div class="kbs"><button class="kbo${np?'':' on'}" data-k="arrows"><div class="kg">${kc('PgUp','sh')}${kc('&uarr;','gas')}${kc('PgDn','sh')}${kc('&larr;','st')}${kc('&darr;','br')}${kc('&rarr;','st')}</div><b>Arrow keys</b><small>PgUp / PgDn shift</small></button><button class="kbo${np?' on':''}" data-k="numpad"><div class="kg">${kc('7','sh')}${kc('8','gas')}${kc('9','sh')}${kc('4','st')}${kc('5','br')}${kc('6','st')}</div><b>Numpad 8 4 5 6</b><small>7 down &middot; 9 up</small></button></div></div>`}
 if(m==='mp'||m==='elim'||(m==='track'&&trkRace()))cfg+=`<div class="row8"><b>Weather</b><span class="seg" id="cWx">${seg(P.WX_ORDER.map(k=>[k,P.WX[k].n[0]+P.WX[k].n.slice(1).toLowerCase()]),ST.wx||'clear')}</span></div>`;
 /* rally and track: the gearbox is chosen up front (it sets every driver; each car can still be changed on the car step) */
 if(isRL(m))cfg+=`<div class="row8"><b>Gearbox</b><span class="seg" id="cGb">${seg([['0','Manual'],['1','Automatic']],P.isAuto({human:true,k:0})?'1':'0')}</span></div>`;
 cfg+=`<div class="row8"><b>Damage</b><span class="seg" id="cDmg">${seg([['0','Off'],['1','On']],dmgOf(m))}</span></div>`;
 $('suCfg').innerHTML=cfg;
 const td=effTod();$('suTod').style.display=todLock()?'none':'';$('suTod').innerHTML=`<div class="tod"><h4 style="margin:0 0 7px;font:700 10px var(--mn);letter-spacing:.3em;color:var(--dim)">TIME OF DAY</h4><canvas id="todPrev" width="168" height="70"></canvas><span class="seg" id="cTod">${seg(P.TOD_ORDER.map(k=>[k,P.TOD[k].n]),td)}</span></div>`;
 drawTod($('todPrev'),ST.track,td);
 /* setup options in four short groups (Race, Field, Conditions, Car rules) with equal-width buttons, time of day folded into Conditions */
 {const cf=$('suCfg'),G=[['Race',['cFmt','cLaps','cRL','cIv','cRev','cStart','cTr','cTime']],['Field',['cPl','cCpu','cDif','cCc','cCpuCar']],['Conditions',['cWx']],['Car rules',['cGb','cDmg']]];
  const note=cf.querySelector('.rnote'),kb=cf.querySelector('.p2kb'),out=document.createElement('div');out.className='suGroups';
  for(const[n,ids]of G){const sec=document.createElement('section');sec.className='sug';sec.innerHTML='<h5>'+n+'</h5>';
   for(const id of ids){const e=cf.querySelector('#'+id);if(e&&e.closest('.row8'))sec.appendChild(e.closest('.row8'))}
   if(n==='Field'){if(note)sec.appendChild(note);if(kb)sec.appendChild(kb)}
   if(n==='Conditions'){const tod=$('suTod'),cs=tod.querySelector('#cTod'),cv=tod.querySelector('#todPrev');if(cs){const r=document.createElement('div');r.className='row8';r.innerHTML='<b>Time</b>';r.appendChild(cs);sec.appendChild(r)}if(cv){cv.classList.add('todMini');sec.appendChild(cv)}tod.innerHTML=''}
   if(sec.children.length>1)out.appendChild(sec)}
  cf.innerHTML='';cf.appendChild(out)}
 const bind=(id,k,num)=>{const e=$(id);if(e)$$('button',e).forEach(b=>b.onclick=()=>{ST[k]=num?+b.dataset.v:b.dataset.v;if(k==='players'&&(ST.mode==='mp'||ST.mode==='elim'||ST.mode==='track')&&ST.players+(ST.cpus||0)>8)ST.cpus=8-ST.players;renderSetup()})};
 $$('.p2kb .kbo',root).forEach(b=>b.onclick=()=>{P.setP2Keys(b.dataset.k);P.sfx('select');renderSetup()});bind('cLaps','laps',1);bind('cRL','rlaps',1);bind('cIv','iv',1);bind('cWx','wx',0);bind('cEnd','endurS',0);{const e=$('cRev');if(e)$$('button',e).forEach(b=>b.onclick=()=>{ST.rev=b.dataset.v==='1';renderSetup()})}bind('cPl','players',1);bind('cCpu','cpus',1);bind('cDif','diff',1);bind('cCc','cc',0);bind('cTime','time',1);bind('cFmt','trkType',0);bind('cStart','start',0);bind('cCpuCar','cpuCar',0);bind('cTr','traffic',0);bind('cTod','todUser',0);{const e=$('cGb');if(e)$$('button',e).forEach(b=>b.onclick=()=>{for(let p=0;p<4;p++)P.setTX(p,b.dataset.v==='1');P.sfx('select');renderSetup()})}{const e=$('cDmg');if(e)$$('button',e).forEach(b=>b.onclick=()=>{(ST.dmgBy=ST.dmgBy||{})[m]=b.dataset.v;P.sfx('select');renderSetup()})}
 const np=m==='ta'?1:ST.players;let dv='<h4 style="margin:6px 0 8px;font:700 10px var(--mn);letter-spacing:.3em;color:var(--dim)">VEHICLES</h4>';
 for(let p=0;p<np;p++){const s=selCar(p),c=BYID[s.id];dv+=`<div class="drv" style="border-left-color:${['#f1f3f5','#f2c76b','#7fd68a','#ef6a5a'][p]}"><div><b>${np>1?'P'+(p+1)+' &middot; ':''}${c.name}${s.alt?' ALT':''}</b><input class="nm" data-p="${p}" maxlength="12" spellcheck="false" placeholder="Name (P${p+1})" value="${((ST.names||[])[p]||'').replace(/[<>&"]/g,'')}"><small>Class <span class="cls ${c.cls}">${c.cls}</span> &middot; ${c.type}${m==='rally'?' &middot; RALLY SPEC':''}</small><div class="txrow"><small>${c.real||6}-speed</small><span class="seg txs" data-p="${p}">${seg([['0','Manual'],['1','Auto']],P.isAuto({human:true,k:p})?'1':'0')}</span></div><div class="fxrow">${fxChip(m==='rally'?{...c,off:Math.max(c.off,.9)}:c,!!D[ST.track].gravel)}</div></div><span class="lvth" data-id="${s.id}" data-alt="${s.alt?1:0}"></span><button class="btn sm" data-p="${p}"><span>Garage</span></button></div>`}
 $('suDrv').innerHTML=dv;$$('#suDrv .lvth',root).forEach(e=>{const t=P.livThumb&&P.livThumb(e.dataset.id,+e.dataset.alt,84);if(t)e.appendChild(t)});$$('#suDrv input.nm',root).forEach(i=>i.oninput=()=>{(ST.names=ST.names||[])[+i.dataset.p]=i.value;/* Nov 10 (Hakan): a name typed in race setup is for that race only; the profile name (menu, career) changes only where it is asked for */});$$('#suDrv .txs',root).forEach(e=>$$('button',e).forEach(b=>b.onclick=()=>{P.setTX(+e.dataset.p,b.dataset.v==='1');P.sfx('select');renderSetup()}));$$('#suDrv .drv > button',root).forEach(b=>b.onclick=()=>openShow('garage',{player:+b.dataset.p,cap:null,ret:'s8setup',rally:ST.mode==='rally',track:ST.mode==='track'}));
{const sec=$('s8setup'),r2=(isRL(m)||isNF(m))&&ST.rstep===2;sec.classList.toggle('rs1',(isRL(m)||isNF(m))&&!r2);sec.classList.toggle('rs2',r2);
  let st=$('suSteps');if(!st){st=document.createElement('div');st.id='suSteps';st.className='steps';$('suTitle').after(st)}
  st.style.display=(isRL(m)||isNF(m))?'':'none';st.dataset.nf=isNF(m)?'1':'0';st.innerHTML=isNF(m)?`<i class="${r2?'on':''}">1 &middot; Cars</i><i class="${r2?'':'on'}">2 &middot; Setup</i>`:`<i class="${r2?'':'on'}">1 &middot; ${m==='track'?'Circuit':'Stage'}</i><i class="${r2?'on':''}">2 &middot; Car</i>`;
  if(m==='rally')$('suTitle').innerHTML='<em>RALLY</em> '+(r2?'CAR SELECTION':'STAGE SETUP');if(m==='track')$('suTitle').innerHTML='<em>TRACK</em> '+(r2?'CAR SELECTION':'CIRCUIT SETUP');
  $('suGo').querySelector('span').textContent=isNF(m)?(r2?'Next >':'Race >'):isRL(m)&&!r2?'Next: Car >':'Start';
  if(r2&&!isNF(m)){const wxn=(P.WX[ST.wx||'clear']||{n:'CLEAR'}).n;$('suDrv').insertAdjacentHTML('afterbegin',`<div class="rrecap"><b>${D[ST.track].name}</b><small>${(Math.round(stLen(ST.track))*(ST.rlaps||1)/1000).toFixed(1)} km &middot; ${m==='track'?ST.laps:(ST.rlaps||1)} lap${(ST.rlaps||1)>1?'s':''} &middot; ${wxn} &middot; ${(P.TOD[effTod()]||{n:''}).n}</small></div>`)}}
 $('suHint').textContent=m==='track'&&trkRace()?'P1 WASD &middot; P2 '+P.p2Name()+' &middot; P3 IJKL &middot; P4 TFGH':m==='track'?'One car on the circuit at a time &middot; pass the controller between runs &middot; fastest total wins':m==='rally'?'Staggered release, 15 s apart &middot; earlier runs drive again as ghost cars &middot; fastest time wins':m==='ta'?'W / S + A / D &middot; Q / E shift (or double-tap W / S)':'P1 WASD &middot; P2 '+P.p2Name()+' &middot; P3 IJKL &middot; P4 TFGH';$('suHint').innerHTML=$('suHint').textContent}
/* ===== 0.02: race setup, GT5 dark chrome: the track shot large on the left with its reflection under it, and one row per setting on the
   right. Up / Down pick a row, Left / Right change it, Enter starts. The setup above still builds every option (hidden): each row's arrows
   press its buttons, so every setting keeps working exactly as before. Rarely used settings fold away under More options ===== */
const GXS={f:0,more:false,last:null};
const GX_MORE=['cRev','cCc','cCpuCar','cGb','cEnd'];
const GX_DRIVE=[['driftAssist','Drift assist',[[0,'Off'],[.35,'Low'],[.7,'Normal'],[1,'Full']]],['steering','Steering',[[.6,'Gentle'],[.85,'Slow'],[1,'Normal'],[1.2,'Quick']]],['cameraDistance','Chase camera',[[.9,'Close'],[1,'Normal'],[1.2,'Far']]],['shake','Camera shake',[[true,'On'],[false,'Off']]]];
const GX_ORDER=['cFmt','cLaps','cRL','cIv','cTime',/* round 25: no 'Drivers' count here, players are added on the car step */'cCpu','cDif','cTr','cWx','cTod','cDmg'];
const GX_NAME={cTod:'Time of day',cCpu:'Opponents',cDif:'CPU level',cPl:'Drivers',cRL:'Laps',cIv:'Knockout every',cFmt:'Format',cGb:'Gearbox',cRev:'Direction',cCc:'CPU class',cCpuCar:'CPU cars',cStart:'Start',cWx:'Weather',cDmg:'Damage',cTime:'Clock',cTr:'Traffic',cLaps:'Laps'};
function gxShot(i){const cv=$('gxShot'),rf=$('gxRefl');if(!cv)return;const g=cv.getContext('2d'),c=P.trackShotCached&&P.trackShotCached(i);
 if(c){g.drawImage(c,0,0,cv.width,cv.height);cv.classList.remove('map')}else{drawTrack(cv,i,false);cv.classList.add('map');if(P.trackShot&&window.PTO&&window.PTO.prepLive===false/* Nov 13: only when the live drone view is off; making the still picture built a second copy of the circuit and emptied the live one */)P.trackShot(i).then(v=>{if(v&&ST.track===i&&cv.isConnected)gxShot(i)})}
 if(rf){const r=rf.getContext('2d');r.clearRect(0,0,rf.width,rf.height);r.drawImage(cv,0,0,rf.width,rf.height)}}
const gxCap=t=>/^[A-Z]{3,}( [A-Z]+)*$/.test(t)?t.charAt(0)+t.slice(1).toLowerCase():t;
function gxSetup(){const sec=$('s8setup');if(!sec)return;if(ST.custom){ST.custom.render();return}const m=ST.mode;sec.classList.add('gxOn');sec.classList.remove('rs2');let box=$('gxSu');
 if(!box){box=document.createElement('div');box.id='gxSu';sec.insertBefore(box,sec.querySelector('.foot8'))}box.style.display='';
 if(GXS.last!==m){GXS.f=0;GXS.more=false;GXS.last=m;GXS.step=1}
 /* Nov 2 (round 4): every mode's setup is two parts: 1 the race, 2 the car (the car gets the whole picture) */
 if(isRL(m)||isNF(m))GXS.step=ST.rstep===2?2:1;if(isNF(m))gxSteps(GXS.step===2?1:2,'Cars','Setup');else gxSteps(GXS.step,m==='rally'?'Stage':m==='track'?'Circuit':'Race','Car');
 if(GXS.step===2){gxCarStep(box);return}
 const rows=[],src=$('suCfg');
 /* track: cycled here, except in Track Mode where the circuit was picked on the cards */
 const tl=D.map((d,i)=>okTrack(m,i)?i:-1).filter(i=>i>=0);
 rows.push({l:m==='rally'?'Stage':m==='track'?'Circuit':'Track',v:D[ST.track].name,opts:tl.length,tl,go:d=>{const k=tl.indexOf(ST.track);ST.track=tl[((k<0?0:k)+d+tl.length)%tl.length];renderSetup()}});
 const segRow=(id,label)=>{const s=src.querySelector('#'+id);if(!s)return null;const bs=[...s.querySelectorAll('button')];if(!bs.length)return null;const k=Math.max(0,bs.findIndex(b=>b.classList.contains('sel')));
  return{l:label,v:gxCap(bs[k].textContent.trim()),opts:bs.length,go:d=>{const n=((k+d)%bs.length+bs.length)%bs.length;if(n!==k){P.sfx&&P.sfx('move');bs[n].click()}}}};
 /* Nov 16 (Hakan): a Circuit button right on the map setup: back to the circuit chooser, and the pick returns here */
 if(isNF(m)&&m!=='track'&&tl.length>1)rows.splice(1,0,{l:'Circuit',v:D[ST.track].name,opts:1,grp:0,act:()=>{P.sfx&&P.sfx('select');ST.circBack=true;ST.ret='s8setup';wipe();setTimeout(()=>{renderPick();show('s8pick')},170)}});
 for(const id of GX_ORDER){const r=segRow(id,GX_NAME[id]);if(r)rows.push(r)}
 /* cars: one row per driver, Enter or a click opens the garage for that driver */
 const dv=[...$('suDrv').querySelectorAll('.drv')];/* the cars are part two */
/* Nov 13: the car (back to the car step) and the rolling start sit in the main row of the drone view */
 if(isNF(m)){const r=segRow('cStart','Start');if(r&&m!=='ta'){r.l='Start';rows.push(r)}const np_=m==='ta'?1:ST.players;rows.push({l:np_>1?'Cars':'Car',v:np_>1?np_+' players':(BYID[selCar(0).id]||{name:''}).name.replace(/^[A-Za-z-]+ /,''),opts:1,act:()=>{P.sfx&&P.sfx('select');ST.rstep=2;wipe();setTimeout(()=>renderSetup(),170)}})}
 rows.push({l:'More options',more:true,act:()=>{GXS.more=!GXS.more;P.sfx&&P.sfx('select');gxSetup();if(GXS.more){const f=$('gxSu').querySelector('.gxr.gxx');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'})}}});
 if(GXS.more){for(const id of GX_MORE){const r=segRow(id,GX_NAME[id]);if(r){r.sub=1;rows.push(r)}}
  dv.forEach((e,p)=>{const s=src.querySelector('#cGb')?null:e.querySelector('.txs');if(s){const bs=[...s.querySelectorAll('button')],k=Math.max(0,bs.findIndex(b=>b.classList.contains('sel')));rows.push({sub:1,l:(dv.length>1?'P'+(p+1)+' ':'')+'Gearbox',v:bs[k].textContent.trim(),opts:bs.length,go:d=>{const n=((k+d)%bs.length+bs.length)%bs.length;if(n!==k)bs[n].click()}})}
   const inp=e.querySelector('input.nm');if(inp)rows.push({sub:1,l:(dv.length>1?'P'+(p+1)+' ':'')+'Name',input:inp})});
  /* driving settings from the options menu, set right here for this race (and kept, like the options menu) */
  const O=window.PTO;if(O){for(const [k,l,vs] of GX_DRIVE){let i=vs.findIndex(v=>v[0]===O[k]);if(i<0){i=0;let bd=1e9;vs.forEach((v,j)=>{const d=Math.abs(+v[0]-+O[k]);if(d<bd){bd=d;i=j}})}
   rows.push({sub:1,l,v:vs[i][1],opts:vs.length,go:d=>{const n=((i+d)%vs.length+vs.length)%vs.length;if(n!==i){O[k]=vs[n][0];try{localStorage.setItem('pt7-options',JSON.stringify(O))}catch(e){}P.sfx&&P.sfx('move');gxSetup()}}})}}
  const kb=[];/* round 25: P2's keys are picked in P2's frame on the car step */if(kb.length){const k=Math.max(0,kb.findIndex(b=>b.classList.contains('on')));rows.push({sub:1,l:'P2 keys',v:kb[k].querySelector('b').textContent,opts:kb.length,go:d=>{const n=((k+d)%kb.length+kb.length)%kb.length;if(n!==k)kb[n].click()}})}}
 GXS.rows=rows;GXS.f=Math.max(0,Math.min(rows.length-1,GXS.f));if(GXS.f===0&&rows.length>1&&rows[0].opts&&rows[0].l!=='Drivers')GXS.f=1;/* the first row is hidden (the circuit is picked before) */
 const T=tr(ST.track),info=[...$('trkInfo').querySelectorAll('.chip')].map(c=>c.textContent.trim()).filter(Boolean).map(t=>t===t.toUpperCase()&&!/\d/.test(t)?t[0]+t.slice(1).toLowerCase():t.replace(/\b\d{4,}(?= m\b)/,n=>(+n).toLocaleString('en-US')));
 const ta=$('trkExtra').querySelector('.medals');
 gxRender(box,{kind:m==='rally'?'Stage':m==='track'?'Circuit':'Track',name:D[ST.track].name,facts:info,extra:ta?ta.outerHTML:'',shot:()=>{if(m==='rally'&&P.rallyMap&&D[ST.track].cartoon&&D[ST.track].cartoon.stage){const cv=$('gxShot'),oc=document.createElement('canvas');oc.width=960;oc.height=540;cv.classList.add('map','rl');P.rallyMap(ST.track,oc);cv.getContext('2d').drawImage(oc,0,0,cv.width,cv.height);const rf=$('gxRefl');if(rf){const r=rf.getContext('2d');r.clearRect(0,0,rf.width,rf.height);r.drawImage(cv,0,0,rf.width,rf.height)}}else gxShot(ST.track)},map:cv=>{if(m==='rally'&&P.rallyProfile&&D[ST.track].cartoon&&D[ST.track].cartoon.stage)P.rallyProfile(ST.track,cv);else drawTrack(cv,ST.track,false)},rows,go:isNF(m)?'Race':'Next: car'});
 /* Nov 10 (Hakan): no track pill; the track changes from arrows by the big name, Q/E, or the arrows here */
 GXS.noTrk=!!rows[0]&&!!rows[0].opts&&rows[0].l!=='Drivers';box.classList.toggle('noTrk',GXS.noTrk);
 /* Nov 12: a course ribbon along the top of the map setup: every course of the mode as a numbered tab, the chosen one lit and centred */
 {let rb=box.querySelector('#gxCrs');if(rb)rb.remove();const r0=rows[0];if(false&&GXS.noTrk&&r0&&r0.tl&&r0.tl.length>1&&GXS.step===1){/* Nov 13: the circuit row is gone (the circuit chooser comes first now) */rb=document.createElement('div');rb.id='gxCrs';const cur=ST.track;
  rb.innerHTML='<div class="cr">'+r0.tl.map((i,n)=>'<button data-i="'+i+'" class="'+(i===cur?'on':'')+'"><i>'+String(n+1).padStart(2,'0')+'</i><b>'+D[i].name+'</b></button>').join('')+'</div>';
  box.appendChild(rb);rb.querySelectorAll('button').forEach(b=>{b.onclick=e=>{e.stopPropagation();const i=+b.dataset.i;if(i===ST.track)return;ST.track=i;P.sfx&&P.sfx('move');renderSetup()}});
  const on=rb.querySelector('button.on'),cr=rb.firstChild;if(on)cr.scrollLeft=on.offsetLeft-cr.clientWidth/2+on.clientWidth/2}}
 if(false&&GXS.noTrk){const tn=box.querySelector('.gxTn b');if(tn&&!box.querySelector('.gxTnA')){for(const d of[-1,1]){const a=document.createElement('button');a.className='gxTnA';a.dataset.d=d;a.setAttribute('aria-label',d<0?'Previous':'Next');a.textContent=d<0?'\u2039':'\u203A';a.onclick=e=>{e.stopPropagation();P.sfx&&P.sfx('move');rows[0].go(d)};if(d<0)tn.before(a);else tn.after(a)}}
  if(m==='track'&&P.loadTrackFile&&!box.querySelector('.gxAddTf')){const fc=box.querySelector('.gxFacts');if(fc){const b=document.createElement('button');b.className='gxAddTf';b.textContent='+ Add track file';const inp=document.createElement('input');inp.type='file';inp.accept='.ptrack,.json,.gz';inp.style.display='none';inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;b.textContent='Loading...';try{const r=await P.loadTrackFile(f);ST.track=r.i;renderSetup()}catch(e){b.textContent='Could not load that file'}};b.onclick=e=>{e.stopPropagation();inp.click()};fc.after(b);fc.after(inp)}}
  if(GXS.f===0){GXS.f=Math.min(1,rows.length-1);box.querySelectorAll('.gxr').forEach(x=>x.classList.toggle('on',+x.dataset.i===GXS.f))}
  $('suHint').innerHTML='<u>&uarr;&darr;</u>Choose<u>&larr;&rarr;</u>Change<u>Q</u><u>E</u>'+(m==='rally'?'Stage':m==='track'?'Circuit':'Track')+'<u>Enter</u>'+(isNF(m)?'Race':'Next: car')}}
/* Nov 2: the setup screen in a new arrangement (same blue, rounded look): a wide picture banner with the name and facts, the layout
   inset top right, and the options split into three cards underneath (race / conditions / car). Also used by the bike setup (ST.custom). */
const GX_GRP=r=>r.grp!=null?r.grp:(r.car||r.more||r.sub||r.l==='Drivers')?2:/^(Weather|Time of day|Damage|Clock|Traffic)$/.test(r.l)?1:0;
function gxRender(box,o){const rows=o.rows;GXS.rows=rows;GXS.f=Math.max(0,Math.min(rows.length-1,GXS.f));box.className='g2';
 const T3=o.groups||['Race','Conditions','Car & driver'],nC=T3.length,cols=Array.from({length:nC},()=>[]);rows.forEach((r,i)=>cols[Math.min(nC-1,GX_GRP(r))].push(i));
 const row=i=>{const r=rows[i];if(r.add)return`<div class="gxr gxAddT${i===GXS.f?' on':''}" data-i="${i}"><b>+</b><span>Add player ${r.pn||''}</span><small>${r.hint||''}</small></div>`;return`<div class="gxr${i===GXS.f?' on':''}${r.sub?' gxx':''}${r.more?' more':''}${r.wide?' wide':''}${r.car?' gxCarRow':''}" data-i="${i}"${r.pl!=null?' data-pl="'+r.pl+'"':''}>${r.dot&&!o.grid?'<b class="gxdot" style="background:'+r.dot+'"></b>':''}<span class="l">${r.l}</span>`+(r.input?'<span class="v gxin"></span>':r.more?`<span class="v">${GXS.more?'Hide':'Show'} &rsaquo;</span>`:r.car?`<span class="v"><i class="x">&lsaquo;</i><em>${r.v}</em><i>&rsaquo;</i></span>`:r.act&&!r.go?`<span class="v"><em>${r.v||''}</em><i>&rsaquo;</i></span>`:`<span class="v">${r.opts>1?'<i data-d="-1">&lsaquo;</i>':'<i class="x">&lsaquo;</i>'}${r.sw?'<s style="background:'+r.sw+'"></s>':''}<em>${r.v}</em>${r.opts>1?'<i data-d="1">&rsaquo;</i>':'<i class="x">&rsaquo;</i>'}</span>`)+'</div>'};
 box.innerHTML=`<div class="gxHero${o.heroCls?' '+o.heroCls:''}"><canvas id="gxShot" width="1920" height="1080"></canvas><div class="gxTn"><small>${o.kind}</small><b>${o.name}</b><div class="gxFacts">${(o.facts||[]).map(t=>`<span>${t}</span>`).join('')}</div>${o.tnBtn||''}</div>${o.map?'<div class="gxMapBox"><canvas class="gxMap" width="240" height="150"></canvas></div>':''}${o.side||''}</div>
 <div class="gxCards${o.grid?' g4':''}">${cols.map((c,k)=>o.grid&&!c.length?'':o.grid?`<div class="gxCard pf${o.newP===k?' fin':''}${c.length&&rows[c[0]].add?' empty':''}${c.length?'':' idle'}" style="--pc:${o.cols?o.cols[k]:'#8fb4d8'}">${c.length&&!rows[c[0]].add?`<h5><b class="gxdot"></b>${T3[k]}${o.rm&&o.rm(k)?`<button class="gxRm" data-p="${k}" title="Remove player" aria-label="Remove player"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>`:''}</h5>`:''}<div class="gxOpts">${c.map(row).join('')}</div></div>`:c.length?`<div class="gxCard"><h5>${T3[k]}</h5><div class="gxOpts">${c.map(row).join('')}</div></div>`:'').join('')}</div>`;
 if(o.map)o.map(box.querySelector('.gxMap'));if(o.shot)o.shot(box.querySelector('#gxShot'));
 if(o.rm)box.querySelectorAll('.gxRm').forEach(b=>b.onclick=ev=>{ev.stopPropagation();o.rm(+b.dataset.p,true)});if(o.onAdd)box.querySelectorAll('.gxAdd').forEach(b=>b.onclick=ev=>{ev.stopPropagation();o.onAdd()});
 box.querySelectorAll('.gxr').forEach(el=>{const i=+el.dataset.i,r=rows[i];
  if(r.input){const sl=el.querySelector('.gxin');sl.appendChild(r.input)}
  el.onmouseenter=()=>{GXS.f=i;box.querySelectorAll('.gxr').forEach(x=>x.classList.toggle('on',x===el))};
  el.onclick=ev=>{const a=ev.target.closest('i[data-d]');if(a&&r.go){r.go(+a.dataset.d);return}if(r.garage){r.garage();return}if(r.act){r.act();return}if(r.go&&!r.input&&!a)r.go(1)}});
 const on=box.querySelector('.gxr.on');if(on)on.scrollIntoView({block:'nearest'});
 $('suHint').innerHTML='<u>&uarr;&darr;</u>Choose<u>&larr;&rarr;</u>Change<u>Enter</u>'+(o.go||'Start')}
/* step chips under the title: 1 · race, 2 · car (also used by the bike setup) */
function gxSteps(k,a,b){let st=$('suSteps');if(!st){st=document.createElement('div');st.id='suSteps';st.className='steps';$('suTitle').after(st)}st.style.display='';st.dataset.nf=isNF(ST.mode)?'1':'0';st.innerHTML=`<i class="${k===1?'on':''}">1 &middot; ${a}</i><i class="${k===2?'on':''}">2 &middot; ${b}</i>`;
 const g=$('suGo');if(g)g.innerHTML='<span>'+(k===1?'Next: '+b.toLowerCase()+' &rsaquo;':(isNF(ST.mode)?'Race':'Start'))+'</span>'}
P.gxSteps=gxSteps;
/* a single studio picture of any model (cars here, bikes in bikes.js), rendered once with the main renderer and cached */
const OSHOT={};let shotR=null;
/* its own antialiased renderer at twice the picture size, filtered down: sharp edges whatever resolution the game itself is running at */
const getShotR=()=>{if(shotR)return shotR;shotR=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});shotR.outputEncoding=R.outputEncoding;shotR.toneMapping=R.toneMapping;shotR.physicallyCorrectLights=R.physicallyCorrectLights;shotR.setPixelRatio(1);return shotR};
/* the box of what is actually drawn: visible meshes only, and a skinned rider by its posed bones (its geometry box is the bind pose, far from where the rider sits) */
const shotBox=obj=>{const bx=new THREE.Box3(),t=new THREE.Box3(),v=new THREE.Vector3();obj.traverseVisible(o=>{if(o.isSkinnedMesh&&o.skeleton){for(const b of o.skeleton.bones){b.getWorldPosition(v);bx.expandByPoint(v)}}else if(o.isMesh&&o.geometry){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();t.copy(g.boundingBox).applyMatrix4(o.matrixWorld);bx.union(t)}});if(bx.isEmpty())bx.setFromObject(obj);return bx};
P.objShot=(cv,key,make,o)=>{if(!cv)return;o=o||{};const dpr=Math.min(2,devicePixelRatio||1),cw=Math.max(320,Math.round((cv.clientWidth||960)*dpr)),ch=Math.max(180,Math.round((cv.clientHeight||300)*dpr));
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}const k=key+'|'+cw+'x'+ch,g=cv.getContext('2d');if(OSHOT[k]){g.clearRect(0,0,cw,ch);g.drawImage(OSHOT[k],0,0);return}
 let obj=null,bgT=null,flr=null;try{const sc=new THREE.Scene();
  if(!o.clear){const bg=document.createElement('canvas');bg.width=1024;bg.height=512;const x=bg.getContext('2d'),gr=x.createRadialGradient(660,300,20,660,300,660);gr.addColorStop(0,'#355c86');gr.addColorStop(.5,'#16222f');gr.addColorStop(1,'#07090c');x.fillStyle=gr;x.fillRect(0,0,1024,512);
   x.fillStyle='#ffffff0d';for(let i=0;i<10;i++)x.fillRect(0,392+i*i*1.2,1024,2);bgT=new THREE.CanvasTexture(bg);bgT.encoding=THREE.sRGBEncoding;sc.background=bgT}
  sc.add(new THREE.HemisphereLight(0xdfe9f2,0x30363e,1.05));const sun=new THREE.DirectionalLight(0xffffff,1.1);sun.position.set(-3,6,4);sc.add(sun);const rim=new THREE.DirectionalLight(0x8fb4d8,.9);rim.position.set(4,3,-5);sc.add(rim);
  obj=make();if(!obj)return;sc.add(obj);obj.rotation.y=o.yaw!=null?o.yaw:-1.0;obj.updateMatrixWorld(true);const bx=shotBox(obj);/* round 25: o.ref gives a fixed box to frame instead of the model's own, so the camera stays put and a big model looks big */if(o.ref){const rb=o.ref(bx,obj.rotation.y);if(rb)bx.copy(rb)}const c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());
  const asp=cw/ch,fov=24,cam=new THREE.PerspectiveCamera(fov,asp,.1,600);cam.layers.enableAll();const t=Math.tan(fov/2*Math.PI/180);
  /* fit: whatever is on show (one car or a row of four) is framed inside the free part of the picture, right of the title text, by
     projecting its box corners and then shifting the view so it sits centred in that region, whatever the model's size or origin */
  const dir=new THREE.Vector3(.96,o.up||.1,.28).normalize(),SS=Math.min(2,4096/cw),rw=Math.round(cw*SS),rh=Math.round(ch*SS);
  const reg=o.reg||[-.12,.94,-.82,.78],cor=[];for(let i=0;i<8;i++)cor.push(new THREE.Vector3(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z));
  let dist=(Math.max(sz.y,Math.hypot(sz.x,sz.z)/asp)*.9)/t;const bnd=()=>{cam.position.copy(c).addScaledVector(dir,dist);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();let x0=9,x1=-9,y0=9,y1=-9;for(const q of cor){const v=q.clone().project(cam);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}return[x0,x1,y0,y1]};
  for(let it=0;it<4;it++){const b=bnd(),f=Math.max((b[1]-b[0])/(reg[1]-reg[0]),(b[3]-b[2])/(reg[3]-reg[2]));dist*=Math.max(.5,Math.min(2,.35+.65*f))}
  const b=bnd();/* round 32: the fixed box frames size, but the cars inside it can sit off its middle on screen; measure the real meshes once
     per line-up (o.cx caches it, so the glow copy of one car lines up with the full row) and shift so the cars themselves are centred */
  let dX=0;if(o.cx){if(o.cx.v==null){let m0=9,m1=-9;const v=new THREE.Vector3();obj.updateMatrixWorld(true);obj.traverseVisible(q=>{if(!q.isMesh||!q.geometry||q.isSprite)return;q.geometry.boundingBox||q.geometry.computeBoundingBox();const gb=q.geometry.boundingBox;if(!gb||gb.isEmpty())return;for(let i=0;i<8;i++){v.set(i&1?gb.max.x:gb.min.x,i&2?gb.max.y:gb.min.y,i&4?gb.max.z:gb.min.z).applyMatrix4(q.matrixWorld).project(cam);m0=Math.min(m0,v.x);m1=Math.max(m1,v.x)}});o.cx.v=m1>m0?(m0+m1)/2-(b[0]+b[1])/2:0}dX=o.cx.v}
  const offX=((b[0]+b[1])/2+dX-(reg[0]+reg[1])/2)/2*rw,offY=-((b[2]+b[3])/2-(reg[2]+reg[3])/2)/2*rh;
  cam.setViewOffset(rw,rh,offX,offY,rw,rh);cam.updateProjectionMatrix();
  if(o.floor){const y0=bx.min.y;obj.traverse(q=>{if(q.isMesh)q.castShadow=true});sun.castShadow=true;sun.position.set(c.x-2,y0+14,c.z+3);sun.target.position.set(c.x,y0,c.z);sc.add(sun.target);
   const sz2=Math.max(sz.x,sz.z)*1.6+8,sh=sun.shadow.camera;sh.left=-sz2/2;sh.right=sz2/2;sh.top=sz2/2;sh.bottom=-sz2/2;sh.near=1;sh.far=40;sh.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.bias=-.0005;
   flr=new THREE.Mesh(new THREE.PlaneGeometry(sz2*2,sz2*2),new THREE.ShadowMaterial({opacity:.55}));flr.rotation.x=-Math.PI/2;flr.position.set(c.x,y0+.01,c.z);flr.receiveShadow=true;sc.add(flr)}
  const r=getShotR();r.shadowMap.enabled=!!o.floor;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setClearColor(0x000000,o.clear?0:1);r.toneMappingExposure=1.05;r.setSize(rw,rh,false);r.render(sc,cam);
  const out=document.createElement('canvas');out.width=cw;out.height=ch;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(r.domElement,0,0,rw,rh,0,0,cw,ch);
  OSHOT[k]=out;g.clearRect(0,0,cw,ch);g.drawImage(out,0,0)}catch(e){console.warn('obj shot',e)}finally{if(flr){flr.geometry.dispose();flr.material.dispose()}if(o.dispose&&obj)o.dispose(obj);if(bgT)bgT.dispose()}};
/* part two: the car. The picture is the car itself, big; Left / Right on the Car row flips through your cars, Enter opens the full garage */
const carList=p=>{const m=ST.mode,sv=P.SV(),own=P.ownedList?P.ownedList():[];let L=own.slice();
 if(m==='rally'&&P.RALLY_CARS)L=P.RALLY_CARS.map(id=>BYID[id]).filter(Boolean).concat(own.filter(c=>!P.RALLY_CARS.includes(c.id)));
 if(m==='track'&&P.TRACK_CARS)L=P.TRACK_CARS.map(id=>BYID[id]).filter(Boolean).concat(own.filter(c=>!P.TRACK_CARS.includes(c.id)));return L};
const setCar=(p,id,alt)=>{const m=ST.mode,sv=P.SV();if(m==='rally'){sv.rsel=sv.rsel||[];sv.rsel[p]={id,alt}}else if(m==='track'){sv.tsel=sv.tsel||[];sv.tsel[p]={id,alt}}else P.setSel(p,id,alt);try{P.save()}catch(e){}};
/* every player's car on show: one alone, then a staggered row as players are added (the camera pulls back to fit) */
/* only: draw just that player's car, framed exactly as in the full picture (same reference box and ground height), for the highlight */
const CARY0={},CARCX={};
const carShot=(cv,list,reg,only)=>{if(!P.C10)return;const lk=list.map(s=>s.id+'.'+s.alt).join('|'),key='cars|'+lk+(reg?'|'+reg.join(','):'')+(only!=null?'|only'+only:'')+'|row4';
 /* round 28: the cars stand in one straight line across the picture (square to the camera), so every car sits at the same height and size;
    the old staggered row put the back cars higher on screen and the row drifted up as players were added */
 const YAW=-2.2,YAW2=-1.51,yw=i=>list.length>1&&i%2?YAW2:YAW,SP=3.35,/* round 30: wide enough apart that no two cars overlap in the picture */PX=-.28,PZ=.96,slot=i=>{const col=i-(list.length-1)/2;return[col*SP*PX,col*SP*PZ]};
 P.objShot(cv,key,()=>{const g=new THREE.Group();list.forEach((s,i)=>{if(only!=null&&i!==only)return;const c=BYID[s.id];const src=c&&P.C10.model(c.k10,s.alt);if(!src)return;const m=src.clone(true);
  const q=slot(i);m.position.set(q[0],0,q[1]);m.rotation.y=yw(i);/* round 31: alternating poses */g.add(m)});return g},{yaw:0,up:.12,reg,clear:true,floor:only==null,cx:CARCX[lk+'|'+reg]||(CARCX[lk+'|'+reg]={}),ref:bx=>{const n=list.length,b=new THREE.Box3(),v=new THREE.Vector3(),ax=new THREE.Vector3(0,1,0);
  for(let i=0;i<n;i++){const q=slot(i);for(const sx of[-.975,.975])for(const sz of[-2.35,2.35])for(const sy of[0,1.45]){v.set(sx,sy,sz).applyAxisAngle(ax,yw(i));v.x+=q[0];v.z+=q[1];b.expandByPoint(v)}}
  const y0=only!=null&&CARY0[lk]!=null?CARY0[lk]:bx.min.y;if(only==null)CARY0[lk]=y0;b.min.y=y0;b.max.y=y0+1.45;return b}})};
/* round 25 (Hakan): no player count up front. The car step is a 2 x 2 grid of player frames: P1 is always there, "Add player" (next to
   the car, or the next empty frame) brings the next player in and their settings open in that frame; the x on a frame takes them out */
const PCOLS=['#f1f3f5','#f2c76b','#7fd68a','#ef6a5a'],MAXP=4;
const multiOK=m=>m!=='ta';
const KEYN=p=>p===0?'W A S D':p===1?(P.p2Keys==='numpad'?'Numpad 8 4 5 6':'Arrow keys'):p===2?'I J K L':'T F G H';
function addPlayer(){const m=ST.mode;if(!multiOK(m)||ST.players>=MAXP)return;wipe();ST.players++;if((m==='mp'||m==='elim'||m==='track')&&ST.players+(ST.cpus||0)>8)ST.cpus=8-ST.players;
 GXS.cf=ST.players-1;GXS.fp=ST.players-1;GXS.newP=ST.players-1;P.sfx&&P.sfx('select');renderSetup();GXS.newP=null}
function removePlayer(p){if(p<1||p>=ST.players)return;wipe();const n=ST.players;ST.names=ST.names||[];
 for(let q=p;q<n-1;q++){const s=selCar(q+1);setCar(q,s.id,s.alt);ST.names[q]=ST.names[q+1]||'';P.setTX(q,P.isAuto({human:true,k:q+1}))}ST.names[n-1]='';
 ST.players=n-1;GXS.cf=Math.min(GXS.cf||0,ST.players-1);GXS.fp=GXS.cf;P.sfx&&P.sfx('back');renderSetup()}
P.addPlayer=addPlayer;P.removePlayer=removePlayer;
/* round 27: the cars sit level with the car name, whatever the picture's height (the region keeps one size, so the camera stays anchored) */
const carReg=(box,np)=>{try{const h=box.querySelector('.gxHero'),t=h.querySelector('.gxTn b'),hr=h.getBoundingClientRect(),tr_=t.getBoundingClientRect();if(!hr.height)return[.04,.88,-.6,.6];
 /* round 30: the cars are centred in the space between the end of the car name and the picture's right edge */
 let tx=tr_.right;try{const rg=document.createRange();rg.selectNodeContents(t);tx=rg.getBoundingClientRect().right}catch(e){}const x0=Math.max(-.6,Math.min(.5,Math.round((2*((tx-hr.left)/hr.width)-1)*50)/50)),x1=1.0;
 let yc=1-2*((tr_.top+tr_.height/2-hr.top)/hr.height);yc=Math.round(yc*50)/50;/* round 29: one car fills much more of the picture */if(np===1){const hh=1.02;yc=Math.max(-1.02+hh,Math.min(.96-hh,yc+.1));return[x0,x1,yc-hh,yc+hh]}const hh=np>2?.92:.95;/* round 32: the region may run past the picture edge so the cars always follow the name's height (the cars themselves are much shorter than the region) */yc=Math.max(-.62,Math.min(.62,yc));return[x0,x1,yc-hh,yc+hh]}catch(e){return[.04,.88,-.6,.6]}};
/* the player being edited: their car glows in their colour, then fades after a few seconds; any change or typing for them lights it again */
function gxHiPulse(){const h=document.getElementById('gxHi');if(!h)return;h.classList.remove('on');void h.offsetWidth;h.classList.add('on')}
P.gxHiPulse=gxHiPulse;
function gxCarStep(box){const m=ST.mode,multi=multiOK(m);if(!multi)ST.players=1;const np=multi?Math.max(1,Math.min(MAXP,ST.players)):1,rows=[];GXS.cf=Math.min(GXS.cf||0,np-1);
 const dv=[...$('suDrv').querySelectorAll('.drv')];
 for(let p=0;p<np;p++){const s=selCar(p),c=BYID[s.id],L=carList(p),grp=multi?p:0;
  rows.push({grp,wide:1,l:'Car',v:c.name,car:true,opts:L.length,go:d=>{let j=L.findIndex(x=>x.id===s.id);const n=L[((j<0?0:j)+d+L.length)%L.length];const alt=s.alt&&P.owns(n.id,1)?1:P.owns(n.id,0)?0:1;setCar(p,n.id,alt);GXS.cf=p;P.sfx&&P.sfx('move');renderSetup()},
   garage:()=>{openShow('garage',{player:p,cap:null,ret:'s8setup',rally:m==='rally',track:m==='track'})},pl:p});
  if(P.owns(s.id,0)&&P.owns(s.id,1))rows.push({grp,l:'Paint',v:s.alt?'Alternative':'Stock',opts:2,go:d=>{setCar(p,s.id,s.alt?0:1);GXS.cf=p;P.sfx&&P.sfx('move');renderSetup()},pl:p});
  const inp=dv[p]&&dv[p].querySelector('input.nm');if(inp)rows.push({grp:multi?grp:1,l:'Name',input:inp,pl:p});
  const tx=dv[p]&&dv[p].querySelector('.txs');if(tx){const bs=[...tx.querySelectorAll('button')],k=Math.max(0,bs.findIndex(b=>b.classList.contains('sel')));rows.push({grp:multi?grp:1,l:'Gearbox',v:bs[k].textContent.trim(),opts:bs.length,go:d=>{const n=((k+d)%bs.length+bs.length)%bs.length;if(n!==k)bs[n].click()},pl:p})}
  if(multi){if(p===1)rows.push({grp,l:'Keys',v:KEYN(1),opts:2,go:()=>{P.setP2Keys(P.p2Keys==='numpad'?'arrows':'numpad');P.sfx&&P.sfx('move');renderSetup()},pl:p});
   else rows.push({grp,l:'Keys',v:KEYN(p),opts:1,pl:p})}}
 /* round 26 (Hakan): no empty frames; a player's frame appears only once they are added (Add player by the car, or the + key) */
 if(GXS.fp!=null){const k=rows.findIndex(r=>r.pl===GXS.fp);if(k>=0)GXS.f=k;GXS.fp=null}
 const fi=Math.min(np-1,GXS.cf||0),s=selCar(fi),c=BYID[s.id];
 const bar=(n,f,v)=>`<span>${n}</span><u><i style="width:${Math.round(Math.max(0,Math.min(1,f))*100)}%"></i></u><em>${v}</em>`;const kmh=P.SV().units!=='mph';
 const side=`<div class="gxSide"><h6>Class ${c.cls} &middot; ${c.type||''}</h6><div class="st">${bar('Top speed',(c.top-30)/26,Math.round(c.top*3.6*(kmh?1:.6214))+(kmh?' km/h':' mph'))}${bar('Acceleration',(c.acc-18)/18,Math.round(c.acc*2.6))}${bar('Grip',(c.grip-.94)/.2,Math.round(c.grip*80))}${bar('Brakes',(c.brk-.9)/.3,Math.round(c.brk*75))}</div></div>`;
 if(multi&&np<MAXP)rows.push({grp:np,add:1,pn:np+1,hint:'or press +',act:addPlayer});
 const nm=p=>{const v=((ST.names||[])[p]||'').replace(/[<>&"]/g,'').trim();return 'Player '+(p+1)+(v?' &middot; '+v:'')};
 gxRender(box,{kind:(np>1?'Player '+(fi+1)+' &middot; ':'')+'Class '+c.cls,name:c.name+(s.alt?' <small style="font-size:.4em;opacity:.7">ALT</small>':''),facts:[c.type||''],side,rows,side:'',
  /* Nov 10 (Hakan: the car step was bad): the car's numbers sit under its name as four slim bars (top speed, acceleration, grip, brakes) */
  extra:`<div class="st gxst">${bar('Top speed',(c.top-30)/26,Math.round(c.top*3.6*(kmh?1:.6214))+(kmh?' km/h':' mph'))}${bar('Acceleration',(c.acc-18)/18,Math.round(c.acc*2.6))}${bar('Grip',(c.grip-.94)/.2,Math.round(c.grip*80))}${bar('Brakes',(c.brk-.9)/.3,Math.round(c.brk*75))}</div>`,
  /* round 32 (Hakan): Add player sits in the next empty frame again, not under the name */onAdd:addPlayer,
  grid:multi,cols:PCOLS,rm:multi?(p,go)=>{if(go){removePlayer(p);return}return p>0&&p<np}:null,
  heroCls:'cars'+(GXS.newP!=null?' fin':''),newP:GXS.newP,groups:multi?[0,1,2,3].map(nm):['Car','Driver','More'],shot:cv=>{const L=Array.from({length:np},(_,p)=>selCar(p)),rg=carReg(box,np);carShot(cv,L,rg);if(np>1){const hc=document.createElement('canvas');hc.id='gxHi';hc.style.setProperty('--pc',PCOLS[fi]);cv.after(hc);carShot(hc,L,rg,fi);gxHiPulse()}},go:'Start'});/* grid: the cars sit between the name (left) and the stats (right) */
 /* Nov 10 (Hakan: prep should look like Gran Turismo 7's with our UI): one panel per player over the studio, projected onto its car by prep.js.
    One player: maker, name, number and class on the left with the car's performance underneath, the player's settings on the right (prep.js moves
    the pills there), and a strip along the bottom that starts with Select from Garage and goes on with the neighbouring cars.
    More players: the same panel narrowed to its car's width, without the performance list. */
 {const old=box.querySelector('.gxPanels');if(old)old.remove();const wrap=document.createElement('div');wrap.className='gxPanels'+(np>2?' n3':'');wrap.style.setProperty('--n',np);
  const GAR='<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20L24 8l19 12v20H5z"/><path d="M11 40V24h26v16M11 29h26M11 34h26"/></svg>';
  for(let p=0;p<np;p++){const s2=selCar(p),c2=BYID[s2.id],L2=carList(p),j2=Math.max(0,L2.findIndex(x=>x.id===s2.id)),mk=makerOf(c2),nm2=(c2.name.slice(mk.length).trim()||c2.name),solo=np===1;
   /* Nov 10 (Hakan): three cars along the bottom, drawn at random from every car in the game with the player's own in the middle; the ones not yet owned are dimmed and cannot be picked */
   GXS.rn=GXS.rn||{};const rk=p+':'+c2.id;if(!GXS.rn[rk]){const pool=((m==='rally'||m==='track')?L2:CARS).filter(x=>x.id!==c2.id&&!x.barn);const pk=[];while(pk.length<2&&pool.length){pk.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0].id)}GXS.rn[rk]=pk}
   const rr=GXS.rn[rk].map(id=>BYID[id]).filter(Boolean),trio=[rr[0],c2,rr[1]].filter(Boolean);
   const strip=`<div class="gxPC gar" data-p="${p}">${GAR}<span>Garage</span></div>`+trio.map(x=>{const own=(m==='rally'||m==='track')||P.owns(x.id,0)||P.owns(x.id,1);return `<div class="gxPC${x.id===c2.id?' on':own?'':' lk'}" data-id="${x.id}" data-p="${p}"><canvas width="168" height="100" data-id="${x.id}"></canvas><span>${x.name}</span></div>`}).join('');
   const chips=solo?'':[c2.drive?'<i>'+c2.drive+'</i>':'','<i>'+Math.round(c2.top*3.6*(kmh?1:.6214))+(kmh?' km/h':' mph')+'</i>'].join('');
   const pr=(l,v,f)=>`<div class="gxPR"><span>${l}</span><u><i style="width:${Math.round(Math.max(0,Math.min(1,f))*100)}%"></i></u><b>${v}</b></div>`;
   const tsp=(()=>{try{const v=P.topSpeed(c2,true);return v>10&&v<200?v:c2.top}catch(e){return c2.top}})();
   const perf=np<=2?`<div class="gxPD">${pr('Speed',Math.round(tsp*3.6*(kmh?1:.6214)),(tsp-30)/90)}${pr('Accel',Math.round(c2.acc*2.6),(c2.acc-18)/18)}${pr('Grip',Math.round(c2.grip*80),(c2.grip-.94)/.2)}${solo?pr('Brakes',Math.round(c2.brk*75),(c2.brk-.9)/.3):''}</div>`:'';
   const kv=(a,b)=>`<div class="gxKV"><span>${a}</span><b>${b}</b></div>`;
   const spec=solo?`<div class="gxPK">${kv('Drivetrain',c2.drive||'RWD')}${kv('Engine',typeof c2.eng==='string'?c2.eng.toUpperCase():'V6')}${kv('Top speed',Math.round(tsp*3.6*(kmh?1:.6214))+(kmh?' km/h':' mph'))}${c2.price!=null?kv('Value',Math.round(c2.price).toLocaleString()+' Cr.'):''}</div><div class="gxPTag">Car type: <b>#${(c2.type||'Car').replace(/\s+/g,'')}</b></div>`:'';
   const inp0=dv[p]&&dv[p].querySelector('input.nm'),tx0=dv[p]&&dv[p].querySelector('.txs'),bs0=tx0?[...tx0.querySelectorAll('button')]:[],gk0=Math.max(0,bs0.findIndex(b=>b.classList.contains('sel')));
   const setH=`<div class="gxPSet"><label><span>Name</span><input class="gxPN" data-p="${p}" value="${(inp0?inp0.value:'').replace(/[<>&"]/g,'')}" placeholder="Player ${p+1}" maxlength="14"></label><button class="gxPB" data-k="gb" data-p="${p}"><span>Gearbox</span><b>${bs0[gk0]?bs0[gk0].textContent.trim():'Auto'}</b></button></div>`;
   const IC={gb:'<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="3"/><circle cx="24" cy="10" r="3"/><circle cx="36" cy="10" r="3"/><circle cx="12" cy="38" r="3"/><circle cx="24" cy="38" r="3"/><path d="M12 13v22M24 13v22M36 13v22M12 24h24"/></svg>',nm:'<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="16" r="7"/><path d="M8 41c1-9 8-14 16-14s15 5 16 14"/></svg>',rnd:'<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="17" cy="17" r="2"/><circle cx="31" cy="17" r="2"/><circle cx="24" cy="24" r="2"/><circle cx="17" cy="31" r="2"/><circle cx="31" cy="31" r="2"/></svg>',add:'<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="16" r="7"/><path d="M6 41c1-9 7-14 14-14M36 22v14M29 29h14"/></svg>'};
   const gbT=bs0Txt=>bs0Txt||'Auto';
   const owned=CARS.filter(x=>!x.barn&&(P.owns(x.id,0)||P.owns(x.id,1))),oi=Math.max(0,owned.findIndex(x=>x.id===c2.id)),dN=Math.min(9,owned.length),dots=owned.length>1?`<div class="gxDots" data-p="${p}"><u data-d="-1">L1</u>${Array.from({length:dN},(_,i)=>`<i class="${i===(oi%dN)?'on':''}"></i>`).join('')}<u data-d="1">R1</u></div>`:'';
   const sbar=`<div class="gxSB" data-p="${p}"><button data-k="car">${GAR}<span>Change Car</span></button><button data-k="gb">${IC.gb}<span>Gearbox</span><small>${bs0[gk0]?bs0[gk0].textContent.trim():'Auto'}</small></button><button data-k="nm">${IC.nm}<span>Name</span><small>${(inp0&&inp0.value||'Player '+(p+1)).replace(/[<>&"]/g,'')}</small></button><button data-k="rnd">${IC.rnd}<span>Random Car</span></button></div>`;
   wrap.insertAdjacentHTML('beforeend',`<div class="gxP${solo?' solo':''}${p===fi?' fp':''}" data-p="${p}"><div class="gxPH"><b>${p+1}</b><span class="gxPL">${P.LOGO?P.LOGO(mk,solo?64:44):''}</span></div>${solo?`<div class="gxPI gxSoloI"><h6 class="gxGar">Garage</h6><div class="gxMk">${P.FLAG(mk,36)}<span>${mk}</span></div><h3>${nm2}</h3><div class="gxPill">Class ${c2.cls} &middot; ${P.pp(c2)} PP</div>${spec}${perf}</div>`:`<div class="gxPI"><small class="gxPm">${mk}</small><h3>${nm2}</h3><div class="gxPT"><em class="cl ${c2.cls}">${np<=2?'Class '+c2.cls:c2.cls}</em>${np>2?(c2.drive?'<i>'+c2.drive+'</i>':''):'<i>'+(c2.type||'')+'</i>'+(c2.drive?'<i>'+c2.drive+'</i>':'')+(solo&&typeof c2.eng==='string'?'<i>'+c2.eng+'</i>':'')}</div>${perf}</div>`}${setH}<div class="gxPS">${solo?sbar:strip}</div>${solo?'':`<div class="gxZD gxSoloI" style="display:none"><h6 class="gxGar">Player ${p+1}</h6><div class="gxMk">${P.FLAG(mk,36)}<span>${mk}</span></div><h3>${nm2}</h3><div class="gxPill">Class ${c2.cls} &middot; ${P.pp(c2)} PP</div><div class="gxPK">${kv('Drivetrain',c2.drive||'RWD')}${kv('Engine',typeof c2.eng==='string'?c2.eng.toUpperCase():'V6')}${kv('Top speed',Math.round(tsp*3.6*(kmh?1:.6214))+(kmh?' km/h':' mph'))}${c2.price!=null?kv('Value',Math.round(c2.price).toLocaleString()+' Cr.'):''}</div><div class="gxPD">${pr('Speed',Math.round(tsp*3.6*(kmh?1:.6214)),(tsp-30)/90)}${pr('Accel',Math.round(c2.acc*2.6),(c2.acc-18)/18)}${pr('Grip',Math.round(c2.grip*80),(c2.grip-.94)/.2)}${pr('Brakes',Math.round(c2.brk*75),(c2.brk-.9)/.3)}</div><div class="gxPTag">Car type: <b>#${(c2.type||'Car').replace(/\s+/g,'')}</b></div></div>`}</div>`)}
  box.prepend(wrap);
  wrap.querySelectorAll('.gxPC canvas').forEach(cv=>{const t=THC.get(cv.dataset.id);if(t){cv.getContext('2d').drawImage(t,0,0,cv.width,cv.height);cv.classList.add('rdy')}else{THQ.push({cv,id:cv.dataset.id})}});pumpThumbs();
  wrap.querySelectorAll('.gxPN').forEach(i=>{i.addEventListener('input',()=>{const d=[...$('suDrv').querySelectorAll('.drv')][+i.dataset.p],t=d&&d.querySelector('input.nm');if(t){t.value=i.value;t.dispatchEvent(new Event('input',{bubbles:true}))}});i.addEventListener('focus',gxHiPulse)});
  wrap.querySelectorAll('.gxPB').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=+b.dataset.p;P.sfx&&P.sfx('move');if(b.dataset.k==='gb'){const d=[...$('suDrv').querySelectorAll('.drv')][p],bs=d?[...d.querySelectorAll('.txs button')]:[],k=Math.max(0,bs.findIndex(x=>x.classList.contains('sel')));if(bs.length)bs[(k+1)%bs.length].click()}else if(p===1){P.setP2Keys(P.p2Keys==='numpad'?'arrows':'numpad');renderSetup()}}));
  wrap.querySelectorAll('.gxDots u').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=+b.parentNode.dataset.p,ow=CARS.filter(x=>!x.barn&&(P.owns(x.id,0)||P.owns(x.id,1))),i=ow.findIndex(x=>x.id===c2.id),x=ow[(i+ +b.dataset.d+ow.length)%ow.length];P.sfx&&P.sfx('move');if(x){wipe();setTimeout(()=>{setCar(p,x.id,P.owns(x.id,0)?0:P.owns(x.id,1)?1:0);renderSetup()},170)}}));
  wrap.querySelectorAll('.gxSB button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=+b.parentNode.dataset.p,k=b.dataset.k;P.sfx&&P.sfx(k==='car'?'select':'move');
   if(k==='car')openShow('garage',{player:p,cap:null,ret:'s8setup',rally:m==='rally',track:m==='track'});
   else if(k==='gb'){const g=wrap.querySelector('.gxPB[data-k="gb"]');if(g)g.click();setTimeout(()=>{const d=[...$('suDrv').querySelectorAll('.drv')][p],s=d&&d.querySelector('.txs button.sel'),sm=b.querySelector('small');if(s&&sm)sm.textContent=s.textContent.trim()},30)}
   else if(k==='nm'){const i=wrap.querySelector('.gxPN');const v=window.prompt('Driver name',i?i.value:'');if(v!=null&&i){i.value=v.slice(0,14);i.dispatchEvent(new Event('input'));const sm=b.querySelector('small');if(sm)sm.textContent=i.value||'Player '+(p+1)}}
   else if(k==='rnd'){const cur=P.cars?null:null,ids=((m==='rally'||m==='track')?L2:CARS).filter(x=>!x.barn&&x.id!==c2.id&&((m==='rally'||m==='track')||P.owns(x.id,0)||P.owns(x.id,1)));if(ids.length){const x=ids[Math.floor(Math.random()*ids.length)];setCar(p,x.id,P.owns(x.id,0)?0:P.owns(x.id,1)?1:0);renderSetup()}}
   else if(k==='add')addPlayer()}));
  wrap.querySelectorAll('.gxPC.gar').forEach(el=>el.addEventListener('click',e=>{e.stopPropagation();const p=+el.dataset.p;P.sfx&&P.sfx('select');openShow('garage',{player:p,cap:null,ret:'s8setup',rally:m==='rally',track:m==='track'})}));
  wrap.querySelectorAll('.gxPC:not(.gar):not(.on)').forEach(el=>el.addEventListener('click',e=>{e.stopPropagation();const id=el.dataset.id,p=+el.dataset.p,alt=P.owns(id,0)?0:P.owns(id,1)?1:(m==='rally'||m==='track')?0:-1;if(alt<0){P.sfx&&P.sfx('back');el.classList.remove('nope');void el.offsetWidth;el.classList.add('nope');return}wipe();setTimeout(()=>{setCar(p,id,alt);GXS.cf=p;renderSetup()},170);P.sfx&&P.sfx('move')}))}
 box.querySelectorAll('.gxCard.pf input').forEach(i=>{i.addEventListener('focus',gxHiPulse)});
 {const stp=$('suSteps');if(stp){stp.querySelectorAll('.stAdd,.stRm').forEach(o=>o.remove());if(multi&&np>1){const r=document.createElement('i');r.className='stAdd stRm';r.textContent='\u2212';r.title='Remove player '+np;r.onclick=e=>{e.stopPropagation();P.sfx&&P.sfx('back');removePlayer(np-1)};stp.appendChild(r)}if(multi&&np<MAXP){const a=document.createElement('i');a.className='stAdd';a.textContent='+';a.title='Add player '+(np+1);a.onclick=e=>{e.stopPropagation();P.sfx&&P.sfx('select');addPlayer()};stp.appendChild(a)}}}
 if(multi)$('suHint').innerHTML='<u>&uarr;&darr;</u>Choose<u>&larr;&rarr;</u>Change'+(np<MAXP?'<u>+</u>Add player':'')+(np>1?'<u>Del</u>Remove':'')+'<u>Enter</u>'+(isNF(ST.mode)?'Next':'Start');
 box.querySelectorAll('.gxr').forEach(el=>{const r=rows[+el.dataset.i];if(r&&r.pl!=null)el.addEventListener('mouseenter',()=>{if(GXS.cf!==r.pl){GXS.cf=r.pl;GXS.f=+el.dataset.i;renderSetup()}})})}
P.gxRender=o=>{const sec=$('s8setup');sec.classList.add('gxOn');{const pk=ST.track+'|'+ST.mode;if(sec._pk!==undefined&&sec._pk!==pk&&sec.classList.contains('prepLive')&&GXS.step!==2){sec.classList.add('prepBuild');sec._bt=performance.now()};sec._pk=pk}sec.classList.remove('gxWait');let box=$('gxSu');if(!box){box=document.createElement('div');box.id='gxSu';sec.insertBefore(box,sec.querySelector('.foot8'))}box.style.display='';gxRender(box,o)};
P.gxSuKey=e=>{if(P.cine&&P.cine.on){if(!(e.code.startsWith('Key')||e.code.startsWith('Arrow')))e.preventDefault();return true}if(!GXS.rows||!$('s8setup').classList.contains('gxOn'))return false;if(e.target&&e.target.tagName==='INPUT'){if(e.code==='Enter'||e.code==='Escape'){e.target.blur();e.preventDefault();return true}/* round 31: Enter only finishes the name, it never starts the race */if(e.code==='ArrowUp'||e.code==='ArrowDown')e.target.blur();else return true}
 const c=e.code,n=GXS.rows.length,r=GXS.rows[GXS.f],box=$('gxSu');
 const paint=()=>{const q=GXS.rows[GXS.f];if(GXS.step===2&&!ST.custom&&q&&q.pl!=null&&q.pl!==GXS.cf){GXS.cf=q.pl;renderSetup();return}box.querySelectorAll('.gxr').forEach(x=>x.classList.toggle('on',+x.dataset.i===GXS.f));const o=box.querySelector('.gxr.on');if(o)o.scrollIntoView({block:'nearest'})};
 if(GXS.step===2&&!ST.custom&&multiOK(ST.mode)){if(c==='Equal'||c==='NumpadAdd'){addPlayer();e.preventDefault();return true}if((c==='Delete'||c==='Backspace')&&r&&r.pl>0){removePlayer(r.pl);e.preventDefault();return true}}
 if((c==='KeyQ'||c==='KeyE')&&GXS.step===1&&GXS.noTrk&&GXS.rows[0]&&GXS.rows[0].go){P.sfx&&P.sfx('move');GXS.rows[0].go(c==='KeyQ'?-1:1);e.preventDefault();return true}
 if(c==='KeyG'&&r&&r.garage){r.garage();e.preventDefault();return true}
 if(c==='ArrowDown'||c==='KeyS'){GXS.f=(GXS.f+1)%n;if(GXS.noTrk&&GXS.f===0&&n>1)GXS.f=1;P.sfx&&P.sfx('move');paint();e.preventDefault();return true}
 if(c==='ArrowUp'||c==='KeyW'){GXS.f=(GXS.f+n-1)%n;if(GXS.noTrk&&GXS.f===0&&n>1)GXS.f=n-1;P.sfx&&P.sfx('move');paint();e.preventDefault();return true}
 if((c==='ArrowLeft'||c==='KeyA')&&r&&r.go){r.go(-1);e.preventDefault();return true}
 if((c==='ArrowRight'||c==='KeyD')&&r&&r.go){r.go(1);e.preventDefault();return true}
 if(c==='Enter'){if(r&&(r.act)){r.act();return true}if(r&&r.input){r.input.focus();return true}$('suGo').click();return true}
 return false};
{const rs0=renderSetup;renderSetup=function(){if(ST.custom){gxSetup();return}rs0.apply(this,arguments);try{gxSetup()}catch(er){console.error('gxSetup',er)}}}
/* custom driver names: trimmed, 12 chars, unique across players */
function cleanName(p,np){const nm=(ST.names||[])[p];let v=(nm||'').replace(/[<>&"]/g,'').trim().slice(0,12);if(!v)return null;for(let q=0;q<p;q++){const o=((ST.names||[])[q]||'').trim().slice(0,12);if(o&&o.toLowerCase()===v.toLowerCase())v=v.slice(0,10)+(p+1)}return v}
$('rbGo').onclick=rallyNext;
$('suGo').onclick=()=>{if(ST.custom){ST.custom.go();return}if(isNF(ST.mode)&&GXS.step===2){P.sfx('select');startCine();return}if(GXS.step!==2&&!isNF(ST.mode)){P.sfx('select');wipe();setTimeout(()=>{GXS.step=2;GXS.f=0;GXS.cf=0;if(isRL(ST.mode))ST.rstep=2;renderSetup()},170);return}
 const m=ST.mode,d=D[ST.track],np=m==='ta'?1:ST.players,humans=[];for(let p=0;p<np;p++){const s=selCar(p);humans.push({id:s.id,alt:s.alt,name:cleanName(p)})}
 const tod=effTod();let cfg;
 const endur=ST.endurS==='1'?true:ST.endurS==='0'?false:undefined;
 if(m==='ta')cfg={mode:'ta',track:ST.track,laps:ST.laps,humans,ai:[],tod,endur,rev:!!ST.rev&&!(D[ST.track]&&D[ST.track].cartoon)};
 else if(m==='track'&&trkRace()){const df=[{cl:['C','B'],sk:.78},{cl:['B','A'],sk:.88},{cl:['A','S'],sk:.97}][ST.diff||0];cfg={mode:'mp',track:ST.track,laps:ST.rlaps||2,humans,ai:ST.cpus?P.makeAI({n:Math.min(ST.cpus,8-humans.length),classes:(ST.cc&&ST.cc!=='auto')?[ST.cc]:df.cl,skill:df.sk,rally:false,trackCars:ST.cpuCar==='track'}):[],tod,endur:false,weather:ST.wx||'clear',rolling:ST.start==='rolling',trackRace:true}}
 else if(m==='track')cfg={mode:'rally',circuit:true,track:ST.track,laps:ST.rlaps||2,humans,ai:[],tod,endur:false,weather:ST.wx||'clear'};
 else if(m==='rally')cfg={mode:'rally',track:ST.track,laps:ST.rlaps||2,humans,ai:[],tod,endur:false,weather:ST.wx||'clear'};
 else if(m==='mp'){const df=[{cl:['C','B'],sk:.78},{cl:['B','A'],sk:.88},{cl:['A','S'],sk:.97}][ST.diff];cfg={mode:'mp',track:ST.track,laps:ST.laps,humans,ai:ST.cpus?P.makeAI({n:ST.cpus,classes:(ST.cc&&ST.cc!=='auto')?[ST.cc]:df.cl,skill:df.sk,rally:!!d.gravel}):[],tod,endur,rev:!!ST.rev&&!(D[ST.track]&&D[ST.track].cartoon),weather:ST.wx||'clear'}}
 else if(m==='elim'){const df=[{cl:['C','B'],sk:.78},{cl:['B','A'],sk:.88},{cl:['A','S'],sk:.97}][ST.diff],n=Math.max(1,Math.min(ST.cpus||3,8-ST.players));cfg={mode:'elim',track:ST.track,laps:99,humans,ai:P.makeAI({n,classes:(ST.cc&&ST.cc!=='auto')?[ST.cc]:df.cl,skill:df.sk,rally:!!d.gravel}),tod,endur:false,rev:!!ST.rev&&!(D[ST.track]&&D[ST.track].cartoon),interval:ST.iv||30,weather:ST.wx||'clear'}}
 else cfg={mode:'cutup',track:ST.track,time:ST.time,humans,ai:[],traffic:ST.traffic,tod};
 cfg.dmg=dmgOf(m)==='1';
 (P.launchWithIntro||P.launch)(cfg)};

/* ================= CAREER ================= */
const CTOD=['day','sunset','dawn','night','day'];
function careerPick(ev){const sv=P.SV(),el=P.eligibleCars(ev.cap);let s=sv.sel[0];if(s&&P.owns(s.id,s.alt)&&el.some(c=>c.id===s.id))return{id:s.id,alt:s.alt};
 if(el.length){const rally=ev.type==='rally';el.sort((a,b)=>CLS.indexOf(b.cls)-CLS.indexOf(a.cls)||(rally?b.off-a.off:b.top-a.top));const c=el[0];return{id:c.id,alt:P.owns(c.id,0)?0:1}}
 const l=P.loanerFor(ev.cap,ev.type==='rally');return{id:l.id,alt:0,loan:true}}
function openCareer(){ST.ret='s8cards';renderCareer();show('s8career')}
const fxChip=(car,grv)=>{const f=Object.assign({},P.surfFx(car,grv));if(grv&&P.gravelSlip)f.g=Math.round(((1+f.g/100)/P.gravelSlip(car)-1)*100);return`<span class="fx ${f.g>=0?'up':'dn'}">${grv?'Gravel':'Tarmac'} ${f.g>=0?'+':''}${f.g}% grip</span>`+(f.t?`<span class="fx dn">${f.t}% speed</span>`:'')};
function fxBoth(car){const r=P.surfRank(car);return`<div class="fxrow"><span class="fx ${r.tar==='good'?'up':r.tar==='poor'?'dn':''}">Tarmac &middot; ${r.tar==='good'?'strong':r.tar==='ok'?'fair':'weak'}</span><span class="fx ${r.grv==='good'?'up':r.grv==='poor'?'dn':''}">Gravel &middot; ${r.grv==='good'?'strong':r.grv==='ok'?'fair':'weak'}</span></div>`}
function renderCareer(){if(P.gcRender&&P.gcRender())return;const cr=P.careerRank(),rk=ST.crank==null?cr:Math.min(ST.crank,cr),R_=P.RANKS[rk];
 $('cTitle').textContent=R_.n;$('cSub').textContent='Rank '+(rk+1)+' / '+P.RANKS.length;
 $('rankbar').innerHTML=P.RANKS.map((r,i)=>`<div class="rk ${i<cr?'done':''} ${i===rk?'cur':''}" data-r="${i}" style="${i>cr?'opacity:.35':'cursor:pointer'}">${r.n}</div>`).join('');
 $$('#rankbar .rk',root).forEach(e=>e.onclick=()=>{if(+e.dataset.r<=cr){ST.crank=+e.dataset.r;ST.cev=null;renderCareer()}});
 const evs=P.EVENTS.filter(e=>e.rank===rk);if(!ST.cev||P.EVENTS.find(e=>e.id===ST.cev).rank!==rk)ST.cev=(evs.find(e=>!P.careerDone(e.id)&&!P.eventLocked(e))||evs[0]).id;
 const todOf=e=>e.track===3?'night':CTOD[(e.idx+rk)%CTOD.length];
 $('evList').innerHTML=evs.map(e=>{const dn=P.careerDone(e.id),lk=P.eventLocked(e),t=D[e.track];return`<div class="ev ${e.id===ST.cev?'sel':''} ${lk?'lock':''} ${dn?'fin':''}" data-id="${e.id}"><canvas width="64" height="44"></canvas><div class="evt"><b>${e.name}</b><small>${t.name} &middot; ${t.gravel?'Gravel':'Tarmac'} &middot; ${P.TOD[todOf(e)].n}</small><small>${e.type==='cutup'?'Target '+e.target.toLocaleString('en-US')+' pts':e.laps+' laps &middot; '+(e.n+1)+' cars'}${e.cap?' &middot; max class '+e.cap:' &middot; any class'}</small></div><div class="st">${lk?'LOCKED':dn?'<i>CLEARED'+(dn.place?' '+ord(dn.place):'')+'</i>':'<i>'+fmtCr(e.prize)+'</i>'}</div></div>`}).join('');
 $$('#evList .ev',root).forEach((e,i)=>{drawTrack(e.querySelector('canvas'),evs[i].track,false);e.onclick=()=>{ST.cev=e.dataset.id;renderCareer()}});
 const ev=P.EVENTS.find(e=>e.id===ST.cev),lk=P.eventLocked(ev),pick=careerPick(ev),car=BYID[pick.id],t=D[ev.track],tod=todOf(ev),TT=tr(ev.track);let y0=1e9,y1=-1e9;for(let k=0;k<TT.N;k++){y0=Math.min(y0,TT.y[k]);y1=Math.max(y1,TT.y[k])}
 $('evDet').innerHTML=`<div class="big">${ev.name}</div><div class="prev"><canvas id="evPrev" width="480" height="320"></canvas></div>
 <div class="tinfo"><span class="chip">${ev.type}</span><span class="chip">${t.name}</span><span class="chip">${t.gravel?'Gravel':'Tarmac'}</span><span class="chip">${Math.round(TT.L)} m</span><span class="chip">Climb ${Math.round(y1-y0)} m</span><span class="chip">${P.TOD[tod].n}</span>${ev.type==='cutup'?`<span class="chip">Target ${ev.target.toLocaleString('en-US')}</span>`:`<span class="chip">${ev.laps} laps</span><span class="chip">${ev.n+1} cars</span>`}${ev.cap?`<span class="chip hot">Max class ${ev.cap}</span>`:''}</div>
 <div class="row8"><b>Prize</b><span style="color:var(--ac2);font-weight:700">${fmtCr(ev.prize)}</span><span class="chip" style="margin:0">${ev.type==='cutup'?'Reach the target':'Top 3 to clear'}</span></div>
 <div class="drv"><div><b>${car.name}${pick.alt?' ALT':''}${pick.loan?' &middot; loaner':''}</b><small>Class <span class="cls ${car.cls}">${car.cls}</span> &middot; ${car.type}${pick.loan?' &middot; no owned car fits':''}</small><div class="fxrow">${fxChip(car,!!t.gravel)}</div></div><button class="btn sm" id="evGar"><span>Garage</span></button></div>
 <div style="flex:1"></div><button class="btn go" id="evGo" ${lk?'disabled':''}><span>${lk?lk:'Start event'}</span></button>`;
 drawTrack($('evPrev'),ev.track,true);
 $('evGar').onclick=()=>openShow('garage',{player:0,cap:ev.cap,ret:'s8career'});
 $('evGo').onclick=()=>{if(lk)return;(P.launchWithIntro||P.launch)(Object.assign(P.eventCfg(ev,pick),{tod}))}}

/* ================= STUDIO (garage + Brand Central) : native res, MSAA, bloom ================= */
let S=null,STU={on:false},lastPhotoKey='';
const colCache={};
function bodyColor(idx){if(colCache[idx])return colCache[idx];const m=CAR_MODELS[idx];let best=null,bn=-1;if(m)m.traverse(o=>{if(o.isMesh&&o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(mm=>{const n=(mm.name||'')+(o.name||'');if(/glass|window|tire|tyre|wheel|rim|light|lamp|interior|chrome|grill|brake|plate|logo/i.test(n))return;const c=mm.color;if(!c)return;const l=c.r*.3+c.g*.59+c.b*.11;if(l<.05)return;const cnt=(o.geometry&&o.geometry.attributes.position?o.geometry.attributes.position.count:0)+(o.name==='paint'?1e9:0);if(cnt>bn){bn=cnt;best=o.name==='paint'?c.clone().convertLinearToSRGB():c}})}});
 return colCache[idx]=best?'#'+best.getHexString():'#888'}
function wallTex(){const cv=document.createElement('canvas');cv.width=4;cv.height=256;const g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#0b0d11');gr.addColorStop(.45,'#1f242c');gr.addColorStop(.8,'#313843');gr.addColorStop(1,'#232830');g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t}
function makePost(){
 const quadGeo=new THREE.PlaneGeometry(2,2),camQ=new THREE.OrthographicCamera(-1,1,1,-1,0,1),scQ=new THREE.Scene(),quad=new THREE.Mesh(quadGeo);quad.frustumCulled=false;scQ.add(quad);
 const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const mk=(fs,u)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
 const bright=mk('uniform sampler2D t;uniform float th;varying vec2 vUv;vec3 ok(vec3 c){return vec3(c.r>0.?min(c.r,60.):0.,c.g>0.?min(c.g,60.):0.,c.b>0.?min(c.b,60.):0.);}void main(){vec3 c=ok(texture2D(t,vUv).rgb);float l=max(c.r,max(c.g,c.b));float k=smoothstep(th,th+.55,l);gl_FragColor=vec4(c*k,1.);}',{t:{value:null},th:{value:1.7}});
 const blur=mk('uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 s=texture2D(t,vUv).rgb*.227027;vec2 o1=d*1.3846,o2=d*3.2308;s+=(texture2D(t,vUv+o1).rgb+texture2D(t,vUv-o1).rgb)*.3162+(texture2D(t,vUv+o2).rgb+texture2D(t,vUv-o2).rgb)*.0703;gl_FragColor=vec4(s,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
 const comp=mk('uniform sampler2D tS,b0,b1,b2;uniform float bl,ex;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}vec3 ok(vec3 c){return vec3(c.r>0.?min(c.r,60.):0.,c.g>0.?min(c.g,60.):0.,c.b>0.?min(c.b,60.):0.);}void main(){vec3 c=ok(texture2D(tS,vUv).rgb)+ok(texture2D(b0,vUv).rgb*.5+texture2D(b1,vUv).rgb*.6+texture2D(b2,vUv).rgb*.7)*bl;c*=ex;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float v=smoothstep(1.05,.25,length((vUv-.5)*vec2(1.25,1.))*1.15);c*=mix(.72,1.,v);c=pow(max(c,0.),vec3(1./2.2));c+=(h(vUv*1531.)-.5)/255.;gl_FragColor=vec4(c,1.);}',{tS:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},bl:{value:.4},ex:{value:.78}});
 const over=mk('uniform sampler2D t;uniform float k,d;varying vec2 vUv;void main(){float x=d>0.?vUv.x:1.-vUv.x,a=1.-smoothstep(k*1.24-.24,k*1.24,x*.86+(1.-vUv.y)*.14);gl_FragColor=vec4(texture2D(t,vUv).rgb,1.-a);}',{t:{value:null},k:{value:0},d:{value:1}});over.transparent=true;
 const hdr=R.capabilities.isWebGL2&&!!R.extensions.get('EXT_color_buffer_float');
 const o={W:0,H:0,rt:{},resize(w,h){if(o.W===w&&o.H===h)return;o.W=w;o.H=h;o.held=0;for(const k in o.rt)o.rt[k].dispose();
   const opt=(s)=>({minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:false,stencilBuffer:false});
   /* real anti-aliasing: this three.js only does it on the multisample kind, a plain target quietly ignores the number */o.rt={S:new(R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget||THREE.WebGLRenderTarget)(w,h,Object.assign(opt(),{depthBuffer:true,stencilBuffer:true}))};o.rt.S.samples=Math.min(w*h>3.2e6?4:8,R.capabilities.maxSamples||4);
   for(let l=0;l<3;l++){const s=Math.max(2,w>>(l+1)),q=Math.max(2,h>>(l+1));o.rt['H'+l]=new THREE.WebGLRenderTarget(s,q,opt());o.rt['V'+l]=new THREE.WebGLRenderTarget(s,q,opt())}
   o.rt.B=new THREE.WebGLRenderTarget(Math.max(2,w>>1),Math.max(2,h>>1),opt())},
  pass(m,rt){quad.material=m;R.setRenderTarget(rt);R.render(scQ,camQ)},
  /* hold(): the picture as it stands now, kept. over(k): the kept picture on top of the new one, wiped away softly from 0 to 1 */
  hold(scene,cam){o.render(scene,cam,1);o.held=1},drop(){o.held=0},
  over(k,d){if(!o.held||!o.rt.X)return;over.uniforms.d.value=d||1;over.uniforms.t.value=o.rt.X.texture;over.uniforms.k.value=k;const a=R.autoClear;R.autoClear=false;o.pass(over,null);R.autoClear=a},
  render(scene,cam,keep){const w=R.domElement.width,h=R.domElement.height;o.resize(w,h);const rt=o.rt;
   R.setRenderTarget(rt.S);R.clear();P.skyTrack&&P.skyTrack(scene,cam);R.render(scene,cam);
   bright.uniforms.t.value=rt.S.texture;o.pass(bright,rt.B);let src=rt.B.texture,sw=rt.B.width,sh=rt.B.height;
   for(let l=0;l<3;l++){blur.uniforms.t.value=src;blur.uniforms.d.value.set(1/(l?rt['V'+(l-1)].width:sw),0);o.pass(blur,rt['H'+l]);blur.uniforms.t.value=rt['H'+l].texture;blur.uniforms.d.value.set(0,1/rt['H'+l].height);o.pass(blur,rt['V'+l]);src=rt['V'+l].texture}
   comp.uniforms.tS.value=rt.S.texture;comp.uniforms.b0.value=rt.V0.texture;comp.uniforms.b1.value=rt.V1.texture;comp.uniforms.b2.value=rt.V2.texture;if(keep&&!rt.X)rt.X=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false});o.pass(comp,keep?rt.X:null)}};
 o.bl=comp.uniforms.bl;o.th=bright.uniforms.th;return o}
function ensureStudio(){if(S)return S;
 const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b0d11);
 /* environment: dark room with softboxes, baked to PMREM for glossy paint reflections */
 const env=new THREE.Scene();env.background=new THREE.Color(0x07080b);
 const box=(w,h,x,y,z,rx,ry,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(c[0],c[1],c[2]),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);env.add(m)};
 box(14,5,0,9,0,Math.PI/2,0,[1.6,1.6,1.7]);box(2,8,-9,4,-1,0,Math.PI/2,[1.3,1.4,1.9]);box(2,8,9,4,-1,0,Math.PI/2,[1.4,1.3,1.2]);box(10,3,0,3,-10,0,0,[1.0,1.1,1.3]);box(8,3,0,2,10,0,Math.PI,[.9,.9,1.0]);
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(18,18,16,32,1,true),new THREE.MeshBasicMaterial({color:0x14171c,side:THREE.BackSide}));wall.position.y=6;env.add(wall);
 const pm=new THREE.PMREMGenerator(R);sc.environment=pm.fromScene(env,.03).texture;
 /* walls / floor */
 const wl=new THREE.Mesh(new THREE.CylinderGeometry(20,20,18,48,1,true),new THREE.MeshBasicMaterial({map:wallTex(),side:THREE.BackSide,fog:false}));wl.position.y=7;sc.add(wl);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(15,64),new THREE.MeshLambertMaterial({color:0x16191f}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
 const dark=new THREE.Mesh(new THREE.CircleGeometry(24,48),new THREE.MeshBasicMaterial({color:0x07080a}));dark.rotation.x=-Math.PI/2;dark.position.y=-.02;sc.add(dark);
 const wl2=new THREE.Mesh(new THREE.RingGeometry(1,1.012,96),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,opacity:.9}));wl2.rotation.x=-Math.PI/2;wl2.position.y=.012;wl2.scale.set(1.95,3.4,1);
 const wl3=new THREE.Mesh(new THREE.RingGeometry(1,1.006,96),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,opacity:.35}));wl3.rotation.x=-Math.PI/2;wl3.position.y=.012;wl3.scale.set(2.4,4.1,1);
 /* visible light fixtures (bloom) */
 const lightMat=new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(1.6,1.6,1.8)});
 const top=new THREE.Mesh(new THREE.TorusGeometry(4.6,.09,8,96),lightMat);top.rotation.x=Math.PI/2;top.position.y=8.6;sc.add(top);
 for(const sx of[]){const st=new THREE.Mesh(new THREE.BoxGeometry(.1,5,.2),new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(sx<0?.9:1.2,sx<0?1.1:1.1,sx<0?1.5:.9)}));st.position.set(sx*14,3.5,-9);st.rotation.y=sx*.5;sc.add(st)}
 /* lights */
 sc.add(new THREE.HemisphereLight(0x8fa0c0,0x10131a,.12));
 const key=new THREE.SpotLight(0xfff1de,1.15,40,.5,.7,1.2);key.position.set(6,11,7);key.target.position.set(0,.3,0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.radius=4;key.shadow.camera.near=4;key.shadow.camera.far=30;sc.add(key,key.target);
 const rim=new THREE.DirectionalLight(0x7fb4ff,1.1);rim.position.set(-8,4,-8);sc.add(rim);
 const rim2=new THREE.DirectionalLight(0xffd2b0,.35);rim2.position.set(9,3,-7);sc.add(rim2);
 const turn=new THREE.Group();sc.add(turn);turn.add(wl2,wl3);
 const cam=new THREE.PerspectiveCamera(30,1,.1,100);
 S={wl2,wl3,sc,cam,turn,floor,idx:-1,car:null,mir:null,post:makePost(),key,wall:wl,dark,ring:top};return S}
function setStudioCar(idx){ensureStudio();if(S.idx===idx)return;const src=CAR_MODELS[idx];if(!src)return;
 if(S.car){S.turn.remove(S.car)}
 const model=src.clone(true),car=new THREE.Group(),centered=new THREE.Group();centered.add(model);car.add(centered);centered.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),size=bb.getSize(new THREE.Vector3()),ctr=bb.getCenter(new THREE.Vector3()),sc=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(size.x,size.z,.001),h=size.y*sc;
 centered.position.copy(ctr).multiplyScalar(-1);car.scale.setScalar(sc);car.rotation.y=(size.x>size.z?Math.PI/2:0)+Math.PI;
 const wrap=new THREE.Group();wrap.add(car);car.position.y=h/2-(ctr.y-bb.min.y)*0+0;
 /* put the lowest point on the floor */ wrap.position.y=0;car.position.y=0;centered.position.y=-bb.min.y;centered.position.x=-ctr.x;centered.position.z=-ctr.z;
 car.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m&&m.isMeshStandardMaterial){m.envMapIntensity=.4}})}});
 const mir=wrap.clone(true);mir.scale.y=-1;mir.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}});
 S.turn.add(wrap);S.car=wrap;S.mir=mir;S.idx=idx;S.carModel=model;lastPhotoKey='';}
/* Brand Central reveal: the car rolls in and brakes onto the turntable, wheels spinning and front wheels steering, then its name card slides up */
function startReveal(full){const w=S.car;if(!w||!S.carModel)return;const ps={g:w,visualModel:S.carModel};try{w.updateMatrixWorld(true);__wheels(ps,0,0,0)}catch(e){console.warn('reveal wheels',e)}
 const D=full?20:13,Tt=full?3.6:1.7;S.rev={t:0,T:Tt,D,ps,base:-.62,ang0:SR.ang,pend:false,full};if(full){const sh=$('s8show');if(sh){sh.style.transition='opacity .35s';sh.style.opacity=0;sh.style.pointerEvents='none'}}S.turn.rotation.y=SIDE*Math.PI*.5;w.position.set(0,0,-D);
 let nm=$('shRev');if(!nm){nm=document.createElement('div');nm.id='shRev';nm.style.cssText='position:fixed;left:5vw;bottom:16vh;z-index:60;pointer-events:none;color:#fff;font:italic 800 clamp(30px,5.2vw,74px)/1 system-ui,sans-serif;letter-spacing:.01em;text-transform:uppercase;text-shadow:0 4px 30px #000a;opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)';document.body.appendChild(nm)}
 const car=BYID[SR.id];if(!full){nm.innerHTML=''}else nm.innerHTML='<small style="display:block;margin-bottom:10px;font:700 clamp(10px,1.1vw,15px)/1 system-ui,sans-serif;letter-spacing:.4em;color:#f2c76b;font-style:normal">NEW CAR</small>'+(car?car.name:'')+'<small style="display:block;margin-top:8px;font:700 clamp(10px,1.1vw,15px)/1 system-ui,sans-serif;letter-spacing:.32em;color:#f2c76b;font-style:normal">'+(car&&car.cls?'CLASS '+car.cls+' &nbsp;/&nbsp; ':'')+(car&&car.type?car.type:'')+'</small>';nm.style.transition='none';nm.style.opacity=0;nm.style.transform='translateY(24px)';void nm.offsetWidth;nm.style.transition=''}
function stepReveal(dt){const r=S.rev;if(!r)return;r.t+=dt;const u=Math.min(1,r.t/r.T),w=S.car;if(!w){S.rev=null;return}
 const sm=Math.max(0,Math.min(1,(u-.45)/.55)),rem=(1-u)*(1-u),v=2*r.D*(1-u)/r.T;w.position.z=-r.D*rem*REV_DIR;
 w.rotation.x=-.035*(1-u)*(u>.35?1:u/.35)*REV_DIR; /* nose dips as it brakes */
 if(r.ps.ptWheels){try{__wheels(r.ps,v*REV_DIR,SIDE*Math.sin(Math.PI*sm)*.9,dt)}catch(e){}}
 const ez=sm*sm*(3-2*sm);S.turn.rotation.y=SIDE*Math.PI*.5*(1-ez)+r.base*ez;SR.ang=r.base;
 const nm=$('shRev');if(r.full&&nm&&u>.62&&!r.pend){r.pend=true;nm.style.opacity=1;nm.style.transform='none'}
 if(u>=1){w.position.z=0;w.rotation.x=0;S.rev=null;if(r.full){const sh=$('s8show');setTimeout(()=>{if(nm)nm.style.opacity=0;if(sh){sh.style.opacity='';sh.style.pointerEvents=''}},3400)}}}

/* purchase: fade to black -> black showcase (photos + stats) -> "Add to garage" -> fade back to the showroom */
/* the handover: the sheet slides away, the showroom is left with the new car on the turntable and its name */
function buyShowcase(car){SR.got=car.id;renderShow()}
const REV_DIR=1,SIDE=1;P.revSet=t=>{if(S&&S.rev)S.rev.t=t};P.revStart=()=>startReveal(true);

function studioOn(){if(STU.on)return;STU.on=true;document.body.classList.add('studio');$('c').style.imageRendering='auto';STU.tm=R.toneMapping;R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;sizeStudio()}
/* menus and garage render at the screen's pixel density, capped at 1.25 (and at the performance setting's cap): at 2x on high-density
   screens they drew four times the pixels through MSAA, bloom and soft shadows, which made the menus crawl */
/* Hakan: always ultra. Never below the screen's own pixels, and more than that (up to 1.5 times, smoothed down) where the screen is not already a dense one. No setting and no slow frame lowers it. STUK only exists for the tests */
P.STUK=1;P.studioDPR=()=>{const n=Math.min(devicePixelRatio||1,3),a=innerWidth*innerHeight||1;return Math.max(.2,Math.max(n,Math.min(1.5,Math.sqrt(5.2e6/a)))*P.STUK)};
function sizeStudio(){const d=P.studioDPR();R.setPixelRatio(1);R.setSize(Math.max(2,innerWidth*d|0),Math.max(2,innerHeight*d|0),false)}
P.makePost=makePost;P.sizeNative=sizeStudio;function studioOff(){if(!STU.on)return;STU.on=false;{const nm=$('shRev');if(nm)nm.style.opacity=0;const sh=$('s8show');if(sh){sh.style.opacity='';sh.style.pointerEvents=''}}S.rev=null;document.body.classList.remove('studio');$('c').style.imageRendering='';R.toneMapping=STU.tm;R.setRenderTarget(null);rs()}
const rs0=rs;rs=()=>{if(STU.on)sizeStudio();else rs0()};
function drawShow(dt){studioOn();ensureStudio();if(P.studioDress)P.studioDress(S,SR);const car=BYID[SR.id],idx=P.modelOf(SR.id,SR.alt);if(S.idx!==idx&&CAR_MODELS[idx])setStudioCar(idx);
 if(P.LV)P.LV.studio(S,SR);
 {const gtb=SR.kind==='brand';if(S.car)S.car.visible=!(gtb&&!SR.mk)}
 if(S.rev)stepReveal(P.revFix!=null?0:dt);else{SR.ang+=dt*(SR.drag?0:.35)+SR.vel*dt;SR.vel*=Math.pow(.05,dt);S.turn.rotation.y=SR.ang}
 const W=R.domElement.width,H=R.domElement.height;S.cam.aspect=W/H;const ca=.55+Math.sin(T0*.17)*.12;{const dz=(CARDS()?8.4:(SR.kind==="brand"?12.4:10.2))*(SR.kind==="brand"?1:1.12)/* garage: a little further back so the side panels never cover the car */;S.cam.position.set(Math.sin(ca)*dz,(CARDS()?2.2:2.5)+Math.sin(T0*.23)*.15,Math.cos(ca)*dz)};S.cam.lookAt(SR.kind==='brand'?.5:0,.75,0);
 if(P.homeCamOn&&P.homeCam&&!P.hcam){const h=P.homeCam(T0);S.cam.position.set(...h.p);S.cam.lookAt(...h.l)}
 if(P.hcam){S.cam.position.set(...P.hcam.p);S.cam.lookAt(...P.hcam.l)}
 S.cam.setViewOffset(W,H,-W*(CARDS()?.075:0),H*(SR.kind==='brand'?.1:.02),W,H);S.cam.updateProjectionMatrix();
 R.setScissorTest(false);R.setViewport(0,0,W,H);S.post.render(S.sc,S.cam);R.setRenderTarget(null);
 const key=idx+'|'+(window.PT7&&window.PT7.photos[idx]?1:0);if(key!==lastPhotoKey&&CAR_MODELS[idx]){lastPhotoKey=key;fillPhotos(idx)}}

/* Dec 20 (Hakan: the main menu has to use the 3D viewport): the studio behind the menu, current car turning slowly, framed to the right of the list */
let menuAng=.6;
function drawMenu3d(dt){const sl=(P.SV().sel&&P.SV().sel[0])||{id:'merc',alt:0};SR.kind='garage';SR.id=sl.id;SR.alt=sl.alt||0;SR.rally=false;studioOn();ensureStudio();if(P.studioDress)P.studioDress(S,SR);
 const idx=P.modelOf(SR.id,SR.alt);if(S.idx!==idx&&CAR_MODELS[idx])setStudioCar(idx);if(S.car)S.car.visible=true;S.rev=null;
 /* round 50 (Hakan: the car sits in a dead position): the camera sweeps round the car on a slow cycle, low and close, then high and wide, with the lens breathing and a touch of roll */
 menuAng+=dt*.1;S.turn.rotation.y=menuAng;const W=R.domElement.width,H=R.domElement.height;S.cam.aspect=W/H;
 const t=T0,sw=Math.sin(t*.17),ca=.35+sw*1.05,dd=7.6+3.6*(.5+.5*Math.sin(t*.11+1.3)),hh=.55+1.5*(.5+.5*Math.sin(t*.13+.4));
 S.cam.position.set(Math.sin(ca)*dd,hh,Math.cos(ca)*dd);S.cam.up.set(Math.sin(.035*Math.sin(t*.21)),1,0).normalize();S.cam.lookAt(0,.5,0);S.cam.fov=32+7*(.5+.5*Math.sin(t*.09+2));
 S.cam.setViewOffset(W,H,-W*.12,H*.08,W,H);S.cam.updateProjectionMatrix();R.setScissorTest(false);R.setViewport(0,0,W,H);S.post.render(S.sc,S.cam);R.setRenderTarget(null)}
/* Dec 20 round 45 (Hakan: bring the old 3D menu scenes back): the turntable is off again, the menu sits on the rendered race scenes */P.menu3dOn=true;
/* ---- garage cards: every car as a card, owned in colour, the rest blacked out ---- */
try{SR.of=localStorage.getItem('pt9-ownfirst')==='1'}catch(e){SR.of=false}
const THQ=[];let thRun=0,thIO=null;
/* thumbnails: one small private renderer draws every car (real model, real paint) into a cached canvas */
let TH=null;const THC=new Map();
function thumbFor(id){if(THC.has(id))return THC.get(id);
 if(!TH){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(336,200,false);r.setClearColor(0,0);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x56606c,1.05));const d=new THREE.DirectionalLight(0xfff4e6,1.0);d.position.set(5,8,7);sc.add(d);const d2=new THREE.DirectionalLight(0xbcd4ff,.45);d2.position.set(-6,3,-5);sc.add(d2);
  const cam=new THREE.PerspectiveCamera(28,336/200,.1,100);cam.position.set(5.6,2.5,8.4);cam.lookAt(0,.8,0);TH={r,sc,cam}}
 const car=BYID[id],idx=P.modelOf(id,0),src=CAR_MODELS[idx];if(!src)return null;
 const model=src.clone(true),car_=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);car_.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);car_.scale.setScalar(k);car_.rotation.y=(sz.x>sz.z?Math.PI/2:0)+Math.PI;TH.sc.add(car_);
 TH.r.render(TH.sc,TH.cam);const cv=document.createElement('canvas');cv.width=336;cv.height=200;cv.getContext('2d').drawImage(TH.r.domElement,0,0);TH.sc.remove(car_);
 THC.set(id,cv);return cv}
const THU=new Map();P.carThumb=id=>{if(THU.has(id))return THU.get(id);const c=thumbFor(id),d=c?c.toDataURL():null;if(d)THU.set(id,d);return d};
function pumpThumbs(){if(thRun)return;thRun=1;const go=()=>{const j=THQ.shift();if(!j){thRun=0;return}try{if(j.cv.isConnected){const t=thumbFor(j.id);if(t){j.cv.getContext('2d').drawImage(t,0,0,j.cv.width,j.cv.height);j.cv.classList.add('rdy')}}}catch(e){}setTimeout(go,8)};setTimeout(go,10)}
/* big tracks: the sky dome, sun and panorama ride along with the camera so they never run out */
const SKC=new WeakMap();P.skyTrack=(sc,cm)=>{if(!sc||!cm||!sc.isScene)return;let L=SKC.get(sc);if(!L||L.n!==sc.children.length){L=[];L.n=sc.children.length;for(const o of sc.children){const g=o.geometry;if(!g||!o.isMesh)continue;const pr=g.parameters||{};if(g.type==='SphereGeometry'&&pr.radius===1500)L.push([o,0,null,0]);else if(g.type==='SphereGeometry'&&pr.radius===40&&o.material&&o.material.fog===false)L.push([o,'rel']);else if(g.type==='CylinderGeometry'&&pr.radiusTop===1300&&pr.openEnded)L.push([o,0,90,0])}SKC.set(sc,L)}
 for(const e of L){const o=e[0];let f=e.slice(1);if(f[0]==='rel'){f=o.userData.skyOff||(o.userData.skyOff=[o.position.x,o.position.y,o.position.z])}o.frustumCulled=false;o.position.set(cm.position.x+f[0],f[1]===null?cm.position.y:f[1],cm.position.z+f[2]);o.updateMatrixWorld()}};
/* results screen: a large render of the player's car, and a two-column layout (standings left, car + payout right) */
let TB=null;const TBC=new Map();
function carBig(id){if(TBC.has(id))return TBC.get(id);const W=720,H=430;
 if(!TB){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.setClearColor(0,0);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x56606c,1.05));const d=new THREE.DirectionalLight(0xfff4e6,1.1);d.position.set(5,8,7);sc.add(d);const d2=new THREE.DirectionalLight(0xbcd4ff,.5);d2.position.set(-6,3,-5);sc.add(d2);
  const cam=new THREE.PerspectiveCamera(26,W/H,.1,100);cam.position.set(4.7,1.35,5.7);cam.lookAt(0,.6,0);TB={r,sc,cam}}
 const src=CAR_MODELS[P.modelOf(id,0)];if(!src)return null;
 const model=src.clone(true),car_=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);car_.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);car_.scale.setScalar(k);car_.rotation.y=(sz.x>sz.z?Math.PI/2:0)+Math.PI;TB.sc.add(car_);
 TB.r.render(TB.sc,TB.cam);const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').drawImage(TB.r.domElement,0,0);TB.sc.remove(car_);TBC.set(id,cv);return cv}
/* 0.02: box art, like a game cover: a studio render of one car on a clean backdrop (deep blue or white) with the title set in the corner.
   The title screen's stills and the Quickplay mode pictures use it; the current-car thumbnails stay transparent */
let BX=null;const BXC=new Map();
const BXL={d:{L:[[0x9cc8ff,1.6,[-3,4,-6]],[0xffffff,.55,[6,3,6]]],sky:0x5f86c8,gnd:0x050a18,hemi:.5,exp:1},w:{L:[[0xffffff,1.3,[5,8,7]],[0xffffff,.6,[-6,3,-5]]],sky:0xffffff,gnd:0xb0b6bc,hemi:1.2,exp:1.2},
 s:{L:[[0xffffff,1.25,[4,6,8]],[0xc8d4e0,.9,[-5,3,-6]]],sky:0xd8dde2,gnd:0x30353b,hemi:.75,exp:1.05},m:{L:[[0xffffff,1.3,[5,8,7]],[0xffe8d0,.5,[-6,3,-5]]],sky:0xffffff,gnd:0xb8b2a8,hemi:1.15,exp:1.15}};
/* camera framings: cl = a tight three-quarter crop (Quickplay), ti = the whole car low in the frame under the title logo */
const BXV={d:{cl:{fov:28,cam:[3.3,.55,3.4],look:[.6,.42,.2]},ti:{fov:22,cam:[6.4,.75,7.4],look:[-2.1,.95,0],yaw:.15}},w:{cl:{fov:30,cam:[2.8,1.5,4.8],look:[-.6,1.1,0],yaw:-.3},ti:{fov:24,cam:[5.8,2.2,8.6],look:[1.2,.75,0],yaw:-.35}},
 s:{ti:{fov:28,cam:[-6.4,.5,4.6],look:[.2,.75,.3]}},m:{ti:{fov:18,cam:[9.4,1.8,12.6],look:[-3.8,.95,-.8],yaw:-.25}}};BXV.s.cl=BXV.s.ti;BXV.m.cl=BXV.m.ti;
P.boxArt=(id,st,W,H,o={})=>{const key=[id,st,W,H,o.v,o.t,o.s,o.safe,o.cap].join('|');if(BXC.has(key))return BXC.get(key);
 const src=typeof CAR_MODELS!=='undefined'&&CAR_MODELS[P.modelOf(id,0)];if(!src)return null;
 if(!BX){BX=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});BX.setPixelRatio(1);BX.outputEncoding=THREE.sRGBEncoding;BX.toneMapping=THREE.ACESFilmicToneMapping;BX.setClearColor(0,0)}
 const Lt=BXL[st],V=BXV[st][o.v||'cl'],sc=new THREE.Scene();BX.setSize(W,H,false);BX.toneMappingExposure=Lt.exp;sc.add(new THREE.HemisphereLight(Lt.sky,Lt.gnd,Lt.hemi));
 for(const l of Lt.L){const d=new THREE.DirectionalLight(l[0],l[1]);d.position.set(...l[2]);sc.add(d)}
 const model=src.clone(true),car=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);car.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);car.scale.setScalar(k);car.rotation.y=(sz.x>sz.z?Math.PI/2:0)+Math.PI+(V.yaw||0);sc.add(car);
 const sh=document.createElement('canvas');sh.width=sh.height=128;{const g=sh.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
 const tx=new THREE.CanvasTexture(sh),pl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,6.4),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));pl.rotation.x=-Math.PI/2;pl.rotation.z=car.rotation.y;pl.position.y=.01;sc.add(pl);
 const cam=new THREE.PerspectiveCamera(V.fov,W/H,.1,100);cam.position.set(...V.cam);cam.lookAt(...V.look);BX.render(sc,cam);pl.geometry.dispose();pl.material.dispose();tx.dispose();
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');let gr;
 if(st==='d'){gr=g.createRadialGradient(W*.3,H*.4,0,W*.3,H*.4,Math.hypot(W,H)*.72);gr.addColorStop(0,'#1c3f86');gr.addColorStop(.45,'#0b1d48');gr.addColorStop(1,'#040a1a')}
 else if(st==='w'){gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#f1f3f5');gr.addColorStop(1,'#dfe3e7')}
 else if(st==='s'){gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#16191d');gr.addColorStop(.5,'#4a5058');gr.addColorStop(.66,'#5a6068');gr.addColorStop(.69,'#33373c');gr.addColorStop(1,'#1d2024')}
 else{gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#f2f0ec');gr.addColorStop(1,'#e2dfd8')}
 g.fillStyle=gr;g.fillRect(0,0,W,H);const u=Math.min(W/1280,H/720),FN=getComputedStyle(document.body).getPropertyValue('--gt')||'sans-serif',ls=v=>{try{g.letterSpacing=v}catch(e){}},T=o.safe?H*.1:0,Bm=o.safe?H*.17:0,Sx=o.safe?W*.05:0/* the boot screen's bars cover the top and bottom */;
 if(st==='s'){/* studio haze: soft smoke behind the car, a dark vignette, a hard floor line */let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  for(let i=0;i<46;i++){const x=W*rnd(),y=H*(.15+.55*rnd()),r=W*(.06+.16*rnd()),h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,'rgba(190,200,210,.10)');h.addColorStop(1,'rgba(190,200,210,0)');g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r)}}
 if(st==='m'){/* magazine: the masthead sits behind the car */g.fillStyle='#d2202f';g.fillRect(Sx+48*u,T+40*u,W-2*Sx-96*u,10*u);g.font='italic 900 '+Math.round((o.safe?200:250)*u)+'px '+FN;ls(Math.round(-8*u)+'px');g.fillStyle='#16191d';g.textBaseline='top';g.fillText('POLY GT',Sx+40*u,T+62*u);g.textBaseline='alphabetic';ls('0px')}
 g.drawImage(BX.domElement,0,0);
 if(st==='s'){const v=g.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,W*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H)}
 if(st==='s'&&o.cap){const nm=((BYID[id]||{}).name||'').toUpperCase();g.fillStyle='rgba(255,255,255,.85)';g.font='300 '+Math.round(30*u)+'px '+FN;ls(Math.round(4*u)+'px');g.fillText(nm,Sx+56*u,T+86*u);g.font='600 '+Math.round(13*u)+'px '+FN;g.fillStyle='rgba(255,255,255,.5)';g.fillText('PHOTO STUDIO  \u00b7  POLY GT',Sx+58*u,T+114*u);ls('0px')}
 if(st==='m'){const nm=(BYID[id]||{}).name||'';g.fillStyle='#16191d';g.font='600 '+Math.round(16*u)+'px '+FN;ls(Math.round(5*u)+'px');g.fillText('THE DRIVING MAGAZINE',Sx+52*u,H-Bm-170*u);ls('0px');
  let nf=54*u;g.font='italic 800 '+Math.round(nf)+'px '+FN;while(nf>28*u&&g.measureText(nm.toUpperCase()).width>W*.4){nf-=2*u;g.font='italic 800 '+Math.round(nf)+'px '+FN}g.fillText(nm.toUpperCase(),Sx+48*u,H-Bm-112*u);g.font='400 '+Math.round(22*u)+'px '+FN;g.fillStyle='#5b6570';g.fillText(o.s||'Tested on track, in the garage and on the stages',Sx+52*u,H-Bm-76*u);
  g.fillStyle='#d2202f';g.fillRect(W-Sx-210*u,T+72*u,160*u,48*u);g.fillStyle='#fff';g.font='800 '+Math.round(22*u)+'px '+FN;g.textAlign='center';g.fillText('131 CARS',W-Sx-130*u,T+105*u);g.textAlign='left'}
 if(o.t&&(st==='d'||st==='w')){const [a,b]=o.t,fs=Math.round(86*u);
  g.textBaseline='alphabetic';g.font='italic 800 '+fs+'px '+FN;ls('0px');const wa=g.measureText(b?a+' ':a).width;g.font='italic 200 '+fs+'px '+FN;const wb=g.measureText(b).width;
  const x0=st==='d'?Sx+60*u:W-Sx-60*u-wa-wb,y0=st==='d'?H-Bm-92*u:T+150*u;
  if(st==='d'){g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=24*u;const bg=g.createLinearGradient(x0,0,x0+90*u,0);bg.addColorStop(0,'#fff');bg.addColorStop(1,'#8fb4d8');g.fillStyle=bg;g.fillRect(x0,y0-fs*.9-26*u,90*u,5*u)}
  else{const sw=150*u,sy=y0-fs*.9-34*u,sx=W-Sx-60*u-sw;g.fillStyle='#1b3f8f';g.fillRect(sx,sy,sw*.4,14*u);g.fillStyle='#d2202f';g.fillRect(sx+sw*.4,sy,sw*.3,14*u);g.fillStyle='#9aa3ab';g.fillRect(sx+sw*.7,sy,sw*.3,14*u)}
  g.fillStyle=st==='d'?'#fff':'#16191d';g.font='italic 800 '+fs+'px '+FN;g.fillText(a,x0,y0);g.font='italic 200 '+fs+'px '+FN;g.fillText(b,x0+wa,y0);
  if(o.s){g.font='500 '+Math.round(17*u)+'px '+FN;ls(Math.round(6*u)+'px');g.fillStyle=st==='d'?'#c9d8ee':'#5b6570';g.textAlign=st==='d'?'left':'right';g.fillText(o.s.toUpperCase(),st==='d'?x0:W-Sx-60*u,y0+36*u);g.textAlign='left'}ls('0px');g.shadowBlur=0}
 BXC.set(key,cv);return cv};
/* the title's stills: covers and studio shots; title.js puts the photos of the magazine, TV, game case and billboard (promo.js) in between */
const BXT=[['c34','d',{t:['POLY','GT'],s:'Version 0.02'}],['c123','s',{cap:1}],['c86','w',{t:['POLY','GT'],s:'Version 0.02'}],['gtr','s',{cap:1}],['ferr','d',{t:['POLY','GT'],s:'Grand Tour'}]];
P.boxReady=()=>typeof CAR_MODELS!=='undefined'&&BXT.every(j=>CAR_MODELS[P.modelOf(j[0],0)]);
P.titleArts=()=>BXT.map(([id,st,o])=>{const c=P.boxArt(id,st,1600,900,Object.assign({v:'ti',safe:1},o));return c?(st==='w'||st==='m'?'w,':'b,')+c.toDataURL('image/jpeg',.86).slice(23):null}).filter(Boolean);
function resLayout(){const b=document.getElementById('resBox');if(!b||b.querySelector('.rsgrid')||!b.querySelector('.lb,.lbsolo'))return;
 const kids=[...b.children],btn=kids[kids.length-1],pay=kids.find(e=>e.querySelector&&e.querySelector('.pay')),left=kids.filter(e=>e!==btn&&e!==pay);
 /* the car shown is the winner's (the first across the line; your own in a solo run) */
 let id=null,who='';try{const cs=RACE&&RACE.cars||[],w=(RACE.mode==='elim'||(RACE.cfg&&RACE.cfg.mode==='elim')?(cs.find(c=>c.txt==='WINNER')||cs.slice().sort((a,b)=>(b.fin?1e6-b.finT:0)-(a.fin?1e6-a.finT:0)||b.unw-a.unw)[0]):null)||(RACE.fin&&RACE.fin[0])||(cs.length>1?cs.slice().sort((a,b)=>b.unw-a.unw)[0]:cs[0]);id=w&&w.carId;if(w&&cs.length>1)who=w.ptName||''}catch(e){}
 const g=document.createElement('div');g.className='rsgrid';const L=document.createElement('div');L.className='rsL';const R=document.createElement('div');R.className='rsR';
 left.forEach(e=>L.appendChild(e));
 if(id&&BYID[id]){const c=BYID[id],cd=document.createElement('div');cd.className='rscar';cd.innerHTML='<canvas width="720" height="430"></canvas><div class="rsn">'+(who?'<small class="rsw">WINNER &middot; '+lbEsc(who).toUpperCase()+'</small>':'')+'<b>'+lbEsc(c.name)+'</b><span><i class="cls '+c.cls+'">'+c.cls+'</i>'+lbEsc(c.type||'')+'</span></div>';R.appendChild(cd);
  setTimeout(()=>{try{const t=carBig(id),cv=cd.querySelector('canvas');if(t){cv.getContext('2d').drawImage(t,0,0);cv.classList.add('rdy')}}catch(e){}},30)}
 if(pay)R.appendChild(pay);g.appendChild(L);g.appendChild(R);b.insertBefore(g,btn);btn.classList.add('rsbtn')}
try{const rb=document.getElementById('resBox');if(rb)new MutationObserver(resLayout).observe(rb,{childList:true})}catch(e){}
function cardHTML(c,sv){const o=!c.lk;return `<div class="gc ${o?'':'lock'} ${c.barn&&!o?'bn':''} ${c.id===SR.id&&o?'sel':''} ${c.off?'off':''}" data-id="${c.id}"><div class="th"><canvas width="336" height="200" data-id="${c.id}"></canvas>${!o&&c.barn?'<i>?</i>':''}</div><b>${o||!c.barn?c.name:'???'}</b><small><span class="cls ${c.cls}">${c.cls}</span>${c.off?'Class cap':o?c.type:(c.barn?'Hidden on a map':'Not owned')}</small></div>`}

/* ---- Brand Central: manufacturer list, then that maker's cars as a card strip ---- */
const MK2=['ALFA ROMEO','ASTON MARTIN','LAND ROVER','DE TOMASO','ROLLS ROYCE','MERCEDES BENZ'];
/* Nov 10 (Hakan): the solo car step shows the maker's country flag (small inline SVG) in place of the brand logo */
const FLG={US:'<rect width="30" height="20" fill="#fff"/><path d="M0 1.5h30M0 4.5h30M0 7.5h30M0 10.5h30M0 13.5h30M0 16.5h30M0 19.5h30" stroke="#b22234" stroke-width="1.5"/><rect width="13" height="10.5" fill="#3c3b6e"/>',JP:'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',DE:'<rect width="30" height="7" fill="#000"/><rect y="7" width="30" height="6.5" fill="#d00"/><rect y="13.5" width="30" height="6.5" fill="#ffce00"/>',IT:'<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/>',FR:'<rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/>',GB:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>',SE:'<rect width="30" height="20" fill="#006aa7"/><path d="M10 0v20M0 10h30" stroke="#fecc00" stroke-width="4"/>',DK:'<rect width="30" height="20" fill="#c8102e"/><path d="M10 0v20M0 10h30" stroke="#fff" stroke-width="3.4"/>',KR:'<rect width="30" height="20" fill="#fff"/><path d="M9 10a6 6 0 0 1 12 0z" fill="#cd2e3a"/><path d="M9 10a6 6 0 0 0 12 0z" fill="#0047a0"/>',AE:'<rect width="30" height="6.7" y="0" fill="#00732f"/><rect width="30" height="6.7" y="6.7" fill="#fff"/><rect width="30" height="6.6" y="13.4" fill="#000"/><rect width="7.5" height="20" fill="#f00"/>',HR:'<rect width="30" height="6.7" fill="#f00"/><rect width="30" height="6.7" y="6.7" fill="#fff"/><rect width="30" height="6.6" y="13.4" fill="#171796"/>',CZ:'<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0L15 10L0 20z" fill="#11457e"/>',ES:'<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>',NL:'<rect width="30" height="6.7" fill="#ae1c28"/><rect width="30" height="6.7" y="6.7" fill="#fff"/><rect width="30" height="6.6" y="13.4" fill="#21468b"/>',XX:'<rect width="30" height="20" fill="#566271"/>'};
const MKC={ACURA:'JP',HONDA:'JP',NISSAN:'JP',DATSUN:'JP',TOYOTA:'JP',LEXUS:'JP',MAZDA:'JP',MITSUBISHI:'JP',SUBARU:'JP',SUZUKI:'JP','TOMMY KAIRA':'JP',INFINITI:'JP',KIA:'KR',HYUNDAI:'KR',GENESIS:'KR',FORD:'US',CHEVROLET:'US',DODGE:'US',PLYMOUTH:'US',BUICK:'US',PONTIAC:'US',SHELBY:'US',SALEEN:'US',HENNESSEY:'US',TESLA:'US',DELOREAN:'US',SSC:'US',LUCID:'US',CADILLAC:'US',AUDI:'DE',BMW:'DE','MERCEDES-BENZ':'DE','MERCEDES BENZ':'DE',PORSCHE:'DE',VOLKSWAGEN:'DE',OPEL:'DE',RUF:'DE',GUMPERT:'DE',FERRARI:'IT',LAMBORGHINI:'IT',MASERATI:'IT','ALFA ROMEO':'IT',LANCIA:'IT',PAGANI:'IT',FIAT:'IT',ABARTH:'IT','DE TOMASO':'IT',MAZZANTI:'IT',BUGATTI:'FR',ALPINE:'FR',RENAULT:'FR',PEUGEOT:'FR',CITROEN:'FR','ASTON MARTIN':'GB',MCLAREN:'GB',JAGUAR:'GB',LOTUS:'GB','LAND ROVER':'GB',BENTLEY:'GB','ROLLS ROYCE':'GB',MINI:'GB',NOBLE:'GB',ARIEL:'GB',MORGAN:'GB',LISTER:'GB',KOENIGSEGG:'SE',VOLVO:'SE',POLESTAR:'SE',ZENVO:'DK','W MOTORS':'AE',RIMAC:'HR',SKODA:'CZ',SEAT:'ES',CUPRA:'ES',SPYKER:'NL'};
P.FLAG=(mk,w)=>{const k=MKC[String(mk).toUpperCase()]||'XX',W=w||34;return `<svg class="gxFlag" viewBox="0 0 30 20" width="${W}" height="${Math.round(W*2/3)}" aria-label="${k}"><g>${FLG[k]}</g></svg>`};
const MKA={'MERCEDES-AMG':'MERCEDES-BENZ','VW':'VOLKSWAGEN','VOLKSWAGON':'VOLKSWAGEN'};MK2.push('W MOTORS','TOMMY KAIRA');const makerOf=c=>{const n=String(c.name||'').toUpperCase();for(const m of MK2)if(n.startsWith(m+' '))return m;const f=n.split(' ')[0];return MKA[f]||f};
P.makerOf=makerOf;
function brandHTML(list,sv){
 if(SR.mk)return '';
 const g={};list.forEach(c=>{(g[makerOf(c)]=g[makerOf(c)]||[]).push(c)});
 return '<div class="mkg">'+Object.keys(g).sort().map(k=>{const v=g[k],lo=Math.min(...v.map(c=>c.price)),ow=v.filter(c=>(sv.owned[c.id]||0)>0).length;return `<div class="mk" data-mk="${k}">${P.LOGO?P.LOGO(k,46):''}<b>${k}</b><span>${v.length} car${v.length>1?'s':''}</span><small>from ${fmtCr(lo)}${ow?' &middot; '+ow+' owned':''}</small></div>`}).join('')+'</div>'}
function brandStrip(list,sv){const st=$('shStrip');if(!st)return;
 if(!SR.mk){st.innerHTML='';return}
 const v=list.filter(c=>makerOf(c)===SR.mk).sort((a,b)=>P.pp(BYID[a.id])-P.pp(BYID[b.id])||a.price-b.price);
 st.innerHTML=v.map(c=>{const o=(sv.owned[c.id]||0)>0;return `<div class="gc ${c.id===SR.id?'sel':''}" data-id="${c.id}"><div class="th"><canvas width="336" height="200" data-id="${c.id}"></canvas></div><b>${c.name}</b><small><span class="cls ${c.cls}">${c.cls}</span>${o?'Owned':fmtCr(c.price)}</small></div>`}).join('');
 $$('.gc',st).forEach(e=>e.onclick=()=>{if(e.dataset.id===SR.id)return;SR.id=e.dataset.id;SR.alt=0;P.sfx&&P.sfx('select');renderShow()});
 THQ.length=0;$$('.gc canvas',st).forEach(cv=>{const t=THC.get(cv.dataset.id);if(t){cv.getContext('2d').drawImage(t,0,0,cv.width,cv.height);cv.classList.add('rdy')}else{THQ.push({cv,id:cv.dataset.id})}});pumpThumbs();
 SR.order=v.map(c=>c.id);if(!st._wh){st._wh=1;st.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();st.scrollLeft+=e.deltaY}},{passive:false})}
 const sel=st.querySelector('.gc.sel');if(sel){const x=sel.offsetLeft-st.clientWidth/2+sel.clientWidth/2;st.scrollLeft=x}}
function cardsHTML(list,sv){
 const byPP=(a,b)=>P.pp(BYID[a.id])-P.pp(BYID[b.id])||a.price-b.price;list=list.slice().sort(byPP);const reg=list.filter(c=>!c.barn),barn=list.filter(c=>c.barn),cats=(P.CATS||[]).filter(k=>reg.some(c=>c.cat===k));
 const own=c=>!c.lk&&!c.off;let h='',order=[];
 /* rally / track folders: one plain grid of that folder's cars, no class headings */
 if(RGSEC()&&!RGOWN()){h=`<button class="secback" data-back="1"><span>&lsaquo; FOLDERS</span><i>${SR.cat} &middot; ${list.length} cars</i></button><div class="gg" style="margin-top:20px">`+list.map(c=>cardHTML(c,sv)).join('')+'</div>';list.forEach(c=>{if(own(c))order.push(c.id)});SR.order=order;return h}
 const nOwn=list.filter(c=>!c.lk).length;
 if(RGSEC())h+=`<button class="secback" data-back="1"><span>&lsaquo; FOLDERS</span><i>${SR.cat} &middot; ${RGOWN()?nOwn+' of '+list.length:list.length+' cars'}</i></button>`;
 h+=`<div class="gtools"><button class="of ${SR.of||RGOWN()?'on':''}" data-of="1"${RGSEC()?' style="display:none"':''}><span></span>Owned first</button><em>${nOwn} / ${list.length} cars</em></div><div class="cats">`+cats.map(k=>`<button data-jump="${k}">${k}<i>${reg.filter(c=>c.cat===k).length}</i></button>`).join('')+(barn.length?`<button data-jump="__barn">Barn finds<i>${barn.length}</i></button>`:'')+'</div>';
 let used=new Set();
 if(SR.of||RGOWN()){const mine=reg.filter(c=>!c.lk);if(mine.length){h+=`<div class="gh" data-sec="__own">Your cars<i>${mine.length}</i></div><div class="gg">`+mine.map(c=>cardHTML(c,sv)).join('')+'</div>';mine.forEach(c=>{used.add(c.id);if(own(c))order.push(c.id)})}}
 for(const k of cats){const v=reg.filter(c=>c.cat===k&&!used.has(c.id));if(!v.length)continue;h+=`<div class="gh" data-sec="${k}">${k}<i>${v.length}</i></div><div class="gg">`+v.map(c=>cardHTML(c,sv)).join('')+'</div>';v.forEach(c=>{if(own(c))order.push(c.id)})}
 if(barn.length){h+=`<div class="gh barn" data-sec="__barn">Barn finds<i>${barn.filter(c=>!c.lk).length} / ${barn.length}</i></div><div class="gg">`+barn.map(c=>cardHTML(c,sv)).join('')+'</div>';barn.forEach(c=>{if(own(c))order.push(c.id)})}
 SR.order=order;return h}
function bindCards(list){const box=$('shList');
 $$('.gc',box).forEach(e=>e.onclick=()=>{if(!((P.SV().owned[e.dataset.id]||0)>0)||e.classList.contains('off')){P.sfx&&P.sfx('back');return}openCar(e.dataset.id)});
 $$('[data-of]',box).forEach(b=>b.onclick=()=>{SR.of=!SR.of;try{localStorage.setItem('pt9-ownfirst',SR.of?'1':'0')}catch(e){}P.sfx&&P.sfx('select');renderShow();$('shList').scrollTop=0});
 $$('[data-jump]',box).forEach(b=>b.onclick=()=>{const t=box.querySelector(`.gh[data-sec="${b.dataset.jump}"]`);if(t)box.scrollTo({top:t.offsetTop-44,behavior:'smooth'})});
 if(thIO)thIO.disconnect();thIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){thIO.unobserve(en.target);THQ.push({cv:en.target,id:en.target.dataset.id});pumpThumbs()}}),{root:box,rootMargin:'160px'});
 THQ.length=0;$$('.gc canvas',box).forEach(cv=>{const t=THC.get(cv.dataset.id);if(t){cv.getContext('2d').drawImage(t,0,0,cv.width,cv.height);cv.classList.add('rdy')}else thIO.observe(cv)});
 const sel=box.querySelector('.gc.sel');if(sel&&!SR.noScroll){const r=sel.getBoundingClientRect(),b=box.getBoundingClientRect();if(r.top<b.top+40||r.bottom>b.bottom)sel.scrollIntoView({block:'center'})}}
function fillPhotos(idx){const box=$('shPhotos');if(!box)return;let ph=window.PT7&&(window.PT7.photos[idx]||(()=>{try{return window.PT7.makePhotos(idx)}catch(e){return null}})());box.innerHTML='';
 for(let i=0;i<3;i++){const cv=document.createElement('canvas');cv.width=96;cv.height=60;const g=cv.getContext('2d');g.fillStyle='#14181d';g.fillRect(0,0,96,60);if(ph&&ph[i]){try{g.drawImage(ph[i],0,0,96,60)}catch(e){}}box.appendChild(cv)}}
function openShow(kind,o){SR.sec=0;SR.t9=null;SR.tn9=false;SR.d9=0;SR.hold9=false;SR.got=null;SR.mk=null;SR.direct=kind==='brand'&&!!o.car;SR.wall=kind==='brand'&&!o.car;if(o.car)SR.id=o.car;X9W.can=false;X9W.nw=false;X9W.cls='';X9W.v='mk';P._ro=!!o.rally&&kind==='garage';P._to=!!o.track&&kind==='garage';SR.trk=!!o.track;SR.view='grid';SR.lv=false;SR.kind=kind;SR.player=o.player||0;SR.cap=o.cap==null?null:o.cap;SR.ret=o.ret||'menu';SR.rally=!!o.rally;SR.flow=!!o.flow;
 const list=showList();if(kind==='garage'){const s=SR.rally?P.rallySel(SR.player):SR.trk?P.trackSel(SR.player):P.SV().sel[SR.player];const ok=list.find(c=>c.id===s.id&&!c.off&&!c.lk);const f=ok||list.find(c=>!c.off&&!c.lk)||list.find(c=>!c.lk)||BYID.merc;SR.id=f.id;SR.alt=(ok&&P.owns(f.id,s.alt))?s.alt:(P.owns(f.id,0)?0:1)}
 else{if(!BYID[SR.id])SR.id='merc';if(SR.alt&&!P.owns(SR.id,1))SR.alt=0}
 if(SR.flow){SR.cat=SR.trk?(BYID[SR.id].tdiv||'PRO'):(BYID[SR.id].rdiv||'WRC');SR.sec=0}
 if(kind==='garage'&&(SR.rally||SR.trk)){const s=SR.rally?P.rallySel(SR.player):P.trackSel(SR.player);if(s&&!(SR.trk?P.TRACK_CARS:P.RALLY_CARS).includes(s.id)&&(P.SV().owned[s.id]||0)>0){SR.cat='OWNED';SR.sec=1;SR.id=s.id;SR.alt=P.owns(s.id,s.alt)?s.alt:0;SR.view='car'}}
 renderShow();show('s8show');}
function showList(){const l=showList0();return l.sort((a,b)=>CLS.indexOf(a.cls)-CLS.indexOf(b.cls)||P.pp(BYID[a.id])-P.pp(BYID[b.id])||a.price-b.price)}
function showList0(){const sv=P.SV();let l=SORTED.map(c=>({...c,off:false}));if(RGOWN()){l=l.filter(c=>!c.rallyOnly&&!c.trackOnly);l.forEach(c=>{c.lk=!((sv.owned[c.id]||0)>0)});return l}if(SR.rally&&SR.kind==='garage')return l.filter(c=>P.RALLY_CARS.includes(c.id)&&(!SR.sec||c.rdiv===SR.cat));if(SR.trk&&SR.kind==='garage')return l.filter(c=>P.TRACK_CARS.includes(c.id)&&(!SR.sec||c.tdiv===SR.cat));l=l.filter(c=>!c.rallyOnly&&!c.trackOnly);if(SR.kind==='brand')l=l.filter(c=>!c.barn);if(SR.kind==='garage'){l.forEach(c=>{c.lk=!((sv.owned[c.id]||0)>0);c.off=SR.cap!=null&&CLS.indexOf(c.cls)>CLS.indexOf(SR.cap)})}return l}
/* the rally and track garages' OWNED section is the full garage (your own cars, the rest locked until bought) */
const RGOWN=()=>SR.kind==='garage'&&(SR.rally||SR.trk)&&SR.cat==='OWNED'&&!!SR.sec;const RGSEC=()=>SR.kind==='garage'&&(SR.rally||SR.trk)&&!!SR.sec,RGFOLD=()=>SR.kind==='garage'&&(SR.rally||SR.trk)&&!SR.sec;
const CARDS=()=>SR.kind==='garage'&&(!SR.rally&&!SR.trk||RGSEC());
function statBars(c,tn){const f=tn?P.tuneFx(tn,false):{top:1,acc:1,grip:1,brk:1},fg=tn?P.tuneFx(tn,true):{grip:1};
 const gt=P.gearTops(c).map(v=>v*2.23694*f.top),hi=gt[gt.length-1];const n=(v,a,b)=>clamp((v-a)/(b-a),0,1);
 /* [label, tuned bar, text, ratio vs stock, stock bar] */
 return{bars:[
  ['Top speed',n(hi,75,210),Math.round(hi)+' mph',f.top,n(hi/f.top,75,210)],
  ['Accel',n(c.acc*f.acc,18,40),(120/(c.acc*f.acc)).toFixed(1)+' s',f.acc,n(c.acc,18,40)],
  ['Handling',n(c.grip*f.grip,.9,1.12),Math.round(c.grip*f.grip*100),f.grip,n(c.grip,.9,1.12)],
  ['Braking',n(c.brk*f.brk,.88,1.18),Math.round(c.brk*f.brk*100),f.brk,n(c.brk,.88,1.18)],
  ['Off-road',clamp(c.off*fg.grip,0,1),Math.round(c.off*fg.grip*100)+'%',fg.grip,c.off]],gt}}
const barHTML=b=>{const pc=Math.round((b[3]-1)*100),w=Math.round(b[1]*100),w0=Math.round(b[4]*100);let ex='',lbl='';
 if(pc>0){ex=`<s class="up" style="left:${w0}%;width:${Math.max(1,w-w0)}%"></s>`;lbl=` <b class="dl up">+${pc}%</b>`}
 else if(pc<0){ex=`<s class="dn" style="left:${w}%;width:${Math.max(1,w0-w)}%"></s>`;lbl=` <b class="dl dn">${pc}%</b>`}
 return `<div class="bar"><span>${b[0]}</span><i><u style="width:${Math.min(w,w0)}%"></u>${ex}</i><em>${b[2]}${lbl}</em></div>`};
function tuneHTML(car){const t=P.tuneGet(car.id,SR.alt);
 return `<div class="tune"><div class="th"><b>Tuning</b><button class="btn sm" id="tuReset"><span>Reset</span></button></div>`+P.TUNE.map(d=>{const v=t[d.k],pips=[];for(let i=-d.r;i<=d.r;i++)pips.push(`<i class="${i===0?'ctr ':''}${(v>0&&i>0&&i<=v)||(v<0&&i<0&&i>=v)?'on':''}"></i>`);
  return `<div class="tr"><span>${d.n}</span><button class="btn sm" data-k="${d.k}" data-d="-1"><span>&lsaquo;</span></button><div class="pp5">${pips.join('')}</div><button class="btn sm" data-k="${d.k}" data-d="1"><span>&rsaquo;</span></button><em>${(t=>t[0]+t.slice(1).toLowerCase())(v===0?'STOCK':v<0?d.lo:d.hi)}${v&&d.r>1?' '+Math.abs(v):''}</em></div>`}).join('')+`<div class="tn">${P._tuneMsg?'<b style="color:var(--ac2)">'+P._tuneMsg+'</b><br>':''}Each step away from stock costs ${fmtCr(P.tuneBase(car.id))} x level (reset is free). Applies to races &amp; events; Time Attack runs stock.</div></div>`}
/* ---- Garage and Brand Central: one showroom. Brand Central opens on a wall with every maker (or every car), then that maker's showroom ---- */
const x9Tabs=()=>{if(SR.kind==='brand')return[];
 if(SR.rally||SR.trk)return(SR.trk?['PRO','CLUB','OWNED']:['WRC','CASUAL','OWNED']).map(k=>[k,k==='OWNED'?'Your cars':k==='WRC'?'WRC':k[0]+k.slice(1).toLowerCase()]);
 const l=showList(),t=[['MINE','Your cars']];(P.CATS||[]).forEach(k=>{if(l.some(c=>!c.barn&&c.cat===k))t.push([k,k[0]+k.slice(1).toLowerCase()])});if(l.some(c=>c.barn))t.push(['BARN','Barn finds']);return t};
const x9Tab=()=>SR.kind==='brand'?SR.mk:(SR.rally||SR.trk)?SR.cat:SR.t9;
const x9Own=c=>(P.SV().owned[c.id]||0)>0;
const x9Items=()=>{const l=showList(),t=x9Tab();
 if(SR.kind==='brand')return l.filter(c=>makerOf(c)===t);if(SR.rally||SR.trk)return l;
 return l.filter(c=>t==='MINE'?x9Own(c):t==='BARN'?c.barn:!c.barn&&c.cat===t)};
function x9Pick(id){SR.id=id;SR.alt=0;P.sfx&&P.sfx('select');renderShow()}
function x9SetTab(k){if(SR.kind==='brand')SR.mk=k;else if(SR.rally||SR.trk){SR.cat=k;SR.sec=1}else SR.t9=k;
 const v=x9Items();if(v.length&&!v.some(c=>c.id===SR.id)){SR.id=(v.find(c=>!c.off&&x9Own(c))||v[0]).id;SR.alt=0}P.sfx&&P.sfx('select');renderShow()}
/* run before the list is built: make sure the tab and the car agree */
function x9Fix(){const car=BYID[SR.id];SR.view='car';
 if(SR.kind==='brand'){const l=showList();if(!SR.mk||!l.some(c=>makerOf(c)===SR.mk)){if(!l.some(c=>c.id===SR.id))SR.id=l[0].id;SR.mk=makerOf(BYID[SR.id])}}
 else if(SR.rally||SR.trk){if(!SR.sec){SR.cat=(SR.trk?car.tdiv:car.rdiv)||(SR.trk?'PRO':'WRC');SR.sec=1}}
 else if(!SR.t9)SR.t9=x9Own(car)?'MINE':car.barn?'BARN':car.cat;
 const v=x9Items();if(v.length&&!v.some(c=>c.id===SR.id)){SR.id=v[0].id;SR.alt=0}}
function x9Step(d){const v=x9Items();if(!v.length)return;const i=v.findIndex(c=>c.id===SR.id);x9Pick(v[(i+d+v.length)%v.length].id)}
/* makers in the order they stand on the wall */
const X9RG=[['Japan & Korea',['JP','KR']],['Europe',null],['America',['US']]];
const x9Region=mk=>{const k=MKC[mk]||'XX';return k==='US'?2:k==='JP'||k==='KR'?0:1};
const x9Makers=()=>{const g={};showList().forEach(c=>{const m=makerOf(c);(g[m]=g[m]||[]).push(c)});return X9RG.map((r,i)=>[r[0],Object.keys(g).filter(m=>x9Region(m)===i).sort().map(m=>[m,g[m]])])};
function x9TabStep(d){const t=SR.kind==='brand'?x9Makers().flatMap(r=>r[1].map(q=>q[0])):x9Tabs().map(a=>a[0]),i=t.indexOf(x9Tab());x9SetTab(t[(i+d+t.length)%t.length])}
const x9Nice=k=>k.length<4||k==='SSC'?k:k.replace(/[A-Z]+/g,w=>w[0]+w.slice(1).toLowerCase());
/* five points, one per stat: how far out the shape reaches is how good the car is there. A tuned car shows the factory shape as a dashed line behind it */
const X9O=[0,1,3,4,2],X9S=['Top speed','0 to 60','Braking','Off-road','Handling'];
function x9Penta(bars){const W=300,H=262,cx=150,cy=142,R=96,at=(i,r)=>{const a=-Math.PI/2+i*Math.PI*2/5;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]},poly=f=>X9O.map((b,i)=>at(i,f(bars[b],i)).map(v=>v.toFixed(1)).join(',')).join(' '),len=v=>R*(.1+.9*v);
 let h=`<svg viewBox="0 0 ${W} ${H}" class="x9pn">`;for(const k of[1,.75,.5,.25])h+=`<polygon class="g${k===1?' o':''}" points="${X9O.map((_,i)=>at(i,R*k).map(v=>v.toFixed(1)).join(',')).join(' ')}"/>`;
 X9O.forEach((_,i)=>{const[x,y]=at(i,R);h+=`<line class="g" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`});
 if(bars.some(b=>Math.abs(b[3]-1)>.004))h+=`<polygon class="s" points="${poly(b=>len(b[4]))}"/>`;
 h+=`<g class="v"><polygon class="f" points="${poly(b=>len(b[1]))}"/>${X9O.map((b,i)=>{const[x,y]=at(i,len(bars[b][1]));return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`}).join('')}</g>`;
 X9O.forEach((q,i)=>{const b=bars[q],[x,y]=at(i,R+12),an=i===0?'middle':i<3?'start':'end',pc=Math.round((b[3]-1)*100),yy=i===0?y-17:i===1||i===4?y-4:y+4;
  h+=`<text x="${x.toFixed(1)}" y="${yy.toFixed(1)}" text-anchor="${an}">${X9S[i]}</text><text class="n" x="${x.toFixed(1)}" y="${(yy+16).toFixed(1)}" text-anchor="${an}">${b[2]}${pc?`<tspan class="${pc>0?'up':'dn'}" dx="4">${pc>0?'+':''}${pc}%</tspan>`:''}</text>`});return h+'</svg>'}
const x9Cv=c=>`<canvas width="336" height="200" data-id="${c.id}"></canvas>`;
function x9Thumbs(box,lazy){if(box._io){box._io.disconnect();box._io=null}const put=cv=>{const t=THC.get(cv.dataset.id);if(t){cv.getContext('2d').drawImage(t,0,0,cv.width,cv.height);return}THQ.push({cv,id:cv.dataset.id});pumpThumbs()};
 THQ.length=0;if(lazy){box._io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){box._io&&box._io.unobserve(e.target);put(e.target)}}),{root:box,rootMargin:'200px'});$$('canvas',box).forEach(cv=>box._io.observe(cv))}else $$('canvas',box).forEach(put)}
/* ---- the wall ---- */
const X9W={v:'mk',rg:-1,cls:'',can:false,nw:false,foc:null,t:0};
const x9Filter=c=>(!X9W.cls||c.cls===X9W.cls)&&(!X9W.can||x9Own(c)||c.price<=P.SV().cr)&&(!X9W.nw||!x9Own(c));
function x9Wall(el){const w=el.querySelector('.x9wall'),sv=P.SV();
 w.innerHTML=`<div class="x9wh"><h1>${X9W.v==='mk'?'Choose a maker':'All cars'}</h1><div class="x9seg"><button data-wv="mk" class="${X9W.v==='mk'?'on':''}">Makers</button><button data-wv="all" class="${X9W.v==='all'?'on':''}">All cars</button></div>
  <div class="x9flt"><button data-can="1" class="${X9W.can?'on':''}">I can afford</button><button data-nw="1" class="${X9W.nw?'on':''}">Not owned</button><span></span>${CLS.map(k=>`<button data-cl="${k}" class="sq ${X9W.cls===k?'on':''}">${k}</button>`).join('')}</div></div>${X9W.v==='mk'?`<div class="x9rgs">${['Everywhere',...X9RG.map(r=>r[0])].map((n,i)=>`<button data-rg="${i-1}" class="${X9W.rg===i-1?'on':''}">${n}</button>`).join('')}</div>`:''}`+
  (X9W.v==='mk'?'<div class="x9mks">'+x9Makers().flatMap(([n,ms],i)=>ms.map(([m,l],j)=>{const f=l.filter(x9Filter),ow=l.filter(x9Own).length;return `<button data-mk="${m}" class="${f.length?'':'none'}${X9W.rg>=0&&X9W.rg!==i?' far':''}"><span class="lg">${P.LOGO?P.LOGO(m,40):''}</span><b>${x9Nice(m)}</b>${ow?`<em title="${ow} owned">${ow}</em>`:''}</button>`})).join('')+'</div>'
  :'<div class="x9all">'+(showList().filter(x9Filter).sort((a,b)=>a.price-b.price).map(c=>`<button data-wc="${c.id}" class="x9c">${x9Cv(c)}<b>${c.name}</b><small><i>${c.cls}</i>${x9Own(c)?'<u>Owned</u>':`<span class="${c.price>sv.cr?'hi':''}">${fmtCr(c.price)}</span>`}</small></button>`).join('')||'<p>No car matches. Turn a filter off.</p>')+'</div>');
 if(X9W.v==='all')x9Thumbs(w.querySelector('.x9all'),1);
 const f=w.querySelector(X9W.v==='mk'?`[data-mk="${SR.mk}"]`:`[data-wc="${SR.id}"]`)||w.querySelector('[data-mk]:not(.none),[data-wc]');X9W.foc=null;if(f){x9Foc(f,1);if(X9W.v==='all')f.scrollIntoView({block:'center'})}}
/* the maker or car under the pointer: its car rolls onto the turntable on the right */
function x9Foc(b,now){if(!b||X9W.foc===b)return;if(X9W.foc)X9W.foc.classList.remove('on');X9W.foc=b;b.classList.add('on');const el=$('x9');let c;
 if(b.dataset.mk){const l=showList().filter(c=>makerOf(c)===b.dataset.mk),f=l.filter(x9Filter);const v=f.length?f:l;c=v.find(c=>c.id===SR.id)||v.slice().sort((a,b)=>b.price-a.price)[0];
  const lo=Math.min(...v.map(c=>c.price)),hi=Math.max(...v.map(c=>c.price)),ow=l.filter(x9Own).length;el.querySelector('.x9pv').innerHTML=`<b>${x9Nice(b.dataset.mk)}</b><p><span><small>Cars</small>${l.length}</span><span><small>From</small>${fmtCr(lo)}</span>${hi>lo?`<span><small>To</small>${fmtCr(hi)}</span>`:''}<span><small>Owned</small>${ow}</span></p><button class="x9go" data-enter="1">Enter showroom</button>`}
 else{c=BYID[b.dataset.wc];const mk=makerOf(c);el.querySelector('.x9pv').innerHTML=`<b>${c.name}</b><p><span><small>Class</small>${c.cls}</span><span><small>PP</small>${P.pp(c)}</span><span><small>Drive</small>${c.drive}</span><span><small>${x9Own(c)?'Status':'Price'}</small>${x9Own(c)?'Owned':fmtCr(c.price)}</span></p><button class="x9go" data-enter="1">View car</button>`}
 clearTimeout(X9W.t);const go=()=>{SR.id=c.id;SR.mk=makerOf(c);SR.alt=0};if(now)go();else X9W.t=setTimeout(go,170)}
function x9Enter(){const b=X9W.foc;if(!b||b.classList.contains('none'))return;clearTimeout(X9W.t);if(b.dataset.mk){const l=showList().filter(c=>makerOf(c)===b.dataset.mk),f=l.filter(x9Filter),v=f.length?f:l;if(makerOf(BYID[SR.id])!==b.dataset.mk)SR.id=v.slice().sort((a,b)=>b.price-a.price)[0].id;SR.mk=b.dataset.mk}else{SR.id=b.dataset.wc;SR.mk=makerOf(BYID[SR.id])}SR.wall=false;SR.alt=0;P.sfx&&P.sfx('select');renderShow()}
function x9Nav(k){const w=$('x9').querySelector('.x9wall'),bs=$$('[data-mk]:not(.none),[data-wc]',w);if(!bs.length)return;const f=X9W.foc&&X9W.foc.isConnected?X9W.foc:bs[0],r=f.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bd=1e9;
 for(const b of bs){if(b===f)continue;const q=b.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy;let a,o;if(k==='ArrowLeft'){a=-dx;o=Math.abs(dy)}else if(k==='ArrowRight'){a=dx;o=Math.abs(dy)}else if(k==='ArrowUp'){a=-dy;o=Math.abs(dx)}else{a=dy;o=Math.abs(dx)}if(a<4||(/Left|Right/.test(k)&&o>r.height*.5))continue;const d=a+o*2;if(d<bd){bd=d;best=b}}
 if(!best&&/Left|Right/.test(k)){const i=bs.indexOf(f)+(k==='ArrowRight'?1:-1);best=bs[i]}
 if(best){P.sfx&&P.sfx('move');x9Foc(best);best.scrollIntoView({block:'nearest'})}}
function x9Key(e){const k=e.code;if(SR.got){if(k==='Enter'||k==='NumpadEnter'||k==='Space'){e.preventDefault();x9Back()}return}if(SR.wall){if(/^Arrow/.test(k)){e.preventDefault();x9Nav(k)}else if(k==='Enter'||k==='NumpadEnter'){e.preventDefault();x9Enter()}else if(k==='KeyQ'||k==='KeyE'||k==='Tab'){e.preventDefault();X9W.v=X9W.v==='mk'?'all':'mk';P.sfx&&P.sfx('select');x9Wall($('x9'))}return}
 if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();x9Step(k==='ArrowLeft'?-1:1)}else if(k==='ArrowUp'||k==='ArrowDown'||k==='KeyQ'||k==='KeyE'){e.preventDefault();x9TabStep(k==='ArrowUp'||k==='KeyQ'?-1:1)}else if(k==='Enter'||k==='NumpadEnter'){e.preventDefault();const m=$('x9').querySelector('.x9info [data-main]');m&&m.click()}}
function x9Back(){if(SR.got){SR.got=null;P.sfx&&P.sfx('back');renderShow();return true}if(SR.tn9||SR.lv){SR.tn9=false;SR.lv=false;P.sfx&&P.sfx('back');renderShow();return true}if(SR.kind==='brand'&&!SR.wall&&!SR.direct){SR.wall=true;P.sfx&&P.sfx('back');renderShow();return true}return false}
/* what the showroom should show right now, for the frame loop */
function x9View(){const w=SR.wall&&SR.kind==='brand',l=x9Items().filter(c=>c.id!==SR.id),i=Math.max(0,x9Items().findIndex(c=>c.id===SR.id));return{turn:SR.d9||0,held:!!SR.hold9,mk:makerOf(BYID[SR.id]),rest:l.length?[l[i%l.length],l[(i+1)%l.length],l[(i+2)%l.length]].filter((c,k,a)=>a.indexOf(c)===k).map(c=>c.id):[],sign:w?.75:2.3,x:w?.318:SR.got?0:SR.tn9?.02:.13,y:w?0:SR.got?.03:.055,far:w?1.52:SR.got?.9:1}}
function x9Render(){const sh=$('s8show');let el=$('x9');
 sh.classList.remove('gv-grid','gv-fold','gv-car','u3mk','mkl','mkc','lo');
 if(!el){el=document.createElement('div');el.id='x9';el.innerHTML='<div class="x9drag"></div><div class="x9wall"></div><div class="x9pv"></div><div class="x9info"></div><div class="x9dock"><div class="x9tabs"></div><div class="x9row"><button class="x9arw" data-st="-1" aria-label="Previous car"></button><div class="x9strip"></div><button class="x9arw r" data-st="1" aria-label="Next car"></button></div></div><div class="x9ft"></div><div class="x9gt"></div>';sh.appendChild(el);sh.classList.add('x9');
  el.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
   if(q('[data-keep]'))x9Back();else if(q('[data-enter]'))x9Enter();
   else if(b=q('[data-mk],[data-wc]')){if(b.classList.contains('none')){P.sfx&&P.sfx('back');return}x9Foc(b,1);x9Enter()}
   else if(b=q('[data-wv]')){X9W.v=b.dataset.wv;P.sfx&&P.sfx('select');x9Wall(el)}
   else if(q('[data-can]')){X9W.can=!X9W.can;P.sfx&&P.sfx('select');x9Wall(el)}
   else if(b=q('[data-rg]')){X9W.rg=+b.dataset.rg;P.sfx&&P.sfx('select');x9Wall(el)}
   else if(q('[data-nw]')){X9W.nw=!X9W.nw;P.sfx&&P.sfx('select');x9Wall(el)}
   else if(b=q('[data-cl]')){X9W.cls=X9W.cls===b.dataset.cl?'':b.dataset.cl;P.sfx&&P.sfx('select');x9Wall(el)}
   else if(b=q('[data-ms]'))x9TabStep(+b.dataset.ms);
   else if(b=q('[data-st]'))x9Step(+b.dataset.st);else if(b=q('[data-tab]'))x9SetTab(b.dataset.tab);else if(b=q('[data-car]')){if(b.dataset.car!==SR.id)x9Pick(b.dataset.car);else if(SR.kind!=='brand')$('shAct').click()}
   else if(q('[data-main]')){const m=q('[data-main]').dataset.main;if(m==='buyin'){const id=SR.id;openShow('brand',{ret:SR.ret,car:id})}else if(m==='togar'){SR.got=null;const id=SR.id;openShow('garage',{player:0,cap:null,ret:SR.ret});SR.id=id;SR.t9='MINE';renderShow()}else $('shAct').click()}
   else if(q('[data-tune]')){SR.tn9=!SR.tn9;SR.lv=false;P.sfx&&P.sfx('select');renderShow()}
   else if(q('[data-lv]')){SR.lv=!SR.lv;SR.tn9=false;P.sfx&&P.sfx('select');renderShow()}
   else if(b=q('[data-p]'))$$('#shTabs button',root)[+b.dataset.p].click();
   else if(q('[data-a="back"]'))e.stopPropagation(),goBack.s8show()});
  el.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const b=e.target.closest('[data-mk]:not(.none),[data-wc]');if(b&&b!==X9W.foc){P.sfx&&P.sfx('move');x9Foc(b)}});
  el.addEventListener('input',e=>{if(e.target.id==='x9nm')(ST.names=ST.names||[])[SR.player]=e.target.value});
  const st=el.querySelector('.x9strip');st.addEventListener('wheel',e=>{e.preventDefault();st.scrollLeft+=e.deltaY+e.deltaX},{passive:false});
  const dg=el.querySelector('.x9drag');let lx=0,on=0;const up=()=>{on=0;SR.hold9=false};dg.addEventListener('pointerdown',e=>{on=1;SR.hold9=true;lx=e.clientX;dg.setPointerCapture(e.pointerId);e.stopPropagation()});dg.addEventListener('pointermove',e=>{if(!on)return;const d=e.clientX-lx;lx=e.clientX;SR.d9=(SR.d9||0)+d*.008;SR.ang+=d*.01});dg.addEventListener('pointerup',up);dg.addEventListener('pointercancel',up)}
 const sv=P.SV(),car=BYID[SR.id],brand=SR.kind==='brand',wall=brand&&SR.wall,owned=P.owns(car.id,SR.alt),mk=makerOf(car),model=car.name.toUpperCase().startsWith(mk+' ')?car.name.slice(mk.length+1):car.name;
 sh.classList.toggle('x9w',!!wall);const key=(a,b)=>`<span><u>${a}</u>${b}</span>`,ft=el.querySelector('.x9ft');
 sh.classList.toggle('x9got',!!SR.got);if(SR.got){const f=statBars(car,null).bars;el.querySelector('.x9gt').innerHTML=`<small>New in your garage</small><h1>${car.name}</h1><p>${f.slice(0,4).map(b=>`<span><small>${b[0]==='Accel'?'0 to 60':b[0]}</small>${b[2]}</span>`).join('')}</p><div><button class="x9go" data-keep="1">Keep looking</button>${SR.ret==='menu'?'<button class="x9go alt" data-main="togar">Open in Garage</button>':''}</div>`;ft.innerHTML=key('Enter','Keep looking')+key('Drag','Turn the car');return}
 if(wall){sh.classList.remove('x9side','x9liv');ft.innerHTML=key('&larr;&uarr;&darr;&rarr;','Choose')+key('Enter','Open')+key('Q E','Makers / all cars')+`<button data-a="back"><u>Esc</u>Back</button>`;x9Wall(el);return}
 const tn=!brand&&owned?P.tuneGet(car.id,SR.alt):null,sb=statBars(car,tn),act=$('shAct'),off=act.classList.contains('off');
 let main=act.textContent.trim().replace(/ >$/,''),mode='act',note='';if(!brand&&!owned&&!SR.flow&&SR.ret==='menu'&&!car.barn&&!SR.rally&&!SR.trk){main='See it in Brand Central';mode='buyin'}
 if(brand&&owned&&SR.ret==='menu'){main='Open in Garage';mode='togar'}
 if(brand&&!owned){const left=sv.cr-car.price;note=left>=0?`You will have ${fmtCr(left)} left`:`You need ${fmtCr(-left)} more`;main=left>=0?'Buy this car':'Not enough credits'}
 const dis=mode==='act'&&off,lvOk=!brand&&owned&&!!P.LV,ptabs=$$('#shTabs button',root);
 el.querySelector('.x9info').innerHTML=`${brand&&!SR.direct?`<div class="x9nav"><button data-a="back"><i></i>All makers</button><span></span><button data-ms="-1" aria-label="Previous maker"><i></i></button><button data-ms="1" aria-label="Next maker"><i class="r"></i></button></div>`:''}
 <div class="x9mk">${P.LOGO?P.LOGO(mk,40):''}<span>${x9Nice(mk)}</span></div><h1 class="x9nm ${model.length>14?'long':''}">${model}</h1>
 <div class="x9tags"><span><small>Class</small>${car.cls}</span><span><small>PP</small>${P.pp(car)}</span><span><small>Drive</small>${car.drive}</span><span><small>Type</small>${car.type}</span></div>
 ${x9Penta(sb.bars)}
 <div class="x9buy">${SR.flow?`<input id="x9nm" maxlength="12" spellcheck="false" placeholder="Name (P${SR.player+1})" value="${((ST.names||[])[SR.player]||'').replace(/[<>&"]/g,'')}">`:''}
 ${ptabs.length>1?`<div class="x9pl">${ptabs.map((b,i)=>`<button data-p="${i}" class="${i===SR.player?'on':''}">P${i+1}</button>`).join('')}</div>`:''}
 <div class="x9pr">${owned?'<b class="ok">In your garage</b>':car.barn?'<b class="ok">Barn find, not found yet</b>':SR.rally||SR.trk?'<b class="ok">Free to use</b>':`<b>${fmtCr(car.price)}</b>${note?`<small class="${sv.cr<car.price?'no':''}">${note}</small>`:''}`}</div>
 <button class="x9go ${dis?'dis':''}" data-main="${mode}">${main}</button>
 ${!brand&&(owned||lvOk)?`<div class="x9sub">${owned?`<button data-tune="1" class="${SR.tn9?'on':''}">Tuning</button>`:''}${lvOk?`<button data-lv="1" class="${SR.lv?'on':''}">Paint and livery</button>`:''}</div>`:''}</div>`;
 sh.classList.toggle('x9side',!!((SR.tn9||SR.lv)&&!brand&&owned));sh.classList.toggle('x9liv',!!(SR.lv&&lvOk));
 ft.innerHTML=key('&larr;&rarr;','Car')+key('&uarr;&darr;',brand?'Maker':'Category')+(dis?'':key('Enter',brand?(mode==='act'?'Buy':'Garage'):'Select'))+key('Drag','Turn the car')+`<button data-a="back"><u>Esc</u>Back</button>`;
 const tabs=el.querySelector('.x9tabs'),tk=x9Tab();const v=x9Items();tabs.innerHTML=brand?`<b>${x9Nice(mk)}<small>${v.length} car${v.length===1?'':'s'}</small></b>`:x9Tabs().map(([k,n])=>`<button data-tab="${k}" class="${k===tk?'on':''}">${n}</button>`).join('');
 const st=el.querySelector('.x9strip'),ky=SR.kind+'|'+tk+'|'+SR.rally+SR.trk+'|'+v.map(c=>c.id+(x9Own(c)?1:0)).join();
 if(st.dataset.k!==ky){st.dataset.k=ky;st.innerHTML=v.length?v.map(c=>{const o=x9Own(c);return `<button data-car="${c.id}" class="x9c ${o||brand||SR.rally||SR.trk?'':'no'}">${x9Cv(c)}<b>${c.name.toUpperCase().startsWith(makerOf(c)+' ')&&brand?c.name.slice(mk.length+1):c.name}</b><small><i>${c.cls}</i>${o?'<u>Owned</u>':!brand&&c.off?'Class cap':!brand&&(SR.rally||SR.trk)?'Free to use':c.barn?'Not found':`<span class="${c.price>sv.cr?'hi':''}">${fmtCr(c.price)}</span>`}</small></button>`}).join(''):'<p>No cars here yet. Buy one in Brand Central.</p>';x9Thumbs(st)}
 $$('.x9c',st).forEach(b=>b.classList.toggle('on',b.dataset.car===SR.id));
 const on=st.querySelector('.x9c.on');if(on)st.scrollTo({left:on.offsetLeft-st.clientWidth/2+on.clientWidth/2,behavior:'smooth'});
 const onT=tabs.querySelector('.on');if(onT)tabs.scrollLeft=onT.offsetLeft-tabs.clientWidth/2+onT.clientWidth/2}
{const X='html body#pg#pg#pg#pg #s8show.x9',s=document.createElement('style');s.textContent=`
${X}{background:none!important}
${X}>*:not(#x9):not(#shFlash):not(#shFade){display:none!important}
${X} #x9{position:absolute;inset:var(--tb) 0 0 0;font-family:var(--gt);color:#f2f4f7;pointer-events:none;z-index:5;display:block;font-variant-numeric:tabular-nums;font-size:clamp(11px,1.55vh,15px)}
${X} #x9::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#05070ae0,#05070a90 17vh,#05070a00 34vh)}${X}.x9w #x9::before{background:linear-gradient(90deg,#05070ac8 46%,#05070a00 72%),linear-gradient(0deg,#05070ae0,#05070a60 26vh,#05070a00 42vh)}
${X} #x9 .x9drag{position:absolute;inset:0;pointer-events:auto;z-index:0;touch-action:none;cursor:grab}${X} #x9 .x9drag:active{cursor:grabbing}
${X} #x9 button{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:auto;font-family:var(--gt)}
${X} #x9 small{font-size:.8em;color:#9aa4b3;font-weight:400}
/* left sheet */
${X} #x9 .x9info{position:absolute;z-index:2;left:var(--px);top:3vh;bottom:6.4vh;width:clamp(270px,23vw,400px);display:flex;flex-direction:column;min-height:0;padding:2.2vh 1.4vw 2vh;background:linear-gradient(180deg,#12161cd9,#0b0e13d9);border:1px solid #ffffff1f;border-top-color:#ffffff40;box-shadow:0 20px 50px #0007}
${X} #x9 .x9nav{display:flex;align-items:center;gap:4px;margin:-.6vh 0 1.8vh;padding-bottom:1.2vh;border-bottom:1px solid #ffffff1a;color:#c3cbd7}${X} #x9 .x9nav span{flex:1}
${X} #x9 .x9nav button{display:flex;align-items:center;gap:9px;padding:6px 8px 6px 0;transition:color .15s}${X} #x9 .x9nav button+button{padding:6px 10px}${X} #x9 .x9nav button:hover{color:#fff}
${X} #x9 .x9nav i,${X} #x9 .x9arw::before{content:"";width:8px;height:8px;border:solid currentColor;border-width:0 0 1.6px 1.6px;transform:rotate(45deg);display:block}${X} #x9 .x9nav i.r,${X} #x9 .x9arw.r::before{transform:rotate(225deg)}
${X} #x9 .x9mk{display:flex;align-items:center;gap:12px;font-size:1.05em;font-weight:500;color:#c3cbd7}
${X} #x9 .x9mk svg,${X} #x9 .x9mk img{height:clamp(20px,3.6vh,36px)!important;width:auto;max-width:70px;object-fit:contain;color:#fff}${X} #x9 .x9mk .mklogo.img{width:auto!important;height:auto!important}
${X} #x9 .x9nm{all:unset;display:block;margin:1vh 0 1.6vh;font:300 clamp(24px,4.4vh,44px)/1.06 var(--gt);letter-spacing:-.015em;color:#fff}${X} #x9 .x9nm.long{font-size:clamp(18px,2.9vh,30px)}
${X} #x9 .x9tags{display:flex;gap:1.3vw;padding:0 0 1.5vh;border-bottom:1px solid #ffffff1a}${X} #x9 .x9tags span{font-size:1.1em;font-weight:500;white-space:nowrap}${X} #x9 .x9tags small{display:block;margin-bottom:3px;font-size:.72em}
${X} #x9 svg.x9pn{width:100%;flex:1 1 auto;min-height:0;max-height:46vh;margin:1.6vh 0;overflow:visible}
${X} #x9 .x9pn .g{fill:none;stroke:#ffffff1f;stroke-width:1}${X} #x9 .x9pn .o{stroke:#ffffff5c;fill:#ffffff08}${X} #x9 .x9pn .s{fill:none;stroke:#c3cbd7;stroke-width:1.1;stroke-dasharray:3 3}
${X} #x9 .x9pn .f{fill:#2f9fe859;stroke:#7cc8ff;stroke-width:1.8;stroke-linejoin:round}${X} #x9 .x9pn circle{fill:#fff}${X} #x9 .x9pn .v{transform-origin:150px 142px;animation:x9pn .5s cubic-bezier(.2,.85,.25,1)}@keyframes x9pn{from{transform:scale(.2);opacity:0}}
${X} #x9 .x9pn text{font:400 11.5px var(--gt);fill:#aeb7c4}${X} #x9 .x9pn .n{font:600 15px var(--gt);fill:#fff}${X} #x9 .x9pn .up{fill:#7ee2a0;font-size:10px}${X} #x9 .x9pn .dn{fill:#ff9a8c;font-size:10px}
${X} #x9 .x9buy{margin-top:auto;padding-top:1.4vh;flex:none}
${X} #x9 .x9pr{display:flex;flex-direction:column;gap:5px;margin-bottom:1.5vh}${X} #x9 .x9pr b{font:300 clamp(20px,3.5vh,34px)/1 var(--gt);letter-spacing:-.01em}${X} #x9 .x9pr b.ok{font-size:clamp(14px,2.1vh,20px);font-weight:400}${X} #x9 .x9pr small{font-size:.92em}${X} #x9 .x9pr small.no{color:#ffab9e}
${X} #x9 input{pointer-events:auto;width:100%;box-sizing:border-box;background:#0006;border:1px solid #ffffff2e;color:#fff;font:400 15px var(--gt);padding:10px 12px;margin-bottom:10px;outline:0}${X} #x9 input:focus{border-color:var(--A2)}
${X} #x9 .x9pl{display:flex;gap:1px;margin-bottom:12px;background:#ffffff14}${X} #x9 .x9pl button{flex:1;padding:8px 0;text-align:center;font-weight:500;color:#c3cbd7}${X} #x9 .x9pl button.on{background:linear-gradient(180deg,#fbfcfd,#ced5de);color:#0d1116}
${X} #x9 .x9go{position:relative;display:flex;align-items:center;justify-content:space-between;width:100%;padding:1.75vh 20px 1.75vh 24px;font:600 clamp(13px,2vh,19px)/1 var(--gt);letter-spacing:-.005em;color:#0c1016;background:linear-gradient(180deg,#fff 0,#eef1f5 46%,#dde3ea 50%,#b9c3cf 100%);clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);transition:filter .15s,padding .2s cubic-bezier(.2,.8,.2,1)}
${X} #x9 .x9go::before{content:"";position:absolute;left:0;top:0;bottom:0;width:15px;background:linear-gradient(180deg,#8ed0ff,#2f9fe8);clip-path:polygon(10px 0,100% 0,5px 100%,0 100%)}${X} #x9 .x9go::after{content:"";width:8px;height:8px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(45deg);transition:transform .2s}
${X} #x9 .x9go:hover{filter:brightness(1.07);padding-left:30px}${X} #x9 .x9go:hover::after{transform:translateX(4px) rotate(45deg)}${X} #x9 .x9go:active{filter:brightness(.88)}${X} #x9 .x9go.dis{background:#ffffff17;color:#98a2b1;pointer-events:none}${X} #x9 .x9go.dis::before{background:#ffffff2e}${X} #x9 .x9go.dis::after{display:none}
${X} #x9 .x9sub{display:flex;gap:2px;margin-top:8px}${X} #x9 .x9sub button{flex:1;text-align:center;padding:1.25vh 8px;font-weight:500;color:#dfe5ed;background:#ffffff17;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);transition:background .15s}${X} #x9 .x9sub button:hover{background:#ffffff33;color:#fff}${X} #x9 .x9sub button.on{background:linear-gradient(180deg,#fbfcfd,#ced5de);color:#0d1116}
/* bottom strip */
${X} #x9 .x9dock{position:absolute;z-index:2;left:calc(var(--px) + clamp(270px,23vw,400px) + 1.6vw);right:var(--px);bottom:6.4vh}
${X} #x9 .x9tabs{display:flex;gap:1.7vw;overflow:hidden;white-space:nowrap;pointer-events:auto;padding:0 2px;border-bottom:1px solid #ffffff26}
${X} #x9 .x9tabs button{flex:none;padding:9px 0 10px;font-size:1.08em;font-weight:500;color:#aeb7c4;border-bottom:2px solid transparent;transition:color .15s;text-shadow:0 1px 4px #000}${X} #x9 .x9tabs button:hover{color:#fff}${X} #x9 .x9tabs button.on{color:#fff;border-color:var(--A2)}
${X} #x9 .x9tabs>b{padding:9px 0 10px;font-weight:500;font-size:1.08em;text-shadow:0 1px 4px #000}${X} #x9 .x9tabs>b small{margin-left:10px;font-size:.9em;color:#c3cbd7}
${X} #x9 .x9row{position:relative;margin-top:10px}${X} #x9 .x9arw{position:absolute;z-index:3;top:0;bottom:0;left:-34px;width:30px;display:grid;place-items:center;color:#c3cbd7}${X} #x9 .x9arw.r{left:auto;right:-34px}${X} #x9 .x9arw::before{width:12px;height:12px}${X} #x9 .x9arw:hover{color:#fff}
${X} #x9 .x9strip{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;pointer-events:auto;position:relative}${X} #x9 .x9strip::-webkit-scrollbar{display:none}${X} #x9 p{margin:0;color:#c3cbd7;padding:24px 2px}
${X} #x9 .x9c{flex:none;width:clamp(124px,12.4vw,212px);display:flex;flex-direction:column;background:linear-gradient(180deg,#12161cd0,#0b0e13d8);border:1px solid #ffffff1c;padding:0 11px 9px;overflow:hidden;transition:background .15s,border-color .15s}
${X} #x9 .x9c canvas{width:100%;height:auto;margin:-4px 0 -6px;transform:scale(1.22);transform-origin:50% 56%}${X} #x9 .x9c.no canvas{opacity:.55;filter:saturate(.35)}
${X} #x9 .x9c b{font-weight:500;font-size:.95em;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative}
${X} #x9 .x9c small{display:flex;gap:8px;align-items:center;margin-top:5px;font-size:.88em;color:#c3cbd7}${X} #x9 .x9c small i{font-style:normal;font-weight:600;font-size:.9em;color:#fff;border:1px solid #ffffff4d;padding:1px 5px}${X} #x9 .x9c small u{text-decoration:none;color:#8fd0a6}${X} #x9 .x9c small .hi{color:#8f99a8}
${X} #x9 .x9c:hover{background:linear-gradient(180deg,#242b35e6,#171c23e6);border-color:#ffffff4d}
${X} #x9 .x9c.on{background:linear-gradient(180deg,#39424fe8,#20262fe8);border-color:#fff;box-shadow:inset 0 -2px 0 var(--A2)!important}
/* footer hints */
${X} #x9 .x9ft{position:absolute;z-index:4;left:var(--px);right:var(--px);bottom:0;height:5.4vh;display:flex;align-items:center;gap:2vw;color:#aeb7c4;font-size:.92em;text-shadow:0 1px 3px #000}
${X} #x9 .x9ft u{display:inline-block;text-decoration:none;color:#e8ecf2;border:1px solid #ffffff3d;padding:2px 7px;margin-right:8px;font-size:.9em}${X} #x9 .x9ft button{margin-left:auto;padding:4px 0}${X} #x9 .x9ft button:hover{color:#fff}
/* the wall */
${X} #x9 .x9wall,${X} #x9 .x9pv{display:none}${X}.x9w #x9 .x9info,${X}.x9w #x9 .x9dock{display:none}
${X}.x9w #x9 .x9wall{display:flex;flex-direction:column;position:absolute;z-index:2;left:var(--px);top:3vh;bottom:6.4vh;width:57vw;pointer-events:auto;min-height:0}
${X} #x9 .x9wh{display:flex;align-items:center;gap:1.6vw;margin-bottom:1.8vh;flex:none;white-space:nowrap}${X} #x9 .x9wh h1{all:unset;font:300 clamp(20px,3.5vh,36px)/1 var(--gt);letter-spacing:-.015em;text-shadow:0 1px 8px #0008}
${X} #x9 .x9seg{display:flex;gap:2px}${X} #x9 .x9seg button{padding:1vh 1.5vw;font-weight:500;color:#c3cbd7;background:#0b0e13c8;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);transition:background .15s,color .15s}${X} #x9 .x9seg button:hover{color:#fff;background:#2a323df0}${X} #x9 .x9seg button.on{background:linear-gradient(180deg,#fbfcfd,#ced5de);color:#0d1116}
${X} #x9 .x9flt{margin-left:auto;display:flex;align-items:center;gap:2px}${X} #x9 .x9flt span{width:.7vw}${X} #x9 .x9flt button{padding:1vh 1.1vw;color:#c3cbd7;background:#0b0e13c8;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);transition:background .15s,color .15s}${X} #x9 .x9flt button:hover{color:#fff;background:#2a323df0}${X} #x9 .x9flt button.on{color:#fff;background:linear-gradient(180deg,#3fa4ea,#1f78c4)}${X} #x9 .x9flt .sq{width:4.6vh;padding:1vh 0;text-align:center;font-weight:600}
${X} #x9 .x9rgs{display:flex;gap:1.7vw;margin:0 0 1.6vh;border-bottom:1px solid #ffffff26}${X} #x9 .x9rgs button{padding:.9vh 0 1.1vh;font-weight:500;color:#aeb7c4;border-bottom:2px solid transparent;margin-bottom:-1px;text-shadow:0 1px 4px #000;transition:color .15s}${X} #x9 .x9rgs button:hover{color:#fff}${X} #x9 .x9rgs button.on{color:#fff;border-color:var(--A2)}
${X} #x9 .x9mks{flex:1;min-height:0;display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:minmax(0,1fr);gap:4px}
${X} #x9 .x9mks button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9vh;padding:1vh 6px .9vh;background:linear-gradient(180deg,#161b22d9,#0b0e13e0);box-shadow:inset 0 1px 0 #ffffff1c;transition:background .15s,box-shadow .15s,opacity .2s}
${X} #x9 .x9mks .lg{background:radial-gradient(closest-side,#ffffff21,#ffffff00);flex:1;min-height:0;width:100%;display:grid;place-items:center;transition:transform .2s cubic-bezier(.2,.8,.2,1)}${X} #x9 .x9mks .mklogo{height:5.6vh!important;width:auto!important;max-width:78%;color:#eef1f5;object-fit:contain;display:block;filter:brightness(1.25)}${X} #x9 .x9mks .mklogo.img{display:grid;place-items:center}${X} #x9 .x9mks .mklogo.img img{max-height:5.6vh;max-width:min(100%,6vw);height:auto;width:auto;object-fit:contain;display:block}
${X} #x9 .x9mks b{font-weight:500;font-size:.88em;line-height:1.1;white-space:nowrap;color:#aeb7c4;transition:color .15s}${X} #x9 .x9mks em{position:absolute;right:7px;top:7px;font:600 .74em/1 var(--gt);color:#8fd0a6}${X} #x9 .x9mks em::before{content:"";display:inline-block;width:6px;height:3px;border:solid currentColor;border-width:0 0 1.5px 1.5px;transform:rotate(-45deg);margin:0 4px 2px 0}
${X} #x9 .x9mks button.far{opacity:.28}${X} #x9 .x9mks button.none{opacity:.2;cursor:default}${X} #x9 .x9mks button.on{opacity:1;z-index:2;background:linear-gradient(180deg,#485363f5,#232a34f5);box-shadow:inset 0 0 0 1px #ffffffd0,inset 0 -3px 0 var(--A2),0 10px 26px #000a}${X} #x9 .x9mks button.on .lg{transform:scale(1.1)}${X} #x9 .x9mks button.on b{color:#fff}
${X} #x9 .x9all{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:max-content;gap:6px;align-content:start;scrollbar-width:thin;scrollbar-color:#ffffff40 transparent;padding-right:6px}${X} #x9 .x9all .x9c{width:auto;min-height:0;overflow:hidden}${X} #x9 .x9all canvas{aspect-ratio:336/200}
${X}.x9w #x9 .x9pv{display:block;position:absolute;z-index:2;right:var(--px);width:27vw;bottom:8vh}${X} #x9 .x9pv>b{display:block;font:300 clamp(20px,3.7vh,38px)/1.1 var(--gt);letter-spacing:-.015em;text-shadow:0 2px 10px #000a}
${X} #x9 .x9pv p{display:flex;gap:1.5vw;padding:1.3vh 0 1.9vh;font-size:1.1em;font-weight:500;color:#fff;text-shadow:0 1px 6px #000c}${X} #x9 .x9pv p small{display:block;margin-bottom:3px;font-size:.76em;color:#c3cbd7}
${X} #x9 .x9gt{display:none}${X}.x9got #x9 .x9info,${X}.x9got #x9 .x9dock,${X}.x9got #x9 .x9wall,${X}.x9got #x9 .x9pv{display:none}
${X}.x9got #x9 .x9gt{display:flex;flex-direction:column;align-items:center;position:absolute;z-index:3;left:0;right:0;bottom:0;padding:9vh 0 8vh;background:linear-gradient(0deg,#05070af0,#05070ab0 55%,#05070a00);animation:x9up .7s cubic-bezier(.2,.8,.2,1)}@keyframes x9up{from{opacity:0;transform:translateY(24px)}}
${X} #x9 .x9gt>small{font-size:1.05em;color:var(--A2)}${X} #x9 .x9gt h1{all:unset;font:300 clamp(28px,6vh,62px)/1.15 var(--gt);letter-spacing:-.02em}${X} #x9 .x9gt p{display:flex;gap:3vw;padding:1.4vh 0 2.6vh;font-size:1.3em;font-weight:500;color:#fff}${X} #x9 .x9gt p small{display:block;margin-bottom:4px;font-size:.66em}
${X} #x9 .x9gt div{display:flex;gap:10px}${X} #x9 .x9gt .x9go{width:210px}${X} #x9 .x9go.alt{background:#ffffff24;color:#fff}
/* tuning and livery sheet on the right */
${X}.x9side>#shStat#shStat#shStat#shStat#shStat{display:block!important;position:absolute!important;right:var(--px)!important;left:auto!important;top:calc(var(--tb) + 3vh)!important;bottom:auto!important;max-height:60vh!important;overflow:auto!important;width:clamp(300px,25vw,430px)!important;z-index:6;padding:2vh 1.3vw!important;box-sizing:border-box;background:linear-gradient(180deg,#12161ce6,#0b0e13e6)!important;border:1px solid #ffffff1f!important;border-top-color:#ffffff40!important;box-shadow:0 20px 50px #0007!important;scrollbar-width:none;font-family:var(--gt)!important}
${X}.x9side:not(.x9liv)>#shStat>*:not(.tune){display:none!important}
`;document.head.appendChild(s)}
function renderShow(){SR.alt=0;x9Fix();try{const c0=BYID[SR.id],mk=$('shMk');if(mk&&c0){const m0=makerOf(c0);mk.innerHTML=(P.LOGO?P.LOGO(m0,76):'')+'<b>'+m0+'</b><span>'+c0.name.slice(m0.length).trim()+'</span><div class="cl"><i>CLASS '+c0.cls+'</i><i>'+(c0.type||'')+'</i></div>'}}catch(e){}{const sh=$('s8show');sh.classList.toggle('gtb',SR.kind==='brand');if(SR.kind!=='brand')sh.classList.remove('lo')}{const sh=$('s8show');sh.classList.toggle('gtb',SR.kind==='brand');if(SR.kind!=='brand')sh.classList.remove('lo')}const kind=SR.kind,sv=P.SV(),list=showList(),car=BYID[SR.id],owned=P.owns(car.id,0),ownAlt=P.owns(car.id,1);
 $('shTitle').innerHTML=kind==='garage'?(SR.rally?'RALLY <em>GARAGE</em>':SR.trk?'TRACK <em>GARAGE</em>':'YOUR <em>GARAGE</em>'):'BRAND <em>CENTRAL</em>';$('shSub').textContent=kind==='garage'?(SR.flow?(D[ST.track].name+' · '+(Math.round(tr(ST.track).L)*(ST.rlaps||1)/1000).toFixed(1)+' km · '+(ST.rlaps||1)+' lap'+((ST.rlaps||1)>1?'s':'')+' · '+((P.WX[ST.wx||'clear']||{n:'CLEAR'}).n)+' · '+((P.TOD[effTod()]||{n:''}).n)+' · '+ST.players+' driver'+(ST.players>1?'s':'')):RGOWN()?'Your own cars / buy more in Brand Central':SR.trk?'Circuit cars only / free to use':SR.rally?'Rally-spec all-wheel-drive cars with gravel tyres / free to use':(SR.cap?'Class '+SR.cap+' and below':'')):'Buy cars';
 const RG=(SR.rally||SR.trk)&&kind==='garage',dc=c=>RG?(SR.trk?c.tdiv:c.rdiv):c.cat,cats=RG?(SR.trk?['PRO','CLUB','OWNED']:['WRC','CASUAL','OWNED']):['ALL',...(P.CATS||[]),...(kind==='brand'?['OWNED']:[])],regOwn=SORTED.filter(c=>!c.rallyOnly&&!c.trackOnly&&(sv.owned[c.id]||0)>0).length,cnt=k=>RG&&k==='OWNED'?regOwn:list.filter(c=>k==='ALL'||(k==='OWNED'?(sv.owned[c.id]||0)>0:dc(c)===k)).length;
 if(!cats.includes(SR.cat))SR.cat=cats[0];
 const vis=list.filter(c=>SR.cat==='ALL'||(SR.cat==='OWNED'?(sv.owned[c.id]||0)>0:dc(c)===SR.cat));
const secMode=true;let h='',last=null;
 if(kind==='brand'){h=brandHTML(list,sv)}
 else if(CARDS()){h=cardsHTML(list,sv)}
 else if(secMode&&!SR.sec){h='<div class="secs">'+cats.filter(k=>k!=='ALL'&&cnt(k)).concat(RG?[]:['ALL']).map(k=>{const v=list.filter(c=>k==='ALL'||(k==='OWNED'?(sv.owned[c.id]||0)>0:dc(c)===k));const lo=Math.min(...v.map(c=>c.price));if(RG&&k==='OWNED')return `<button class="sect own" data-cat="OWNED"><svg viewBox="0 0 64 48" width="64" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h20l5 6h31v28H4z"/></svg><b>OWNED</b><small>${regOwn} car${regOwn===1?'':'s'} &middot; your garage</small></button>`;return `<button class="sect" data-cat="${k}"><svg viewBox="0 0 64 48" width="64" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h20l5 6h31v28H4z"/></svg><b>${k==='ALL'?'ALL CARS':k}</b><small>${v.length} cars${kind==='brand'&&k!=='OWNED'?' &middot; from '+fmtCr(lo):''}</small></button>`}).join('')+'</div>'}
 else{
  if(secMode)h+=`<button class="secback" data-back="1"><span>&lsaquo; SECTIONS</span><i>${SR.cat==='ALL'?'ALL CARS':SR.cat} &middot; ${vis.length}</i></button>`;
  else h+='<div class="cats">'+cats.filter(k=>cnt(k)||k==='ALL').map(k=>`<button class="${k===SR.cat?'sel':''}" data-cat="${k}">${k==='ALL'?'ALL':k==='OWNED'?'OWNED':k}<i>${cnt(k)}</i></button>`).join('')+'</div>';
  for(const c of vis){if(c.cls!==last){last=c.cls;h+=`<div class="ch"><span class="cls ${c.cls}">${c.cls}</span> &nbsp;Class ${c.cls}</div>`}const o=(sv.owned[c.id]||0)>0;
   h+=`<div class="ci ${c.id===SR.id?'sel':''} ${c.off?'off':''}" data-id="${c.id}"><b>${c.name}</b><small>${kind==='brand'?(o?'Owned':fmtCr(c.price)):(c.off?'Class cap':c.type)}</small></div>`}}
 $('shList').innerHTML=h;{const sh=$('s8show'),bm=kind==='brand';sh.classList.toggle('mkl',bm&&!SR.mk);sh.classList.toggle('mkc',bm&&!!SR.mk);if(bm){$$('#shList .mk',root).forEach(e=>e.onclick=()=>{SR.mk=e.dataset.mk;const v=list.filter(c=>makerOf(c)===SR.mk).sort((a,b)=>P.pp(BYID[a.id])-P.pp(BYID[b.id])||a.price-b.price);const f=v.find(c=>!((sv.owned[c.id]||0)>0))||v[0];SR.id=f.id;SR.alt=0;P.sfx&&P.sfx('select');fadeTo(()=>renderShow())});brandStrip(list,sv)}}
 $('shList').classList.toggle('cards',CARDS());$('s8show').classList.toggle('gv-grid',inGrid()||RGFOLD());$('s8show').classList.toggle('gv-fold',RGFOLD());$('s8show').classList.toggle('gv-car',inCar());if(inCar()){const o=SR.order||[];$('shPos').textContent=(o.indexOf(SR.id)+1)+' / '+o.length}if(CARDS())bindCards(list);$$('#shList .cats button',root).forEach(b=>b.onclick=()=>{SR.cat=b.dataset.cat;const v=list.filter(c=>SR.cat==='ALL'||(SR.cat==='OWNED'?(sv.owned[c.id]||0)>0:dc(c)===SR.cat));if(v.length&&!v.some(c=>c.id===SR.id)){SR.id=v[0].id;SR.alt=0}P.sfx('select');renderShow();$('shList').scrollTop=0});$$('#shList .ci',root).forEach(e=>e.onclick=()=>{SR.id=e.dataset.id;if(!P.owns(SR.id,SR.alt))SR.alt=0;renderShow()});
 $$('#shList .sect',root).forEach(b=>b.onclick=()=>{SR.cat=b.dataset.cat;SR.sec=1;if(RGSEC()){const o=showList().find(c=>!c.lk&&!c.off);if(o){SR.id=o.id;SR.alt=0}SR.view='grid';P.sfx('select');renderShow();$('shList').scrollTop=0;return}const v=list.filter(c=>SR.cat==='ALL'||(SR.cat==='OWNED'?(sv.owned[c.id]||0)>0:dc(c)===SR.cat));if(v.length&&!v.some(c=>c.id===SR.id)){SR.id=v[0].id;SR.alt=0}P.sfx('select');renderShow();$('shList').scrollTop=0});
 $$('#shList .secback',root).forEach(b=>b.onclick=()=>{SR.sec=0;SR.view='grid';P.sfx('select');renderShow();$('shList').scrollTop=0});
 const sel=$$('#shList .ci.sel',root)[0];if(sel)sel.scrollIntoView({block:'nearest'});
 const tn=kind==='garage'&&owned?P.tuneGet(car.id,SR.alt):null,sb=statBars(car,tn),bars=sb.bars,gt=sb.gt;
 $('shStat').innerHTML=`<div class="nm">${car.name}${SR.alt?' <span style="color:var(--ac2);font-size:.6em">ALT</span>':''}</div><div class="tp">${car.type} &middot; ${car.drive}</div>${SR.flow?`<input id="shNm" class="nmi" maxlength="12" spellcheck="false" placeholder="Name (P${SR.player+1})" value="${((ST.names||[])[SR.player]||'').replace(/[<>&"]/g,'')}">`:''}
 <div class="pp"><small>Perf.<br>points</small><b>${P.pp(car)}</b><span class="cls ${car.cls}">${car.cls}</span></div>
 ${bars.map(barHTML).join('')}
 ${fxBoth(car)}
 <div class="gears9" style="grid-template-columns:repeat(${gt.length<=6?3:gt.length<=8?4:5},1fr)">${gt.map((v,i)=>`<div><small>GEAR ${i+1}</small>${Math.round(v)}</div>`).join('')}</div>
 <div class="spec">${kind==='brand'?'Price<b>'+fmtCr(car.price)+'</b>':'Status<b>'+(owned?'Owned':'Not owned')+'</b>'}</div>${kind==='garage'&&owned?tuneHTML(car):'<div class="photos" id="shPhotos"></div>'}`;
 if(kind==='garage'&&owned){$$('#shStat .tr button',root).forEach(b=>b.onclick=()=>{const k=b.dataset.k;P._tuneMsg='';const okT=P.tuneSet(car.id,SR.alt,k,P.tuneGet(car.id,SR.alt)[k]+ +b.dataset.d);P.sfx(okT?'select':'back');renderShow()});$('tuReset').onclick=()=>{P.tuneReset(car.id,SR.alt);P.sfx('select');renderShow()}}
 const lvb=$('shLv');const lvOk=kind==='garage'&&owned&&P.owns(car.id,SR.alt)&&!!P.LV;lvb.style.display=lvOk?'':'none';if(!lvOk)SR.lv=false;lvb.querySelector('span').textContent=SR.lv?'Stats':'Livery';lvb.onclick=()=>{SR.lv=!SR.lv;P.sfx('select');renderShow()};
 if(SR.lv&&lvOk)P.LV.panel($('shStat'),SR);
 lastPhotoKey='';
 const m0=P.modelOf(car.id,0),m1=P.modelOf(car.id,1);
 $('shSw').innerHTML='';$('shSw').style.display='none';
 $$('#shSw .swb',root).forEach(e=>e.onclick=()=>{SR.alt=+e.dataset.alt;renderShow()});
 let tabs='';if(kind==='garage'&&SR.ret==='s8setup'&&ST.mode!=='ta'){for(let p=0;p<ST.players;p++)tabs+=`<button class="btn sm ${p===SR.player?'sel':''}" data-p="${p}"><span>P${p+1}</span></button>`}
 $('shTabs').innerHTML=tabs;$$('#shTabs button',root).forEach(b=>b.onclick=()=>{SR.player=+b.dataset.p;const s=SR.rally?P.rallySel(SR.player):SR.trk?P.trackSel(SR.player):sv.sel[SR.player];if(P.owns(s.id,s.alt)){SR.id=s.id;SR.alt=s.alt}renderShow()});
 const act=$('shAct');const altOwn=SR.alt?ownAlt:owned;act.classList.remove('off');
 if(kind==='brand'){const price=SR.alt?car.altPrice:car.price;
  if(altOwn){act.innerHTML='<span>Owned</span>';act.classList.add('off')}
  else if(SR.alt&&!owned){act.innerHTML='<span>Buy car first</span>';act.classList.add('off')}
  else{act.innerHTML='<span>Buy '+fmtCr(price)+'</span>';if(sv.cr<price){act.classList.add('off');act.innerHTML='<span>Need '+fmtCr(price-sv.cr)+' more</span>'}}}
 else{const off=(list.find(c=>c.id===car.id)||{off:true}).off;act.classList.toggle('off',off||!altOwn);act.innerHTML='<span>'+(off?'Class cap':altOwn?(SR.flow?(SR.player<ST.players-1?'Next driver >':(SR.trk?'Start race':'Start stage')):'Select'):'Locked')+'</span>'}
 $$('.crv',root).forEach(e=>e.textContent=fmtCr(sv.cr));x9Render()}
$('shCars').onclick=()=>$('s8show').classList.toggle('lo');$('shCars').onclick=()=>$('s8show').classList.toggle('lo');$('shPrev').onclick=()=>flipCar(-1);$('shNext').onclick=()=>flipCar(1);
$('shStat').addEventListener('input',e=>{if(e.target.id==='shNm'){(ST.names=ST.names||[])[SR.player]=e.target.value;}});
$('shAct').onclick=()=>{const car=BYID[SR.id];
 if(SR.kind==='brand'){if(P.buy(car.id,SR.alt)){P.sfx('buy');renderShow();buyShowcase(car)}}
 else{const it=showList().find(c=>c.id===car.id);if(!it||it.off||!P.owns(car.id,SR.alt))return;if(SR.rally){const sv=P.SV();(sv.rsel=sv.rsel||[])[SR.player]={id:car.id,alt:SR.alt?1:0};P.save()}else if(SR.trk){const sv=P.SV();(sv.tsel=sv.tsel||[])[SR.player]={id:car.id,alt:SR.alt?1:0};P.save()}else P.setSel(SR.player,car.id,SR.alt);P.sfx('select');
  if(SR.flow){if(SR.player<ST.players-1){openShow('garage',{player:SR.player+1,cap:null,ret:'s8setup',rally:SR.rally,track:SR.trk,flow:true});return}ST.rstep=2;$('suGo').click();ST.rstep=1;return}
  leaveShow();}};
(function(){const el=$('s8show');let lx=0;el.addEventListener('pointerdown',e=>{/* the new screen turns the car by itself (.x9drag); grabbing the pointer here ate every button press on it */if(el.classList.contains('x9')||e.target.closest('button,input,.lst,.stat,.bot,.hdr,.gtstrip,.gtmk'))return;SR.drag=true;lx=e.clientX;el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(!SR.drag)return;const d=e.clientX-lx;lx=e.clientX;SR.ang+=d*.01;SR.vel=d*.5});el.addEventListener('pointerup',()=>{SR.drag=false});el.addEventListener('pointercancel',()=>{SR.drag=false})})();

/* ================= RESULTS ================= */
/* ---------- leaderboard: podium + full table with best lap, driver, car and a title for each driver ---------- */
const lbEsc=t=>String(t==null?'':t).replace(/[<>&"]/g,'');
P.lbTitles=(rows,mode)=>{const T=rows.map(()=>[]);let fi=-1,fb=1e9;rows.forEach((r,i)=>{if(r.best!=null&&r.best<fb){fb=r.best;fi=i}});
 if(mode==='cutup'){rows.forEach((r,i)=>{if(i===0)T[i].push('TOP SCORER');else if(i<3)T[i].push('PODIUM')});let bc=-1,bi=-1;rows.forEach((r,i)=>{if((r.combo||0)>bc){bc=r.combo||0;bi=i}});if(bi>=0&&bc>=3)T[bi].push('COMBO MASTER');rows.forEach((r,i)=>{if(r.crashes===0)T[i].push('CLEAN DRIVER')});return T}
 rows.forEach((r,i)=>{if(r.place===1)T[i].push(mode==='elim'?'LAST ONE STANDING':'WINNER');else if(r.place<=3&&r.time!=null)T[i].push('PODIUM');else if(r.time!=null)T[i].push('FINISHER')});
 if(fi>=0&&rows.length>1)T[fi].push('FASTEST LAP');else if(fi>=0&&rows.length===1)T[fi].push('BEST LAP');
 rows.forEach((r,i)=>{if(r.medal!=null&&r.medal>=0&&P.MEDALS[r.medal])T[i].push(P.MEDALS[r.medal].n+' MEDAL')});return T};
P.lbHTML=(rows,o)=>{o=o||{};const mode=o.mode||'race',cut=mode==='cutup';let fi=-1,fb=1e9;rows.forEach((r,i)=>{if(r.best!=null&&r.best<fb){fb=r.best;fi=i}});
 /* minimal standings, the same in every mode: position, driver (car underneath), best lap, time. No chips, no colour blocks; the player's row is the bright one */
 /* cut-up rows can carry their stats as [label, value] pairs: each gets its own column instead of one wrapped line under the score */
 const st=cut&&rows.length&&rows[0].stats?rows[0].stats:null;
 let h='<div class="lb lbm'+(cut?' cut':'')+(st?' st" style="--n:'+st.length:'')+'"><div class="lbmh"><span>POS</span><span>DRIVER</span>'+(st?st.map(x=>'<span class="r">'+lbEsc(x[0])+'</span>').join(''):'')+(cut?'<span class="r">SCORE</span>':'<span class="r">BEST</span><span class="r">TIME</span>')+'</div>'+rows.map((r,i)=>{
  const fl=i===fi&&rows.length>1;
  return `<div class="lbmr${r.human?' me':''}" style="--i:${i}"><b>${r.place}</b><span class="n"><i>${lbEsc(r.name)}${r.loan?' (loaner)':''}</i><small>${lbEsc(r.car)}</small></span>`+(cut?(st?(r.stats||[]).map(x=>`<span class="r">${lbEsc(x[1])}</span>`).join(''):'')+`<strong class="r">${(r.score||0).toLocaleString('en-US')}${r.extra&&!st?`<small>${lbEsc(r.extra)}</small>`:''}</strong>`:`<span class="r${fl?' fl':''}">${r.best!=null?fmtT(r.best):'--'}</span><strong class="r">${r.time!=null?fmtT(r.time):(r.txt?lbEsc(r.txt):(r.lapsDown?'+'+r.lapsDown+' lap':'--'))}${r.gap?`<small>${r.gap}</small>`:''}</strong>`)+'</div>'}).join('')+'</div>';return h};
let RES=null;
P.renderResults=res=>{RES=res;P.resHook=null;const mode=res.mode;
 const cs=t=>{t=String(t||'');return t===t.toUpperCase()?t.toLowerCase().replace(/^./,c=>c.toUpperCase()):t};let h=`<h1>${cs(res.title)}</h1><div class="sub">${String(res.sub||'').toLowerCase().replace(/(^|[\s(-])([a-z])/g,(m,a,b)=>a+b.toUpperCase())}</div>`;
 if(res.promo)h+=`<div class="promo">Promoted &middot; ${res.promo.n} rank unlocked</div>`;
 if(res.goal)h+=`<span class="goal ${res.goal.ok?'ok':'no'}">${res.goal.txt}</span>`;
 if(res.medal!=null&&res.medal>=0){const md=P.MEDALS[res.medal];h+=`<span class="medalbig" style="background:${md.col}">${md.n} medal</span>`}
 res.notes.forEach(n=>h+=`<span class="goal ok">${n}</span>`);
 if(mode==='cutup')h+=P.lbHTML(res.rows,{mode:'cutup'});
 else if(mode==='ta'){const r=res.rows[0];h+=P.lbHTML([Object.assign({place:1},r)],{mode:'ta'})+'<div class="lbml">'+(r.laps||[]).map((t,i)=>`<div class="${t===r.best?'b':''}"><span>LAP ${i+1}</span><span>${fmtT(t)}</span></div>`).join('')+'</div>'}
 else h+=P.lbHTML(res.rows,{mode:mode});
 h+='<div>'+res.pay.map(p=>`<div class="pay"><span>${p.l}</span><span>+${fmtCr(p.v)}</span></div>`).join('')+`<div class="pay tot"><span>Total earned</span><span>+${fmtCr(res.total)}</span></div><div class="pay"><span>Balance</span><span>${fmtCr(res.balance)}</span></div></div>`;
 const career=res.cfg&&res.cfg.ev;
 h+=`<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn go" id="rcCont"><span>${career?'Career hub':'Continue'}</span></button><button class="btn" id="rcRetry"><span>Retry</span></button><button class="btn" id="rcBrand"><span>Brand Central</span></button><button class="btn" id="rcMenu"><span>Main menu</span></button></div>`;
 $('resBox').innerHTML=h;paused=true;show('s8res');
 $('rcCont').onclick=resContinue;$('rcRetry').onclick=()=>{startRace()};$('rcBrand').onclick=()=>{P.cleanupRace();openShow('brand',{player:0,cap:null,ret:'s8res_back'})};$('rcMenu').onclick=()=>{P.cleanupRace();show('menu')}};
function resContinue(){const cfg=RES&&RES.cfg;P.cleanupRace();if(cfg&&cfg.ev){if(RES.promo)ST.crank=null;renderCareer();show('s8career')}else{renderSetup();show('s8setup')}}

/* ================= keys ================= */
let cheatBuf='';
addEventListener('keydown',e=>{
 if(scr==='s8cards'){const cs=$$('#s8cards .card',root);if(e.code==='ArrowRight'||e.code==='KeyD'||e.code==='ArrowDown')setFoc(foc+1);else if(e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='ArrowUp')setFoc(foc-1);else if(/^Digit[1-3]$/.test(e.code)&&cs[+e.code[5]-1])pickMode(cs[+e.code[5]-1].dataset.m);else if(e.code==='Enter'||e.code==='Space')pickMode(cs[foc].dataset.m);return}
 if(scr==='s8quick'){const cs=$$('#s8quick .qr',root);if(e.code==='ArrowRight'||e.code==='KeyD'||e.code==='ArrowDown')setQf(qf+1);else if(e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='ArrowUp')setQf(qf-1);else if(/^Digit[1-7]$/.test(e.code)&&cs[+e.code[5]-1])quickPick(cs[+e.code[5]-1]);else if(e.code==='Enter'||e.code==='Space')quickPick(cs[qf]);return}
 if(scr==='s8show'){if(e.target&&e.target.tagName==='INPUT')return;if(SR.kind==='brand'){cheatBuf=(cheatBuf+(e.key.length===1?e.key.toLowerCase():'')).slice(-13);if(cheatBuf.endsWith('hakannowant')){cheatBuf='';const sv=P.SV();sv.owned={merc:1};sv.sel=sv.sel.map(()=>({id:'merc',alt:0}));P.save();SR.id='merc';SR.alt=0;renderShow();return}
  if(cheatBuf.endsWith('hakanwantsall')){cheatBuf='';const sv=P.SV();CARS.forEach(c=>{sv.owned[c.id]=3});P.save();renderShow();return}}
  if(RGFOLD()){const bs=[...document.querySelectorAll('#shList .sect')];if(bs.length&&/^(Arrow|Enter|Key[ADWSQE])/.test(e.code)){let k=bs.findIndex(b=>b.classList.contains('foc'));if(k<0)k=0;if(e.code==='Enter'){bs[k].click();e.preventDefault();return}if(/Left|Up|KeyA|KeyW|KeyQ/.test(e.code))k=(k+bs.length-1)%bs.length;else k=(k+1)%bs.length;bs.forEach((b,i)=>b.classList.toggle('foc',i===k));P.sfx&&P.sfx('move');e.preventDefault();return}}
  if($('x9')){x9Key(e);return}
  if(CARDS()){if(inGrid()){if(e.code==='ArrowLeft'||e.code==='ArrowUp'){e.preventDefault();gridMove(-1)}else if(e.code==='ArrowRight'||e.code==='ArrowDown'){e.preventDefault();gridMove(1)}else if(e.code==='Enter'){if((P.SV().owned[SR.id]||0)>0)openCar(SR.id)}return}
   if(e.code==='ArrowLeft'||e.code==='KeyQ')flipCar(-1);else if(e.code==='ArrowRight'||e.code==='KeyE')flipCar(1);else if(e.code==='Enter')$('shAct').click();return}
  const list=(CARDS()&&SR.order)?SR.order.map(id=>BYID[id]):showList().filter(c=>!SR.sec||SR.cat==='ALL'||(SR.cat==='OWNED'?(P.SV().owned[c.id]||0)>0:((SR.rally||SR.trk)&&SR.kind==='garage'?(SR.trk?c.tdiv:c.rdiv):c.cat)===SR.cat)),i=Math.max(0,list.findIndex(c=>c.id===SR.id));if(!list.length)return;if(e.code==='ArrowDown'){SR.id=list[Math.min(list.length-1,i+1)].id;SR.alt=P.owns(SR.id,SR.alt)?SR.alt:0;renderShow()}else if(e.code==='ArrowUp'){SR.id=list[Math.max(0,i-1)].id;SR.alt=P.owns(SR.id,SR.alt)?SR.alt:0;renderShow()}else if(e.code==='ArrowLeft')SR.vel-=3;else if(e.code==='ArrowRight')SR.vel+=3;else if(e.code==='Enter')$('shAct').click();return}
 if(scr==='s8rally'){const n=RB.list.length;if(!n)return;let k=Math.max(0,RB.list.indexOf(ST.track));if(e.code==='ArrowRight'||e.code==='KeyD')k=(k+1)%n;else if(e.code==='ArrowLeft'||e.code==='KeyA')k=(k+n-1)%n;else if(e.code==='ArrowDown'||e.code==='KeyS')k=(k+2)%n;else if(e.code==='ArrowUp'||e.code==='KeyW')k=(k+n-2)%n;else if(e.code==='Enter'){rallyNext();return}else return;e.preventDefault();rbSel(RB.list[k]);return}
 if(scr==='s8pick'){const n=PK.list.length;if(!n)return;let k=Math.max(0,PK.list.indexOf(ST.track));if(e.code==='ArrowRight'||e.code==='KeyD')k=(k+1)%n;else if(e.code==='ArrowLeft'||e.code==='KeyA')k=(k+n-1)%n;else if(e.code==='ArrowDown'||e.code==='KeyS')k=Math.min(n-1,k+PK.cols);else if(e.code==='ArrowUp'||e.code==='KeyW')k=Math.max(0,k-PK.cols);else if(e.code==='Enter'){pickNext();return}else return;e.preventDefault();pickSel(PK.list[k],true);return}
 if(scr==='s8setup'){if(P.gxSuKey&&P.gxSuKey(e))return;if(e.code==='Enter'&&!(e.target&&e.target.tagName==='INPUT')){$('suGo').click()}return}
 if(scr==='menu'&&P.menuKey&&P.menuKey(e)){return}
 if(scr==='s8res'&&e.code==='Enter'){if(P.resHook){const h=P.resHook;P.resHook=null;h();return}resContinue()}});

/* ================= frame loop ================= */
const MENU_BG=['s8cards','s8quick','s8pick','s8rally','s8setup','s8career','s8res'];let CVH=false;
/* screens without a picture of their own stand in the showroom, with your car on the turntable */
const roomBehind=()=>{if(RACE||!window.__cin||!window.__cin.show9)return false;if(scr==='ptOptions'||scr==='s8cards'||scr==='s8quick'||scr==='s8res')return true;const p=scr==='s8pick'||scr==='s8rally'?$(scr):null;return!!p&&p.classList.contains('none')};
frame=function(n){requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;dtf=dt;T0+=dt;
 {const mn=MENU_BG.includes(scr)&&!(RACE&&scr==='s8res')&&!roomBehind();if(mn!==CVH){CVH=mn;R.domElement.style.visibility=mn?'hidden':''}}
 if(RACE&&(scr==='game'||scr==='pause'||scr==='s8res')){if(!paused)step(dt);drawRace(dt);if(scr==='game')hudUpdate()}
 else if(scr==='s8show'){/* Brand Central's maker list covers the studio with its stills: don't render the studio behind it */let ok=false;const C=window.__cin;if(!SR.lv&&C&&C.show9){studioOff();ok=C.show9(SR.id,x9View())}if(!ok){window.__cin&&window.__cin.off&&window.__cin.off();drawShow(dt)}}
 /* 0.02: no studio render behind any menu screen: the main menu, Quickplay and the race setup bring their own stills, the cards, circuit select and race office
    sit on the same stills (#v8Bg). The canvas is hidden there, so an old frame can never show through while a screen fades in */
 else if(scr==='menu'){/* round 51 (Hakan: bring the old 3D main menu viewer back): the cinematic studio shoots with every car and its mirror reflection */if(P.menuCin!==false)try{if(typeof menuScene==='function'){P.cinMS=P.cinMS||menuScene();P.cinMS.tick(Math.max(0,T0));if(P.cinMS.draw)P.cinMS.draw();else{R.setScissorTest(false);R.setViewport(0,0,R.domElement.width,R.domElement.height);R.render(P.cinMS.sc,P.cinMS.cam)}}}catch(e){P.menuCin=false;console.warn('menu cinema',e)}if(P.menuCin===false&&P.menu3dOn)try{drawMenu3d(dt)}catch(e){P.menu3dOn=false;console.warn('menu3d',e)}}
 else if(roomBehind()){studioOff();const s=selCar(0);window.__cin.show9(s.id,{turn:0,mk:makerOf(BYID[s.id]),rest:[],x:.2,y:.03,far:1.06})}
 else if(MENU_BG.includes(scr)){}};
/* pause menu */
(function(){const b=$('pause').querySelector('.b'),opt=[...b.querySelectorAll('button')].pop();b.innerHTML='<button id="pRes">Resume</button><button id="pRst">Restart</button><button id="pQuit">Quit to menu</button>';b.appendChild(opt);opt.textContent='Options';
 $('pRes').onclick=()=>resume();$('pRst').onclick=()=>{startRace()};$('pQuit').onclick=()=>{const r=RACE_RET();P.cleanupRace();show(r);if(r==='s8setup')renderSetup();if(r==='s8career')renderCareer()};
 $('pause').querySelector('.tb').textContent='Paused'})();
/* while paused (and in Options opened from the pause menu) every other piece of UI is hidden: dash, stage panel, now-playing card, prompts, FPS.
   Only the menu itself and the full-screen fades/vignette stay */
(function(){const st=document.createElement('style');st.textContent='body.ptPause>div:not(#pause):not(#ptOptions):not(#v8):not(#fade):not(#ptWipe):not(#rlFade):not(#rlDip){visibility:hidden!important}';document.head.appendChild(st);
 const sh=show;show=n=>{sh(n);if(n==='pause')document.body.classList.add('ptPause');else if(n!=='ptOptions')document.body.classList.remove('ptPause')}})();
P.studioDbg=()=>S;P.okTrack=(m,i)=>okTrack(m,i);P.ui={pickMode,show,selCar,openPick,openRally,openCards,openShow,renderSetup,renderCareer,ST,SR,drawTrack,trLen:i=>tr(i).L,trClear:i=>P.trClear(i),refreshTracks:()=>{const e=document.getElementById('s8setup');if(e&&e.offsetParent)renderSetup()}};
document.title='Poly Tourismo v9';
refreshMenuCars();MS=null;
})();
/* pause on Tab, not Escape: holding Escape to leave full screen or the page made the pause menu flash on and off. In a race (and on the
   pause screen) a real Escape press does nothing; menus still go back with Escape, and a controller's B button still works */
addEventListener('keydown',e=>{if(typeof scr==='undefined'||(scr!=='game'&&scr!=='pause'))return;const R_=typeof RACE!=='undefined'?RACE:null;if(R_&&(R_.prep||R_.replay))return;
 /* Nov 13: no pause menu during the start-line camera sweep */if(R_&&R_.state==='count'&&scr==='game'&&(e.code==='Tab'||e.code==='Escape')){e.preventDefault();e.stopImmediatePropagation();return}
 if(e.code==='Tab'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)esc();return}
 /* round 30: Escape opens and closes the pause menu too (a single press; a held key's repeats are ignored, which was the old flashing) */
 if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)esc()}},true);
