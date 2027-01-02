/* ===== Poly GT layer: menuscn. The main menu's scenes, put together from single parts of Hakan's asset pack at real size (tools/menu/parts.py cuts them, tools/menu/scenes.py lays them out).
   A scene is plain data: mood, floor, parts, cars, people, shots. The background editor (menuedit.js) changes the same data, so whatever it can move, the menu shows ===== */
(function menuscn(){
'use strict';
const P=window.PT8,MS=P.MS={},V3=THREE.Vector3,C=(h,k)=>{const c=new THREE.Color(h);return c.setRGB(Math.pow(c.r,2.2),Math.pow(c.g,2.2),Math.pow(c.b,2.2)).multiplyScalar(k==null?1:k)};
/* every window of a building gets a number of its own (k from .6 to 1.4 in place of 1), so a light fills a whole pane and never half of two. Faces that touch are one pane; a whole glass front is cut by storey and bay */
function panes(p,k,ix){const up=new Map(),f=a=>{let r=a;while(up.get(r)!==r)r=up.get(r);up.set(a,r);return r},key=i=>Math.round(p[i*3]*50)+','+Math.round(p[i*3+1]*50)+','+Math.round(p[i*3+2]*50),T=[];
 for(let t=0;t<ix.length;t+=3){if(k[ix[t]]!==1||k[ix[t+1]]!==1||k[ix[t+2]]!==1)continue;const q=[key(ix[t]),key(ix[t+1]),key(ix[t+2])];for(const s of q)if(!up.has(s))up.set(s,s);up.set(f(q[1]),f(q[0]));up.set(f(q[2]),f(q[0]));T.push([t,q[0]])}
 const box=new Map();for(const[t,q]of T){const r=f(q);let b=box.get(r);if(!b)box.set(r,b=[1e9,1e9,1e9,-1e9,-1e9,-1e9]);for(let i=0;i<3;i++)for(let j=0;j<3;j++){const w=p[ix[t+i]*3+j];if(w<b[j])b[j]=w;if(w>b[j+3])b[j+3]=w}}
 const h=(a,b,c)=>{const s=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return s-Math.floor(s)};
 for(const[t,q]of T){const b=box.get(f(q)),big=b[4]-b[1]>4.5||Math.hypot(b[3]-b[0],b[5]-b[2])>7;if(big)continue;const v=.604+.79*h(Math.round(b[0]*10),Math.round(b[1]*10),Math.round(b[2]*10));for(let i=0;i<3;i++)k[ix[t+i]]=v}}
/* ---------- the parts ---------- */
let LIB=null;
MS.lib=()=>{if(LIB)return LIB;LIB={};const b64=window.MPRT_B64;if(!b64)return LIB;const raw=atob(b64),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);window.MPRT_B64='';
 const n=new DataView(u.buffer).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n)));let o=4+n;const LUT=[];for(let i=0;i<256;i++)LUT.push(Math.pow(i/255,2));
 for(const [key,name,group,nv,nt,sc] of meta){const a=o;o+=nv*6;o+=(4-nv*6%4)%4;const b=o;o+=nv*4;const w=nv>65535?4:2,c=o;o+=nt*3*w;o+=(4-nt*3*w%4)%4;
  LIB[key]={key,name,group,nt,g:null,geo(){if(this.g)return this.g;const q=new Int16Array(u.buffer.slice(a,a+nv*6)),p=new Float32Array(nv*3),col=new Float32Array(nv*3),k=new Float32Array(nv);for(let i=0;i<nv;i++){for(let j=0;j<3;j++){p[i*3+j]=q[i*3+j]*sc;col[i*3+j]=LUT[u[b+i*4+j]]}k[i]=u[b+i*4+3]}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('k',new THREE.BufferAttribute(k,1));g.setIndex(new THREE.BufferAttribute(new(w===4?Uint32Array:Uint16Array)(u.buffer.slice(c,c+nt*3*w)),1));panes(p,k,g.index.array);g.computeBoundingBox();return this.g=g},
   get size(){const s=new V3();this.geo().boundingBox.getSize(s);return s},
   /* where its lamps hang, one point for each side */
   get lamps(){if(this.l)return this.l;const g=this.geo(),p=g.attributes.position,k=g.attributes.k,s=[[0,0,0,0],[0,0,0,0]],wide=/double|dark|wide/.test(key);if(/^lamp/.test(key))for(let i=0;i<p.count;i++)if(k.getX(i)>1.5){const q=s[wide&&p.getX(i)>0?1:0];q[0]+=p.getX(i);q[1]+=p.getY(i);q[2]+=p.getZ(i);q[3]++}return this.l=s.filter(q=>q[3]).map(q=>[q[0]/q[3],q[1]/q[3],q[2]/q[3]])}}}
 return LIB};
/* ---------- moods: the sky, the light it throws and how much of the town is lit ----------
   sky: colour stops [height 0..1, colour]; sun: [turn, height] in degrees, turn 0 is behind the cars, 90 to the right */
