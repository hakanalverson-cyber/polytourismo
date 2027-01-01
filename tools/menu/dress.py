# Fills out the scenes made by worlds.py and city.py and gives each its own camera shots.
# usage: python3 -I dress.py <asset pack.glb> <menuworlds.bin> <menucity.bin> <out.bin>
# Scenery from the asset pack goes all round; every shot is refused if a car, the lens or a sightline would clash with anything.
import sys,os,struct,math,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
code=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'city.py')).read()
exec(code[:code.index('sys.path.insert')])          # the pieces of the asset pack, as city.py cuts them
def read(path):
    d=open(path,'rb').read();n=struct.unpack_from('<I',d)[0];o=4;out=[]
    pad=lambda o:o+(-o%4)
    for _ in range(n):
        ln=d[o];name=d[o+1:o+1+ln].decode();o=pad(o+1+ln)
        nv,nt=struct.unpack_from('<II',d,o);gc=tuple(d[o+8:o+11]);hole=struct.unpack_from('<3f',d,o+12);np_=struct.unpack_from('<I',d,o+24)[0];o+=28+12*np_
        pos=np.frombuffer(d,'<i2',nv*3,o).reshape(-1,3)/400;o+=nv*6;col=np.frombuffer(d,np.uint8,nv*3,o).reshape(-1,3);o=pad(o+nv*3)
        w=4 if nv>65535 else 2;idx=np.frombuffer(d,'<u%d'%w,nt*3,o).reshape(-1,3);o=pad(o+nt*3*w)
        out.append((name,pos[idx].copy(),col[idx[:,0]].copy(),gc,hole))
    return out
GREEN=[515,133,1565,1573,3320,3324,1306,3344,2228,580];PINE=[3320,3324,1306,3344,1301];PALM=[458,1067,903,1165];DEAD=[1592,1911,2243,2246,1756];RED=[227,332]
BUSH=[1423,1430,2888,2836,1743];ROCK=[2158,2175,1409,2181];SROCK=[2181,2186,2830,2833,2835,1409,1916];GROCK=[1885,2407,1959,2158];CRY=[1913,1917]
TOWN=[45,71,74,65,105,121,23,39];FARM=[162,149,199,84,131];EAST=[64,66,373,465,329];TECH=[112,305,137,327,436];CASTLE=[576,32];STAND=[158,113]
JUNK=[2132,3207,2187,1728,1984,2593,2079,2647,2459,2796,3035];BEACH=[1594,1629,2895,1421]
# near ring, far ring, litter
THEMES={'lavarail':(SROCK+DEAD,SROCK+CASTLE,SROCK),'pier':(PALM+BUSH,PALM+FARM,ROCK),'lighthouse':(PALM+ROCK,ROCK+PALM,ROCK),'trenches':(DEAD+JUNK,DEAD+FARM,JUNK),
 'airfield':(JUNK+[436],TECH+STAND,JUNK),'beach':(PALM+[1594,1629,2895],PALM+[374],SROCK),'depot':(JUNK+[515],TOWN,JUNK),'fort':(SROCK+DEAD,CASTLE+SROCK,SROCK),
 'road':(JUNK+GREEN,TOWN,JUNK),'dinos':(PALM+RED+ROCK,SROCK+RED,ROCK),'farm':(GREEN+[2459,2835],FARM+GREEN,BUSH),'moon':(GROCK+CRY,TECH+GROCK,GROCK),
 'village':(PINE+[1765,1898],PINE,BUSH+ROCK),'pumpkins':(GREEN+[2459],FARM+PINE,BUSH),'camp':(PINE+[1682,1842],PINE+[162],BUSH+ROCK),'castle':(DEAD+ROCK,CASTLE+DEAD,ROCK),
 'canyon':(SROCK+DEAD,SROCK,SROCK),'oasis':(PALM+[1916],PALM+SROCK,SROCK+BUSH),'arctic':([299,1618,2569,3001],[299,1618,2569],[2569,3001]),
 'downtown':(JUNK+[515,1594],TOWN,JUNK),'chinatown':(RED+[1566,2796],EAST+TOWN,JUNK),'temple':(RED+ROCK,EAST+[151,202],BUSH),'oldtown':(GREEN+[1551,2187],FARM,JUNK),
 'paddock':([2079,2966,2593,3035,2187],TOWN+STAND,[2079,2593]),'grandstand':([2079,2593,3035,3344],STAND+TOWN,[2079,3035]),'fair':(GREEN+[1629,2895],[468,428,263]+GREEN,BUSH),
 'spaceport':(GROCK+JUNK,TECH,GROCK),'pines':(PINE+BUSH,PINE,BUSH+ROCK)}
