/* ===== Poly GT layer: garages. The rooms of the career, built from the same parts and the same light as the main menu's scenes: a shell drawn in code (brick, planks and panels come out of
   the wall's shader, so they stay sharp), things from the asset pack put in by name, and a real place behind the windows.
   Every garage is one entry in LIST: what it costs, how many cars it shows, where the cars, Nina, Vince, the laptop and the camera stand ===== */
(function garages(){
'use strict';
const P=window.PT8,MS=P.MS,V=(x,y,z)=>new THREE.Vector3(x,y,z),C=MS&&MS.C,rad=Math.PI/180;if(!MS)return;
/* ---------- walls: one material per surface, all of a garage's fake lamps burn pools into them ---------- */
const KIND={plain:0,brick:1,plank:2,panel:3,tile:4,metal:5};
function wallMat(kind,lamps,o){const N=lamps.length,u={lp:{value:lamps.map(l=>new THREE.Vector4(l[0],l[1],l[2],l[3]==null?1:l[3]))},lc:{value:lamps.map(l=>C(l[4]||0xffc98a))},hh:{value:o.h||4}};
 const m=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:kind===5?.5:.9,metalness:kind===5?.3:0,envMapIntensity:kind===5?.5:.2,side:THREE.FrontSide});m.customProgramCacheKey=()=>'grg'+kind+'_'+N;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vWp;varying vec3 vWn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;');
  s.fragmentShader=`varying vec3 vWp;varying vec3 vWn;uniform float hh;${N?`uniform vec4 lp[${N}];uniform vec3 lc[${N}];`:''}
float gh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
float lnA(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a*.5,w+a,abs(d));}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=abs(normalize(vWn));vec2 q=n.x>.5?vec2(vWp.z,vWp.y):n.y>.5?vWp.xz:vec2(vWp.x,vWp.y);float w=.9+.16*gn(q*.9)+.06*gn(q*5.);
${kind===1?'float r=floor(q.y/.1),sx=q.x/.3+mod(r,2.)*.5;vec2 id=vec2(floor(sx),r);float jo=max(lnA((fract(q.y/.1)-.5)*.1-.05,.007)+lnA((fract(q.y/.1)-.5)*.1+.05,.007),max(lnA((fract(sx)-.5)*.3-.15,.007),lnA((fract(sx)-.5)*.3+.15,.007)));float fd=1.-smoothstep(.02,.09,fwidth(q.y));w*=mix(1.,(.72+.5*gh(id))*(1.-.45*clamp(jo,0.,1.)),fd);'
 :kind===2?'float pw=.16;float id=floor(q.x/pw);w*=.82+.34*gh(vec2(id,3.));float e=(fract(q.x/pw)-.5)*pw;float jo=lnA(abs(e)-pw*.5,.006);w*=1.-.6*jo;w*=.93+.12*gn(vec2(q.x*40.,q.y*1.6));'
 :kind===3?'vec2 pz=vec2(2.4,1.35),f=(fract(q/pz)-.5)*pz;float jo=max(lnA(abs(f.x)-pz.x*.5,.012),lnA(abs(f.y)-pz.y*.5,.012));w*=1.-.5*jo;vec2 hq=abs(f)-pz*.5+.22;w*=1.-.55*(1.-smoothstep(.02,.03,length(hq)));w*=.94+.1*gh(floor(q/pz));'
 :kind===4?'vec2 pz=vec2(.2,.2),f=(fract(q/pz)-.5)*pz;float jo=max(lnA(abs(f.x)-.1,.005),lnA(abs(f.y)-.1,.005));w*=(1.-.35*jo*(1.-smoothstep(.03,.12,fwidth(q.x))))*(.94+.1*gh(floor(q/pz)));'
 :kind===5?'float e=fract(q.x/.24);w*=.78+.34*smoothstep(.0,.5,e)*smoothstep(1.,.5,e)*2.;':''}
diffuseColor.rgb*=w;if(n.y<.5)diffuseColor.rgb*=mix(.55,1.,smoothstep(0.,.7,vWp.y));}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${N?`{vec3 ad=vec3(0.);vec3 N_=normalize(vWn);for(int j=0;j<${N};j++){vec3 d=lp[j].xyz-vWp;float q=dot(d,d),f=.35+.65*max(dot(N_,d)/sqrt(q+.01),0.);ad+=lc[j]*lp[j].w*f*1.5/(1.+q*.55+q*q*.02);}totalEmissiveRadiance+=ad*diffuseColor.rgb;}`:''}`)};return m}
/* collects boxes by surface, and one mesh comes out for each */
function Shell(lamps,h){const L={};const add=(kind,g,col)=>{const k=L[kind]||(L[kind]={p:[],n:[],c:[]}),q=g.index?g.toNonIndexed():g,c=C(col);k.p.push(...q.attributes.position.array);k.n.push(...q.attributes.normal.array);for(let i=0;i<q.attributes.position.count;i++)k.c.push(c.r,c.g,c.b)};
 return{box(kind,x,y,z,w,hh,d,col,ry,rz){const g=new THREE.BoxGeometry(w,hh,d);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);g.translate(x,y,z);add(kind,g,col)},cyl(kind,x,y,z,r,hh,col,n,rx,rz){const g=new THREE.CylinderGeometry(r,r,hh,n||12);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);add(kind,g,col)},geo:add,
  /* a wall along x (or z) with openings cut out of it. holes: [from, to, bottom, top] along the wall */
  wall(kind,axis,at,a,b,y0,y1,th,col,holes){const pc=(u0,u1,v0,v1)=>{if(u1-u0<.01||v1-v0<.01)return;const u=(u0+u1)/2,v=(v0+v1)/2;if(axis==='x')this.box(kind,u,v,at,u1-u0,v1-v0,th,col);else this.box(kind,at,v,u,th,v1-v0,u1-u0,col)};let c=a;for(const h of(holes||[]).slice().sort((p,q)=>p[0]-q[0])){pc(c,h[0],y0,y1);pc(h[0],h[1],y0,h[2]);pc(h[0],h[1],h[3],y1);c=h[1]}pc(c,b,y0,y1)},
  /* window bars in an opening */
  bars(axis,at,a,b,y0,y1,nx,ny,col,t,d){t=t||.05;d=d||.1;for(let i=0;i<=nx;i++){const u=a+(b-a)*i/nx,w=i===0||i===nx?t*2:t;axis==='x'?this.box('metal',u,(y0+y1)/2,at,w,y1-y0,d,col):this.box('metal',at,(y0+y1)/2,u,d,y1-y0,w,col)}for(let i=0;i<=ny;i++){const v=y0+(y1-y0)*i/ny,w=i===0||i===ny?t*2:t;axis==='x'?this.box('metal',(a+b)/2,v,at,b-a,w,d*.9,col):this.box('metal',at,v,(a+b)/2,d*.9,w,b-a,col)}},
  done(g){for(const k in L){const q=L[k],e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new THREE.Float32BufferAttribute(q.n,3));e.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));const m=new THREE.Mesh(e,wallMat(KIND[k],this.all?lamps:lamps.slice(0,10),{h}));m.castShadow=this.cast!==false;m.receiveShadow=true;m.frustumCulled=false;g.add(m)}}}}
