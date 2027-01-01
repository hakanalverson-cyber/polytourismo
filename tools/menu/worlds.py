# Cuts a few diorama tiles out of Hakan's "Low Poly Worlds" pack to use as main menu sets.
# usage: python3 -I worlds.py <pack.glb> <out.bin>     (the pack is bought: keep it and the output out of the repo)
import sys,os,json,struct,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import pack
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
# name, column and row of the tile on the pack's 30 unit grid
TILES=[('lavarail',-2,-2),('pier',-1,-2),('lighthouse',0,-2),('trenches',-2,-1),('airfield',-1,-1),('beach',0,-1),('depot',1,-1),
 ('fort',-2,0),('road',-1,0),('dinos',0,0),('farm',1,0),('moon',2,0),('village',-1,1),('pumpkins',0,1),('camp',1,1),('castle',2,1),('canyon',0,2),('oasis',1,2),('arctic',2,2)]
K=2.0;RES=.25;SPAN=12.0;N=int(2*SPAN/RES)
def raster(t,col):
    """tallest point and its colour per cell, seen from above"""
    top=np.full((N,N),-1e9);cc=np.zeros((N,N,3),np.uint8)
    e=np.max(np.ptp(t[:,:,[0,2]],axis=1),axis=1);q=np.clip(np.ceil(e/RES*1.4).astype(int),1,96)
    for qq in np.unique(q):
        sel=q==qq;u,w=np.meshgrid(np.arange(qq+1),np.arange(qq+1));m=(u+w)<=qq;b=np.stack([u[m]/qq,w[m]/qq,1-u[m]/qq-w[m]/qq],1)
        P=np.einsum('kj,nji->nki',b,t[sel]).reshape(-1,3);C=np.repeat(col[sel],len(b),0)
        i=((P[:,0]+SPAN)/RES).astype(int);j=((P[:,2]+SPAN)/RES).astype(int);ok=(i>=0)&(j>=0)&(i<N)&(j<N);i,j,y,C=i[ok],j[ok],P[ok,1],C[ok]
        o=np.argsort(y);i,j,y,C=i[o],j[o],y[o],C[o];hi=y>top[j,i];top[j[hi],i[hi]]=y[hi];cc[j[hi],i[hi]]=C[hi]
    return top,cc
def parts(t):
    _,w=np.unique(np.round(t.reshape(-1,3),3),axis=0,return_inverse=True);w=w.ravel().reshape(-1,3);par=np.arange(w.max()+1)
    def find(a):
        while par[a]!=a: par[a]=par[par[a]];a=par[a]
        return a
    for a,b,d in w:
        ra=find(a)
        for o in (b,d):
            ro=find(o)
            if ro!=ra: par[ro]=ra
    comp=np.array([find(a) for a in w[:,0]]);order=np.argsort(comp,kind='stable');cut=np.flatnonzero(np.diff(comp[order]))+1
    return np.split(order,cut)
def cells(x0,x1,z0,z1): return (slice(max(0,int((z0+SPAN)/RES)),min(N,int((z1+SPAN)/RES))),slice(max(0,int((x0+SPAN)/RES)),min(N,int((x1+SPAN)/RES))))
def standing(t,keep):
    """taking loose things away must not leave others hanging: what does not reach the ground through something it touches goes too"""
    ids=[q[keep[q]] for q in pl];ids=[q for q in ids if len(q)]
    lo=np.array([t[q].reshape(-1,3).min(0) for q in ids]);hi=np.array([t[q].reshape(-1,3).max(0) for q in ids])
    up=lo[:,1]<=.12;front=np.flatnonzero(up)
    while len(front):
        rest=np.flatnonzero(~up)
        if not len(rest): break
        touch=((lo[rest][:,None]<=hi[front][None]+.06)&(hi[rest][:,None]>=lo[front][None]-.06)).all(2).any(1)
        front=rest[touch];up[front]=True
    out=np.ones(len(t),bool)
    for q,ok in zip(ids,up):
        if not ok: out[q]=False
    return out
blocks=[]

