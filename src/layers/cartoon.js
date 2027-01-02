/* ===== Poly GT layer: cartoon (track files: the bought "Cartoon Race Track" models of Imola and Road Atlanta.
   A track file (.ptrack, gzipped JSON made by tools/cartoon_track) replaces that circuit's road, ground, walls and scenery.
   Files can be built in (window.PT8_PACKS) or loaded from the track list with "+ Add track file"; loaded ones are kept in IndexedDB.) ===== */
(function v9cartoon(){
'use strict';
const P=window.PT8;
if(!P)return;
const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/* ground height (2 cm steps) and surface class (0 grass, 1 asphalt, 2 paved run-off, 3 gravel) on the model's own grid */
function grid(pack){if(pack._g)return pack._g;const G=pack.grid,HG=new Int16Array(dec(G.h).buffer),KG=new Uint8Array(G.nx*G.nz);
 {const r=dec(G.k);let o=0;for(let i=0;i<r.length;i+=2){KG.fill(r[i],o,o+r[i+1]);o+=r[i+1]}}
 /* two-level road (Suzuka's crossover): G.up lists the cells where the circuit asphalt also runs higher up; with a height hint the corner
    values come from the level nearest it, without one from the lower road */
 const UP=new Map();if(G.up){const a=new Int32Array(dec(G.up).buffer);for(let i=0;i<a.length;i+=2)UP.set(a[i],a[i+1])}
 const hv=(i,y)=>{const lo=HG[i]*.02*(G.hs||1);if(y==null||!UP.size)return lo;const u=UP.get(i);if(u==null)return lo;const hi=u*.02*(G.hs||1);return Math.abs(y-hi)<Math.abs(y-lo)?hi:lo};
 const hAt=(x,z,y)=>{const fx=(x-G.x0)/G.cell,fz=(z-G.z0)/G.cell;if(!(fx>=0&&fz>=0&&fx<G.nx-1&&fz<G.nz-1))return null;
  const ix=fx|0,iz=fz|0,tx=fx-ix,tz=fz-iz,i=iz*G.nx+ix;return(hv(i,y)*(1-tx)+hv(i+1,y)*tx)*(1-tz)+(hv(i+G.nx,y)*(1-tx)+hv(i+G.nx+1,y)*tx)*tz};
 const kAt=(x,z)=>{const ix=Math.round((x-G.x0)/G.cell),iz=Math.round((z-G.z0)/G.cell);return ix<0||iz<0||ix>=G.nx||iz>=G.nz?0:KG[iz*G.nx+ix]};
 return pack._g={hAt,kAt}}
const baseOf=pack=>D.findIndex(d=>/^(imola|ra|laguna|suzuka|hungaroring|bathurst|spa|nurburg|oval|monza|interlagos|silverstone|florence)$/.test(pack.replaces)&&!!d[pack.replaces]);
P.trackPacks={};
/* the files' gold times were measured with cars 30% quicker and no grip limit; now (25% quicker, 1.6 g grip) a CPU time-trial lap takes
   this much longer: 95.5 -> 107.6 s at Road Atlanta, 98.4 -> 114.7 s at Imola */
/* round 19: each x the CPU lap ratio after/before the slowdown; nurburg also for the longer lap (hairpin + Arena) */const MEDK={ra:.815,imola:.827,laguna:.796,suzuka:1.061,hungaroring:.884,spa:1.217,bathurst:1.036,nurburg:.849,oval:.85,monza:.9,interlagos:.9,silverstone:.9,florence:.9},ALAT=23,DFK=.35,DFMAX=1.5;/* tyre grip (16, then +20% and +20% more turning by request) limit on these tracks, m/s² (see the steering cap below) */
/* newest file wins (pack.rev = build time): an older copy saved in this browser never replaces a newer built-in one */
/* Nov 12 (Hakan: leave the cars at normal size and change the map instead): on the listed tracks the whole model is shrunk by 1/carScale when the file loads
   (road, heights, scenery, walls, start boxes) and the file then counts as carScale 1: cars drawn at their real size, no dial factor, no time
   scale, no extra top speed or pickup, so the handling is the Quick Play one. PTO.mapScale=false switches it off. */
const MEDSC={ra:73.7,imola:71.4,laguna:68.0,suzuka:93.4,hungaroring:79.5,bathurst:100.9,spa:109.8,nurburg:76.6,oval:70,monza:100,interlagos:85,silverstone:95,florence:90};
function mapScalePack(pack){if(pack._sc||!(pack.stage||pack.carScale>1)||(window.PTO&&window.PTO.mapScale===false))return;const k=pack.carScale||1;if(!(k>1))return;const f=(1/k)*(pack.stage?1.12:.94)*(({oval:1.5,silverstone:1.3,interlagos:1.2})[pack.replaces]||1);/* Nov 16 (Hakan: some maps are not to scale): the Oval was a 0.8 km lap and Silverstone about a third of the real one, the rest sit near half *//* Nov 12 (Hakan): rally stages a little bigger, circuits a little smaller than car scale */
 pack.pts=pack.pts.map(q=>[q[0]*f,q[1]*f,q[2]*f,q[3]*f]);pack.S=(pack.S||1)*f;const G=pack.grid;G.x0*=f;G.z0*=f;G.cell*=f;G.hs=f;
 pack.over=(pack.over||[]).map(a=>[a[0]*f,a[1]*f]);pack.slots=(pack.slots||[]).map(q=>[q[0]*f,q[1]*f,q[2]*f]);pack.sf=f;
 for(const m of pack.meshes){m.q*=f;m.o=m.o.map(v=>v*f)}
 if(pack.stage){const st=pack.stage,sc=a=>a&&a.map(v=>v*f);st.len*=f;st.fin=sc(st.fin);if(st.start)st.start=sc(st.start);if(st.net)st.net=st.net.map(v=>v*f);if(st.route)st.route=st.route.map(q=>q.map(v=>v*f));if(st.hw)st.hw=sc(st.hw);if(st.hwMed)st.hwMed*=f;if(st.fords)st.fords=st.fords.map(o=>Object.assign({},o,{x:o.x*f,z:o.z*f}))}
 pack.carScale0=k;pack.carScale=1;pack.mapScaled=1;pack._sc=1}
P.mapScalePack=mapScalePack;
P.addTrackPack=pack=>{if(pack.stage){/* a rally stage file (rallymaps.js loads after this layer) */if(P.addStagePack)return P.addStagePack(pack);(P._stageQueue=P._stageQueue||[]).push(pack);return -1}const i=baseOf(pack);if(i<0)throw new Error('This track file is for a track this game does not have ('+pack.replaces+')');const d=D[i];
 /* the small download has no track built in, so it also knows the newest file's build time: an old copy saved in the browser (Road Atlanta's first
    file drove through the coned loops and had no grid boxes) is turned away and deleted instead of quietly coming back */
 {const nr=(window.PT8_PACKREV||{})[pack.replaces]||0;if((pack.rev||0)<nr){const e=new Error('This '+pack.name+' file is an older version: add the new '+({ra:'road-atlanta',suzuka:'suzuka',laguna:'laguna-seca',hungaroring:'hungaroring',bathurst:'bathurst',spa:'spa',nurburg:'nurburgring'}[pack.replaces]||pack.replaces)+'.ptrack');e.older=true;throw e}}
 if(d.cartoon&&(d.cartoon.rev||0)>(pack.rev||0)){const e=new Error('This is an older version of '+pack.name+' than the one already in the game');e.older=true;throw e}
 if(!d._orig)d._orig={pts:d.pts,bank:d.bank,medal:P.MEDAL_REF[i]};
 {const fx=(window.PT8_TRACKFIX||{})[pack.replaces];if(fx&&!pack._fx&&!pack._sc){const a=new Float32Array(dec(fx).buffer),q=[];for(let i=0;i<a.length;i+=4)q.push([a[i],a[i+1],a[i+2],a[i+3]]);pack.pts=q;pack._fx=1;pack._gi=null}const sx=(window.PT8_SLOTFIX||{})[pack.replaces];if(sx&&!pack._sx&&!pack._sc){pack.slots=sx.map(v=>v.slice());pack._sx=1;pack._gi=null}}
 mapScalePack(pack);d.pts=pack.pts;d.bank=0;d.cartoon=pack;if(pack.medal)P.MEDAL_REF[i]=pack.medal*(MEDK[pack.replaces]||1);/* Nov 12: on the shrunk maps the gold time is the CPU's measured lap (skill 1, same car, 1 lap from the grid) */if(pack.mapScaled&&MEDSC[pack.replaces])P.MEDAL_REF[i]=MEDSC[pack.replaces]*.94;P.trackPacks[pack.id]=pack;
 if(P.ui&&P.ui.trClear)P.ui.trClear(i);return i};
/* physics: road and ground heights come from the model's surfaces, so the car sits exactly on what is drawn */
const ss=sampleTrack;sampleTrack=d=>{const T=ss(d);if(!d.cartoon)return T;const {hAt,kAt}=grid(d.cartoon);
 for(let i=0;i<T.N;i++){T.bank[i]=0;const h=hAt(T.x[i],T.z[i],T.y[i]);if(h!=null)T.y[i]=h}
 for(const c of T.cpts||[]){const h=hAt(c[0],c[1]);if(h!=null)c[2]=h}
 /* no tunnels from the old hand-built track; the hood camera only comes in where the model has a bridge or other structure over the road
    (pack.over: stretches in metres along the lap), from 16 m before it to 4 m after */
 if(T.tunnels&&T.tunnels.length){for(const[a,b]of T.tunnels)for(let i=a;i<=b;i++){const k=i%T.N;T.wall[k]=0;T.wh[k]=1.3}T.tunnels=[]}
 /* the CPU racing line keeps a bigger margin from the edges: the cars are drawn bigger here */
 T.rlm=((d.cartoon.carScale||1)-1)*1.2+1;
 T.alat=ALAT;T.cbrk=24;T.dfk=DFK;T.dfmax=DFMAX;/* and brakes for them later: the cars can brake far harder than the old plan assumed *//* the CPU plans its corner speeds a little under the grip limit */
 if(T.tn)T.tn.fill(0);T.ov=new Uint8Array(T.N);{let L=0;const Ls=new Float32Array(T.N);for(let i=1;i<T.N;i++){L+=Math.hypot(T.x[i]-T.x[i-1],T.z[i]-T.z[i-1]);Ls[i]=L}
  for(const[a,b]of d.cartoon.over||[])for(let i=0;i<T.N;i++)if(Ls[i]>=a-16&&Ls[i]<=b+4)T.ov[i]=1}
 const t0=T.terr;T.terr=(x,z)=>{const h=hAt(x,z);return h==null?t0(x,z):h};
 const s0=T.surf;T.surf=(x,z,y)=>{const r=s0(x,z,y),h=hAt(x,z,y);if(h==null)return r;r.h=h;
  if(!r.road){const k=kAt(x,z);if(k===1||k===2)r.near=1;else if(k===3)r.trap=1}return r};
 return T};
/* Nov 9 (Hakan: "some trees on the rally map don't have brown wood"): in the stage models some trees are painted one colour, trunk and all.
   Each tree is found as a connected piece of a face-coloured mesh (tall, narrow, all green or teal, nothing brown in it); the faces close to its
   vertical axis below the crown are its trunk and are painted bark brown. Trees that already have a brown trunk are left alone. */
function fixTrunks(pos,idx,fc,lut){const nv=pos.length/3,par=new Int32Array(nv);for(let i=0;i<nv;i++)par[i]=i;
 const f=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a};
 const nf=idx.length/3;for(let t=0;t<nf;t++){const a=f(idx[t*3]),b=f(idx[t*3+1]),c=f(idx[t*3+2]);if(a!==b)par[a]=b;const b2=f(b);if(f(c)!==b2)par[f(c)]=b2}
 /* faces per component */
 const comp=new Map();for(let t=0;t<nf;t++){const r=f(idx[t*3]);let L=comp.get(r);if(!L)comp.set(r,L=[]);L.push(t)}
 const col=t=>[fc[t*3],fc[t*3+1],fc[t*3+2]],green=c=>c[1]>c[0]*1.04&&c[1]>=c[2]*.8,brown=c=>c[0]>c[1]*1.08&&c[0]>c[2]*1.15;
 let fixed=0,faces=0;
 for(const L of comp.values()){if(L.length<12||L.length>4000)continue;let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,anyB=false,nG=0;
  for(const t of L){const c=col(t);if(brown(c)){anyB=true;break}if(green(c))nG++;for(let k=0;k<3;k++){const v=idx[t*3+k]*3;y0=Math.min(y0,pos[v+1]);y1=Math.max(y1,pos[v+1]);x0=Math.min(x0,pos[v]);x1=Math.max(x1,pos[v]);z0=Math.min(z0,pos[v+2]);z1=Math.max(z1,pos[v+2])}}
  if(anyB||nG<L.length*.85)continue;const H=y1-y0,W=Math.max(x1-x0,z1-z0);if(H<2.2||W>1.7*H||W>30)continue;
  /* the axis: the middle of the lowest part */
  let ax=0,az=0,n=0;const yb=y0+H*.12;for(const t of L)for(let k=0;k<3;k++){const v=idx[t*3+k]*3;if(pos[v+1]<=yb){ax+=pos[v];az+=pos[v+2];n++}}if(!n)continue;ax/=n;az/=n;
  const rT=Math.max(.45,H*.07),rd=v=>Math.hypot(pos[v]-ax,pos[v+2]-az);
  /* the crown starts where the piece first reaches well out from the axis */
  let cb=y1;for(const t of L)for(let k=0;k<3;k++){const v=idx[t*3+k]*3;if(rd(v)>Math.max(1,rT*2.6)&&pos[v+1]<cb)cb=pos[v+1]}
  if(cb-y0<H*.1)continue;let hit=0;
  for(const t of L){let ok=true,cy=0;for(let k=0;k<3;k++){const v=idx[t*3+k]*3;cy+=pos[v+1]/3;if(rd(v)>rT)ok=false}if(!ok||cy>cb-.05)continue;
   const s=.85+((t*7919)%100)/100*.3;fc[t*3]=Math.round(107*s);fc[t*3+1]=Math.round(74*s);fc[t*3+2]=Math.round(50*s);hit++}
  if(hit){fixed++;faces+=hit}}
 return{fixed,faces}}
/* scenery: tiles of the model, built once per track file */
function meshes(pack){if(pack._m)return pack._m;const tx={},mats={},lut=new Float32Array(256),alpha=new Set(pack.alpha||[]);for(let i=0;i<256;i++){const c=i/255;lut[i]=c<.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
 const tex=k=>tx[k]||(tx[k]=(()=>{const im=new Image(),t=new THREE.Texture(im);im.onload=()=>{t.needsUpdate=true};im.src=pack.tex[k];/* decode now and put the picture on the graphics card now, not when the road first comes into view */if(im.decode)im.decode().then(()=>{t.needsUpdate=true;try{if(window.R&&R.initTexture)R.initTexture(t)}catch(e){}}).catch(()=>{});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;/* Dec 19 (Hakan: the definition changes from map to map): 8x anisotropic filtering so the road and kerbs stay sharp at a glancing angle */t.anisotropy=8;return t})());
 const mat=k=>mats[k]||(mats[k]=k==='c'?new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}):k[0]==='#'?new THREE.MeshLambertMaterial({color:new THREE.Color(k).convertSRGBToLinear(),side:THREE.DoubleSide}):
  new THREE.MeshLambertMaterial({map:tex(k),side:THREE.DoubleSide,alphaTest:alpha.has(k)?.5:0}));
 const out=[];
 for(const m of pack.meshes){const q=m.q,o=m.o,p16=new Int16Array(dec(m.p).buffer),u8=dec(m.i),idx=m.i32?new Uint32Array(u8.buffer):new Uint16Array(u8.buffer),g=new THREE.BufferGeometry();
  const pos=new Float32Array(p16.length);for(let i=0;i<p16.length;i++)pos[i]=p16[i]*q+o[i%3];
  if(m.c){/* one colour per face: unshare the corners */const fc=dec(m.c),_tf=pack.stage&&!(window.PTO&&PTO.trunkFix===false)?fixTrunks(pos,idx,fc):0,n=idx.length,P2=new Float32Array(n*3),C2=new Float32Array(n*3);
   for(let i=0;i<n;i++){const v=idx[i]*3,f=(i/3|0)*3;P2[i*3]=pos[v];P2[i*3+1]=pos[v+1];P2[i*3+2]=pos[v+2];C2[i*3]=lut[fc[f]];C2[i*3+1]=lut[fc[f+1]];C2[i*3+2]=lut[fc[f+2]]}
   g.setAttribute('position',new THREE.BufferAttribute(P2,3));g.setAttribute('color',new THREE.BufferAttribute(C2,3))}
  else{g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(idx,1));
   if(m.u){const u16=new Int16Array(dec(m.u).buffer),uv=new Float32Array(u16.length);for(let i=0;i<u16.length;i++)uv[i]=u16[i]/256;g.setAttribute('uv',new THREE.BufferAttribute(uv,2))}}
  g.computeVertexNormals();g.computeBoundingSphere();const me=new THREE.Mesh(g,mat(m.m));me.matrixAutoUpdate=false;me.updateMatrix();me.name='ct_'+m.m;
  me.userData.noMerge=1;/* the static-mesh merger drops per-face colours and swallowed whole tiles */
  /* round 17 (frame rate): tiles wholly beyond the fog are skipped, and small pieces (seats, cones, signs, a few trees) are not drawn past 420 m,
     where they are a few pixels in the haze */
  me.userData.fogCull=1;if(g.boundingSphere.radius<40){me.userData.lodLo=0;me.userData.lodHi=420}out.push(me)}
 return pack._m=out}