const glow=(c,k)=>new THREE.MeshBasicMaterial({color:C(c,k==null?2:k),fog:false}),tube=(g,x,y,z,w,h,d,c,k,ry)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),glow(c,k));m.position.set(x,y,z);if(ry)m.rotation.y=ry;m.userData.glow=1;g.add(m);return m};
/* a hanging lamp: cable, shade, bulb */
function pendant(S,g,x,y,z,top,col){S.cyl('plain',x,(y+top)/2+.1,z,.012,top-y-.2,0x0c0d10,5);const c=new THREE.ConeGeometry(.3,.26,12,1,true);c.translate(x,y+.12,z);S.geo('metal',c,col);const i=new THREE.ConeGeometry(.3,.26,12,1,true);i.scale(-1,1,1);i.translate(x,y+.118,z);S.geo('plain',i,0xffe9c8);const b=new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),glow(0xffe2b4,5));b.position.set(x,y+.02,z);g.add(b)}
/* neon drawn with lines: glowing tubes along a list of points */
function neon(g,pts,r,c,k,x,y,z,ry){const cu=new THREE.CurvePath();for(let i=1;i<pts.length;i++)cu.add(new THREE.LineCurve3(V(pts[i-1][0],pts[i-1][1],0),V(pts[i][0],pts[i][1],0)));const m=new THREE.Mesh(new THREE.TubeGeometry(cu,Math.max(24,pts.length*6),r,6),glow(c,k));m.position.set(x,y,z);m.rotation.y=ry||0;g.add(m);return m}
/* the outline of a coupe seen from the side */
const COUPE=[[-1.5,.3],[-1.48,.52],[-1.1,.62],[-.62,.68],[-.2,.98],[.38,1.0],[.9,.7],[1.34,.62],[1.48,.46],[1.46,.28],[1.2,.26],[1.12,.1],[.94,.02],[.76,.1],[.68,.24],[-.6,.24],[-.68,.1],[-.86,.02],[-1.04,.1],[-1.12,.26],[-1.5,.3]];
/* lettering on a wall: a canvas on a plane, lit like a sign */
function sign(g,txt,w,h,x,y,z,o){o=o||{};const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const q=c.getContext('2d');q.fillStyle=o.c||'#fff';q.font=(o.f||'700')+' '+Math.round(c.height*(o.s||.8))+'px Inter,"Helvetica Neue",Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';if('letterSpacing' in q)q.letterSpacing=(o.ls||0)+'px';q.fillText(txt,512,c.height*.54,1000);const t=new THREE.CanvasTexture(c);t.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:new THREE.Color(1,1,1).multiplyScalar(o.k||1),fog:false}));m.position.set(x,y,z);m.rotation.y=o.ry||0;m.renderOrder=2;g.add(m);return m}
/* a pool of paint on the floor: the outline of a bay */
function bayLines(g,b,col,k){const a=b.ry*1,w=2.5,l=5.2,m=new THREE.Group();const mat=new THREE.MeshBasicMaterial({color:C(col,k||1),transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,fog:false});for(const [x,z,bw,bl] of[[-w/2,0,.07,l],[w/2,0,.07,l],[0,-l/2,w,.07]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(bw,bl),mat);q.rotation.x=-Math.PI/2;q.position.set(x,.006,z);m.add(q)}m.position.set(b.p[0],0,b.p[1]);m.rotation.y=a;g.add(m);return m}
/* wall of hand tools on a board, out of little boxes */
function tools(S,x,y,z,w,h,ax,seed){const R=i=>{const q=Math.sin(seed*91.7+i*12.9898)*43758.5453;return q-Math.floor(q)},cols=[0xd8dde2,0xb8402c,0xd8a12c,0x3a6f9c,0xc8cdd2,0x2c2f34];const put=(u,v,uw,vh,d,c)=>ax==='z'?S.box('metal',x+d/2,y+v,z+u,d,vh,uw,c):S.box('metal',x+u,y+v,z+d/2,uw,vh,d,c);put(0,0,w,h,.04,0x6c5a44);put(0,h/2,w+.06,.05,.06,0x2a2c30);put(0,-h/2,w+.06,.05,.06,0x2a2c30);
 let i=0;for(let r=0;r<2;r++){let u=-w/2+.12;while(u<w/2-.12){const k=Math.floor(R(i++)*4),c=cols[Math.floor(R(i++)*6)],v=h*(.22-r*.46),L=.2+.16*R(i++);if(k===0){put(u,v,.035,L,.08,cols[0]);put(u,v+L/2,.09,.06,.08,cols[0])}else if(k===1){put(u,v-.05,.05,L*.6,.09,c);put(u,v+L*.34,.022,L*.5,.07,cols[0])}else if(k===2){put(u,v-.03,.04,L,.08,0x8a5a34);put(u,v+L/2-.02,.17,.07,.1,cols[0])}else{put(u,v,.14,.05,.09,c);put(u,v+.08,.14,.03,.09,cols[0]);put(u-.055,v+.04,.03,.1,.09,c);put(u+.055,v+.04,.03,.1,.09,c)}u+=.19+.12*R(i++)}}}