for name,gc,gr in TILES:
    cx,cz=gc*30,gr*30
    sel=(np.abs(mid[:,0]-cx)<13)&(np.abs(mid[:,2]-cz)<13)
    t0=T[sel].copy();c=C[sel];t0-=[cx,0,cz];t0=t0[:];low=t0[:,:,1].min(1)>-6;t0,c=t0[low],c[low]
    pl=parts(t0);box=[(t0[q].reshape(-1,3).min(0),t0[q].reshape(-1,3).max(0)) for q in pl]
    small=np.zeros(len(t0),bool)
    for q,(lo,hi) in zip(pl,box):
        if max(hi[0]-lo[0],hi[2]-lo[2])<5: small[q]=True
    cand=[]
    for rot in range(4):
        t=t0.copy()
        for _ in range(rot): t=np.stack([-t[...,2],t[...,1],t[...,0]],-1)
        nr=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);ar=np.linalg.norm(nr,axis=1)/2;up=np.abs(nr[:,1])/(2*ar+1e-9)>.9
        top,cc=raster(t,c);btop,bcc=raster(t[~small],c[~small])
        h={}
        for y,a in zip(np.round(t[up,:,1].mean(1),1),ar[up]): h[y]=h.get(y,0)+a
        for gy in sorted(h,key=h.get,reverse=True)[:4]:
            flat=(btop>gy-.25)&(btop<gy+.12)
            water=(bcc[...,2].astype(int)>bcc[...,0].astype(int)+35)&(bcc[...,2]>90)
            hot=(bcc[...,0]>200)&(bcc[...,2]<80)&(bcc[...,1]>190)   # the lava
            good=flat&~water&~hot;high=np.clip(np.where(btop<-1e8,0,btop-gy),0,8)
            for dx in np.arange(-5,5.1,1.0):
                for dz in np.arange(-7,3.1,.5):
                    park=cells(-3.2-dx,3.4-dx,-2.4-dz,1.6-dz);lens=cells(-2.6-dx,2.6-dx,1.6-dz,6-dz);back=cells(-8-dx,8-dx,-11-dz,-2.6-dz)
                    if min(good[park].size,lens[0].stop-lens[0].start)<=0: continue
                    g1=good[park].mean()*(good[park].size/(26.4*16));g2=(flat[lens]|(high[lens]<.6)).mean() if high[lens].size else 0
                    interest=min(1.6,high[back].mean()) if high[back].size else 0
                    score=g1*12+g2*5+interest*2.5-abs(dx)*.08-abs(dz+3)*.06
                    cand.append((score,rot,gy,dx,dz,g1,g2,interest))
    cand.sort(key=lambda v:-v[0])
    # walk down the best places until one has room for all four cars
    def place(score,rot,gy,dx,dz,g1,g2,interest):
        t=t0.copy()
        for _ in range(rot): t=np.stack([-t[...,2],t[...,1],t[...,0]],-1)
        t+=[dx,-gy,dz];keep=np.ones(len(t),bool)
        for q in pl:
            v=t[q].reshape(-1,3);lo,hi=v.min(0),v.max(0)
            if hi[1]>.04 and max(hi[0]-lo[0],hi[2]-lo[2])<7 and lo[0]<3.6 and hi[0]>-3.4 and lo[2]<6 and hi[2]>-2.4: keep[q]=False
        keep&=standing(t,keep)
        if name=='airfield': keep&=~((t[:,:,1].mean(1)>.5)&(c[:,0]>190)&(c[:,1]>150)&(c[:,2]<90))   # the yellow rails that hang over the deck
        if name=='beach':   # the white net frame loses its footing when the ground in front of it is cleared
            for q in pl:
                if t[q,:,1].max()>1.0 and (c[q].min(1)>185).mean()>.6: keep[q]=False
        t=t[keep]*K;c2=c[keep];flags,top,cc=pack.check(t,c2)
        # the cars stand on what is really under them, not a hand's width over it
        h=np.concatenate([pack.at(top,*pack.box(x,z,y)).ravel() for x,z,y in pack.SHOTS[0]['cars']+pack.SHOTS[1]['cars']]);h=h[(h>-.7)&(h<.22)]
        if len(h) and abs(np.median(h))>.03: t[...,1]-=np.median(h);flags,top,cc=pack.check(t,c2)
        return flags,top,cc,t,c2,dx,dz
    got=None;tried=0;used=[]
    for v in cand:
        if any(v[1]==u[1] and abs(v[2]-u[2])<.05 and abs(v[3]-u[3])<1.5 and abs(v[4]-u[4])<1 for u in used): continue
        used.append(v);r=place(*v);n=bin(r[0]).count('1')+(.5 if r[0]&1 and r[0]&4 else 0)
        if got is None or n>got[0]: got=(n,r)
        tried+=1
        if r[0]==15 or tried>=70: break
    flags,top,cc,t,c2,dx,dz=got[1]
    # the ground round the tile takes the colour underfoot where the cars stand
    gx,gz=np.meshgrid(np.linspace(-5,5,51),np.linspace(-4,3,36));hh=pack.at(top,gx,gz);ok=(hh>-.7)&(hh<.22);g=pack.at(cc,gx,gz)[ok]
    u,cnt=np.unique(g,axis=0,return_counts=True) if len(g) else (np.array([[90,90,90]]),np.array([1]));ground=u[cnt.argmax()]
    if not flags&5: print(f'{name:10} left out: no clear room for a car');continue
    people=pack.spots(top,cc,len(blocks)+3)
    blocks.append(pack.block(name,t,c2,ground,flags,people,(dx*K,dz*K,10.15*K)))
    print(f'{name:10} tris {len(t):6} cars {flags:04b} people {len(people)} ground {ground}')
open(sys.argv[2],'wb').write(struct.pack('<I',len(blocks))+b''.join(blocks));print(len(blocks),'scenes')
