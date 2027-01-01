# Builds town, track and park scenes for the main menu out of single pieces of Hakan's "Low Poly Ultimate Asset Pack".
# usage: python3 -I city.py <pack.glb> <out.bin>     (textures/ beside the glb; the pack is bought: keep it and the output out of the repo)
# Every piece is placed by its bounding box and refused if it would overlap one already there.
import sys,os,json,struct,numpy as np
from PIL import Image,ImageDraw
GLB=sys.argv[1];D=os.path.dirname(GLB)+'/';f=open(GLB,'rb').read();n=struct.unpack('<I',f[12:16])[0];J=json.loads(f[20:20+n]);BIN=f[28+n:]
imgs=[np.array(Image.open(D+i['uri']).convert('RGB')) for i in J['images']]
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];t={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    off=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or np.dtype(t).itemsize*k;w=np.dtype(t).itemsize*k
    raw=np.frombuffer(BIN,np.uint8,st*(a['count']-1)+w,off);idx=np.arange(a['count'])[:,None]*st+np.arange(w)[None,:]
    return raw[idx].copy().view(t).reshape(a['count'],k)
def mat(nd):
    if 'matrix' in nd: return np.array(nd['matrix']).reshape(4,4).T
    M=np.eye(4);x,y,z,w=nd.get('rotation',[0,0,0,1]);s=nd.get('scale',[1,1,1])
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    M[:3,:3]=R*np.array(s);M[:3,3]=nd.get('translation',[0,0,0]);return M
objs=[]
def walk(i,P):
    nd=J['nodes'][i];M=P@mat(nd)
    if 'mesh' in nd and 'skin' not in nd:
        for p in J['meshes'][nd['mesh']]['primitives']:
            m=J['materials'][p['material']];tx=m.get('pbrMetallicRoughness',{}).get('baseColorTexture')
            if not tx or 'TEXCOORD_0' not in p['attributes']: continue
            img=imgs[J['textures'][tx['index']]['source']];H,W=img.shape[:2]
            V=acc(p['attributes']['POSITION']).astype(float)@M[:3,:3].T+M[:3,3];uv=acc(p['attributes']['TEXCOORD_0']).astype(float)
            I=acc(p['indices']).ravel().astype(int);T=I.reshape(-1,3);um=uv[T].mean(1)
            C=img[np.clip((np.mod(um[:,1],1)*H).astype(int),0,H-1),np.clip((np.mod(um[:,0],1)*W).astype(int),0,W-1)]
            _,w=np.unique(np.round(V,3),axis=0,return_inverse=True);w=w.ravel();par=np.arange(w.max()+1)
            def find(a):
                while par[a]!=a: par[a]=par[par[a]];a=par[a]
                return a
            for a,b,c in w[T]:
                ra=find(a)
                for o in (b,c):
                    ro=find(o)
                    if ro!=ra: par[ro]=ra
            comp=np.array([find(a) for a in w[T[:,0]]]);order=np.argsort(comp,kind='stable');groups=np.split(order,np.flatnonzero(np.diff(comp[order]))+1)
            boxes=[[V[T[g]].reshape(-1,3).min(0),V[T[g]].reshape(-1,3).max(0),[g]] for g in groups]
            # pieces of one thing overlap on the floor plan
            done=False
            while not done:
                done=True;boxes.sort(key=lambda b:b[0][0])
                for i2 in range(len(boxes)):
                    a=boxes[i2]
                    if a is None: continue
                    for j in range(i2+1,len(boxes)):
                        b=boxes[j]
                        if b is None: continue
                        if b[0][0]>a[1][0]-.01: break
                        if b[0][2]<a[1][2]-.01 and b[1][2]>a[0][2]+.01:
                            a[0]=np.minimum(a[0],b[0]);a[1]=np.maximum(a[1],b[1]);a[2]+=b[2];boxes[j]=None;done=False
                boxes=[b for b in boxes if b is not None]
            for lo,hi,gs in boxes:
                g=np.concatenate(gs);tri=V[T[g]]-[(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]
                objs.append({'t':tri.astype(np.float32),'c':C[g].astype(np.uint8),'s':(hi-lo),'at':(lo+hi)/2})
    for c in nd.get('children',[]):walk(c,M)
for r in J['scenes'][0]['nodes']:walk(r,np.eye(4))

sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import pack
def quad(x0,x1,z0,z1,y,col):
    t=np.array([[[x0,y,z0],[x0,y,z1],[x1,y,z1]],[[x0,y,z0],[x1,y,z1],[x1,y,z0]]],float);return t,np.tile(np.array(col,np.uint8),(2,1))
class Scene:
    def __init__(s): s.t=[];s.c=[];s.boxes=[]
    def put(s,i,x,z,y=0,turn=0,check=True):
        o=objs[i];t=o['t'].astype(float)
        for _ in range(turn%4): t=np.stack([-t[...,2],t[...,1],t[...,0]],-1)
        v=t.reshape(-1,3);lo=v.min(0)+[x,y,z];hi=v.max(0)+[x,y,z]
        if check and y<6:
            if any(lo[0]<b[1]+.4 and hi[0]>b[0]-.4 and lo[2]<b[3]+.4 and hi[2]>b[2]-.4 for b in s.boxes): return False
            if lo[2]>-6 and lo[0]<8 and hi[0]>-8: return False   # never in the cars' or the lens' space
            s.boxes.append((lo[0],hi[0],lo[2],hi[2]))
        s.t.append(t+[x,y,z]);s.c.append(o['c']);return True
    def flat(s,*a): t,c=quad(*a);s.t.append(t);s.c.append(c)
    def row(s,ids,front,gap=1.0):
        w=[objs[i]['s'][0] for i in ids];x=-(sum(w)+gap*(len(ids)-1))/2
        for i,wi in zip(ids,w): s.put(i,x+wi/2,front-objs[i]['s'][2]/2);x+=wi+gap
    def line(s,ids,z,xs,y=0):
        for k,x in enumerate(xs): s.put(ids[k%len(ids)],x,z,y)
ASPHALT=(58,61,68);PAVE=(150,150,146);PAINT=(220,222,226);GRASS=(74,128,56);SAND=(196,160,112);DUST=(108,110,118)
def street(ids,lamps,trees,ground=ASPHALT,pave=PAVE,sides=()):
    s=Scene();s.flat(-42,42,-15,-8.6,.1,pave)
    for x in range(-36,37,6): s.flat(x,x+2.6,-7.3,-7.05,.02,PAINT)
    s.row(ids,-15)
    s.line(lamps,-9.8,[-19,-9.5,9.5,19],.1);s.line(trees,-12.4,[-26,-14,-4.5,4.5,14,26],.1)
    for k,i in enumerate(sides):
        side=-1 if k%2==0 else 1;s.put(i,side*(17+objs[i]['s'][0]/2),-2-6*(k//2))
    return s,ground
def yard(ground,rows,extra=()):
    s=Scene()
    for ids,front,gap in rows: s.row(ids,front,gap)
    for i,x,z,y in extra: s.put(i,x,z,y)
    return s,ground
SCENES={
 'downtown':lambda:street([23,105,45,121,71,39,74,65],[1741],[515,133],sides=(149,199)),
 'chinatown':lambda:street([66,64,7,64,66],[2384,145],[332,227],sides=(64,66)),
 'temple':lambda:street([373,329,151,202,465],[145],[332,227],ground=(96,90,86),pave=(170,158,140)),
 'oldtown':lambda:street([84,131,149,157,199,120,130],[1773,1774],[515,1565,133],ground=(104,94,86),pave=(132,120,104),sides=(162,149)),
 'paddock':lambda:street([16,152,179,35,67],[1949],[1748,1181],ground=(62,64,70),sides=(113,158)),
 'grandstand':lambda:street([158,113,158,113],[1949],[3344],ground=(62,64,70),pave=(126,130,136)),
 'fair':lambda:yard(GRASS,[([263,468,428,468],-14,2.5)],[(218,-22,-34,9),(268,20,-36,13),(515,-19,-10,0),(1565,19,-10,0),(133,-10,-11,0),(515,11,-11,0),(3344,27,-8,0),(1565,-27,-8,0)]),
 'spaceport':lambda:yard(DUST,[([327,112,557,305,137,112],-15,2.0)],[(447,-14,-9.5,0),(436,17,-10,0),(112,-24,-4,0),(305,25,-4,0)]),
 'pines':lambda:yard(GRASS,[([3320,162,3324,1306,149,1301,3320],-13,1.6),([3324,3320,1306,3344,3324,3320,1301,3344],-27,1.5)],[(3320,-22,-7,0),(3324,21,-7,0),(1306,-26,-2,0),(3320,27,-1,0),(3344,-11,-9,0),(1423,11,-9,0)]),
}
blocks=[]
for name,make in SCENES.items():
    s,ground=make();t=np.concatenate(s.t);c=np.concatenate(s.c)
    # for the check only: the ground the game lays under the scene, in small squares
    floor=[quad(x,x+4,z,z+4,0,ground) for x in range(-28,28,4) for z in range(-28,28,4)]
    flags,top,cc=pack.check(np.concatenate([t]+[f[0] for f in floor]),np.concatenate([c]+[f[1] for f in floor]))
    people=pack.spots(top,cc,len(blocks)+11,6)
    blocks.append(pack.block(name,t,c,ground,flags,people,(0,0,0)))
    print(f'{name:10} pieces {len(s.boxes):3} tris {len(t):6} cars {flags:04b} people {len(people)}')
open(sys.argv[2],'wb').write(struct.pack('<I',len(blocks))+b''.join(blocks));print(len(blocks),'scenes',os.path.getsize(sys.argv[2]),'bytes')
