/* ===== Poly GT layer: menusets. The people who stand in the main menu's scenes (menuscn.js) and in the background editor ===== */
(function menusets(){
'use strict';
const P=window.PT8;
/* ---------- people, from the posed people pack Hakan supplied (about 1,600 triangles each, colour per corner, no texture, one shared material) ---------- */
let MPPL=null,pmat=null;
function people(){if(MPPL)return MPPL;MPPL=[];const b64=window.MPPL_B64;if(!b64)return MPPL;const raw=atob(b64),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);
 const d=new DataView(u.buffer),N=d.getUint32(0,true);let o=4;for(let k=0;k<N;k++){const nv=d.getUint32(o,true),nt=d.getUint32(o+4,true);o+=8;const q=new Int16Array(u.buffer.slice(o,o+nv*6));o+=nv*6;
  const col=new Uint8Array(u.buffer.slice(o,o+nv*3));o+=nv*3;o+=o&1;const idx=new Uint16Array(u.buffer.slice(o,o+nt*6));o+=nt*6;o+=(4-o%4)%4;
  const pos=new Float32Array(nv*3);for(let i=0;i<pos.length;i++)pos[i]=q[i]/1000;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const lc=new Float32Array(nv*3);for(let i=0;i<lc.length;i++)lc[i]=Math.pow(col[i]/255,1.75);g.setAttribute('color',new THREE.BufferAttribute(lc,3));g.setIndex(new THREE.BufferAttribute(idx,1));MPPL.push(g)}return MPPL}
P.menuPerson=person;P.menuPeople=()=>people().length;
function person(seed){const l=people();if(!l.length)return null;pmat=pmat||new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.85,metalness:0,envMapIntensity:.25});
 const m=new THREE.Mesh(l[Math.abs(seed|0)%l.length],pmat);m.castShadow=true;return m}
})();
