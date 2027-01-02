# Lays out the main menu's scenes with the parts of menuparts.bin and writes assets/menu_scenes.json (plain data: no pack geometry in it).
# usage: python3 -I scenes.py <menuparts.bin> <out.json>
# part: [key,x,z,turn,size,height]   car: [name,x,z,turn]   turn 0 faces the camera (+z), 90 faces +x
import sys,json,struct,math,random,numpy as np
D=open(sys.argv[1],'rb').read();n=struct.unpack_from('<I',D)[0];META=json.loads(D[4:4+n]);o=4+n;SZ={};BOX={}
for key,name,group,nv,nt,sc in META:
    v=np.frombuffer(D,'<i2',nv*3,o).reshape(-1,3)*sc;o+=nv*6;o+=-(nv*6)%4;o+=nv*4;w=4 if nv>65535 else 2;o+=nt*3*w;o+=-(nt*3*w)%4;SZ[key]=v.max(0)-v.min(0)
C=dict(cnt='LAMBORGHINI COUNTACH',f40='FERRARI F40',r34='NISSAN SKYLINE GT-R R34',sup='TOYOTA SUPRA A80 (JTCC)',gt2='PORSCHE 911 GT2 RS',f1='MCLAREN F1 GTR',dia='LAMBORGHINI DIABLO',vey='BUGATTI VEYRON',p918='PORSCHE 918 SPYDER',c3='CHEVROLET CORVETTE C3',hur='LAMBORGHINI HURACAN',chg='DODGE CHARGER R/T',ave='LAMBORGHINI AVENTADOR SV',mur='LAMBORGHINI MURCIELAGO',zon='PAGANI ZONDA R',r8='AUDI R8',s15='NISSAN SILVIA S15',nsx='HONDA NSX (NA1)',evo='MITSUBISHI LANCER EVO X',gt350='SHELBY GT350 (1965)',dmc='DELOREAN DMC-12',amg='MERCEDES-AMG GT',vip='DODGE VIPER (GEN 5)',m3='BMW M3 (E90)',mar='FERRARI 575M MARANELLO',bird='PLYMOUTH SUPERBIRD',ven='LAMBORGHINI VENENO',t930='PORSCHE 911 TURBO (930)',rwb='PORSCHE 911 CARRERA RWB')
r2=lambda v:[round(float(x),2) for x in v]
class S:
    def __init__(s,id,name,mood,floor,**k): s.d=dict(id=id,name=name,mood=mood,floor=floor,parts=[],cars=[],ppl=[],shots=[],**k);s.b=[];s.r=random.Random(id)
    def foot(s,key,ry,k=1):
        x,_,z=SZ[key]*k;a=math.radians(ry);return abs(x*math.cos(a))+abs(z*math.sin(a)),abs(x*math.sin(a))+abs(z*math.cos(a))
    def free(s,key,x,z,ry=0,k=1,gap=.3):
        w,d=s.foot(key,ry,k);return not any(abs(x-a)<(w+c)/2+gap and abs(z-b)<(d+e)/2+gap for a,b,c,e in s.b)
    def put(s,key,x,z,ry=0,k=1,y=0,block=True):
        s.d['parts'].append([key]+r2([x,z,ry,k,y]))
        if block: w,d=s.foot(key,ry,k);s.b.append((x,z,w,d))
        return s
    def keep(s,x,z,w,d): s.b.append((x,z,w,d));return s           # nothing may stand here
    def side(s,keys,edge,z0,z1,left=True,gap=.6,k=1):
        """a row of fronts along a street that runs away from the camera"""
        z=z0;i=0
        while z>z1:
            key=keys[i%len(keys)];i+=1;w=SZ[key][0]*k;d=SZ[key][2]*k;s.put(key,(-1 if left else 1)*(edge+d/2),z-w/2,90 if left else -90,k);z-=w+gap
        return s
    def row(s,keys,front,x0,x1,gap=.6,ry=0,k=1):
        """a row of fronts across the picture"""
        x=x0;i=0
        while x<x1:
            key=keys[i%len(keys)];i+=1;w=SZ[key][0]*k;d=SZ[key][2]*k;s.put(key,x+w/2,front-d/2,ry,k);x+=w+gap
        return s
    def scatter(s,keys,n,area,k=(.8,1.3),gap=.3,ok=lambda x,z:True):
        x0,x1,z0,z1=area;got=0
        for _ in range(n*12):
            if got>=n: break
            key=s.r.choice(keys);x=s.r.uniform(x0,x1);z=s.r.uniform(z0,z1);q=s.r.uniform(*k);ry=s.r.uniform(0,360)
            if ok(x,z) and s.free(key,x,z,ry,q,gap): s.put(key,x,z,ry,q);got+=1
        return s
    def line(s,key,x,zs,ry=0,k=1):
        for z in zs: s.put(key,x,z,ry,k)
        return s
    def cars(s,*l): s.d['cars']=[[C[c],*r2(q)] for c,*q in l];return s
    def ppl(s,*l): s.d['ppl']=[[a,*r2(q)] for a,*q in l];return s
    def shot(s,p,l,p2=None,l2=None,fov=32,side='l',cars=None,r=0,f2=None):
        q=dict(p=r2(p),l=r2(l),fov=fov,side=side)
        if p2: q['p2']=r2(p2)
        if l2: q['l2']=r2(l2)
        if cars: q['cars']=[[C[c],*r2(w)] for c,*w in cars]
        if r: q['r']=r
        if f2: q['f2']=f2
        s.d['shots'].append(q);return s