def bounds(i,turn):
    t=objs[i]['t'].astype(float)
    for _ in range(turn%4): t=np.stack([-t[...,2],t[...,1],t[...,0]],-1)
    return t,t.reshape(-1,3).min(0),t.reshape(-1,3).max(0)
def surround(name,t,hole,rng):
    near,far,litter=THEMES[name];hx,hz,hh=hole;boxes=[];add=[];cols=[]
    v=t
    if hh: boxes.append((hx-hh,hx+hh,hz-hh,hz+hh))
    else:   # what the town already has: keep clear of it, cell by cell
        c=t.reshape(-1,3);big=c[c[:,1]>.4]
        for x0 in range(-48,48,3):
            for z0 in range(-48,48,3):
                if ((big[:,0]>=x0)&(big[:,0]<x0+3)&(big[:,2]>=z0)&(big[:,2]<z0+3)).any(): boxes.append((x0,x0+3,z0,z0+3))
    def scatter(ids,r0,r1,tries,limit,gap,maxw):
        got=0
        for _ in range(tries):
            if got>=limit: break
            i=int(rng.choice(ids));a=rng.uniform(0,2*math.pi);r=rng.uniform(r0,r1);x=r*math.sin(a);z=r*math.cos(a)
            if z>6 and abs(x)<24 and r<26: continue          # the lenses live here
            if objs[i]['s'][0]>maxw or objs[i]['s'][2]>maxw: continue
            # fronts face the middle
            p,lo,hi=bounds(i,int(round(math.atan2(-x,-z)/(math.pi/2))));lo=lo+[x,0,z];hi=hi+[x,0,z]
            if any(lo[0]<b[1]+gap and hi[0]>b[0]-gap and lo[2]<b[3]+gap and hi[2]>b[2]-gap for b in boxes): continue
            boxes.append((lo[0],hi[0],lo[2],hi[2]));add.append(p+[x,0,z]);cols.append(objs[i]['c']);got+=1
    rn=max(21,hh*1.45) if hh else 13
    scatter(far,30,44,700,34,.6,20)
    scatter(far,26,47,500,16,.4,12)
    scatter(near,rn if hh else 14,33,1100,60,.5,9)
    scatter(near+litter,11.5 if not hh else rn,40,900,50,.3,5)
    scatter(litter,8.5 if not hh else rn,30,500,30,.3,3.2)
    return add,cols
