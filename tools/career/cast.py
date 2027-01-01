# Nina and Vince for the career garage, out of Hakan's "500 Posed People" pack: one body each, given their own clothes, a skeleton and
# skin weights, so the garage's own animations move them.
# usage: python3 -I cast.py <pack.glb> <palette.png> <out.bin>     (the pack is bought: keep it and the output out of the repo)
import sys,json,struct,heapq,os,numpy as np
OUT=sys.argv[3];SRC=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../menu/people.py')).read().split('def pick(')[0]
exec(SRC)                                                    # gives `people`: (P,C,tris,lo,hi,name) for every body in the pack
def body(x0,tri,hair):                                       # found by its size, number of triangles and hair colour
    for q in people:
        P,C,t,lo,hi,_=q;d=hi-lo
        if len(t)==tri and abs(d[1]-x0[1])<.004 and abs(d[0]-x0[0])<.004:
            if hair is None or (np.abs(C[t].reshape(-1,3).astype(int)-hair).sum(1)<6).any(): return q
    raise SystemExit('body not found %s'%x0)
def smooth(a,b,x): q=np.clip((x-a)/(b-a),0,1);return q*q*(3-2*q)
BN=['spine','spine001','spine002','spine003','spine004','spine005','spine006']+[b+s for s in 'LR' for b in('shoulder','upper_arm','forearm','hand','thigh','shin','foot')]
PAR={'spine001':'spine','spine002':'spine001','spine003':'spine002','spine004':'spine003','spine005':'spine004','spine006':'spine005'}
for s in 'LR':PAR.update({'shoulder'+s:'spine003','upper_arm'+s:'shoulder'+s,'forearm'+s:'upper_arm'+s,'hand'+s:'forearm'+s,'thigh'+s:'spine','shin'+s:'thigh'+s,'foot'+s:'shin'+s})
def make(q,H,paint,extra):
    P,C,t,lo,hi,_=q;ctr=(lo+hi)/2;V=(P[t]-[ctr[0],lo[1],ctr[2]]).reshape(-1,3);col=C[t[:,0]].astype(float)
    U,w=np.unique(np.round(V,4),axis=0,return_inverse=True);T=w.ravel().reshape(-1,3);h=hi[1]-lo[1]
    nb=[set() for _ in U]
    for a,b,c in T: nb[a]|={b,c};nb[b]|={a,c};nb[c]|={a,b}
    k=h/1.72;J={}
    for i,y in zip(range(7),[.93,1.05,1.17,1.29,H['neck'],H['neck']+.04,H['neck']+.08]):
        m=(np.abs(U[:,1]-y*(k if i<4 else 1))<.05)&(np.abs(U[:,0])<.14);J[BN[i]]=np.array([0,y*(k if i<4 else 1),U[m][:,2].mean() if m.any() else 0])
    geo={};sk=np.zeros(len(U),bool);sk[T[(col[:,0]>190)&(col[:,1]>110)].ravel()]=1
    for s,sg in(('L',1),('R',-1)):
        m=np.where((U[:,0]*sg>.1)&(U[:,1]>.6)&(U[:,1]<1.0)&sk)[0];tip=m[np.argmin(U[m,1])]
        D=np.full(len(U),9.);D[tip]=0;hq=[(0,tip)]
        while hq:
            d,a=heapq.heappop(hq)
            if d>D[a]: continue
            for b in nb[a]:
                e=d+np.linalg.norm(U[a]-U[b])
                if e<D[b]: D[b]=e;heapq.heappush(hq,(e,b))
        geo[s]=D;ring=lambda d,r=.03:U[np.abs(D-d)<r].mean(0)
        J['hand'+s]=ring(H['arm'][0]);J['forearm'+s]=ring(H['arm'][1]);a=ring(H['arm'][2]-.04);J['upper_arm'+s]=np.array([sg*H['shx'],H['shy'],a[2]]);J['shoulder'+s]=np.array([sg*.05,H['shy']+.01,a[2]])
        leg=(U[:,0]*sg>0)&(D>H['arm'][2]);lr=lambda y:U[leg&(np.abs(U[:,1]-y)<.05)].mean(0)
        J['thigh'+s]=np.array([sg*.09,.9*k,lr(.86*k)[2]]);J['shin'+s]=lr(.48*k);J['foot'+s]=lr(.13*k)
    W=np.zeros((len(U),len(BN)));ix={b:i for i,b in enumerate(BN)}
    sp=[J[b][1] for b in BN[:7]]
    for i,(x,y,z) in enumerate(U):
        v=W[i];s='L' if x>=0 else 'R';D=geo[s][i];a0,a1,a2=H['arm']
        # body by height
        b=np.zeros(7);b[0]=1
        for j in range(1,7):
            g=smooth(sp[j]-.05,sp[j]+.05,y) if j<4 else smooth(sp[j]-.03,sp[j]+.01,y+.6*(z-J['spine006'][2]));b*=1-g;b[j]+=g   # the jaw slopes: chin and ears belong to the head
        v[:7]=b;low=1-smooth(.80*k,.96*k,y)
        # the middle of the seat belongs to both legs
        sh=smooth(-.05,.05,x) if y>.72*k else float(x>0)
        for q_,f in(('L',sh),('R',1-sh)):
            kn=1-smooth(J['shin'+q_][1]-.05,J['shin'+q_][1]+.05,y);an=1-smooth(J['foot'+q_][1]-.03,J['foot'+q_][1]+.02,y)
            v[ix['thigh'+q_]]+=low*f*(1-kn);v[ix['shin'+q_]]+=low*f*kn*(1-an);v[ix['foot'+q_]]+=low*f*kn*an
        v[:7]*=1-low
        arm=1-smooth(a2-.05,a2+.06,D)
        if arm>0 and y>.6:
            ha=1-smooth(a0-.03,a0+.02,D);fo=1-smooth(a1-.05,a1+.05,D);v*=1-arm;v[ix['hand'+s]]+=arm*ha;v[ix['forearm'+s]]+=arm*(1-ha)*fo;v[ix['upper_arm'+s]]+=arm*(1-ha)*(1-fo)
        elif D<a2+.2 and y>J['upper_arm'+s][1]-.06 and y<sp[4]: f=.5*(1-smooth(a2,a2+.2,D));v*=1-f;v[ix['shoulder'+s]]+=f
    pos=U[T];tw=W[T];cen=pos.mean(1);armD=np.where(cen[:,0]>=0,geo['L'][T].mean(1),geo['R'][T].mean(1))
    hd=H['hair'](col,cen)                                    # hair and beard move with the head, and so does the skin they are sewn to
    hv=np.unique(T[hd]);W[hv]=0;W[hv,6]=1;tw=W[T]
    col,keep=paint(col,cen,armD,J);pos=pos[keep];tw=tw[keep];col=col[keep]
    ep,ec,eb=extra(J,pos,cen[keep])
    if len(ep): x=np.zeros((len(ep),3,len(BN)));x[np.arange(len(ep)),:,[ix[b] for b in eb]]=1;pos=np.concatenate([pos,ep]);col=np.concatenate([col,ec]);tw=np.concatenate([tw,x])
    o=np.argsort(-tw,axis=2)[:,:,:3];ww=np.take_along_axis(tw,o,2);ww/=ww.sum(2,keepdims=True)
    return dict(h=float(h),j={b:[round(float(x),4) for x in J[b]] for b in BN},p=PAR),pos,np.clip(col,0,255),o,ww
def tint(col,m,rgb,keep=.5):                                 # new colour, with a part of the old light and dark kept
    l=col[m].mean(1);l=l/max(1,l.mean());col[m]=np.array(rgb)[None]*(1+(np.clip(l,.5,1.6)-1)*keep)[:,None]
def box(x0,x1,y0,y1,z0,z1): 
    c=np.array([[x,y,z] for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)],float);f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)];return [[c[a],c[b],c[d]] for q in f for a,b,d in((q[0],q[1],q[2]),(q[0],q[2],q[3]))]