/* ---------- the three garages ---------- */
const LIST=[
{id:'shop',n:'Side street workshop',sub:'Brick, tools and a roller door',price:0,cars:1,
 mood:'night',h:4,floor:{b:'concrete',wet:.55},
 bays:[{p:[.35,-.2],ry:-.62}],red:[2.75,-1.55],vin:[-2.85,-1.1],lap:{p:[-4.72,.9,.55],ry:Math.PI/2},
 over:{p:[2.5,2.15,6.5],l:[-.75,.62,-1.3],f:46},
 lamps:[[.3,2.75,-.5,1.1],[-4.2,2.75,-1.3,.9],[4.1,2.75,-1.6,.9],[0,3.4,-4.5,.35,0x6fb6ff]],
 light:{hemi:[0x6f7fa8,0x3a2a1e,.55],key:[0xffd9a6,2.5,[1.6,7.2,2.4],[.2,0,-.6]],rim:[0x7fa8ff,1.3,[-4,4,-9]],p1:[0xffc489,1.15,[3.6,2.7,3.2],12],p2:[0x8fb6ff,.55,[-4,2.4,3.5],12]},
 env:[[0,3.4,0,3,.5,0xfff0d8,6],[-4,2.5,2,.6,2.4,0x9fc4ff,1.6],[4,2.5,1,.6,2.4,0xffb070,2],[0,2,-5,3,2,0x3a5a9c,1.2]],
 build(g,S){const W=5.4,B=-4.6,H=4;
  /* back wall with the roller door up on the left, the street behind it */
  S.wall('brick','x',B,-W,W,0,H,.3,0x8a4a36,[[-3.1,.7,0,2.95]]);S.wall('brick','z',-W,B,8,0,H,.3,0x8a4a36,[]);S.wall('brick','z',W,B,8,0,H,.3,0x8a4a36,[[-2.6,.6,1.55,3.0]]);
  /* painted below, a steel band over it */
  S.wall('plain','x',B+.17,-W,W,0,1.25,.05,0x1e4a52,[[-3.2,.8,0,1.25]]);for(const s of[-1,1])S.wall('plain','z',s*(W-.17),B,8,0,1.25,.05,0x1e4a52,[]);S.box('plain',-4.3,1.28,B+.2,2.2,.07,.08,0xe2d6c0);S.box('plain',3.1,1.28,B+.2,4.6,.07,.08,0xe2d6c0);for(const s of[-1,1])S.box('plain',s*(W-.2),1.28,1.7,.08,.07,12.6,0xe2d6c0);
  /* the door frame, its rolled up curtain */
  for(const x of[-3.16,.76])S.box('metal',x,1.5,B+.1,.14,3.02,.42,0x24272c);S.box('metal',-1.2,3.02,B+.1,4.06,.16,.44,0x24272c);S.cyl('metal',-1.2,3.32,B+.34,.24,3.9,0x6c7278,14,0,Math.PI/2);for(let i=0;i<2;i++)S.box('metal',-1.2,2.86-i*.13,B+.16,3.84,.11,.05,0x9aa0a6);S.box('plain',-1.2,2.66,B+.16,3.84,.07,.08,0xe8b02c);
  /* side window */S.bars('z',W,-2.6,.6,1.55,3.0,4,2,0x1a1c20,.05);
  /* roof: dark boards, steel trusses */S.box('plank',0,H+.1,1.7,W*2+.4,.2,13,0x3a2c22);for(const z of[-2.9,-.1,2.7]){S.box('metal',0,H-.62,z,W*2,.1,.12,0x2a2e34);S.box('metal',0,H-.1,z,W*2,.12,.14,0x2a2e34);for(let i=-5;i<5;i++)S.box('metal',i+.5,H-.36,z,1.12,.05,.06,0x2a2e34,0,(i%2?1:-1)*.46)}
  for(const [x,y,z] of this.lamps.slice(0,3))pendant(S,g,x,y,z,H-.1,0x1f5a62);
  /* workbench along the left wall, the tool board above it */
  S.box('plank',-4.86,.88,.6,.86,.08,3.0,0xa8743e);for(const z of[-.8,2.0])for(const x of[-5.16,-4.52])S.box('metal',x,.42,z,.07,.84,.07,0x2a2d32);S.box('metal',-4.86,.24,.6,.8,.04,2.9,0x3a3e44);for(const [z,c] of[[-.5,0xb8402c],[0,0x3a6f9c],[1.5,0xd8a12c]])S.box('plain',-4.86,.4,z,.5,.28,.34,c);tools(S,-W+.17,2.02,.6,2.9,.95,'z',3);
  /* neon */neon(g,COUPE,.022,0xff5a3c,3.2,3.1,2.1,B+.3);neon(g,[[-1.5,-.08],[1.5,-.08]],.018,0x59c8ff,3,3.1,2.1,B+.3);
  sign(g,'RESIDENTS',1.1,.2,-4.35,2.35,B+.17,{c:'#e2d6c0',k:.3,s:.9});
  tube(g,-4.35,2.95,B+.22,1.5,.05,.05,0xbfe0ff,2.4)},
 parts:[['rack',-4.35,-4.1,0],['tool_cabinet',2.15,-4.05,0],['toolbox',2.3,-4.05,0,1,1.01],['tyre_stack',4.72,-4.02,0],['drum_orange',3.85,-4.1,20,.8],['tyre_wide',5.0,-2.95,8],['ladder',5.2,1.9,90],['gas_bottle',5.12,-2.1,0],['exhaust',-3.2,-4.2,90,.5,3.3],
  ['sofa',-4.72,-2.35,90],['crate_grey',-4.9,2.9,10,.7],['paint_bucket',-4.6,-.72,0],['floor_lamp',-5.05,-1.55,90,.95],
  /* the street */['flats_brick_a',-6.5,-22,0],['corner_cafe',4.8,-21.5,0],['flats_brick_d',-19,-21,0],['flats_brick_a',17,-22,0],['lamp_old',-3.4,-11.2,0],['lamp_old',3.6,-11.2,0],['tree_b',-7.6,-12.5,0]],
 out:{b:'asphalt',r:[[0,-10.4,90,3.2,2.2,2,0]],wet:.9}},
{id:'dock',n:'Dockside warehouse',sub:'High windows over the harbour, room for two cars',price:65000,cars:2,
 mood:'golden',sun:[-38,20],h:6.4,floor:{b:'concrete',wet:.5,polish:1},
 bays:[{p:[-1.9,.35],ry:-.5},{p:[3.5,-1.75],ry:-.72}],red:[.95,-2.1],vin:[-4.95,-1.3],lap:{p:[-7.3,1.02,1.2],ry:Math.PI/2},
 over:{p:[1.5,2.3,9.6],l:[-.75,.95,-1.6],f:46},
 lamps:[[-1.9,4.1,.2,1.3],[3.6,4.1,-1.6,1.3],[-6.9,3.1,1.2,.8]],
 light:{hemi:[0xc8b0b8,0x5a4234,.8],key:[0xffb568,4.4,[-13,11,-15],[.4,0,-.5]],rim:[0xffd0a0,.8,[6,6,-8]],p1:[0xffd9b0,1.3,[4.6,3.3,6],17],p2:[0xbcd0ff,.75,[-6,3.2,6],16]},
 env:[[0,4,-6,10,4,0xffb06a,3],[0,5.5,0,4,1,0xffe9cc,4],[-6,3,3,1,3,0xbcd0ff,1.4],[6,3,3,1,3,0xffd0a0,1.4]],
 build(g,S){const W=8,B=-6,H=6.4;
  S.wall('brick','x',B,-W,W,0,H,.45,0xb06a4a,[[-6.6,-2.5,1.3,5.3],[-2.05,2.05,1.3,5.3],[2.5,6.6,1.3,5.3]]);for(const [a,b] of[[-6.6,-2.5],[-2.05,2.05],[2.5,6.6]]){S.bars('x',B,a,b,1.3,5.3,5,5,0x22262b,.05,.14);S.box('plain',(a+b)/2,1.24,B+.3,b-a+.3,.1,.3,0xd8cfc0);S.box('plain',(a+b)/2,5.42,B+.24,b-a+.4,.24,.12,0xcf9a6e)}
  S.wall('brick','z',-W,B,10,0,H,.45,0xa4603f,[]);S.wall('brick','z',W,B,10,0,H,.45,0xa4603f,[]);
  /* skirting, steel columns and beams */S.wall('plain','x',B+.26,-W,W,0,.3,.06,0x2a2d32,[]);for(const x of[-W+.35,W-.35])for(const z of[B+.5,-1.2,3.6]){S.box('metal',x,H/2,z,.3,H,.06,0x8a2f22);S.box('metal',x,H/2,z,.08,H,.26,0x8a2f22)}for(const z of[B+.5,-1.2,3.6]){S.box('metal',0,H-.4,z,W*2,.34,.1,0x8a2f22);S.box('metal',0,H-.22,z,W*2,.05,.26,0x8a2f22);S.box('metal',0,H-.58,z,W*2,.05,.26,0x8a2f22)}
  S.box('plank',0,H+.1,2,W*2+.6,.2,17,0x7a5638);
  for(const [x,y,z] of this.lamps.slice(0,2)){pendant(S,g,x,y,z,H,0x14161a);pendant(S,g,x+1.2,y,z-.5,H,0x14161a)}pendant(S,g,-6.9,3.1,1.2,H,0x14161a);
  /* the loft on the right: a steel deck with a rail, lounge under it */
  S.box('plank',6.35,3.0,-3.6,3.3,.16,4.6,0x8a5c34);S.box('metal',4.72,3.0,-3.6,.08,.26,4.6,0x22262b);S.box('metal',6.35,3.0,-1.3,3.3,.26,.08,0x22262b);for(const y of[3.55,4.0])S.box('metal',6.35,y,-1.3,3.3,.05,.05,0x22262b),S.box('metal',4.72,y,-3.6,.05,.05,4.6,0x22262b);for(let i=0;i<5;i++)S.box('metal',4.75+i*.8,3.55,-1.3,.05,1,.05,0x22262b),S.box('metal',4.72,3.55,-1.3-i*1.1,.05,1,.05,0x22262b);S.box('metal',4.74,1.5,-1.34,.12,3,.12,0x22262b);
  /* counter for the laptop */S.box('plank',-7.35,1.0,1.2,.8,.07,2.6,0x9c6a3a);S.box('plain',-7.35,.48,1.2,.66,.96,2.4,0x26292e);tools(S,-W+.24,2.1,1.2,2.5,1,'z',8);
  sign(g,'PIER 9',3.0,.9,-7.76,3.9,1.2,{c:'#f2e6d2',k:.55,ry:Math.PI/2})},
 parts:[['rack_tall',-7.45,-3.3,90],['rack_tall',-7.45,-4.85,90],['motorbike_red',-5.9,-4.6,150],['arcade_race',6.9,-2.2,-90],['arcade_red',7.1,-3.7,-90],['pinball_yellow',6.7,-5.0,-90],['jukebox',5.15,-5.55,0],['tyre_stack',-3.05,-5.4,0],['tyre_stack',-2.1,-5.4,30],['drum_orange',-4.1,-5.4,0,.85],['tool_cabinet',.1,-5.35,0],['toolbox',.2,-5.35,0,1,1.01],['tyre_wide',1.3,-5.45,90,.9],
  ['sofa',6.9,2.0,-90],['planter_big',7.1,.3,0,.42],['bicycle',-7.5,3.5,0],['crate_big',-7.0,5.2,8,.8],['book_shelf',6.4,-5.5,0,.9,3.08],['armchair',5.9,-3.1,-60,1,3.08],['lamp_shade',7.3,-3.2,0,1,3.08],['plant_tall',5.3,-5.2,0,1,3.08],
  /* the harbour */['yacht',-30,-96,70,.8,-5.18],['cargo_ship',52,-190,80,.8,-5.9],['sailboat',14,-62,30,.8,-3.7],['sailboat',-6,-84,-20,.8,-3.7],['harbour_crane',-64,-120,20,1,-2],['harbour_crane',-18,-170,10,1,-2],['lighthouse',26,-150,0,1,-3]],
 out:{b:'concrete',sea:[-9,'quay'],wet:.3}},
{id:'sky',n:'Skyline penthouse',sub:'Glass walls above the city, room for four cars',price:220000,cars:4,
 mood:'dusk',h:5,floor:{b:'dark',wet:1,polish:1},
 bays:[{p:[-1.5,1.35],ry:-.42},{p:[3.35,-.35],ry:-.72},{p:[-6.1,-.9],ry:.38},{p:[7.9,-2.9],ry:-1.0}],red:[.85,-1.75],vin:[-3.8,-2.1],lap:{p:[-3.1,1.04,-4.9],ry:0},
 over:{p:[.5,2.45,11.6],l:[.1,.85,-1.6],f:46},
 lamps:[[-1.5,4.7,1.3,1.1,0xfff0dc],[3.4,4.7,-.4,1.1,0xfff0dc],[-6.1,4.7,-.9,1.1,0xfff0dc],[8,4.7,-2.9,1.1,0xfff0dc]],
 light:{hemi:[0x8a94cc,0x2a2430,.75],key:[0xfff0dc,1.45,[1.5,13,5],[.5,0,-.6]],rim:[0xff9a70,.55,[9,9,-10]],p1:[0xffe2c0,1.2,[6.5,3.8,7],20],p2:[0xa8bcff,.9,[-8,3.6,6],20]},
 env:[[0,4.6,0,.5,7,0xfff4e6,3.4,1],[-4,4.6,0,.5,7,0xfff4e6,3,1],[4,4.6,0,.5,7,0xfff4e6,3,1],[0,2,-7,14,2.4,0xf08a68,.75],[0,4,-7,14,2,0x3a4a94,1.4]],
 build(g,S){const W=11.5,B=-6.6,H=5;
  /* glass all along the back and the left, slim black frames */S.bars('x',B,-W,7.2,.12,H-.35,11,1,0x0e1014,.05,.16);S.bars('z',-W,B,10,.12,H-.35,9,1,0x0e1014,.05,.16);S.box('plain',0,.05,B,W*2,.12,.34,0x14161a);S.box('plain',-W,.05,1.7,.34,.12,16.6,0x14161a);
  /* walnut slats on the right, a dark stone wall behind the bar */S.wall('plain','x',B+.02,7.2,W,0,H,.3,0x14161b,[]);S.wall('plain','z',W,B,10,0,H,.3,0x1a1614,[]);for(let z=B+.3;z<9;z+=.26)S.box('plank',W-.2,H/2,z,.1,H,.13,0x8a5230);for(let x=7.5;x<W-.3;x+=.26)S.box('plank',x,H/2,B+.24,.13,H,.1,0x8a5230);
  /* ceiling: black, recessed light rings over every car */S.box('plain',0,H+.12,1.7,W*2+.4,.24,17,0x101216);S.box('plain',0,H-.18,B+.1,W*2,.36,.5,0x101216);S.box('plain',-W+.1,H-.18,1.7,.5,.36,16.6,0x101216);
  for(const b of this.bays){for(const [w,d,x,z] of[[2.5,.07,0,-2.3],[2.5,.07,0,2.3],[.07,4.67,-1.25,0],[.07,4.67,1.25,0]]){const c=Math.cos(b.ry),s=Math.sin(b.ry);tube(g,b.p[0]+x*c+z*s,H-.22,b.p[1]-x*s+z*c,w,.05,d,0xfff2e0,2.6,b.ry)}
}
  /* a bar for the laptop, lit from under */S.box('plain',-3.1,.5,-4.9,3.2,.98,.7,0x1c1f25);S.box('plank',-3.1,1.02,-4.9,3.4,.06,.86,0x8a5230);tube(g,-3.1,.94,-4.53,3.2,.03,.03,0xffc98a,2.4);tube(g,-3.1,.06,-4.53,3.2,.03,.03,0xffc98a,1.6);
  /* gold line along the floor edge */tube(g,-2.1,.13,B+.2,18.6,.02,.02,0xffb070,1.6);
  tube(g,W-.28,H-.45,1,.03,.03,15,0xffc98a,2.2);tube(g,9.3,H-.45,B+.32,4.2,.03,.03,0xffc98a,2.2);
  sign(g,'POLY GT',3.0,.62,9.35,3.0,B+.42,{c:'#ffffff',k:1.9,ls:34})},
 parts:[['sofa_big',-8.9,-4.4,45],['lamp_shade',-10.6,-5.6,0],['plant_bamboo',-10.7,-2.6,0],['plant_bamboo',5.9,-5.9,0],['plant_tall',-.6,-5.7,0],['trophy',-4.2,-4.9,0,1,1.05],['coffee_machine',-2.1,-4.95,0,.9,1.05],['formula_car',9.35,-4.9,90,.72,.5],['gaming_chair',-3.1,-5.75,0],['stairs_spiral',10.2,3.8,0,1.1],
  /* the city, a long way down */['tower_c',-62,-60,40,1,-41],['tower_slim',-44,-88,40,1,-42],['tower_f',-30,-64,0,1,-43],['tower_b',-14,-96,90,1,-42],['tower_d',2,-70,20,1,-40],['tower_e',18,-104,0,1,-44],['offices_curved',30,-72,20,1,-31],['tower_tall',48,-92,40,1,-37],['flats_brick_d',64,-66,20,1,-36],['tower_round',-80,-30,0,1,-39],['tower_c',-60,-14,20,1,-30],['tower_slim',-84,4,20,1,-36],['tower_f',-70,24,40,1,-32],['tower_b',-4,-150,90,1,-32],['tower_d',36,-150,0,1,-32],['tower_e',-40,-140,90,1,-32],['offices_curved',74,-130,20,1,-30],['tower_tall',-100,-80,0,1,-33]],
 out:null}];
