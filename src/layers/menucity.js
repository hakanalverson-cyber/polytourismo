/* ===== Poly GT layer: menucity. Our own city buildings for the menu's places: straight rows of windows, clean stone, brick and glass, a lit shop floor. Drawn from the table below, no model files.
   tools/menu/scenes.py reads the same table for the sizes: [key, name, width, depth, floors, style, wall, trim, accent] ===== */
(function menucity(){
'use strict';
const P=window.PT8;
const T=[
["city_deco","Stone tower",20,18,20,"deco","#b9aa93","#8d7f6c","#5a3c34"],
["city_tall","Stone skyscraper",24,22,38,"deco","#a79d90","#7c7368","#43525e"],
["city_glass","Glass tower",19,18,25,"glass","#c9d0d6","#2b323b","#2f5f86"],
["city_slab","Dark glass tower",22,18,18,"glass","#59636e","#1d2229","#8a2f2c"],
["city_grid","White office block",19,17,13,"grid","#d9d5cc","#a9a498","#315846"],
["city_ribbon","Long office block",24,17,9,"ribbon","#c2b8aa","#7f776c","#3b4d63"],
["city_brick_a","Red brick flats",15,15,6,"brick","#8e4d3c","#d8cbb6","#23513f"],
["city_brick_b","Sand brick flats",17,15,7,"brick","#b08a62","#e2d6c0","#7c2b2a"],
["city_brick_c","Brown brick flats",13,15,5,"brick","#6d4a3b","#cdbfaa","#274a6b"],
["city_cream","Cream corner house",16,15,6,"brick","#cfc0a2","#8f5a41","#2a5a58"]
];
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255].map(v=>v*v)},dim=(c,k)=>c.map(v=>v*k);
function make([key,,w,d,fl,style,wall,trim,acc]){let seed=0;for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const p=[],c=[],k=[],ix=[],W=hex(wall),Tr=hex(trim),A=hex(acc),DK=[.012,.014,.018],GL=[.03,.045,.06],MET=[.05,.055,.062];
 const quad=(a,b,e,f,col,kk=0)=>{const o=p.length/3;p.push(...a,...b,...e,...f);for(let i=0;i<4;i++){c.push(...col);k.push(kk)}ix.push(o,o+1,o+2,o,o+2,o+3)};
 const win=h=>.6+.8*h;
 /* one side of a block: u runs to the right as seen from outside, o is how far something stands out */
 const side=(s,hw,hd)=>{const H=s%2?hw:hd,n=[[0,1],[1,0],[0,-1],[-1,0]][s],t=[[1,0],[0,-1],[-1,0],[0,1]][s];return(u,y,o=0)=>[n[0]*(H+o)+t[0]*u,y,n[1]*(H+o)+t[1]*u]};
 const face=(q,u0,u1,y0,y1,col,kk,o=0)=>quad(q(u0,y0,o),q(u1,y0,o),q(u1,y1,o),q(u0,y1,o),col,kk);
 const bar=(q,u0,u1,y0,y1,o,col)=>{face(q,u0,u1,y0,y1,col,0,o);quad(q(u0,y1,o),q(u1,y1,o),q(u1,y1,0),q(u0,y1,0),dim(col,1.1));quad(q(u0,y0,0),q(u1,y0,0),q(u1,y0,o),q(u0,y0,o),dim(col,.6));quad(q(u0,y0,0),q(u0,y0,o),q(u0,y1,o),q(u0,y1,0),dim(col,.86));quad(q(u1,y0,o),q(u1,y0,0),q(u1,y1,0),q(u1,y1,o),dim(col,.86))};
 const box=(x0,x1,y0,y1,z0,z1,col)=>{const a=[x0,y0,z1],b=[x1,y0,z1],e=[x1,y1,z1],f=[x0,y1,z1],g=[x0,y0,z0],h=[x1,y0,z0],i=[x1,y1,z0],j=[x0,y1,z0];quad(a,b,e,f,col);quad(b,h,i,e,col);quad(h,g,j,i,col);quad(g,a,f,j,col);quad(f,e,i,j,dim(col,1.05))};
 const roof=(hw,hd,y,col)=>quad([-hw,y,hd],[hw,y,hd],[hw,y,-hd],[-hw,y,-hd],col);
 /* the street floor: stone piers, tall lit shop windows, a door, a sign band and here and there an awning */
 const G=4.8;const street=(hw,hd)=>{for(let s=0;s<4;s++){const q=side(s,hw,hd),h=s%2?hd:hw,n=Math.max(2,Math.round(h*2/4.6)),b=h*2/n,pw=.34;
   face(q,-h,h,0,.5,dim(Tr,.5));face(q,-h,h,3.6,G,dim(Tr,.8));
   for(let i=0;i<n;i++){const u=-h+i*b;face(q,u,u+pw,.5,3.6,dim(Tr,.7));face(q,u+b-pw,u+b,.5,3.6,dim(Tr,.7));face(q,u+pw,u+b-pw,.5,3.6,DK);const m=(u+pw+u+b-pw)/2,l=win(.9+rnd()*.1);face(q,u+pw+.1,m-.05,.62,2.75,GL,l,.02);face(q,m+.05,u+b-pw-.1,.62,2.75,GL,l,.02);face(q,u+pw+.1,u+b-pw-.1,2.85,3.5,GL,l,.02);
    if(s===0||s%2){bar(q,u+.12,u+b-.12,3.75,4.35,.12,A);if(style==='brick'&&(i+s)%2===0){const y0=2.75,y1=3.6,o=1.3,a=u+.3,e=u+b-.3;quad(q(a,y0,o),q(e,y0,o),q(e,y1,.14),q(a,y1,.14),A);quad(q(a,y0-.22,o),q(e,y0-.22,o),q(e,y0,o),q(a,y0,o),dim(A,.75));quad(q(a,y1,.14),q(e,y1,.14),q(e,y0,o),q(a,y0,o),dim(A,.5));quad(q(a,y0,.14),q(a,y0,o),q(a,y1,.14),q(a,y1,.14),dim(A,.7));quad(q(e,y0,o),q(e,y0,.14),q(e,y1,.14),q(e,y1,.14),dim(A,.7))}}}
   bar(q,-h-.25,h+.25,G-.28,G,.25,Tr)}};
 /* the floors above. fh: height of a floor, bw: width of a window bay */
 const ST={deco:{fh:3.5,bw:2.5,ww:.62,y0:.75,wh:2.3},glass:{fh:3.6,bw:2.1,ww:.94,y0:.42,wh:3.06},grid:{fh:3.7,bw:3.1,ww:.8,y0:.6,wh:2.7},ribbon:{fh:3.8,bw:2.6,ww:.95,y0:1.25,wh:1.9},brick:{fh:3.3,bw:2.5,ww:.5,y0:.8,wh:1.85}}[style];
 const floors=(hw,hd,y,n)=>{const {fh,bw,ww,y0,wh}=ST;for(let s=0;s<4;s++){const q=side(s,hw,hd),h=s%2?hd:hw,e=style==='brick'?.9:style==='deco'?1.3:.55,m=Math.max(1,Math.round((h-e)*2/bw)),b=(h-e)*2/m,sp=style==='deco'?dim(Tr,.5):style==='glass'?dim(Tr,.9):style==='ribbon'?W:W;
   for(let f=0;f<n;f++){const Y=y+f*fh,a=Y+y0,z=a+wh,run=rnd();face(q,-h,h,Y,a,style==='deco'?W:sp);face(q,-h,h,z,Y+fh,style==='deco'?W:sp);face(q,-h,-h+e,a,z,W);face(q,h-e,h,a,z,W);
    for(let i=0;i<m;i++){const u=-h+e+i*b,g=b*(1-ww)/2,mu=style==='glass'||style==='ribbon'?dim(Tr,.6):W;face(q,u,u+g,a,z,mu);face(q,u+b-g,u+b,a,z,mu);const r=style==='brick'?rnd():.6*run+.4*rnd();face(q,u+g,u+b-g,a,z,GL,win(Math.pow(r,1.7)*.995));
     if(style==='brick')bar(q,u+g-.12,u+b-g+.12,a-.16,a,.14,Tr);else if(style==='deco')face(q,u+g,u+b-g,z,Math.min(z+fh-wh,y+n*fh),dim(Tr,.55),0,.03)}
    if(style==='glass')bar(q,-h,h,Y-.12,Y+.14,.16,W);if(style==='ribbon')bar(q,-h,h,Y+y0-.16,Y+y0,.22,dim(W,1.12));if(style==='grid')bar(q,-h,h,Y-.2,Y+.2,.4,W)}
   if(style==='deco'||style==='grid')for(let i=0;i<=m;i++){const u=-h+e+i*b,t=style==='deco'?.34:.24;bar(q,Math.max(-h,u-t),Math.min(h,u+t),y,y+n*fh,.4,W)}}
  return y+n*fh};
 const rim=(hw,hd,y,o,t,col)=>{for(let s=0;s<4;s++){const q=side(s,hw,hd),h=s%2?hd:hw;bar(q,-h-o,h+o,y-t,y,o,col)}};
 const plant=(hw,hd,y)=>{box(-hw*.5,hw*.1,y,y+2.6,-hd*.4,hd*.2,dim(W,.7));box(hw*.3,hw*.62,y,y+1.5,-hd*.1,hd*.35,MET)};
 const hw=w/2-.5,hd=d/2-.5;street(hw,hd);let y=G;
 if(style==='deco'){let n=fl,a=hw,b=hd;const cut=fl>25?[.5,.28,.14,.08]:[.58,.26,.16];cut.forEach((q,i)=>{const m=i===cut.length-1?n:Math.round(fl*q);n-=m;y=floors(a,b,y,m);rim(a,b,y+.5,.35,.9,dim(W,1.08));roof(a+.3,b+.3,y+.5,dim(W,.8));if(i<cut.length-1){a*=.8;b*=.8}});
  box(-a*.55,a*.55,y+.5,y+4,-b*.55,b*.55,W);box(-a*.3,a*.3,y+4,y+7,-b*.3,b*.3,dim(W,.9));box(-.16,.16,y+7,y+15,-.16,.16,MET)}
 else{y=floors(hw,hd,y,fl);if(style==='brick'){rim(hw,hd,y+.35,.5,.55,Tr);rim(hw,hd,y+.95,.28,.6,W)}else rim(hw,hd,y+1,.2,1.2,style==='glass'?dim(Tr,1.2):W);roof(hw,hd,y+.3,[.05,.05,.055]);plant(hw,hd,y+.3);
  if(style==='brick'&&fl>5){const x=-hw*.45,z=hd*.3,r=1.25;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(x+a*.8-.08,x+a*.8+.08,y,y+2.9,z+b*.8-.08,z+b*.8+.08,MET);const wd=[.13,.075,.045];for(let i=0;i<8;i++){const a=i*Math.PI/4,e=a+Math.PI/4,q=[x+Math.cos(a)*r,z+Math.sin(a)*r],j=[x+Math.cos(e)*r,z+Math.sin(e)*r];quad([j[0],y+2.9,j[1]],[q[0],y+2.9,q[1]],[q[0],y+5.5,q[1]],[j[0],y+5.5,j[1]],wd);quad([j[0],y+5.5,j[1]],[q[0],y+5.5,q[1]],[x,y+6.6,z],[x,y+6.6,z],dim(wd,.7))}}}
 return{p,c,k,ix}}
P.CITY=T.map(q=>({key:q[0],name:q[1],make:()=>make(q),tris:0}));
})();
