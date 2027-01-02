#!/usr/bin/env python3
"""Builds dist/Poly-Tourismo.html: base/Poly-Tourismo-v7.html + source patches + src/layers/*.js + src/style.css + assets/car_pack_2.glb.
Usage: python3 build.py [output.html]"""
import re,sys,os
W=os.path.dirname(os.path.abspath(__file__))
SRC=W+'/src'
src=open(W+'/base/Poly-Tourismo-v7.html').read()
def rep(s,a,b,cnt=1):
    assert s.count(a)>=1,('missing',a[:60])
    return s.replace(a,b,cnt)

# Afterhours: warm-white window palette in the backdrop / slab textures (no neon)
src=src.replace("['#ffd77a','#7af0ff','#ff7ad0','#fff6c0'][(r()*4)|0]","['#ffe2a8','#fff0c8','#ffd98a','#fff6dc'][(r()*4)|0]")
src=src.replace("['#ffd77a','#7af0ff','#ff7ad0'][(i+j)%3]","['#ffe2a8','#fff0c8','#ffd98a'][(i+j)%3]")
src=src.replace("['#ff5a7a66','#7af0ff55','#ffd77a55'][i%3]","['#ffd98a55','#fff0c844','#ffe2a844'][i%3]")
src=src.replace("color:d.id==3?0x7af0ff:0xfff0c8","color:d.id==3?0xffe2a8:0xfff0c8")

# per-jump overrides: d.jumps=[[ctrl,frac,gapMetres,rampHeight]] (a long snapped-bridge gap needs a taller ramp)
# real circuits (Road Atlanta, Imola): no centre line, and the grey/white full-lap edge strip becomes plain asphalt run-off (kerbs live only at corners)
# suspension damper: measure the body's vertical speed relative to the ground under it (c._gv, set in grip.js), not absolute. With the
# absolute speed a car descending a hill had its damper pushing it up, so on downhills the tyres barely touched and grip vanished.
# Afterhours Loop: a more technical figure-eight (extra harmonics: esses and a tighter hairpin pair), 56 control points
src=rep(src,"for(let i=0;i<40;i++){const t=.9+i/40*2*PI,dt=Math.abs(wr(t-PI));cityPts.push([260*Math.sin(t),130*Math.sin(2*t),","for(let i=0;i<56;i++){const t=.9+i/56*2*PI,dt=Math.abs(wr(t-PI));cityPts.push([Math.round(260*Math.sin(t)+40*Math.sin(3*t+.6)),Math.round(130*Math.sin(2*t)+24*Math.cos(4*t)),")
src=rep(src,"boost:[[2,.5,0],[10,.5,3],[22,.5,-3],[30,.5,0]]","boost:[[3,.5,0],[14,.5,3],[31,.5,-3],[42,.5,0]]")
# tunnel roof underside: unlit and dim (the sun-lit double-sided roof showed shadow-map stripes and bright leaks from inside)
src=rep(src,"sc.add(rib(T,a,b,2,(k,u)=>lerp(-T.hw[k]-.6,T.hw[k]+.6,u),(k,l)=>7.7-l*T.bank[k],cm));","{const cm2=new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(.42),side:THREE.DoubleSide});const rf=rib(T,a,b,2,(k,u)=>lerp(-T.hw[k]-2.4,T.hw[k]+2.4,u),(k,l)=>7.7-l*T.bank[k],cm2);rf.userData.shd=1;rf.castShadow=true;rf.receiveShadow=false;sc.add(rf)}")
src=rep(src,"vf=Math.max(vf-REV*br*dt,-14)","vf=Math.max(vf-REV*br*dt,-8)")  # round 19: reverse tops out at 18 mph (was 31: with full lock it ran tight circles fast enough to look like spins)
# round 21: screen shake belongs to the car that crashed (c.shk), not to every screen (RACE.shake shook all split-screen views)
src=rep(src,"if(c.human)RACE.shake=Math.min(1,vn/20)","c.shk=Math.min(1,vn/20)")
src=rep(src,"RACE.shake=Math.max(RACE.shake,Math.min(1,-rv/15))","{const k_=Math.min(1,-rv/15);a.shk=Math.max(a.shk||0,k_);b.shk=Math.max(b.shk||0,k_)}")
src=rep(src,"if(Rc.shake>0&&c.human){const s=Rc.shake*.5;","if((c.shk||0)>0&&c.human){const s=c.shk*.5;")
src=rep(src,"'if(Rc.shake>0&&c.human)',","'if((c.shk||0)>0&&c.human)',")
src=rep(src,"'if(o.shake&&Rc.shake>0&&c.human)'","'if(o.shake&&(c.shk||0)>0&&c.human)'")
src=rep(src,"Rc.shake=Math.max(0,Rc.shake-dt*3);","Rc.shake=0;for(const q of Rc.cars)q.shk=Math.max(0,(q.shk||0)-dt*3);")
src=rep(src,"noise(.9,.7,900);Rc.shake=1}","noise(.9,.7,900);c.shk=1}")
# steering sensitivity: the STEERING option reaches .5-1.5 (was .65-1.35) and the steering may go that far past full lock
src=rep(src,"['steering','STEERING',.65,1.35,.05],","['steering','STEERING',.5,1.5,.05],")
# Track Mode steering sensitivity
# (the .55 is now built into Track Mode instead, see PT8.tmSteer: a slider moved to .55 by the short-lived default goes back to 1.0 once)
src=rep(src,"Object.assign(o,JSON.parse(localStorage.getItem('pt7-options')||'{}'));","Object.assign(o,JSON.parse(localStorage.getItem('pt7-options')||'{}'));if(o.steerV2===1){if(o.steering===.55)o.steering=1;o.steerV2=2}if(o.handV!==1){o.handling='ARCADE';o.handV=1}")
# arcade handling (src/layers/arcade.js): quicker steering ramp, softer walls
src=rep(src,"c.vx-=1.3*vn*nx;c.vz-=1.3*vn*nz;if(vn>4){fx(c.x+nx,","{const wk_=window.PT8&&PT8.arcWall?PT8.arcWall(c,T.psi[sc.i],dt):1.3;c.vx-=wk_*vn*nx;c.vz-=wk_*vn*nz}if(vn>4){fx(c.x+nx,")
src=rep(src,"clamp(c.in.st*o.steering,-1.35,1.35)","clamp(c.in.st*o.steering*(window.PT8&&PT8.tmSteer?PT8.tmSteer(c):1),-1.6,1.6)")
src=rep(src,"PT8.tmSteer(c):1),-1.6,1.6)-c.st)*(1-Math.exp(-dt*7));","PT8.tmSteer(c):1),-1.6,1.6)-c.st)*(1-Math.exp(-dt*(window.PT8&&PT8.arcSnap?PT8.arcSnap(c):7)));")
# Nov 9: one handling everywhere. The steering factor (PT8.tmSteer) multiplies after the clamp, so the size match on the big model tracks is not cut off
src=rep(src,"clamp(c.in.st*o.steering*(window.PT8&&PT8.tmSteer?PT8.tmSteer(c):1),-1.6,1.6)","(window.PT8&&PT8.tmSteer?PT8.tmSteer(c):1)*clamp(c.in.st*o.steering,-1.6,1.6)")
src=rep(src,"*(1-Math.exp(-dt*(want?4:2.6)))","*(1-Math.exp(-dt*(want?(c.tnR||4):(c.tnR?c.tnR*.85:2.6))))")
src=rep(src,"vi=c.vy-c.wpt*WL[i][1]+c.wrl*WL[i][0]","vi=c.vy-(c._gv||0)-c.wpt*WL[i][1]+c.wrl*WL[i][0]")
src=rep(src,"x.fillStyle='#e8e8e8';x.fillRect(w/2-1,0,2,h/2)}","if(!(d.ra||d.imola)){x.fillStyle='#e8e8e8';x.fillRect(w/2-1,0,2,h/2)}else{/* real circuits: worn tarmac like the Nordschleife */const q=rngf(5);for(let i=0;i<120;i++){x.fillStyle=q()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.035)';x.fillRect(q()*w|0,q()*h|0,1,1)}x.fillStyle='#ffffffc0';x.fillRect(1,0,1,h);x.fillRect(w-2,0,1,h)}}")
# Imola: no asphalt edge strip outside the white line (grass meets the line as at the real track; kerbs only at corners)
src=rep(src,"sc.add(ribbon(T,k=>T.hw[k],k=>T.hw[k]+1.1,1,.06,cm,2.2));sc.add(ribbon(T,k=>-T.hw[k]-1.1,k=>-T.hw[k],1,.06,cm,2.2));","if(!d.imola){sc.add(ribbon(T,k=>T.hw[k],k=>T.hw[k]+1.1,1,.06,cm,2.2));sc.add(ribbon(T,k=>-T.hw[k]-1.1,k=>-T.hw[k],1,.06,cm,2.2))}")
# real circuits: no stock marker posts or stock sign gantries (their own dressing replaces them)
src=rep(src,"const posts=[],caps=[];for(let i=0;i<T.N;i+=8){","const posts=[],caps=[];for(let i=0;i<T.N;i+=(d.ra||d.imola)?1e9:8){")
src=rep(src,"for(let k=60;k<T.N;k+=140){if(T.gap[k])continue;const g=new THREE.Group();","for(let k=60;k<T.N;k+=140){if(T.gap[k]||d.ra||d.imola)continue;const g=new THREE.Group();")
src=rep(src,"const ct=ctex(8,8,(x,w,h)=>{x.fillStyle='#e8e8e8';x.fillRect(0,0,w,h);x.fillStyle='#6d7375';x.fillRect(0,0,w,h/2)})","const ct=ctex(8,8,(x,w,h)=>{if(d.ra||d.imola){x.fillStyle=d.road;x.fillRect(0,0,w,h);return}x.fillStyle='#e8e8e8';x.fillRect(0,0,w,h);x.fillStyle='#6d7375';x.fillRect(0,0,w,h/2)})")
# Grip: the drift mode only engages while the handbrake key is held (it used to switch on with every quick steering tap above 76 km/h)
src=rep(src,"""if(!c.ptDrift&&o.drifts&&live&&ground&&road&&
     fw>o.driftSpeed/3.6&&Math.abs(st)>.76&&
     Math.abs(prev)<.55&&Math.abs(st-prev)>.5&&
     (c.ptBlend||0)<.2) {""","""if(!c.ptDrift&&o.drifts&&live&&ground&&road&&fw>13&&Math.abs(st)>.3&&window.PT8_HB&&window.PT8_HB(c)) {""")
src=rep(src,"if(!live||!o.drifts||fw<13||!road||c.ptNeutral>.32)","if(!live||!o.drifts||fw<13||!road||c.ptNeutral>.32||!(window.PT8_HB&&window.PT8_HB(c)))")
src=rep(src,"gl=Math.max(2,Math.round(8/sp));","gl=Math.max(2,Math.round((jp[2]||8)/sp)),JH=jp[3]||4.4,JL=jp[3]?jp[3]*.78:3.45;")
src=rep(src,"T.y[(c-rl+k+N)%N]+=4.4*u*u*(2-u);","T.y[(c-rl+k+N)%N]+=JH*u*u*(2-u);")
src=rep(src,"const n=Math.ceil(Rc.cd);Rc.cd-=dt;const m=Math.ceil(Rc.cd);if(m!=n&&m>0)beep(600,.12);$('cd').textContent=Rc.cd>0?Math.ceil(Rc.cd):'GO!';if(Rc.cd<=0){Rc.state='race';Rc.t=0;beep(1200,.4);","const cs=PT8.cdStep(Rc,dt);$('cd').textContent=cs.txt;if(cs.go){Rc.state='race';Rc.t=0;")
src=rep(src,"T.y[(c+k)%N]+=lerp(4.4,3.45,k/gl);","T.y[(c+k)%N]+=lerp(JH,JL,k/gl);")
src=rep(src,"T.y[(c+gl+k)%N]+=3.45*(1-sm(0,1,k/rl));","T.y[(c+gl+k)%N]+=JL*(1-sm(0,1,k/rl));")
# respawns near a long gap start well back so the car can build speed again
# Grand Valley: the forest road is a gravel path (per-sample flag T.gv), with its own grip material between tarmac and loose ground
src=rep(src,"const MATS={road:{grip:1,top:1,acc:1},","const MATS={gravelR:{grip:.7,top:.86,acc:.76},road:{grip:1,top:1,acc:1},")
src=rep(src,"function respawn(c){const T=RACE.T,i=(c.idx-4+T.N)%T.N;","function respawn(c){const T=RACE.T;let i=(c.idx-4+T.N)%T.N;i=(i-(PT8.jumpBack?PT8.jumpBack(T,i):0)+T.N)%T.N;")
src=rep(src,"k++){i=(i-1+N)%N;unw-=1}","k++){i=(i-1+N)%N;unw-=1}{const bk=PT8.jumpBack?PT8.jumpBack(T,i):0;i=(i-bk+N)%N;unw-=bk}")