P.warmPack=pack=>{try{meshes(pack)}catch(e){console.warn('warm',e)}};
/* wrap buildWorld last (after every other layer has loaded) so whatever they add to the world is removed too */
setTimeout(()=>{{const give=P._ctGive=function(sc){try{let g=null;if(sc&&sc.traverse)sc.traverse(o=>{if(o.name==='cartoonTrack')g=o});
  if(g){let pv=g.userData.prev;while(pv&&(!pv.parent||pv.userData.dead))pv=pv.userData.prev;const pk=g.userData.pack;if(pv&&pk&&pk._grp===g){for(const m of g.children.slice())pv.add(m);pk._grp=pv;g.userData.gave=1}g.userData.dead=1}}catch(e){}};const dw=disposeWorld;disposeWorld=function(sc){give(sc);return dw.apply(this,arguments)}}
 const bw=buildWorld;buildWorld=T=>{const sc=bw(T),pack=T.d&&T.d.cartoon;if(!pack)return sc;
 try{const rm=[];sc.traverse(o=>{if(o===sc||!(o.isMesh||o.isInstancedMesh||o.isPoints||o.isLine||o.isSprite))return;const g=o.geometry;if(g&&!g.boundingSphere&&g.computeBoundingSphere)g.computeBoundingSphere();
   if(g&&g.boundingSphere&&g.boundingSphere.radius>1000&&o.material&&o.material.type==='MeshBasicMaterial')return;/* sky dome / horizon backdrop */rm.push(o)});
  rm.forEach(o=>{if(o.parent)o.parent.remove(o)});/* removed, not hidden: distance culling turns visibility back on */
  const grp=new THREE.Group();grp.name='cartoonTrack';/* the model's meshes are shared: a second world of the same circuit (a card picture, the race) takes them out of the first. Remember who had them, so they go back when this world is thrown away (the drone preview was left looking at bare ground) */{const o=pack._grp;grp.userData.prev=o&&o.parent&&!o.userData.dead?o:null;if(grp.userData.prev)window.__ctSteal=(new Error()).stack;pack._grp=grp;grp.userData.pack=pack}for(const m of meshes(pack))grp.add(m);sc.add(grp);
  T._bx={segs:[],pts:[]};T._bg=null;/* the removed stock props must not collide */
  if(P.addSeg){const s=new Float32Array(dec(pack.segs).buffer);const sf=pack.sf||1;for(let i=0;i<s.length;i+=4)P.addSeg(T,s[i]*sf,s[i+1]*sf,s[i+2]*sf,s[i+3]*sf,.35)}
  /* escape guard: wherever no real wall stands near the road edge, an invisible barrier 14 m out catches a car before it can leave the map */
  if(P.addSeg)try{const N=T.N,H=new Map(),key=(x,z)=>Math.floor(x/16)+','+Math.floor(z/16);
   for(const q of T._bx.segs){const L=Math.hypot(q[2]-q[0],q[3]-q[1]),n=Math.max(1,Math.ceil(L/8));for(let k=0;k<=n;k++){const x=q[0]+(q[2]-q[0])*k/n,z=q[1]+(q[3]-q[1])*k/n,kk=key(x,z);let l=H.get(kk);if(!l)H.set(kk,l=[]);l.push(x,z)}}
   const near=(x,z,R)=>{const cx=Math.floor(x/16),cz=Math.floor(z/16);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=H.get((cx+a)+','+(cz+b));if(l)for(let k=0;k<l.length;k+=2)if(Math.hypot(l[k]-x,l[k+1]-z)<R)return true}return false};
   const C=new Map();for(let i=0;i<N;i++){const kk=key(T.x[i],T.z[i]);let l=C.get(kk);if(!l)C.set(kk,l=[]);l.push(i)}
   const other=(x,z,i)=>{const cx=Math.floor(x/16),cz=Math.floor(z/16);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=C.get((cx+a)+','+(cz+b));if(l)for(const j of l){let d=Math.abs(j-i);d=Math.min(d,N-d);if(d>30&&Math.hypot(T.x[j]-x,T.z[j]-z)<T.hw[j]+16)return true}}return false};
   for(const sd of[-1,1]){let pv=null;for(let i=0;i<=N;i+=2){const k=i%N,c=Math.cos(T.psi[k]),sn=Math.sin(T.psi[k]),l=sd*(T.hw[k]+14),x=T.x[k]+c*l,z=T.z[k]-sn*l;
     const ok=!T.gap[k]&&!near(x,z,16)&&!other(x,z,k);
     if(ok&&pv)P.addSeg(T,pv[0],pv[1],x,z,.4);pv=ok?[x,z]:null}}
  }catch(e){console.warn('guard',e)}
  if(pack.cpts&&P.addPt){const s=new Float32Array(dec(pack.cpts).buffer);const sf=pack.sf||1;for(let i=0;i<s.length;i+=3)P.addPt(T,s[i]*sf,s[i+1]*sf,s[i+2]*sf)}/* tree trunks */
 }catch(e){console.error('cartoon track',e)}
 return sc};