SPAN,RES=48.0,.25;N=int(2*SPAN/RES)
def heights(t,c):
    top=np.full((N,N),-1e9);cc=np.zeros((N,N,3),np.uint8)
    e=np.max(np.ptp(t[:,:,[0,2]],axis=1),axis=1);q=np.clip(np.ceil(e/RES*1.4).astype(int),1,200)
    for qq in np.unique(q):
        sel=np.flatnonzero(q==qq);u,w=np.meshgrid(np.arange(qq+1),np.arange(qq+1));m=(u+w)<=qq;b=np.stack([u[m]/qq,w[m]/qq,1-u[m]/qq-w[m]/qq],1);step=max(1,300000//len(b))
        for s0 in range(0,len(sel),step):
            s=sel[s0:s0+step];P=np.einsum('kj,nji->nki',b,t[s]).reshape(-1,3);C=np.repeat(c[s],len(b),0)
            i=((P[:,0]+SPAN)/RES).astype(int);j=((P[:,2]+SPAN)/RES).astype(int);ok=(i>=0)&(j>=0)&(i<N)&(j<N);i,j,y,C=i[ok],j[ok],P[ok,1],C[ok]
            o=np.argsort(y);i,j,y,C=i[o],j[o],y[o],C[o];hi=y>top[j,i];top[j[hi],i[hi]]=y[hi];cc[j[hi],i[hi]]=C[hi]
    return top,cc
def at(g,x,z):
    i=np.clip(((np.asarray(x)+SPAN)/RES).astype(int),0,N-1);j=np.clip(((np.asarray(z)+SPAN)/RES).astype(int),0,N-1);return g[j,i]
def box(x,z,yaw,l=5.0,w=2.3):
    u,v=np.meshgrid(np.linspace(-w/2,w/2,12),np.linspace(-l/2,l/2,24));a=math.radians(yaw)
    return x+u*math.cos(a)+v*math.sin(a), z-u*math.sin(a)+v*math.cos(a)
# name: camera azimuth (degrees round the group), distance, height, lens, roll, how the camera moves, cars (x,z,yaw), the middle of the group
T={
 'hero':  (28,10.5,1.6,34,0,'dolly',[(0,0,-30),(3.6,-3.8,-30),(-2.2,-7,-30)],(0,0)),
 'low':   (-38,8.2,.5,44,5,'orbit',[(0,0,18),(4.4,-3,40),(-4.2,-4.5,-12)],(0,-.5)),
 'high':  (14,17,9.5,36,0,'crane',[(0,1,0),(-3.4,-2,0),(3.4,-2,0),(-6.8,-5,0),(6.8,-5,0),(0,-6.5,0)],(0,-2)),
 'side':  (2,15,1.15,28,0,'truck',[(-3,0,90),(3,0,90),(-6,-4.5,90),(0,-4.5,90),(6,-4.5,90)],(0,-2)),
 'line':  (0,17,1.5,28,0,'dolly',[(-1.5,0,0),(1.5,0,0),(-4.5,0,0),(4.5,0,0),(-7.5,0,0),(7.5,0,0)],(0,0)),
 'wide':  (-18,20,3.4,42,0,'orbit',[(0,1,-55),(5.6,-3,25),(-6,-2,60),(2,-7.5,-90),(-3,-8.5,-20)],(0,-2.5)),
 'tail':  (24,10,2.0,38,0,'crane',[(0,0,150),(3.8,-4,150),(-3.6,-5,150)],(0,-1.5)),
 'echelon':(46,14,2.4,32,-3,'truck',[(0,2,-45),(-3,-1,-45),(-6,-4,-45),(3,5,-45)],(-1.5,.5)),
 'close': (52,6.4,.85,40,0,'orbit',[(0,0,0),(-4,-3.6,24)],(.4,.6)),
 'face':  (-56,11,1.0,34,-6,'dolly',[(0,0,-90),(0,-4,-90),(0,4,-90)],(0,0)),
 'crown': (-34,14,6,38,3,'crane',[(0,0,45),(4.5,0,-45),(-4.5,0,135),(0,-5.5,0),(0,5,180)],(0,-1)),
}
def build_shot(key,side):
    az,d,h,fov,roll,move,cars,g=T[key];az*=side;g=(g[0]*side,g[1]);cars=[(x*side,z,yaw*side) for x,z,yaw in cars]
    def cam(az,d,h,slide=0):
        a=math.radians(az);p=np.array([g[0]+d*math.sin(a),h,g[1]+d*math.cos(a)]);right=np.array([math.cos(a),0,-math.sin(a)])
        p=p+right*slide;look=np.array([g[0],.85,g[1]])-right*side*d*.14+right*slide
        return p,look
    a=cam(az,d,h);b={'dolly':cam(az,d*.9,h),'orbit':cam(az+9*side,d,h),'crane':cam(az,d*.95,h+1.6 if h<5 else h-2),'truck':cam(az,d,h,.7*side)}[move]
    return {'a':a,'b':b,'fov':fov,'roll':roll*side,'cars':cars,'side':side}
def fullness(top,s):
    p,look=s['a'];f=look-p;f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,f);th=math.tan(math.radians(s['fov'])/2)
    uu,vv=np.meshgrid(np.linspace(-1,1,24)*th*16/9,np.linspace(-.2,.92,12)*th);D=f+uu[...,None]*r+vv[...,None]*u;D=D.reshape(-1,3);D/=np.linalg.norm(D,axis=1)[:,None]
    ts=np.arange(6,95,.5);P=p+D[:,None,:]*ts[None,:,None];h=at(top,P[...,0],P[...,2]);inside=(np.abs(P[...,0])<SPAN)&(np.abs(P[...,2])<SPAN)
    hit=((P[...,1]<h)&(h>.7)&inside).any(1);up=D[:,1]>-.06
    return hit[up].mean() if up.any() else hit.mean()