ALL=[]
def scene(*a,**k): s=S(*a,**k);ALL.append(s);return s
BRICK=['flats_brick_a','flats_brick_b','flats_brick_d','flats_brick_e','flats_brick_c','mill_a'];SHOPS=['shop_brick','shop_red','shop_a','flats_pink','shop_cream','shop_brown','shop_b','arcade','diner']
TREES=['tree_b','tree_c','tree_d','tree_a']

# 1. the avenue at night, wet
s=scene('avenue','Downtown avenue','night',dict(b='asphalt',r=[[0,0,0,8,5,4,0]],wet=.85))
# only whole buildings: tower_a, tower_bent, mill_a, flats_brick_b, diner, shop_a and terrace_a are the pack's ruins, barrier_a is its broken barrier
s.side(['flats_brick_a','tower_f','bank','tower_slim','flats_brick_e','tower_c','offices_curved','tower_tall','flats_brick_d','tower_b','tower_d'],13.5,30,-250,True,1.2);s.side(['corner_cafe','flats_brick_d','tower_d','theatre','tower_b','flats_brick_c','tower_slim','flats_brick_a','tower_e','tower_f','tower_c'],13.5,26,-250,False,1.2)
s.put('tower_tall',0,-300,0,1.35);s.put('tower_slim',-44,-310,0,1.5);s.put('tower_c',44,-300,0,1.6)
for z in range(8,-200,-24): s.put('lamp_b',-9,z,0);s.put('lamp_b',9,z-12,180)
for z in range(-4,-130,-24): s.put('tree_b',-11.4,z,0,.8);s.put('tree_b',11.4,z-12,0,.8)
s.put('bus_stop',-11.2,-40,90);s.put('bus',-6,-44,0)
s.cars(('ave',-.2,0,-14),('r34',-4.2,-6.5,-6),('f40',3.6,-8,-4),('sup',-.6,-16,0))
s.shot((3.6,.95,8.6),(-.7,1.15,-3),(2.5,1.05,8.8),None,34,'l');s.shot((-6.4,.6,5.6),(1.2,1.3,-5),(-5.6,.7,6.2),None,36,'r',[('zon',1.4,-1.4,24),('gt2',5.2,-8,10),('nsx',-3.6,-12,6)])
s.shot((.4,3.4,13),(0,2.4,-9),(.4,2.5,12),None,40,'l',[('f1',0,0,0),('p918',3.9,-3.4,0),('vey',-3.9,-3.4,0),('ven',0,-8.5,0)])

# 2. chinatown after the rain
s=scene('chinatown','Chinatown','dusk',dict(b='asphalt',r=[[0,0,0,5.5,4.5,2,0]],wet=.9))
s.side(['temple_red','tea_house','shop_red','temple_red','shop_cream','flats_pink'],10.5,20,-120);s.side(['tea_house','shop_red','temple_red','shop_brown','tea_house','shop_cream'],10.5,16,-120,False)
s.put('red_gate',0,-20,0,1.75,block=False);s.put('red_gate',0,-62,0,1.75,block=False);s.put('pagoda_tower',-3,-135,0,1.5);s.put('pagoda_palace',26,-140,0,1.3)
for z in range(6,-90,-16): s.put('lamp_globe',-6.3,z);s.put('lamp_globe',6.3,z-8)
s.put('noodle_stand',-8.3,-8,90,.7);s.put('scooter',7.7,-9.2,-70);s.put('moped_red',7.9,-11,-75);s.put('bicycle',-7.6,-14.5,10);s.put('maple_red',-8,-30,0,.8);s.put('maple_red',8,-38,0,.8)
s.cars(('r34',.2,0,-20),('rwb',-3.1,-6.4,-8),('s15',2.9,-9,2))
s.shot((3.9,.9,7.4),(-.5,1.5,-3),(3.1,1,7.9),None,36,'l');s.shot((-4.4,.55,5.8),(.9,1.7,-5),(-3.6,.6,6.3),None,40,'r',[('evo',.9,-.6,22),('sup',-2.6,-9,6)])

# 3. harbour at sunset
s=scene('harbour','Marina','sunset',dict(b='concrete',sea=[-15,'quay'],wet=.45))
s.put('yacht',14,-34,62,1,-6.1);s.put('yacht',-62,-60,100,.9,-5.64);s.put('sailboat',-12,-36,40,1.2,-4.8);s.put('sailboat',50,-52,10,1.3,-5.08);s.put('sailboat',-36,-46,-20,1,-4.25);s.put('speedboat',-20,-20.5,84,1,-2.35);s.put('speedboat',34,-20.5,96,1,-2.35);s.put('cargo_ship',-130,-330,84,1.3,-8.65)
s.put('lighthouse',64,-120,0,1.6,-1);s.put('cliff_sand',70,-130,0,.9,-6)
for x in (-40,-20,20,42): s.put('lamp_a',x,-13.5,0)
for x in (-30,-16,29): s.put('palm_tall',x,-11.5,x*9,1)
s.put('corner_cafe',33,-2,-90);s.put('planter_big',15.5,-12.6,0,.5);s.put('planter_big',-8.5,-13,0,.5)
s.cars(('cnt',0,0,-38),('f40',-4.6,-4,-38),('mur',4,-6.4,-38))
s.shot((1.8,1.2,10.6),(-.2,1.7,-3),(.8,1.3,10.8),None,34,'l');s.shot((-7.5,.6,6.4),(.6,1.6,-2),(-6.6,.8,7),None,34,'r',[('dmc',0,-.5,30),('t930',4.6,-5,38)]);s.shot((.6,1,13.5),(.3,2.1,-8),(-.4,1.1,13.5),None,30,'l',[('mar',-2.6,-1,90),('gt350',3.4,-1.4,90)])