/* Track Mode card art: a trackside shot of one corner of the bought model (outside of the corner, looking back up the approach).
   Made once per track per session on a small renderer of its own; textures are waited for so the model is not drawn black */
const SHOT={};let shR=null;
P.trackShot=idx=>SHOT[idx]||(SHOT[idx]=new Promise(res=>setTimeout(async()=>{let sc=null,grp=null;try{
 /* never while the live drone view is showing this same circuit: the picture needs the model's meshes, and they can only be in one place */
 for(let w=0;w<600&&P.prepBusy&&P.prepBusy(idx);w++)await new Promise(r=>setTimeout(r,1000));
 const def=Object.assign({},D[idx]);const T=sampleTrack(def);sc=buildWorld(T);sc.traverse(o=>{if(o.name==='cartoonTrack')grp=o});
 /* Nov 13 (Hakan: the map previews use the current shader pack): the same daylight grade the race and the drone view use */
 const uu=window.TODU,sv0=uu?{mul:uu.mul.value.clone(),add:uu.add.value.clone(),sat:uu.sat.value}:null,ct0=P.curTod,ex0=R.toneMappingExposure,be0=P.baseExpo;let look0=null,expo0=1.05;
 try{if(P.applyTod)P.applyTod(sc,T,'day');look0=uu?{mul:uu.mul.value.clone(),add:uu.add.value.clone(),sat:uu.sat.value}:null;expo0=R.toneMappingExposure||1.05}catch(e){console.warn('shot tod',e)}
 if(uu&&sv0){uu.mul.value.copy(sv0.mul);uu.add.value.copy(sv0.add);uu.sat.value=sv0.sat}P.curTod=ct0;R.toneMappingExposure=ex0;P.baseExpo=be0;
 const ims=[];sc.traverse(o=>{const m=o.material;if(m&&m.map&&m.map.image)ims.push(m.map.image)});
 for(let t=0;t<60&&ims.some(im=>!(im.complete&&im.naturalWidth));t++)await new Promise(r=>setTimeout(r,50));
 const N=T.N,k=(def.cartoon&&def.cartoon.carScale)||1,cv_=new Float32Array(N);for(let i=0;i<N;i++){let d=T.psi[(i+6)%N]-T.psi[(i-6+N)%N];d=Math.atan2(Math.sin(d),Math.cos(d));cv_[i]=d/(12*T.sp)}
 /* the corners: local curvature peaks; the second sharpest makes a better picture than the hairpin (often a slow first-gear box) */
 const pk=[];for(let i=0;i<N;i++){const a=Math.abs(cv_[i]);if(a<.012)continue;let top=true;for(let j=-25;j<=25&&top;j++)if(j&&Math.abs(cv_[(i+j+N)%N])>a)top=false;if(top)pk.push(i)}
 pk.sort((a,b)=>Math.abs(cv_[b])-Math.abs(cv_[a]));if(!pk.length)pk.push(Math.round(N*.3));if(pk.length>1)pk.push(pk.shift());/* the hairpin goes last */
 /* the first corner whose view of the approach is not blocked by a bank, wall or building of the model */
 const cam=new THREE.PerspectiveCamera(42,16/9,.5,9000),rc=new THREE.Raycaster(),V=THREE.Vector3;let ok=false;
 for(const a of pk.slice(0,6)){const sg=Math.sign(cv_[a])||1,ps=T.psi[a],rx=Math.cos(ps),rz=-Math.sin(ps),off=-sg*(T.hw[a]+9*k),cx=T.x[a]+rx*off,cz=T.z[a]+rz*off;
  const gh=(T.surf?T.surf(cx,cz,T.y[a]+40).h:T.y[a]);const back=Math.round(70*k/T.sp),b=(a-back+N)%N,f=(a+Math.round(8*k/T.sp))%N;
  const tx=T.x[b]*.6+T.x[f]*.4,tz=T.z[b]*.6+T.z[f]*.4;cam.position.set(cx,Math.max(gh,T.y[a])+4.5*k,cz);cam.lookAt(tx,T.y[a]+.5*k,tz);cam.updateMatrixWorld();
  if(!grp){ok=true;break}let clear=true;for(const q of [a,b,(a-Math.round(back/2)+N)%N]){const to=new V(T.x[q],T.y[q]+1.2*k,T.z[q]),dir=to.clone().sub(cam.position),dl=dir.length();rc.set(cam.position,dir.normalize());rc.far=dl-3*k;if(rc.intersectObject(grp,true).length){clear=false;break}}
  if(clear){ok=true;break}}
 if(!shR){shR=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});shR.outputEncoding=THREE.sRGBEncoding;shR.toneMapping=THREE.ACESFilmicToneMapping;shR.toneMappingExposure=1.05;shR.setPixelRatio(1)}
 /* full HD, rendered half as big again and scaled down, so the previews stay sharp at any size */shR.setSize(1920,1080,false);if(sc.fog&&sc.fog.far)sc.fog.far=Math.max(sc.fog.far,2400);if(uu&&look0){uu.mul.value.copy(look0.mul);uu.add.value.copy(look0.add);uu.sat.value=look0.sat}shR.toneMappingExposure=expo0;try{shR.render(sc,cam)}finally{if(uu&&sv0){uu.mul.value.copy(sv0.mul);uu.add.value.copy(sv0.add);uu.sat.value=sv0.sat}}
 const out=document.createElement('canvas');out.width=1920;out.height=1080;const og=out.getContext('2d');og.imageSmoothingQuality='high';try{og.filter='saturate(1.05) contrast(1) brightness(1.1)'}catch(e){}og.drawImage(shR.domElement,0,0,1920,1080);res(out)}
 catch(e){console.error('track shot',e);delete SHOT[idx];res(null)}
 finally{if(sc){if(P._ctGive)P._ctGive(sc);if(grp&&grp.parent)grp.parent.remove(grp);
  /* Nov 13: nobody else is showing this circuit, so its model is let go (it stayed in memory, and on the picture renderer's graphics memory, for
     every circuit a picture was made of: eight whole circuits after the first start). It is decoded again when the circuit is raced */
  try{const pk=grp&&grp.userData.pack;if(pk&&!grp.userData.gave&&pk._grp===grp){for(const m of grp.children.slice()){grp.remove(m);if(m.geometry)m.geometry.dispose();const mm=m.material;if(mm&&mm.map)mm.map.dispose()}pk._m=null;pk._grp=null}}catch(e){}
  try{disposeWorld(sc)}catch(e){}}}},30)));