const MOODS=MS.MOODS={
 day:{n:'Clear day',fill:.25,sky:[[0,0xd6e6ee],[.1,0xa9cfe6],[.38,0x5b9fd4],[1,0x2a66ae]],sun:[128,46],sc:0xfff6e0,sk:1.4,kc:0xfff0d6,kp:3.1,hs:0xbfdcf4,hg:0x6e6a58,hp:.95,fog:[70,620],rim:[0xffffff,.35],cloud:[.5,0xffffff]},
 golden:{n:'Golden hour',fill:.9,sky:[[0,0xffcf8e],[.07,0xfdb178],[.22,0xd98f86],[.5,0x7c7fae],[1,0x3c5288]],sun:[-62,11],sc:0xffe2a8,sk:3.2,kc:0xffb566,kp:3.9,hs:0xc2a8c0,hg:0x5a4238,hp:.72,fog:[50,430],rim:[0xffc080,.9],cloud:[.6,0xffb98c],lit:.18},
 sunset:{n:'Sunset',sky:[[0,0xff9a4e],[.06,0xf56f4c],[.18,0xb64a68],[.42,0x54366e],[1,0x191c48]],sun:[14,4.5],sc:0xffd08a,sk:4,kc:0xff9a5c,kp:2.6,ks:[-70,22],hs:0xa06a98,hg:0x38283a,hp:.7,fog:[45,380],beam:.35,rim:[0xff8a50,1.7],cloud:[.75,0xff7a52],lit:.5,lamp:1},
 dusk:{n:'Blue hour',sky:[[0,0xf0a07c],[.05,0xc07c8c],[.16,0x6a5a92],[.42,0x2c3a78],[1,0x0e1a46]],sun:[-20,-3],sc:0xffb080,sk:.4,beam:.7,kc:0xa8b4f0,kp:1.15,ks:[-50,40],hs:0x6f7ab4,hg:0x2a2430,hp:.8,fog:[40,420],rim:[0xffa070,1],cloud:[.55,0x8a5a88],lit:.62,lamp:1,stars:.35},
 night:{n:'Night',sky:[[0,0x3a3350],[.07,0x232746],[.3,0x0e1534],[1,0x050816]],sun:[30,-20],sc:0,sk:0,kc:0xc2cdf2,kp:.95,ks:[-46,48],hs:0x4a5276,hg:0x1c181c,hp:.66,fog:[35,360],rim:[0x8fa8e0,.6],cloud:[.3,0x2c2c4c],lit:.5,lamp:1,stars:1},
 mist:{n:'Morning mist',fill:.5,sky:[[0,0xffdcb4],[.1,0xf0cfc0],[.34,0xb0c0d8],[1,0x6c90bc]],sun:[-38,17],sc:0xfff0d0,sk:1.2,kc:0xffe2b8,kp:2.3,hs:0xd0d8e0,hg:0x6a665c,hp:1,fog:[18,150],rim:[0xffe8c8,.8],cloud:[.2,0xffffff]},
 overcast:{n:'Grey sky',fill:.4,sky:[[0,0xc3cbd2],[.15,0xaab6c1],[.5,0x8494a4],[1,0x647688]],sun:[60,55],sc:0xffffff,sk:0,kc:0xe6eef6,kp:1.3,hs:0xc6d2de,hg:0x5c5c5c,hp:1.25,fog:[40,330],rim:[0xffffff,.5],cloud:[1,0x9aa6b2],lit:.25},
 snow:{n:'Winter dusk',sky:[[0,0xf6c4b0],[.08,0xdba6b4],[.24,0x98a0cc],[.55,0x5a78b4],[1,0x2e4684]],sun:[-52,9],sc:0xffdcc0,sk:2.2,kc:0xffc8a0,kp:2.7,hs:0xa8b8e4,hg:0x8088a8,hp:.85,fog:[40,330],rim:[0xffb8a0,1],cloud:[.5,0xf0b0b4],lit:.7,lamp:.8,beam:.45},
};
const rad=Math.PI/180,sunDir=([t,h])=>new V3(Math.sin(t*rad)*Math.cos(h*rad),Math.sin(h*rad),-Math.cos(t*rad)*Math.cos(h*rad));
const NOISE=`float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08;}`;
function dome(M,sun){const s=M.sky,u={};s.forEach((q,i)=>{u['c'+i]={value:C(q[1])}});const c=M.cloud||[0,0xffffff],n=s.length;let f='vec3 c=c0;';for(let i=1;i<n;i++)f+=`c=mix(c,c${i},smoothstep(${s[i-1][0].toFixed(3)},${s[i][0].toFixed(3)},h));`;
 Object.assign(u,{sd:{value:sunDir(sun)},sc:{value:C(M.sc||0)},sk:{value:M.sk||0},ca:{value:c[0]},cc:{value:C(c[1])},st:{value:M.stars||0}});
 const m=new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:NOISE+`varying vec3 d;uniform vec3 sd,sc,cc;uniform float sk,ca,st;${s.map((_,i)=>'uniform vec3 c'+i+';').join('')}
void main(){vec3 v=normalize(d);float h=max(v.y,0.);${f}
 float a=max(dot(v,sd),0.);vec2 az=normalize(v.xz+1e-5),sz=normalize(sd.xz+1e-5);float side=.5+.5*dot(az,sz);
 c+=sc*sk*(pow(a,900.)*6.+pow(a,60.)*.22+pow(a,8.)*.10);c=mix(c,c*(.72+.5*side),exp(-h*5.));
 if(ca>0.){vec2 q=v.xz/(v.y+.16);float w=fb(q*vec2(.55,1.5)+3.),k=smoothstep(.62-ca*.22,.86,w)*smoothstep(.015,.16,v.y);c=mix(c,cc*(.55+.6*side+sk*.12*pow(a,4.)),k*.8);}
 if(st>0.){vec3 g=floor(v*190.);float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.55);c+=st*step(.9972,r)*smoothstep(.06,.35,v.y)*fract(r*7919.)*1.1;}
 gl_FragColor=vec4(c,1.);
#include <encodings_fragment>
}`});
 const o=new THREE.Mesh(new THREE.SphereGeometry(10,48,32),m);o.frustumCulled=false;o.renderOrder=-50;o.userData.fx=1;o.userData.live=1;return o}