# 4. coast road, golden hour
s=scene('coast','Coast road','golden',dict(b='sand',r=[[0,1.5,90,5,0,2,0]],sea=[-20,'beach']))
for x in range(-60,61,11): s.put(s.r.choice(['palm_tall','palm_a','palm_bent']),x+s.r.uniform(-2,2),-6.4+s.r.uniform(-.8,.4),s.r.uniform(0,360),s.r.uniform(.95,1.3) )
s.put('hill_big',120,-300,40,1.6,-6);s.put('cliff_green',-130,-220,70,1.7,-6);s.put('hill_big',20,-330,0,2,-8);s.put('sailboat',-16,-70,60,1.2,-3.33);s.put('sailboat',34,-95,-20,1.2,-3.33);s.put('speedboat',14,-36,70,1,-0.88)
s.scatter(['rock_a','rock_b','rock_c'],9,(-40,40,-16,-8),(.5,1.2));s.scatter(['bush_a','palm_b'],14,(-45,45,-12,-5.8),(.5,.9));s.put('camper',15,-10.5,-60)
s.cars(('amg',0,1,-62),('hur',5.2,-1.6,-70))
s.shot((-5.4,.8,9.6),(-.2,1.6,-1.5),(-4.2,.9,9.8),None,34,'l');s.shot((-5.6,.6,7.4),(.4,1.9,-3),(-4.8,.7,7.8),None,36,'r',[('c3',0,.4,52),('vip',5.6,-1.4,60)]);s.shot((0,.5,8.4),(.2,1.4,-4),(1.4,.55,8.4),None,40,'l',[('t930',.4,.4,-18),('dia',-4.8,-.2,-18)])

# 5. race day
s=scene('raceday','Race day','day',dict(b='grass',r=[[0,0,0,8,0,2,1]]))
s.side(['pits','pits','pits'],19,16,-90,True,2);s.side(['stand_double','stand_double','stand','stand'],13,26,-110,False,2)
s.scatter(TREES+['cypress'],60,(-90,90,-240,-125),(1,1.6),.2,lambda x,z:abs(x)>12);s.put('hill_big',-60,-330,0,2.4,-4);s.put('hill_big',70,-340,40,2.6,-4)
for z in range(4,-90,-3): s.put('barrier_b',10.4,z,90,1,block=False)
for z in range(6,-60,-3): s.put('tyres',-9.9,z,0,.9,block=False)
s.put('fire_engine',-14.2,-34,0);s.put('balloon_orange',-30,-120,0,1,38);s.put('balloon_blue',26,-170,0,1,52)
s.cars(('f1',-2,0,-12),('zon',2.4,-5,-10),('p918',-2.6,-10,-8),('gt2',2.2,-15,-6))
s.shot((3.2,.8,8.4),(-1,1.3,-3),(2.2,.85,8.8),None,36,'l');s.shot((-6.6,2.2,9),(.8,1.4,-4),(-5.8,1.8,9.6),None,36,'r',[('ven',1,-.6,14),('ave',-2.8,-6.6,10),('sup',3.4,-10.5,8)])

# 6. old town square
s=scene('oldtown','Old town square','golden',dict(b='plaza'),sun=[-76,17])
s.row(['town_hall'],-20,-12.5,10);s.row(['timber_house_a','timber_house_b'],-21,-36,-14);s.row(['timber_house_c','timber_house_b','timber_house_a'],-21,14,38);s.side(['timber_house_b','timber_house_c','timber_house_a'],21,12,-16);s.side(['timber_house_b','timber_house_a','timber_house_c'],20,14,-16,False)
s.put('church',-8,-52,0,1.5);s.scatter(TREES,30,(-60,60,-90,-45),(1.1,1.5))
for x in (-14,-6,6,14): s.put('lamp_old',x,-13,0)
s.put('tree_b',-15,-9,0,1);s.put('tree_d',15.5,-9,0,1);s.put('bicycle',-9.4,-19.2,80);s.put('bicycle',-10.4,-19.2,80);s.put('planter_big',-4.6,-18.6,0,.5);s.put('planter_big',6.2,-18.6,0,.5)
s.cars(('gt350',0,0,-34),('bird',4.2,-6.6,-36),('chg',-5,-4,-32))
s.shot((3,1.1,10.6),(0,1.8,-3),(2,1.2,10.9),None,34,'l');s.shot((-6.4,.65,7.2),(.4,1.6,-2),(-5.6,.7,7.8),None,36,'r',[('mar',0,-.2,34),('f40',5.2,-4,40)])

