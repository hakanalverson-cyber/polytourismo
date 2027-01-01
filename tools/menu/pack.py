# Shared by worlds.py and city.py: checks that nothing in a scene clashes with the cars, the lens or the people, and writes the scene.
import struct,numpy as np
SPAN,RES=26.0,.2;N=int(2*SPAN/RES)
# the two menu shots, exactly as cinema.js places them: cars (x,z,yaw in degrees) and the camera at the start and end of the move
SHOTS=[{'cars':[(0,.8,-30),(.6,-5,-30)],'cam':[(3.6,2,9.6),(2.4,2.3,10)]},{'cars':[(0,.8,30),(-.6,-5,30)],'cam':[(-3.6,2,9.6),(-2.4,2.3,10)]}]
def heights(t,c):
    top=np.full((N,N),-1e9);cc=np.zeros((N,N,3),np.uint8)
    e=np.max(np.ptp(t[:,:,[0,2]],axis=1),axis=1);q=np.clip(np.ceil(e/RES*1.4).astype(int),1,160)
    for qq in np.unique(q):
        sel=np.flatnonzero(q==qq);u,w=np.meshgrid(np.arange(qq+1),np.arange(qq+1));m=(u+w)<=qq;b=np.stack([u[m]/qq,w[m]/qq,1-u[m]/qq-w[m]/qq],1)
        for s0 in range(0,len(sel),max(1,200000//len(b))):
            s=sel[s0:s0+max(1,200000//len(b))];P=np.einsum('kj,nji->nki',b,t[s]).reshape(-1,3);C=np.repeat(c[s],len(b),0)
            i=((P[:,0]+SPAN)/RES).astype(int);j=((P[:,2]+SPAN)/RES).astype(int);ok=(i>=0)&(j>=0)&(i<N)&(j<N);i,j,y,C=i[ok],j[ok],P[ok,1],C[ok]
            o=np.argsort(y);i,j,y,C=i[o],j[o],y[o],C[o];hi=y>top[j,i];top[j[hi],i[hi]]=y[hi];cc[j[hi],i[hi]]=C[hi]
    return top,cc
def at(g,x,z):
    i=np.clip(((np.asarray(x)+SPAN)/RES).astype(int),0,N-1);j=np.clip(((np.asarray(z)+SPAN)/RES).astype(int),0,N-1);return g[j,i]
def box(x,z,yaw,l=5.1,w=2.4):
    u,v=np.meshgrid(np.linspace(-w/2,w/2,13),np.linspace(-l/2,l/2,27));a=np.radians(yaw)
    return x+u*np.cos(a)+v*np.sin(a), z-u*np.sin(a)+v*np.cos(a)
def water(cc): return (cc[...,2].astype(int)>cc[...,0].astype(int)+35)&(cc[...,2]>90)
def hot(cc): return (cc[...,0]>200)&(cc[...,2]<80)&(cc[...,1]>190)
def check(t,c):
    """flags: bit 0/1 the first shot's hero and second car have room and are in view, bit 2/3 the same for the mirrored shot"""
    top,cc=heights(t,c);flags=0;solid=(top>.22)|((water(cc)|hot(cc))&(top<.6))|(top<-.7)
    for s,shot in enumerate(SHOTS):
        for k,(x,z,yaw) in enumerate(shot['cars']):
            bx,bz=box(x,z,yaw);clash=at(solid,bx,bz).mean()
            seen=True
            for cam in shot['cam']:
                f=np.linspace(0,.9,80)
                for hy in (.9,1.2):
                    hidden=at(top,cam[0]+(x-cam[0])*f,cam[2]+(z-cam[2])*f)>cam[1]+(hy-cam[1])*f
                    if hidden.any(): seen=False
            if clash<.01 and seen: flags|=1<<(s*2+k)
    return flags,top,cc
def spots(top,cc,seed,want=5):
    """places for people: flat dry ground behind the cars, nothing within arm's reach"""
    r=np.random.default_rng(seed);out=[]
    for _ in range(900):
        if len(out)>=want: break
        x=r.uniform(-11,11);z=r.uniform(-13.5,-9)
        gx,gz=np.meshgrid(np.linspace(-.7,.7,7),np.linspace(-.7,.7,7));h=at(top,x+gx,z+gz);col=at(cc,x+gx,z+gz)
        if h.max()<.18 and h.min()>-.25 and not water(col).any() and not hot(col).any() and all((x-a)**2+(z-b)**2>5 for a,b,_ in out):
            out.append((x,z,r.uniform(-.9,.9)))
    return out
def block(name,t,c,ground,flags,people,hole):
    Q=np.concatenate([np.clip(np.round(t.reshape(-1,3)*400),-32767,32767).astype(np.int16),np.repeat(c,3,0).astype(np.int16)],1)
    U,inv=np.unique(Q,axis=0,return_inverse=True);tri=inv.ravel().astype('<u4' if len(U)>65535 else '<u2')
    out=bytearray(struct.pack('<B',len(name))+name.encode());out+=b'\0'*(-len(out)%4)
    out+=struct.pack('<II3BB3fI',len(U),len(t),*[int(x) for x in ground],flags,*hole,len(people))
    for p in people: out+=struct.pack('<3f',*p)
    out+=U[:,:3].astype('<i2').tobytes();out+=U[:,3:].astype(np.uint8).tobytes();out+=b'\0'*(-len(out)%4);out+=tri.tobytes();out+=b'\0'*(-len(out)%4)
    return bytes(out)