P.trackShotReset=idx=>{delete SHOT[idx]};
P.trackShotCached=idx=>SHOT[idx]&&SHOT[idx]._v||null;
/* a shot saved from an earlier session (title.js keeps them in IndexedDB) */
P.trackShotSeed=(idx,cv)=>{const pr=Promise.resolve(cv);pr._v=cv;SHOT[idx]=pr};
{const ts=P.trackShot;P.trackShot=idx=>{const pr=ts(idx);pr.then(v=>{if(v&&SHOT[idx])SHOT[idx]._v=v});return pr}}
/* 0.02: Quickplay mode scenes (and the main menu background): the cars acting out each mode on a real track, shot like a racing game's
   promo stills: low chase, side tracking, head-on, high and low three-quarter shots. The background gets the motion blur (a zoom out
   of the lead car, or a pan for the side shots) and the cars are drawn sharp on top. Each scene is made once and kept (title.js stores
   it in IndexedDB). cars: [id, metres behind the anchor (negative = ahead), metres to the side, opacity]; cam/look: [ahead, side, up]
   from the anchor; out:1 puts the camera on the outside of the corner */
const MNS={};let mnR=null;
P.MENU_SCENES=[
 /* the main menu's own scenes on the game's real tracks. Cars are kept whole in the frame and near its middle (the framing step below);
    only the wide shots (w:1) show a car small or let one run off the edge */
 {cars:[['c79',0,-.8],['c102',5.5,1.2]],cam:[6.5,3.6,.5],look:[-1,0,.9],fov:30,blur:'zoom',amt:.045,trk:2},
 {cars:[['c46',0,0]],cam:[-.6,7.5,.6],look:[-.6,0,.65],fov:34,blur:'pan',amt:.06,trk:7},
 {cars:[['c8',0,-1.3],['c34',5,1.4]],cam:[-12,2.4,.9],look:[1,0,1],fov:30,blur:'zoom',amt:.045,trk:3},
 {cars:[['c13',0,0]],cam:[7,3.4,.5],look:[0,0,.8],fov:30,blur:'zoom',amt:.04,trk:5},
 {cars:[['c33',0,-1],['c30',6,1.4]],cam:[-16,-1,1.2],look:[0,0,1],fov:30,blur:'zoom',amt:.04,trk:1},
 {cars:[['c110',0,0]],cam:[-.8,-7,.55],look:[-.8,0,.7],fov:34,blur:'pan',amt:.05,trk:8},
 {cars:[['c128',0,-1.4],['c20',3,1.5]],cam:[10,5,4],look:[-1,0,.8],fov:30,blur:'zoom',amt:.035,trk:4}];
P.MENU_N=P.MENU_SCENES.length;
P.menuShotCached=k=>MNS[k]&&MNS[k]._v||null;
P.menuShotSeed=(k,cv)=>{const pr=Promise.resolve(cv);pr._v=cv;MNS[k]=pr};
P.menuTrack=k=>{const q=P.quickTracks?P.quickTracks():[0];return q[(P.MENU_SCENES[k].trk||0)%q.length]};
/* the car models come with their front wheels steered (about 25 degrees): for a car at speed they are turned back straight */
const straightWheels=m=>P.straightWheels&&P.straightWheels(m);
P.menuShot=k=>MNS[k]||(MNS[k]=new Promise(res=>setTimeout(async()=>{let sc=null;const W=(innerWidth*(devicePixelRatio||1)>2000)?3840:1920,H=W*9/16,SSm=W>1920?1:2/* Nov 2: rendered at 4K and filtered down; round 31: on big or retina screens the picture itself is 4K */,cars=[];try{
 const S=P.MENU_SCENES[k],idx=P.menuTrack(k),def=Object.assign({},D[idx]),T=sampleTrack(def);sc=buildWorld(T);
 const ims=[];sc.traverse(o=>{const m=o.material;if(m&&m.map&&m.map.image)ims.push(m.map.image)});
 for(let t=0;t<60&&ims.some(im=>!(im.complete&&im.naturalWidth));t++)await new Promise(r=>setTimeout(r,50));
 const N=T.N,ang=i=>{let d=T.psi[(i+1)%N]-T.psi[i];return Math.atan2(Math.sin(d),Math.cos(d))};
 /* the anchor: the quietest stretch of road (a different one for each scene), or for a corner shot the sharpest bend */
 const span=Math.round(45/T.sp),sc_=[];for(let i=0;i<N;i+=4){let s=0,c=0;for(let j=-span;j<=span;j++){const q=ang((i+j+N)%N);s+=Math.abs(q);if(Math.abs(j)<span/3)c+=q}sc_.push([S.corner?-Math.abs(c):s,i,c])}sc_.sort((a,b)=>a[0]-b[0]);
 const pick=[];for(const e of sc_){if(pick.every(p=>Math.min(Math.abs(p[1]-e[1]),N-Math.abs(p[1]-e[1]))>span*2))pick.push(e);if(pick.length>4)break}
 const A=pick[(S.corner?0:k)%pick.length],a=A[1],sg=S.out?-(Math.sign(A[2])||1):1,at=d=>(a-Math.round(d/T.sp)+N*4)%N,pos=(j,l,h)=>new THREE.Vector3(T.x[j]+Math.cos(T.psi[j])*l,T.y[j]+h,T.z[j]-Math.sin(T.psi[j])*l);
 const p0=pos(a,0,0),fw=pos((a+1)%N,0,0).sub(pos((a-1+N)%N,0,0)).setY(0).normalize(),rt=new THREE.Vector3(Math.cos(T.psi[a]),0,-Math.sin(T.psi[a])),rel=([f,l,h])=>p0.clone().addScaledVector(fw,f).addScaledVector(rt,l*sg).add(new THREE.Vector3(0,h,0));
 let hero=null;
 for(const [id,d,l,fade] of S.cars){const src=CAR_MODELS[P.modelOf(id,0)];if(!src)continue;const j=at(d),lw=Math.max(-T.hw[j]+1.3,Math.min(T.hw[j]-1.3,l));
  const model=src.clone(true);straightWheels(model);const g=new THREE.Group(),c=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);c.add(ctd);g.add(c);ctd.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),s=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
  ctd.position.set(-ct.x,-bb.min.y,-ct.z);c.scale.setScalar(s);c.rotation.y=(sz.x>sz.z?Math.PI/2:0)+Math.PI;g.position.copy(pos(j,lw,0));g.rotation.set(0,T.psi[j],0,'YXZ');
  if(fade)model.traverse(o=>{if(!o.isMesh)return;const f=m=>{const q=m.clone();q.transparent=true;q.opacity=fade;q.depthWrite=false;return q};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});
  g.userData.f=fade;/* a soft contact shadow under the car */{const sh=document.createElement('canvas');sh.width=sh.height=128;const q=sh.getContext('2d'),gr=q.createRadialGradient(64,64,6,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,128,128);
   const cs=new THREE.Mesh(new THREE.PlaneGeometry(2.8,5.8),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sh),transparent:true,depthWrite:false,opacity:fade?fade*.6:.85}));cs.rotation.x=-Math.PI/2;cs.position.y=.04;g.add(cs)}
  sc.add(g);cars.push(g);if(!hero)hero=g}
 const S2=S.pair&&cars[1];
 const cam=new THREE.PerspectiveCamera(S.fov||34,W/H,.3,9000);cam.position.copy(rel(S.cam));cam.lookAt(rel(S.look));cam.updateMatrixWorld();
 /* framing: the whole group of cars is brought to the middle of the free space left of the menu's panel (a third of the way across, a little below the middle:
    the panel starts about two thirds across) and kept inside it, so nothing clips. Only wide shots (w:1) are left as they are */
 if(!S.w){const pts=[];cars.forEach(c=>{if(c.userData.f)return;const q=new THREE.Box3().setFromObject(c);for(let i=0;i<8;i++)pts.push(new THREE.Vector3(i&1?q.max.x:q.min.x,i&2?q.max.y:q.min.y,i&4?q.max.z:q.min.z))});
  const span=()=>{let a=9,z=-9,b=9,t=-9;for(const p of pts){const v=p.clone().project(cam);a=Math.min(a,(v.x+1)/2);z=Math.max(z,(v.x+1)/2);b=Math.min(b,(1-v.y)/2);t=Math.max(t,(1-v.y)/2)}return [a,z,b,t]};let [a,z,b,t]=span(),n=0;
  while(pts.length&&(z-a>.56||t-b>.6)&&n++<20){cam.fov*=1.06;cam.updateProjectionMatrix();[a,z,b,t]=span()}
  if(pts.length){const oy=Math.max(-.16,Math.min(.16,(b+t)/2-.53));cam.setViewOffset(W,H,((a+z)/2-.33)*W,oy*H,W,H);cam.updateMatrixWorld()}}
 if(!mnR){mnR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});mnR.outputEncoding=THREE.sRGBEncoding;mnR.toneMapping=THREE.ACESFilmicToneMapping;mnR.toneMappingExposure=1.08;mnR.setPixelRatio(1)}
 mnR.setSize(W*SSm,H*SSm,false);if(sc.fog&&sc.fog.far)sc.fog.far=Math.max(sc.fog.far,2400);mnR.setClearColor(0,1);mnR.render(sc,cam);
 const GR='saturate(1.45) contrast(1.12)'/* punchier colour, like a cover shot */,raw=document.createElement('canvas');raw.width=W;raw.height=H;{const rx=raw.getContext('2d');rx.imageSmoothingQuality='high';rx.filter=GR;rx.drawImage(mnR.domElement,0,0,W,H)}
 /* the cars alone, on a clear background, to go over the blurred picture */
 const hid=[];sc.traverse(o=>{if(o===sc||o.isLight||cars.includes(o))return;let p=o.parent,inCar=false;while(p){if(cars.includes(p)){inCar=true;break}p=p.parent}if(inCar)return;
  if(o.isMesh||o.isPoints||o.isLine||o.isSprite||o.isInstancedMesh){if(o.visible){o.visible=false;hid.push(o)}}});
 const bgk=sc.background;sc.background=null;mnR.setClearColor(0,0);mnR.render(sc,cam);sc.background=bgk;hid.forEach(o=>o.visible=true);
 const carL=document.createElement('canvas');carL.width=W;carL.height=H;{const cx=carL.getContext('2d');cx.imageSmoothingQuality='high';cx.filter=GR;cx.drawImage(mnR.domElement,0,0,W,H)}
 let fx=W/2,fy=H*.55;if(hero){const v=new THREE.Vector3(0,1,0).applyMatrix4(hero.matrixWorld);if(S2)v.add(new THREE.Vector3(0,1,0).applyMatrix4(S2.matrixWorld)).multiplyScalar(.5);v.project(cam);fx=(v.x+1)/2*W;fy=(1-v.y)/2*H}
 const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d'),amt=(S.amt||.05)*.55;/* lighter motion blur: the background reads sharper */
 for(let i=0;i<14;i++){g.globalAlpha=1/(i+1);if(S.blur==='pan'){const dx=(i/13-.5)*amt*W;g.setTransform(1,0,0,1,dx,0)}else{const s=1+amt*i/13;g.setTransform(s,0,0,s,fx*(1-s),fy*(1-s))}g.drawImage(raw,0,0)}
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(carL,0,0);res(out)}
 catch(e){console.error('mode shot',e);delete MNS[k];res(null)}
 finally{if(sc){cars.forEach(c=>sc.remove(c));/* the car models are shared with the garage: only the track is disposed */try{disposeWorld(sc)}catch(e){}}}},30)));
{const ms=P.menuShot;P.menuShot=k=>{const pr=ms(k);pr.then(v=>{if(v&&MNS[k])MNS[k]._v=v});return pr}}
/* the bought models are built at their real size, which dwarfs our cars: on these tracks the cars are drawn bigger (carScale), and the
   chase camera, wall contact and car-to-car contact grow with them. Physics speeds are unchanged. */