# 7. red desert
s=scene('desert','Desert highway','sunset',dict(b='red',r=[[0,0,0,5,0,2,0]]),sun=[-16,7])
for x,z,k,ry in ((-70,-150,1.1,20),(64,-190,1.5,70),(-130,-280,1.8,140),(150,-300,1.9,200),(-20,-420,2.2,10)): s.put('mesa_hat',x,z,ry,k,-1)
for x,z,k,ry in ((-70,-150,1.1,20),(64,-190,1.5,70),(-130,-280,1.8,140),(150,-300,1.9,200),(-20,-420,2.2,10)): s.put('mesa_hat',x,z,ry,k,-1)
s.put('burger_bar',22,-25,-62);s.put('burger_sign',10.6,-15,-20);s.put('camper',13.6,-11.5,150);s.put('water_tower_wood',-19,-34,0,1.1);s.put('dead_tree_a',-10,-9,0,1.1)
s.scatter(['cactus'],22,(-60,60,-110,-4),(.8,1.5),.4,lambda x,z:abs(x)>7.5);s.scatter(['rock_stack','rock_c','rock_d'],16,(-60,60,-120,-14),(.6,1.5),.4,lambda x,z:abs(x)>8);s.scatter(['rock_b'],22,(-30,30,-60,4),(.2,.45),.2,lambda x,z:abs(x)>5.6)
s.cars(('chg',-1,0,-24),('bird',2.6,-7,-10))
s.shot((3.9,.7,7.6),(-.6,1.7,-3),(3,.8,8.1),None,36,'l');s.shot((-5.6,.5,6.6),(.9,1.9,-4),(-4.8,.6,7.1),None,38,'r',[('c3',1,-.8,24),('vip',-2.4,-8.4,8)])

# 8. mountain village in winter
s=scene('winter','Snowed-in village','snow',dict(b='snow',r=[[0,0,0,4.6,0,2,2]],wet=.25))
s.side(['lodge','timber_house_a','timber_house_c'],13,8,-64,True,7);s.side(['timber_house_b','lodge','timber_house_a'],13,0,-64,False,7);s.put('church',-2,-84,0,1.3)
s.scatter(['pine_snow_a','pine_snow_b','tree_snow'],150,(-95,95,-190,-3),(1.1,2.1),.2,lambda x,z:abs(x)>7.2)
s.put('mountain_dark',-90,-270,30,2.6,-12);s.put('mountain_dark',60,-310,140,3.2,-14)
for z in range(2,-80,-15): s.put('lamp_old',-6,z);s.put('lamp_old',6,z-7)
s.cars(('evo',.1,0,-22),('r8',-2.9,-7.5,-6),('m3',3,-10.5,2))
s.shot((3.5,.85,7.8),(-.5,1.6,-3),(2.7,.95,8.2),None,36,'l');s.shot((-4.6,.6,6.3),(.9,1.5,-4),(-3.8,.65,6.9),None,38,'r',[('r34',1,-.5,22),('s15',-2.3,-7.8,6)])

# 9. castle in the morning mist
s=scene('castle','Castle garden','mist',dict(b='plaza'),sun=[-30,20])
s.put('castle_white',4,-56,0,1.5);s.put('castle_keep',-34,-50,10,1.1);s.put('castle_keep',42,-52,-10,1.1);s.row(['wall_white_long'],-19,-44,-6,0);s.row(['wall_white_long'],-19,7,46,0);s.put('castle_gate',0.5,-22,0,.0001,block=False)
s.d['parts'].pop();s.put('torii',.4,-18.5,0,2,block=False)
for x,z,k in ((-13,-12,1),(14,-13,1.1),(-21,-9,1.2),(23,-8,1.1),(-9,-27,1.2),(13,-29,1.2)): s.put('maple_red' if k<1.15 else 'maple_bent',x,z,x*7,k)
s.put('blossom',9.4,-11,0,.9);s.put('rock_b',-9.2,-9.6,0,.7);s.put('rock_a',-10.8,-8,40,.5);s.put('lamp_globe',-6,-15);s.put('lamp_globe',6.8,-15);s.scatter(['tree_c','pine_a','tree_b'],50,(-110,110,-140,-85),(1.5,2.4))
s.cars(('nsx',0,0,-28),('sup',-4.6,-4.4,-28),('rwb',4,-6.4,-28))
s.shot((2.8,1.2,10.6),(0,2.1,-4),(1.9,1.3,10.8),None,34,'l');s.shot((-6,.6,7.2),(.5,2.1,-4),(-5.2,.7,7.7),None,38,'r',[('r34',.2,-.2,30),('s15',4.8,-5,30)])

# 10. the fair at night
s=scene('fair','Night at the fair','night',dict(b='asphalt',wet=.75))
s.put('ferris_wheel',9,-36,0,1.5);s.put('roller_coaster',-20,-66,0,1.1);s.put('circus_tent',-20,-30,0,1);s.put('swing_ride',34,-32,-10);s.put('drop_tower',-44,-44);s.put('carousel',27,-14,0,1.3)
for i,(x,k) in enumerate(((-15,'stall_pizza'),(-9.6,'stall_burgers'),(15,'stall_shirts'))): s.put(k,x,-12.5,0,1)
s.row(['iron_fence'],-18.4,-50,50,.05);s.put('drinks_machine',-5.6,-12.3,20);s.put('drinks_machine',19.6,-12.6,-20)   # the popcorn cart
for x in (-21,-12.4,-4,5,12,21): s.put('lamp_globe',x,-14.5)
s.scatter(TREES,30,(-90,90,-130,-85),(1.2,1.7))
s.cars(('vip',0,0,-36),('gt2',4.2,-6.2,-36),('r8',-5,-3.8,-34))
s.shot((3,.9,10),(0,2.1,-4),(2,1,10.3),None,34,'l');s.shot((-6.2,.55,6.8),(.6,2.2,-4),(-5.4,.6,7.3),None,38,'r',[('hur',0,-.3,32),('zon',5,-4.8,36)])