/* ---------- materials ---------- */
const glowU={lit:{value:0},lamp:{value:0}};
MS.mat=()=>{const u={uLit:{value:0},uLamp:{value:0}},m=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86,metalness:0,envMapIntensity:.5});m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='attribute float k;varying float vK;varying vec3 vWp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=k;vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying float vK;varying vec3 vWp;uniform float uLit,uLamp;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat gls=step(.5,vK)*step(vK,1.5),onn=0.,own_=0.;vec3 em=vec3(0.);if(gls>.5){vec3 q=floor(vWp*vec3(.47,.3,.47)+vec3(.137,.21,.319));float own=step(.004,abs(vK-1.)),h=mix(fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453),(vK-.6)/.8,own);own_=own;onn=step(1.-uLit,h);float j=fract(h*57.31);em=mix(vec3(1.,.62,.27),vec3(.72,.85,1.),step(.82,j))*(.28+.95*fract(h*131.7))*onn;em=mix(em,mix(vec3(1.,.66,.34),vec3(1.,.83,.62),j)*(.34+.42*fract(h*131.7))*onn,own);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.5,.58),vec3(.12,.16,.2),own),1.-onn);}if(vK>2.5){float h=fract(sin(dot(floor(vWp*1.3),vec3(12.9898,78.233,37.719)))*43758.5453);em=(h<.3?vec3(1.,.25,.5):h<.55?vec3(.25,.7,1.):h<.8?vec3(1.,.7,.25):vec3(.9))*1.1*uLamp;}else if(vK>1.5)em=vec3(1.,.86,.62)*3.2*uLamp;else if(vK<.5)em=diffuseColor.rgb*vec3(1.,.72,.46)*uLamp*(.6*exp(-max(vWp.y-1.5,0.)*.13)+.05);')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,mix(.16,.42,own_),gls);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,mix(.82,.25,own_)*(1.-onn),gls);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=em;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=.25;reflectedLight.directDiffuse=min(reflectedLight.directDiffuse,vec3(1.1));')};return m};
/* ---------- the floor: one big plane, everything on it drawn by the shader so lines and slabs stay sharp at any distance ----------
   floor: {b:base, r:[[x,z,turn,half width,pavement width,lanes,style]], wet:0..1, sea:[z,'quay'|'beach']} */