def prism(prof,x0,x1,tx=1.):                                 # a side profile [(z,y)] drawn out sideways; tx narrows the top
    ym=max(p[1] for p in prof);n=len(prof);xc=(x0+x1)/2;hw=(x1-x0)/2
    pt=lambda s,p:np.array([xc+s*hw*(1-(1-tx)*p[1]/ym),p[1],p[0]]);t=[]
    for i in range(n):
        a,b=prof[i],prof[(i+1)%n];A,B,A2,B2=pt(-1,a),pt(-1,b),pt(1,a),pt(1,b);t+=[[A,A2,B2],[A,B2,B]]
    for i in range(1,n-1): t+=[[pt(1,prof[0]),pt(1,prof[i+1]),pt(1,prof[i])],[pt(-1,prof[0]),pt(-1,prof[i]),pt(-1,prof[i+1])]]
    return t
near=lambda col,c,d=40:np.abs(col-np.array(c)).sum(1)<d
def front(P3):                                               # how far forward the face is at (x,y)
    A,B,C=P3[:,0],P3[:,1],P3[:,2];d=(B[:,1]-C[:,1])*(A[:,0]-C[:,0])+(C[:,0]-B[:,0])*(A[:,1]-C[:,1]);d=np.where(np.abs(d)<1e-12,1e-12,d)
    def z(x,y):
        a=((B[:,1]-C[:,1])*(x-C[:,0])+(C[:,0]-B[:,0])*(y-C[:,1]))/d;b=((C[:,1]-A[:,1])*(x-C[:,0])+(A[:,0]-C[:,0])*(y-C[:,1]))/d;c=1-a-b
        m=(a>=-1e-6)&(b>=-1e-6)&(c>=-1e-6);return (a*A[:,2]+b*B[:,2]+c*C[:,2])[m].max() if m.any() else None
    return z
