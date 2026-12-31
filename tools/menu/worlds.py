# Cuts a few diorama tiles out of Hakan's "Low Poly Worlds" pack to use as main menu sets.
# usage: python3 -I worlds.py <pack.glb> <out.bin>     (the pack is bought: keep it and the output out of the repo)
import sys,json,struct,numpy as np
f=open(sys.argv[1],'rb').read();n=struct.unpack('<I',f[12:16])[0];J=json.loads(f[20:20+n]);BIN=f[28+n:]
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
tris=[];cols=[]
def walk(i,P):
    nd=J['nodes'][i];M=P@mat(nd)
    if 'mesh' in nd:
        for p in J['meshes'][nd['mesh']]['primitives']:
            V=acc(p['attributes']['POSITION']).astype(float)@M[:3,:3].T+M[:3,3]
            I=acc(p['indices']).ravel().astype(int) if 'indices' in p else np.arange(len(V))
            m=J['materials'][p['material']] if 'material' in p else {}
            c=np.array(m.get('pbrMetallicRoughness',{}).get('baseColorFactor',[.8,.8,.8,1])[:3])
            tris.append(V[I].reshape(-1,3,3));cols.append(np.tile(np.round(255*np.power(c,1/2.2)).astype(np.uint8),(len(I)//3,1)))
    for c in nd.get('children',[]):walk(c,M)
for r in J['scenes'][0]['nodes']:walk(r,np.eye(4))
T=np.concatenate(tris);C=np.concatenate(cols);mid=T.mean(1)
# name, tile centre x,z in the pack, quarter turns, shift back (pack units)
TILES=[('depot',30,-30,0,-3.5),('road',-30,0,1,-7.5),('beach',0,-30,0,-2),('camp',30,30,0,-3.5)]
K=2.0;out=bytearray(struct.pack('<I',len(TILES)))
for name,cx,cz,rot,dz in TILES:
    sel=(np.abs(mid[:,0]-cx)<13)&(np.abs(mid[:,2]-cz)<13)
    t=T[sel].copy();c=C[sel];t-=[cx,0,cz]
    for _ in range(rot): t=np.stack([-t[...,2],t[...,1],t[...,0]],-1)
    nr=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);ar=np.linalg.norm(nr,axis=1)/2;up=nr[:,1]/(2*ar+1e-9)>.9
    hist={}
    for y,a in zip(np.round(t[up,:,1].mean(1),2),ar[up]): hist[y]=hist.get(y,0)+a
    gy=max(hist,key=hist.get)
    if name=='camp':   # the grass is the floor here, the biggest flat face is the river bed far below it
        gr=up&(c[:,1].astype(int)>c[:,0].astype(int)+15);h={}
        for y,a in zip(np.round(t[gr,:,1].mean(1),2),ar[gr]): h[y]=h.get(y,0)+a
        gy=max(h,key=h.get)
    t[...,1]-=gy;t[...,2]+=dz
    # the car park: small things standing where the cars and the lens go are taken away
    _,w=np.unique(np.round(t.reshape(-1,3),3),axis=0,return_inverse=True);w=w.ravel().reshape(-1,3);par=np.arange(w.max()+1)
    def find(a):
        while par[a]!=a: par[a]=par[par[a]];a=par[a]
        return a
    for a,b,d in w:
        ra=find(a)
        for o in (b,d):
            ro=find(o)
            if ro!=ra: par[ro]=ra
    comp=np.array([find(a) for a in w[:,0]]);keep=np.ones(len(t),bool)
    for k in np.unique(comp):
        q=np.where(comp==k)[0];v=t[q].reshape(-1,3);lo,hi=v.min(0),v.max(0)
        if hi[1]>.04 and max(hi[0]-lo[0],hi[2]-lo[2])<7 and lo[0]<6 and hi[0]>-6 and lo[2]<9 and hi[2]>-1.6: keep[q]=False
        if lo[1]<-6: keep[q]=False
    t=t[keep]*K;c=c[keep]
    g=c[up[keep]&(np.abs(t[:,:,1].mean(1))<.1)];u,cnt=np.unique(g,axis=0,return_counts=True);ground=u[cnt.argmax()] if len(u) else np.array([90,90,90])
    if name=='beach': ground=np.array([214,170,120])   # the sand, not the white surf line
    Q=np.concatenate([np.round(t.reshape(-1,3)*400).astype(np.int16),np.repeat(c,3,0).astype(np.int16)],1)
    U,inv=np.unique(Q,axis=0,return_inverse=True);assert len(U)<65536;tri=inv.ravel().astype('<u2')
    out+=struct.pack('<II3Bx',len(U),len(t),*[int(x) for x in ground]);out+=U[:,:3].astype('<i2').tobytes();out+=U[:,3:].astype(np.uint8).tobytes()
    out+=b'\0'*(len(out)&1);out+=tri.tobytes();out+=b'\0'*(-len(out)%4)
    print(name,'tris',len(t),'verts',len(U),'ground',ground,'ymax',round(float(t[...,1].max()),1))
open(sys.argv[2],'wb').write(out);print(len(out),'bytes')
