/* ===== Poly GT layer: looknorm (Dec 19, Hakan: "the shaders and definition changes across each map are terrible").
   Every imported circuit brings its own textures and colours, so one map came out pale and washed out (Laguna, the Hungaroring) and the next one dark
   and loud (Monza). A moment after each race view first appears the 3D picture is measured (average brightness, colour strength and contrast) and the
   final grade of the canvas is pulled most of the way toward one common target, so every circuit reads alike. PTO.lookNorm=false turns it off. ===== */
(function looknorm(){
'use strict';
const P=window.PT8;if(!P||typeof THREE==='undefined'||typeof drawRace==='undefined')return;
const TG={l:.39,s:.33,d:.25},K=.75,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const cv=document.createElement('canvas');cv.width=96;cv.height=54;let cx=null;
let race=null,t0=0,acc=null,n=0,nextT=0,done=false;
function measure(){const src=typeof R!=='undefined'&&R.domElement;if(!src||!src.width)return null;cx=cx||cv.getContext('2d',{willReadFrequently:true});cx.drawImage(src,0,0,96,54);
 const d=cx.getImageData(0,6,96,42).data;let c=0,sl=0,sl2=0,ss=0;for(let i=0;i<d.length;i+=4){const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,l=.2126*r+.7152*g+.0722*b,mx=Math.max(r,g,b),mn=Math.min(r,g,b);sl+=l;sl2+=l*l;ss+=mx>.02?(mx-mn)/mx:0;c++}
 const l=sl/c;return{l,d:Math.sqrt(Math.max(0,sl2/c-l*l)),s:ss/c}}
function set(f){const b=document.body;if(!f){b.classList.remove('ln');return}b.style.setProperty('--lnF',`saturate(${(1.05*f.s).toFixed(3)}) contrast(${(1.02*f.c).toFixed(3)}) brightness(${f.b.toFixed(3)})`);b.classList.add('ln')}
{const st=document.createElement('style');st.textContent='body.gtl.ln #c{filter:var(--lnF)!important;transition:filter 1.5s ease}';document.head.appendChild(st)}
const d0=drawRace;drawRace=function(){const r=d0.apply(this,arguments);try{
  const Rc=typeof RACE!=='undefined'?RACE:null,ok=!(window.PTO&&window.PTO.lookNorm===false)&&Rc&&Rc.scene&&Rc.T&&Rc.T.d&&Rc.T.d.cartoon&&!Rc.T.d.cartoon.stage;
  if(Rc!==race){race=Rc;t0=performance.now();acc={l:0,s:0,d:0};n=0;nextT=0;done=false;set(null)}
  /* round 36 check: measured on the grid view it read the sky, not the road; now it samples while the car is actually racing (it reads the map's own
     pixels, not the filtered picture), sets the grade after 3 s and refines it every 3 s up to 15 s */
  if(ok&&!done&&Rc.state==='race'){const t=performance.now()-t0;if(t>nextT){const m=measure();/* the WebGL pixels, not the CSS-filtered picture */
    if(m&&m.l>.04){acc.l+=m.l;acc.s+=m.s;acc.d+=m.d;n++}nextT=t+500;
    if(n>=6&&n%6===0){const l=acc.l/n,s=acc.s/n,d=acc.d/n,b=cl(Math.pow(TG.l/l,K),.84,1.2),sf=cl(Math.pow(TG.s/Math.max(.05,s),K),.78,1.3),c=cl(Math.pow(TG.d/Math.max(.05,d*b),.5),.94,1.08);
     set({b,s:sf,c});P.lookNormDbg={l,s,d,b,sf,c,n};if(n>=30)done=true}}}
 }catch(e){}return r};
})();