# shortcut penalty: optional, and only a 10 m set-back
src=rep(src,"c.exTarget=c.safeUnw-(kind==='cut'?CUT_BACK:FALL_BACK);","c.exTarget=c.safeUnw-(kind==='cut'?Math.max(2,Math.round(10/(RACE.T.sp||3))):FALL_BACK);")
src=rep(src,"c.exp=1.7;c.vx=c.vy=c.vz=0;c.sp=0;","c.expMax=kind==='dmg'?3:1.7;c.exp=c.expMax;c.vx=c.vy=c.vz=0;c.sp=0;c.dmg=0;")
src=rep(src,"c.exTarget=c.safeUnw-(kind==='cut'?Math.max","c.exTarget=kind==='dmg'?c.unw:c.safeUnw-(kind==='cut'?Math.max")
src=rep(src,"c.warn=kind==='cut'?'CAR DESTROYED / SHORTCUT / SET BACK 450 M':'CAR DESTROYED / OFF TRACK / SET BACK 180 M';c.warnT=3.4;","c.warn='';c.warnT=0;")
src=rep(src,"if(rv<-3){fx((a.x+b.x)/2,a.y+.5,(a.z+b.z)/2,0xffe080,6,5,.3,.15,8);","if(rv<-3){fx((a.x+b.x)/2,a.y+.5,(a.z+b.z)/2,0xffe080,6,5,.3,.15,8);if(window.__hitFx)window.__hitFx((a.x+b.x)/2,a.y+.5,(a.z+b.z)/2,-rv,a,b);")
src=rep(src,"const wx=c.x-fx_*1.3,wz=c.z-fz_*1.3;fx(wx,c.y-.4,wz,","const _w=WL[2+(Math.random()<.5?0:1)],wx=c.x+fz_*_w[0]+fx_*_w[1],wz=c.z-fx_*_w[0]+fz_*_w[1];fx(wx,c.y-.55,wz,")
src=rep(src,"for(const side of [-1,1])fx(c.x-Math.sin(c.yaw)*1.6+Math.cos(c.yaw)*side*.8,c.y-.4,c.z-Math.cos(c.yaw)*1.6-Math.sin(c.yaw)*side*.8,","for(const side of [-1,1])fx(c.x+Math.cos(c.yaw)*WL[side<0?2:3][0]+Math.sin(c.yaw)*WL[2][1],c.y-.55,c.z-Math.sin(c.yaw)*WL[side<0?2:3][0]+Math.cos(c.yaw)*WL[2][1],")
src=rep(src,"function wheels(car,speed,steer,dt){","window.__wheels=(a,b,c,d)=>wheels(a,b,c,d);function wheels(car,speed,steer,dt){")
src=rep(src,"MATS[sc.road?(T.ice[sc.i]?'ice':'road'):T.d.off]","MATS[(sc.road||sc.near)?'road':T.d.off]",2)
src=rep(src,"MATS[(sc.road||sc.near)?'road':T.d.off]","MATS[(sc.road||sc.near)?(T.gv&&T.gv[sc.i]?'gravelR':'road'):(sc.trap?'sandtrap':T.d.off)]",2)
src=rep(src,"out.push(shot(shoots.A,56,[3.3,.6,5.4],[0,.8,0],1.15,-.02,0,.08));","out.push(shot(shoots.A,56,[-3.1,.55,5.6],[0,.8,0],-1.0,-.02,0,-.06));")
src=rep(src,"out.push(shot(shoots.B,46,[6.2,1.9,6.8],[0,1,0],2.1,-.1,.1,0));","out.push(shot(shoots.B,46,[5.4,2.3,7.4],[0,1,0],2.55,-.08,-.08,0));")
src=rep(src,"out.push(shot(shoots.C,34,[2.8,1.25,-9],[0,.95,0],0,0,0,-.03));","out.push(shot(shoots.C,34,[3.8,1.05,-8.4],[0,.95,0],.4,0,0,.03));")
src=rep(src,"const prevStepFn=step;","window.__explode=explode;const prevStepFn=step;")
src=rep(src,"const hide=c.exp>0&&c.exp<1.66;","const hide=c.exp>0&&c.exp<(c.expMax||1.7)-.04;")
src=rep(src,"if(d>50){explode(c,'cut');return}if(Math.abs(d)<=50){c.safeIdx=sf.i;c.safeUnw+=d}","if(d>50){if(window.PTO&&PTO.shortcutPenalty===false){c.safeIdx=sf.i;c.safeUnw+=d}else{/* Dec 19 round 3: where the centreline runs over itself (Interlagos) the nearest point can be the other pass; the car is still on its own road, so no cut */let k2=-1;for(let q=-6;q<=14&&k2<0;q++){const j=(c.safeIdx+q+N)%N,dx=c.x-T.x[j],dz=c.z-T.z[j];if(dx*dx+dz*dz<(T.hw[j]+1.5)*(T.hw[j]+1.5))k2=j}if(k2>=0){c.safeUnw+=wrapD(k2-c.safeIdx,N);c.safeIdx=k2}else{explode(c,'cut');return}}}else if(Math.abs(d)<=50){c.safeIdx=sf.i;c.safeUnw+=d}")
src=rep(src,"explode(c,landsOnFarRoad(c)?'cut':'fall')","explode(c,landsOnFarRoad(c)&&!(window.PTO&&PTO.shortcutPenalty===false)?'cut':'fall')")

# render-time ground contact: smooth the road-grade tilt and the body lift so slope changes never jitter
src=rep(src,"const i=close.i,j=(i+2)%T.N,k=(i-2+T.N)%T.N,grade=(T.y[j]-T.y[k])/(4*T.sp),delta=wr(c.yaw-T.psi[i]);c.vTp=-Math.atan(grade*Math.cos(delta)-T.bank[i]*Math.sin(delta));c.vTr=-Math.atan(T.bank[i]*Math.cos(delta)+grade*Math.sin(delta));}","const i=close.i,j=(i+5)%T.N,k=(i-5+T.N)%T.N,grade=(T.y[j]-T.y[k])/(10*T.sp),delta=wr(c.yaw-T.psi[i]),tp_=-Math.atan(grade*Math.cos(delta)-T.bank[i]*Math.sin(delta)),tr_=-Math.atan(T.bank[i]*Math.cos(delta)+grade*Math.sin(delta)),kf_=1-Math.exp(-dtf*9);c.vTp=c.vTp===undefined?tp_:c.vTp+(tp_-c.vTp)*kf_;c.vTr=c.vTr===undefined?tr_:c.vTr+(tr_-c.vTr)*kf_;}")
src=rep(src,"v.position.y+=lift;m.exhaustRig.position.y=v.position.y;}","c._lf=(c._lf===undefined||c.respT>.3)?lift:c._lf+(lift-c._lf)*(1-Math.exp(-dtf*12));v.position.y+=c._lf;m.exhaustRig.position.y=v.position.y;}")
src=rep(src,"const G0=26,K=46,DM=3.6,L0=.62,RW=.38,WX=.98,WZ=1.65,IP=1.5,IR=.8,TOP=38,TOPB=52,ACC=24,BRK=40,REV=16,ROLL=3.5,DRAG=.0007,GRIP=9;","let G0=26,K=80,DM=7,L0=.62,RW=.38,WX=.98,WZ=1.65,IP=1.5,IR=.8,TOP=38,TOPB=52,ACC=24,BRK=40,REV=16,ROLL=3.5,DRAG=.0007,GRIP=9;")
src=rep(src,"FX.length>=260","FX.length>=420")
src=rep(src,"MS.tick(T0);R.setScissorTest","MS.tick(Math.max(0,T0));R.setScissorTest")
src=rep(src,"document.title='Poly Tourismo v7';rs();\n})();","document.title='Poly Tourismo v9';rs();window.PT7={makePhotos,photos};\n})();")
src=rep(src,"['boostFov','BOOST FOV'],","")
src=rep(src,"['units','SPEED UNITS',['kmh','mph']],","")
src=rep(src,"units:'kmh',showroom","units:'mph',showroom")
src=rep(src,"driftSpeed:76,","driftMph:47,")
src=rep(src,"['driftSpeed','DRIFT SPEED KMH',60,100,2],","")  # drifting now follows the handbrake key, so no speed threshold setting
src=rep(src,"} catch(e) {}\n\nconst compile","} catch(e) {}\no.units='mph';\n\nconst compile")
src=rep(src,"ABOVE 76 KM/H","ABOVE 47 MPH")

# ---------- v9 world patches ----------
src=rep(src,"function styleMaterial(m){","const TODU={mul:{value:new THREE.Vector3(1,1,1)},add:{value:new THREE.Vector3(0,0,0)},sat:{value:1}};window.TODU=TODU;\nfunction styleMaterial(m){")
src=rep(src,"m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>","m.onBeforeCompile=shader=>{shader.uniforms.uTodMul=TODU.mul;shader.uniforms.uTodAdd=TODU.add;shader.uniforms.uTodSat=TODU.sat;shader.fragmentShader='uniform vec3 uTodMul;uniform vec3 uTodAdd;uniform float uTodSat;\\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>")
src=rep(src," gl_FragColor.rgb=clamp((gl_FragColor.rgb-0.5)*1.045+0.5,0.0,1.0);\n `)};m.customProgramCacheKey=()=> 'street-matte-v3'"," gl_FragColor.rgb=clamp((gl_FragColor.rgb-0.5)*1.045+0.5,0.0,1.0);\n float tl=dot(gl_FragColor.rgb,vec3(0.2126,0.7152,0.0722));gl_FragColor.rgb=mix(vec3(tl),gl_FragColor.rgb,uTodSat)*uTodMul+uTodAdd;\n `)};m.customProgramCacheKey=()=> 'street-matte-v4'")
# Nov 8 (Hakan: "the garage is the only set with interesting lighting"): a per-scene colour grade on top of the time-of-day one: contrast, cool shadows, warm highlights (neutral unless a race scene sets it: mood.js)
src=rep(src,"shader.uniforms.uTodSat=TODU.sat;shader.fragmentShader='uniform vec3 uTodMul;uniform vec3 uTodAdd;uniform float uTodSat;\\n'","shader.uniforms.uTodSat=TODU.sat;shader.uniforms.uGrC=TODU.grC;shader.uniforms.uGrS=TODU.grS;shader.uniforms.uGrH=TODU.grH;shader.uniforms.uGrSat=TODU.grSat;shader.fragmentShader='uniform vec3 uTodMul;uniform vec3 uTodAdd;uniform float uTodSat;uniform float uGrC;uniform vec3 uGrS;uniform vec3 uGrH;uniform float uGrSat;\\n'")
src=rep(src,"gl_FragColor.rgb=mix(vec3(tl),gl_FragColor.rgb,uTodSat)*uTodMul+uTodAdd;\n `)};m.customProgramCacheKey=()=> 'street-matte-v4'","gl_FragColor.rgb=mix(vec3(tl),gl_FragColor.rgb,uTodSat)*uTodMul+uTodAdd;\n float gl2=clamp(dot(gl_FragColor.rgb,vec3(0.2126,0.7152,0.0722)),0.0,1.0);gl_FragColor.rgb=mix(vec3(gl2),gl_FragColor.rgb,uGrSat);vec3 gc=clamp(gl_FragColor.rgb,0.0,1.0);gl_FragColor.rgb=mix(gc,gc*gc*(3.0-2.0*gc),clamp((uGrC-1.0)*2.5,0.0,1.0));gl_FragColor.rgb+=uGrS*(1.0-gl2)*(1.0-gl2);gl_FragColor.rgb*=mix(vec3(1.0),uGrH,gl2*gl2);\n `)};m.customProgramCacheKey=()=> 'street-matte-v5'")
src=rep(src,"sat:{value:1}};window.TODU=TODU;","sat:{value:1},grC:{value:1},grS:{value:new THREE.Vector3(0,0,0)},grH:{value:new THREE.Vector3(1,1,1)},grSat:{value:1}};window.TODU=TODU;")

