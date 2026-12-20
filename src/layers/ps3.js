/* ===== Poly GT layer: PS3 / Gran Turismo style (Dec 20, Hakan: zero the UI style, PS3-like but still Gran Turismo) =====
   Round 1 of the restyle: Driver Registration. The first time the game starts (and after the history reset) you must register a driver name on a licence card with an
   on-screen keyboard. The name is confirmed once, printed on the licence and used for the whole career. Keyboard, mouse and touch all work. */
(function ptPS3(){'use strict';
const P=window.PT8;if(!P||document.getElementById('ps3css'))return;
const css=document.createElement('style');css.id='ps3css';css.textContent=`
#ps3Reg{position:fixed;inset:0;z-index:99980;display:flex;align-items:center;justify-content:center;gap:4vw;padding:0 4vw;box-sizing:border-box;color:#fff;font-family:var(--gt,"Inter","Segoe UI",Arial,sans-serif);opacity:0;transition:opacity .45s;background:radial-gradient(120% 90% at 50% 20%,#14305a 0%,#0a1a33 45%,#030811 100%);-webkit-font-smoothing:antialiased;user-select:none}
#ps3Reg.on{opacity:1}#ps3Reg.out{opacity:0}
#ps3Reg canvas.wv{position:absolute;inset:0;width:100%;height:100%;opacity:.85;pointer-events:none}
#ps3Reg .hd{position:absolute;left:4vw;top:3.2vh;right:4vw;display:flex;align-items:baseline;gap:16px;letter-spacing:.2em;font-size:13px;color:#b9cde6;text-transform:uppercase}
#ps3Reg .hd b{font:italic 800 22px var(--gt);letter-spacing:.06em;color:#fff}#ps3Reg .hd i{margin-left:auto;font-style:normal;opacity:.7}
#ps3Reg .hd::after{content:"";position:absolute;left:0;right:0;bottom:-10px;height:1px;background:linear-gradient(90deg,#ffffffb0,#ffffff10)}
#ps3Reg .col{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px}
#ps3Reg .ttl{font:300 30px var(--gt);letter-spacing:.04em;text-shadow:0 2px 14px #000a}#ps3Reg .sub{margin-top:-14px;font-size:13px;color:#a9c0dd;max-width:420px;text-align:center;line-height:1.5}
#ps3Reg .lic{position:relative;width:min(430px,38vw);aspect-ratio:1.586;border-radius:14px;padding:5% 6%;box-sizing:border-box;overflow:hidden;background:linear-gradient(135deg,#e9eef5 0%,#b8c6d8 38%,#8ea3bd 62%,#dfe6ef 100%);color:#10213a;box-shadow:0 0 0 1px #ffffffa0 inset,0 24px 60px #000c,0 0 50px #4f7eab55;display:flex;flex-direction:column}
#ps3Reg .lic::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,#ffffff00 30%,#ffffff70 46%,#ffffff00 60%);transform:translateX(-120%);animation:ps3sh 4.5s ease-in-out infinite}
@keyframes ps3sh{60%,100%{transform:translateX(120%)}}
#ps3Reg .lic .t{display:flex;justify-content:space-between;font:800 11px var(--gt);letter-spacing:.22em;color:#27446b}
#ps3Reg .lic .t b{font:italic 900 15px var(--gt);letter-spacing:.06em;color:#0f2f5e}
#ps3Reg .lic .nm{margin-top:auto;font:italic 800 clamp(22px,2.6vw,38px)/1.1 var(--gt);letter-spacing:.03em;text-transform:uppercase;min-height:1.2em;white-space:nowrap;overflow:hidden;color:#0c1d36}
#ps3Reg .lic .nm u{display:inline-block;width:2px;height:.95em;background:#2a6bc2;margin-left:3px;vertical-align:-.1em;animation:ps3bl 1s steps(1) infinite;text-decoration:none}
@keyframes ps3bl{50%{opacity:0}}
#ps3Reg .lic .ft{display:flex;justify-content:space-between;margin-top:8px;font:700 10px var(--gt);letter-spacing:.18em;color:#27446b}
#ps3Reg .lic .bar{height:5px;margin:10px 0 0;background:linear-gradient(90deg,#2a6bc2,#4fa0e6 40%,#c81e1a);border-radius:3px}
#ps3Reg .kb{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;width:min(560px,46vw)}
#ps3Reg .k{display:grid;place-items:center;height:clamp(34px,5.6vh,48px);border-radius:7px;font:600 17px var(--gt);color:#e8f1fb;cursor:pointer;background:linear-gradient(180deg,#ffffff24,#ffffff08 45%,#00000030);box-shadow:inset 0 1px 0 #ffffff30,0 0 0 1px #ffffff14,0 3px 8px #0006;transition:background .12s,transform .12s}
#ps3Reg .k.w4{grid-column:span 4}#ps3Reg .k.w3{grid-column:span 3}#ps3Reg .k.act{font-size:13px;letter-spacing:.16em}
#ps3Reg .k.on,#ps3Reg .k:hover{color:#0b1b30;background:linear-gradient(180deg,#ffffff,#cfe3f7 48%,#a9c9ec 52%,#d7e8f9);box-shadow:inset 0 1px 0 #fff,0 0 0 1px #fff,0 0 22px #8fc3ff;transform:translateY(-1px)}
#ps3Reg .k.dim{opacity:.35;pointer-events:none}
#ps3Reg .ft2{position:absolute;left:4vw;right:4vw;bottom:3.2vh;display:flex;gap:26px;justify-content:center;font-size:12px;color:#b9cde6;letter-spacing:.08em}
#ps3Reg .ft2 b{display:inline-block;min-width:22px;padding:2px 8px;margin-right:7px;border-radius:5px;background:#ffffff22;color:#fff;font-weight:700;text-align:center}
#ps3Reg .err{min-height:18px;margin-top:-10px;font-size:12px;color:#ff9c8f;letter-spacing:.06em}
#ps3Cf{position:absolute;inset:0;display:none;place-items:center;background:#02070dc8;z-index:3}#ps3Cf.on{display:grid}
#ps3Cf .bx{width:min(520px,86vw);padding:30px 34px 26px;border-radius:14px;text-align:center;background:linear-gradient(180deg,#26405f,#101c2e);box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000,0 30px 80px #000d,0 0 40px #4f7eab40}
#ps3Cf h3{margin:0 0 8px;font:300 24px var(--gt);letter-spacing:.04em}#ps3Cf .n{margin:14px 0;font:italic 800 34px var(--gt);letter-spacing:.04em;text-transform:uppercase;color:#cfe6ff;text-shadow:0 0 20px #4f9bf0}
#ps3Cf p{margin:0 0 20px;font-size:13px;line-height:1.55;color:#a9c0dd}
#ps3Cf .bt{display:flex;gap:12px;justify-content:center}#ps3Cf .bt .k{width:150px;height:44px}
@media (max-width:900px){#ps3Reg{flex-direction:column;gap:14px;padding-top:7vh}#ps3Reg .lic{width:min(330px,70vw)}#ps3Reg .kb{width:92vw}}
`;document.head.appendChild(css);

const ROWS=['ABCDEFGHIJ','KLMNOPQRST','UVWXYZ0123','456789-\'._'];
let live=null;
const lic=n=>{let h=7;for(const ch of n)h=(h*131+ch.charCodeAt(0))>>>0;return String(10000000+(h%89999999))};
const clean=v=>v.replace(/[^A-Za-z0-9 \-'._]/g,'').replace(/\s+/g,' ');
const valid=v=>{const t=v.trim();return t.length>=3&&/[A-Za-z]/.test(t)};

P.registerDriver=(done,opt)=>{if(live)return;opt=opt||{};const cur=(P.SV().name||'').trim();let name=opt.rename?cur:'';let nav=0,r=0,c=0,phase='edit',cf=1,raf=0,err='';
 const o=document.createElement('div');o.id='ps3Reg';
 o.innerHTML='<canvas class="wv"></canvas><div class="hd"><b>POLY GT</b><span>'+(opt.rename?'Edit driver':'Driver registration')+'</span><i>Step 1 of 1</i></div>'+
  '<div class="col"><div class="ttl">'+(opt.rename?'CHANGE YOUR NAME':'WHAT SHOULD WE CALL YOU?')+'</div><div class="sub">Your name goes on your driver licence and is the name the whole career, the results and the leaderboards use.</div>'+
  '<div class="lic"><div class="t"><b>POLY GT</b><span>DRIVER LICENCE</span></div><div class="nm"></div><div class="bar"></div><div class="ft"><span class="no"></span><span>CLASS ROOKIE</span></div></div></div>'+
  '<div class="col"><div class="kb"></div><div class="err"></div></div>'+
  '<div class="ft2"><span><b>\u2190\u2191\u2193\u2192</b>Move</span><span><b>Enter</b>Select</span><span><b>Backspace</b>Delete</span><span>'+(opt.rename?'<b>Esc</b>Cancel':'You can also just type')+'</span></div>'+
  '<div id="ps3Cf"><div class="bx"><h3>Is this your name?</h3><div class="n"></div><p>This name is printed on your licence and used for your whole career. Think of it as your driver name for good.</p><div class="bt"><div class="k" data-c="1">YES, THAT\u2019S ME</div><div class="k" data-c="0">CHANGE IT</div></div></div></div>';
 document.body.appendChild(o);live=o;
 const kb=o.querySelector('.kb'),nmE=o.querySelector('.nm'),noE=o.querySelector('.no'),errE=o.querySelector('.err'),cfE=o.querySelector('#ps3Cf');
 const cells=[];ROWS.forEach((s,ri)=>{cells[ri]=[];for(let i=0;i<s.length;i++){const d=document.createElement('div');d.className='k';d.textContent=s[i];d.dataset.k=s[i];kb.appendChild(d);cells[ri].push({e:d,col:i,span:1})}});
 {const row=[];[['SPACE','w4',4,' '],['DELETE','w3 act',3,'DEL'],['CONFIRM','w3 act',3,'OK']].forEach(([t,cl,sp,v],i)=>{const d=document.createElement('div');d.className='k '+cl;if(t==='SPACE')d.className='k w4 act';d.textContent=t;d.dataset.k=v;kb.appendChild(d);row.push({e:d,col:[0,4,7][i],span:sp})});cells.push(row)}
 const at=(ri,col)=>{const row=cells[ri];for(const q of row)if(col>=q.col&&col<q.col+q.span)return q;return row[row.length-1]};
 const paint=()=>{const t=name;nmE.innerHTML=(t.replace(/&/g,'&amp;').replace(/</g,'&lt;')||'<span style="opacity:.35">YOUR NAME</span>')+'<u></u>';noE.textContent='No. '+(t.trim()?lic(t.trim()):'--------');errE.textContent=err;
  const ok=cells[4][2].e;ok.classList.toggle('dim',!valid(name));for(const rw of cells)for(const q of rw)q.e.classList.remove('on');const q=at(r,c);if(phase==='edit')q.e.classList.add('on');
  cfE.classList.toggle('on',phase==='cf');cfE.querySelector('.n').textContent=name.trim();cfE.querySelectorAll('.k').forEach(k=>k.classList.toggle('on',+k.dataset.c===cf))};
 const sfx=n=>{try{P.sfx&&P.sfx(n)}catch(e){}};
 const add=ch=>{if(name.length>=12){err='12 characters at most';sfx('back');paint();return}err='';
  if(ch===' '&&(!name||name.endsWith(' '))){paint();return}
  if(/[A-Z]/.test(ch)&&name&&!name.endsWith(' ')&&!name.endsWith('-')&&!name.endsWith("'"))ch=ch.toLowerCase();name+=ch;sfx('move');paint()};
 const del=()=>{name=name.slice(0,-1);err='';sfx('move');paint()};
 const ask=()=>{if(!valid(name)){err='Use at least 3 characters, with at least one letter';sfx('back');paint();return}name=name.trim();phase='cf';cf=1;sfx('select');paint()};
 const press=v=>{if(v==='DEL')del();else if(v==='OK')ask();else add(v)};
 const finish=ok=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',kd,true);if(ok){const sv=P.SV();sv.name=name.trim().slice(0,12);sv.lic={no:lic(sv.name),date:Date.now()};sv.askedName=1;P.save();sfx('select');try{done&&done(sv.name)}catch(e){console.warn(e)}}
  o.classList.add('out');document.body.classList.remove('gxAsking');setTimeout(()=>{o.remove();live=null},450)};
 const kd=e=>{const k=e.code,tg=e.target;if(tg&&tg.tagName==='INPUT')return;e.stopImmediatePropagation();e.preventDefault();
  if(phase==='cf'){if(k==='ArrowLeft'||k==='ArrowRight'||k==='KeyA'||k==='KeyD'){cf=cf?0:1;sfx('move');paint}else if(k==='Enter'||k==='NumpadEnter'||k==='Space'){if(cf)finish(true);else{phase='edit';sfx('back');paint()}}else if(k==='Escape'||k==='Backspace'){phase='edit';sfx('back')}paint();return}
  if(k==='ArrowLeft'||k==='ArrowRight'||k==='ArrowUp'||k==='ArrowDown')nav=1;
  if(k==='ArrowLeft'){c=(c+9)%10;if(r===4)c=at(4,c).col;sfx('move')}else if(k==='ArrowRight'){const q=at(r,c);c=(q.col+q.span)%10;sfx('move')}
  else if(k==='ArrowUp'){r=(r+4)%5;sfx('move')}else if(k==='ArrowDown'){r=(r+1)%5;sfx('move')}
  else if(k==='Backspace'){del();return}
  else if(k==='Enter'||k==='NumpadEnter'){if(!nav)ask();else press(at(r,c).e.dataset.k);return}
  else if(k==='Escape'){if(opt.rename)finish(false);return}
  else if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey){const ch=e.key;if(/[A-Za-z0-9\-'._]/.test(ch)||ch===' '){nav=0;add(ch.length===1&&/[a-z]/.test(ch)?(name&&!name.endsWith(' ')?ch:ch.toUpperCase()):ch)}return}
  paint()};
 window.addEventListener('keydown',kd,true);
 kb.addEventListener('click',e=>{const t=e.target.closest('.k');if(!t)return;for(let ri=0;ri<cells.length;ri++)for(const q of cells[ri])if(q.e===t){r=ri;c=q.col}press(t.dataset.k)});
 cfE.addEventListener('click',e=>{const t=e.target.closest('.k');if(!t)return;if(+t.dataset.c)finish(true);else{phase='edit';sfx('back');paint()}});
 /* the PS3 wave: slow glowing ribbons */
 const cv=o.querySelector('canvas'),g=cv.getContext('2d');const sz=()=>{cv.width=Math.max(2,innerWidth>>1);cv.height=Math.max(2,innerHeight>>1)};sz();
 const t0=performance.now();const loop=()=>{raf=requestAnimationFrame(loop);const t=(performance.now()-t0)/1000,W=cv.width,H=cv.height;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(let k=0;k<5;k++){g.beginPath();const a=H*(.18+.09*k),ph=t*(.28+.07*k)+k*1.7;for(let x=0;x<=W;x+=8){const y=H*.62+Math.sin(x/W*5.2+ph)*a*.55+Math.sin(x/W*2.1-ph*.7)*a*.4;x?g.lineTo(x,y):g.moveTo(x,y)}
   g.lineTo(W,H);g.lineTo(0,H);g.closePath();const gr=g.createLinearGradient(0,H*.3,0,H);gr.addColorStop(0,'rgba(120,180,255,'+(.05+.015*k)+')');gr.addColorStop(1,'rgba(20,60,140,0)');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(190,225,255,'+(.10+.03*k)+')';g.lineWidth=1.2;g.stroke()}g.globalCompositeOperation='source-over'};loop();
 document.body.classList.add('gxAsking');requestAnimationFrame(()=>o.classList.add('on'));paint();
 return o};
})();