# 11. airfield at first light
s=scene('airfield','Airfield','golden',dict(b='concrete',wet=.3),sun=[-50,8])
s.put('airliner',6,-46,-62,1);s.put('airliner_small',-62,-96,40,1);s.put('control_tower',-34,-70,0,1.2);s.put('garage_hall',-40,-34,90,1.5);s.row(['offices_long'],-110,-90,120,1);s.put('hill_big',-80,-330,0,3,-6);s.put('hill_big',80,-350,0,3.4,-6)
s.put('fire_engine',-17,-16,60);s.put('bus',27,-22,-70)
s.cars(('vey',0,0,-40),('ven',-5,-3.8,-40),('ave',4.2,-6.4,-40))
s.shot((1.6,1.1,12),(0,2.2,-4),(.7,1.2,12.1),None,34,'l');s.shot((-7,.55,7),(.6,2.3,-4),(-6.2,.6,7.5),None,36,'r',[('f1',0,-.2,32),('p918',5,-4,36)])

# 12. under the pyramids
s=scene('pyramids','Pyramids','sunset',dict(b='sand'),sun=[9,6])
s.put('pyramid',-34,-170,45,1.5,-2);s.put('pyramid',70,-230,45,1.7,-2);s.put('pyramid_step',150,-210,20,1,-2);s.put('sphinx',34,-64,-70,.75,-1);s.put('obelisk',-12,-24,0,.8);s.put('obelisk',14,-24,0,.8)
s.scatter(['palm_tall','palm_a','palm_bent'],20,(-60,60,-60,-9),(1,1.4),.5,lambda x,z:abs(x)>16);s.scatter(['rock_b'],12,(-45,45,-50,-8),(.2,.5),.3)
s.cars(('dia',0,0,-36),('mur',-5,-3.8,-36),('cnt',4.2,-6.4,-36))
s.shot((1.8,.9,10.6),(0,2.1,-4),(.9,1,10.8),None,34,'l');s.shot((-6.6,.5,6.8),(.5,2.2,-4),(-5.8,.6,7.4),None,38,'r',[('hur',0,-.2,32),('cnt',5,-4.2,36)])

# 13. the launch site
s=scene('launch','Launch site','dusk',dict(b='concrete',wet=.6),sun=[10,-2])
s.put('shuttle',9,-44,0,1.5);s.put('mast_red',-5,-46,0,1.5);s.put('mast_red',24,-48,0,1.5);s.put('water_tower',-36,-60,0,1.5);s.put('offices_blue',50,-66,-20,1.1);s.put('refinery',-30,-38,0,1);s.put('generator',-9.4,-16.6,20);s.put('generator',-8.2,-16.8,10)
for x in (-24,-10,24,38): s.put('lamp_double',x,-24)
s.row(['barrier_b'],-17.6,-40,40,1.4)
s.cars(('p918',0,0,-34),('vey',4.2,-6.2,-34),('dmc',-4.8,-3.8,-34))
s.shot((2.6,.9,10.4),(0,2.6,-4),(1.7,1,10.7),None,36,'l');s.shot((-6.2,.5,6.9),(.5,2.7,-5),(-5.4,.55,7.4),None,42,'r',[('dmc',0,-.2,30),('vey',5,-4.4,34)])

# 14. pine pass
s=scene('pass','Mountain pass','mist',dict(b='grass',r=[[0,0,0,4.8,0,2,0]],wet=.35),sun=[-44,15])
s.scatter(['pine_a','pine_b','pine_c','pine_tall','pine_thin'],230,(-85,85,-170,2),(1.2,2.3),.1,lambda x,z:abs(x)>7.6);s.scatter(['rock_a','rock_b','rock_c'],24,(-30,30,-60,2),(.5,1.5),.2,lambda x,z:abs(x)>6.6);s.scatter(['bush_a','bush_b'],26,(-26,26,-60,3),(.4,.8),.2,lambda x,z:abs(x)>6)
for z in range(4,-90,-5): s.put('wood_fence',-5.9,z,90,1.6,block=False)
s.put('mountain_dark',-70,-260,0,3,-10);s.put('mountain_dark',90,-300,120,3.6,-12);s.put('timber_house_b',20,-22,-50)
s.cars(('evo',-.6,0,-20),('m3',2.5,-7.4,-8),('evo' if 0 else 'r34',-2.4,-12,0))
s.shot((3.6,.8,7.8),(-.6,1.6,-3),(2.8,.9,8.2),None,36,'l');s.shot((-4.6,.55,6.3),(.9,1.5,-4),(-3.8,.6,6.9),None,38,'r',[('t930',1,-.6,22),('gt350',-2.3,-8,6)])

# a third look for most places: the cars seen from behind, tail lights on, looking into the scene
for id,x,y,z,h,cars in (('avenue',-3.4,1,9,2.2,(('gt2',-.2,0,196),('ven',3.8,-6.4,186),('vip',-3.8,-9,184))),('chinatown',3.6,.9,8,2,(('sup',0,0,164),('r34',-2.9,-7,176))),('desert',3.4,.9,8.4,2.2,(('vip',-.4,0,162),('chg',2.6,-9,174))),('winter',-3.4,.9,8.2,1.9,(('evo',0,0,198),('rwb',2.8,-8,184))),
  ('pass',3.5,.9,8.2,2,(('gt350',-.4,0,162),('evo',2.5,-8.4,176))),('coast',4.6,.8,9,1.9,(('hur',0,.4,126),('dmc',-6.6,2,104))),('raceday',-4,1,9,2,(('gt2',-.4,0,198),('f1',3,-6,188),('sup',-3,-10,186)))):
    q=next(a for a in ALL if a.d['id']==id);sd='l' if x>0 else 'r';q.shot((x,y,z),(0,h,-6),(x*.72,y+.15,z+.5),None,36,sd,list(cars))