const BASES=MS.BASES={asphalt:['Asphalt',0x43464c,0x3a3c42],plaza:['Stone slabs',0x9a968e,0x8a867f],concrete:['Concrete',0x8e9094,0x808288],grass:['Grass',0x5c8f3c,0x4c7c34],sand:['Sand',0xd8b27a,0xc99e66],dirt:['Dirt',0x9a7048,0x85603e],snow:['Snow',0xe4ecf6,0xd2deee],red:['Red desert',0xb8683c,0xa45832],dark:['Dark polished',0x1c1e22,0x181a1e]};
MS.floor=(f,M,lamps,heads)=>{const b=BASES[f.b]||BASES.asphalt,r=(f.r||[]).slice(0,2),L=lamps.slice(0,14),Hd=heads.slice(0,6),wet=f.wet||0,lamp=M.lamp||0;
 const u={b0:{value:C(f.c?f.c[0]:b[1])},b1:{value:C(f.c?f.c[1]:b[2])},lc:{value:L.map(q=>C(q[3]||0xffb766))},rA:{value:r.map(q=>new THREE.Vector4(q[0],q[1],q[2]*rad,q[3]))},rB:{value:r.map(q=>new THREE.Vector4(q[4]||0,q[5]||2,q[6]||0,0))},wet:{value:wet},tR:{value:null},rz:{value:new THREE.Vector2(1,1)},rOn:{value:0},
  lp:{value:L.map(q=>new V3(q[0],q[2],lamp*Math.min(1.4,q[1]/7)))},hd:{value:Hd.map(q=>new THREE.Vector4(q[0],q[1],q[2],q[3]))},hz:{value:Hd.map(q=>new V3(q[4],q[5],q[6]))},sea:{value:f.sea?f.sea[0]:-1e5}};
 const NL=L.length,NH=Hd.length,NR=r.length,slab=f.b==='plaza'?1:f.b==='concrete'?2:0,facet=/grass|sand|dirt|snow|red/.test(f.b);
 const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.93,metalness:0,envMapIntensity:.25});m.userData.u=u;m.customProgramCacheKey=()=>'mfl'+[NL,NH,NR,slab,facet,f.sea?f.sea[1]:0,wet>0,f.polish,f.pat||0,f.c?1:0];
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=NOISE+`varying vec3 vWp;uniform vec3 b0,b1;uniform float wet,rOn,sea;uniform sampler2D tR;uniform vec2 rz;${NR?`uniform vec4 rA[${NR}];uniform vec4 rB[${NR}];`:''}${NL?`uniform vec3 lp[${NL}];`+(f.c?`uniform vec3 lc[${NL}];`:''):''}${NH?`uniform vec4 hd[${NH}];uniform vec3 hz[${NH}];`:''}
float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a*.5,w+a,abs(d));}
float grid(vec2 p,float s,float w){vec2 q=abs(fract(p/s+.5)-.5)*s,a=fwidth(p);vec2 k=1.-smoothstep(vec2(w)-a*.5,vec2(w)+a,q);return max(k.x,k.y)*(1.-smoothstep(.3,1.,max(a.x,a.y)/s*6.));}
vec3 fcol;float fwet;
void surf(){vec2 p=vWp.xz;float n=fb(p*.21),g=vn(p*9.);float fade=1.-smoothstep(40.,140.,length(p));
 ${facet?'vec2 q=p/2.6;q=vec2(q.x+q.y*.577,q.y*1.155);vec2 i=floor(q),e=fract(q);float t=h1(i+(e.x+e.y>1.?vec2(.5):vec2(0.)));fcol=mix(b0,b1,clamp(n*1.5-.35+(t-.5)*.55*fade,0.,1.));':'fcol=mix(b0,b1,smoothstep(.3,.7,n))*(.93+.14*g*fade);'}
 ${slab===1?'{vec2 c=floor(p/1.2+.5);fcol*=.92+.16*h1(c);fcol*=1.-.45*grid(p,1.2,.018);}':slab===2&&!f.pat?'fcol*=1.-.4*grid(p,6.,.03);':''}
 ${f.pat===1?'{vec2 c=floor(p/.6);fcol=mix(b0,b1,mod(c.x+c.y,2.))*(.95+.08*g);fcol*=1.-.35*grid(p,.6,.006);}':f.pat===2?'{float pw=.18,id=floor(p.x/pw),ln2=1.9,k=p.y/ln2+h1(vec2(id,3.))*7.;fcol=b0*(.78+.42*h1(vec2(id,floor(k))));fcol*=.93+.12*vn(vec2(p.x*38.,p.y*1.4));float a=fwidth(p.x),jo=1.-smoothstep(.004-a*.5,.004+a,(.5-abs(fract(p.x/pw)-.5))*pw);a=fwidth(p.y);jo=max(jo,1.-smoothstep(.004-a*.5,.004+a,(.5-abs(fract(k)-.5))*ln2));fcol*=1.-.55*jo*(1.-smoothstep(.02,.12,fwidth(p.x)));}':f.pat===3?'{vec2 c=floor(p/.5);fcol=b0*(.94+.1*h1(c));fcol*=1.-.45*grid(p,.5,.008);}':f.pat===4?'{vec2 c=floor(p/1.2);fcol=b0*(.93+.1*h1(c));vec2 q=abs(fract(p/1.2)-.5)*1.2;fcol*=1.-.5*grid(p,1.2,.012);fcol*=1.-.35*(1.-smoothstep(.018,.03,length(q-vec2(.5))));}':f.pat===5?'{float s=step(.5,fract((p.x+p.y)/1.6));fcol=mix(b0,b1,s)*(.94+.1*g);}':''}
 fwet=1.;float road=0.;
 ${NR?`for(int j=0;j<${NR};j++){vec4 a=rA[j],o=rB[j];vec2 d=p-a.xy;float c=cos(a.z),s=sin(a.z),x=d.x*c-d.y*s,y=d.x*s+d.y*c,ax=abs(x);
  float w=a.w,in_=1.-smoothstep(w-.04,w+.04,ax);
  if(o.x>0.&&ax<w+o.x&&road<.5){vec2 k=vec2(x,y);vec3 pv=vec3(.33,.32,.31)*(.9+.2*h1(floor(k/1.5+.5)))*(1.-.4*grid(k,1.5,.02));pv=mix(pv,vec3(.5,.49,.47),1.-smoothstep(.28,.32,ax-w));pv*=1.-.55*ln(ax-w-.3,.02);float e=smoothstep(w+o.x,w+o.x-.05,ax);fcol=mix(fcol,pv,e);fwet=.55;}
  if(in_>0.){vec3 as=mix(vec3(.060,.063,.070),vec3(.047,.049,.056),smoothstep(.3,.7,n))*(.86+.28*g*fade);
   float tr=exp(-pow((mod(ax,w/o.y*2.)-w/o.y)*1.6,2.));as*=1.-.16*tr;
   float mk=0.;vec3 mc=vec3(.62,.62,.6);
   if(o.z<.5){mk=ln(ax-w+.35,.07);float lw=2.*w/o.y;for(float l=1.;l<o.y;l+=1.){float lx=x+w-l*lw;bool mid=abs(l-o.y*.5)<.1;if(mid&&o.y>2.5){float q=max(ln(lx-.12,.055),ln(lx+.12,.055));if(q>mk){mk=q;mc=vec3(.75,.48,.07);}}else mk=max(mk,ln(lx,.065)*step(fract(y/7.),.43));}}
   else if(o.z<1.5){mk=ln(ax-w+.9,.09);}
   else{mk=ln(ax-w+.5,.1);}
   mk*=.55+.45*smoothstep(.25,.5,vn(p*3.1)+.2);as=mix(as,mc,mk);
   if(o.z>.5&&o.z<1.5){float kb=step(w-.75,ax);vec3 kc=mix(vec3(.55,.03,.03),vec3(.7),step(.5,fract(y/2.4)));as=mix(as,kc*(.85+.2*g),kb);}
   fcol=mix(fcol,as,in_);fwet=mix(fwet,1.,in_);road=max(road,in_);}
 }`:''}}
`+s.fragmentShader.replace('void main() {',`void main(){${f.sea?(f.sea[1]==='beach'?'if(vWp.z<sea+fb(vWp.xz*.13)*5.)discard;':'if(vWp.z<sea)discard;'):''}`)
  .replace('#include <color_fragment>',`surf();diffuseColor.rgb=fcol;float cao=1.;${NH?`for(int j=0;j<${NH};j++){vec2 d=vWp.xz-hd[j].xy;vec2 q=vec2(abs(dot(d,hd[j].zw)),abs(dot(d,vec2(-hd[j].w,hd[j].z))))-vec2(hz[j].x*.5-.35,hz[j].y*.5-.25);float e=length(max(q,0.))+min(max(q.x,q.y),0.);cao*=1.-.82*(1.-smoothstep(-.35,.55,e));}diffuseColor.rgb*=cao;`:''}float pud=0.;${wet>0?'pud='+(f.polish?'.86+.1*vn(vWp.xz*.6)':'smoothstep(.46,.62,fb(vWp.xz*.17+11.))*fwet')+';diffuseColor.rgb*=1.-wet*(.3+.3*pud);':''}${f.sea&&f.sea[1]==='beach'?'diffuseColor.rgb*=mix(.55,1.,smoothstep(1.,7.,vWp.z-sea-fb(vWp.xz*.13)*5.));':''}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,mix(.5,.12,pud),wet);')
  .replace('#include <emissivemap_fragment>',`{vec3 add=vec3(0.);${NL?`for(int j=0;j<${NL};j++){vec2 d=vWp.xz-lp[j].xy;float q=dot(d,d);add+=${f.c?'lc[j]':'vec3(1.,.72,.4)'}*lp[j].z*(1.1/(1.+q*.045+q*q*.0009));}`:''}${NH?`for(int j=0;j<${NH};j++){vec2 d=vWp.xz-hd[j].xy;float a=dot(d,hd[j].zw)-hz[j].x*.47,s=abs(dot(d,vec2(-hd[j].w,hd[j].z)));if(a>0.){float w=.5+a*.4;add+=hz[j].z*vec3(1.,.91,.76)*1.15*exp(-pow(max(s-.3,0.)/w,2.)*2.)*smoothstep(.1,3.,a)*exp(-a*.2);}}`:''}{/* pools that lie over each other do not pile up to white */float mx=max(add.r,max(add.g,add.b));add/=1.+mx*.55;}totalEmissiveRadiance+=add*diffuseColor.rgb*1.9*cao;}`)
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=.04;')
  /* the two lamps by the camera light the cars, not the road: they left round patches on it */
  .replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace('( NUM_POINT_LIGHTS > 0 )','( 0 > 1 )'))
  .replace('#include <fog_fragment>',`${wet>0?`if(rOn>.5){vec3 V=normalize(cameraPosition-vWp);float fr=pow(1.-clamp(V.y,0.,1.),3.5),nn=vn(vWp.xz*2.3)-.5;vec2 uv=gl_FragCoord.xy/rz+vec2(nn*.006,(vn(vWp.xz*vec2(5.,1.7))-.5)*.03)*(1.-pud*.85);float lod=mix(3.4,1.,pud);
   vec3 rf=texture2DLodEXT(tR,uv,lod).rgb*.5+texture2DLodEXT(tR,uv+vec2(0.,.012),lod+.6).rgb*.25+texture2DLodEXT(tR,uv-vec2(0.,.012),lod+.6).rgb*.25;gl_FragColor.rgb+=min(rf,vec3(1.5))*wet*fwet*mix(.18,.4,pud)*(.25+1.1*fr);}`:''}
  #include <fog_fragment>`)};
 m.extensions={derivatives:true,shaderTextureLOD:true};
 const o=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),m);o.rotation.x=-Math.PI/2;o.receiveShadow=true;o.userData.live=1;o.userData.floor=1;return o};