const K=()=>{const R=typeof RACE!=="undefined"?RACE:null,d=R&&R.T&&R.T.d;return d&&d.cartoon&&d.cartoon.carScale||1};
/* the car as drawn: on the bought rally stages it is only a little above real size (Nov 9: "the cars are WAYY too big"); K() still scales the physics, the AI and the camera model */
P.VK=()=>VK();const VK=()=>{const R=typeof RACE!=="undefined"?RACE:null,d=R&&R.T&&R.T.d;return d&&d.cartoon&&d.cartoon.stage&&!d.cartoon.mapScaled?(P.stageCarK||1.22)/* Nov 10 (Hakan: "the car should be bigger, just a lil"): was 1.1 */:K()};
/* Track mode on any circuit (the Nordschleife too) gets the same handling as the model tracks: grip that builds with speed, harder brakes,
   the steering feel and the smoothed camera. Top speed, pickup, time scale and the dial factor stay model-track only (those make up for
   the models' size; the Nordschleife is real size) */
/* Track-mode gold on the Nordschleife follows the new handling (CPU time-trial lap 437.1 s with the round 15 grip; base ref was set at 435.1 s) */
P.trkMedK=Object.assign(P.trkMedK||{},{[P.RING_IDX]:1.005});
/* Track Mode itself (circuit time trials and track races), not just a model track: the v0.19 handling and steering feel apply only here */
const TM=()=>{const R=typeof RACE!=="undefined"?RACE:null,f=R&&R.cfg;return !!(f&&(f.trackRace||f.circuit))};P.trackMode=TM;
/* Track Mode steering sensitivity: the slider's 1.0 here is the old 0.55 (Hakan's sweet spot); other modes keep the slider as it is */
P.tmSteer=c=>P.arcHum&&P.arcHum(c)?P.arcSteerK(c):c&&c.human&&!c.forceAI&&TM()?.55:1;
const MS=()=>{const R=typeof RACE!=="undefined"?RACE:null,d=R&&R.T&&R.T.d;return !!(d&&d.cartoon&&d.cartoon.mapScaled)};P.mapScaled=MS;
const TRK=()=>{if(K()>1||MS())return true;const R=typeof RACE!=="undefined"?RACE:null,f=R&&R.cfg;return !!(f&&(f.trackRace||f.circuit))};P.trkPhys=TRK;
const uv=updateVisual;updateVisual=function(c,T,t){const m=c&&c.m,k=VK();if(m&&m.g)m.g.scale.setScalar(1);const r=uv.apply(this,arguments);
 if(m&&m.g&&k!==1&&m.g.visible!==false){m.g.scale.setScalar(k);m.g.position.y+=(k-1)*.95;if(m.sh){m.sh.scale.x*=k;m.sh.scale.y*=k}}return r};
/* chase camera: pulled back less than the car grew (the car fills more of the screen and the camera sits nearer the road, so the ground
   streams past faster), plus a wider view and a light buzz at speed: the big tracks otherwise feel slow with big cars */
/* the camera reads a smoothed speed: c.sp twitches by up to 0.8 m/s per frame on the hills and the camera's height, distance and view
   width all follow speed, which made the picture jitter while the car itself moved smoothly */
const so=soloCam;soloCam=function(c,dt,out){const sp0=c.sp||0;c._csp=c._csp==null?sp0:c._csp+(sp0-c._csp)*Math.min(1,(dt||.016)*3);const dk=P.dialK(),cap=150/(2.237*dk)/* round 17: past 150 on the dial the view stops widening and the camera stops pulling back (it felt unreal) */;c.sp=TRK()?Math.min(c._csp,cap):c._csp;try{so.apply(this,arguments)}finally{c.sp=sp0}const k=VK();if(c.fin||!TRK())return;const f=1+(k-1)*.5,y=c.camY==null?c.y:c.camY;
 out.p.set(c.x+(out.p.x-c.x)*f,y+(out.p.y-y)*f,c.z+(out.p.z-c.z)*f);out.l.set(c.x+(out.l.x-c.x)*f,y+(out.l.y-y)*f,c.z+(out.l.z-c.z)*f);
 const v=Math.max(0,Math.min(1,((c._csp||0)*2.237*dk-40)/110)),hb0=c.camMode?1:Math.min(1,c.tnB||0),hk_=hb0*hb0*(3-2*hb0);out.f=Math.min(out.f+v*(5-2*hk_),((window.PTO&&PTO.fov)||58)+16-4*hk_);/* round 21: the hood view's narrower widening blends in with the camera (it switched at the halfway point and the view popped 4 degrees) */
 /* hood view on these tracks: the stock one sat 1 m up inside a car drawn 1.8x and tilted the view with the raw body pitch, so crests and dips
    made it lurch and clip the bonnet. Here it rides at the big car's eye height and the tilt follows a smoothed pitch */
 const hb=c.tnB||0;if(hb>.002&&!c.camMode){const kk=hb*hb*(3-2*hb),fx=Math.sin(c.yaw),fz=Math.cos(c.yaw),a=1-Math.exp(-(dt||.016)*6);c._hp=c._hp==null?c.pitch:c._hp+(c.pitch-c._hp)*a;
  const ey=c.y+.95*k+.35,ex=c.x+fx*.9*k,ez=c.z+fz*.9*k,ly=ey-Math.tan(c._hp)*40-.6;out.p.set(out.p.x+(ex-out.p.x)*kk,out.p.y+(ey-out.p.y)*kk,out.p.z+(ez-out.p.z)*kk);out.l.set(out.l.x+(ex+fx*40-out.l.x)*kk,out.l.y+(ly-out.l.y)*kk,out.l.z+(ez+fz*40-out.l.z)*kk)}else c._hp=c.pitch};/* speed streaks removed by request */