def strip(z,lo,up,x0,x1,off,n=8,m=2):                        # a patch on the face between two curves, lying on the skin
    G=[]
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;u=i/n;G.append([np.array([x,y,(z(x,y) or 0)+off]) for y in(lo(u)+(up(u)-lo(u))*k/m for k in range(m+1))])
    t=[]
    for i in range(n):
        for k in range(m):
            a,b,c,d=G[i][k],G[i+1][k],G[i+1][k+1],G[i][k+1];t+=[[a,b,c],[a,c,d]]
    return t
def eye(z,cx,cy,side,iris,lash):                             # white, iris, pupil, a light in it, lashes. side: +1 the outer corner is at +x
    w,h=.0148,.0068;bow=lambda u:1-(2*u-1)**2
    O=lambda u:u if side>0 else 1-u                              # 0 at the nose, 1 at the outer corner
    up=lambda u:cy+h*bow(u)**.7+.0016*O(u);lo=lambda u:cy-h*.72*bow(u)**.8+.0016*O(u);t=[];c=[]
    def add(q,k): t.extend(q);c.extend([k]*len(q))
    add(strip(z,lo,up,cx-w,cx+w,.0012),(236,230,224))
    zi=max((z(cx+x,cy+y) or -9) for x in(-.006,0,.006) for y in(-.004,0,.004))+.0006
    def disc(r,off,k,dx=0,dy=0,n=12):
        p=[]
        for i in range(n):
            a=2*np.pi*i/n;x=cx+dx+r*np.cos(a);y=cy+.0008+dy+r*np.sin(a);u=(x-cx+w)/(2*w);p.append(np.array([x,min(max(y,lo(u)),up(u)),0]))
        m=np.array([cx+dx,cy+.0008+dy,0]);zc=zi
        for q in p+[m]: q[2]=zc+off
        add([[m,p[i],p[(i+1)%n]] for i in range(n)],k)
    disc(.0067,.0016,iris);disc(.0034,.0021,(16,14,16));disc(.0014,.0026,(250,250,250),.0021,.0023,6)
    add(strip(z,lambda u:up(u)-.0006,lambda u:up(u)+.0016+.0014*O(u),cx-w*1.04-(.003 if side<0 else 0),cx+w*1.04+(.003 if side>0 else 0),.0030,8,1),lash)
    return t,c