function sea(f,M){const u={t:{value:0},z0:{value:f.sea[0]},bc:{value:f.sea[1]==='beach'?1:0}},m=new THREE.MeshStandardMaterial({color:C(M.kp<1.5?0x12304a:0x1d6f8e),roughness:.14,metalness:.05,envMapIntensity:1.15});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=NOISE+'varying vec3 vWp;uniform float t,z0,bc;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
  {vec2 p=vWp.xz;float e=.12,far=1./(1.+length(cameraPosition-vWp)*.02);vec2 a=vec2(t*.35,t*.22);
   #define WV(q) (vn((q)*.55+a)*.6+vn((q)*1.3-a*1.4)*.3+vn((q)*3.1+a.yx*2.)*.1)
   float h0=WV(p),hx=WV(p+vec2(e,0.)),hz=WV(p+vec2(0.,e));vec3 nw=normalize(vec3((h0-hx)/e*.5*far,1.,(h0-hz)/e*.5*far));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`)
  .replace('#include <color_fragment>','#include <color_fragment>\nif(bc>.5){float sh=vWp.z-z0-fb(vWp.xz*.13)*5.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.52,.5),smoothstep(-22.,-1.,sh));float fo=smoothstep(.62,.8,vn(vWp.xz*.6+t*.25)+smoothstep(-5.,-.3,sh+sin(t*.7)*.8)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85),fo*smoothstep(-9.,-1.,sh));}')};
 const o=new THREE.Mesh(new THREE.PlaneGeometry(1600,800),m);o.rotation.x=-Math.PI/2;o.position.set(0,f.sea[1]==='beach'?-.03:-1.5,f.sea[0]-400+(f.sea[1]==='beach'?8:0));o.receiveShadow=true;o.userData.live=1;o.userData.tick=t=>{u.t.value=t};return o}
/* soft points of light. l: [x,y,z,size,colour,strength] */
function halos(l){if(!l.length)return null;const p=[],c=[],q=[],ix=[],dr=[];l.forEach(([x,y,z,s,h,a,dx,dz],i)=>{const o=C(h,a);for(const [u,v] of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);c.push(o.r,o.g,o.b);q.push(u*s,v*s);dr.push(dx||0,dz||0)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setAttribute('c',new THREE.Float32BufferAttribute(c,3));b.setAttribute('q',new THREE.Float32BufferAttribute(q,2));b.setAttribute('dr',new THREE.Float32BufferAttribute(dr,2));b.setIndex(ix);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'attribute vec3 c;attribute vec2 q,dr;varying vec3 v;varying vec2 u;void main(){v=c;u=sign(q);vec4 m=modelViewMatrix*vec4(position,1.);float f=1.;if(dot(dr,dr)>.01)f=smoothstep(.3,.92,dot(normalize((modelViewMatrix*vec4(dr.x,0.,dr.y,0.)).xyz),normalize(-m.xyz)));v*=f;m.xy+=q*(.45+.55*f);m.xyz*=1.-min(.25/length(m.xyz),.1);gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 v;varying vec2 u;void main(){float a=clamp(1.-length(u),0.,1.);gl_FragColor=vec4(v*(a*a*.35+pow(a,10.)*1.6),1.);}'});
 const o=new THREE.Mesh(b,m);o.frustumCulled=false;o.renderOrder=6;o.userData.fx=1;o.userData.live=1;return o}
/* where things meet the ground: a soft dark patch under every house, tree, lamp post and person, over the shadow of the sun. Its shape is the outline of whatever touches the floor. l: [x,z,turn,half width,half depth,softness,strength] */
function feet(l){if(!l.length)return null;const p=[],q=[],h=[],ix=[];l.forEach(([x,z,a,hx,hz,e,k],i)=>{const c=Math.cos(a),s=Math.sin(a),X=hx+e,Z=hz+e;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const dx=u*X,dz=v*Z;p.push(x+dx*c+dz*s,.014,z-dx*s+dz*c);q.push(dx,dz);h.push(hx,hz,e,k)}ix.push(i*4,i*4+2,i*4+1,i*4,i*4+3,i*4+2)});
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setAttribute('q',new THREE.Float32BufferAttribute(q,2));b.setAttribute('h',new THREE.Float32BufferAttribute(h,4));b.setIndex(ix);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:'attribute vec2 q;attribute vec4 h;varying vec2 u;varying vec4 k;void main(){u=q;k=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;varying vec4 k;void main(){vec2 d=abs(u)-k.xy+k.z*.35;float e=length(max(d,0.))+min(max(d.x,d.y),0.);float a=1.-smoothstep(-.1*k.z,k.z*1.3,e);gl_FragColor=vec4(.012,.012,.02,a*a*k.w);}'});
 const o=new THREE.Mesh(b,m);o.frustumCulled=false;o.renderOrder=1;o.userData.fx=1;o.userData.live=1;return o}
const FOOT={};function footOf(key,e){if(FOOT[key]!==undefined)return FOOT[key];const g=e.geo(),p=g.attributes.position,b=g.boundingBox,H=b.max.y-Math.max(0,b.min.y),c=Math.min(.5,H*.12)+.02;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<p.count;i++)if(p.getY(i)<c){const x=p.getX(i),z=p.getZ(i);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
 return FOOT[key]=H<.35||x1<x0||/mountain|hill|island|road|fence|pond|river/.test(key)?null:[(x0+x1)/2,(z0+z1)/2,(x1-x0)/2,(z1-z0)/2,H]}
const feetOf=(S,L)=>{const l=[];for(const q of S.parts||[]){const e=L[q[0]];if(!e||Math.abs(q[5]||0)>.12)continue;const f=footOf(q[0],e);if(!f)continue;const k=q[4]||1,a=(q[3]||0)*rad,c=Math.cos(a),s=Math.sin(a),x=f[0]*k,z=f[1]*k;if(S.floor&&S.floor.sea&&q[2]<S.floor.sea[0])continue;l.push([q[1]+x*c+z*s,q[2]-x*s+z*c,a,f[2]*k,f[3]*k,Math.max(.22,Math.min(1.7,f[4]*k*.16)),.72])}
 return l};
/* ---------- a scene, built. edit: every part stays a mesh of its own ---------- */
const M4=new THREE.Matrix4(),QQ=new THREE.Quaternion(),UP=new V3(0,1,0),partM=q=>M4.compose(new V3(q[1],q[5]||0,q[2]),QQ.setFromAxisAngle(UP,(q[3]||0)*rad),new V3().setScalar(q[4]||1));
function merged(list){let nv=0,ni=0;const L=MS.lib(),a=[];for(const q of list){const e=L[q[0]];if(!e)continue;const g=e.geo();a.push([q,g]);nv+=g.attributes.position.count;ni+=g.index.count}if(!nv)return null;
 const p=new Float32Array(nv*3),c=new Float32Array(nv*3),k=new Float32Array(nv),ix=new Uint32Array(ni);let o=0,io=0;
 for(const [q,g] of a){const e=partM(q).elements,s=g.attributes.position.array,n=s.length/3;for(let i=0;i<n;i++){const x=s[i*3],y=s[i*3+1],z=s[i*3+2],d=(o+i)*3;p[d]=e[0]*x+e[4]*y+e[8]*z+e[12];p[d+1]=e[1]*x+e[5]*y+e[9]*z+e[13];p[d+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}c.set(g.attributes.color.array,o*3);k.set(g.attributes.k.array,o);const gi=g.index.array;for(let i=0;i<gi.length;i++)ix[io+i]=gi[i]+o;o+=n;io+=gi.length}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('k',new THREE.BufferAttribute(k,1));g.setIndex(new THREE.BufferAttribute(ix,1));return g}
/* how much of a hull is under water (height of its painted waterline), so a boat floats instead of standing on the sea */
MS.afloat=(k,size,f)=>{const w={yacht:4.6,sailboat:2.75,cargo_ship:5.5,tugboat:2.15,speedboat:.85}[k];return w&&f&&f.sea?(f.sea[1]==='beach'?-.03:-1.5)-w*size:0};
MS.partMatrix=partM;MS.dome=dome;MS.halos=halos;MS.merged=merged;MS.C=C;MS.sea=sea;
MS.build=(S,g,edit)=>{const M=MOODS[S.mood]||MOODS.day,f=S.floor||{b:'asphalt'},L=MS.lib(),mat=MS.mat();mat.userData.u.uLit.value=M.lit||0;mat.userData.u.uLamp.value=M.lamp||0;const ticks=[];
 g.add(dome(M,S.sun||M.sun));
 const lamps=[],hal=[];for(const q of S.parts){const e=L[q[0]];if(!e)continue;if(M.lamp&&e.lamps.length){const m=partM(q).clone();for(const l of e.lamps){const v=new V3(...l).applyMatrix4(m);lamps.push([v.x,v.y,v.z]);hal.push([v.x,v.y-.1,v.z,1.9,0xffc27a,1.1*M.lamp])}}}
 lamps.sort((a,b)=>a[0]*a[0]+a[2]*a[2]-b[0]*b[0]-b[2]*b[2]);
 const fl=MS.floor(f,M,lamps,[]);g.add(fl);if(f.sea){const s=sea(f,M);g.add(s);ticks.push(s.userData.tick);if(f.sea[1]!=='beach'){const w=new THREE.Mesh(new THREE.BoxGeometry(1600,3,.8),new THREE.MeshStandardMaterial({color:C(0x77787a),roughness:.9}));w.position.set(0,-1.46,f.sea[0]+.35);w.userData.live=1;w.receiveShadow=true;g.add(w)}}
 if(edit){edit.meshes=S.parts.map((q,i)=>{const e=L[q[0]];if(!e)return null;const m=new THREE.Mesh(e.geo(),mat);partM(q).decompose(m.position,m.quaternion,m.scale);m.castShadow=m.receiveShadow=true;m.userData={live:1,part:q};g.add(m);return m});edit.mat=mat}
 else{const geo=merged(S.parts);if(geo){const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.userData.live=1;g.add(m)}}
 const h=halos(hal);if(h)g.add(h);if(!S.hall&&!edit){const q=feet(feetOf(S,L));if(q)g.add(q)}
 if(S.hall){MS.hallShell(g);const q=new THREE.Mesh(new THREE.PlaneGeometry(4.4,2.2),new THREE.ShaderMaterial({uniforms:{t:{value:null}},transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D t;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(pow(c.rgb,vec3(2.2))*1.05,c.a);}'}));q.position.set(...(MS.HALL.sign||[2.3,3.5,-10.1]));q.visible=false;q.userData.live=1;q.userData.fx=1;g.add(q);g.userData.sign=q}
 const pg=new THREE.Group();pg.userData.live=1;g.add(pg);if(P.menuPerson)(S.ppl||[]).forEach(q=>{const m=P.menuPerson(q[0],1);if(m){m.position.set(q[1],q[4]||0,q[2]);m.rotation.y=(q[3]||0)*rad;m.userData.ppl=q;pg.add(m);if(!edit&&!S.hall){const w=feet([[0,0,0,.24,.17,.36,.95]]),k=1/(m.scale.x||1);w.scale.set(k,k,k);m.add(w)}/* the patch belongs to the person: whoever steps out of the picture takes it along */}});if(edit)edit.ppl=pg;
 g.userData.ms={S,M,floor:fl,mat};return ticks.length?t=>ticks.forEach(k=>k(t)):null};
/* the light of the mood, put on the menu's own lamps (cinema.js) */
MS.light=(S,o)=>{const M=MOODS[S.mood]||MOODS.day,/* the light that throws the shadows never comes in lower than this: with the sun on the horizon the whole street lay in one shadow and nothing had its own */kd=M.ks||S.sun||M.sun,d=sunDir([kd[0],Math.max(40,kd[1])]);o.sc.background=null;o.sc.background=C(M.sky[0][1]);o.sc.fog=new THREE.Fog(C(M.sky[0][1]).lerp(C(M.sky[1][1]),.35).getHex(),...M.fog);
 o.sc.fog.color.copy(C(M.sky[0][1]).lerp(C(M.sky[1][1]),.35));o.hemi.color.copy(C(M.hs));o.hemi.groundColor.copy(C(M.hg));o.hemi.intensity=M.hp*.95;o.key.color.copy(C(M.kc));o.key.intensity=M.kp;o.key.position.copy(d).multiplyScalar(70);o.key.target.position.set(0,0,-2);
 const r=sunDir(S.sun||M.sun);o.rim.color.copy(C(M.rim[0]));o.rim.intensity=M.rim[1];o.rim.position.set(r.x*30,Math.max(6,r.y*30),-Math.abs(r.z*30)-6);o.p1.intensity=o.p2.intensity=0;
 /* the two lamps stand by the camera like a photographer's: the cars' near side is never black, the street behind keeps its mood */
 const q=o.shot,c0=q&&q.cars[0];if(q&&c0){const a=new V3(...q.a[0]),t=new V3(c0[1],.8,c0[2]),v=t.clone().sub(a).setY(0).normalize(),sd=new V3(-v.z,0,v.x),k=M.fill||1;o.p1.color.copy(C(M.lamp?0xffe0bc:0xfff4e4));o.p1.position.copy(a).addScaledVector(sd,-3.5).addScaledVector(v,-1);o.p1.position.y=4.6;o.p1.intensity=1.25*k;o.p1.distance=26;o.p1.decay=1;
  o.p2.color.copy(C(M.lamp?0xccd6f4:0xdce8ff));o.p2.position.copy(a).addScaledVector(sd,5).addScaledVector(v,2);o.p2.position.y=3.6;o.p2.intensity=(M.lamp?.5:.7)*k;o.p2.distance=24;o.p2.decay=1}
 if(S.hall){o.hemi.color.copy(C(0xc9d3e4));o.hemi.groundColor.copy(C(0x2a2628));o.hemi.intensity=.62;o.key.color.copy(C(0xfff4e6));o.key.intensity=2.1;o.key.position.set(4,24,9);o.key.target.position.set(0,0,0);o.rim.color.copy(C(0x86b8ff));o.rim.intensity=1.5;o.rim.position.set(-11,6,-9);o.p1.color.copy(C(0xffe6c8));o.p1.position.set(6,4.2,8);o.p1.intensity=1.25;o.p2.color.copy(C(0xb4c6ff));o.p2.position.set(-7,3.5,6);o.p2.intensity=.7;const c=o.key.shadow.camera;if(c.right!==9){c.left=-9;c.right=9;c.top=12;c.bottom=-9;c.near=4;c.far=50;c.updateProjectionMatrix()}o.key.shadow.bias=-.0004;o.key.shadow.normalBias=.02;o.key.shadow.radius=6;return}
 const c=o.key.shadow.camera;if(c.right!==44){c.left=-44;c.right=44;c.top=44;c.bottom=-44;c.near=4;c.far=190;c.updateProjectionMatrix()}o.key.shadow.bias=-.0004;o.key.shadow.normalBias=.025;o.key.shadow.radius=M.cloud&&M.kp<1.6?5:2.2};
MS.envScene=S=>{if(S.hall)return MS.hallEnv();const M=MOODS[S.mood]||MOODS.day,sc=new THREE.Scene(),d=dome(M,S.sun||M.sun);d.material=d.material.clone();d.material.uniforms.sk.value=Math.min(1.2,M.sk||0);sc.add(d);const b=BASES[(S.floor||{}).b]||BASES.asphalt,gr=new THREE.Mesh(new THREE.CircleGeometry(9,32),new THREE.MeshBasicMaterial({color:C(b[1],.35+.3*Math.min(1,M.kp/3))}));gr.rotation.x=-Math.PI/2;gr.position.y=-.6;sc.add(gr);
 /* something for the paint to mirror when the sky is dark */
 if(M.lamp)for(const [x,y,z,w,h,c,k] of[[0,7,1,8,1.4,0xffe2bc,2.4],[-7,3,2,1,5,0x9cc4ff,1.5],[7,3,1,1,5,0xffb070,1.8],[3,3,-7,6,1,0xffa060,1.2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c,k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,.5,0);sc.add(m)}return sc};
/* the cars as the floor needs them: [x,z,dx,dz,length,width,lights on], and the glows at their lamps. dims(i) gives [length,width] */
MS.heads=(S,cars,dims,lamps)=>{const M=MOODS[S.mood]||MOODS.day,on=M.lamp&&!S.nolights?(M.beam||1):0,f=[],l=[];cars.forEach(([,x,z,y],i)=>{const a=(y||0)*rad,dx=Math.sin(a),dz=Math.cos(a),[L,W]=dims(i);f.push([x,z,dx,dz,L,W,on]);if(!on)return;
  /* every car's glow sits on its own lamps (cinema.js reads them off the model), as wide as the lamp is */
  const q=lamps&&lamps(i)||{f:[[W*.37,.6,L*.475,.1,.06],[-W*.37,.6,L*.475,.1,.06]],r:[[W*.37,.72,-L*.485,.1,.06],[-W*.37,.72,-L*.485,.1,.06]]},put=(p,s,c,k,o)=>{const w=o<0?-1:1;l.push([x+p[0]*dz+(p[2]+o)*dx,p[1],z-p[0]*dx+(p[2]+o)*dz,Math.max(.2,Math.min(.46,s+p[3]*.9)),c,k,dx*w,dz*w])};
  for(const p of q.f)put(p,.24,0xfff0d0,1.25,.05);for(const p of q.r)put(p,.13,0xff2010,1.05,-.04)});return{f,h:halos(l)}};
/* ---------- the showroom behind the Garage and Brand Central: polished floor, a backlit wall with the maker's sign, light tubes overhead, the town at night behind the glass ---------- */
const HALL={id:'hall',mood:'night',floor:{b:'dark',wet:1,polish:1},nolights:1,hall:1,parts:[['tower_c',-34,-62,0,1],['tower_slim',-58,-80,20,1],['tower_f',-22,-96,0,1],['tower_b',-78,-58,40,1],['offices_curved',-50,-40,30,1],['tower_tall',-96,-120,0,1],['flats_brick_d',-30,-34,0,1],['tower_d',-112,-86,60,1],['tower_e',-70,-130,0,1],['flats_brick_a',-66,-30,60,1]],ppl:[]};
MS.HALL=HALL;
/* the room itself is drawn in garages.js, out of the same walls as the career's garages (MS.hallShell, MS.hallEnv) */
const LG={};function logoTex(mk,cb){if(LG[mk])return cb(LG[mk]);const d=document.createElement('div');d.innerHTML=P.LOGO?P.LOGO(mk,256):'';const el=d.querySelector('svg,img');if(!el)return cb(null);let src;if(el.tagName.toLowerCase()==='img')src=el.src;else{el.setAttribute('xmlns','http://www.w3.org/2000/svg');src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(el.outerHTML)}
 const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),w=im.naturalWidth||256,h=im.naturalHeight||256,k=Math.min(960/w,440/h);c.width=1024;c.height=512;const g=c.getContext('2d'),k2=k*.86;g.shadowColor='#ffffffb0';g.shadowBlur=26;g.drawImage(im,512-w*k2/2,256-h*k2/2,w*k2,h*k2);const t=new THREE.CanvasTexture(c);t.anisotropy=8;LG[mk]=t;cb(t)};im.onerror=()=>cb(null);im.src=src}
MS.hallSign=(g,mk)=>{if(!g)return;const q=g.userData.sign;if(!q||q.userData.mk===mk)return;q.userData.mk=mk;q.visible=false;logoTex(mk,t=>{if(q.userData.mk!==mk||!t)return;q.material.uniforms.t.value=t;q.visible=true})};
/* ---------- which scenes there are: the built in ones, and on top of them whatever was changed or added in the editor ---------- */
const KEY='ptgt-scenes';
MS.user=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
MS.save=u=>{try{localStorage.setItem(KEY,JSON.stringify(u));return true}catch(e){return false}};
MS.stock=()=>window.MENU_SCENES||[];
MS.all=()=>{const u=MS.user(),l=MS.stock().map(s=>u[s.id]&&u[s.id].id?u[s.id]:s);for(const k in u)if(u[k]&&u[k].id&&!l.includes(u[k]))l.push(u[k]);return l.filter(s=>!s.off)};
MS.byId=id=>MS.all().find(s=>s.id===id);
MS.ready=()=>!!(window.MPRT_B64||LIB&&Object.keys(LIB).length)&&MS.stock().length>0;
})();