def onscreen(s,x,z,yaw,when):
    """left and right edge of a car on the screen (-1..1), as the shot's lens sees it"""
    p,look=s[when];f=look-p;f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);bx,bz=box(x,z,yaw,4.6,2.0)
    Q=np.stack([bx.ravel(),np.full(bx.size,.6),bz.ravel()],1)-p;d=Q@f
    if d.min()<1: return -9,9
    n=(Q@r)/(d*math.tan(math.radians(s['fov'])/2)*16/9);return n.min(),n.max()
def framed(s,x,z,yaw,hero):
    for when in ('a','b'):
        lo,hi=onscreen(s,x,z,yaw,when)
        if s['side']<0: lo,hi=-hi,-lo          # judge as if the words stood on the left
        if hero and (lo<-.38 or hi>1.0 or hi-lo>1.15): return False
        if not hero and ((lo+hi)/2<-.4 or (lo+hi)/2>.97): return False
    return True
def foreground(top,s,hero):
    """share of the picture filled by something standing well in front of the hero car"""
    p,look=s['a'];f=look-p;f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,f);th=math.tan(math.radians(s['fov'])/2)
    uu,vv=np.meshgrid(np.linspace(-1,1,32)*th*16/9,np.linspace(-.9,.8,18)*th);D=(f+uu[...,None]*r+vv[...,None]*u).reshape(-1,3);D/=np.linalg.norm(D,axis=1)[:,None]
    far=max(3,math.hypot(hero[0]-p[0],hero[1]-p[2])-3);ts=np.arange(.6,far,.25);P=p+D[:,None,:]*ts[None,:,None]
    return ((P[...,1]<at(top,P[...,0],P[...,2]))&(P[...,1]>.3)).any(1).mean()