def check(s):
    d=s.d;bad=[]
    for q in d['shots']:
        cars=q.get('cars',d['cars'])
        for c in cars:
            for a,b,w,h in s.b:
                if abs(c[1]-a)<w/2+2.3 and abs(c[2]-b)<h/2+2.3: bad.append(('car near part',c[0],c[1:3],(a,b)))
        for p in (q['p'],q.get('p2',q['p'])):
            for a,b,w,h in s.b:
                if abs(p[0]-a)<w/2+.8 and abs(p[2]-b)<h/2+.8: bad.append(('camera near part',p,(a,b)))
        for i,c in enumerate(cars):
            for e in cars[:i]:
                if math.hypot(c[1]-e[1],c[2]-e[2])<3: bad.append(('cars',c,e))
        for p in d['ppl']:
            for c in cars:
                t=math.radians(c[3]);u,v=p[1]-c[1],p[2]-c[2]
                if abs(u*math.sin(t)+v*math.cos(t))<2.55 and abs(u*math.cos(t)-v*math.sin(t))<1.2: bad.append(('person in car',p,c[0]))
    for i,p in enumerate(d['ppl']):
        for a,b,w,h in s.b:
            if abs(p[1]-a)<w/2+.25 and abs(p[2]-b)<h/2+.25: bad.append(('person in part',p,(round(a,1),round(b,1))))
    return bad
# where the people stand, [who, x, z, turn]. Picked so each look shows some: beside the cars, in sight of the camera, clear of the words, in no wall and in no car of another look
PPL={
    'avenue':[[3,3,-0.3,-62],[11,3.95,-0.55,-53],[16,2,-2.8,-23],[3,1.05,-3.05,53],[18,-3.5,0.2,60],[5,-4.45,-0.05,53]],
    'chinatown':[[7,-3,-1.8,44],[15,-3.95,-2.05,53],[15,3,-1.8,-37],[2,3.95,-2.05,-53],[13,2,-3.3,-25],[0,2.95,-3.55,-53]],
    'harbour':[[3,4,-6.8,-22],[11,4.95,-7.05,-53],[16,-3.5,0.7,72],[3,-4.45,0.45,53]],
    'coast':[[18,-3,-1.8,40],[5,-3.95,-2.05,53],[7,3,0.7,-71],[15,3.95,0.45,-53],[15,-1.5,-3.3,15],[2,-0.55,-3.55,-53]],
    'raceday':[[13,1.5,-3.3,-21],[0,0.55,-3.55,53]],
    'oldtown':[[3,3.5,-0.3,-53],[11,4.45,-0.55,-53],[16,4.5,-8.8,-21],[3,5.45,-9.05,-53]],
    'desert':[[18,-3,-0.8,59],[5,-3.95,-1.05,53],[7,3,-1.8,-47],[15,3.95,-2.05,-53],[15,1.5,-3.3,-17],[2,2.45,-3.55,-53]],
    'winter':[[13,3,0.2,-65],[0,3.95,-0.05,-53],[3,-3,-1.8,47],[11,-3.95,-2.05,53],[16,2.5,-2.3,-34],[3,3.45,-2.55,-53]],
    'castle':[[18,3,-0.8,-53],[5,3.95,-1.05,-53],[7,-3.5,0.7,71],[15,-4.45,0.45,53],[15,3,-2.8,-38],[2,3.95,-3.05,-53]],
    'fair':[[13,-3.5,-0.3,54],[0,-4.45,-0.55,53],[3,-2.5,-2.3,37],[11,-3.45,-2.55,53],[16,2,-1.8,-34]],
    'airfield':[],
    'pyramids':[[20,-3.5,-0.3,53],[7,-2.55,-0.55,-53],[17,3.4,0.4,-62],[4,4.3,0.1,-58]],
    'launch':[[2,-3,-1.8,36],[10,-3.95,-2.05,53],[11,3,-1.8,-45]],
    'pass':[[16,3,-1.8,-46],[3,3.95,-2.05,-53]],
}
for s in ALL:  # nobody twice in one place
    w=random.Random(s.d['id']+'p').sample(range(21),21);s.d['ppl']=[[w[i],*q[1:]] for i,q in enumerate(PPL.get(s.d['id'],[]))]
# ---------- the camera: every place gets looks of different kinds, and the game never shows the same kind twice in a row ----------
# kind: height, distance, how far the car's nose points away from the camera, lens, how high to aim, (push in, slide, rise) during the shot
V={'low':(.75,9.6,34,36,1.15,(.8,.5,.1)),'high':(3.5,11.5,30,32,.5,(1.0,.6,-.7)),'front':(.8,10.4,8,31,1.2,(1.3,.0,.05)),'side':(.95,10.2,84,31,1.1,(.2,1.5,0)),'rear':(1.15,10,150,33,1.15,(.7,-.7,.15)),'rearlow':(.9,9.4,165,34,1.3,(.5,.4,.1)),
   'tele':(1.35,24,24,13.5,.95,(3.0,.3,.1)),'quarter':(1.3,10.6,38,32,1.,(.9,.5,.1)),'top':(7.6,11.5,42,34,.1,(1.0,.9,-.5)),'wide':(1.5,14.5,18,44,2.2,(1.6,.0,.2)),'hip':(.95,10,62,32,1.05,(.6,.9,.05))}