# car sits ON the road: physics rest height is road+1.02 but the model bottom was drawn at -0.72 (0.3 m of float)
src=rep(src,"v.position.y=-.72+m.visualHeight/2;const close","v.position.y=-.95+m.visualHeight/2;const close")
src=rep(src,"m.g.localToWorld(new V(x,-.72,z))","m.g.localToWorld(new V(x,-.95,z))")
# segment joints: on the outside of a bend the point projects just past both neighbouring segments (f<0 on one, f>1 on the other) so the lookup missed the road and returned the terrain height (~1 m high); the floor clamp then killed vy and launched the car off downhills. Accept a small overhang and clamp f.
src=rep(src,"f=((x-T.x[i])*dx+(z-T.z[i])*dz)/len2;if(f<0||f>1)continue;","f0=((x-T.x[i])*dx+(z-T.z[i])*dz)/len2;if(f0<-.15||f0>1.15)continue;const f=f0<0?0:f0>1?1:f0;")
# road height: in tight / climbing corners neighbouring segments overlap on the inside; picking the highest one made the car pop upward. Take the segment you are actually over (smallest lateral offset) within the same road level.
src=rep(src,"if(h<=y+1.2&&h>best){best=h;bi=i;bl=lat;}\n }}\n return bi>=0?{h:best,road:1,i:bi,lat:bl}",
 "if(h<=y+1.2){if(h>best)best=h;if(cn<64){cH[cn]=h;cI[cn]=i;cL[cn]=lat;cn++}}\n }}\n if(cn){let ba=1e9;for(let q=0;q<cn;q++)if(cH[q]>best-1.5&&Math.abs(cL[q])<ba){ba=Math.abs(cL[q]);bi=cI[q];bl=cL[q];h2=cH[q]}best=h2}\n return bi>=0?{h:best,road:1,i:bi,lat:bl}")
src=rep(src,"T.surf=(x,z,y)=>{\n const cx=Math.floor(x/CS),cz=Math.floor(z/CS);let best=-1e9,bi=-1,bl=0;","T.surf=(x,z,y)=>{\n const cx=Math.floor(x/CS),cz=Math.floor(z/CS);let best=-1e9,bi=-1,bl=0,cn=0,h2=0;const cH=SF_H,cI=SF_I,cL=SF_L;")
src=rep(src,"function buildWorld(T){","const SF_H=new Float64Array(64),SF_I=new Int32Array(64),SF_L=new Float64Array(64);\nfunction buildWorld(T){")
# terrain: wider adaptive shoulder, search radius +-2 cells, physics+visual share one clamped height function
src=rep(src,"for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=T.grid.get(gk(cx+a,cz+c));if(!l)continue;for(const i of l){const dx=x-T.x[i],dz=z-T.z[i],d2=dx*dx+dz*dz;if(T.gap[i]){if(d2<dg)dg=d2}",
 "for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const l=T.grid.get(gk(cx+a,cz+c));if(!l)continue;for(const i of l){const dx=x-T.x[i],dz=z-T.z[i],d2=dx*dx+dz*dz;if(T.gap[i]){if(d2<dg)dg=d2}")
src=rep(src,"b=lerp(yr,b,sm(hw,hw+d.shoulder,dd))}","b=lerp(yr,b,sm(hw+1.1,hw+1.1+d.shoulder+clamp(Math.abs(yr-b)*1.6,0,30),dd))}")
src=rep(src,"if(dg<1e9)b-=30*(1-sm(5,12,Math.sqrt(dg)));return b};\nT.surf=",
 "if(dg<1e9)b-=30*(1-sm(5,12,Math.sqrt(dg)));return b};\n{const t0=T.terr;T.terr=(x,z)=>{let h=t0(x,z),bd=1e9,by=0;/* real circuits: the ground meets the road edge flush and eases away from it */const cx=Math.floor(x/16),cz=Math.floor(z/16);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const ids=T.grid.get((cx+a)*8192+cz+b);if(!ids)continue;for(const i of ids){const j=(i+1)%T.N,dx=T.x[j]-T.x[i],dz=T.z[j]-T.z[i],fr=((x-T.x[i])*dx+(z-T.z[i])*dz)/(dx*dx+dz*dz),f=clamp(fr,0,1),px=lerp(T.x[i],T.x[j],f),pz=lerp(T.z[i],T.z[j],f),dist=Math.hypot(x-px,z-pz);if((fr<0||fr>1)&&dist<T.hw[i]+2.5)continue;if(dist<T.hw[i]+8){const psi=T.psi[i]+wr(T.psi[j]-T.psi[i])*f,lat=(x-px)*Math.cos(psi)-(z-pz)*Math.sin(psi),y=lerp(T.y[i],T.y[j],f)-lat*lerp(T.bank[i],T.bank[j],f);if(T.d.ra||T.d.imola){if(dist-T.hw[i]<bd){bd=dist-T.hw[i];by=y}}else h=Math.min(h,y-(T.d.gravel?.04:.14)+Math.max(0,dist-T.hw[i]-1.25)*.85)}}}if(bd<1e9){const e=Math.max(0,bd-5)*.85;h=Math.min(Math.max(h,by-.04-e),by-.04+e)}return h}}\nT.surf=")
a=src.index("function terrainBed(T,x,z){");b=src.index("\n",src.index("return h;}",a))
CARVE="function terrainBed(T,x,z){const h0=T.terr(x,z),N=T.N;let bd=1e9,by=0,be=0,lo=1e9;const cx=Math.floor(x/16),cz=Math.floor(z/16);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const ids=T.grid.get((cx+a)*8192+cz+b);if(!ids)continue;for(const i of ids){if(T.gap[i]||T.br[i])continue;const j=(i+1)%N,dx=T.x[j]-T.x[i],dz=T.z[j]-T.z[i],f=clamp(((x-T.x[i])*dx+(z-T.z[i])*dz)/(dx*dx+dz*dz||1),0,1),px=T.x[i]+dx*f,pz=T.z[i]+dz*f,dist=Math.hypot(x-px,z-pz),w=T.hw[i];if(dist>w+8)continue;const lat=clamp((x-px)*Math.cos(T.psi[i])-(z-pz)*Math.sin(T.psi[i]),-w,w),y=T.y[i]+(T.y[j]-T.y[i])*f-lat*T.bank[i];if(dist<bd){bd=dist;by=y;be=dist-w}if(dist<w+6&&y<lo)lo=y}}if(bd>=1e9)return h0;/* Poly GT: the ground meets the road edge flush (7 cm under the asphalt) and eases back to the natural slope over ~6 m, instead of dropping to the lowest road point nearby and leaving the grey deck wall showing. Deep drops (viaducts) keep the old cut. */const tg=by-.07-.32*(1-sm(0,2.5,be));/* the mesh is 4 m triangles: a flush edge let the ground poke through the asphalt between nodes on slopes and bends (grass over the road), so it sits 30 cm lower at the road edge and rises to flush over 4 m */let h;if(h0>by-1.6){const w2=1-sm(1.2,6.5,be);h=lerp(Math.min(h0,tg+Math.max(0,be-1.2)*.8),tg,w2)}else h=Math.min(h0,tg);if(lo<by-2.5)h=Math.min(h,lo-.07);return h}"
src=src[:a]+CARVE+src[b:]
# start line: strip that hugs the road surface
a=src.index("const s0=0,sn=Math.sin(T.psi[s0])");b=src.index("\n",a)
newsl="""const s0=0,sn=Math.sin(T.psi[s0]),sc0=Math.cos(T.psi[s0]);{const pos=[],uv=[],ind=[],Nn=T.N,i0=0,i1=1,ft=[0,.4,.8];for(const f of ft)for(let j=0;j<=16;j++){const l=lerp(-T.hw[0],T.hw[0],j/16),x=lerp(T.x[i0]+Math.cos(T.psi[i0])*l,T.x[i1]+Math.cos(T.psi[i1])*l,f),z=lerp(T.z[i0]-Math.sin(T.psi[i0])*l,T.z[i1]-Math.sin(T.psi[i1])*l,f),y=lerp(T.y[i0]-l*T.bank[i0],T.y[i1]-l*T.bank[i1],f)+.07;pos.push(x,y,z);uv.push(j/16,ft.indexOf(f)/2)}
for(let r=0;r<2;r++)for(let j=0;j<16;j++){const a=r*17+j;ind.push(a,a+17,a+1,a+1,a+17,a+18)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ind);
const sm_=new THREE.MeshBasicMaterial({map:ctex(16,2,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i&1?'#fff':'#111';x.fillRect(i,0,1,1);x.fillStyle=i&1?'#111':'#fff';x.fillRect(i,1,1,1)}}),side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});sc.add(new THREE.Mesh(g,sm_))}"""
src=src[:a]+newsl+src[b:]
# start arch: ground-aware pillars
src=rep(src,"for(const sd of[-1,1])mesh(new THREE.BoxGeometry(.8,8,.8),mat(0xdddddd),sd*(T.hw[0]+1.2),4,0,ar);",
 "for(const sd of[-1,1]){const l=sd*(T.hw[0]+1.2),wx=T.x[0]+Math.cos(T.psi[0])*l,wz=T.z[0]-Math.sin(T.psi[0])*l,gy=Math.min(T.terr(wx,wz),T.y[0]-l*T.bank[0])-T.y[0]-.6,hh=8.4-gy;mesh(new THREE.BoxGeometry(.8,hh,.8),mat(0xdddddd),l,gy+hh/2,0,ar)}")
# gantries
src=rep(src,"for(const sd of [-1,1]){mesh(new THREE.BoxGeometry(.5,8,.6),mat(0x646c6e),sd*(T.hw[k]+2),4,0,g);mesh(new THREE.BoxGeometry(1.6,.35,1.6),mat(0x444a4b),sd*(T.hw[k]+2),.17,0,g)}",
 "for(const sd of [-1,1]){const l=sd*(T.hw[k]+2),wx=T.x[k]+Math.cos(T.psi[k])*l,wz=T.z[k]-Math.sin(T.psi[k])*l,gy=Math.min(T.terr(wx,wz),T.y[k]-l*T.bank[k])-T.y[k]-.5,hh=8.4-gy;mesh(new THREE.BoxGeometry(.5,hh,.6),mat(0x646c6e),l,gy+hh/2,0,g);mesh(new THREE.BoxGeometry(1.6,.7,1.6),mat(0x444a4b),l,gy+.3,0,g)}")
# grandstands: sit on the lowest corner, buried foundation
src=rep(src,"const y=T.terr(x,z),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=T.psi[k];sc.add(g);mesh(new THREE.BoxGeometry(14,7,20),mat(0x6b7271),0,3.5,0,g);",
 "const cp=Math.cos(T.psi[k]),sp_=Math.sin(T.psi[k]),y=Math.min(...[[-7,-10],[7,-10],[-7,10],[7,10],[0,0]].map(o=>T.terr(x+cp*o[0]+sp_*o[1],z-sp_*o[0]+cp*o[1])))-.2,g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=T.psi[k];sc.add(g);mesh(new THREE.BoxGeometry(14,11,20),mat(0x6b7271),0,1.5,0,g);")