/* ---------- putting one together ---------- */
const built={};let PM=null;
function envOf(G_){if(G_.envT)return G_.envT;PM=PM||new THREE.PMREMGenerator(R);const sc=new THREE.Scene();sc.background=C(G_.id==='dock'?0x6a5a58:G_.id==='sky'?0x2a2e48:0x241f22);for(const [x,y,z,w,h,c,k,flat] of G_.env){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c,k),side:THREE.DoubleSide}));m.position.set(x,y-.7,z);if(flat||Math.abs(z)<.01)m.rotation.x=Math.PI/2;else m.lookAt(0,.2,0);sc.add(m)}const f=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshBasicMaterial({color:C(0x2a2826)}));f.rotation.x=-Math.PI/2;f.position.y=-.9;sc.add(f);return G_.envT=PM.fromScene(sc,.02).texture}
function build(id){if(built[id])return built[id];const D=LIST.find(q=>q.id===id)||LIST[0],g=new THREE.Group(),M=MS.MOODS[D.mood],S=Shell(D.lamps,D.h),L=MS.lib();g.add(MS.dome(M,D.sun||M.sun));
 const B=D.id==='shop'?-4.6:D.id==='dock'?-6:-6.6;
 /* inside: the polished floor, cut off at the back wall. outside: its own ground */
 const fl=MS.floor(Object.assign({},D.floor,{sea:[B,'quay']}),{lamp:1,kp:1},D.lamps.map(l=>[l[0],l[1]*1.5,l[2]]),[]);g.add(fl);
 if(D.out){const o=MS.floor(D.out,{lamp:M.lamp||0,kp:1},D.id==='shop'?[[-3.4,9,-11.2],[3.6,9,-11.2]]:[],[]);o.position.y=-.02;if(!D.out.sea){const q=new THREE.PlaneGeometry(400,200);o.geometry=q;o.position.z=B-100+.1}g.add(o)}
 const ticks=[];if(D.out&&D.out.sea){const s=MS.sea(D.out,M);s.position.y=-2.4;g.add(s);ticks.push(s.userData.tick)}
 D.build(g,S);S.done(g);
 const mat=MS.mat();mat.userData.u.uLit.value=M.lit||0;mat.userData.u.uLamp.value=M.lamp||.0;
 const ok=D.parts.filter(q=>L[q[0]]),inn=ok.filter(q=>q[2]>B-.4),out=ok.filter(q=>q[2]<=B-.4||Math.abs(q[1])>20);for(const [l,c] of[[inn.filter(q=>!out.includes(q)),true],[out,false]]){const e=l.length&&MS.merged(l);if(!e)continue;const m=new THREE.Mesh(e,mat);m.castShadow=c;m.receiveShadow=c;m.frustumCulled=false;g.add(m)}
 const hal=[];for(const l of D.lamps)if(D.id!=='sky'&&l[4]==null)hal.push([l[0],l[1]+.02,l[2],.9,0xffc27a,1.1]);if(M.lamp)for(const q of out)for(const l of L[q[0]].lamps){const v=V(...l).applyMatrix4(MS.partMatrix(q).clone());hal.push([v.x,v.y-.1,v.z,1.9,0xffc27a,1.1])}const h=MS.halos(hal);if(h)g.add(h);
 const lines=D.bays.map((b,i)=>i?bayLines(g,b,D.id==='sky'?0x7cc8ff:0xf0b429,D.id==='sky'?1.6:.8):bayLines(g,b,D.id==='sky'?0x7cc8ff:0xf0b429,D.id==='sky'?1.6:.8));
 return built[D.id]={D,g,floor:fl,lines,tick:t=>ticks.forEach(k=>k(t))}}