/* speed streaks at the screen edges, faint from about 55 km/h, strongest from 215 km/h up (model tracks only) */
let sfx=null,sfxV=0;const speedFx=(c,v)=>{if(!c.human)return;if(!sfx){sfx=document.createElement('div');sfx.id='ptSpeedFx';
  sfx.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;mix-blend-mode:screen;background:repeating-conic-gradient(from 0deg at 50% 46%,rgba(255,255,255,.0) 0deg,rgba(255,255,255,.0) 2.2deg,rgba(255,255,255,.55) 2.5deg,rgba(255,255,255,0) 2.8deg,rgba(255,255,255,0) 5.3deg);-webkit-mask:radial-gradient(ellipse 62% 58% at 50% 46%,transparent 55%,#000 100%);mask:radial-gradient(ellipse 62% 58% at 50% 46%,transparent 55%,#000 100%)';
  document.body.appendChild(sfx)}
 sfxV+=(v-sfxV)*.15;sfx.style.opacity=(Math.min(1,sfxV)**2*.09).toFixed(3)};
{const hide=()=>{if(sfx)sfx.style.opacity=0;sfxV=0};const cr=P.cleanupRace;if(cr)P.cleanupRace=function(){hide();return cr.apply(this,arguments)};setInterval(()=>{if(sfx&&(typeof scr==='undefined'||scr!=='game'||K()===1))hide()},400)}
/* these circuits are full size and the cars drawn big, so at true speeds they crawl past the scenery: cars here are 25% quicker in every
   respect (top speed, acceleration, braking and grip together, so the handling balance stays the same) */
/* the dial on these tracks: the models are about 2.4x real size and run TS times fast, so the ground goes by at about TS/2.4 of the
   physics speed. The dial shows that felt speed (it read 100 mph where it looked like 60) */
P.dialK=()=>K()>1?.6:1;
{const l0=P.launch;P.launch=function(cfg){const r=l0.apply(this,arguments);const T=typeof RACE!=="undefined"&&RACE&&RACE.T;if(T&&!(T.d&&T.d.cartoon)){if(TRK()){T.alat=ALAT;T.cbrk=24;T.dfk=DFK;T.dfmax=DFMAX}else{delete T.alat;delete T.cbrk}}return r}}
const SPD=1.25,TOPK=1.32,ACCK=.46,TS=1.4,BRKK=.42;/* round 19: top speed and pickup both about 12% lower (were 1.5 and .52) */{const m0=P.mul;P.mul=c=>{const m=m0?m0(c):{acc:1,top:1,grip:1,brk:1};m.brk*=(window.PT8_BRKK||BRKK);/* round 18: brakes at 42% for every car, everywhere (130 mph to a stop took about 1.3 s of game time; now about 3 s, closer to a real car) */if(K()>1){m.top*=TOPK;{const r=Math.min(.99,(c.sp||0)/Math.max(1,((c.cs&&c.cs.top)||40)*m.top));m.acc*=ACCK*Math.min(4,(1-.5*r)/Math.max(.08,1-r))}}if(TRK()){/* the base pull fades in a straight line to zero at top speed (100-200 mph crawled); this keeps it strong to about 85% of top *//* top speed 50% up and full pickup: these long tracks felt slow (x1.1 pickup gave 0-60 mph in 2.5 s, x.6 felt sluggish) */if(!(MS()&&c.human&&!c.forceAI)){m.brk*=SPD;m.grip*=SPD}/* the tyre bite grip.js gives human drivers, for the CPU too here (it was a big part of why they were so slow) */if(!(c.human&&!c.forceAI)&&c.onRoad&&!c.cool)m.grip*=(window.PT8_GRIPK||1.4)}return m}}
/* flat out on these tracks in gear n: the same pull as above against the drag (for the dial, realstats.js) */
P.flatBig=(c,n)=>{const g=P.GT(c)[n],T0=c.top*g.top,T=T0*TOPK;let lo=5,hi=T;for(let i=0;i<40;i++){const v=(lo+hi)/2,r=v/T,a=c.acc*g.acc*P.band(v/T0)*ACCK*Math.min(4,(1-.5*Math.min(.99,r))/Math.max(.08,1-r));if(a*(1-r)>.0007*v*v)lo=v;else hi=v}return lo};
/* cornering grip. The arcade model turns as tight as the steering asks at any speed (well over 3 g at 100 mph), so a 40 mph corner went
   at 100. On these tracks the tyres hold about ALAT (1.6 g, scaled by the car's grip and the surface):
   every car (yours and the CPU's): the nose still turns in as sharply as you steer (up to 1.7x what the tyres hold), but the direction you travel can only
     bend at the grip limit, so pushing too hard makes the car slide with the nose in (a drift you can catch), never a dead push wide.
     A first version capped the steering itself: with keyboard steering that felt like heavy understeer everywhere. */
/* grip grows with speed like downforce: 1.6 g in slow corners, about 2.6 g at 160 km/h, 3.5 g from 200 km/h, so slow corners stay real
   and fast sweepers can be taken flat out instead of the car pushing wide at speed */
/* steering feel by the speed on the dial: the low gears turned sharper than the high ones by 4 to 1 (about 80 degrees a second at
   20-30 mph, 18 at 160), so slow corners felt twitchy and fast ones numb. This evens it out to about 2 to 1 */
/* scaled x.8 overall by request (it was too sharp everywhere) */
/* round 17: the steering angle follows the speed only, never the gear. Round 20: the speed curve (STKP) is gone, see the turn-rate target below */
/* downforce-like growth, toned down (it reached 2.2x and cornered like an F1 car): up to 1.5x from about 200 km/h */
/* round 21 (player only), by the speed on the dial: HG = more tyre at speed (none to 90 mph, +20% from 130: the understeer at 120 felt
   like what 220 should give, still a little more push than the mid range); SF = how much of the turn limit full lock asks for: 95% in
   first gear, 75% from 30 to 80 mph (it felt sharper there than first gear), back to all of it from 110 */
const DM=v=>v*2.237*P.dialK(),HG=v=>(1+.45*Math.min(1,Math.max(0,(DM(v)-60)/50)))*(TM()?1+.05*Math.min(1,Math.max(0,(DM(v)-75)/10)):1);/* round 26 (Track Mode): 5% more tyre from 85 mph (ramping in from 75), so fast corners push wide 5% less *//* round 22: +45% by 110 mph, ramping from 60 (was +20% from 90 to 130: past 80 the turn was still far too wide) */
/* round 23: the 60-80 mph ramp to full lock made the car turn faster the faster it went (51 deg/s at 60, 60 at 80). Now the turn rate
   never climbs with speed: about 51 deg/s from 60 to 120 mph, then easing off. Corners past 80 still turn about 25% tighter than before v0.18 */
/* round 24: the low gears a little sharper (first +8%, 30-60 mph +12%), 3rd gear (80-110) as it was */
/* round 25 (first gear +5%) was too sensitive: back to round 24, which Hakan called perfect */
const SFP=[[0,1.03],[20,1.03],[30,.84],[60,.84],[80,.87],[100,.92],[120,1]],SFP0=[[0,.95],[20,.95],[30,.75],[60,.75],[80,1]]/* v0.18, outside Track Mode */,SF=m=>{const p=TM()?SFP:SFP0;if(m<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(m<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(m-a[0])/(b[0]-a[0])}return p[p.length-1][1]};
const gripAt=(c,mt)=>{const v=c.sp||0;return (c._tyK||1)*ALAT*Math.min(DFMAX,1+DFK*(v/35)*(v/35))*((c.cs&&c.cs.grip)||1)*(P.lawn&&P.lawn(c)?1:(mt.grip||1))/* round 23: grass slows the player but never cuts the steering */*(c.human&&!c.forceAI?(c.in&&c.in.br>0&&c.in.th<=0?1.15:1)*HG(v)*(TM()?.95:1)/* round 24: Track Mode handling 5% down (Hakan: too good) */:1)/* round 20: trail braking, the weight on the fronts gives 15% more bite (player only, so the CPU laps and gold times stay put) */};
P.simGrip=gripAt;/* Nov 8: the Sim handling layer (sim.js) uses the same tyre budget */
{const ip0=P.inPost;P.inPost=(c,dt)=>{if(ip0)ip0(c,dt);if(!TRK()||!c.in||c.exp>0)return;if(P.arcHum&&P.arcHum(c))return;/* Nov 9: the player drives the Quick Play handling everywhere (arcade.js) */const vf=c.vx*Math.sin(c.yaw)+c.vz*Math.cos(c.yaw);if(vf<6)return;
 const mt=c.mt||{grip:1},a=gripAt(c,mt),sr=2.5-Math.min(c.sp,40)*.03,hk=Math.min(1.45,Math.max(.85,1+(((c.cs&&c.cs.grip)||1)-1)*2.6)),mx=a/(vf*sr)*(c.human&&!c.forceAI?1.4*hk:1.25)/* CPU drivers keep the old line, so their lap times and the gold times stay put */;
 /* the nose turns in up to 1.4x what the tyres hold (was 1.25x, before that 1.7x): asking for more pushes the car wide. The Handling rating
    moves that line: about 1.2x for the softest road cars (0.96), 1.6x at 1.05, 2x for GT3 cars like the R8 LMS (1.16) */
 /* calmer steering at low speed (first gear felt twitchy): full lock gives 60% of the old turn rate at walking pace, all of it from 90 km/h */
 /* round 20: full lock now asks for a turn rate, not a fraction of the old one. It is the tighter of a fixed smallest turn (6.5 m radius,
    grown with the drawn car size) and what the tyres hold (x1.1, more with Handling). The old speed curve shrank the steering as the car
    slowed (60% at 30 mph), so braking into a corner made it turn wider than it did at speed: the understeer under braking */
 const hm=c.human&&!c.forceAI;if(hm){const sb=(2.25-.033*Math.min(c.sp,42))*Math.min(1,vf/6),w=Math.min(vf/(6.5*K()),a*(P.simOn&&P.simOn(c)?1.35:1.1)*hk/vf);const lo=SF(DM(vf));c.in.st=clamp(c.in.st||0,-1,1)*w*lo/sb}const st=c.in.st||0;
 const mx2=hm?1e9:mx;if(Math.abs(st)>mx2){c.in.st=Math.sign(st)*mx2;/* understeer scrub: steering far past the limit (turning in too fast) bleeds speed as the fronts push */if(hm&&Math.abs(st)>mx2*1.35){const e=Math.min(1,Math.abs(st)/mx2-1.35),k=1-e*.5*(dt||.016);c.vx*=k;c.vz*=k}}}}
{const sg0=stepCar;stepCar=function(c,dt){const vx0=c.vx,vz0=c.vz,y0=c.yaw,yr0=c.yr,r=sg0.apply(this,arguments);
 if(!TRK()||c.exp>0||!(dt>0))return r;
 /* Nov 8: Sim handling takes over the sideways motion and the yaw (sim.js); it hands back to the arcade code below at walking pace */
 if(P.simOn&&P.simPost&&P.simOn(c)&&P.simPost(c,dt,vx0,vz0,y0,yr0))return r;
 /* minimum turning circle at low speed (about 5.5 m for a road car, grown with the drawn size): below about 40 km/h the grip limit below
    does not apply and the arcade steering pivoted the car almost on the spot */
 const ah_=P.arcHum&&P.arcHum(c);{const vf=Math.abs(c.vx*Math.sin(c.yaw)+c.vz*Math.cos(c.yaw));if(vf<12&&!(c.respT>0)&&c.m&&c.m.wheels.some(w=>w.g)){const mx=(vf+.25)*dt/(ah_?4.4*VK():5.5*K()),d=wr(c.yaw-y0);
  if(Math.abs(d)>mx){c.yaw=y0+Math.sign(d)*mx;if(Math.abs(c.yr||0)>mx/dt)c.yr=Math.sign(c.yr)*mx/dt}}}if(ah_)return r;/* Nov 9: no grip cap or nose easing for the player: Quick Play handling */const s0=Math.hypot(vx0,vz0),s1=Math.hypot(c.vx,c.vz);if(s0<6||s1<6||!c.m||!c.m.wheels.some(w=>w.g))return r;
 const mt=c.mt||{grip:1},a=gripAt(c,mt),h0=Math.atan2(vx0,vz0),h1=Math.atan2(c.vx,c.vz),d=wr(h1-h0),mx=a*dt/s1;
 if(Math.abs(d)>mx){const h=h0+Math.sign(d)*mx;c.vx=Math.sin(h)*s1;c.vz=Math.cos(h)*s1}
 /* past about 35 degrees of slide the nose is eased back toward the travel direction, so a slide never turns into a spin */
 const bk_=c.vx*Math.sin(c.yaw)+c.vz*Math.cos(c.yaw)<0,hv=Math.atan2(c.vx,c.vz)+(bk_?Math.PI:0),sl=wr(c.yaw-hv);/* reversing: measured against the backwards direction (round 19: it took the 180 degrees between nose and travel for a slide and swung the car round in circles) */if(Math.abs(sl)>.3){c.yaw-=Math.sign(sl)*(Math.abs(sl)-.3)*Math.min(1,dt*6);c.yr*=.9}/* (was .6: the excess became a nose-in slide; now the car mostly runs wide, nose along its path) */
 return r}}
/* hood camera: on these tracks only under something overhead (T.ov from the model) */
/* it starts early (looking about 1.7 s ahead at the current speed) and blends in and out slowly, so the switch is finished by the time the
   bridge passes overhead instead of snapping at it */
/* sense of speed: the models are built 2.4x real size and the cars drawn 1.8x to match, so the road streamed past at little more than half
   the speed the dial showed. Cars on these tracks run their physics TS times faster than the clock: the dial still reads physics speed,
   but the car covers TS times the ground per real second (lap times and medals are real seconds) */
{const ts0=stepCar;stepCar=function(c,dt){const k=K()>1;DRAG=k?.0007*.4:.0007;/* less air drag there too: it ate the pull from 100 mph up */if(!k)return ts0.call(this,c,dt);
 /* fixed small physics steps: with big frame times (slow PCs, uneven frames) the car bounced where the slope changes on the hills */
 const d=dt*TS,n=Math.max(1,Math.ceil(d/(1/200)));let r;for(let i=0;i<n;i++)r=ts0.call(this,c,d/n);return r}}
{const sc0=stepCar;stepCar=function(c,dt){const r=sc0.apply(this,arguments);const R=typeof RACE!=='undefined'?RACE:null,T=R&&R.T;if(T&&T.ov){const N=T.N,i0=((c.idx|0)%N+N)%N,ah=Math.ceil(Math.max(20,(c.sp||0)*1.7)/T.sp);
  let on=false;for(let j=-1;j<=ah&&!on;j++)if(T.ov[(i0+j+N)%N])on=true;c.inTn=on&&!!c.onRoad;c.tnR=1.9}return r}}
/* grid: each car stands in one of the boxes painted on the model's start straight (front row first) */
/* Nov 16 (Hakan: the grids are misaligned): the painted boxes are used while they sit on the road. Packs with fewer boxes than cars carry the pattern on
   backwards (same columns, the same row gap), and a pack whose boxes lie off the road (the Florence pit side) falls back to the plain two-wide grid. */
/* Dec 18 (Hakan: cars on the wrong side or off centre on the newer maps): the painted boxes are fitted to a clean two-column pattern (each column's offset
   from the centreline, its front box, one row gap for the whole grid), and every car is placed from that pattern: always square to the road, nose
   forward, in its column, never two cars in one box. A pack whose boxes do not make two sensible columns uses the plain two-wide grid. */
function gridInfo(T,pk){if(pk._gi&&pk._giT===T.N)return pk._gi;const N=T.N,sl=pk.slots||[],sp=T.sp,L=N*sp;const pts=[];
 for(const q of sl){let bi=0,bd=1e18;for(let i=0;i<N;i++){const d=(T.x[i]-q[0])**2+(T.z[i]-q[1])**2;if(d<bd){bd=d;bi=i}}
  const ps=T.psi[bi],tx=Math.sin(ps),tz=Math.cos(ps),dx=q[0]-T.x[bi],dz=q[1]-T.z[bi];let a=bi*sp+dx*tx+dz*tz;if(a>L/2)a-=L;
  pts.push({a,l:dx*Math.cos(ps)-dz*Math.sin(ps),hw:T.hw[bi]})}
 /* only the 16 boxes nearest the line: stray painted marks further back (Florence) used to break the two-column split */
 pts.sort((x,y)=>y.a-x.a);pts.length=Math.min(pts.length,16);
 let gi={ok:false};
 if(pts.length>=4){const ls=pts.map(p=>p.l).sort((x,y)=>x-y);let g=0,gk=0;for(let i=1;i<ls.length;i++)if(ls[i]-ls[i-1]>g){g=ls[i]-ls[i-1];gk=i}const cut=(ls[gk-1]+ls[gk])/2;
  const med=v=>{const w=v.slice().sort((x,y)=>x-y);return w.length?w[w.length>>1]:0};
  const mk=c=>{c=c.sort((x,y)=>y.a-x.a).slice(0,8);const d=[];for(let i=1;i<c.length;i++)d.push(c[i-1].a-c[i].a);return{n:c.length,a:c.length?c[0].a:0,l:med(c.map(p=>p.l)),d:med(d),hw:c.length?c[0].hw:0,s:c.map(p=>({a:p.a,l:p.l}))}};
  let A=mk(pts.filter(p=>p.l>cut)),B=mk(pts.filter(p=>p.l<=cut));
  /* Dec 19: where the painted grid runs into a bend the race line drifts across it, so no clean lateral gap: take the boxes in turn (they alternate sides) */
  if(!(g>2.5&&A.n>=3&&B.n>=3)){const o=pts.slice().sort((x,y)=>y.a-x.a),P0=mk(o.filter((p,i)=>!(i&1))),P1=mk(o.filter((p,i)=>i&1));if(Math.abs(P0.l-P1.l)>2.5){A=P0.l>P1.l?P0:P1;B=A===P0?P1:P0;g=Math.abs(P0.l-P1.l)}}
  const gap=med([A.d,B.d].filter(x=>x>0));
  const ok=A.n>=3&&B.n>=3&&g>2.5&&gap>4.5&&gap<26&&Math.abs(A.l)<A.hw+.5&&Math.abs(B.l)<B.hw+.5&&A.a<6&&B.a<6&&A.a>-40&&B.a>-40;
  if(ok){const pole=A.a>=B.a?A:B,two=pole===A?B:A;/* side-by-side rows keep their stagger; a staggered pattern keeps its half-row offset */gi={ok:true,cols:[pole,two],gap}}}
 pk._giT=T.N;return pk._gi=gi}
P.gridInfo=gridInfo;
P.gridHook=(T,c,slot)=>{const pk=T.d&&T.d.cartoon;if(!pk)return false;const gi=gridInfo(T,pk);if(!gi.ok)return false;const N=T.N,sp=T.sp;
 const C=gi.cols[slot&1],r=slot>>1;/* the slot is the painted line across the front of the box: the car stands with its nose just behind it */
 /* each car sits in its own painted box (so a grid that runs into a bend is followed box by box); past the last box the spacing carries on */
 const sl=C.s&&C.s[r],lb=C.s&&C.s[C.s.length-1],a=(sl?sl.a:lb?lb.a-(r-C.s.length+1)*gi.gap:C.a-r*gi.gap)-2.45*K(),lat=sl?sl.l:C.l;let f=a/sp;f=((f%N)+N)%N;const i=Math.floor(f)%N,j=(i+1)%N,t=f-Math.floor(f);
 const x=T.x[i]+(T.x[j]-T.x[i])*t,z=T.z[i]+(T.z[j]-T.z[i])*t,ps=T.psi[i]+Math.atan2(Math.sin(T.psi[j]-T.psi[i]),Math.cos(T.psi[j]-T.psi[i]))*t;
 c.lane0=lat;c.x=x+Math.cos(ps)*lat;c.z=z-Math.sin(ps)*lat;let bi=t<.5?i:j;
 /* Nov 12 (Hakan: the cars still do not start 100 m ahead of the line): on a rally stage the painted boxes are moved 100 m up the road, keeping each car's lane */
 if(T.stage&&RACE&&RACE.cfg&&RACE.cfg.rally){const jj=(((bi>N/2?bi-N:bi)+Math.round(100/(T.sp||3)))%N+N)%N,co=Math.cos(T.psi[jj]),sn=Math.sin(T.psi[jj]);c.x=T.x[jj]+co*c.lane0;c.z=T.z[jj]-sn*c.lane0;bi=jj}
 c.y=T.surf(c.x,c.z,T.y[bi]+2).h+1.1;c.yaw=T.stage&&RACE&&RACE.cfg&&RACE.cfg.rally?T.psi[bi]:ps;c.idx=bi;c.unw=bi>N/2?bi-N:bi;c.unw0=c.unw;c.cy=c.yaw;c.camY=c.y;return true};
/* car-to-car contact (every track): boxes the size of the drawn car (grown with carScale here), not a circle, so cars side by side no
   longer touch at a car's width apart; a softer bounce so two cars don't ping-pong off each other, and one knock gives one set of sparks
   (a pair can't spark/shake again for 0.6 s while they are still rubbing) */
carCollide=function(a,b){if(a.out||b.out)return;const k=VK(),dx=b.x-a.x,dz=b.z-a.z,HX=.95*k,HZ=2.1*k,R2=(HX+HZ)*(HX+HZ)*4;if(dx*dx+dz*dz>R2||Math.abs(a.y-b.y)>1.6*k)return;
 const sa=Math.sin(a.yaw),ca=Math.cos(a.yaw),sb=Math.sin(b.yaw),cb=Math.cos(b.yaw);let best=1e9,bx=0,bz=0;
 for(const[nx,nz]of[[ca,-sa],[sa,ca],[cb,-sb],[sb,cb]]){const ra=HX*Math.abs(nx*ca-nz*sa)+HZ*Math.abs(nx*sa+nz*ca),rb=HX*Math.abs(nx*cb-nz*sb)+HZ*Math.abs(nx*sb+nz*cb),pr=dx*nx+dz*nz,ov=ra+rb-Math.abs(pr);if(ov<=0)return;if(ov<best){best=ov;const sg=pr<0?-1:1;bx=nx*sg;bz=nz*sg}}
 const ov=best/2+.01;a.x-=bx*ov;a.z-=bz*ov;b.x+=bx*ov;b.z+=bz*ov;const rv=(b.vx-a.vx)*bx+(b.vz-a.vz)*bz;if(!(rv<0))return;
 const j=-rv*.6;a.vx-=bx*j;a.vz-=bz*j;b.vx+=bx*j;b.vz+=bz*j;
 const R=RACE,key=Math.min(a.k,b.k)+'-'+Math.max(a.k,b.k),hit=R._hit||(R._hit={});if(rv<-3&&!(hit[key]>R.t)){hit[key]=R.t+.6;const x=(a.x+b.x)/2,y=a.y+.5,z=(a.z+b.z)/2;
  fx(x,y,z,0xffe080,6,5,.3,.15,8);if(window.__hitFx)window.__hitFx(x,y,z,-rv,a,b);noise(.12,.2,1200);{const k_=Math.min(1,-rv/15);a.shk=Math.max(a.shk||0,k_);b.shk=Math.max(b.shk||0,k_)}}};
/* a chase camera that ends up inside the car behind (close racing, formation laps) used to fill the screen with that car's paint: cars whose
   body the camera is inside are skipped for that view */
{const rd=R.render.bind(R);R.render=function(sc,cam){const Rc=typeof RACE!=='undefined'?RACE:null;if(!Rc||!Rc.cars||sc!==Rc.scene||!cam||!cam.isPerspectiveCamera)return rd(sc,cam);
  const k=VK(),r2=(2.4*k)*(2.4*k),hid=[];for(const c of Rc.cars){const g=c.m&&c.m.g;if(!g||!g.visible)continue;const dx=cam.position.x-c.x,dy=cam.position.y-(c.y+.5*k),dz=cam.position.z-c.z;if(dx*dx+dy*dy+dz*dz<r2&&c.cam!==cam){g.visible=false;hid.push(g)}}
  try{return rd(sc,cam)}finally{for(const g of hid)g.visible=true}}}
P.carK=K},0);
/* ---- track files: built in, loaded from disk, remembered ---- */
const gunzip=async buf=>{const u=new Uint8Array(buf);if(u[0]!==0x1f||u[1]!==0x8b)return new TextDecoder().decode(u);
 const ds=new DecompressionStream('gzip');return await new Response(new Blob([u]).stream().pipeThrough(ds)).text()};