# ---- v9c patches: thick barriers, wall extents, OBB car collisions ----
i0=src.index("function wallMesh(T,side,mt){");i1=src.index("function inst(sc,geo,m,list)")
newwall="""function wallMesh(T,side,mt){const N=T.N,pos=[],idx=[],uv=[],TH=.85;mt.side=THREE.DoubleSide;
 for(let i=0;i<=N;i++){const k=i%N,s=Math.sin(T.psi[k]),c=Math.cos(T.psi[k]),l=side*(T.hw[k]+.3),l2=side*(T.hw[k]+.3+TH),y=T.y[k]-l*T.bank[k],y2=T.y[k]-l2*T.bank[k],bot=T.br[k]?1.6:.3,h=T.wh[k],X1=T.x[k]+c*l,Z1=T.z[k]-s*l,X2=T.x[k]+c*l2,Z2=T.z[k]-s*l2,u=i*T.sp/4;
  pos.push(X1,y-bot,Z1,X1,y+h,Z1, X1,y+h,Z1,X2,y2+h,Z2, X2,y2+h,Z2,X2,y2-bot,Z2);uv.push(u,0,u,1, u,.96,u,1, u,1,u,0)}
 for(let i=0;i<N;i++){if(!T.wall[i]||!T.wall[(i+1)%N]||T.gap[i]||T.gap[(i+1)%N])continue;const a=i*6,b=a+6;for(let f=0;f<3;f++){const p=a+f*2,q=b+f*2;idx.push(p,q,p+1,p+1,q,q+1)}}
 /* end caps: close the open cross-section at the start and end of every wall run */
 const capAt=i=>{const a=i*6,b=pos.length/3;for(const o of [0,1,3,5])pos.push(pos[(a+o)*3],pos[(a+o)*3+1],pos[(a+o)*3+2]);uv.push(0,0,0,1,.2,1,.2,0);idx.push(b,b+1,b+2,b,b+2,b+3)};
 for(let i=0;i<N;i++){if(!T.wall[i]||T.gap[i])continue;const pv=(i-1+N)%N,nx=(i+1)%N;if(!T.wall[pv]||T.gap[pv])capAt(i);if(!T.wall[nx]||T.gap[nx])capAt(i)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mt);m.castShadow=true;m.receiveShadow=true;return m}
"""
src=src[:i0]+newwall+src[i1:]
EXT="(1.0*Math.abs(Math.cos(wr(c.yaw-T.psi[sc.i])))+2.0*Math.abs(Math.sin(wr(c.yaw-T.psi[sc.i])))*.62)"
assert src.count("T.hw[sc.i]-.9")==2
src=src.replace("T.hw[sc.i]-.9","(T.hw[sc.i]+.3-"+EXT+")")
j0=src.index("function carCollide(a,b){");j1=src.index("/* ---------------- cameras / layout")
newcc="""function carCollide(a,b){const dx=b.x-a.x,dz=b.z-a.z;if(dx*dx+dz*dz>25||Math.abs(a.y-b.y)>1.6)return;const sa=Math.sin(a.yaw),ca=Math.cos(a.yaw),sb=Math.sin(b.yaw),cb=Math.cos(b.yaw),HX=.95,HZ=2.1;let best=1e9,bx=0,bz=0;
 for(const [nx,nz] of [[ca,-sa],[sa,ca],[cb,-sb],[sb,cb]]){const ra=HX*Math.abs(nx*ca-nz*sa)+HZ*Math.abs(nx*sa+nz*ca),rb=HX*Math.abs(nx*cb-nz*sb)+HZ*Math.abs(nx*sb+nz*cb),pr=dx*nx+dz*nz,ov=ra+rb-Math.abs(pr);if(ov<=0)return;if(ov<best){best=ov;const sg=pr<0?-1:1;bx=nx*sg;bz=nz*sg}}
 const ov=best/2+.01;a.x-=bx*ov;a.z-=bz*ov;b.x+=bx*ov;b.z+=bz*ov;const rv=(b.vx-a.vx)*bx+(b.vz-a.vz)*bz;
 if(rv<0){const j=-rv*.75;a.vx-=bx*j;a.vz-=bz*j;b.vx+=bx*j;b.vz+=bz*j;if(rv<-3){fx((a.x+b.x)/2,a.y+.5,(a.z+b.z)/2,0xffe080,6,5,.3,.15,8);noise(.12,.2,1200);{const k_=Math.min(1,-rv/15);a.shk=Math.max(a.shk||0,k_);b.shk=Math.max(b.shk||0,k_)}}}}
"""
src=src[:j0]+newcc+src[j1:]


# ---- v9e: auto-shift option, reverse tracks ----
src=rep(src,"hillHold:true,cameraDistance:1,","hillHold:true,autoShift:false,handling:'ARCADE',abs:true,tc:true,perfPreset:'ULTRA',dof:true,ao:true,maxDensity:2,shadowRate:1,shadowRes:2048,adaptRes:false,showFps:false,hud1p:'TRIM',cameraDistance:1,")
src=rep(src,"['hillHold','HILL HOLD']","['hillHold','HILL HOLD'],\n  ['autoShift','AUTO SHIFT'],\n  ['handling','HANDLING',['ARCADE','SIM']],\n  ['abs','ABS BRAKES'],\n  ['tc','TRACTION CONTROL'],\n  ['shortcutPenalty','SHORTCUT PENALTY'],\n  ['@tutorial','TUTORIAL','@btn','PLAY']")
src=rep(src,"\n AUDIO:[","\n HUD:[\n  ['hud1p','SINGLE PLAYER HUD',['FULL','TRIM']]],\n PERFORMANCE:[\n  ['perfPreset','PRESET',['MINIMUM','LOW','MEDIUM','HIGH','ULTRA','CUSTOM']],\n  ['maxDensity','MAX PIXEL DENSITY',1,2,.25],\n  ['resolution','RENDER SCALE',.5,1,.05],\n  ['shadows','SHADOWS'],\n  ['dof','DEPTH OF FIELD'],\n  ['ao','AMBIENT OCCLUSION'],\n  ['shadowRate','SHADOW UPDATE EVERY N FRAMES',1,4,1],\n  ['shadowRes','SHADOW QUALITY',[512,1024,1536,2048]],\n  ['effects','PARTICLES',[0,1,2]],\n  ['fogReach','FOG DISTANCE',350,1100,50],\n  ['showFps','SHOW FPS']\n ],\n AUDIO:[")
src=rep(src,"function apply(){\n  rs();","function apply(){\n  if(window.PT8&&PT8.perfPre)PT8.perfPre();\n  rs();")
src=rep(src,"          apply();\n        };\n      }else{","          apply();if(tab==='PERFORMANCE')render();\n        };\n      }else{")
src=rep(src,"          out.textContent=o[key];\n          apply();\n        };","          out.textContent=o[key];\n          apply();\n        };input.onchange=()=>{if(tab==='PERFORMANCE')render()};")
src=rep(src,"if(d.city)for(let i=0;i<N;i++)if(T.y[i]>2.5){T.br[i]=1;T.wall[i]=1}","if(d.city)for(let i=0;i<N;i++)if(T.y[i]>2.5){T.br[i]=1;T.wall[i]=1}\nif(d.rev){const rv=a=>{const b=a.slice();for(let i=0;i<N;i++)a[i]=b[(N-i)%N]};['x','z','y','hw','bank','gap','wall','ice','br','wh'].forEach(k=>rv(T[k]));for(let i=0;i<N;i++){const a=(i+1)%N,b=(i-1+N)%N;T.psi[i]=Math.atan2(T.x[a]-T.x[b],T.z[a]-T.z[b]);T.bank[i]=-T.bank[i]}}")
# ---- v9d: ground-aware barriers/posts/lamps, no gravel attitude snap, P4 keys ----
src=rep(src,"const k=i%N,s=Math.sin(T.psi[k]),c=Math.cos(T.psi[k]),l=side*(T.hw[k]+.3),l2=side*(T.hw[k]+.3+TH),y=T.y[k]-l*T.bank[k],y2=T.y[k]-l2*T.bank[k],bot=T.br[k]?1.6:.3,h=T.wh[k],X1=T.x[k]+c*l,Z1=T.z[k]-s*l,X2=T.x[k]+c*l2,Z2=T.z[k]-s*l2,u=i*T.sp/4;\n  pos.push(X1,y-bot,Z1,X1,y+h,Z1, X1,y+h,Z1,X2,y2+h,Z2, X2,y2+h,Z2,X2,y2-bot,Z2);",
 "const k=i%N,s=Math.sin(T.psi[k]),c=Math.cos(T.psi[k]),l=side*(T.hw[k]+.3),l2=side*(T.hw[k]+.3+TH),y=T.y[k]-l*T.bank[k],y2=T.y[k]-l2*T.bank[k],bot=T.br[k]?1.6:.3,h=T.wh[k],X1=T.x[k]+c*l,Z1=T.z[k]-s*l,X2=T.x[k]+c*l2,Z2=T.z[k]-s*l2,u=i*T.sp/4,g1=T.br[k]?y-bot:Math.min(y-bot,T.terr(X1,Z1)-.45),g2=T.br[k]?y2-bot:Math.min(y2-bot,T.terr(X2,Z2)-.45);\n  pos.push(X1,g1,Z1,X1,y+h,Z1, X1,y+h,Z1,X2,y2+h,Z2, X2,y2+h,Z2,X2,g2,Z2);")
src=rep(src,"z=T.z[i]-Math.sin(T.psi[i])*l,y=T.y[i]-l*T.bank[i];posts.push(","z=T.z[i]-Math.sin(T.psi[i])*l,y=T.br[i]?T.y[i]-l*T.bank[i]:Math.min(T.y[i]-l*T.bank[i],T.terr(x,z)+.05);posts.push(")
src=rep(src,"const over=close.road&&c.y-close.h<1.65;","const over=!T.d.gravel&&close.road&&c.y-close.h<1.65;")
src=rep(src,"br=down.has(k.d)?1:0,st=(down.has(k.l)?1:0)-(down.has(k.r)?1:0),hb=down.has(k.h)?1:0;","br=down.has(k.d)?1:0,st=(down.has(k.l)?1:0)-(down.has(k.r)?1:0),hb=(!(window.PT8&&PT8.noHb&&PT8.noHb())&&down.has(k.h))?1:0;")
src=rep(src,"if(g.buttons[2]&&g.buttons[2].pressed)hb=1}}catch(e){}","if(g.buttons[2]&&g.buttons[2].pressed&&!(window.PT8&&PT8.noHb&&PT8.noHb()))hb=1}}catch(e){}")
src=rep(src,"const dmp=Math.exp(-1.3*dt);","const dmp=Math.exp(-3.4*dt);")
src=rep(src,"hillHold:true,autoShift:false,","hillHold:true,autoShift:false,shortcutPenalty:true,p2numpad:false,")
src=rep(src,"['autoShift','AUTO SHIFT']","['autoShift','AUTO SHIFT'],\n  ['p2numpad','PLAYER 2 NUMPAD KEYS']")
src=rep(src,"  if(window.PT8&&PT8.perfPre)PT8.perfPre();\n","  if(window.PT8&&PT8.perfPre)PT8.perfPre();\n  if(window.PT8&&PT8.syncP2)PT8.syncP2();\n")
src=rep(src,"c.farT=near?0:c.farT+dt;","c.farT=(near||(window.PT8&&PT8.nearBarn&&PT8.nearBarn(c)))?0:c.farT+dt;")
src=rep(src,"{u:'KeyI',d:'KeyK',l:'KeyJ',r:'KeyL',h:'KeyU'}","{u:'KeyI',d:'KeyK',l:'KeyJ',r:'KeyL',h:'KeyM'}")
src=rep(src,"{u:'Numpad8',d:'Numpad5',l:'Numpad4',r:'Numpad6',h:'Numpad0'}","{u:'KeyT',d:'KeyG',l:'KeyF',r:'KeyH',h:'KeyB'}")

# cleanup: the grey grandstand blocks go; the box skyscrapers on Midnight Overpass are replaced by pack buildings (city.js)
src=rep(src,"if(d.id===0||d.id===3){for(let k=90;k<T.N;k+=180){","if(false){for(let k=90;k<T.N;k+=180){")
src=rep(src,"for(let j=0;j<32;j++){const a=j/32*PI*2,h=70+r()*140","for(let j=0;j<(d.id===3?0:32);j++){const a=j/32*PI*2,h=70+r()*140")
src=rep(src,"for(let g=0;g<3;g++){const bl=place(70,24,","for(let g=0;g<0;g++){const bl=place(70,24,")