/* the lights of a garage, put on the four lamps the career scene keeps */
function light(D,o){const l=D.light,M=MS.MOODS[D.mood];o.hemi.color.copy(C(l.hemi[0]));o.hemi.groundColor.copy(C(l.hemi[1]));o.hemi.intensity=l.hemi[2];o.key.color.copy(C(l.key[0]));o.key.intensity=l.key[1];o.key.position.set(...l.key[2]);o.key.target.position.set(...l.key[3]);o.rim.color.copy(C(l.rim[0]));o.rim.intensity=l.rim[1];o.rim.position.set(...l.rim[2]);for(const k of['p1','p2']){o[k].color.copy(C(l[k][0]));o[k].intensity=l[k][1];o[k].position.set(...l[k][2]);o[k].distance=l[k][3];o[k].decay=1}
 const c=o.key.shadow.camera,w=D.cars>2?13:D.cars>1?17:8;c.left=-w;c.right=w;c.top=w;c.bottom=-w;c.near=1;c.far=44;c.updateProjectionMatrix();o.key.shadow.bias=-.0005;o.key.shadow.normalBias=.02;o.key.shadow.radius=D.id==='dock'?2.5:5;
 const f=C(M.sky[0][1]).lerp(C(M.sky[1][1]),.35);o.sc.background=f.clone();o.sc.fog=new THREE.Fog(f.getHex(),...M.fog);o.sc.fog.color.copy(f);o.sc.environment=envOf(D)}