def brow(z,cx,cy,side,col,w=.0185,th=.0042,rise=.003):
    O=lambda u:u if side>0 else 1-u;mid=lambda u:cy+rise*np.sin(min(1,O(u)/.68)*np.pi/2)-.006*max(0,O(u)-.68)/.32;half=lambda u:th*.5*(1-.65*O(u)**2)
    t=strip(z,lambda u:mid(u)-half(u),lambda u:mid(u)+half(u),cx-w,cx+w,.0022,8,1);return t,[col]*len(t)
def nina():
    q=body((.504,1.71),1678,np.array([80,55,33]))
    def paint(col,c,D,J):
        skin=(col[:,0]>200)&(col[:,1]>120)&(c[:,1]>.3);hair=(c[:,1]>1.45)&(col[:,0]<125)&(col[:,0]>55);top=(col[:,2]>col[:,1]+18)&(c[:,1]>.9);leg=(c[:,1]<1.06)&(col.max(1)<40);col=col.copy()
        tint(col,hair,(126,46,22),.9);tint(col,top,(226,118,30),.35);tint(col,leg,(52,58,70),.5);tint(col,skin&(D<.2),(30,32,37),.3);tint(col,skin&(D>=.2),(236,178,142),.9)
        tint(col,(c[:,1]<.3)&(col[:,0]>110),(92,58,34),.2)
        tint(col,(c[:,1]>.985)&(c[:,1]<1.03)&leg,(112,72,38),.3)
        return col,~(c[:,1]<.115)
    def extra(J,pos,c):
        t=[];cl=[];b=[]
        for s,sg in(('L',1),('R',-1)):
            x,_,z=J['foot'+s];n=len(t);a=prism([(-.085+z,.0),(.165+z,.0),(.168+z,.028),(-.085+z,.028)],x-.05,x+.05);u=prism([(-.078+z,.026),(.16+z,.026),(.155+z,.07),(.10+z,.098),(.045+z,.115),(.042+z,.165),(-.058+z,.165),(-.072+z,.1)],x-.046,x+.046,.86)
            t+=a+u;cl+=[(24,22,22)]*len(a)+[(92,58,34)]*len(u);b+=['foot'+s]*(len(a)+len(u))
        # a spanner in her right hand, and a pouch on the belt
        h=J['handR'];x,y,z=h[0]-.005,h[1]-.085,h[2]+.03
        for bx,c_ in((box(x-.006,x+.006,y-.012,y+.012,z-.07,z+.12),(168,176,186)),(box(x-.009,x+.009,y-.03,y+.03,z+.12,z+.15),(186,194,204)),(box(x-.009,x+.009,y-.03,y-.012,z+.15,z+.175),(186,194,204)),(box(x-.009,x+.009,y+.012,y+.03,z+.15,z+.175),(186,194,204)),(box(x-.01,x+.01,y-.018,y+.018,z-.095,z-.065),(186,194,204))):t+=bx;cl+=[c_]*12;b+=['handR']*12
        hx=pos[(np.abs(c[:,1]-.96)<.05)&(np.abs(c[:,0])<.15)][:,:,0].max();bx=box(hx-.05,hx+.012,.9,.985,-.06,.03);t+=bx;cl+=[(112,72,38)]*12;b+=['spine']*12
        # her face: the pack has none
        z=front(pos[c[:,1]>1.45]);cx,ey=.0183,1.5805
        for s in(-1,1):
            for q,k in(eye(z,cx+s*.0325,ey,s,(70,112,84),(40,20,16)),brow(z,cx+s*.0345,ey+.0165,s,(104,40,20))): t+=q;cl+=k;b+=['spine006']*len(q)
        mx,my,mw=.0165,1.5262,.0235;bow=lambda u:1-abs(2*u-1)**1.8
        for lo,up,k in((lambda u:my-.0072*bow(u),lambda u:my-.0004,(200,104,92)),(lambda u:my+.0002,lambda u:my+.0046*bow(u)*(1-.25*np.exp(-((u-.5)/.09)**2)),(178,84,76))):
            q=strip(z,lo,up,mx-mw,mx+mw,.0016,10,1);t+=q;cl+=[k]*len(q);b+=['spine006']*len(q)
        return np.array(t),np.array(cl,float),b
    return make(q,dict(neck=1.43,arm=(.19,.43,.68),shx=.155,shy=1.37,hair=lambda col,c:(c[:,1]>1.47)|((c[:,1]>1.40)&(c[:,2]<-.06)&(col[:,0]<125)&(col[:,0]>55))),paint,extra)