# a few models ship one malformed wheel (scrambled/stretched); when an axle's two wheels disagree in width after squaring up, the odd one becomes a mirror of its partner
src=rep(src,"      front:k<2,angle:0\n    };\n  });","""      front:k<2,angle:0
    };
  });
  {const wid=w=>{let a=1e9,b=-1e9;w.spin.children.forEach(m=>{const p=m.geometry.attributes.position;for(let n=0;n<p.count;n++){a=Math.min(a,p.getX(n));b=Math.max(b,p.getX(n))}});return b-a};
   const mir=g=>{const o=new THREE.BufferGeometry();for(const nm in g.attributes){const a=g.attributes[nm],v=Float32Array.from(a.array),is=a.itemSize;for(let n=0;n+2<a.count;n+=3)for(let j=0;j<is;j++){const t=v[(n+1)*is+j];v[(n+1)*is+j]=v[(n+2)*is+j];v[(n+2)*is+j]=t}if(nm==='position'||nm==='normal')for(let n=0;n<a.count;n++)v[n*is]*=-1;o.setAttribute(nm,new THREE.BufferAttribute(v,is))}return o};
   for(const[a,b2]of[[0,1],[2,3]]){const A=car.ptWheels[a],B=car.ptWheels[b2],wa=wid(A),wb=wid(B),bad=wa>wb*1.25?A:wb>wa*1.25?B:null;if(!bad)continue;const good=bad===A?B:A;
     bad.spin.children.slice().forEach(m=>{bad.spin.remove(m)});good.spin.children.forEach(m=>{bad.spin.add(new THREE.Mesh(mir(m.geometry),m.material))});bad.pivot.position.set(-good.pivot.position.x,good.pivot.position.y,good.pivot.position.z);bad.radius=good.radius}}""")

# squaring up wheels: models that bake toe/camber into the wheel meshes get their ring plane re-aligned to the axle; a scrambled wheel becomes a mirror of its partner
src=rep(src,"      front:k<2,angle:0\n    };\n  });","""      front:k<2,angle:0
    };
  });
  {const gs=w=>w.spin.children.map(m=>m.geometry),
   pts=w=>{const o=[];for(const g of gs(w)){const p=g.attributes.position;for(let n=0;n<p.count;n++)o.push([p.getX(n),p.getY(n),p.getZ(n)])}return o},
   wid=w=>{let a=1e9,b=-1e9;for(const q of pts(w)){a=Math.min(a,q[0]);b=Math.max(b,q[0])}return b-a},
   ringN=w=>{const P=pts(w),bn=new Array(36).fill(0);for(const q of P){const k=Math.min(35,Math.floor((Math.atan2(q[2],q[1])+Math.PI)/(Math.PI*2)*36));bn[k]=Math.max(bn[k],Math.hypot(q[1],q[2]))}
     const sb=bn.filter(v=>v>.05).sort((u,v)=>u-v),rm=sb.length?sb[sb.length>>1]:0,ring=P.filter(q=>{const r=Math.hypot(q[1],q[2]);return r>rm*.88&&r<rm*1.15});if(ring.length<12)return null;
     const c=[0,0,0];ring.forEach(q=>{c[0]+=q[0];c[1]+=q[1];c[2]+=q[2]});for(let i=0;i<3;i++)c[i]/=ring.length;const C=[[0,0,0],[0,0,0],[0,0,0]];ring.forEach(q=>{const d=[q[0]-c[0],q[1]-c[1],q[2]-c[2]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i][j]+=d[i]*d[j]});
     const tr=C[0][0]+C[1][1]+C[2][2];let n=[1,.01,.01];for(let k=0;k<60;k++){const m=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)m[i]+=((i===j?tr:0)-C[i][j])*n[j];const l=Math.hypot(m[0],m[1],m[2])||1;n=[m[0]/l,m[1]/l,m[2]/l]}
     if(n[0]<0)n=[-n[0],-n[1],-n[2]];return{n,c}},
   mir=g=>{const o=new THREE.BufferGeometry();for(const nm in g.attributes){const a=g.attributes[nm],v=Float32Array.from(a.array),is=a.itemSize;for(let n=0;n+2<a.count;n+=3)for(let j=0;j<is;j++){const t=v[(n+1)*is+j];v[(n+1)*is+j]=v[(n+2)*is+j];v[(n+2)*is+j]=t}if(nm==='position'||nm==='normal')for(let n=0;n<a.count;n++)v[n*is]*=-1;o.setAttribute(nm,new THREE.BufferAttribute(v,is))}return o};
   const tilt=w=>{const P=pts(w);let rm=0;P.forEach(q=>rm=Math.max(rm,Math.hypot(q[1],q[2])));const ring=P.filter(q=>Math.hypot(q[1],q[2])>rm*.9);if(ring.length<8)return 99;
     const c=[0,0,0];ring.forEach(q=>{c[0]+=q[0];c[1]+=q[1];c[2]+=q[2]});for(let i=0;i<3;i++)c[i]/=ring.length;const C=[[0,0,0],[0,0,0],[0,0,0]];ring.forEach(q=>{const d=[q[0]-c[0],q[1]-c[1],q[2]-c[2]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i][j]+=d[i]*d[j]});
     const tr=C[0][0]+C[1][1]+C[2][2];let n=[1,.01,.01];for(let k=0;k<60;k++){const m=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)m[i]+=((i===j?tr:0)-C[i][j])*n[j];const l=Math.hypot(m[0],m[1],m[2])||1;n=[m[0]/l,m[1]/l,m[2]/l]}
     const wv=(()=>{let a=1e9,b=-1e9;P.forEach(q=>{a=Math.min(a,q[0]);b=Math.max(b,q[0])});return b-a})();return Math.max(Math.acos(Math.min(1,Math.abs(n[0])))*57.3,wv>.36?30:0)};
   const T_=car.ptWheels.map(tilt);
   car.ptWheels.forEach((w,k)=>{if(T_[k]<6)return;let best=-1;car.ptWheels.forEach((o,j)=>{if(j!==k&&T_[j]<3&&(best<0||((j&1)===(k&1)&&(best&1)!==(k&1))))best=j});if(best<0)return;
     const g=car.ptWheels[best],same=(best&1)===(k&1),sc=w.radius/g.radius;w.spin.children.slice().forEach(m=>w.spin.remove(m));
     g.spin.children.forEach(m=>{let ng=same?m.geometry.clone():mir(m.geometry);ng.scale(1,sc,sc);w.spin.add(new THREE.Mesh(ng,m.material))});w.pivot.position.x=(same?1:-1)*0+w.pivot.position.x})}""")

# squaring up wheels: models that bake toe/camber into the wheel meshes get their ring plane re-aligned to the axle; a scrambled wheel becomes a mirror of its partner
src=rep(src,"      front:k<2,angle:0\n    };\n  });","""      front:k<2,angle:0
    };
  });
  {const gs=w=>w.spin.children.map(m=>m.geometry),
   pts=w=>{const o=[];for(const g of gs(w)){const p=g.attributes.position;for(let n=0;n<p.count;n++)o.push([p.getX(n),p.getY(n),p.getZ(n)])}return o},
   wid=w=>{let a=1e9,b=-1e9;for(const q of pts(w)){a=Math.min(a,q[0]);b=Math.max(b,q[0])}return b-a},
   ringN=w=>{const P=pts(w),bn=new Array(36).fill(0);for(const q of P){const k=Math.min(35,Math.floor((Math.atan2(q[2],q[1])+Math.PI)/(Math.PI*2)*36));bn[k]=Math.max(bn[k],Math.hypot(q[1],q[2]))}
     const sb=bn.filter(v=>v>.05).sort((u,v)=>u-v),rm=sb.length?sb[sb.length>>1]:0,ring=P.filter(q=>{const r=Math.hypot(q[1],q[2]);return r>rm*.88&&r<rm*1.15});if(ring.length<12)return null;
     const c=[0,0,0];ring.forEach(q=>{c[0]+=q[0];c[1]+=q[1];c[2]+=q[2]});for(let i=0;i<3;i++)c[i]/=ring.length;const C=[[0,0,0],[0,0,0],[0,0,0]];ring.forEach(q=>{const d=[q[0]-c[0],q[1]-c[1],q[2]-c[2]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i][j]+=d[i]*d[j]});
     const tr=C[0][0]+C[1][1]+C[2][2];let n=[1,.01,.01];for(let k=0;k<60;k++){const m=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)m[i]+=((i===j?tr:0)-C[i][j])*n[j];const l=Math.hypot(m[0],m[1],m[2])||1;n=[m[0]/l,m[1]/l,m[2]/l]}
     if(n[0]<0)n=[-n[0],-n[1],-n[2]];return{n,c}},
   mir=g=>{const o=new THREE.BufferGeometry();for(const nm in g.attributes){const a=g.attributes[nm],v=Float32Array.from(a.array),is=a.itemSize;for(let n=0;n+2<a.count;n+=3)for(let j=0;j<is;j++){const t=v[(n+1)*is+j];v[(n+1)*is+j]=v[(n+2)*is+j];v[(n+2)*is+j]=t}if(nm==='position'||nm==='normal')for(let n=0;n<a.count;n++)v[n*is]*=-1;o.setAttribute(nm,new THREE.BufferAttribute(v,is))}return o};
   for(const w of car.ptWheels)for(let it=0;it<5;it++){const r=ringN(w);if(!r)break;const ang=Math.acos(Math.min(1,r.n[0]));if(ang<(it?.02:.14)||ang>.75)break;
     const M=new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(r.n[0],r.n[1],r.n[2]),new THREE.Vector3(1,0,0)));
     for(const g of gs(w)){g.translate(-r.c[0],-r.c[1],-r.c[2]);g.applyMatrix4(M);g.translate(r.c[0],r.c[1],r.c[2])}}
   for(const[a,b2]of[[0,1],[2,3]]){const A=car.ptWheels[a],B=car.ptWheels[b2],wa=wid(A),wb=wid(B),bad=wa>wb*1.25?A:wb>wa*1.25?B:null;if(!bad)continue;const good=bad===A?B:A;
     bad.spin.children.slice().forEach(m=>bad.spin.remove(m));good.spin.children.forEach(m=>bad.spin.add(new THREE.Mesh(mir(m.geometry),m.material)));bad.pivot.position.set(-good.pivot.position.x,good.pivot.position.y,good.pivot.position.z);bad.radius=good.radius}}""")
src=rep(src,"let bi=c.idx,bd=1e9;for(let k=-6;k<=30;k++){","let bi=c.idx,bd=1e9;for(let k=T.free?1:-6;k<=(T.free?0:30);k++){")
src=rep(src,"c.wrong=hd<-3&&live?c.wrong+dt:0;","c.wrong=!T.free&&hd<-3&&live?c.wrong+dt:0;")
src=rep(src,"if(live&&(c.y<T.y[c.idx]-12||Math.abs(c.roll)>.68","if(live&&((!T.free&&c.y<T.y[c.idx]-12)||Math.abs(c.roll)>.68")
src=rep(src," if(!live)return;\n const sf=T.surf(c.x,c.z,c.y);"," if(!live||T.free)return;\n const sf=T.surf(c.x,c.z,c.y);")
parts=[open(f'{SRC}/layers/{n}.js').read() for n in ['core','frmodels','frdress','frtown','frisland','frisdress','frworld','frwater','freeroam','cars10','audio','modes','tracks','hpack','tracks2','extra','race2','elim','tod','bridge','props','bld','stages','trees_q','propkit','scenery','ra_data','tracks3','imola_data','tracks4','ring_data','ring_forest','tracks5','tracks6','trackfix','cartoon','logos','weather','ambience','menuaudio','tutorial','updatelog','hud2','shade','ui','promo','menuscn','garages','cinema','menusets','rally','trackmode','realspeed','barn','animals','franimals','frlife','frrock','clean','solid','damage','grip','airline','ride','snap','perf','econ','realstats','frhud','title','brandbg','uifx','fade','arcade','drivelab','bkworld','bkpeople','bikes','career','menufx','lightfx','mood','post','sim','sky','rallymaps','rallyui','skyx','tunnelfix','propsolid','mapfix','prep','engwk','rallyprops','snowfx','distbar','finale','camsys','ra','gtlook','looknorm','gtmap','gthud','pit','ps3','ui3','menuedit']  if os.path.exists(f'{SRC}/layers/{n}.js')]
# track files (bought cartoon models of Imola / Road Atlanta, made by tools/cartoon_track, kept out of the public repo in project files).
# PACKS=1 builds them in (Artifact, full build); otherwise players load them with "+ Add track file" so the lite file stays small.
# DRIVE=1: the Drive Lab test build (src/layers/drivelab.js): lite assets plus only the packs named in DRIVE_TRACKS (default the Nurburgring)
DRIVE=os.environ.get('DRIVE');DRV_T=(os.environ.get('DRIVE_TRACKS') or 'nurburgring').split(',')
# TRACKS=a,b (test builds): only these circuit packs
if os.environ.get('TRACKS'):DRV_T=os.environ['TRACKS'].split(',')
if os.environ.get('PACKS') or DRIVE or os.environ.get('TRACKS'):
  import glob,gzip
  k=[i for i,p in enumerate(parts) if p.startswith('/* ===== Poly GT layer: cartoon')][0]
  for f in sorted(glob.glob('/mnt/project-files/poly-gt/tracks/*.ptrack')):
    if (DRIVE or os.environ.get('TRACKS')) and os.path.basename(f)[:-7] not in DRV_T:continue
    parts.insert(k,'window.PT8_PACKS=window.PT8_PACKS||[];PT8_PACKS.push('+gzip.decompress(open(f,'rb').read()).decode()+');\n')
    print('built in',os.path.basename(f))