/* ---------- the showroom of Brand Central and the Garage: dark stone with the maker's sign, walnut either side, the city at dusk behind the glass, one big light over the turntable ---------- */
{const H=MS.HALL,Z=-9.6,T=6.6;H.mood='night';H.beams=1;H.floor={b:'dark',wet:1,polish:1};H.sign=[2.3,3.45,Z+.62];
/* [part, x, z, turn, size, height]: a corner to sit in, plants, framed pictures, a desk. Nothing stands where a car stands or turns */
 H.parts=[['plant_tall',-3,-8.7,0,1.25,.42],['plant_tall',9.4,-8.7,40,1.25,.42],['planter_palm',-9.5,-8.3,0,.62,.42],['desk',.7,-8.6,180,1,.42],['laptop',1,-8.6,180,1,1.16],['plant_desk',.15,-8.6,0,1,1.16],['floor_lamp',-7.9,-9,0,1,.42],
  ['picture_harbour',-6.6,Z+.06,0,1.3,2.5],['picture_dusk',-10.4,Z+.06,0,1.2,2.5],['rug_round',-8.6,.3,0,1.3,0],['armchair_wood',-9.5,-.5,60,1,.02],['armchair_wood',-7.5,-.6,-50,1,.02],['coffee_table_oval',-8.5,.5,0,1,.02],['plant_tall',-10.7,-1.7,0,1.1,0]];
 H.ppl=[[11,2.25,-8.1,-14,.42],[6,-2.4,-5.3,-62,.42],[9,-8.6,-2.2,10,0]];
 const LP=[[0,T-.5,0,1.5,0xfff0dc],[-1.5,5.6,Z+1,.55,0xffc48a],[8.4,5.6,Z+1,.55,0xffc48a]];
 MS.hallShell=g=>{const S=Shell(LP,T),c=0x0e1014;
  /* left of the stone: one calm wall of tall dark panels, washed with light from a slot in the ceiling and a line along the floor */
  const wash=new THREE.ShaderMaterial({uniforms:{w:{value:20},t:{value:T}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float w,t;void main(){float y=u.y*t,x=u.x*w,g=abs(fract(x/2.5)-.5)*2.5;float top=exp(-(t-y)*.42),low=exp(-y*1.5),pool=.82+.18*cos((fract(x/2.5)-.5)*6.283);vec3 c=vec3(.016,.018,.022)+vec3(.30,.315,.34)*top*pool+vec3(.16,.17,.19)*low;c*=mix(.25,1.,smoothstep(.008,.03,1.25-g));gl_FragColor=vec4(c,1.);}'});
  for(const[x,z,r] of[[-14,Z,0],[-24,Z+10,Math.PI/2]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(20,T),wash);q.position.set(x,T/2,z);q.rotation.y=r;q.userData.live=1;q.userData.fx=1;g.add(q)}
  /* walnut slats left and right of the stone */S.wall('plain','x',Z,-4.2,20,0,T,.3,0x15130f,[]);S.wall('plain','z',20,Z,12,0,T,.3,0x15130f,[]);for(let x=-4.05;x<20;x+=.3)if(x<-1.75||x>8.55)S.box('plank',x,T/2,Z+.24,.15,T,.12,0x7c4a2c);
  /* the stone, floating in front of its own light */S.box('plain',3.4,3.3,Z+.42,10,4.9,.28,0x23262c);S.box('plain',3.4,3.3,Z+.2,10.5,5.4,.1,0x101114);for(const[x,y,w,h] of[[3.4,5.82,10.1,.05],[3.4,.78,10.1,.05],[-1.68,3.3,.05,5],[8.48,3.3,.05,5]])tube(g,x,y,Z+.3,w,h,.05,0xffcb94,2.1);
  /* ceiling: black, with one frame of light over the car and thin lines running back */S.box('plain',-2,T+.12,1.4,46,.24,23,0x0f1115);S.box('plain',-2,T-.2,Z+.1,46,.4,.5,0x0f1115);
  for(const[x,z,w,d] of[[0,-2.9,7.4,.1],[0,2.9,7.4,.1],[-3.7,0,.1,5.9],[3.7,0,.1,5.9]])tube(g,x,T-.3,z,w,.07,d,0xfff3e2,2.7);for(const x of[-12,-7.5,10.5,15])tube(g,x,T-.06,1,.05,.03,19,0xffdcb4,1.5);
  tube(g,8.1,.1,Z+.34,23.5,.025,.025,0xffb878,1.5);S.done(g);g.children.forEach(o=>{o.userData.live=1});
  const M=(c,r,m)=>new THREE.MeshStandardMaterial({color:C(c),roughness:r,metalness:m,envMapIntensity:.7,fog:false}),add=o=>{o.userData.live=1;g.add(o);return o},cyl=(r,h,y,m)=>{const q=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,128),m));q.position.y=y;q.receiveShadow=true;return q},hoop=(r,w,y,c,k)=>{const q=add(new THREE.Mesh(new THREE.TorusGeometry(r,w,8,160),glow(c,k)));q.rotation.x=Math.PI/2;q.position.y=y;return q};
  /* where the car stands: a flat field of honed stone let into the floor, edged with one thin strip of brass. Nothing raised, no rings */
  const brass=M(0xb08d57,.34,.9),strip=(x,z,w,d)=>{const q=add(new THREE.Mesh(new THREE.BoxGeometry(w,.012,d),brass));q.position.set(x,.012,z);q.receiveShadow=true};
  {const q=add(new THREE.Mesh(new THREE.BoxGeometry(9.2,.02,6.3),new THREE.MeshLambertMaterial({color:C(0x5c6067),fog:false})));q.position.set(0,.002,.35);q.receiveShadow=true}for(const z of[-2.8,3.5])strip(0,z,9.24,.035);for(const x of[-4.6,4.6])strip(x,.35,.035,6.3);
  /* the back row: a low walnut deck along the wall with the maker's other cars on it */
  /* plain matte boards: anything with a shine turns pale here, the blue light comes from behind */const LM=c=>new THREE.MeshLambertMaterial({color:C(c),fog:false}),bx=(x,y,z,w,h,d,c)=>{const q=add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),LM(c)));q.position.set(x,y,z);q.castShadow=q.receiveShadow=true};for(let i=0;i<9;i++)bx(1,.38,-9.04+i*.622,23,.08,.612,[0x6a4229,0x5f3a24,0x704830][i%3]);bx(1,.17,-6.45,22.7,.34,5.3,0x16181c);bx(-8.6,.1,-3.5,2.2,.2,.7,0x1b1e24);tube(g,1,.325,-3.79,22.7,.018,.018,0xffd6a4,1.7);
  /* small spotlights on a rail over the back row */
  for(const x of[-9,-6.6,-4.2,-.4,2.2,4.8,7.6,10.4]){const q=add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,.34,14),M(0x0c0d10,.5,.4)));q.position.set(x,T-.62,-3.5);q.rotation.x=.42;const b=add(new THREE.Mesh(new THREE.CircleGeometry(.085,16),glow(0xfff0d8,4)));b.position.set(x,T-.785,-3.572);b.rotation.x=Math.PI/2+.42}{const q=add(new THREE.Mesh(new THREE.BoxGeometry(21,.06,.06),M(0x0c0d10,.5,.4)));q.position.set(.7,T-.42,-3.43)}
  /* a thin line of light where wall and floor meet, and the soft cone from the ceiling onto the car */
  tube(g,-14,.03,Z+.12,19.6,.02,.03,0xf2f5fa,1.5);};
 MS.hallEnv=()=>{const sc=new THREE.Scene();sc.background=C(0x13151a);for(const [x,y,z,w,h,c,k,f] of[[0,5,0,7.4,.5,0xfff0dc,3.6,1],[0,5,2.9,7.4,.5,0xfff0dc,3.6,1],[-3.7,5,0,.5,5.8,0xfff0dc,3.6,1],[3.7,5,0,.5,5.8,0xfff0dc,3.6,1],[-14,1.6,-9,18,2.6,0xffc890,.5],[-14,4.2,-9,18,2.6,0x3a5a90,.6],[5,2.4,-9,13,4.4,0x5a3a26,.5],[-8,3,11,7,3,0xdfe6ff,1.1],[9,3,11,7,3,0xffe6cc,1.1]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c,k),side:THREE.DoubleSide}));m.position.set(x,y-.8,z);if(f)m.rotation.x=Math.PI/2;else m.lookAt(0,.4,0);sc.add(m)}const f=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshBasicMaterial({color:C(0x16181c)}));f.rotation.x=-Math.PI/2;f.position.y=-.9;sc.add(f);return sc}}
P.GRG={LIST,build,light,Shell,wallMat,KIND,glow,tube,sign,COUPE,pendant,bayLines,byId:id=>LIST.find(q=>q.id===id)||LIST[0]};
})();
