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
            g=smooth(sp[j]-.05,sp[j]+.05,y) if j<4 else smooth(sp[j]-.02,sp[j]+.02,y);b*=1-g;b[j]+=g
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
    hd=H['hair'](col,cen)                                    # hair and beard move with the head
    tw[hd]=0;tw[hd,:,6]=1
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
        return np.array(t),np.array(cl,float),b
    return make(q,dict(neck=1.43,arm=(.19,.43,.68),shx=.155,shy=1.37,hair=lambda col,c:(c[:,1]>1.47)|((c[:,1]>1.40)&(c[:,2]<-.06)&(col[:,0]<125)&(col[:,0]>55))),paint,extra)
def vince():
    q=body((.508,1.763),1552,np.array([112,57,8]))
    def paint(col,c,D,J):
        col=col.copy();suit=(col.max(1)<32);tie=(col[:,0]>90)&(col[:,1]<30);hair=(c[:,1]>1.42)&(col[:,0]<135)&(col[:,2]<40)&~suit&~tie;shoe=(c[:,1]<.12)&(col[:,0]>35)
        tint(col,suit,(33,37,50),.55);tint(col,tie,(214,168,72),.4);tint(col,hair,(74,40,20),.9);tint(col,shoe,(36,22,16),.5);tint(col,(col.min(1)>150)&(col[:,0]>col[:,2]+8)&(D>=0)&~((np.abs(c[:,0])<.06)&(c[:,1]<1.46)),(232,176,142),.9)
        tint(col,(np.abs(c[:,1]-J['handL'][1]-.03)<.011)&(c[:,0]>.15)&(D<.3),(226,182,84),.2)
        return col,np.ones(len(c),bool)
    def extra(J,pos,c):
        f=pos.reshape(-1,3);ey=H_EYE;m=(np.abs(f[:,1]-ey)<.02)&(np.abs(f[:,0])<.045);z=f[m][:,2].max()-.012;t=[];cl=[]
        for bx,cc in((box(-.062,-.008,ey-.017,ey+.014,z,z+.016),(14,15,18)),(box(.008,.062,ey-.017,ey+.014,z,z+.016),(14,15,18)),(box(-.01,.01,ey+.002,ey+.012,z+.002,z+.014),(40,42,48)),(box(-.071,-.06,ey+.0,ey+.012,z-.10,z+.014),(40,42,48)),(box(.06,.071,ey+.0,ey+.012,z-.10,z+.014),(40,42,48))):t+=bx;cl+=[cc]*12
        return np.array(t),np.array(cl,float),['spine006']*len(t)
    return make(q,dict(neck=1.47,arm=(.19,.44,.70),shx=.17,shy=1.42,hair=lambda col,c:(c[:,1]>1.52)|((c[:,1]>1.42)&(col[:,0]>40)&(col[:,0]<135)&(col[:,2]<40)&(col[:,1]>22)&(c[:,2]>0))),paint,extra)
H_EYE=1.655
out=[];hdr=[]
for n,(h,pos,col,si,sw) in(('red',nina()),('vin',vince())):
    N=len(pos);h.update(k=n,n=N);hdr.append(h);out.append(np.round(pos*10000).astype('<i2').tobytes()+np.round(col).astype('u1').tobytes()+b'\0'*((N*3)&1)+si.astype('u1').tobytes()+np.round(sw*255).astype('u1').tobytes());print(n,N,{k:v for k,v in h['j'].items()})
h=json.dumps(dict(b=BN,c=hdr)).encode();h+=b' '*(-len(h)%4);open(OUT,'wb').write(struct.pack('<I',len(h))+h+b''.join(out));print(os.path.getsize(OUT),'bytes')