# rally stage files (the bought Cartoon Rally Track maps, tools/cartoon_track/stage.py): PACKS or RALLY=1 builds; kept out of the public repo
if os.environ.get('PACKS') or os.environ.get('RALLY'):
  import glob as _g2,gzip as _gz2
  _k=[i for i,p in enumerate(parts) if p.startswith('/* ===== Poly GT layer: cartoon')][0]
  for _f in sorted(_g2.glob('/mnt/project-files/poly-gt/tracks/rally/*.ptrack')):
    parts.insert(_k,'window.PT8_PACKS=window.PT8_PACKS||[];PT8_PACKS.push('+_gz2.decompress(open(_f,'rb').read()).decode()+');\n')
    print('built in rally',os.path.basename(_f))
css=open(f'{SRC}/style.css').read()
# one typeface everywhere: Inter (SIL OFL, assets/Inter-OFL.txt) built in, so every mode and every computer draws the same letters (the
# stack used to fall back to whatever the machine had, and some screens named their own fonts)
import base64 as _b64
_bc=''.join('@font-face{font-family:"PT Cond";src:url(data:font/woff2;base64,'+_b64.b64encode(open(W+'/assets/bc-'+w+'.woff2','rb').read()).decode()+') format("woff2");font-weight:'+w.split('-')[0]+';font-style:'+w.split('-')[1]+';font-display:block}\n' for w in ['500-normal','600-italic','700-italic','800-italic','900-italic'])
css=_bc+'@font-face{font-family:"PT Inter";src:url(data:font/woff2;base64,'+_b64.b64encode(open(W+'/assets/inter-latin-wght.woff2','rb').read()).decode()+') format("woff2");font-weight:100 900;font-style:normal;font-display:block}\n'+css+'\n:root{--cd:"PT Cond","Arial Narrow",sans-serif;--gt:"PT Inter","Inter","Segoe UI","Helvetica Neue",Arial,sans-serif!important;--mn:var(--gt)!important;--hd:var(--gt)!important}\n*:not(svg):not(svg *){font-family:var(--gt)!important}\n'
import base64
b64=lambda f:base64.b64encode(open(W+'/assets/'+f,'rb').read()).decode()
ANIM='<script>const ANIM_B64="'+b64('animals.bin')+'",ANIM_META='+open(W+'/assets/animals.json').read()+';</script>'
BLD='<script>const BLD_B64="'+b64('bld.bin')+'",BLD_META='+open(W+'/assets/bld.json').read()+';</script>'
FRM='<script>const FRM_B64="'+b64('frm.bin')+'",FRM_META='+open(W+'/assets/frm.json').read()+';</script>'
# island kit: the CC0 buildings and trees re-coloured to the Mediterranean palette (tools/models/restyle.py)
FRI='<script>const FRI_B64="'+b64('fri.bin')+'",FRI_META='+open(W+'/assets/fri.json').read()+';</script>'
# supplied packs (Italian city scene, rocks, road-works props) converted by tools/models/convert.py, kept in project files: PACKS builds only
FRP=''
if (os.environ.get('PACKS') or os.environ.get('FRP')) and os.path.exists('/mnt/project-files/poly-gt/packs/island.bin'):
  FRP='<script>const FRP_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/island.bin','rb').read()).decode()+'",FRP_META='+open('/mnt/project-files/poly-gt/packs/island.json').read()+';</script>'
# Rockport free-roam map (made by the scratchpad tools from the 13 Rockport GLB parts, kept in project files, never in the public repo):
# replaces the island in free roam when built in (PACKS, FRP or FRR builds)
FRR=''
if (os.environ.get('PACKS') or os.environ.get('FRP') or os.environ.get('FRR')) and os.path.exists('/mnt/project-files/poly-gt/packs/rockport.frr'):
  FRR='<script>const FRR_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/rockport.frr','rb').read()).decode()+'";</script>'
# Hakan's garage interior model (project files only, never in the repo): the free-roam home garage studio
if FRR and os.path.exists('/mnt/project-files/poly-gt/packs/edge_garage.glb'):
  FRR+='<script>const GARAGE_GLB_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/edge_garage.glb','rb').read()).decode()+'";</script>'
#FAC='<script>const FAC_B64="'+b64('factory.bin')+'",FACS_B64="'+b64('factory_shell.glb.gz')+'";</script>'
import glob as _g,gzip as _gz,re as _re,json as _js
_rev={}
for _f in sorted(_g.glob('/mnt/project-files/poly-gt/tracks/*.ptrack')):
  with _gz.open(_f,'rt') as _h:_hd=_h.read(400)
  _m=_re.search(r'"rev":\s*(\d+)',_hd);_r=_re.search(r'"replaces":\s*"(\w+)"',_hd)
  if _m and _r:_rev[_r.group(1)]=int(_m.group(1))
# UI sound effects Hakan supplied (kept in project files, not in the public repo): built into PACKS builds only
UIFX=''
if os.environ.get('PACKS'):
  _u={k:'/mnt/project-files/poly-gt/uifx/UIFX%d.wav'%n for k,n in (('select',2),('click',3),('whoosh',4),('back',5),('move',6),('start',7))}
  if all(os.path.exists(f) for f in _u.values()):UIFX='<script>window.UIFX_B64='+_js.dumps({k:base64.b64encode(open(f,'rb').read()).decode() for k,f in _u.items()})+';</script>'
PREV='<script>window.PT8_PACKREV='+_js.dumps(_rev)+';</script>'
_bb=['"'+b64('brandbg/b%d.jpg'%i)+'"' for i in range(6)];_bn=['']*6
# bike pack for Highway Cut-Up (Motorbikes Pack, bought: tools/bikes/convert.py writes it to project files, never to the repo): PACKS or BIKES=1 builds
BIKES=''
if (os.environ.get('PACKS') or os.environ.get('BIKES')) and os.path.exists('/mnt/project-files/poly-gt/packs/bikes.pack'):
  BIKES='<script>window.BIKES_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/bikes.pack','rb').read()).decode()+'";</script>';print('built in bikes.pack')
# Summer People (Studio Ochi, supplied by Hakan: never commit it): the riders. tools/people/embed.py packs the textures into the GLB
# pictures of the career's garages for the garage shop (screenshots of garages.js, tools in HANDOFF)
BIKES+='<script>window.GRG_PIC={'+','.join('"'+k+'":"data:image/jpeg;base64,'+base64.b64encode(open(W+'/assets/garages/'+k+'.jpg','rb').read()).decode()+'"' for k in ['shop','dock','sky'])+'};</script>'
if (os.environ.get('PACKS') or os.environ.get('BIKES')) and os.path.exists('/mnt/project-files/poly-gt/packs/people.glb'):
  BIKES+='<script>window.PEOPLE_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/people.glb','rb').read()).decode()+'";</script>';print('built in people.glb')
# Career garage (career.js): Hakan's garage interior and the Studio Ochi Business / Construction People packs (all supplied by Hakan, project files only, never in the repo).
# Built in with the bikes/people (lite) or PACKS; the garage is skipped here when the Rockport build already carries it
if os.environ.get('PACKS') or os.environ.get('BIKES'):
  if os.path.exists('/mnt/project-files/poly-gt/packs/career_cast.bin'):  # Nina and Vince out of Hakan's posed people pack, given bones by tools/career/cast.py
    BIKES+='<script>window.CAST_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/career_cast.bin','rb').read()).decode()+'";</script>';print('built in career_cast.bin')
  if os.path.exists('/mnt/project-files/poly-gt/packs/props_lp.bin'):  # Hakan's phone.glb + laptop.glb, baked by tools/garage/props.py (career props)
    BIKES+='<script>window.GPROP_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/props_lp.bin','rb').read()).decode()+'";</script>';print('built in props_lp.bin')
# pit crew (Low Poly Airport Ground Crew, Studio Ochi, supplied by Hakan: project files only, outfits toned down): pit.js. PACKS or CREW=1 builds
if os.path.exists('/mnt/project-files/poly-gt/packs/menupeople.bin'):  # Hakan's posed people pack, baked by tools/menu/people.py (main menu sets)
  BIKES+='<script>window.MPPL_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/menupeople.bin','rb').read()).decode()+'";</script>';print('built in menupeople.bin')
if os.path.exists('/mnt/project-files/poly-gt/packs/menuparts.bin'):  # single parts of Hakan's asset pack (tools/menu/parts.py) and the scenes laid out with them (tools/menu/scenes.py)
  BIKES+='<script>window.MPRT_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/menuparts.bin','rb').read()).decode()+'";window.MENU_SCENES='+open(W+'/assets/menu_scenes.json').read()+';</script>';print('built in menuparts.bin')
if (os.environ.get('PACKS') or os.environ.get('CREW') or os.environ.get('LITE')) and os.path.exists('/mnt/project-files/poly-gt/packs/crew.glb'):
  BIKES+='<script>window.CREW_B64="'+base64.b64encode(open('/mnt/project-files/poly-gt/packs/crew.glb','rb').read()).decode()+'";</script>';print('built in crew.glb')
# pit lane props (tyres, tool pack, tool shelf, traffic cones and barricades, supplied by Hakan: project files only; slimmed to base colour maps, tools/slim.py): pit.js
if (os.environ.get('PACKS') or os.environ.get('CREW') or os.environ.get('LITE')) and os.path.exists('/mnt/project-files/poly-gt/packs/pit-props/traffic.glb'):
  import json as _j
  BIKES+='<script>window.PITPROPS_B64='+_j.dumps({k:base64.b64encode(open('/mnt/project-files/poly-gt/packs/pit-props/'+k+'.glb','rb').read()).decode() for k in('tire','tool','shelf','traffic')})+';</script>';print('built in pit props')
# action stills on the bought model tracks (kept in project files, not in the public repo): PACKS builds only
if os.environ.get('PACKS'):
  import glob as _gb
  _bf=sorted(_gb.glob('/mnt/project-files/poly-gt/brandbg/*.jpg'))
  _bb+=['"'+base64.b64encode(open(f,'rb').read()).decode()+'"' for f in _bf];_bn+=[os.path.basename(f)[:-4] for f in _bf]
BBG='<script>const BBG_B64=['+','.join(_bb)+'];window.BBG_NAMES='+_js.dumps(_bn)+';</script>'
HPACK='<script>const HPACK_B64="'+b64('harbor_pack.glb.gz')+'";</script>'
PHOTO='<script>const PHOTO_B64={'+','.join('%s:"%s"'%(n,b64('photo/%s.glb.gz'%n)) for n in ('room','ps1','city'))+'};</script>'
MUS=''.join('<script type="text/plain" id="mus_%s">%s</script>'%(k,base64.b64encode(open(W+('/assets/music_lite/' if (os.environ.get('LITE') or DRIVE) and f!='gt_countdown' else '/assets/music/')+f+'.mp3','rb').read()).decode()) for k,f in ([('baby','baby_so_free'),('glass','glasstress'),('nocomm','no_comm'),('cd','gt_countdown')] if (os.environ.get('LITE') or DRIVE) else [('baby','baby_so_free'),('supreme','supreme_moment'),('space','space'),('glass','glasstress'),('body','body_and_mind'),('nocomm','no_comm'),('cd','gt_countdown'),('lizzie','lizzie')]))
# the songs Hakan added later (kept in project files, not in the public repo): full builds only
if os.environ.get('PACKS'):
  for _k,_f in (('cafe','cafe_de_flore'),('adore','adore'),('girl','all_about_the_girl'),('vision','vision'),('fruit','forbidden_fruit'),('hippos','sixtyfour_hippos')):
    _p='/mnt/project-files/poly-gt/music/'+_f+'.mp3'
    if os.path.exists(_p):MUS+='<script type="text/plain" id="mus_%s">%s</script>'%(_k,base64.b64encode(open(_p,'rb').read()).decode())