const idb=()=>new Promise((ok,no)=>{try{const r=indexedDB.open('polygt_tracks',1);r.onupgradeneeded=()=>r.result.createObjectStore('packs');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});
const idbDo=(mode,fn)=>idb().then(db=>new Promise((ok,no)=>{const tx=db.transaction('packs',mode),st=tx.objectStore('packs');const r=fn(st);tx.oncomplete=()=>ok(r&&r.result);tx.onerror=()=>no(tx.error)}));
P.loadTrackFile=async file=>{const buf=await file.arrayBuffer();const pack=JSON.parse(await gunzip(buf));if(!pack||!pack.pts||!pack.meshes||!pack.replaces)throw new Error('Not a Poly GT track file');
 const i=P.addTrackPack(pack);try{await idbDo('readwrite',st=>st.put(buf,pack.id))}catch(e){console.warn('track file not saved',e)}return{pack,i}};
P.removeTrackPack=async id=>{const p=P.trackPacks[id];if(!p)return;const i=baseOf(p),d=D[i];if(d&&d._orig){d.pts=d._orig.pts;d.bank=d._orig.bank;P.MEDAL_REF[i]=d._orig.medal;delete d.cartoon;if(P.ui&&P.ui.trClear)P.ui.trClear(i)}
 delete P.trackPacks[id];try{await idbDo('readwrite',st=>st.delete(id))}catch(e){}};
for(const p of window.PT8_PACKS||[]){try{P.addTrackPack(p)}catch(e){console.error('built-in track file',e)}}
P.trackPacksReady=(async()=>{try{const keys=await idbDo('readonly',st=>st.getAllKeys());for(const k of keys||[]){const buf=await idbDo('readonly',st=>st.get(k));try{P.addTrackPack(JSON.parse(await gunzip(buf)))}catch(e){if(e&&e.older){try{await idbDo('readwrite',st=>st.delete(k))}catch(_){}}else console.warn('saved track file',k,e)}}
 if(keys&&keys.length&&P.ui&&P.ui.refreshTracks)P.ui.refreshTracks()}catch(e){console.warn('saved track files unavailable',e)}})();
})();