# which looks a place gets: (kind, camera swing in degrees, where the nose goes: 1 left / -1 right, cars behind [x,z,turn from the first car])
B2=[(-3.6,-6.2,8),(3.7,-9.2,-6)];BL=[(-3.4,-6.4,6)];BR=[(3.6,-6.6,-6)];ROW=[(3.3,-3.4,0),(-3.3,-3.4,0),(0,-8.2,0)];PAIR=[(2.9,-4.6,0)]
LOOK={
 'avenue':[('low',8,1,B2),('top',-14,-1,BR),('rear',10,-1,BL),('wide',0,1,ROW)],
 'chinatown':[('quarter',-12,-1,BL),('front',6,1,BR),('high',10,1,B2),('rearlow',-5,1,BL)],
 'harbour':[('side',4,1,[(.6,-5.2,0)]),('low',-14,-1,B2),('tele',6,1,PAIR),('top',12,1,BL)],
 'coast':[('hip',10,1,[(4.6,-3.4,10)]),('side',-4,-1,[(-1.2,-5.0,0)]),('high',-10,-1,[(4.4,-4.2,8)]),('front',-8,1,[(4.4,-4.8,0)])],
 'raceday':[('front',-4,-1,ROW),('rear',-10,1,BR),('quarter',14,1,BL),('tele',-5,-1,B2)],
 'oldtown':[('wide',6,-1,[(4.2,-4.2,18),(-4.6,-5.2,-14)]),('hip',-12,-1,BR),('side',0,1,[(1.0,-5.0,0)])],
 'desert':[('tele',-4,1,BR),('hip',12,1,BL),('rear',-12,1,BR),('front',3,-1,[])],
 'winter':[('high',-8,-1,BL),('low',12,1,BR),('rearlow',5,-1,BL),('quarter',-10,-1,[])],
 'castle':[('side',-3,-1,[(.8,-5.0,0)]),('top',10,1,[(4.4,-4.6,10)]),('low',-10,-1,BR)],
 'fair':[('wide',-4,1,B2),('quarter',12,1,BL),('rear',8,-1,BR),('front',0,-1,PAIR)],
 'airfield':[('front',5,1,ROW),('tele',8,-1,B2),('side',3,1,[(-.6,-5.2,0)]),('hip',-14,-1,BR)],
 'pyramids':[('low',10,1,[(4.4,-4.4,8)]),('wide',-6,-1,ROW),('high',12,1,BL)],
 'launch':[('hip',8,1,BR),('high',-12,-1,[(4.4,-4.6,8)]),('rear',-6,1,BL)],
 'pass':[('rearlow',-6,1,BL),('tele',5,1,BR),('quarter',10,1,BL),('low',-12,-1,BR)]}
N=dict(
 euro=['FERRARI 288 GTO','FERRARI F40','FERRARI 458 ITALIA','FERRARI F430','FERRARI ENZO','FERRARI 599 GTB','LAMBORGHINI HURACAN','LAMBORGHINI AVENTADOR SV','LAMBORGHINI MURCIELAGO','LAMBORGHINI SESTO ELEMENTO','BUGATTI VEYRON','BUGATTI DIVO','PAGANI ZONDA C12','PAGANI ZONDA R','KOENIGSEGG JESKO','PORSCHE 918 SPYDER','MASERATI GRANTURISMO','ASTON MARTIN DBS','ASTON MARTIN VANQUISH','ALFA ROMEO 8C','JAGUAR F-TYPE','MERCEDES-AMG GT R','MERCEDES-AMG GT','AUDI R8','BMW I8','LAMBORGHINI VENENO','HENNESSEY VENOM F5','W MOTORS LYKAN HYPERSPORT'],
 jdm=['NISSAN SKYLINE GT-R R34','NISSAN SKYLINE GT-R R32','NISSAN SKYLINE GT-R R33','NISSAN SKYLINE (C110)','NISSAN SILVIA S15','NISSAN SILVIA S14','NISSAN 240SX','NISSAN GT-R (R35)','NISSAN 350Z','NISSAN Z (RZ34)','MAZDA RX7','MAZDA RX-7 VEILSIDE','MAZDA RX-8','MAZDA MX-5 MIATA','HONDA NSX (NA1)','HONDA CIVIC TYPE R (EK9)','TOYOTA SPRINTER TRUENO AE86','NISSAN 300ZX (Z32)','TOYOTA GT86','SUBARU BRZ','SUBARU WRX STI (GD)','SUBARU IMPREZA WRX','MITSUBISHI LANCER EVO VI','MITSUBISHI LANCER EVO IX','MITSUBISHI LANCER EVO X','ACURA RSX','TOMMY KAIRA ZZ','PORSCHE 911 CARRERA RWB','DATSUN 240Z'],
 usa=['DODGE CHARGER R/T','DODGE CHALLENGER','DODGE VIPER (GEN 5)','DODGE VIPER GTS','CHEVROLET CORVETTE C3','CHEVROLET CORVETTE C4','CHEVROLET CORVETTE C7','CHEVROLET CHEVELLE SS','CHEVROLET CAMARO Z28','CHEVROLET CAMARO SS','CHEVROLET CAMARO IROC-Z','FORD MUSTANG 1967','SHELBY GT350 (1965)','FORD MUSTANG SHELBY GT500','FORD MUSTANG SHELBY GT350','PLYMOUTH BARRACUDA','PLYMOUTH SUPERBIRD','BUICK GRAND NATIONAL','FORD GT (2005)','FORD GT (2017)','SALEEN S7','FORD GT90'],
 old=['DELOREAN DMC-12','ALPINE A110','ALFA ROMEO ALFETTA GTV','DATSUN 240Z','LANCIA FULIVA','PORSCHE 911 TURBO (930)','DE TOMASO PANTERA','LAMBORGHINI COUNTACH','LAMBORGHINI DIABLO','FERRARI 288 GTO','FERRARI F40','FERRARI 575M MARANELLO','BUGATTI EB110','SHELBY GT350 (1965)','BMW M3 (E30)','MERCEDES-BENZ 190E EVO II','VOLKSWAGEN GOLF MK1 GTI','CHEVROLET CORVETTE C3','JAGUAR F-TYPE','MERCEDES-BENZ SLS AMG BLACK SERIES'],
 race=['MCLAREN F1 GTR','MAZDA 787B','BMW M1 PROCAR','BMW M3 GTR (GT3)','BMW M4 GT3','AUDI R8 LMS','TOYOTA SUPRA A80 (JTCC)','ACURA NSX TRACK (NA1)','MAZDA RX8 TRACK SPEC','BUGATTI BOLIDE','BMW M3 GTR (NFS)','PAGANI ZONDA R','FERRARI 575M MARANELLO','PORSCHE 911 GT2 RS','LAMBORGHINI SESTO ELEMENTO'],
 rally=['LANCIA 037 RALLY','LANCIA DELTA INTEGRALE','LANCIA STRATOS','SUBARU IMPREZA WRX RALLY (GD)','VW POLO WRC','MITSUBISHI LANCER EVO VI','SUBARU WRX STI (GD)','ALPINE A110','FORD FOCUS RS','SUBARU IMPREZA WRX STI (GR)','AUDI RS4 AVANT (B5)','MITSUBISHI GALANT VR4','PORSCHE 911 CARRERA','PORSCHE 911 TURBO (930)','LANCIA FULIVA'],
 city=['BMW M3 (E36)','BMW M3 (E90)','BMW M4','MERCEDES-AMG CLS63','MERCEDES-BENZ E63 AMG','KIA STINGER GT','AUDI RS4 AVANT (B5)','TESLA ROADSTER','NISSAN GT-R (R35)','PORSCHE 911 CARRERA','PORSCHE 911 GT2 RS','MERCEDES-AMG GT','LAMBORGHINI AVENTADOR SV','MAZDA RX-7 VEILSIDE','NISSAN 350Z','MCLAREN F1 GTR','BMW I8','FORD MUSTANG SHELBY GT500','LAMBORGHINI HURACAN'])