CARS10='<script>const CAR10_BIN_B64="'+b64('cars_v10.bin.gz')+'",CAR10_TEX_B64="'+b64('cars_v10_tex.png')+'",CAR10_META='+open(W+'/assets/cars_v10.json').read()+';</script>'
src=rep(src,"bins[k].tire=true;","bins[k].tire=true;(bins[k].tp||(bins[k].tp=[])).push(part);")
src=rep(src,"    for(const [g,m] of b.parts){\n      g.translate(-center.x,-center.y,-center.z);\n      spin.add(new THREE.Mesh(g,m));\n    }","""    for(const [g] of b.parts)g.translate(-center.x,-center.y,-center.z);
    if(b.tp)for(let it=0;it<4;it++){
      const minor=(ia,ib)=>{let sa=0,sb=0,sc=0,mx=0,mu=0,N=0;for(const [t] of b.parts){const p=t.attributes.position;for(let n=0;n<p.count;n++){const u=ia?p.getZ(n):p.getY(n),x=p.getX(n);sa+=x*x;sb+=u*u;sc+=x*u;mx+=x;mu+=u;N++}}mx/=N;mu/=N;sa-=N*mx*mx;sb-=N*mu*mu;sc-=N*mx*mu;
        const ay=.5*Math.atan2(2*sc,sa-sb)+Math.PI/2;return ((ay+Math.PI/2)%Math.PI+Math.PI)%Math.PI-Math.PI/2};
      const yw=minor(1),tl=minor(0);
      if(Math.abs(yw)<.7)for(const [g] of b.parts){g.rotateY(yw)}
      if(Math.abs(tl)<.7)for(const [g] of b.parts){g.rotateZ(-tl)}}
    let fx=0,fy=0,fz=0;
    if(b.tp){let a=0,bb=0,c=0,d=0,e=0,g1=0,h=0,sz=0,N=0,x0=1e9,x1=-1e9;for(const t of b.tp){const p=t.attributes.position;for(let n=0;n<p.count;n++){const y=p.getY(n),z=p.getZ(n),r=y*y+z*z;a+=y*y;bb+=y*z;c+=y;d+=z*z;e+=z;g1+=y*r;h+=z*r;sz+=r;N++;x0=Math.min(x0,p.getX(n));x1=Math.max(x1,p.getX(n))}}
      const M=[[2*a,2*bb,c],[2*bb,2*d,e],[2*c,2*e,N]],R=[g1,h,sz],det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),D=det(M);
      if(N>12&&Math.abs(D)>1e-12){const col=j=>M.map((r,i)=>r.map((v,k)=>k===j?R[i]:v));const ty=det(col(0))/D,tz=det(col(1))/D;if(Math.abs(ty)<size.y*.3&&Math.abs(tz)<size.y*.3){fy=ty;fz=tz}}
      fx=(x0+x1)/2}
    pivot.position.x+=fx;pivot.position.y+=fy;pivot.position.z+=fz;
    for(const [g,m] of b.parts){g.translate(-fx,-fy,-fz);spin.add(new THREE.Mesh(g,m))}""")
src=rep(src,"w.angle=(w.angle+speed/w.radius*dt)%(PI*2);\n    w.spin.rotation.x=w.angle;\n    w.pivot.rotation.y=w.front?steer*.35:0;","{const stp=speed/w.radius*dt;w.angle=(w.angle+Math.max(-.5,Math.min(.5,stp)))%(PI*2)}\n    w.spin.rotation.x=w.angle;\n    {const tg=w.front?steer*.35:0;w.sa=Math.abs(tg-(w.sa||0))<.012?tg:(w.sa||0)+(tg-(w.sa||0))*.7;w.pivot.rotation.y=w.sa}")
src=rep(src,"function loadEmbeddedCarPack(){\n try{","function loadEmbeddedCarPack(){return;\n try{")
src=rep(src,"scale=4.5/Math.max(size.x,size.z,.001)","scale=(source.userData.gl||4.5)/Math.max(size.x,size.z,.001)")
src=re.sub(r'<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"[^>]*></script>','',src)
src=src.replace("const compile = s => eval('('+s+')');","const compile = s => eval('('+s+')');window.PTO=o;",1)
VERSION=open(W+'/VERSION').read().strip()
# the loading screen is the title screen: photoshoot stills panning and crossfading behind the POLY GT logo, with a progress bar in the
# menus' style. The stills are inlined right after it so they show while the rest of the file is still arriving. When loading is done the
# bar gives way to the title's PRESS ANY BUTTON on the same screen (title.js lays its prompt over this backdrop instead of its own).
_FN='"Inter","SF Pro Display","Segoe UI","Helvetica Neue",Arial,"Liberation Sans",sans-serif'
BOOT_CSS=('<style id="ptBootCss">html,body{background:#000!important}body>*:not(#ptBoot):not(#ptWarn){visibility:hidden!important}#ptBoot{z-index:2147483647}</style>'
 '<style id="ptBootSt">#ptBoot{position:fixed;inset:0;z-index:99989;background:#000;overflow:hidden;visibility:visible!important;transition:opacity 1s ease;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f3f5f4;font-family:'+_FN+';pointer-events:none}'
 '#ptBoot .bs{position:absolute;inset:0;overflow:hidden}#ptBoot .bs div{position:absolute;inset:-1%;background-size:cover;background-position:center;opacity:0;transition:opacity 1.6s ease;will-change:transform,opacity;animation:ptbk 8s linear forwards}#ptBoot .bs div.on{opacity:1}'
 '#ptBoot .bv{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,.3) 0%,rgba(0,0,0,.55) 55%,rgba(0,0,0,.9) 100%),linear-gradient(0deg,rgba(0,0,0,.6),transparent 35%,transparent 70%,rgba(0,0,0,.4))}'
 '#ptBoot .gt,#ptBoot .gb{position:absolute;left:0;right:0;display:flex;align-items:center;padding:0 28px;background:linear-gradient(180deg,#3a3e44 0%,#24272c 48%,#17191c 52%,#1e2125 100%);color:#fff;animation:ptbIn .8s ease both}'
 '#ptBoot .gt{top:0;height:66px;justify-content:space-between;box-shadow:inset 0 1px 0 #ffffff30,inset 0 -1px 0 #000,0 4px 16px #0009}#ptBoot .gb{bottom:0;height:120px;box-shadow:inset 0 1px 0 #ffffff30,0 -4px 16px #0009}'
 '#ptBoot .gt b{font:italic 700 20px '+_FN+'}#ptBoot .gt b i{font-weight:300;color:#9aa3ab}#ptBoot .gt span{font:500 10px '+_FN+';letter-spacing:.22em;color:#9aa3ab}'
 '#ptBoot .lg{position:relative;font:italic 700 min(12vw,150px)/.86 '+_FN+';letter-spacing:.02em;text-align:center;padding:0 .16em 0 .06em;background:linear-gradient(100deg,#fff 0%,#fff 38%,#9fb0b4 50%,#fff 62%,#fff 100%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ptbIn 1.2s ease both,ptbSheen 5.5s ease-in-out 1.8s infinite}'
 '#ptBoot .lg i{display:block;color:transparent;background:linear-gradient(100deg,#8a98a0,#5b6a72);-webkit-background-clip:text;background-clip:text}'
 '#ptBoot .st{position:relative;margin-top:1.6vh;font:700 10px/1 '+_FN+';letter-spacing:.42em;margin-right:-.42em;color:#c9d2d8;opacity:.8;animation:ptbIn 1s ease .6s both}'
 '#ptBoot .ln{position:relative;width:min(34vw,420px);height:1px;margin-top:3.2vh;background:linear-gradient(90deg,transparent,#ffffffb0,transparent);animation:ptbIn 1s ease .8s both}'
 '#ptBoot .bp{position:absolute;left:50%;bottom:52px;width:min(40vw,360px);transform:translateX(-50%);transition:opacity .5s ease;animation:ptbIn 1s ease 1s both}#ptBoot.rdy .bp{opacity:0}'
  '#ptBoot .bl{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px;font:600 10px/1 '+_FN+';letter-spacing:.32em;color:#c9d2d8}#ptBoot .bl b{font-weight:700;color:#fff;letter-spacing:.12em}'
  '#ptBoot .bt{position:relative;height:8px;border-radius:4px;background:#00000080;box-shadow:inset 0 1px 2px #000,0 1px 0 #ffffff1a;overflow:hidden}#ptBoot .bt u{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:4px;background:linear-gradient(180deg,#8fb4d8 0%,#4f7eab 48%,#33608c 52%,#4a77a3 100%);box-shadow:inset 0 1px 0 #ffffffa0,0 0 10px #4f7eab90;transition:width .45s ease}'
 '#ptBoot .bt:after{content:"";position:absolute;top:0;bottom:0;width:60px;left:-60px;background:linear-gradient(90deg,transparent,#ffffffb0,transparent);animation:ptbRun 1.6s ease-in-out infinite}'
 '#ptBoot.up{justify-content:flex-start;align-items:flex-start;padding:calc(66px + 5vh) 0 0 5.2vw}#ptBoot.up .lg{font-size:min(8vw,116px);text-align:left;padding:0 .1em 0 0}#ptBoot.up .st{margin:1.4vh 0 0 .35vw;letter-spacing:.42em}#ptBoot.up .lg i{background:linear-gradient(100deg,#e6edf0,#aebcc3);-webkit-background-clip:text;background-clip:text}#ptBoot.up .ln{width:min(17vw,250px);margin:2.2vh 0 0 .35vw;background:linear-gradient(90deg,#ffffffb0,transparent)}'
 '#ptBoot .gt,#ptBoot .gb{background:#000!important;box-shadow:none!important;border:0!important}#ptBoot .gt{height:52px}#ptBoot .gb{height:92px;background:linear-gradient(0deg,#000 0%,#000 70%,#000d 100%)!important}#ptBoot .gt b{display:none}'
 '#ptBoot .bv{background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,.05) 0%,rgba(0,0,0,.4) 60%,rgba(0,0,0,.85) 100%),linear-gradient(0deg,rgba(0,0,0,.5),transparent 30%)!important}'
 '#ptBoot .lg,#ptBoot.up .lg{font:300 min(7vw,92px)/1 '+_FN+'!important;font-style:normal!important;letter-spacing:.2em!important;padding:0 0 0 .2em!important;background:none!important;-webkit-text-fill-color:#fff!important;color:#fff!important;text-shadow:0 2px 24px #000a;white-space:nowrap;animation:ptbIn 1.2s ease both!important}'
 '#ptBoot .lg i,#ptBoot.up .lg i{display:inline!important;margin-left:.28em;background:none!important;-webkit-text-fill-color:#7fb0e6!important;color:#7fb0e6!important;font-style:normal;font-weight:600}'
 '#ptBoot.up{padding:calc(52px + 7vh) 0 0 6vw!important}#ptBoot .bp{bottom:36px;width:min(46vw,520px)}#ptBoot .bt{height:3px;border-radius:0;background:#ffffff26;box-shadow:none}#ptBoot .bt u{border-radius:0;background:linear-gradient(90deg,#4f7eab,#9cc6f0);box-shadow:0 0 12px #6fa8e0a0}#ptBoot .bt:after{display:none}#ptBoot .bl{font-weight:500;letter-spacing:.4em;margin-bottom:12px}'
 '#ptBoot.up .bv{background:linear-gradient(180deg,rgba(0,0,0,.5) 0%,rgba(0,0,0,.16) 30%,transparent 48%),radial-gradient(ellipse at 50% 55%,transparent 58%,rgba(0,0,0,.5) 100%),linear-gradient(0deg,rgba(0,0,0,.45),transparent 22%)}'
 '#ptBoot .lg,#ptBoot .st,#ptBoot .ln,#ptBoot .bv{transition:filter 1.2s ease}#ptBoot.bx .lg,#ptBoot.bx .st,#ptBoot.bx .ln{filter:opacity(0)}#ptBoot.bx .bv{filter:opacity(.35)}#ptBoot.lt .bv{filter:opacity(.12)}'
 # round 73: the loading screen in the game's own look: the picture fills the screen, name and one line bottom left, a thin silver bar under them
 '#ptBoot,#ptBoot.up{display:block!important;padding:0!important}#ptBoot .gt,#ptBoot .gb,#ptBoot .ln{display:none!important}'
 '#ptBoot .bv,#ptBoot.up .bv,#ptBoot.bx .bv,#ptBoot.lt .bv{filter:none!important;background:linear-gradient(0deg,rgba(5,7,10,.94) 0%,rgba(5,7,10,.62) 20%,rgba(5,7,10,0) 46%),linear-gradient(90deg,rgba(5,7,10,.5),rgba(5,7,10,0) 42%)!important}'
 '#ptBoot .lg,#ptBoot.up .lg,#ptBoot.bx .lg{filter:none!important;position:absolute!important;left:4.4vw;bottom:calc(5.4vh + 9.6vh);margin:0!important;padding:0!important;font:300 clamp(40px,10.4vh,112px)/1 '+_FN+'!important;letter-spacing:-.025em!important;text-align:left!important;text-shadow:0 2px 30px #0009!important}#ptBoot .lg i,#ptBoot.up .lg i{margin-left:.2em!important;font-weight:600!important;-webkit-text-fill-color:#7cc8ff!important;color:#7cc8ff!important;letter-spacing:-.01em!important}'
 '#ptBoot .st,#ptBoot.up .st,#ptBoot.bx .st{filter:none!important;position:absolute!important;left:4.5vw;right:38vw;bottom:calc(5.4vh + 5.2vh);margin:0!important;font:400 clamp(13px,2vh,20px)/1.3 '+_FN+'!important;letter-spacing:0!important;text-transform:none!important;color:#d5dce5!important;opacity:1!important;text-shadow:0 1px 10px #000c}#ptBoot .st b{font-weight:600;color:#7cc8ff;margin-right:.5em}'
 '#ptBoot .bp{left:4.4vw!important;right:4.4vw!important;bottom:5.4vh!important;width:auto!important;transform:none!important}#ptBoot .bl{position:absolute;right:0;bottom:100%;margin:0 0 1.6vh!important;font:400 clamp(12px,1.9vh,18px)/1 '+_FN+'!important;letter-spacing:0!important;color:#d5dce5!important}#ptBoot .bl span{display:none}#ptBoot .bl b{font:500 clamp(14px,2.4vh,24px)/1 '+_FN+'!important;letter-spacing:0!important;color:#fff!important}#ptBoot .bt{height:4px!important;background:#ffffff2b!important}#ptBoot .bt u{background:linear-gradient(180deg,#fff,#c3ccd7)!important;box-shadow:none!important}'
 '@keyframes ptbk{from{transform:scale(1.07) translate(var(--x0),var(--y0))}to{transform:scale(1) translate(0,0)}}@keyframes ptbIn{from{opacity:0}}@keyframes ptbSheen{0%,50%{background-position:175% 0}100%{background-position:-175% 0}}@keyframes ptbRun{to{left:100%}}</style>')