def vince():
    q=body((.508,1.763),1552,np.array([112,57,8]))
    def paint(col,c,D,J):
        col=col.copy();side=(c[:,1]>1.5)&(col[:,0]>=134)&(col[:,2]<135)&(col[:,0]>col[:,1]+15);suit=(col.max(1)<32);tie=(col[:,0]>90)&(col[:,1]<30);hair=(c[:,1]>1.42)&(col[:,0]<135)&(col[:,2]<40)&~suit&~tie;shoe=(c[:,1]<.12)&(col[:,0]>35)
        tint(col,suit,(33,37,50),.55);tint(col,tie,(214,168,72),.4);tint(col,hair,(74,40,20),.9);tint(col,shoe,(36,22,16),.5);tint(col,(col.min(1)>150)&(col[:,0]>col[:,2]+8)&(D>=0)&~((np.abs(c[:,0])<.06)&(c[:,1]<1.46)),(232,176,142),.9)
        col[side]=(98,60,36)                                     # short sides
        tint(col,(np.abs(c[:,1]-J['handL'][1]-.03)<.011)&(c[:,0]>.15)&(D<.3),(226,182,84),.2)
        return col,np.ones(len(c),bool)
    def extra(J,pos,c):
        # sunglasses that follow the face: two lenses bent round it, a bridge, and arms back to the ears
        z=front(pos[c[:,1]>1.5]);cx,ey=.0190,H_EYE;t=[];cl=[]
        def add(q,k): t.extend(q);cl.extend([k]*len(q))
        for s in(-1,1): q,k=brow(z,cx+s*.039,ey+.0285,s,(58,30,15),.021,.0062,.002);t+=q;cl+=k
        zf=max(z(cx+x,ey+y) or -9 for x in np.linspace(-.02,.02,9) for y in(-.004,.004,.012,.018))+.0055
        K=max(0.,min((zf+.0005-(z(cx+s*x,ey+y) or -9))/x**2 for s in(-1,1) for x in(.04,.05,.06,.068) for y in(-.014,0,.014)));K=min(K,6.5)
        zz=lambda x:zf-K*(x-cx)**2
        def slab(lo,up,x0,x1,th,k,rim,n=8,lift=0.):
            F=[[np.array([x0+(x1-x0)*i/n,y(i/n),zz(x0+(x1-x0)*i/n)+lift]) for y in(lo,up)] for i in range(n+1)];d=np.array([0,0,-th])
            for i in range(n):
                a,b,c_,e=F[i][0],F[i+1][0],F[i+1][1],F[i][1];add([[a,b,c_],[a,c_,e]],k);add([[a+d,c_+d,b+d],[a+d,e+d,c_+d]],rim);add([[e,c_,c_+d],[e,c_+d,e+d],[a+d,b+d,b],[a+d,b,a]],rim)
            for p,o_ in((F[0],1),(F[n],0)):
                a,e=p;q=[[a,e,e+d],[a,e+d,a+d]];add(q if o_ else [[x[0],x[2],x[1]] for x in q],rim)
        dark,rim=(20,21,26),(34,35,41)
        for s in(-1,1):
            O=lambda u,s=s:u if s>0 else 1-u                         # 0 at the nose, 1 outside
            up=lambda u:ey+.0165+.0022*O(u);lo=lambda u:ey-.0165+.006*(1-min(1,O(u)/.22))**2+.008*max(0,(O(u)-.72)/.28)**2
            x0,x1=sorted((cx+s*.0095,cx+s*.0665));slab(lo,up,x0,x1,.0045,dark,rim)
            slab(lambda u:up(u)-.0042,up,x0,x1,.0045,rim,rim,8,.0012)                                       # the brow of the frame
            g0,g1=cx+s*.0395-.006,cx+s*.0395+.010;a=[np.array([x,y,zz(x)+.0006]) for x,y in((g0-.004,ey-.008),(g0+.0015,ey-.008),(g1+.0005,ey+.0085),(g1-.005,ey+.0085))];add([[a[0],a[1],a[2]],[a[0],a[2],a[3]]],(74,82,98))
            # the arm
            xo=cx+s*.0665;zo=zz(xo);w_=max(abs(p[0]-cx) for p in pos[(c[:,1]>ey-.02)&(c[:,1]<ey+.03)&(c[:,2]>-.03)&(c[:,2]<.03)].reshape(-1,3) if (p[0]-cx)*s>0)+.002;w_=min(w_,.088)
            A=[np.array([xo-s*.002,ey+.0085,zo]),np.array([xo+s*.002,ey+.0085,zo]),np.array([cx+s*(w_+.003),ey+.004,-.012]),np.array([cx+s*(w_-.001),ey+.004,-.012])];h_=np.array([0,.0075,0]);B=[p+h_ for p in A]
            q=[[A[0],A[2],A[1]],[A[0],A[3],A[2]],[B[0],B[1],B[2]],[B[0],B[2],B[3]],[A[1],A[2],B[2]],[A[1],B[2],B[1]],[A[3],A[0],B[0]],[A[3],B[0],B[3]],[A[0],A[1],B[1]],[A[0],B[1],B[0]]];add(q if s>0 else [[x[0],x[2],x[1]] for x in q],rim)
        slab(lambda u:ey+.0045,lambda u:ey+.0115,cx-.0105,cx+.0105,.004,rim,rim,2)
        return np.array(t),np.array(cl,float),['spine006']*len(t)
    return make(q,dict(neck=1.47,arm=(.19,.44,.70),shx=.17,shy=1.42,hair=lambda col,c:(c[:,1]>1.52)|((c[:,1]>1.42)&(col[:,0]>40)&(col[:,0]<135)&(col[:,2]<40)&(col[:,1]>22)&(c[:,2]>0))),paint,extra)
H_EYE=1.6355
out=[];hdr=[]
for n,(h,pos,col,si,sw) in(('red',nina()),('vin',vince())):
    N=len(pos);h.update(k=n,n=N);hdr.append(h);out.append(np.round(pos*10000).astype('<i2').tobytes()+np.round(col).astype('u1').tobytes()+b'\0'*((N*3)&1)+si.astype('u1').tobytes()+np.round(sw*255).astype('u1').tobytes());print(n,N,{k:v for k,v in h['j'].items()})
h=json.dumps(dict(b=BN,c=hdr)).encode();h+=b' '*(-len(h)%4);open(OUT,'wb').write(struct.pack('<I',len(h))+h+b''.join(out));print(os.path.getsize(OUT),'bytes')
