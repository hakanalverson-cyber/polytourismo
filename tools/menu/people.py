# Bakes a few standing people out of Hakan's "500 Posed People" pack for the main menu sets.
# usage: python3 -I people.py <pack.glb> <palette.png> <out.bin>     (the pack is bought: keep it and the output out of the repo)
import sys,json,struct,numpy as np
from PIL import Image
f=open(sys.argv[1],'rb').read();n=struct.unpack('<I',f[12:16])[0];J=json.loads(f[20:20+n]);BIN=f[28+n:]
img=np.array(Image.open(sys.argv[2]).convert('RGB'));H,W=img.shape[:2]
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];t={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    off=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or np.dtype(t).itemsize*k
    raw=np.frombuffer(BIN,np.uint8,st*(a['count']-1)+np.dtype(t).itemsize*k,off)
    idx=np.arange(a['count'])[:,None]*st+np.arange(np.dtype(t).itemsize*k)[None,:]
    return raw[idx].copy().view(t).reshape(a['count'],k)
def mat(nd):
    if 'matrix' in nd: return np.array(nd['matrix']).reshape(4,4).T
    M=np.eye(4);x,y,z,w=nd.get('rotation',[0,0,0,1]);s=nd.get('scale',[1,1,1])
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    M[:3,:3]=R*np.array(s);M[:3,3]=nd.get('translation',[0,0,0]);return M
meshes=[]
def walk(i,P):
    nd=J['nodes'][i];M=P@mat(nd)
    if 'mesh' in nd: meshes.append((J['meshes'][nd['mesh']],M))
    for c in nd.get('children',[]):walk(c,M)
for r in J['scenes'][0]['nodes']:walk(r,np.eye(4))
people=[]
for m,M in meshes:
    for p in m['primitives']:
        P=acc(p['attributes']['POSITION']).astype(float);P=P@M[:3,:3].T+M[:3,3];uv=acc(p['attributes']['TEXCOORD_0']).astype(float)
        I=acc(p['indices']).ravel().astype(int) if 'indices' in p else np.arange(len(P));T=I.reshape(-1,3)
        C=img[np.clip((np.mod(uv[:,1],1)*H).astype(int),0,H-1),np.clip((np.mod(uv[:,0],1)*W).astype(int),0,W-1)]
        _,w=np.unique(np.round(P,4),axis=0,return_inverse=True);w=w.ravel();par=np.arange(w.max()+1)
        def find(a):
            while par[a]!=a: par[a]=par[par[a]];a=par[a]
            return a
        for a,b,c in w[T]:
            ra=find(a)
            for o in (b,c):
                ro=find(o)
                if ro!=ra: par[ro]=ra
        comp=np.array([find(a) for a in w[T[:,0]]])
        boxes=[[P[T[comp==k]].reshape(-1,3).min(0),P[T[comp==k]].reshape(-1,3).max(0),[k]] for k in np.unique(comp)]
        # parts of one body (head, hands, bag) sit over or inside each other on the floor plan
        done=False
        while not done:
            done=True;boxes.sort(key=lambda b:b[0][0])
            for i in range(len(boxes)):
                a=boxes[i]
                if a is None: continue
                for j in range(i+1,len(boxes)):
                    b=boxes[j]
                    if b is None: continue
                    if b[0][0]>a[1][0]+.02: break
                    if b[0][2]<=a[1][2]+.02 and b[1][2]>=a[0][2]-.02:
                        a[0]=np.minimum(a[0],b[0]);a[1]=np.maximum(a[1],b[1]);a[2]+=b[2];boxes[j]=None;done=False
            boxes=[b for b in boxes if b is not None]
        for lo,hi,ks in boxes:
            t=T[np.isin(comp,ks)];people.append((P,C,t,lo,hi,m.get('name','')))
print(len(people),'bodies')
def pick(pred,count,seed):
    l=[q for q in people if pred(q[5].lower(),q[4]-q[3])];r=np.random.default_rng(seed);r.shuffle(l);out=[];seen={}
    for q in l:
        key=q[5]
        if seen.get(key,0)>=3: continue
        seen[key]=seen.get(key,0)+1;out.append(q)
        if len(out)==count: break
    return out,len(l)
def stand(name,d): return 'sitting' not in name and 'walking' not in name and 1.5<d[1]<2.05 and d[0]<1.0 and d[2]<1.0
chosen,have=pick(stand,21,7);print('standing to choose from',have,'chosen',[q[5] for q in chosen])
chosen[17]=people[451]  # was the man in the black suit: he and the mechanic only exist as Vince and Nina now (tools/career/cast.py)
out=bytearray(struct.pack('<I',len(chosen)))
for P,C,t,lo,hi,name in chosen:
    used,inv=np.unique(t.ravel(),return_inverse=True);V=P[used].copy();V-=[(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]
    Q=np.concatenate([np.round(V*1000).astype(np.int16),C[used].astype(np.int16)],1)
    U,inv2=np.unique(Q,axis=0,return_inverse=True);tri=inv2.ravel()[inv].reshape(-1,3).astype(np.uint16)
    out+=struct.pack('<II',len(U),len(tri));out+=U[:,:3].astype('<i2').tobytes();out+=U[:,3:].astype(np.uint8).tobytes()
    out+=b'\0'*(len(out)&1);out+=tri.astype('<u2').tobytes();out+=b'\0'*(-len(out)%4)
    print(name[:50],len(U),len(tri),np.round(hi-lo,2))
open(sys.argv[3],'wb').write(out);print(len(out),'bytes')