src=src.replace('<title>Poly Tourismo v7</title>','<title>Poly Tourismo</title>'+BOOT_CSS)
import glob as _gb2
_pb=sorted(_gb2.glob(W+'/assets/bootbg/*.jpg'))
# 0.02: the loading screen's photos are baked into the build (tools/bake renders them from the game's own scenes). Files named u-*.jpg are location photoshoots: the loading
# screen's logo moves to the top left over them; b-*.jpg carry their own logo (the magazine front, the TV in the bedroom), the loading screen's logo fades out over those
_bl=[('u,' if os.path.basename(f).startswith('u-') else 'b,')+base64.b64encode(open(f,'rb').read()).decode() for f in _pb]
BOOTBG=('<script>window.PT8_BOOTBG='+_js.dumps(_bl)+';'
 '(function(){var b=document.getElementById("ptBoot"),s=b&&b.querySelector(".bs"),L=window.PT8_BOOTBG,i=Math.random()*L.length|0,P0=0,r=function(){return(Math.random()*3-1.5).toFixed(2)+"%"};'
 'window.PT8_BP=function(f){f=Math.max(P0,Math.min(1,f));P0=f;if(!b)return;var u=b.querySelector(".bt u"),t=b.querySelector(".bl b");if(u)u.style.width=(f*100).toFixed(1)+"%";if(t)t.textContent=Math.round(f*100)+"%"};'
 'if(!s)return;function nx(){if(!b.isConnected)return;if(!L.length){setTimeout(nx,300);return}i=(i+1)%L.length;var x=L[i],m=x.charAt(1)===","?x.charAt(0):"";if(m)x=x.slice(2);b.classList.toggle("bx",m==="b"||m==="w");b.classList.toggle("lt",m==="w");b.classList.toggle("up",m==="u");var e=document.createElement("div");e.style.backgroundImage="url(data:image/jpeg;base64,"+x+")";["--x0","--y0"].forEach(function(k){e.style.setProperty(k,r())});s.appendChild(e);void e.offsetWidth;e.className="on";var o=[].slice.call(s.children).filter(function(c){return c!==e});setTimeout(function(){o.forEach(function(c){c.remove()})},1800);window.PT8_BOOTI=i;setTimeout(nx,6500)}nx()})();</script>')
import glob as _gb3
BOOTBG+='<script>window.GC_BOOTBG='+_js.dumps([base64.b64encode(open(f,'rb').read()).decode() for f in sorted(_gb3.glob(W+'/assets/careerbg/*.jpg'))])+';</script>'
# 0.02: PS3-style boot cards over the loading screen: a photosensitive seizure warning, then the autosave notice. CSS keeps the timing
# (the page is busy reading the file in while they show); a key or click skips the current card (title.js / the onclick below)
WARN=('<div id="ptWarn" onclick="var w=this;if(w.classList.contains(\'s1\'))w.classList.add(\'s2\');else w.classList.add(\'s1\')"><style>'
 '#ptWarn{position:fixed;inset:0;z-index:99995;background:#000;color:#e9ecef;font-family:'+_FN+';-webkit-font-smoothing:antialiased;cursor:default;animation:pwOut .6s ease 9.4s forwards}'
 '#ptWarn>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0}'
 '#ptWarn .w1{animation:pwIn .6s ease .2s forwards,pwOut .5s ease 5.6s forwards}#ptWarn .w2{animation:pwIn .6s ease 6.1s forwards}'
 '#ptWarn.s1 .w1{animation:pwOut .3s ease forwards}#ptWarn.s1 .w2{animation:pwIn .4s ease .3s forwards}#ptWarn.s1{animation:pwOut .6s ease 3.6s forwards}'
 '#ptWarn.s2{animation:pwOut .4s ease forwards}'
 '#ptWarn h1{margin:0 0 3.4vh;font:600 min(2.4vw,24px)/1.2 '+_FN+';letter-spacing:.32em;color:#fff}'
 '#ptWarn h1:before,#ptWarn h1:after{content:"";display:inline-block;width:min(6vw,70px);height:1px;background:#ffffff60;vertical-align:middle;margin:0 1.4em .2em}'
 '#ptWarn p{max-width:min(78vw,820px);margin:0 0 1.6vh;font:400 min(1.7vw,16px)/1.75 '+_FN+';color:#c9d2d8}'
 '#ptWarn .sv{width:56px;height:56px;margin-bottom:3vh;position:relative;animation:pwSpin 1.4s steps(12) infinite}'
 '#ptWarn .sv i{position:absolute;left:25px;top:0;width:6px;height:14px;border-radius:3px;background:#fff;transform-origin:3px 28px}'
 '@keyframes pwIn{to{opacity:1}}@keyframes pwOut{to{opacity:0;visibility:hidden}}@keyframes pwSpin{to{transform:rotate(360deg)}}</style>'
 '<div class="w1"><h1>WARNING</h1><p>A very small percentage of people may experience a seizure when exposed to certain visual images, including flashing lights or patterns that may appear in video games. Even people with no history of seizures or epilepsy may have an undiagnosed condition that can cause these seizures while playing.</p>'
 '<p>If you experience lightheadedness, altered vision, eye or face twitching, jerking or shaking of arms or legs, disorientation, confusion or a momentary loss of awareness, stop playing immediately and consult a doctor.</p></div>'
 '<div class="w2"><div class="sv">'+''.join('<i style="transform:rotate(%ddeg);opacity:%.2f"></i>'%(k*30,.15+.85*k/11) for k in range(12))+'</div>'
 '<p>This game saves your progress automatically.<br>Please do not close the game while this icon is displayed.</p></div></div>')
src=src.replace('<body>','<body>'+WARN+'<div id="ptBoot"><div class="bs"></div><div class="bv"></div><div class="gt"><b>POLY <i>GT</i></b></div><div class="gb"></div><div class="lg">Poly<i>GT</i></div><div class="st">Version '+VERSION+'</div><div class="ln"></div><div class="bp"><div class="bl"><span>LOADING</span><b>0%</b></div><div class="bt"><u></u></div></div></div>'+BOOTBG,1)
# when the warm-up is done: unhide the page and drop the loading screen under the title (or fade it out if there is no title)
BOOT_JS='<script>(function(){var fin=0;function done(){if(fin)return;fin=1;var b=document.getElementById("ptBoot"),c=document.getElementById("ptBootCss");if(window.PT8_BP)PT8_BP(1);if(c)c.remove();if(!b)return;b.classList.add("rdy");if(!document.getElementById("ptTitle")){b.style.opacity=0;setTimeout(function(){b.remove()},1050)}}function go(){var w=window.PT8_BOOT;(w&&w.then?w:Promise.resolve()).then(function(){requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(done,350)})})})}if(document.readyState==="complete")go();else addEventListener("load",go);setTimeout(done,900000)})();</script>'
GLTF='<script>'+open(W+'/assets/GLTFLoader.r128.js').read()+'</script>'
# the first half of the bar follows the file as it is read in (a marker after each big block), the second half the warm-up in title.js
_pcs=[('<script>window.PT8_DRIVE=1</script>' if DRIVE else ''),BIKES,GLTF,ANIM,BLD,FRM,FRI,FRP,FRR,CARS10,HPACK,PHOTO,BBG,PREV,UIFX,MUS,'<style id="v8css">'+css+'</style><script>\n'+'\n'.join(parts)+'\n</script>']
i=src.rindex('</body>') if '</body>' in src else len(src)
_tot=i+sum(len(x) for x in _pcs);_c=i;add=''
for _x in _pcs:
  _c+=len(_x);add+=_x+('<script>window.PT8_BP&&PT8_BP(%.3f)</script>'%(.5*_c/_tot) if _x else '')
src=src[:i]+add+BOOT_JS+src[i:]

src=src.replace("'Poly Tourismo v7'","'Poly Tourismo'").replace("'Poly Tourismo v9'","'Poly Tourismo'")
src=src.replace('GRAND TOUR / V9','GRAND TOUR / V'+VERSION).replace("sm.textContent='V9'","sm.textContent='V"+VERSION+"'")
src=rep(src,"      let input;\n      if(typeof o[key]==='boolean'){","      let input;\n      if(kind==='@btn'){input=document.createElement('button');input.textContent=max;input.className='sel';input.onclick=()=>{if(window.__optAction)window.__optAction(key)};row.append(input);return row}\n      if(typeof o[key]==='boolean'){")
# rename: Poly Tourismo -> Poly GT (visible text only; save-data keys are untouched)
src=src.replace('POLY<br><span>TOURISMO</span>','POLY<br><span>GT</span>').replace('POLY TOURISMO','POLY GT').replace('Poly Tourismo','Poly GT')
out=sys.argv[1] if len(sys.argv)>1 else W+'/dist/Poly-Tourismo.html'
open(out,'w').write(src);print('wrote',out,len(src))
if not len(sys.argv)>1:
    open(W+'/dist/index.html','w').write(src)  # so static hosts (Vercel, GitHub Pages) serve the game at /