POOL=dict(avenue=['city','euro'],chinatown=['jdm'],harbour=['jdm','city'],coast=['old','euro'],raceday=['race'],oldtown=['old'],desert=['usa'],winter=['rally'],castle=['old','euro'],fair=['usa','jdm'],airfield=['euro','race'],pyramids=['euro','old'],launch=['euro','city'],**{'pass':['rally','jdm']})
ALLC=[c for l in N.values() for c in l]
for s in ALL:
    d=s.d;rr=random.Random(d['id']+'v');pool=[];[pool.append(c) for k in POOL[d['id']] for c in N[k] if c not in pool];d['pool']=pool;deck=pool[:];rr.shuffle(deck);d['shots']=[]
    for kind,az,nose,back in LOOK[d['id']]:
        h,D_,rel,fov,ay,(pi_,sl,ri)=V[kind];a=math.radians(az);hx,hz=0,-.3;best=None
        for D2 in (D_,D_*.92,D_*.85,D_*.78):                 # a tight place: come closer
            px,pz=hx+math.sin(a)*D2,hz+math.cos(a)*D2
            if all(not(abs(px-b[0])<b[2]/2+1 and abs(pz-b[1])<b[3]/2+1) for b in s.b): break
        turn=az+nose*rel;f=D2/D_
        cars=[[deck.pop(0),r2([hx])[0],r2([hz])[0],round(turn,1)]]
        for bx,bz,bt in back:
            q=[bx+hx,bz+hz,0];q[2]=turn+bt if kind!='side' else turn
            if kind=='wide': q[2]=turn
            ok=all(not(abs(q[0]-b[0])<b[2]/2+2.3 and abs(q[1]-b[1])<b[3]/2+2.3) for b in s.b) and all(math.hypot(q[0]-c[1],q[1]-c[2])>3.1 for c in cars)
            if ok: cars.append([(deck or pool[:]).pop(0) if deck else pool[len(cars)],*r2(q)])
        ux,uz=math.sin(a),math.cos(a)                        # away from the car; across is (uz,-ux)
        p=[px,h,pz];p2=[px-ux*pi_+uz*sl,h+ri,pz-uz*pi_-ux*sl];k=4. if kind in('wide','tele') else 2.4
        l=[hx-ux*k,ay,hz-uz*k]
        d['shots'].append(dict(p=r2(p),l=r2(l),p2=r2(p2),fov=fov,side='l' if len(d['shots'])%2==0 else 'r',cars=cars,v=kind))
    d['cars']=d['shots'][0]['cars']
T={m[0]:m[4] for m in META}
for s in ALL:
    print(s.d['id'],len(s.d['parts']),'parts',sum(T[p[0]] for p in s.d['parts']),'tris',len(s.d['shots']),'shots')
    for b in check(s): print('   ',*b)
json.dump([s.d for s in ALL],open(sys.argv[2],'w'),separators=(',',':'))
