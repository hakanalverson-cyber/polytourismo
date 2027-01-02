/* ===== Poly GT layer: realstats (round 76, Hakan: "the stats should be accurate to real life. No ferrari enzo tops out at 129 mph") =====
   What a car's page shows comes from the real car: top speed (mph), 0 to 60 (s), 60 to 0 (ft) and cornering (g). Top speeds and 0 to 60 are the
   published figures (maker or road test); stopping distance and cornering are road test figures where there is one and close estimates where not.
   The physics, classes, performance points, CPU pace and medals are untouched: our roads are small, so the field still runs at the
   compressed speeds of realspeed.js, and the dial is what gets translated. */
(function realstats(){
'use strict';
const P=window.PT8,M=2.23694;
/* id:[mph, 0-60 s, 60-0 ft, g] */
const S=P.REALS={
lr:[155,4.7,118,.88],ford:[158,4.8,113,.9],merc:[155,4.2,112,.89],ster:[165,4.7,107,.97],art:[155,4.2,110,.91],ferr:[201,3.8,119,1.01],zen:[217,2.7,100,1.45],
must:[155,4.3,112,.97],urus:[140,5.7,126,.84],m8:[201,3.6,112,.96],amg:[196,3.5,104,1.06],gtr:[196,2.9,104,1.03],por:[175,4.9,112,.99],p1:[236,2.2,92,1.8],
c26:[155,5.6,115,.92],c50:[130,8,120,.84],c67:[140,6.1,118,.92],c91:[112,9,140,.8],c93:[118,8.5,135,.81],c5:[140,5.4,120,.86],c28:[120,8,128,.8],c32:[155,4.2,113,.9],
c39:[167,4.6,109,.91],c57:[155,6.8,118,.9],c12:[155,5.4,112,.92],c71:[155,5.4,112,.92],c18:[140,6.4,119,.86],c22:[110,9.6,138,.82],c25:[130,7.7,125,.85],c40:[140,6.4,116,.92],
c41:[120,8.9,143,.78],c48:[156,5,113,.98],c55:[155,5.2,117,.9],c58:[100,12.5,155,.75],c62:[115,9.5,150,.76],c83:[155,5.5,113,.94],c96:[120,8.6,128,.85],c101:[146,6.2,114,.91],
c111:[146,6.7,126,.85],c114:[155,4.4,113,.97],c117:[125,8,146,.79],c121:[138,6.4,122,.87],c122:[155,5.6,119,.9],c11:[155,5.6,119,.9],
c4:[140,5.5,155,.75],c10:[140,5.7,135,.82],c14:[130,4.9,140,.8],c19:[125,5.9,150,.74],c29:[130,6.5,140,.8],c31:[135,6,155,.72],c54:[130,6,155,.73],c60:[140,6.2,128,.87],
c64:[130,7.3,155,.72],c70:[150,5.3,120,.88],c82:[165,4,107,.97],c87:[175,4.1,106,.99],c90:[125,6,152,.74],c97:[165,4.7,118,.91],c110:[185,4,122,.98],c134:[155,4.5,117,.9],
c2:[191,4.2,111,.95],c125:[191,4.2,111,.95],c3:[155,4.5,108,.94],c6:[177,4.9,113,.9],c7:[194,3.8,107,.98],c8:[165,4.8,115,.96],c13:[183,4.2,104,1],c16:[160,4.5,115,.98],
c20:[189,3.7,106,1],c21:[155,4.9,112,.96],c46:[198,3.5,100,1.08],c47:[190,3.8,103,1.03],c53:[155,4.7,115,.94],c56:[155,4.3,106,.97],c59:[160,4.9,127,.83],c61:[157,4.6,110,.97],
c79:[155,5.3,118,.93],c95:[159,5.5,130,.8],c126:[155,3.9,104,.98],c128:[186,3.9,107,.97],c129:[170,4.5,110,1],c132:[155,4.6,112,.92],
c17:[206,3.4,104,1.05],c27:[168,5,118,.93],c30:[205,4.3,122,.93],c33:[202,2.9,100,1.03],c34:[211,2.7,96,1.11],c43:[217,2.8,99,1.04],c44:[183,5,125,.87],c66:[213,3.5,115,.95],
c78:[202,3.2,102,1],c80:[181,4.2,108,.95],c85:[190,3.9,105,1.1],c86:[205,3.6,110,.98],c88:[205,3.7,107,.97],c94:[205,3.7,108,.98],c116:[253,3.1,115,.98],c124:[248,3,106,1.05],
c130:[189,4.7,120,.91],c131:[125,3.9,113,.9],c135:[196,3.6,106,.96],
c1:[222,3.5,110,1],c15:[214,2.5,98,1.1],c36:[245,2.8,105,1],c37:[253,2.5,103,1],c42:[218,3.3,109,1.01],c51:[137,5.7,118,.88],c52:[140,6,125,.87],c65:[125,3.9,110,1],
c73:[236,2.4,100,1.6],c75:[250,1.9,98,1.05],c77:[271,2.6,98,1.2],c98:[300,2.5,95,1.4],c104:[185,4,110,1.02],c106:[217,2.5,98,1.2],c108:[125,4.3,112,.98],c120:[140,5.8,118,.93],
c123:[216,2.9,101,1.08],c127:[221,2.8,98,1.1],
c9:[178,3.4,96,1.5],c23:[158,5.5,104,1.15],c24:[203,4.1,105,1.05],c35:[205,3.1,98,1.5],c45:[186,3.1,94,1.6],c63:[220,3.1,92,1.8],c68:[193,4.3,108,1.3],c84:[172,3.5,96,1.5],
c92:[190,3.3,95,1.5],c102:[165,4.8,110,1],c107:[145,6.2,108,1.02],c109:[168,5,108,1.05]};
const cl=v=>Math.max(0,Math.min(1,v)),idOf=c=>c&&(c.id||c.carId);
/* where a figure sits on the charts, 0 to 1 */
const F=[v=>cl((v-90)/170),v=>cl(Math.log(11/v)/Math.log(5)),v=>cl((v-.68)/.6),v=>cl((160-v)/66)];
/* real figures for a car, with its tuning on top; f: {top,acc,grip,brk} */
P.realStat=(c,f)=>{const r=S[idOf(c)];if(!r)return null;f=f||{top:1,acc:1,grip:1,brk:1};
 const v=[r[0]*f.top,r[1]/f.acc,r[3]*f.grip,r[2]/f.brk],o=[r[0],r[1],r[3],r[2]],T=[v=>Math.round(v)+' mph',v=>v.toFixed(1)+' s',v=>v.toFixed(2)+' g',v=>Math.round(v)+' ft'],k=[f.top,f.acc,f.grip,f.brk];
 return ['Top speed','0 to 60','Handling','Braking'].map((n,i)=>[n,F[i](v[i]),T[i](v[i]),k[i],F[i](o[i]),v[i]])};
/* the dial. Up to 59 mph it reads the game's own speed; from there it climbs along a curve that reaches the car's real top speed exactly when the
   car is flat out. All road cars share one curve (the same one that compressed them), so two cars side by side read the same. Gravel stages keep
   their own dial (the 120 mph cap there is real enough). */
const D0=59,memo={};
const race=()=>typeof RACE!=='undefined'?RACE:null;
const flat=c=>{/* the dial's raw reading when this car is flat out in its last gear, where we are now */
 const big=P.dialK&&P.dialK()!==1,k=c.id+'|'+c.top+'|'+c.acc+'|'+big;if(memo[k])return memo[k];
 const n=P.GT(c).length-1;let v=P.effTop(c,n);if(big&&P.flatBig)v=P.flatBig(c,n);return memo[k]=v*M*(big?P.dialK():1)};
P.dialMph=(raw,car)=>{const c=P.BYID[idOf(car)],r=c&&S[c.id],R=race();if(!r||raw<=D0||(R&&R.cfg&&R.cfg.rally&&!R.cfg.circuit))return raw;
 const g=flat(c);if(!(g>D0+8))return raw;return D0*Math.pow(raw/D0,Math.log(r[0]/D0)/Math.log(g/D0))};
/* top speed of every gear, as the dial shows it */
P.realGears=(c,f)=>{const g=P.gearTops(c).map(v=>P.dialMph(v*M,c)*(f||1)),t=g[g.length-1];return g.map(v=>Math.min(v,t))};/* a last gear that only saves fuel never reads slower than the one before */
})();