def judge(top,cc,solid,s):
    for p,_ in (s['a'],s['b']):
        gx,gz=np.meshgrid(np.linspace(-.6,.6,5),np.linspace(-.6,.6,5))
        if at(top,p[0]+gx,p[2]+gz).max()>p[1]-.35: return None
    kept=[]
    for k,(x,z,yaw) in enumerate(s['cars']):
        bx,bz=box(x,z,yaw)
        if at(solid,bx,bz).mean()>.012: continue
        seen=True
        for p,_ in (s['a'],s['b']):
            f=np.linspace(0,.88,90)
            hid=[(at(top,p[0]+(x-p[0])*f,p[2]+(z-p[2])*f)>p[1]+(hy-p[1])*f).any() for hy in (.8,1.25)]
            if all(hid): seen=False
            if k==0:
                bx,bz=box(x,z,yaw,4.0,1.6);f=np.linspace(0,.9,80)[:,None];qx=bx.ravel()[::17];qz=bz.ravel()[::17]
                blocked=(at(top,p[0]+(qx-p[0])*f,p[2]+(qz-p[2])*f)>p[1]+(1.0-p[1])*f).any(0).mean()
                if blocked>.2: seen=False
        if seen and framed(s,x,z,yaw,k==0): kept.append((x,z,yaw))
        elif k==0: return None
    if kept and foreground(top,s,kept[0][:2])>.07: return None
    if not kept or kept[0]!=s['cars'][0] or len(kept)<max(1,len(s['cars'])//3): return None
    return kept
def people_spots(top,cc,shots,rng,want=16):
    out=[];carm=[box(x,z,y,6.4,3.8) for s in shots for x,z,y in s['cars']]
    for _ in range(5000):
        if len(out)>=want: break
        x=rng.uniform(-17,17);z=rng.uniform(-15,7)
        if any(((bx-x)**2+(bz-z)**2).min()<1.2 for bx,bz in carm): continue
        gx,gz=np.meshgrid(np.linspace(-.6,.6,6),np.linspace(-.6,.6,6));h=at(top,x+gx,z+gz);col=at(cc,x+gx,z+gz)
        if h.max()>.2 or h.min()<-.25 or pack.water(col).any() or pack.hot(col).any(): continue
        if any((x-a)**2+(z-b)**2<2.2 for a,b,_ in out): continue
        # never in front of a lens
        bad=False
        for s in shots:
            p=s['a'][0];mid=np.array(s['cars'][0][:2]);v=mid-p[[0,2]];w=np.array([x,z])-p[[0,2]];k=(v@w)/(v@v)
            if -.1<k<1.05 and np.linalg.norm(w-v*k)<2.6: bad=True;break
        if bad: continue
        # some stand about in twos and threes
        face=math.atan2(-x,-z)+rng.uniform(-.9,.9);out.append((x,z,face))
        if rng.random()<.45 and len(out)<want:
            x2,z2=x+1.0,z+rng.uniform(-.4,.4)
            if at(top,x2+gx,z2+gz).max()<=.2 and not any(((bx-x2)**2+(bz-z2)**2).min()<1.2 for bx,bz in carm): out.append((x2,z2,face-1.1))
    return out
import pack
used={k:0 for k in T};blocks=[];total=0
for n,(name,t,c,gc,hole) in enumerate(read(sys.argv[2])+read(sys.argv[3])):
    rng=np.random.default_rng(100+n)
    add,cols=surround(name,t,hole,rng);t=np.concatenate([t]+add);c=np.concatenate([c]+cols)
    # the ground the game lays round the scene, for the checks only
    hx,hz,hh=hole;fl=[];
    for x in range(-48,48,4):
        for z in range(-48,48,4):
            if hh and abs(x+2-hx)<hh and abs(z+2-hz)<hh: continue
            fl.append([[x,0,z],[x,0,z+4],[x+4,0,z+4]]);fl.append([[x,0,z],[x+4,0,z+4],[x+4,0,z]])
    fl=np.array(fl,float);top,cc=heights(np.concatenate([t,fl]),np.concatenate([c,np.tile(np.array(gc,np.uint8),(len(fl),1))]))
    solid=(top>.22)|((pack.water(cc)|pack.hot(cc))&(top<.6))|(top<-.7)
    cand=[]
    for key in T:
        for side in (1,-1):
            s=build_shot(key,side);kept=judge(top,cc,solid,s)
            if kept is None: continue
            full=fullness(top,s);s['cars']=kept;cand.append((full,len(kept),key,side,s))
    chosen=[]
    while len(chosen)<4:
        best=None
        for full,nc,key,side,s in cand:
            if any(k==key for _,k,_,_ in chosen) or (len(chosen)>=3 and full<.75): continue
            score=full*2.2+nc*.07-used[key]*.22-(.25 if chosen and all(sd==side for _,_,sd,_ in chosen) else 0)
            if best is None or score>best[0]: best=(score,key,side,s,full)
        if not best: break
        _,key,side,s,full=best;used[key]+=1;chosen.append((s,key,side,full))
    if not chosen: print(f'{name:10} left out: nowhere for a car');continue
    people=people_spots(top,cc,[c_[0] for c_ in chosen],rng)
    b=bytearray(pack.block(name,t,c,gc,15,people,hole));b+=struct.pack('<I',len(chosen))
    for s,key,side,full in chosen:
        b+=struct.pack('<12f3fI',*s['a'][0],*s['a'][1],*s['b'][0],*s['b'][1],s['fov'],s['roll'],s['side'],len(s['cars']))
        for car in s['cars']: b+=struct.pack('<3f',*car)
    blocks.append(bytes(b));total+=len(chosen)
    print(f"{name:10} tris {len(t):6} people {len(people):2} shots "+' '.join(f"{k}{'+' if sd>0 else '-'}{len(s['cars'])}:{f:.2f}" for s,k,sd,f in chosen))
open(sys.argv[4],'wb').write(struct.pack('<I',len(blocks))+b''.join(blocks));print(len(blocks),'scenes',total,'shots',os.path.getsize(sys.argv[4]),'bytes',used)
