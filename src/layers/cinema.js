/* ===== Poly GT layer: cinematic menu. Still-frame "photo shoots" (dark studio, neon street, sunset road, foggy dawn, tunnel, concrete bunker) cut in between the moving drive-by ===== */
(function cinema(){
'use strict';
const P=window.PT8;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
/* shots: car name, set, camera start/end (x = right of the car, z = in front of its nose), lens, optional paint tint */
const C={cnt:'LAMBORGHINI COUNTACH',f40:'FERRARI F40',r34:'NISSAN SKYLINE GT-R R34',sup:'TOYOTA SUPRA A80 (JTCC)',gt2:'PORSCHE 911 GT2 RS',f1:'MCLAREN F1 GTR',dia:'LAMBORGHINI DIABLO',vey:'BUGATTI VEYRON',p918:'PORSCHE 918 SPYDER',c3:'CHEVROLET CORVETTE C3',hur:'LAMBORGHINI HURACAN',chg:'DODGE CHARGER R/T',ave:'LAMBORGHINI AVENTADOR SV',mur:'LAMBORGHINI MURCIELAGO',zon:'PAGANI ZONDA R',r8:'AUDI R8',s15:'NISSAN SILVIA S15',nsx:'HONDA NSX (NA1)',evo:'MITSUBISHI LANCER EVO X',gt350:'SHELBY GT350 (1965)',dmc:'DELOREAN DMC-12',amg:'MERCEDES-AMG GT',vip:'DODGE VIPER (GEN 5)',m3:'BMW M3 (E90)',mar:'FERRARI 575M MARANELLO',sup2:'PLYMOUTH SUPERBIRD',gal:'LAMBORGHINI DIABLO',ven:'LAMBORGHINI VENENO',t930:'PORSCHE 911 TURBO (930)',rwb:'PORSCHE 911 CARRERA RWB'};
/* cars: [name, x, z, yaw in degrees]; nose points +z at yaw 0, +yaw swings it toward +x. Cameras look from a to b over the shot. */
const row=(ns,dx,dz,x0,z0,yaw)=>ns.map((n,i)=>[n,x0+i*dx,z0+i*dz,yaw||0]);
const SH=[
 /* menu shoots: a lit exhibition hall, the cars packed in tidy formations that fill the frame beside the lettering */
 {m:1,env:'hall',cars:row([C.f40,C.zon,C.hur,C.ave,C.p918],4.2,-2.7,0,0,28),a:[[-3.35,1.05,8.2],[0,.75,0]],b:[[-2.65,1.1,8.7],[0,.75,0]],fov:34},
 {m:1,env:'hall',cars:row([C.gt2,C.p918,C.mar,C.r8,C.f40],2.7,-3.7,0,0,-28),a:[[2,1,9],[-.5,.75,-2.6]],b:[[1.2,1.1,9.6],[-.4,.75,-2.6]],fov:34},
 {m:1,env:'hall',cars:[...row([C.ven,C.f40,C.zon],3,0,-2.5,0,-24),...row([C.ave,C.hur,C.gt2],3,0,-1,-5.4,-24)],a:[[.6,1.3,10.2],[-1.6,.75,-1]],b:[[-.4,1.45,10.8],[-1.5,.75,-1]],fov:34},
 {m:1,env:'hall',cars:[[C.hur,-1.5,0,14],[C.ave,1.9,0,-14],...row([C.f40,C.zon,C.p918],3.1,0,-2.9,-5.4,0)],a:[[.2,1.15,9.8],[.2,.8,-1]],b:[[.2,1.3,9],[.2,.8,-1]],fov:34},
 {m:1,env:'hall',cars:[[C.f40,.3,0,-32],[C.gt2,-1.6,-6.4,-32],[C.zon,3.2,-6.4,-32]],a:[[3.6,.75,7.5],[0,.75,-.4]],b:[[2.7,.85,8],[0,.75,-.4]],fov:34},
 {m:1,env:'hall',cars:[[C.zon,.2,0,0],[C.ven,-2.3,-4,0],[C.mur,2.8,-4,0],[C.f40,.2,-8,0],[C.ave,5.4,-8,0]],a:[[.3,1.25,8.8],[.3,.8,-2]],b:[[.3,1.5,8],[.3,.8,-2]],fov:36},
 /* s:'r' puts the lettering on the right and the cars on the left, r rolls the camera (degrees), f2 zooms the lens during the shot */
 {m:1,s:'r',env:'hall',cars:[[C.p918,0,0,34],[C.zon,-3.4,-4.6,34],[C.ave,3.2,-5.4,34]],a:[[-3.4,.5,7.6],[.1,.75,-.4]],b:[[-2.2,.6,8],[.1,.75,-.4]],fov:34},
 /* pit lane at night */
 {m:1,env:'pit',cars:[[C.gt2,-2.6,0,32],[C.f1,1.4,0,32],[C.r8,5.4,0,32],[C.zon,9.4,0,32]],a:[[-5.6,1,9.4],[-1,.8,0]],b:[[-3.8,1.1,9.8],[-.8,.8,0]],fov:34},
 {m:1,s:'r',env:'pit',cars:[[C.f1,.4,1,-90],[C.gt2,-5.6,1.4,-90],[C.zon,-3.4,-4.8,0]],a:[[-3.3,.55,7.9],[.3,.8,.6]],b:[[-4.3,.65,7.6],[.1,.8,.6]],fov:34,r:-4},
 {m:1,env:'pit',cars:[[C.p918,-2.4,1,0],[C.f40,1.2,1,0],[C.hur,4.8,1,0],[C.mur,-.6,-4.4,0],[C.gt2,3,-4.4,0]],a:[[-.2,5.4,12.4],[-.2,.4,-.6]],b:[[-.2,3.6,12.8],[-.2,.6,-.6]],fov:34},
 /* container docks */
 {m:1,env:'docks',cars:[[C.r34,.2,0,-34],[C.sup,-3.4,-5,-34],[C.nsx,4.4,-4.6,-34]],a:[[3.4,.6,7],[-.2,.8,-.6]],b:[[2.4,.75,7.6],[-.2,.8,-.6]],fov:34,r:5},
 {m:1,s:'r',env:'docks',cars:[[C.s15,-1.8,0,18],[C.evo,1.6,-1,-6],[C.r34,-5,-3.4,30],[C.sup,-1,-6,10]],a:[[-1.2,1.5,9.8],[-.5,.8,-1]],b:[[-.4,1.2,9],[-.5,.8,-1]],fov:34},
 /* rooftop helipad */
 {m:1,env:'roof',cars:[[C.ven,0,3.6,180],[C.hur,3.6,0,-90],[C.f40,0,-3.6,0],[C.p918,-3.6,0,90]],a:[[-.3,9.6,12.4],[-1,0,.4]],b:[[2.7,9,11.8],[-1,0,.4]],fov:38},
 {m:1,s:'r',env:'roof',cars:[[C.ave,-1.9,0,16],[C.p918,1.8,0,-12],[C.zon,0,-5,0]],a:[[-.9,.5,9.4],[.6,1,-1]],b:[[.5,.6,8.8],[.6,1,-1]],fov:36},
 /* light rings */
 {m:1,env:'halo',cars:[[C.zon,0,0,-38]],a:[[1.8,.9,8.6],[-.5,1,0]],b:[[-.2,1.2,8.8],[-.5,1,0]],fov:34},
 {m:1,s:'r',env:'halo',cars:[[C.ven,0,1.2,28],[C.f1,-3.7,-2.6,28],[C.gt2,3.7,-2.2,28]],a:[[-1.8,3.4,10.4],[-.2,.6,-.4]],b:[[-3.4,2.4,10.2],[-.2,.7,-.4]],fov:36},
 /* neon street: tail lights from behind, a rolled low corner */
 {m:1,s:'r',env:'neon',cars:[[C.r34,-1.4,0,0],[C.sup,1.9,3.4,0],[C.nsx,-1.6,7.6,0],[C.s15,1.9,11.6,0],[C.evo,-1.6,16,0]],a:[[-.5,.8,-7.6],[-1.4,.8,4]],b:[[-1.3,1.1,-6.8],[-1.4,.8,4]],fov:38},
 {m:1,env:'neon',cars:[[C.hur,.2,0,-30],[C.ave,-2.4,-5.4,-10],[C.r34,3.6,-5.6,-24]],a:[[3,.5,7.4],[.2,.75,-.4]],b:[[2,.6,7.8],[.2,.75,-.4]],fov:34,r:-6},
 /* tunnel */
 {m:1,env:'tunnel',cars:[[C.gt2,.9,0,-6],[C.f40,-2.4,-5,0],[C.r8,2.9,-6.6,0],[C.vip,-1.4,-11.6,0]],a:[[.8,.6,8.2],[.5,.9,-3]],b:[[.6,.8,7],[.5,.9,-3]],fov:36,r:3},
 {m:1,s:'r',env:'tunnel',cars:[[C.chg,-.2,0,24],[C.c3,-3.6,-5.4,12],[C.gt350,2.8,-6,12]],a:[[-3,.6,7.6],[0,.85,-.6]],b:[[-2,.75,8],[0,.85,-.6]],fov:34},
 /* sunset road */
 {m:1,env:'sunset',cars:[['MAZDA 787B',.2,0,-30],['MAZDA RX-7 VEILSIDE',-1.8,-6,-14],[C.r34,4.2,-5.4,-24]],a:[[2.9,.6,7.8],[-.3,1,-1]],b:[[1.7,.75,8.2],[-.3,1,-1]],fov:34},
 {m:1,s:'r',env:'sunset',cars:[[C.cnt,-1.8,0,170],[C.f40,1.8,-3.6,184],['FERRARI 288 GTO',-2.2,-8,180]],a:[[-1.3,1,9],[-.9,1.2,-2]],b:[[-.5,1.4,8.4],[-.9,1.2,-2]],fov:36},
 /* blue hour */
 {m:1,env:'dusk',cars:[[C.vey,-1.5,0,16],[C.mar,2,0,-12],[C.p918,.3,-5.2,0]],a:[[.4,3.4,10.6],[.3,.9,-1.4]],b:[[.3,1,9.6],[.3,1.1,-1.4]],fov:34},
 {m:1,s:'r',env:'dusk',cars:[[C.sup,0,0,36],[C.r34,-3.4,-4.4,36],[C.nsx,3.6,-5,36]],a:[[-4,.55,6.9],[.1,.9,-.4]],b:[[-2.8,.7,7.6],[.1,.9,-.4]],fov:34,r:-5},
 /* red room */
 {m:1,s:'r',env:'redroom',cars:[[C.f40,0,0,30],[C.dia,-3.4,-5,30],[C.cnt,3.2,-5.4,30]],a:[[-2.8,.6,7.6],[0,.8,-.6]],b:[[-1.6,.75,8],[0,.8,-.6]],fov:34},
 {m:1,env:'redroom',cars:row([C.dia,C.ven,C.zon,C.ave],3.1,0,-2.4,0,0),a:[[-2,.55,10],[-1.2,.9,0]],b:[[-.2,.65,9.8],[-1.2,.9,0]],fov:34},
 /* concrete bunker */
 {m:1,env:'bunker',cars:[[C.chg,-1.4,0,14],[C.gt350,2,0,-14],[C.c3,.3,-5,0]],a:[[.3,1.1,9],[.3,.9,-1]],b:[[.3,.6,8.4],[.3,1,-1]],fov:34},
 {m:1,s:'r',env:'bunker',cars:row([C.mur,C.gal,C.f1,C.hur],-2.7,-3.4,.2,.6,34),a:[[-2.6,1.5,9],[0,.8,-.4]],b:[[-1.4,1.7,9.4],[0,.8,-.4]],fov:34},
 /* snow, fog, white and cream studios: the lettering turns dark here */
 {env:'arctic',cars:[[C.evo,.2,0,-32],[C.r34,-1.8,-6,-20],[C.gt2,3.8,-5.4,-28]],a:[[3.6,.9,7.6],[.2,.8,-.6]],b:[[2.4,1.05,8],[.2,.8,-.6]],fov:34},
 {s:'r',env:'dawn',cars:[[C.r8,-1.6,0,20],[C.amg,1.7,-1.4,8],[C.t930,-4.6,-4.4,30],[C.rwb,-.6,-6.4,14]],a:[[-2,4.6,10.8],[-.3,.5,-1.2]],b:[[-.8,3.4,10.8],[-.3,.6,-1.2]],fov:34},
 {m:1,env:'white',cars:[...row([C.hur,C.f40,C.p918],3,0,-2.2,2.8,0),...row([C.gt2,C.zon,C.r8],3,0,-2.2,-2.8,0)],a:[[.8,17.4,4.6],[.8,0,-.5]],b:[[.8,16,6.6],[.8,0,-.4]],fov:38},
 {s:'r',env:'white',cars:[[C.f1,0,0,38],[C.vey,3,-5,38],[C.zon,-3.6,-4.4,38]],a:[[-3.4,.8,7.4],[0,.7,-.4]],b:[[-2.4,.95,7.9],[0,.7,-.4]],fov:34},
 {env:'pale',cars:[['LANCIA STRATOS',.2,.6,-28],['LANCIA DELTA INTEGRALE',-1.6,-4.6,-28],['LANCIA 037 RALLY',3.8,-3.6,-28]],a:[[2.8,1.9,8.8],[.2,.6,-.8]],b:[[1.8,2.4,9.2],[.2,.6,-.8]],fov:34},
 /* the photo spots */
 {m:1,env:'pass',cars:[[C.f40,.2,0,-32],[C.cnt,-1.9,-5,-20],[C.dia,3.8,-4.6,-28]],a:[[3.2,.7,7.8],[-.2,1.3,-.6]],b:[[1.9,.95,8.4],[-.2,1.5,-.6]],fov:36},
 {m:1,s:'r',env:'pass',cars:[['ALFA ROMEO 8C',-1.5,.4,18],['MASERATI GRANTURISMO',1.7,-1.2,6],['ASTON MARTIN VANQUISH',-4.6,-3.4,30]],a:[[-1,5.2,10.8],[-.3,.9,-1.2]],b:[[-.4,1.1,9.6],[-.3,1.5,-1.2]],fov:36},
 {m:1,env:'coast',cars:[['FERRARI 599 GTB',-1.4,0,16],['ASTON MARTIN VANQUISH',2,0,-12],['MASERATI GRANTURISMO',.4,-4.4,0]],a:[[.5,.6,9.6],[.3,1.2,-1]],b:[[.2,1.3,9],[.3,1.4,-1]],fov:36},
 {m:1,s:'r',env:'coast',cars:[['BUGATTI DIVO',0,0,34],[C.vey,-3.6,-3.9,34],['KOENIGSEGG JESKO',3.6,-3.8,34]],a:[[-3.6,.7,7.8],[.1,1.1,-.4]],b:[[-1.6,.9,8.6],[.1,1.3,-.4]],fov:36},
 {m:1,env:'meet',cars:[['NISSAN SKYLINE GT-R R32',-1.7,.6,20],['NISSAN SKYLINE GT-R R33',1.5,.2,4],[C.r34,4.6,.6,-12],[C.s15,-.2,-5.4,8],[C.nsx,3.2,-5.4,0]],a:[[.2,3.8,11.4],[.6,.9,-1]],b:[[.8,1.1,10.4],[.6,1.3,-1]],fov:36},
 {m:1,s:'r',env:'meet',cars:[[C.sup,.2,0,-150],['MAZDA RX-7 VEILSIDE',-3.4,-3.4,-150],[C.evo,-6,-6.6,-150]],a:[[-1.8,.7,8.2],[-.2,1.2,-.6]],b:[[-3,.85,8],[-.2,1.3,-.6]],fov:36,r:-4},
 {m:1,env:'jet',cars:[[C.p918,.3,.4,-24],[C.ave,4.2,-2.4,-24]],a:[[1.6,.6,9],[.6,1.9,-1]],b:[[.4,1,9.4],[.6,2.1,-1]],fov:38},
 {m:1,s:'r',env:'jet',cars:[['BUGATTI DIVO',-1.9,.8,14],['KOENIGSEGG JESKO',1.4,.8,-10]],a:[[-.8,5,12.2],[-.3,1.8,-2]],b:[[-.3,1.6,10.8],[-.3,2.1,-2]],fov:38},
 {m:1,env:'shrine',cars:[[C.nsx,.6,1,0],[C.r34,-2.1,-3.4,0],[C.sup,3.3,-3.4,0]],a:[[.6,.5,9.4],[.5,1.8,-2]],b:[[.6,1.4,8.6],[.5,2,-2]],fov:40},
 {m:1,s:'r',env:'shrine',cars:[['MAZDA 787B',-.1,.6,32],[C.evo,-3.4,-3,32]],a:[[-2.4,.8,8.4],[0,1.6,-.6]],b:[[-1.2,.65,8.8],[0,1.8,-.6]],fov:38,r:4},
 {m:1,env:'fuel',cars:[[C.chg,.2,1,-28],[C.c3,-1.6,-4.6,-90],['DODGE CHALLENGER',5,-3.4,-28]],a:[[2,.8,9.2],[-.1,1.5,-.6]],b:[[.9,1.1,9.6],[0,1.7,-.6]],fov:38},
 {m:1,s:'r',env:'fuel',cars:[['PLYMOUTH BARRACUDA',-1.6,1,16],['CHEVROLET CAMARO Z28',1.7,1,-10],[C.gt350,-4.9,-2.4,24]],a:[[1,4.4,12],[-.3,1.6,-1.6]],b:[[-.1,1,10.6],[-.3,1.8,-1.6]],fov:38},
 {m:1,env:'pier',cars:[[C.dmc,.3,.4,-26],[C.f40,4.2,-2.6,-26]],a:[[1.4,.7,9.2],[.5,2,-1]],b:[[.3,1,9.6],[.5,2.4,-1]],fov:40},
 {m:1,s:'r',env:'pier',cars:[[C.cnt,-1.7,.6,14],[C.dia,1.5,.6,-10],['LANCIA STRATOS',-4.8,-2.6,22]],a:[[-.2,3.6,11.8],[-.3,2,-1.4]],b:[[-.6,.8,10.2],[-.3,2.4,-1.4]],fov:40},
 {m:1,env:'aurora',cars:[[C.evo,.2,0,-32],['LANCIA DELTA INTEGRALE',-1.7,-5,-24],['LANCIA 037 RALLY',4.2,-4.2,-28]],a:[[2.8,.7,8.4],[0,1.9,-.6]],b:[[1.4,.8,9],[0,2.4,-.6]],fov:42},
 {m:1,s:'r',env:'aurora',cars:[[C.r8,-1.6,.4,16],[C.t930,1.6,0,-8]],a:[[-1,.6,10],[-.3,2.4,-1]],b:[[.2,1,9.6],[-.3,2.2,-1]],fov:42},
 {m:1,env:'bridge',cars:[[C.cnt,-1,1,0],['FERRARI 288 GTO',2.6,-2.6,0],[C.t930,-1,-7,0],[C.mar,2.6,-10.6,0]],a:[[.8,.6,9.2],[.6,2.2,-3]],b:[[.4,1.4,8.6],[.6,2.6,-3]],fov:42},
 {m:1,s:'r',env:'bridge',cars:[[C.gt350,.6,1.4,180],[C.c3,-2.8,-2.4,180],[C.chg,.6,-7,180]],a:[[-1.6,.7,9.4],[-.4,2,-2]],b:[[-1,1.8,9.8],[-.4,2.4,-2]],fov:42,r:-3},
 {m:1,env:'canyon',cars:[[C.vip,.2,0,-30],['FORD GT (2017)',4,-3,-30],['CHEVROLET CHEVELLE SS',-1.8,-5,-24]],a:[[2.6,.7,8.4],[.1,1.5,-.6]],b:[[1.2,.95,9],[.1,1.8,-.6]],fov:38},
 {m:1,s:'r',env:'canyon',cars:[['FORD GT90',-1.7,.4,16],['FORD GT (2005)',1.5,.2,-8],[C.vip,-4.8,-3,26]],a:[[.6,6.4,12],[-.3,1,-2]],b:[[-.2,1.4,10.6],[-.3,1.8,-2]],fov:38},
 {m:1,env:'villa',cars:[['FERRARI 288 GTO',.2,.4,-30],['FERRARI ENZO',-1.5,-4.8,-24],['FERRARI F430',4.2,-3.4,-30]],a:[[2.6,.8,8.6],[0,1.4,-.6]],b:[[1.3,1.1,9.2],[0,1.6,-.6]],fov:38},
 {m:1,s:'r',env:'villa',cars:[['ALFA ROMEO 8C',0,.4,34],['FERRARI 458 ITALIA',-3.7,-3.4,34],['MASERATI GRANTURISMO',3.4,-4.2,34]],a:[[-2.8,2.8,9.2],[-.1,1,-.6]],b:[[-1.4,1.2,9.4],[-.1,1.5,-.6]],fov:38},
 {m:1,env:'forest',cars:[['LANCIA STRATOS',.2,.2,-32],['LANCIA 037 RALLY',4,-3,-30]],a:[[3,.6,8],[-.1,1.4,-.6]],b:[[1.6,.75,8.6],[-.1,1.6,-.6]],fov:38,r:4},
 {m:1,s:'r',env:'forest',cars:[[C.rwb,-1.6,0,18],[C.t930,1.6,-.6,-4],[C.gt2,-4.6,-3.2,28]],a:[[-1.2,4.2,11],[-.3,1.1,-1.2]],b:[[-.4,1.2,10],[-.3,1.6,-1.2]],fov:38},
 /* black and white showrooms. lt overrides the set: dark letters on the white side of a room, pale ones on the black side. spin turns the first car on its table */
 {m:1,env:'noir',cars:[[C.ave,.2,0,-30],[C.ven,-1.7,-5.2,-24],[C.mur,4.1,-3.8,-30]],a:[[2.7,.6,8.3],[-.1,1.3,-.6]],b:[[1.3,.85,9],[-.1,1.5,-.6]],fov:36},
 {m:1,s:'r',env:'noir',cars:[['BUGATTI DIVO',-1.6,.4,16],[C.vey,1.6,0,-8],['KOENIGSEGG JESKO',0,-5.4,0]],a:[[-.4,4.4,11.4],[-.3,1.2,-1.4]],b:[[-.3,1,10],[-.3,1.6,-1.4]],fov:38},
 {m:1,env:'blanc',cars:[['FERRARI ENZO',.2,.2,-30],['FERRARI 458 ITALIA',4.2,-3.4,-30],[C.f40,-1.7,-5,-24]],a:[[2.7,.7,8.4],[0,1.3,-.6]],b:[[1.3,1,9],[0,1.5,-.6]],fov:36},
 {m:1,s:'r',env:'blanc',cars:row([C.t930,C.rwb,C.gt2],-3.1,-2.8,1,.6,34),a:[[-1.5,1.6,9.4],[.9,1.1,-.6]],b:[[-.2,.8,9.8],[.9,1.4,-.6]],fov:36},
 {m:1,env:'split',cars:[[C.zon,-.8,.2,0],[C.mur,3,.2,0]],a:[[.9,.6,10.6],[.8,1.4,-1]],b:[[.8,1.6,9.6],[.8,1.5,-1]],fov:38},
 {m:1,s:'r',lt:1,env:'split',cars:[['BMW M4 GT3',-2.6,.4,14],['BMW M3 GTR (GT3)',1.2,.2,-6]],a:[[.2,4.6,11.6],[-.5,1,-1.4]],b:[[-.6,1.1,10.4],[-.5,1.5,-1.4]],fov:38},
 {m:1,env:'checker',cars:[[C.cnt,.2,.4,-28],[C.dia,4.4,-2.8,-28],['FERRARI 288 GTO',-1.4,-5,-22]],a:[[2.4,1.9,8.9],[0,1,-.6]],b:[[1.2,1,9.4],[0,1.4,-.6]],fov:36},
 {m:1,s:'r',env:'checker',cars:[['LANCIA STRATOS',0,1.6,180],['LANCIA DELTA INTEGRALE',-3.2,-1.6,180],['LANCIA 037 RALLY',-.2,-4.8,180]],a:[[-1.4,8.2,10.4],[-.6,.2,-1.4]],b:[[.4,5.6,11.6],[-.6,.5,-1.4]],fov:38},
 {m:1,spin:1,env:'stage',cars:[[C.p918,.4,0,-40]],a:[[.8,.8,9.4],[.4,1.5,0]],b:[[.4,1.5,8.6],[.4,1.4,0]],fov:36},
 {m:1,s:'r',spin:1,env:'stage',cars:[['FORD GT (2017)',0,0,20]],a:[[-1.6,4.4,8.8],[-.2,.7,0]],b:[[.6,2.4,9.6],[-.2,1,0]],fov:36},
 {m:1,env:'gallery',cars:[['ASTON MARTIN VANQUISH',.2,.2,-32],['ALFA ROMEO 8C',4.1,-3.2,-32]],a:[[2.4,.75,8.8],[0,1.6,-.6]],b:[[1.1,.95,9.4],[0,1.8,-.6]],fov:38},
 {m:1,s:'r',env:'gallery',cars:[[C.gt350,-1.6,.4,18],[C.c3,1.6,0,-6],['CHEVROLET CAMARO Z28',-4.8,-2.8,28]],a:[[-1.4,1.3,10.6],[-.3,1.8,-1.4]],b:[[-.2,1,10],[-.3,2,-1.4]],fov:38},
 {m:1,env:'opart',cars:[[C.f1,.5,.6,0],['SALEEN S7',-2.1,-3.6,0],['HENNESSEY VENOM F5',3.1,-3.6,0]],a:[[.5,.6,9.8],[.5,1.6,-2]],b:[[.5,1.7,8.8],[.5,1.7,-2]],fov:40},
 {m:1,s:'r',env:'opart',cars:[[C.nsx,0,.4,34],[C.evo,-3.5,-3.2,34]],a:[[-2.2,.7,8.8],[-.1,1.4,-.6]],b:[[-1,.9,9.2],[-.1,1.6,-.6]],fov:38,r:5},
 /* black studio */
 {env:'void',cars:row([C.f40,C.zon,C.gt2,C.p918,C.ave],3.4,4.6,-6.8,-9.2,0),a:[[-9,.8,12],[0,.7,0]],b:[[-4,.9,13],[0,.7,0]],fov:38},
 {env:'void',cars:[[C.f40,-2.5,0,10],[C.dia,2.5,.4,-10]],a:[[0,.7,9],[0,.65,0]],b:[[1.4,.8,7.4],[0,.65,0]],fov:34},
 {env:'void',cars:[[C.cnt,0,4.6,90],[C.f40,4.6,0,180],[C.dia,0,-4.6,270],[C.hur,-4.6,0,0]],a:[[0,6.6,11.5],[0,.2,.4]],b:[[3.6,6.8,10],[0,.2,.4]],fov:46},
 {env:'void',cars:[[C.zon,0,0,0],[C.ven,-3.4,-5,0],[C.ave,3.4,-5,0],[C.mur,-6.8,-10,0],[C.gal,6.8,-10,0]],a:[[0,.7,8],[0,.7,-3]],b:[[0,1.3,7],[0,.7,-3]],fov:40},
 {env:'void',cars:[...row([C.r8,C.amg,C.mar],4,0,-4,0,0),...row([C.hur,C.p918,C.ven],4,0,-4,-7,0)],a:[[0,3.2,13],[0,.4,-2.5]],b:[[2,3.6,12],[0,.4,-2.5]],fov:38},
 {env:'void',cars:[[C.gt2,0,0,35],[C.mur,-5.2,-5,-20],[C.f1,5.2,-5.4,20]],a:[[-5,.7,-9],[0,.7,0]],b:[[-2,.8,-9.5],[0,.7,0]],fov:34},
 {env:'void',cars:row([C.ven,C.f40,C.zon,C.ave],3.3,0,-5,0,0),a:[[-7,.45,6.4],[1.5,.6,0]],b:[[0,.5,7.6],[0,.6,0]],fov:42},
 {env:'void',cars:[[C.p918,-4,2,25],[C.hur,4.4,3,-30],[C.mar,0,-4,170],[C.r8,-6,-6,60],[C.ave,6.4,-5,-100],[C.dia,0,8.6,200]],a:[[0,9,10],[0,0,0]],b:[[2.4,9.6,8.6],[0,0,0]],fov:44},
 {env:'void',cars:[[C.cnt,0,0,-20],[C.zon,-4.6,-4.4,10],[C.vey,4.8,-4.8,-8]],a:[[4.6,.75,6.2],[0,.65,-.6]],b:[[2.6,.8,6.8],[0,.65,-.6]],fov:34},
 /* concrete bunker */
 {env:'bunker',cars:row([C.f1,C.mur,C.gal,C.ven,C.hur],3.75,.4,-7.5,0,0),a:[[-9,.75,9.5],[0,.7,0]],b:[[-3,.8,9.5],[2,.7,0]],fov:38},
 {env:'bunker',cars:[[C.cnt,0,0,-22],[C.f40,-5.2,-3.4,12]],a:[[2.2,.55,4.6],[.7,.55,1.6]],b:[[1.4,.6,4.4],[.6,.55,1.7]],fov:30},
 {env:'bunker',cars:[[C.gt350,-3.2,0,6],[C.chg,3.2,.2,-6],[C.sup2,0,-5.4,0]],a:[[0,.5,7.5],[0,.7,-1]],b:[[0,.6,5.8],[0,.7,-1]],fov:38},
 /* neon street */
 {env:'neon',cars:[[C.r34,-2.6,0,0],[C.sup,2.6,4,0],[C.nsx,-2.6,8.5,0],[C.s15,2.6,13,0],[C.evo,-2.6,17.5,0]],a:[[0,.75,-7.5],[0,.7,10]],b:[[.6,.8,-5.5],[0,.7,11]],fov:42},
 {env:'neon',cars:[[C.hur,0,0,-35],[C.ave,-5.4,-3,20],[C.gal,5.6,-4,-15]],a:[[-3.6,.5,6.6],[0,.5,0]],b:[[-1.8,.55,7],[.5,.5,0]],fov:34},
 {env:'neon',cars:[[C.r34,-3,0,0],[C.sup,3,0,0],[C.s15,0,-5.6,0]],a:[[0,.55,8],[0,.7,-1]],b:[[0,.7,6.2],[0,.7,-1]],fov:38},
 /* tunnel */
 {env:'tunnel',cars:[[C.f40,-2.6,0,6],[C.gt2,2.4,-5,-5],[C.zon,-2.5,-10,5],[C.vip,2.5,-15,-6]],a:[[0,.9,8],[0,.7,-6]],b:[[0,1,5.5],[0,.7,-6]],fov:40},
 {env:'tunnel',cars:[[C.chg,0,0,0],[C.sup2,-5,-5,-6],[C.c3,5,-5,6]],a:[[-5.5,.65,6.6],[0,.7,0]],b:[[-4,.7,7.2],[0,.7,0]],fov:34},
 /* foggy dawn */
 {env:'dawn',cars:[[C.p918,0,0,-30],[C.r8,-5.6,3,20],[C.amg,5.4,2,-70],[C.t930,-3.4,-5.8,55],[C.rwb,3.6,-6.6,-25]],a:[[8,5.4,10],[0,.4,-1]],b:[[6,4.2,11.5],[0,.4,-1]],fov:34},
 {env:'dawn',cars:[[C.dmc,0,0,-60],[C.m3,-6,-1,-80],[C.evo,6.2,0,-40]],a:[[-9,1.1,9],[0,.7,0]],b:[[-5,1,10.5],[0,.7,0]],fov:34},
 /* white cyclorama */
 {env:'white',cars:[[C.hur,0,0,-28],[C.ave,-5.6,-4,14],[C.gal,5.6,-4.6,-12]],a:[[5,1,8.4],[0,.6,-.6]],b:[[2.6,1.2,9.4],[0,.6,-.6]],fov:34},
 {env:'white',cars:row([C.r8,C.nsx,C.m3,C.evo,C.s15],3.2,0,-6.4,0,0),a:[[-10,.9,7.6],[0,.6,0]],b:[[-4,1,8.4],[0,.6,0]],fov:40},
 {env:'white',cars:[[C.f1,0,0,0],[C.vey,-5,-5.6,0],[C.zon,5,-5.6,0]],a:[[0,.6,9],[0,.7,-1]],b:[[0,1.2,8],[0,.7,-1]],fov:36},
 /* blue hour skyline */
 {env:'dusk',cars:[[C.r34,-2.6,0,0],[C.sup,2.6,5,0],[C.nsx,-2.6,10,0],[C.s15,2.6,15,0]],a:[[0,.8,-8],[0,.8,10]],b:[[1,.9,-6],[0,.8,11]],fov:42},
 {env:'dusk',cars:[[C.vey,0,0,-30],[C.mar,-5.4,-3,15]],a:[[5.4,.8,6.4],[0,.7,0]],b:[[3.6,.9,7],[0,.7,0]],fov:34},
 {env:'dusk',cars:[[C.p918,-3,0,0],[C.ave,3,.2,0],[C.mur,0,-6,0]],a:[[0,.6,9],[0,.7,-1]],b:[[0,.8,7.4],[0,.7,-1]],fov:38},
 /* red room */
 {env:'redroom',cars:[[C.f40,0,0,-25],[C.dia,-5,-4.5,12]],a:[[3.6,.7,6],[0,.6,0]],b:[[2.2,.75,6.6],[0,.6,0]],fov:32},
 {env:'redroom',cars:[[C.zon,-3,0,10],[C.ven,3,0,-10],[C.f1,0,-5.6,0]],a:[[0,.55,8.6],[0,.7,-1]],b:[[0,.7,7],[0,.7,-1]],fov:38},
 /* arctic road */
 {env:'arctic',cars:[[C.evo,0,0,-35],[C.sup2,-5,-4,15],[C.gt350,5.2,-4.6,-12]],a:[[5.6,.9,7],[0,.6,-.6]],b:[[3.6,1,8],[0,.6,-.6]],fov:34},
 {env:'arctic',cars:[[C.gt2,0,0,0],[C.r34,0,6,0],[C.m3,0,12,0]],a:[[8,.9,3],[0,.6,6]],b:[[8,.9,10],[0,.6,6]],fov:30},
 /* sunset road */
 {env:'sunset',cars:[['FERRARI 599 GTB',0,0,-25],[C.cnt,-5.2,-4,14]],a:[[4.6,.7,6.6],[0,.8,-1]],b:[[3,.75,7.2],[0,.8,-1]],fov:34},
 {env:'sunset',cars:[['MAZDA 787B',0,0,-30],['MAZDA RX-7 VEILSIDE',-5.6,-3.4,15],[C.r34,5.4,-4.4,-12]],a:[[5.4,.65,6.4],[0,.8,-1]],b:[[3.6,.7,7],[0,.8,-1]],fov:34},
 {env:'sunset',cars:[[C.f40,-2.6,0,0],['FERRARI 288 GTO',2.6,5,0],['FERRARI ENZO',-2.6,10,0]],a:[[0,.8,-8],[0,.9,10]],b:[[1,.9,-6],[0,.9,11]],fov:42},
 /* pale studio */
 {env:'pale',cars:[['FERRARI 288 GTO',-6,0,0],[C.f40,-2,0,0],['FERRARI F430',2,0,0],['FERRARI 458 ITALIA',6,0,0]],a:[[-11,.85,9],[-1,.6,0]],b:[[-6,.9,10],[0,.6,0]],fov:38},
 {env:'pale',cars:[['LANCIA STRATOS',0,0,-28],['LANCIA 037 RALLY',-5.6,-4,16],['LANCIA DELTA INTEGRALE',5.6,-4.6,-14]],a:[[7.4,1.2,10.6],[0,.6,-1.6]],b:[[5,1.3,11.6],[0,.6,-1.6]],fov:40},
 {env:'pale',cars:[['ALFA ROMEO 8C',-3,0,10],['MASERATI GRANTURISMO',3,0,-10],['ASTON MARTIN VANQUISH',0,-5.6,0]],a:[[0,.6,9],[0,.7,-1]],b:[[0,.8,7.4],[0,.7,-1]],fov:38},
 /* more studio sets */
 {env:'void',cars:[['FERRARI ENZO',0,0,-22],['KOENIGSEGG JESKO',-5,-4.6,12],['BUGATTI DIVO',5.2,-5,-10]],a:[[4.4,.7,6.4],[0,.6,-.6]],b:[[3,.75,7],[0,.6,-.6]],fov:34},
 {env:'bunker',cars:[['FORD GT90',-4,0,8],['FORD GT (2005)',0,-.6,0],['FORD GT (2017)',4,0,-8]],a:[[0,.8,8.8],[0,.6,-.5]],b:[[0,.9,7.6],[0,.6,-.5]],fov:38},
 {env:'neon',cars:[['NISSAN SKYLINE GT-R R32',-3.2,0,10],['NISSAN SKYLINE GT-R R33',0,-1.2,0],[C.r34,3.2,0,-10]],a:[[0,.6,8.2],[0,.65,-1]],b:[[0,.75,6.8],[0,.65,-1]],fov:38},
 {env:'tunnel',cars:[['SALEEN S7',-2.4,0,4],['HENNESSEY VENOM F5',2.4,-5.4,-4]],a:[[-3.4,.7,6.8],[0,.6,-2]],b:[[-2.2,.75,7.4],[0,.6,-2]],fov:36},
 {env:'void',cars:[['BMW M1 PROCAR',0,4.6,90],['BMW M3 GTR (GT3)',4.6,0,180],['BMW M4 GT3',0,-4.6,270],['BMW M3 (E30)',-4.6,0,0]],a:[[2,6.8,11],[0,.2,.4]],b:[[4,7,9.6],[0,.2,.4]],fov:46},
 {env:'bunker',cars:[['DODGE CHALLENGER',-6,0,0],['PLYMOUTH BARRACUDA',-2,0,0],['CHEVROLET CHEVELLE SS',2,0,0],['CHEVROLET CAMARO Z28',6,0,0]],a:[[-11,.8,9.4],[-1,.7,0]],b:[[-6,.85,10],[0,.7,0]],fov:38}];
const hdr=(c,k)=>new THREE.Color(c).multiplyScalar(k),bm=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9,envMapIntensity:.3},o||{})),em=(c,k)=>new THREE.MeshBasicMaterial({color:hdr(c,(k||2.6)*.72)}),box=(g,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(g[0],g[1],g[2]),m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o};
/* floors are glass-like: the mirrored copies of the cars underneath show through */
const floor=(w,d,c,o)=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:.1,transparent:true,opacity:.8},o||{},{/* rough enough that no lamp burns a white pool into it; the mirrored cars make the gloss */roughness:.8})));f.rotation.x=-Math.PI/2;f.receiveShadow=true;return f};
const mirr=(g,h)=>{h.traverse(o=>{if(o.isMesh)o.castShadow=false});const m=h.clone(true);m.scale.y=-1;g.add(h,m)};
/* environments: bg, fog, hemisphere, key (casts the shadows), rim, point lights, softboxes for the reflection map, geometry */
const ENV={
 void:{bg:0x010203,fog:[0x010203,18,60],hs:0x6f7f95,hg:0x05070a,hp:.28,kc:0xfff1de,kp:2.1,kp3:[6,11,7],rc:0x5b86ff,rp:1.6,rp3:[-9,4,-8],pts:[[0xff7a44,5,[5,1.6,-6]]],
  soft:[[16,5,0,9,0,1.5707,0,[2.2,2.2,2.4]],[2,8,-9,4,-1,0,1.5707,[1.2,1.5,2.6]],[2,8,9,4,-1,0,1.5707,[2.2,1.4,.9]]],
  build(g){g.add(floor(80,80,0x0a0c10));}},
 /* the menu's exhibition hall: ribbed back wall, a lit portal, rows of ceiling tubes. Everything is mirrored under the glass floor like the cars are */
 hall:{bg:0x05080d,fog:[0x070b12,16,58],hs:0x7f93ad,hg:0x080b10,hp:.42,kc:0xfff1de,kp:2.3,kp3:[5,11,8],rc:0x5b86ff,rp:1.6,rp3:[-9,5,-8],pts:[],bl:.16,
  soft:[[3,18,-4,9,0,1.5707,0,[2.6,2.7,2.9]],[3,18,4,9,0,1.5707,0,[2.6,2.5,2.4]],[2,8,-9,4,-1,0,1.5707,[1,1.4,2.4]],[2,8,9,4,-1,0,1.5707,[2,1.5,1]]],
  build(g){g.add(floor(120,120,0x0b0e13,{roughness:.78,opacity:.74,envMapIntensity:.4}));const h=new THREE.Group(),wall=bm(0x0d131c,{envMapIntensity:.25}),rib=bm(0x1c2736,{envMapIntensity:.25}),dark=bm(0x07090d,{envMapIntensity:.2}),wh=em(0xdce8ff,1.5),bl=em(0x3f8cff,1.3);
   box([90,11,.6],wall,0,5.5,-19,h);for(let i=-22;i<=22;i++)box([.35,9.6,.5],rib,i*2,5.2,-18.5,h);
   box([90,.9,1],dark,0,.45,-18.4,h);box([90,.07,.1],bl,0,.95,-17.86,h);box([90,.6,1.2],dark,0,9.9,-18.3,h);
   for(const x of[-13,-6.5,0,6.5,13]){box([.8,10,.8],dark,x+3.2,5,-15,h);/* no light strips on the left, the lettering stands there */if(x>=0)box([.09,6,.09],wh,x+3.2,4,-14.55,h)}
   for(const x of[.5,4.7,8.9,13.1]){for(let k=0;k<4;k++)box([.2,.1,3.6],wh,x,5.7,-15.5+k*5,h);box([.45,.22,22],dark,x,5.88,-8,h)}
   for(let k=0;k<5;k++)box([60,.35,.35],dark,0,6.3,-16+k*5,h);
   mirr(g,h)}},
 /* pit lane at night: a row of open, lit garages under a long fascia */
 pit:{bg:0x04060b,fog:[0x060910,20,75],hs:0x8094b0,hg:0x0a0c10,hp:.42,kc:0xfff0dc,kp:2.2,kp3:[5,10,9],rc:0x5b86ff,rp:1.4,rp3:[-9,5,-8],pts:[],bl:.16,
  soft:[[26,2.4,0,8,3,1.5707,0,[2.6,2.6,2.7]],[18,4,0,3,-12,0,0,[1.4,1.3,1.1]],[2,8,-9,4,-1,0,1.5707,[.9,1.2,2]]],
  build(g){g.add(floor(140,120,0x0d0f13,{roughness:.8,opacity:.78,envMapIntensity:.4}));const h=new THREE.Group(),con=bm(0x161a21,{envMapIntensity:.25}),dk=bm(0x090b0f,{envMapIntensity:.2}),wh=em(0xe6eeff,1.5),bl=em(0x3f8cff,1.2),inn=new THREE.MeshBasicMaterial({color:0x10151d}),col=[0x4a0f13,0x10284e,0x553f0e,0x103422];
   box([110,.8,8],con,0,5,-11,h);box([110,2.6,.5],dk,0,6.6,-7.4,h);box([110,.12,.1],bl,0,5.45,-7.1,h);box([110,.5,1.6],con,0,8.1,-7.6,h);
   for(let i=-9;i<=9;i++){const x=i*6;box([.9,4.8,7],con,x,2.4,-11.4,h);const bk=box([5.1,4.6,.2],inn,x+3,2.3,-14.6,h);box([4.2,.5,.12],bm(col[(i+20)%4],{envMapIntensity:.3}),x+3,3.7,-14.4,h);
    for(const q of[1.7,4.3])box([1.5,1.1,.7],bm(col[(i+20)%4],{envMapIntensity:.3}),x+q,.55,-14,h);if(i>=0)box([3.4,.08,.22],wh,x+3,4.52,-9.6,h);box([2.2,.8,.08],bm(0x202836,{envMapIntensity:.2}),x+3,6.6,-7.1,h)}
   for(const z of[-6.4,5.6])box([110,.02,.16],em(0xdfe6f0,.9),0,.02,z,h);for(let i=-9;i<=9;i++)box([.12,.02,3.4],em(0xdfe6f0,.6),i*6,.02,-4.6,h);mirr(g,h)}},
 /* container docks under floodlights */
 docks:{bg:0x05070c,fog:[0x080c14,18,80],hs:0x7f8fa8,hg:0x0a0b0e,hp:.42,kc:0xffe6c0,kp:2.3,kp3:[7,11,7],rc:0x4f9cff,rp:1.4,rp3:[-9,5,-8],pts:[],bl:.16,
  soft:[[14,4,4,9,4,1.5707,0,[2.7,2.4,2]],[4,4,-9,6,-3,0,1.5707,[1,1.6,2.6]],[4,4,9,6,2,0,1.5707,[2.4,1.8,1]]],
  build(g){g.add(floor(140,140,0x0c0e12,{roughness:.8,opacity:.74,envMapIntensity:.4}));const h=new THREE.Group(),R2=((n)=>()=>(n=(n*16807)%2147483647)/2147483647)(19),cs=[0x2c0d0b,0x0a1a2e,0x2e1f08,0x0b211a,0x14181e,0x1d0c14].map(c=>bm(c,{envMapIntensity:.25})),dk=bm(0x0a0c10,{envMapIntensity:.2}),wh=em(0xfff0d0,1.7);
   for(let i=-7;i<=7;i++){const n=1+(R2()*3.4|0);for(let k=0;k<n;k++){const x=i*6.5+(R2()-.5)*.5,m=cs[R2()*6|0],y=1.3+k*2.62;box([6.1,2.56,2.5],m,x,y,-15,h);for(let q=-5;q<=5;q++)box([.12,2.3,.08],m,x+q*.55,y,-13.72,h);box([6.1,.1,.1],dk,x,y+1.25,-13.72,h)}}
   for(let i=-5;i<=5;i++)for(let k=0;k<4;k++)box([9,2.56,2.5],cs[R2()*6|0],i*9.6+2,1.3+k*2.62,-24,h);
   for(const x of[3,17]){box([.3,13,.3],dk,x,6.5,-18.5,h);box([3.2,.9,.3],dk,x,12.6,-18.4,h);for(let q=-1;q<=1;q++)box([.8,.6,.1],wh,x+q,12.6,-18.2,h)}
   box([1.2,17,1.2],dk,9,8.5,-27,h);box([1.2,17,1.2],dk,24,8.5,-27,h);box([44,1.3,1.3],dk,14,16,-27,h);
   for(let i=-8;i<=8;i++)box([1.6,.02,.16],em(0xe0b030,.9),i*3.2,.02,-9.5,h);mirr(g,h)}},
 /* rooftop helipad over the city */
 roof:{bg:0x0a0a1c,fog:[0x0d0d22,40,170],hs:0x7a7fc0,hg:0x0c0a14,hp:.42,kc:0xffe2cc,kp:2.1,kp3:[6,12,7],rc:0xff6ab0,rp:1.3,rp3:[-9,4,-8],pts:[],bl:.18,
  soft:[[18,6,0,10,0,1.5707,0,[2,2,2.6]],[10,3,-9,3,-3,0,1.5707,[2,.9,1.7]],[10,3,9,3,2,0,1.5707,[1,1.4,2.5]]],
  build(g){g.add(floor(46,46,0x12131a,{roughness:.8,opacity:.92,envMapIntensity:.35}));const h=new THREE.Group(),dk=bm(0x0d0e15,{envMapIntensity:.2}),wl=em(0xe6eaff,.75),rd=em(0xff3040,2),R2=((n)=>()=>(n=(n*16807)%2147483647)/2147483647)(31);
   const ring=new THREE.Mesh(new THREE.RingGeometry(7.6,8,64),wl);ring.rotation.x=-Math.PI/2;ring.position.y=.02;h.add(ring);const r2=new THREE.Mesh(new THREE.RingGeometry(9,9.12,64),em(0xffc040,.9));r2.rotation.x=-Math.PI/2;r2.position.y=.02;h.add(r2);
   box([.5,.02,3.6],wl,-1.1,.01,0,h);box([.5,.02,3.6],wl,1.1,.01,0,h);box([1.8,.02,.5],wl,0,.01,0,h);
   for(const [w,d,x,z] of[[46,.5,0,-23],[46,.5,0,23],[.5,46,-23,0],[.5,46,23,0]])box([w,.9,d],dk,x,.45,z,h);for(let i=-3;i<=3;i++)box([.25,.25,.25],rd,i*7,1.05,-23,h);
   /* window lights are one instanced mesh, the towers another */
   const T=[],Q=[];for(let i=0;i<90;i++){const a=R2()*6.283,rr=48+R2()*70,w=6+R2()*9,hh=8+R2()*R2()*46,x=Math.cos(a)*rr,z=Math.sin(a)*rr;T.push([x,hh/2-14,z,w,hh+28,w,a]);const n=8+(R2()*16|0);for(let k=0;k<n;k++){const o=(R2()-.5)*w*.8,y=1+R2()*(hh-2);Q.push([x-Math.cos(a)*(w/2+.1)-Math.sin(a)*o,y,z-Math.sin(a)*(w/2+.1)+Math.cos(a)*o,a])}}
   const o=new THREE.Object3D(),tm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),bm(0x141528,{envMapIntensity:.15}),T.length),wm=new THREE.InstancedMesh(new THREE.BoxGeometry(.1,.5,.8),em(0xffd8a0,.75),Q.length);
   T.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.scale.set(q[3],q[4],q[5]);o.rotation.set(0,-q[6],0);o.updateMatrix();tm.setMatrixAt(i,o.matrix)});o.scale.set(1,1,1);Q.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,-q[3],0);o.updateMatrix();wm.setMatrixAt(i,o.matrix)});tm.frustumCulled=wm.frustumCulled=false;h.add(tm,wm);h.traverse(q=>{q.castShadow=false});g.add(h)}},
 /* a black room with rings of light standing behind the cars */
 halo:{bg:0x030408,fog:[0x040610,20,70],hs:0x7088b0,hg:0x05070a,hp:.38,kc:0xffffff,kp:2.2,kp3:[5,11,8],rc:0x5b86ff,rp:1.6,rp3:[-9,5,-8],pts:[],bl:.2,
  soft:[[10,10,0,9,0,1.5707,0,[2.2,2.4,2.8]],[2,9,-9,4,-1,0,1.5707,[.8,1.4,2.8]],[2,9,9,4,-1,0,1.5707,[2.4,2.4,2.6]]],
  build(g){g.add(floor(120,120,0x090b10,{roughness:.8,opacity:.7,envMapIntensity:.35}));const h=new THREE.Group();[[4.6,-7,0xeaf2ff,1.5],[6.6,-11,0x5aa0ff,1.2],[8.8,-15.5,0x2f62c8,1.1]].forEach(([q,z,c,k])=>{const t=new THREE.Mesh(new THREE.TorusGeometry(q,.09,8,72),em(c,k));t.position.set(.6,q*.62,z);h.add(t)});
   const p=new THREE.Mesh(new THREE.RingGeometry(5.4,5.5,72),em(0x9cc4ff,.9));p.rotation.x=-Math.PI/2;p.position.y=.02;h.add(p);mirr(g,h)}},
 neon:{bg:0x040208,fog:[0x0e0418,14,70],hs:0x4a2f78,hg:0x07040c,hp:.3,kc:0xff7ad8,kp:1.5,kp3:[7,9,5],rc:0x38e8ff,rp:2,rp3:[-9,4,-7],pts:[[0xff3fb0,16,[5,2.8,3]],[0x20e0ff,16,[-6,2.8,-3]]],
  soft:[[10,4,-9,5,0,0,1.5707,[.4,2.4,2.8]],[10,4,9,5,0,0,1.5707,[2.8,.5,2.2]],[14,4,0,9,0,1.5707,0,[.8,.8,1.2]]],
  build(g){g.add(floor(44,140,0x0a0912,{roughness:.22}));
   for(const s of[-1,1]){for(let i=0;i<10;i++){const h=8+(i*7%11),b=box([6,h,5],bm(0x0b0a14),s*13,h/2,-34+i*8,g);for(let k=0;k<4;k++)box([.12,.9,4.2],em(k%2?0xff3fb0:0x20e0ff,2.8),s*9.9,3+k*2.2+(i%3),-34+i*8,g)}box([.25,.05,120],em(s>0?0xff3fb0:0x20e0ff,3),s*4.9,.03,0,g)}
   for(let i=0;i<14;i++)box([.2,.04,2.6],em(0xdfe0ea,1.6),0,.03,-30+i*5,g)}},
 white:{lt:1,bg:0xcfd4d8,fog:[0xcfd4d8,22,90],hs:0xffffff,hg:0x9aa0a6,hp:.9,kc:0xffffff,kp:2.6,kp3:[6,12,7],rc:0xd0e0ff,rp:.9,rp3:[-8,4,-7],pts:[],bl:.1,
  soft:[[30,14,0,12,0,1.5707,0,[2.4,2.4,2.5]],[10,6,-9,4,-3,0,1.5707,[1.6,1.7,1.8]],[10,6,9,4,3,0,1.5707,[1.4,1.4,1.5]]],
  build(g){g.add(floor(160,160,0xc2c7cc,{roughness:.32,opacity:.92}))}},
 dusk:{bg:0x070d1f,fog:[0x0a1430,22,120],hs:0x3a5a9a,hg:0x070a14,hp:.5,kc:0xaac4ff,kp:1.5,kp3:[-7,9,8],rc:0xff9a6a,rp:1.1,rp3:[8,3,-8],pts:[[0xffd2a0,12,[4,3,5]]],bl:.16,
  soft:[[24,8,0,10,0,1.5707,0,[.8,1.1,2]],[6,4,-9,3,-2,0,1.5707,[2.2,1.5,.8]],[6,4,9,3,2,0,1.5707,[1.2,1.3,2]]],
  build(g){g.add(floor(70,240,0x0d1018,{roughness:.32,opacity:.86}));for(const s of[-1,1])box([.18,.02,200],em(0xdfe0ea,1.1),s*5.6,.02,0,g);for(let i=0;i<24;i++)box([.18,.02,2.6],em(0xdfe0ea,1.1),0,.02,-60+i*6,g);
   const R2=((n)=>()=>(n=(n*16807)%2147483647)/2147483647)(7);for(let i=0;i<46;i++){const h=6+R2()*22,x=(R2()-.5)*150,z=-70-R2()*50,w=3+R2()*5;box([w,h,w],bm(0x0a0d16),x,h/2,z,g);for(let k=0;k<6;k++)box([.5,.5,.1],em(R2()<.6?0xffd9a0:0x9ac4ff,1.6),x+(R2()-.5)*w*.8,1+R2()*(h-2),z+w/2+.06,g)}}},
 redroom:{bg:0x050102,fog:[0x050102,14,52],hs:0x6a1a22,hg:0x050203,hp:.3,kc:0xffe6e0,kp:1.9,kp3:[6,10,6],rc:0xff2a3a,rp:2,rp3:[-8,3,-7],pts:[[0xff2038,12,[-5,1.5,-4]],[0xff2038,9,[6,1.5,-6]]],bl:.14,
  soft:[[16,5,0,9,0,1.5707,0,[2,1.6,1.6]],[3,8,-9,4,-2,0,1.5707,[2.6,.3,.4]],[3,8,9,4,-2,0,1.5707,[2.6,.3,.4]]],
  build(g){g.add(floor(70,70,0x0b0507,{roughness:.3,opacity:.82}));for(let i=-6;i<=6;i++)box([.12,7,.12],em(0xff2038,2.2),i*3,3.7,-15,g);box([40,.12,.12],em(0xff2038,2.2),0,.1,-15,g);box([40,.12,.12],em(0xff2038,2.2),0,7.2,-15,g)}},
 arctic:{lt:1,bg:0xb9c9d3,fog:[0xc3d3dd,14,80],hs:0xeaf3fb,hg:0x6f808c,hp:.8,kc:0xfff6e6,kp:2.4,kp3:[-8,9,7],rc:0xaed0ff,rp:.8,rp3:[8,3,-6],pts:[],bl:.1,
  soft:[[30,12,0,12,0,1.5707,0,[2.2,2.4,2.8]],[12,5,-9,4,-3,0,1.5707,[1.4,1.5,1.8]]],
  build(g){g.add(floor(34,220,0x4f5a62,{roughness:.32,opacity:.9}));const sn=new THREE.Mesh(new THREE.PlaneGeometry(240,240),bm(0xd8e4ec));sn.rotation.x=-Math.PI/2;sn.position.y=-.03;sn.receiveShadow=true;g.add(sn);for(const s of[-1,1])box([.16,.02,200],em(0xffffff,1.1),s*5.4,.02,0,g);for(let i=0;i<22;i++)box([.16,.02,2.6],em(0xffffff,1.1),0,.02,-60+i*6,g);
   for(const s of[-1,1])for(let i=0;i<20;i++)box([2.6,.9+(i*3%5)*.15,5.4],bm(0xdfeaf1),s*(8.8+(i*7%3)*.4),.45,-70+i*8,g)}},
 dawn:{lt:1,bg:0x9fb2bd,fog:[0xa9bcc6,12,85],hs:0xe6eef4,hg:0x4a5a52,hp:.8,kc:0xfff0d0,kp:2.4,kp3:[-7,10,8],rc:0xa8c8e0,rp:.8,rp3:[8,3,-6],pts:[],
  soft:[[30,12,0,12,0,1.5707,0,[2.6,2.8,3]],[12,5,-9,4,-3,0,1.5707,[1.4,1.5,1.7]]],
  build(g){g.add(floor(70,220,0x2a2e31,{roughness:.4,opacity:.88}));const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,220),bm(0x2f4a30));gr.rotation.x=-Math.PI/2;gr.position.y=-.03;g.add(gr);for(let i=0;i<22;i++)box([.18,.02,2.6],em(0xdcd8c8,1.3),0,.02,-60+i*6,g)}},
 tunnel:{bg:0x030303,fog:[0x070503,8,50],hs:0x8a6a3a,hg:0x080604,hp:.3,kc:0xffb55a,kp:1.6,kp3:[3,6,6],rc:0xff8a2a,rp:1.5,rp3:[-4,3,-8],pts:[[0xff9a3a,22,[0,4.4,3]],[0xff9a3a,18,[0,4.4,-9]]],bl:.05,
  soft:[[12,2,0,8,0,1.5707,0,[3.2,1.7,.6]],[2,6,-8,3,0,0,1.5707,[2.4,1.2,.5]],[2,6,8,3,0,0,1.5707,[2.4,1.2,.5]]],
  build(g){g.add(floor(17,140,0x15130f,{roughness:.3,opacity:.84}));box([.6,8,140],bm(0x1c1a17),-8.3,4,0,g);box([.6,8,140],bm(0x1c1a17),8.3,4,0,g);box([17,.6,140],bm(0x1c1a17),0,8,0,g);
   for(let i=0;i<16;i++){box([2.4,.2,.5],em(0xffc070,1.5),0,7.6,-44+i*6,g);box([.3,.3,.8],em(0xffc070,1.3),-7.6,1.2,-44+i*6,g);box([.3,.3,.8],em(0xffc070,1.3),7.6,1.2,-44+i*6,g)}box([.2,.02,140],em(0xe8d8a0,1.3),-3.4,.02,0,g);box([.2,.02,140],em(0xe8d8a0,1.3),3.4,.02,0,g)}},
 /* sunset road: a painted gradient sky with a low sun and mesas in silhouette behind the cars */
 sunset:{bg:0xe0703a,fog:[0xe8804a,30,120],hs:0xff9a7a,hg:0x2a1426,hp:.5,kc:0xffa860,kp:1.6,kp3:[-6,6,-14],rc:0xffd0a0,rp:1.2,rp3:[9,5,9],pts:[],bl:.12,
  soft:[[30,6,0,3,-14,0,0,[1.6,.8,.4]],[24,8,0,10,0,1.5707,0,[1.4,.8,1]],[8,4,9,3,4,0,1.5707,[1.2,.9,1.1]]],
  build(g){g.add(floor(60,220,0x2a1820,{roughness:.28,opacity:.86}));for(const s of[-1,1])box([.18,.02,200],em(0xffe2c4,1.1),s*5.6,.02,0,g);for(let i=0;i<24;i++)box([.18,.02,2.6],em(0xffe2c4,1.1),0,.02,-60+i*6,g);
   const cv=document.createElement('canvas');cv.width=4;cv.height=256;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#120c30');gr.addColorStop(.35,'#5a1e5e');gr.addColorStop(.62,'#c8385a');gr.addColorStop(.82,'#ff6a30');gr.addColorStop(1,'#ffb050');x.fillStyle=gr;x.fillRect(0,0,4,256);
   const tx=new THREE.CanvasTexture(cv),mk=(m)=>{m.fog=false;return m};for(const [px,pz,ry] of[[0,-95,0],[-95,0,1.5707],[95,0,-1.5707],[0,95,3.1416]]){const sk=new THREE.Mesh(new THREE.PlaneGeometry(260,90),mk(new THREE.MeshBasicMaterial({map:tx})));sk.position.set(px,36,pz);sk.rotation.y=ry;g.add(sk)}
   const sun=new THREE.Mesh(new THREE.CircleGeometry(9,48),mk(new THREE.MeshBasicMaterial({color:hdr(0xffd890,1.25)})));sun.position.set(-10,6,-92);g.add(sun);
   const R2=((n)=>()=>(n=(n*16807)%2147483647)/2147483647)(11);for(let i=0;i<30;i++){const h=1+R2()*R2()*7,w=8+R2()*22,x2=(R2()-.5)*260,z=-84-R2()*6;const m=box([w,h,4],mk(new THREE.MeshBasicMaterial({color:0x2a0f2a})),x2,h/2-.3,z,g);m.receiveShadow=false;const m2=box([w,h,4],mk(new THREE.MeshBasicMaterial({color:0x2a0f2a})),z,h/2-.3,-x2,g);m2.rotation.y=1.5707;const m3=box([w,h,4],mk(new THREE.MeshBasicMaterial({color:0x2a0f2a})),x2,h/2-.3,-z,g)}}},
 /* pale studio: a warm cream cyclorama, soft light from above */
 pale:{lt:1,bg:0xece6dc,fog:[0xece6dc,16,70],hs:0xfffaf0,hg:0xb4aa9c,hp:.95,kc:0xfff4e4,kp:2.3,kp3:[5,12,6],rc:0xf0e0c8,rp:.8,rp3:[-8,5,-7],pts:[],bl:.08,
  soft:[[30,14,0,12,0,1.5707,0,[2.5,2.4,2.2]],[10,6,-9,4,-3,0,1.5707,[1.8,1.7,1.5]],[10,6,9,4,3,0,1.5707,[1.5,1.4,1.3]]],
  build(g){g.add(floor(160,160,0xe2dacd,{roughness:.36,opacity:.94}))}},
 bunker:{bg:0x08090a,fog:[0x08090a,12,55],hs:0x9aa0a6,hg:0x101214,hp:.3,kc:0xfff4e6,kp:2.2,kp3:[3,9,6],rc:0xffb070,rp:1.2,rp3:[-8,3,-8],pts:[[0xffd9a0,14,[-5,3.6,2]]],
  soft:[[18,3,0,8.6,0,1.5707,0,[2.6,2.5,2.4]],[4,8,-13,4,0,0,0,[.5,.5,.55]]],
  build(g){g.add(floor(44,44,0x2a2c2e,{roughness:.4,opacity:.86}));box([44,9,.6],bm(0x2e3033),0,4.5,-15,g);box([.6,9,44],bm(0x26282a),-15,4.5,0,g);box([.6,9,44],bm(0x26282a),15,4.5,0,g);box([44,.6,44],bm(0x1a1b1d),0,9,0,g);
   for(let i=-2;i<=2;i++){box([.5,9,.5],bm(0x3a3c3f),i*6,4.5,-13,g);for(let k=0;k<5;k++)box([.52,.45,.52],bm(k%2?0xe0b020:0x15161a),i*6,.6+k*.9,-13,g);box([5,.1,.5],em(0xfff2d8,3),i*6,8.6,-3,g);box([5,.1,.5],em(0xfff2d8,3),i*6,8.6,5,g)}}}};
/* ===== photo spots: whole places instead of studios. Built from low-poly parts, fused into a few meshes, with weather and moving parts ===== */
/* the colours here are written as they should look on screen, so they are taken out of screen gamma first */
const lin=(c,k)=>new THREE.Color(c).convertGammaToLinear(k||2.2),gl=(c,k)=>new THREE.MeshBasicMaterial({color:lin(c).multiplyScalar(Math.pow(k||1.5,1.5))}),fl=(c,o)=>bm(lin(c,1.75),Object.assign({flatShading:true,envMapIntensity:.22},o||{})),rnd=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const put=(g,geo,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
const cyl=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n||8),cone=(r,h,n)=>new THREE.ConeGeometry(r,h,n||6),ico=(r,d)=>new THREE.IcosahedronGeometry(r,d||0);
/* everything still that shares a look becomes one mesh: a place of a thousand boxes costs a dozen draw calls */
function fuse(root,cast){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),by=new Map(),gone=[];
 const walk=o=>{if(o.userData.live&&o!==root)return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.material.map&&!o.material.transparent&&!o.material.isShaderMaterial){const m=o.material,k=[m.type,m.isMeshBasicMaterial?0:m.roughness,m.metalness||0,m.envMapIntensity,m.flatShading,m.fog,m.side,o.receiveShadow&&!m.isMeshBasicMaterial].join();if(!by.has(k))by.set(k,{m,rs:o.receiveShadow,l:[]});by.get(k).l.push(o);gone.push(o)}o.children.forEach(walk)};walk(root);
 const v=new THREE.Vector3(),nm=new THREE.Matrix3(),M=new THREE.Matrix4();
 by.forEach(({m,rs,l})=>{let n=0;const gs=l.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;n+=g.attributes.position.count;return g}),P3=new Float32Array(n*3),N3=new Float32Array(n*3);let at=0;
  l.forEach((o,i)=>{const p=gs[i].attributes.position,q=gs[i].attributes.normal;M.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(M);const flip=M.determinant()<0;
   for(let j=0;j<p.count;j++){const s=flip?j-j%3+[0,2,1][j%3]:j;v.fromBufferAttribute(p,s).applyMatrix4(M).toArray(P3,at*3);v.fromBufferAttribute(q,s).applyMatrix3(nm).normalize().toArray(N3,at*3);at++}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P3,3));g.setAttribute('normal',new THREE.BufferAttribute(N3,3));
  /* baked shade: walls and props get darker towards the ground they stand on, and no two parts are exactly the same tone */
  const C3=new Float32Array(n*3),lit=m.isMeshStandardMaterial;let a2=0;{gs.forEach((q,i)=>{const c=q.attributes.position.count,tn=.93+.14*((Math.abs(P3[a2*3]*7.13+P3[a2*3+2]*3.71+P3[a2*3+1]*1.37)%1)),kc=l[i].material.color;for(let j=0;j<c;j++,a2++){const y=Math.abs(P3[a2*3+1]),flat=N3[a2*3+1]>.9&&y<.12,k=!lit||flat?1:tn*(.52+.48*sm(y/1.9));C3[a2*3]=kc.r*k;C3[a2*3+1]=kc.g*k;C3[a2*3+2]=kc.b*k}});g.setAttribute('color',new THREE.BufferAttribute(C3,3));m=m.clone();m.color.setRGB(1,1,1);m.vertexColors=true}
  const o=new THREE.Mesh(g,m);o.receiveShadow=rs;if(cast&&m.isMeshStandardMaterial)o.castShadow=true;root.add(o)});
 gone.forEach(o=>{o.parent.remove(o);if(o.geometry)o.geometry.dispose()});fuseSigns(root,inv)}
/* all the lettering of a place goes on one sheet and becomes one mesh: a street with 300 signs is one draw call */
function fuseSigns(root,inv){const l=[],pics=new Map();const walk=o=>{if(o.userData.live&&o!==root)return;const m=o.material;if(o.isMesh&&!Array.isArray(m)&&m.isMeshBasicMaterial&&m.transparent&&m.map&&m.map.image&&m.map.image.width===512&&!o.userData.fx&&m.side===THREE.FrontSide&&m.blending===THREE.NormalBlending&&o.geometry.type==='PlaneGeometry'&&!o.children.length)l.push(o);o.children.forEach(walk)};walk(root);if(l.length<5)return;
 const S=new THREE.Vector3();for(const o of l){const w=o.geometry.parameters.width*o.getWorldScale(S).x,i=o.material.map.image;let p=pics.get(i);if(!p)pics.set(i,p={i,w:0});p.w=Math.max(p.w,w)}
 const L=[...pics.values()];for(const p of L){p.tw=p.w>2.4?512:p.w>1.1?256:160;p.th=Math.max(8,Math.min(1000,Math.round(p.i.height*p.tw/512)))}L.sort((a,b)=>b.th-a.th);const W=2048;let x=4,y=4,rh=0;for(const p of L){if(x+p.tw+4>W){x=4;y+=rh+8;rh=0}p.x=x;p.y=y;x+=p.tw+8;rh=Math.max(rh,p.th)}let H=256;while(H<y+rh+4)H*=2;if(H>4096)return;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');/* white with no cover between the words, or the edges go dark */for(const p of L)c.drawImage(p.i,p.x,p.y,p.tw,p.th);
 const n=l.length,P3=new Float32Array(n*12),U=new Float32Array(n*8),C4=new Float32Array(n*16),ix=[],v=new THREE.Vector3(),M=new THREE.Matrix4();l.forEach((o,i)=>{const q=o.geometry.attributes.position,u=o.geometry.attributes.uv,p=pics.get(o.material.map.image),k=o.material.color;M.multiplyMatrices(inv,o.matrixWorld);const flip=M.determinant()<0;for(let j=0;j<4;j++){v.fromBufferAttribute(q,j).applyMatrix4(M).toArray(P3,(i*4+j)*3);U[(i*4+j)*2]=(p.x+u.getX(j)*p.tw)/W;U[(i*4+j)*2+1]=1-(p.y+(1-u.getY(j))*p.th)/H;C4.set([k.r,k.g,k.b,o.material.opacity],(i*4+j)*4)}const a=i*4;ix.push(...(flip?[a,a+1,a+2,a+2,a+1,a+3]:[a,a+2,a+1,a+2,a+3,a+1]))});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P3,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C4,4));g.setIndex(ix);const t=new THREE.CanvasTexture(cv);t.anisotropy=8;const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,vertexColors:true,alphaTest:.04}));m.frustumCulled=false;m.renderOrder=1;root.add(m);l.forEach(o=>{o.parent.remove(o);o.geometry.dispose()})}
/* a painted sky all the way round, mirrored below the horizon so that glossy ground reflects it. stops: [height 0..1, colour] */
function sky(g,stops,o){const cv=document.createElement('canvas');cv.width=4;cv.height=512;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,512);stops.forEach(([h,c])=>{gr.addColorStop(.5-h*.5,c);gr.addColorStop(.5+h*.5,c)});x.fillStyle=gr;x.fillRect(0,0,4,512);
 const m=new THREE.Mesh(new THREE.SphereGeometry(150,24,32),new THREE.MeshBasicMaterial({map:Object.assign(new THREE.CanvasTexture(cv),{encoding:THREE.sRGBEncoding}),side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-10;g.add(m);
 if(o&&o.stars){const R2=rnd(o.stars),p=[];for(let i=0;i<700;i++){const a=R2()*6.283,h=.06+R2()*.9,r=Math.sqrt(1-h*h*.8);p.push(Math.cos(a)*r*140,h*120,Math.sin(a)*r*140)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const s=new THREE.Points(q,new THREE.PointsMaterial({color:0xdfe8ff,size:1.7,sizeAttenuation:false,fog:false,transparent:true,opacity:.8,depthWrite:false}));s.renderOrder=-9;g.add(s)}
 if(o&&o.sun){const [sx,sy,sz,r,c,k]=o.sun;const d=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({color:lin(c).multiplyScalar(k||1.2),fog:false}));d.position.set(sx,sy,sz);d.lookAt(0,1,0);g.add(d)}}
/* a mountain range: faceted cones with snow on the tall ones */
function peaks(g,seed,z,n,w,h,c,snow,x0){const R2=rnd(seed),m=fl(c),s=snow&&fl(snow);for(let i=0;i<n;i++){const x=(x0||0)+(i/(n-1)-.5)*w+(R2()-.5)*w/n,hh=h*(.55+R2()*.6),r=hh*(.75+R2()*.35),zz=z-R2()*14,ry=R2()*6;put(g,cone(r,hh,6),m,x,hh/2-1,zz,0,ry);if(s&&hh>h*.75)put(g,cone(r*.36,hh*.36,6),s,x,hh*.82-1+.02*hh,zz,0,ry)}}
function pine(g,x,z,h,a,b){const y=0;put(g,cyl(.12,.16,h*.3,5),b,x,y+h*.12,z);for(let k=0;k<3;k++)put(g,cone(h*(.26-k*.06),h*.42,6),a,x,y+h*(.36+k*.23),z,0,k+x)}
function palm(g,x,z,h,t,l){for(let k=0;k<4;k++)put(g,cyl(.13,.17,h/4+.1,6),t,x+k*k*.05,h/8+k*h/4,z,0,0,-.04*k);for(let k=0;k<8;k++){const a=k*.785,o=put(g,cone(.34,2.7,4),l,x+.5+Math.cos(a)*1.1,h+.12,z+Math.sin(a)*1.1);o.rotation.set(0,-a,-1.85,'YXZ');o.scale.z=.3}}
function towers(g,seed,o){const R2=rnd(seed),m=fl(o.c||0x0b0e18),w1=gl(o.w||0xffd9a0,o.k||.8),w2=gl(o.w2||0x9ac4ff,o.k||.8);for(let i=0;i<o.n;i++){const w=3+R2()*6,h=o.h*(.25+R2()*R2()),x=(R2()-.5)*o.sx,z=o.z-R2()*(o.dz||30);box([w,h,w],m,x,h/2+(o.y||0),z,g);const q=h*w*.12|0;for(let k=0;k<q;k++)box([.5,.4,.1],R2()<.7?w1:w2,x+(R2()-.5)*w*.85,1+R2()*(h-2)+(o.y||0),z+w/2+.06,g)}}
function sign(g,txt,w,h,x,y,z,col,k,ry){const cv=document.createElement('canvas');cv.width=512;cv.height=Math.round(512*h/w);const c=cv.getContext('2d');let px=cv.height*.8;const f=()=>c.font='900 '+px+'px "PT Inter",Arial,sans-serif';f();while(c.measureText(txt).width>490){px*=.94;f()}c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,256,cv.height*.54);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),color:lin(col).multiplyScalar(k||1.3),transparent:true}));m.position.set(x,y,z);m.rotation.y=ry||0;g.add(m);return m}
/* rain, snow, petals or embers: one buffer, moved on the graphics card */
function weather(g,kind){const K={rain:{n:900,v:15,c:0xa8c4e8,a:.34,dx:.05},snow:{n:700,v:1,c:0xffffff,a:.85,s:44,w:.6},petals:{n:260,v:.8,c:0xffb0cc,a:.95,s:120,w:1.1},embers:{n:180,v:-.9,c:0xffa050,a:.9,s:22,w:.7}}[kind],R2=rnd(77),p=[],q=[],line=kind==='rain';
 for(let i=0;i<K.n;i++){const a=[(R2()-.5)*34,R2()*12,-22+R2()*30],s=R2();p.push(...a);q.push(s);if(line){p.push(a[0]+K.dx*.4,a[1]+.4,a[2]);q.push(s+2)}}
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setAttribute('q',new THREE.Float32BufferAttribute(q,1));
 const m=new THREE.ShaderMaterial({uniforms:{t:{value:0},c:{value:hdr(K.c,1)},a:{value:K.a},v:{value:K.v},s:{value:K.s||1},w:{value:K.w||0}},vertexShader:'attribute float q;uniform float t,v,s,w;void main(){float e=step(1.5,q),r=q-2.*e;vec3 p=position;float y=p.y-e*.4;p.y=mod(y-t*v*(.7+r*.6),12.)+e*.4;p.x+=sin(t*(.5+r)+r*40.)*w;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=s*(.5+r)/max(1.,-m.z);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 c;uniform float a;void main(){'+(line?'':'vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;')+'gl_FragColor=vec4(c,a);}',transparent:true,depthWrite:false});
 const o=line?new THREE.LineSegments(b,m):new THREE.Points(b,m);o.frustumCulled=false;g.add(o);return t=>{m.uniforms.t.value=t}}
const road=(g,w,d,z,c,op)=>{const f=floor(w,d,lin(c,1.5),{opacity:op||.86,envMapIntensity:.3});f.position.z=z||0;g.add(f);return f},line=(g,w,d,x,z,c,k)=>box([w,.02,d],gl(c||0xe8ecf2,k||.8),x,.015,z,g);
const ground=(g,c,y,z,w,d)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w||300,d||300),fl(c));m.rotation.x=-Math.PI/2;m.position.set(0,y,z||0);m.receiveShadow=true;g.add(m);return m};
/* light recipes: the night one keeps the cars bright against the dark, the day ones let the place carry the picture */
const NIGHT={hs:0x7f93ad,hg:0x0a0c10,hp:.42,kc:0xfff1de,kp:2.2,kp3:[5,11,8],rc:0x5b86ff,rp:1.5,rp3:[-9,5,-8],pts:[],bl:.17,soft:[[16,5,0,9,2,1.5707,0,[2.5,2.5,2.6]],[2,9,-9,4,-1,0,1.5707,[.9,1.4,2.5]],[2,9,9,4,-1,0,1.5707,[2.3,1.7,1.1]]]};
const DAY={hs:0xcfe0f4,hg:0x4a4036,hp:.75,kc:0xfff0d8,kp:2.5,kp3:[6,11,8],rc:0xffe0c0,rp:.8,rp3:[-8,5,-6],pts:[],bl:.1,soft:[[30,12,0,12,0,1.5707,0,[2,2.1,2.4]],[12,5,-9,4,-3,0,1.5707,[1.3,1.4,1.7]],[12,5,9,4,3,0,1.5707,[1.6,1.4,1.2]]]};
const spot=(base,o)=>{const e=Object.assign({},base,o),h=c=>lin(c).getHex();e.bg=h(e.bg);e.fog=[h(e.fog[0]),e.fog[1],e.fog[2]];return e};
Object.assign(ENV,{
 /* mountain pass at first light */
 pass:spot(DAY,{bg:0x8a6a78,fog:[0xb98a86,30,170],kc:0xffd2a4,hp:.6,
  build(g){sky(g,[[0,'#ffc48a'],[.12,'#f59a78'],[.3,'#a8709a'],[.6,'#46558f'],[1,'#1c2a5c']],{sun:[34,17,-138,8,0xffe2b0,1.3]});const h=new THREE.Group(),a=fl(0x1c3a2c),b=fl(0x3a2618),R2=rnd(5);
   road(g,120,17.5,1,0x23222a);line(g,120,.14,0,-5.6,0xffffff,.8);for(let i=-10;i<=10;i++)line(g,2.6,.14,i*5,3.4,0xffd070,.8);
   for(let i=-15;i<=15;i++)box([.16,.9,.16],fl(0x8d8f96),i*2.4,.4,-7.3,h);box([76,.34,.09],fl(0xc9ccd4),0,.72,-7.18,h);
   ground(g,0x39424a,-3,-90,300,166);peaks(g,3,-95,13,230,34,0x574a68,0xffd9c8);peaks(g,8,-62,12,190,17,0x39405c,0xf4c4bc);peaks(g,21,-34,12,150,8,0x263a3c);
   for(let i=0;i<46;i++){const x=(R2()-.5)*90,z=-10-R2()*16;pine(h,x,z,3+R2()*4.5,a,b)}g.add(h)}}),
 /* riviera promenade: yachts, palms and a hillside town going to bed */
 coast:spot(NIGHT,{bg:0x1a1838,fog:[0x3a2c50,40,190],kc:0xffd8b8,rc:0xff7a90,
  build(g){sky(g,[[0,'#ff9a5c'],[.07,'#f0607a'],[.2,'#7a3a86'],[.45,'#2c2a66'],[1,'#0c1030']],{stars:9,sun:[-30,24,-138,4.4,0xfff2dc,1.1]});const h=new THREE.Group(),wt=fl(0xb9bccb),ho=fl(0x8f93a8),R2=rnd(14),wl=gl(0xffd9a0,1.1);
   road(g,130,16,1.4,0x1d1e28);line(g,130,.14,0,-4.9);for(let i=-26;i<=26;i++)box([.14,.75,.14],wt,i*1.5,.4,-6.4,h);box([80,.12,.3],wt,0,.82,-6.4,h);box([130,.26,.5],wt,0,.13,-6.4,h);
   const sea=ground(g,0x141c3c,-1.3,-86,320,160);sea.material.roughness=.35;for(let i=0;i<120;i++)box([1+R2()*5,.02,.12],gl(R2()<.6?0xff9a6c:0xffd9a0,.6),(R2()-.5)*130,-1.26,-12-R2()*70,g);
   for(const [x,z,s,ry] of[[-15,-19,1,.2],[2,-24,1.25,-.15],[17,-18,.95,.3],[31,-27,1.4,0],[-32,-28,1.3,.1],[12,-40,1.6,.4]]){const y=new THREE.Group();const hl=put(y,cyl(1.5,1.05,10,4),wt,0,.1,0,0,0,1.5708);hl.scale.set(.8,1,1);put(y,cone(1.5,4,4),wt,6.9,.1,0,0,0,-1.5708).scale.set(.8,1,1);box([6.4,1,2],ho,-.8,1.5,0,y);box([4,.9,1.6],wt,-1.2,2.4,0,y);box([5.8,.24,.1],wl,-.8,1.6,1.02,y);box([3.4,.24,.1],wl,-1.2,2.4,.82,y);box([.08,2.6,.08],wt,-1.6,4,0,y);y.position.set(x,-.6,z);y.scale.setScalar(s);y.rotation.y=ry;g.add(y)}
   for(let i=0;i<150;i++){const x=(R2()-.5)*200,t=R2(),z=-88-t*34,y=t*t*26+Math.abs(x)*.05,w=3+R2()*4,hh=2.5+R2()*5;box([w,hh+y,4],[wt,ho,fl(0xb08a86),fl(0xc89a7a)][R2()*4|0],x,(y+hh)/2-1.2,z,g);for(let k=0;k<4;k++)if(R2()<.6)box([.55,.6,.1],wl,x+(k-1.5)*w*.22,y+hh*(.3+R2()*.5)-1,z+2.06,g)}peaks(g,33,-124,9,240,34,0x2c2648);
   for(const x of[-19,-11.5,-4,3.5,11,18.5])palm(h,x,-7.9,6.2,fl(0x4a372c),fl(0x1c4a38));mirr(g,h)}}),
 /* the car meet under the elevated highway, in the rain */
 meet:spot(NIGHT,{bg:0x060814,fog:[0x0b1024,24,110],kc:0xf2f6ff,rc:0xff5aa8,
  build(g){sky(g,[[0,'#2a2c5c'],[.16,'#161a3c'],[.5,'#080b1c'],[1,'#04060f']]);road(g,140,140,0,0x0c0f16,.74);const h=new THREE.Group(),con=fl(0x2a303e),dk=fl(0x0e121c),or=gl(0xffa24a,1.5),cy=gl(0x59d8ff,1.3),R2=rnd(41);
   for(const [y,z,r] of[[7.6,-20,.05],[12.2,-31,-.08]]){const d=new THREE.Group();box([130,1.1,7],con,0,0,0,d);box([130,.9,.25],con,0,.9,3.4,d);box([130,.09,.1],y<9?cy:or,0,-.62,3.45,d);for(let i=-6;i<=6;i++){box([1.7,y,1.7],con,i*10,-y/2,0,d);box([3.4,1,5.6],con,i*10,-.9,0,d);if(y<9)box([.12,y-2.4,.12],i%2?gl(0xff3fa0,1.8):cy,i*10+.95,-y/2-.3,.95,d);box([.12,3.2,.12],dk,i*10+5,2.6,3.2,d);box([.9,.12,.3],or,i*10+5.3,4.2,3.2,d)}
    for(let i=0;i<9;i++){const x=-50+R2()*100;box([.9,.18,.12],gl(i%2?0xff3b3b:0xfff0d0,1.6),x,1.5,3.2,d)}d.position.set(0,y,z);d.rotation.y=r;h.add(d)}
   for(let i=-7;i<=7;i++)line(h,.12,5,i*3.4,-7.5,0xe8ecf2,.7);line(h,60,.12,0,-10,0xe8ecf2,.7);
   for(let i=0;i<5;i++){const x=3+i*1.35;box([1.2,2.1,.9],fl([0xa01c24,0x1f4fa0,0xb8bcc6,0xa01c24,0x1f7a5a][i]),x,1.05,-11.6,h);box([1,1.2,.06],gl([0xffdfe0,0xd0e4ff,0xffffff,0xffe6d0,0xd8ffe8][i],1.1),x,1.3,-11.12,h)}
   towers(g,17,{n:44,sx:190,z:-46,dz:40,h:46});mirr(g,h);return weather(g,'rain')}}),
 /* a private jet on the apron outside its hangar */
 jet:spot(NIGHT,{bg:0x16182c,fog:[0x2a2844,36,170],kc:0xffe4c6,rc:0xff9a5a,
  build(g){sky(g,[[0,'#ff8a4a'],[.08,'#d8566a'],[.24,'#55377a'],[.5,'#1d2350'],[1,'#080c22']],{stars:4});road(g,140,140,0,0x15171f,.8);const h=new THREE.Group(),wh=fl(0xc4c9d4),gr=fl(0x59606e),nv=fl(0x16264e),dk=fl(0x0c0e14),wn=gl(0xffe2b0,1.3),j=new THREE.Group();
   put(j,cyl(1.5,1.5,13,14),wh,0,0,0,0,0,1.5708);put(j,cone(1.5,4.4,14),wh,8.7,-.12,0,0,0,-1.5708);put(j,cone(1.5,5.4,14),wh,-9.2,.35,0,0,0,1.65);box([13,.22,3.04],nv,0,-.35,0,j);
   for(let i=-4;i<=4;i++)box([.5,.55,.08],wn,i*1.25,.35,1.47,j),box([.5,.55,.08],wn,i*1.25,.35,-1.47,j);box([.9,.5,1.7],dk,7.4,.62,0,j);
   for(const s of[1,-1]){const w=new THREE.Shape([[2.2,0],[-1.4,0],[-4.6,8.6],[-3,8.6]].map(p=>new THREE.Vector2(p[0],p[1]))),wg=new THREE.ExtrudeGeometry(w,{depth:.2,bevelEnabled:false}),m=put(j,wg,wh,0,-.75,0,s*1.5708-(s<0?0:0),0,0);m.material=wh;box([1.8,1,.15],nv,-3.9,-.1,s*8.6,j);put(j,cyl(.72,.62,3.4,12),gr,-5,1.05,s*2.3,0,0,1.5708);put(j,cyl(.6,.6,.1,12),dk,-3.28,1.05,s*2.3,0,0,1.5708);box([1.2,.2,1.1],wh,-5,1,s*1.5,j)}
   const t=new THREE.ExtrudeGeometry(new THREE.Shape([[-6.4,1],[-9.6,1],[-11.6,5],[-10,5]].map(p=>new THREE.Vector2(p[0],p[1]))),{depth:.22,bevelEnabled:false});put(j,t,nv,0,0,-.11);box([1.6,.16,6],wh,-10.8,4.9,0,j);
   for(const [x,z] of[[6,0],[-1.6,2],[-1.6,-2]]){box([.18,1.6,.18],gr,x,-2,z,j);put(j,cyl(.42,.42,.4,10),dk,x,-2.7,z,1.5708)}j.position.set(2,3.1,-13.5);j.rotation.y=-.5;h.add(j);
   box([44,13,1],dk,-8,6.5,-34,h);box([40,11,.4],fl(0x3a3f50),-8,5.5,-33.4,h);for(let i=0;i<7;i++)box([.18,11,.3],gr,-26+i*6,5.5,-33.1,h);box([40,.2,.3],gl(0xffe8c8,1.5),-8,11.2,-33,h);
   for(let i=-14;i<=14;i++)box([.24,.2,.24],gl(i%2?0x3f7cff:0xffb040,2.4),i*4,.1,-22,h);line(h,120,.2,0,-7.4,0xffc040,.9);line(h,.2,18,-5,0,0xffc040,.9);peaks(g,12,-120,9,240,14,0x241f3e);mirr(g,h)}}),
 /* torii gates, lanterns and falling petals */
 shrine:spot(NIGHT,{bg:0x2a1c3c,fog:[0x5a3a5c,26,130],kc:0xffdcc4,hp:.5,rc:0xff7a9a,
  build(g){sky(g,[[0,'#ffb08a'],[.1,'#f07a92'],[.28,'#8a4a92'],[.55,'#36306e'],[1,'#12143a']],{sun:[16,26,-138,9,0xfff0dc,1]});road(g,70,70,0,0x2a2630,.8);ground(g,0x2c3a34,-.06);const h=new THREE.Group(),rd=fl(0xb0281c),bk=fl(0x17141c),st=fl(0x6a6876),pk=[fl(0xff9cbc),fl(0xf07ca2),fl(0xffc4d6)],tr=fl(0x3a2824),R2=rnd(23),li=gl(0xffb060,1.7);
   for(let i=0;i<7;i++){const z=-8.5-i*5,s=1.12-i*.02,t=new THREE.Group();for(const x of[-3.2,3.2]){put(t,cyl(.3,.36,6.2,10),rd,x,3.1,0,0,0,x<0?-.03:.03);put(t,cyl(.44,.48,.7,10),bk,x*1.02,.35,0)}box([8,.42,.42],rd,0,4.9,0,t);box([9.4,.4,.6],rd,0,6.1,0,t);box([10,.26,.8],bk,0,6.42,0,t);for(const x of[-1,1])box([.9,.24,.8],bk,x*5.2,6.52,0,t).rotation.z=x*.22;box([.5,1,.3],bk,0,5.5,.1,t);t.position.set(.6,0,z);t.scale.setScalar(s);h.add(t)}
   for(let i=0;i<8;i++)for(const x of[-5.6,6.8]){const z=-7-i*4.4;box([.8,.3,.8],st,x,.15,z,h);box([.32,1.3,.32],st,x,.9,z,h);box([.62,.55,.62],li,x,1.8,z,h);put(h,cone(.75,.5,4),st,x,2.3,z,0,.785)}
   for(let i=0;i<22;i++){const s=i%2?1:-1,x=s*(7.6+R2()*17)+.6,z=-9-R2()*26,q=3+R2()*1.6;put(h,cyl(.18,.32,q,6),tr,x,q/2,z,0,0,(R2()-.5)*.2);for(let k=0;k<5;k++)put(h,ico(1.3+R2()*.9),pk[k%3],x+(R2()-.5)*3,q+.3+R2()*1.5,z+(R2()-.5)*2.6,R2()*3,R2()*3)}
   put(g,cone(52,38,9),fl(0x4a3f70),16,17,-130,0,.4);put(g,cone(17.5,12.8,9),fl(0xf2d4dc),16,29.7,-130,0,.4);mirr(g,h);return weather(g,'petals')}}),
 /* a roadside gas station in the desert */
 fuel:spot(NIGHT,{bg:0x0a0c1e,fog:[0x141432,34,150],kc:0xfff2e0,rc:0xff4a6a,
  build(g){sky(g,[[0,'#7a3a6a'],[.1,'#3a2a66'],[.32,'#141a44'],[1,'#050819']],{stars:29});road(g,140,140,0,0x14141c,.78);const h=new THREE.Group(),wh=fl(0xa9afbd),rd=fl(0xa81a28),dk=fl(0x12141c),lit=gl(0xfff4e0,1.35),ne=gl(0xff3350,1.7),cy=gl(0x4fd4ff,1.6);
   box([17,.9,8.4],rd,2.6,5.6,-10,h);box([17.1,.14,8.5],ne,2.6,5.16,-10,h);box([17.1,.1,8.5],cy,2.6,6.1,-10,h);for(let i=0;i<4;i++)for(const z of[-12,-8.4])box([2.6,.06,.9],lit,-3.2+i*3.9,5.1,z,h);for(const x of[-3.6,8.8])box([.5,5.2,.5],wh,x,2.6,-10,h);
   for(const x of[-1.2,2.6,6.4]){box([2.2,.24,1.1],wh,x,.12,-10,h);box([.95,1.9,.62],rd,x,1.15,-10,h);box([.75,.5,.06],gl(0xd8f0ff,1.2),x,1.7,-9.66,h);box([.95,.3,.64],wh,x,2.2,-10,h)}
   box([19,4.6,6],wh,3,2.3,-21,h);box([19.4,.7,6.4],rd,3,4.7,-21,h);box([19.5,.1,6.5],ne,3,4.3,-21,h);for(let i=0;i<5;i++)box([3,2.6,.1],gl([0xffe2b0,0xffd090,0xfff0d0,0xffd8a0,0xffe8c0][i],.95),-4+i*3.5,1.9,-17.94,h);sign(g,'OPEN 24 HOURS',9,.74,2.6,5.62,-5.76,0xffffff,1.5);
   box([.4,9,.4],dk,15.4,4.5,-13,h);box([5,3.4,.5],dk,15.4,9.4,-13,h);box([5.2,.12,.6],ne,15.4,11.1,-13,h);box([5.2,.12,.6],ne,15.4,7.7,-13,h);sign(g,'POLY',4.2,1.5,15.4,10.1,-12.7,0xffffff,1.3);sign(g,'FUEL',4.2,1.3,15.4,8.6,-12.7,0xff5068,1.9);
   for(const [x,z,s] of[[-15,-15,1],[-22,-24,1.4],[24,-22,1.3],[-10,-30,1.1]]){const c=fl(0x1f4a34);put(h,cyl(.34*s,.38*s,3.6*s,7),c,x,1.8*s,z);for(const k of[-1,1]){put(h,cyl(.2*s,.2*s,1*s,6),c,x+k*.6*s,1.8*s,z,0,0,1.57);put(h,cyl(.2*s,.2*s,1.3*s,6),c,x+k*1.05*s,2.4*s,z)}}
   const R2=rnd(6),ms=fl(0x2c1c3c);for(let i=0;i<14;i++){const x=(R2()-.5)*230,w=9+R2()*16,q=5+R2()*13;put(g,cyl(w*.5,w*.8,q,7),ms,x,q/2-1,-88-R2()*30,0,R2()*6)}mirr(g,h)}}),
 /* the pier: a Ferris wheel that really turns, bulbs strung over the boardwalk */
 pier:spot(NIGHT,{bg:0x080a1e,fog:[0x141436,36,150],kc:0xffecd8,rc:0xc05aff,
  build(g){sky(g,[[0,'#5a3a8a'],[.12,'#2a2668'],[.4,'#0e1236'],[1,'#050716']],{stars:51});road(g,140,17,1,0x1c1820,.8);const h=new THREE.Group(),wd=fl(0x3a2a26),wt=fl(0xa4a8ba),R2=rnd(8);for(let i=-3;i<=3;i++)line(g,140,.05,0,i*2.4,0x6a5a50,.35);
   const sea=ground(g,0x0c1230,-1.4,-88,320,162);sea.material.roughness=.35;for(let i=0;i<150;i++)box([.6+R2()*3,.02,.14],gl([0xff5aa0,0x5ac8ff,0xffc060][R2()*3|0],.8),8+(R2()-.5)*60,-1.36,-14-R2()*50,g);
   for(let i=-24;i<=24;i++)box([.12,.9,.12],wt,i*1.6,.45,-7,h);box([80,.1,.2],wt,0,.92,-7,h);
   const W=new THREE.Group(),cs=[0xff4a8a,0x4ac8ff,0xffc040,0x8a6aff],sp=fl(0xc8ccda);for(const z of[-.9,.9]){put(W,new THREE.TorusGeometry(10,.13,6,48),gl(0xff5aa0,1.4),0,0,z);put(W,new THREE.TorusGeometry(8,.07,5,40),gl(0x5ac8ff,1.2),0,0,z);for(let k=0;k<8;k++)box([20,.12,.1],sp,0,0,z,W).rotation.z=k*.3927}
   for(let k=0;k<16;k++){const a=k*.3927,x=Math.cos(a)*10,y=Math.sin(a)*10;box([1.5,1.3,1.5],fl([0xb03060,0x2a78a8,0xb08a28,0x5a48a8][k%4]),x,y,0,W);box([1.54,.4,1.54],gl(0xffe6b8,1.1),x,y+.1,0,W);put(W,ico(.24,1),gl(cs[k%4],2.4),x*.8,y*.8,1.05)}put(W,cyl(1,1,2.6,12),gl(0xffffff,1),0,0,0,1.5708);
   fuse(W);W.userData.live=1;W.position.set(3.5,11.6,-27);g.add(W);for(const s of[-1,1])for(const z of[-1.8,1.8])box([.5,13.6,.5],wt,3.5+s*3.2,5,-27+z,g).rotation.z=s*.5;box([22,1.2,8],wd,3.5,-.6,-27,g);
   for(let q=0;q<2;q++)for(let i=0;i<34;i++){const x=-34+i*2+q,u=(x+34)%11.4/11.4-.5;put(g,ico(.11,1),gl(cs[i%4],2.2),x,4.6+u*u*5,-7.4)}for(let i=-3;i<=3;i++)box([.18,5.9,.18],wt,i*11.4+.2,2.95,-7.4,h);
   for(const [x,c1] of[[-17,0xa82840],[-24.5,0x2a5aa8],[19.5,0x2a8a6a],[27,0xb07a20]]){box([5.4,2.6,4],fl(0x4a4456),x,1.3,-14,g);box([4.4,1.3,.1],gl(0xffdca0,1.1),x,1.5,-11.96,g);for(let k=0;k<6;k++)box([.9,.16,2],k%2?fl(0xc8c4cc):fl(c1),x-2.25+k*.9,3,-11.4,g).rotation.x=.4;put(g,cone(3.8,2,4),fl(c1),x,4,-14,0,.785)}
   mirr(g,h);return t=>{W.rotation.z=t*.12}}}),
 /* a frozen lake under the northern lights */
 aurora:spot(NIGHT,{bg:0x06101e,fog:[0x0f2234,32,150],hs:0x8fb8c8,kc:0xf0f6ff,rc:0x4affb0,
  build(g){sky(g,[[0,'#1f5a66'],[.12,'#123a52'],[.4,'#0a1a34'],[1,'#040a18']],{stars:73});road(g,150,150,0,0x1c3644,.72);const h=new THREE.Group(),sn=fl(0xb4c8dc),a=fl(0x16342f),b=fl(0x2a1f1a),R2=rnd(44);
   for(let i=0;i<60;i++){const x=(R2()-.5)*110,z=-13-R2()*20,s=1+R2()*2.6;const o=put(h,ico(s,1),sn,x,-.25*s,z,R2(),R2());o.scale.y=.4}for(let i=0;i<44;i++){const x=(R2()-.5)*110,z=-17-R2()*22,q=3+R2()*5;pine(h,x,z,q,a,b);put(h,cone(q*.12,q*.2,6),sn,x,q*.96,z)}
   peaks(h,5,-92,12,220,30,0x24425a,0xc4dcec);peaks(h,15,-60,10,170,13,0x1c3448,0x9cbcd4);
   for(let i=0;i<26;i++){const o=line(g,2+R2()*6,.05,(R2()-.5)*30,-9+R2()*17,0xbfe4f4,.4);o.rotation.y=R2()*3}
   /* cabin with a warm window */box([4,2.4,3.4],fl(0x4a3226),13,1.2,-15,h);const rf=put(h,cyl(0,3.4,2,4),sn,13,3.3,-15,0,.785);rf.scale.z=.9;box([.9,.9,.1],gl(0xffb860,2),12.2,1.3,-13.25,h);box([.8,1.6,.1],fl(0x2a1a12),13.7,.9,-13.25,h);
   const U={t:{value:0}},A=new THREE.Group();[[-46,30,-125,170,34,0],[26,40,-132,190,40,2.4],[-10,24,-116,150,22,4.4]].forEach(([x,y,z,w,hh,p])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hh,90,1),new THREE.ShaderMaterial({uniforms:{t:U.t,p:{value:p}},vertexShader:'varying vec2 u;uniform float t,p;void main(){u=uv;vec3 q=position;q.z+=sin(q.x*.05+t*.22+p)*9.+sin(q.x*.13-t*.3)*3.;q.y+=sin(q.x*.04+t*.16+p)*5.;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',fragmentShader:'varying vec2 u;uniform float t,p;void main(){float r=.55+.45*sin(u.x*70.+sin(u.x*23.+t*.5)*3.+p),e=smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x),a=smoothstep(0.,.1,u.y)*pow(1.-u.y,1.5)*e*(.35+.65*r);gl_FragColor=vec4(mix(vec3(.12,1.,.55),vec3(.55,.25,1.),smoothstep(.1,.75,u.y))*a*.95,1.);}',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y,z);m.renderOrder=-8;A.add(m)});g.add(A);const B=A.clone(true);B.scale.y=-1;g.add(B);
   mirr(g,h);const w=weather(g,'snow');return t=>{U.t.value=t;w(t)}}}),
 /* on the deck of a suspension bridge above the fog */
 bridge:spot(DAY,{bg:0xd0906e,fog:[0xe0a080,26,150],kc:0xffd8ac,hp:.65,rc:0xffa070,
  build(g){sky(g,[[0,'#ffc890'],[.14,'#f89a74'],[.34,'#c06a80'],[.65,'#5a4c86'],[1,'#26305e']],{sun:[-14,13,-138,10,0xfff0c8,1.35]});road(g,17,240,-80,0x26262e);const h=new THREE.Group(),rd=fl(0x9a2c1c),d2=fl(0x701e14);for(const s of[-1,1])line(g,.14,240,s*7.2,-80);for(let i=0;i<40;i++)for(const x of[-2.4,2.4])line(g,.14,2.4,x,10-i*6);
   for(const z of[-24,-104])for(const s of[-1,1]){box([1.5,34,2],rd,s*9.4,15,z,h);if(s>0){for(const y of[11,19,27])box([19,1.6,1.5],rd,0,y,z,h);for(let k=0;k<3;k++)box([15,.3,.4],d2,0,12.6+k*8,z,h)}}
   for(const s of[-1,1]){const y=z=>{const u=(z+64)/40;return z>-24?31-(z+24)*.52:4+u*u*27};let pz=26;for(let z=22;z>=-104;z-=4){const a=[pz,y(pz)],b=[z,y(z)],L=Math.hypot(b[0]-a[0],b[1]-a[1]),o=put(h,cyl(.2,.2,L+.1,6),rd,s*9.4,(a[1]+b[1])/2,(a[0]+b[0])/2);o.rotation.x=Math.atan2(b[0]-a[0],b[1]-a[1]);if(y(z)>1)box([.07,y(z),.07],d2,s*9.4,y(z)/2,z,h);pz=z}box([.3,.3,240],rd,s*8.7,1.15,-80,h);box([.24,.2,240],rd,s*8.7,.6,-80,h);for(let i=0;i<46;i++)box([.2,1.2,.3],rd,s*8.7,.6,14-i*3,h);box([1.8,1,240],d2,s*9.4,-.6,-80,g)}
   const cl2=fl(0xf0b090,{fog:true}),R2=rnd(3);for(let i=0;i<70;i++){const o=put(g,ico(8+R2()*9,1),cl2,(R2()-.5)*260,-13+R2()*3,-20-R2()*110);o.scale.y=.45;if(Math.abs(o.position.x)<16)o.position.y-=6}peaks(g,27,-128,9,250,20,0x8a4c64);towers(g,5,{n:14,sx:70,z:-124,dz:10,h:34,c:0x7a4660,k:.7});mirr(g,h)}}),
 /* red rock canyon at midday heat */
 canyon:spot(DAY,{bg:0x7fb4dc,fog:[0xd8b498,40,210],kc:0xfff0d4,
  build(g){sky(g,[[0,'#f4d8b4'],[.12,'#a8cbe0'],[.4,'#4a90cc'],[1,'#1c559c']]);road(g,140,16,1,0x34302f,.94);line(g,140,.15,0,-5.4);for(let i=-9;i<=9;i++)line(g,3,.15,i*6,3.6,0xffc848,.9);ground(g,0xa85a34,-.06);const h=g,R2=rnd(88),c=[fl(0xa84c28),fl(0x8c3a20),fl(0xc06a38)];
   const mesa=(x,z,r,hh)=>{let y=-.5;const ry=R2()*6;for(let k=0;k<4;k++){const q=hh*(.22+R2()*.1);put(h,cyl(r*(1-k*.13),r*(1.08-k*.13),q,9),c[k%3],x,y+q/2,z,0,ry+k*.1);y+=q}};
   for(let i=0;i<15;i++){const x=(i-7)*17+(R2()-.5)*8;mesa(x,-66-R2()*44,7+R2()*9,14+R2()*22)}for(const [x,z,r,hh] of[[-24,-26,4.5,10],[27,-24,5,12],[38,-34,7,17],[-37,-32,6,14]])mesa(x,z,r,hh);
   /* the arch */const a=new THREE.Group();for(let k=0;k<=12;k++){const t=k/12*Math.PI,q=put(a,ico(2.7+R2()*.8+(k<2||k>10?1.3:0)),c[k%3],Math.cos(t)*10,Math.sin(t)*11.5,(R2()-.5)*1.4,R2()*3,R2()*3);q.scale.set(1,1.15,1.1)}a.position.set(4,-.5,-30);h.add(a);
   for(let i=0;i<40;i++)put(h,ico(.25+R2()*.7),c[R2()*3|0],(R2()-.5)*70,.05,-8.6-R2()*16,R2()*3,R2()*3);for(let i=0;i<22;i++){const x=(R2()-.5)*80,z=-9-R2()*20;for(let k=0;k<5;k++)put(h,cone(.13,.8,4),fl(0x6a7a3a),x,.35,z,(R2()-.5)*1.2,0,(R2()-.5)*1.2)}}}),
 /* sunlit arches: a white villa court */
 villa:spot(DAY,{lt:1,bg:0xe8dccb,fog:[0xf0e2d0,34,150],kc:0xfff0d6,kp:2.7,kp3:[-7,10,8],hp:.85,
  build(g){sky(g,[[0,'#fff0dc'],[.2,'#cfe4ee'],[.6,'#7fb8dc'],[1,'#4a8cc4']]);road(g,140,140,0,0xb8a894,.88);const h=new THREE.Group(),w=fl(0xe6ddd0),w2=fl(0xcfc2b0),tc=fl(0xb8583a),gr=fl(0x3c6a40),bv=fl(0xd8407a);for(let i=-10;i<=10;i++)line(g,.05,60,i*3,-10,0x9a8a78,.45);
   const n=11,S=5.2;for(let i=-n;i<=n;i++){const x=i*S;box([1.1,4.4,1.3],w,x,2.2,-13,h);box([1.5,.35,1.7],w2,x,4.4,-13,h);const sh=new THREE.Shape();sh.moveTo(-S/2,0);sh.lineTo(-S/2,4);sh.lineTo(S/2,4);sh.lineTo(S/2,0);sh.lineTo(S/2-.55,0);sh.absarc(0,0,S/2-.55,0,Math.PI,false);sh.lineTo(-S/2,0);put(h,new THREE.ExtrudeGeometry(sh,{depth:1.2,bevelEnabled:false,curveSegments:10}),w,x+S/2,4.5,-13.6)}
   box([124,.6,1.9],w2,0,8.7,-13,h);for(let i=0;i<120;i++)put(h,cyl(.26,.26,2.6,6),tc,-60+i,9.4,-13.4,1.2);box([124,9,.6],w2,0,4.5,-19,h);for(let i=-9;i<=9;i++)if(i%3)box([1.5,2.6,.1],fl(0x5a8a9a),i*S+S/2,2,-18.65,h);for(let i=-9;i<=9;i++)if(i%2){put(h,cyl(.6,.45,.9,8),tc,i*S,.45,-11.2);put(h,ico(.9,1),gr,i*S,1.7,-11.2)}
   for(let i=-9;i<=9;i++)if(i%2)for(let k=0;k<7;k++)put(h,ico(.42,0),bv,i*S+(k-3)*.42,8.5-Math.abs(k-3)*.12-(k%3)*.45,-12.35,k,i);for(let i=-5;i<=5;i++){const x=i*13+4;put(g,cone(1.5,11,7),gr,x,7.5,-25-Math.abs(i%2)*3)}mirr(g,h)}}),
 /* pine forest in the morning mist */
 forest:spot(DAY,{lt:1,bg:0xb9c9c4,fog:[0xc4d2cc,16,80],kc:0xfff2d4,kp3:[-7,10,8],
  build(g){sky(g,[[0,'#d8e2da'],[.3,'#c0d0d0'],[1,'#8fb0c0']]);road(g,140,15.5,1,0x30343a,.9);line(g,140,.14,0,-5.2);for(let i=-10;i<=10;i++)line(g,2.6,.14,i*5,3.2,0xf0e4c0,.9);ground(g,0x40583c,-.05);const R2=rnd(58),a=[fl(0x24483a),fl(0x2e5a40),fl(0x1c3c36)],b=fl(0x4a3428),rk=fl(0x7a827e);
   for(let i=0;i<150;i++){const z=-9.5-R2()*R2()*60;pine(g,(R2()-.5)*(60-z*1.4),z-4,5+R2()*6.5,a[i%3],b)}for(let i=0;i<30;i++)put(g,ico(.4+R2()*1.1),rk,(R2()-.5)*60,.1,-8.4-R2()*5,R2()*3,R2()*3);for(let i=0;i<70;i++)put(g,cone(.35,.7,5),a[1],(R2()-.5)*60,.3,-8-R2()*5)}})
});
/* black and white showrooms */
const ROOM={hs:0xffffff,hg:0x303030,hp:.5,kc:0xffffff,kp:2.2,kp3:[5,12,8],rc:0xffffff,rp:1.1,rp3:[-9,6,-7],pts:[],bl:.14};
const DARKR={soft:[[9,14,0,9.5,0,1.5707,0,[3,3,3]],[2,10,-9,4,-1,0,1.5707,[2,2,2]],[2,10,9,4,-1,0,1.5707,[2,2,2]]]},PALER={hp:.95,hg:0xb8b8b8,kp:2.3,rp:.7,bl:.08,soft:[[30,14,0,12,0,1.5707,0,[2.4,2.4,2.4]],[12,6,-9,4,-3,0,1.5707,[1.7,1.7,1.7]],[12,6,9,4,3,0,1.5707,[1.6,1.6,1.6]],[4,6,0,3,-12,0,0,[.1,.1,.1]]]};
const room=(b,o)=>spot(Object.assign({mono:1},ROOM,b),o);
/* ---------- scenes made from the packs Hakan supplied: diorama worlds (tools/menu/worlds.py) and towns and parks put together from the asset pack (tools/menu/city.py). One mesh each, colour per corner ---------- */
let MW=null;const worlds=()=>{if(MW)return MW;MW={};for(const b64 of[window.MWLD_B64,window.MCTY_B64]){if(!b64)continue;const raw=atob(b64),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);
 const d=new DataView(u.buffer),pad=()=>o+=(4-o%4)%4;let o=4;for(let k=0;k<d.getUint32(0,true);k++){const ln=u[o],name=String.fromCharCode(...u.slice(o+1,o+1+ln));o+=1+ln;pad();const nv=d.getUint32(o,true),nt=d.getUint32(o+4,true),gc=[u[o+8],u[o+9],u[o+10]],flags=u[o+11],hole=[d.getFloat32(o+12,true),d.getFloat32(o+16,true),d.getFloat32(o+20,true)],np=d.getUint32(o+24,true);o+=28;
  const who=[];for(let i=0;i<np;i++){who.push([d.getFloat32(o,true),d.getFloat32(o+4,true),d.getFloat32(o+8,true)]);o+=12}
  const q=new Int16Array(u.buffer.slice(o,o+nv*6));o+=nv*6;const col=new Float32Array(nv*3);for(let i=0;i<col.length;i++)col[i]=Math.pow(u[o+i]/255,1.75);o+=nv*3;pad();
  const wide=nv>65535,idx=new(wide?Uint32Array:Uint16Array)(u.buffer.slice(o,o+nt*3*(wide?4:2)));o+=nt*3*(wide?4:2);pad();
  const pos=new Float32Array(nv*3);for(let i=0;i<pos.length;i++)pos[i]=q[i]/400;MW[name]={nv,pos,col,idx,gc,flags,hole,who,g:null}}}return MW};
const place=(name,o)=>spot(DAY,Object.assign({noMir:1,bl:.08,build(g){const w=worlds()[name];if(!w)return;if(!w.g){w.g=new THREE.BufferGeometry();w.g.setAttribute('position',new THREE.BufferAttribute(w.pos,3));w.g.setAttribute('color',new THREE.BufferAttribute(w.col,3));w.g.setIndex(new THREE.BufferAttribute(w.idx,1));w.g.computeVertexNormals()}
 const m=new THREE.Mesh(w.g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.82,metalness:0,envMapIntensity:.25}));m.receiveShadow=true;m.castShadow=true;m.userData.live=1;g.add(m);
 /* the land round the scene, with a square left open where a diorama tile sits, so its water and hollows show */
 const sh=new THREE.Shape();sh.absarc(0,0,240,0,Math.PI*2,false);const[hx,hz,hh]=w.hole;if(hh>0){const h=new THREE.Path();h.moveTo(hx-hh,-hz-hh);h.lineTo(hx-hh,-hz+hh);h.lineTo(hx+hh,-hz+hh);h.lineTo(hx+hh,-hz-hh);h.closePath();sh.holes.push(h)}
 const G=new THREE.Mesh(new THREE.ShapeGeometry(sh,48),bm(new THREE.Color(...w.gc.map(v=>Math.pow(v/255,1.75))),{roughness:.9,envMapIntensity:.15}));G.rotation.x=-Math.PI/2;G.position.y=-.06;G.receiveShadow=true;g.add(G);
 const ppl=new THREE.Group();ppl.userData.live=1;g.add(ppl);if(P.menuPerson)w.who.forEach(([x,z,ry],i)=>{const q=P.menuPerson(i*7+name.length*3);if(q){q.position.set(x,0,z);q.rotation.y=ry;ppl.add(q)}})}},o));
if(window.MWLD_B64||window.MCTY_B64){
 const SKY={lavarail:0xd8895a,trenches:0xb7a58c,airfield:0x93a3b8,beach:0x9fd0e4,depot:0xaebccb,fort:0x8a7a6c,dinos:0xc86a48,farm:0xa8cce0,moon:0x10121c,village:0x2a2848,pumpkins:0x584a70,camp:0x93b8a8,castle:0x39404e,canyon:0xe0b890,oasis:0xe8c090,
  downtown:0x9ab4d0,chinatown:0xd89878,temple:0xc8a8b8,oldtown:0xb8b0a0,paddock:0xa8bcd0,grandstand:0x8fb0d8,fair:0x9fd0e4,spaceport:0x1a1c2a,pines:0xa8c8c0},DARK=['moon','village','pumpkins','castle','spaceport'];
 const W_=worlds(),cars=Object.values(C),shots=[];let n=0;
 for(const name in W_){const w=W_[name],sky=SKY[name]||0xa0b4c8;ENV[name]=place(name,{bg:sky,fog:[sky,42,160],kc:DARK.includes(name)?0xc8d4ff:0xffecd0,kp:DARK.includes(name)?2.1:2.5});
  const two=[cars[(n*2)%cars.length],cars[(n*2+1)%cars.length]];n++;
  for(const[side,bit,at]of[[1,0,[[0,.8,-30],[.6,-5,-30]]],[-1,2,[[0,.8,30],[-.6,-5,30]]]]){if(!(w.flags>>bit&1))continue;const l=[[two[0],...at[0]]];if(w.flags>>(bit+1)&1)l.push([two[1],...at[1]]);
   shots.push(Object.assign({m:1,env:name,cars:l,a:[[3.6*side,2,9.6],[-1.2*side,.9,-.8]],b:[[2.4*side,2.3,10],[-1.2*side,.9,-.8]],fov:38},side<0?{s:'r'}:{}))}}
 /* the scenes built by hand are retired from the menu, these take their place */
 if(shots.length)SH.splice(0,SH.length,...shots)}
function tiles(g,n,q){const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');x.fillStyle='#e9e9e9';x.fillRect(0,0,64,64);x.fillStyle='#0d0d0f';x.fillRect(0,0,32,32);x.fillRect(32,32,32,32);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(n,n);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.magFilter=THREE.NearestFilter;const f=floor(n*q,n*q,0xffffff,{map:t,opacity:.84,envMapIntensity:.35});g.add(f)}
function art(g,kind,w,h,x,y,z,ry){const cv=document.createElement('canvas');cv.width=512;cv.height=Math.round(512*h/w);const c=cv.getContext('2d'),W=512,H=cv.height;c.fillStyle='#f2f2f2';c.fillRect(0,0,W,H);c.fillStyle='#111';c.strokeStyle='#111';c.textAlign='center';c.textBaseline='middle';
 if(kind===0){c.beginPath();c.arc(W/2,H/2,H*.36,0,7);c.fill();c.fillStyle='#f2f2f2';c.font='900 '+H*.4+'px "PT Inter",Arial';c.fillText('27',W/2,H*.52)}
 else if(kind===1){for(let i=-2;i<3;i++){c.save();c.translate(W/2+i*W*.17,H/2);c.transform(1,0,-.45,1,0,0);c.fillRect(-W*.045,-H,W*.09,H*2);c.restore()}}
 else if(kind===2){c.font='900 '+H*.62+'px "PT Inter",Arial';c.fillText('GT',W/2,H*.53)}
 else if(kind===3){c.lineWidth=H*.045;for(let i=1;i<7;i++){c.beginPath();c.arc(W*.5,H*.5,H*.075*i,0,7);c.stroke()}}
 else{const q=H/6;for(let a=0;a<W/q;a++)for(let b=0;b<6;b++)if((a+b)%2)c.fillRect(a*q,b*q,q,q)}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:Object.assign(new THREE.CanvasTexture(cv),{encoding:THREE.sRGBEncoding}),color:0xd8d8d8}));m.position.set(x,y,z);m.rotation.y=ry||0;g.add(m);return m}
Object.assign(ENV,{
 /* black: gloss floor, slatted walls, one huge light panel in a black ceiling */
 noir:room(DARKR,{bg:0x060607,fog:[0x060607,20,70],build(g){road(g,90,90,0,0x101012,.66);const h=new THREE.Group(),bk=fl(0x1c1c1f),sl=fl(0x2c2c30),wh=gl(0xffffff,1.25),R=16;box([70,12,.6],bk,0,6,-R-.6,h);for(let i=-50;i<=50;i++)box([.22,10.6,.5],sl,i*.62,5.3,-R,h);
   for(const s of[-1,1]){box([.6,12,50],bk,s*21,6,0,h);for(let i=0;i<34;i++)box([.5,10.6,.22],sl,s*20.4,5.3,-15+i*.8,h)}box([62,.08,.1],wh,0,.06,-R+.3,h);box([62,.08,.1],wh,0,8.6,-R+.32,h);
   box([44,.3,44],bk,0,9.4,-4,h);for(let i=0;i<5;i++)for(let k=0;k<3;k++)box([3.3,.1,2.2],wh,-6.4+i*3.6,7.4,-14.6+k*2.6,h);for(const x of[-8.4,10])box([.12,.5,8.4],sl,x,7.5,-12,h);for(const z of[-16,-8])box([18.6,.5,.12],sl,.8,7.5,z,h);mirr(g,h)}}),
 /* white: pillars, a cove of light behind the back wall and black shadow gaps */
 blanc:room(PALER,{lt:1,bg:0xe2e2e2,fog:[0xe6e6e6,30,120],build(g){road(g,120,120,0,0xcfcfcf,.8);const h=new THREE.Group(),w=fl(0xe4e4e4),w2=fl(0xcdcdcd),bk=fl(0x161618),wh=gl(0xffffff,1.15);
   box([80,14,.6],w2,0,7,-19,h);box([80,.35,.4],bk,0,.17,-18.6,h);for(let i=-9;i<=9;i++){const x=i*4.4;box([2.9,8.4,.5],w,x,5,-17.6,h);box([2.9,.12,.2],wh,x,.75,-17.5,h);box([.1,8.4,.1],bk,x+2.2,5,-18.6,h)}
   for(let i=-3;i<=3;i++)if(i){put(h,cyl(.75,.75,10,28),fl(0xeeeeee,{flatShading:false}),i*7.4+.4,5,-13.4);put(h,cyl(.95,.95,.3,28),bk,i*7.4+.4,.15,-13.4)}
   for(let k=0;k<5;k++){box([60,.5,.5],bk,0,9.2,-16+k*5,h);box([60,.08,1.5],wh,0,9.1,-13.6+k*5,h)}mirr(g,h)}}),
 /* one half black, one half white, the seam runs under the cars */
 split:room(Object.assign({},DARKR,{hp:.7,rp:.9}),{bg:0x1a1a1b,fog:[0x707070,60,200],build(g){for(const [s,c,o] of[[-1,0x0c0c0e,.72],[1,0xd4d4d4,.82]]){const f=floor(60,80,lin(c,1.5),{opacity:o,envMapIntensity:.3});f.position.x=.9+s*30;g.add(f)}
   const h=new THREE.Group(),bk=fl(0x141416),b2=fl(0x26262a),w=fl(0xe8e8e8),w2=fl(0xc6c6c6),wh=gl(0xffffff,1.3);box([60,14,.6],bk,-29.1,7,-15,h);box([60,14,.6],w,30.9,7,-15,h);
   for(let i=0;i<13;i++){box([.9,11-i*.5,.6],i%2?b2:bk,-.2-i*1.9,(11-i*.5)/2,-14.4+Math.sin(i*.5)*.5,h);box([.9,11-i*.5,.6],i%2?w2:w,2-(-i*1.9),(11-i*.5)/2,-14.4+Math.sin(i*.5)*.5,h)}
   /* a square arch in the opposite colour on either side of the seam */box([5.2,.7,1],w,-1.7,7.6,-12.4,h);box([.7,7.9,1],w,-4,3.95,-12.4,h);box([5.2,.7,1],bk,3.5,7.6,-12.4,h);box([.7,7.9,1],bk,5.8,3.95,-12.4,h);
   box([.07,.02,40],gl(0xffffff,1),.9,.012,5,g);box([24,.1,.5],wh,-12,9.4,-9,h);mirr(g,h)}}),
 /* a chequered floor under a black ceiling full of round lamps */
 checker:room(DARKR,{bg:0x0a0a0b,fog:[0x0c0c0d,24,90],hp:.62,build(g){tiles(g,40,2.6);const h=new THREE.Group(),bk=fl(0x18181a),w=fl(0xd2d2d2),wh=gl(0xffffff,1.35);box([90,14,.6],bk,0,7,-18,h);for(let i=-10;i<=10;i++){box([2,6.4,.4],bk,i*3.6,3.6,-17.4,h);box([2.3,.12,.5],w,i*3.6,6.9,-17.4,h);box([.12,6.4,.5],w,i*3.6-1.1,3.6,-17.4,h);box([.12,6.4,.5],w,i*3.6+1.1,3.6,-17.4,h)}box([90,.5,.5],w,0,.25,-17.2,h);box([90,.16,.6],w,0,8,-17.2,h);
   for(let i=-4;i<=4;i++)for(let k=0;k<3;k++){const x=i*3.8+1.2,z=-14+k*4.2;put(h,cyl(.95,1.15,.5,24),bk,x,7.5,z);put(h,cyl(.92,.92,.06,24),wh,x,7.24,z);box([.05,3,.05],bk,x,9,z,h)}mirr(g,h)}}),
 /* a white turntable in a black room, a ring lamp hanging over it */
 stage:room(DARKR,{bg:0x050506,fog:[0x050506,18,70],build(g){road(g,90,90,0,0x0e0e10,.7);const h=new THREE.Group(),bk=fl(0x1b1b1e),wh=gl(0xffffff,1.5),sm=o=>Object.assign({flatShading:false},o);
   const rim=new THREE.Mesh(new THREE.RingGeometry(3.5,3.62,96),gl(0xffffff,1.5));rim.rotation.x=-Math.PI/2;rim.position.set(.2,.02,0);g.add(rim);const r2=new THREE.Mesh(new THREE.RingGeometry(3.95,4,96),gl(0xffffff,.8));r2.rotation.x=-Math.PI/2;r2.position.set(.2,.02,0);g.add(r2);for(let i=0;i<48;i++){const a=i*.1309,m=box([.03,.02,.24],gl(0xffffff,.8),.2+Math.cos(a)*3.78,.015,Math.sin(a)*3.78,g);m.rotation.y=-a+1.5708}
   const t=put(h,new THREE.TorusGeometry(3.6,.14,10,80),wh,.3,5.1,-3.4,1.5708-.32);const t2=put(h,new THREE.TorusGeometry(5.2,.07,8,90),gl(0xffffff,1),.3,6.1,-5.4,1.5708-.38);for(let i=0;i<4;i++){const a=i*1.5708+.785;box([.03,6,.03],bk,.3+Math.cos(a)*3.6,8,-3.4+Math.sin(a)*3.4,h)}
   for(let i=-16;i<=16;i++){const a=i*.095,x=Math.sin(a)*17,z=-Math.cos(a)*17+1;const m=box([1.25,10,.4],bk,x,5,z,h);m.rotation.y=-a;if(i%2===0){const q=box([.07,7.4,.07],gl(0xffffff,.75),Math.sin(a+.0475)*16.7,4.4,-Math.cos(a+.0475)*16.7+1,h);q.rotation.y=-a}}mirr(g,h)}}),
 /* a white gallery with black and white prints */
 gallery:room(PALER,{lt:1,bg:0xdedede,fog:[0xe4e4e4,34,130],build(g){road(g,120,120,0,0x2a2a2c,.7);const h=new THREE.Group(),w=fl(0xe6e6e6),bk=fl(0x141416),wh=gl(0xffffff,1.2);box([90,11,.6],w,0,5.5,-13,h);box([90,.4,.3],bk,0,.2,-12.6,h);
   for(let i=-5;i<=5;i++){const x=i*6.6+1,k=((i+5)*2)%5;box([5,3.7,.24],bk,x,3.95,-12.62,h);art(h,k,4.6,3.3,x,3.95,-12.48);box([.5,.16,.5],bk,x,7.5,-11.2,h);put(h,cyl(.1,.16,.4,10),bk,x,7.25,-11.4,.5)}
   box([90,.12,.16],bk,0,7.62,-11.2,h);for(let i=-7;i<=7;i++)box([3.6,.08,.9],wh,i*5+1,9.3,-9.4,h);box([90,.3,16],fl(0xd6d6d6),0,9.8,-6,h);for(const x of[-9.4,10.6]){box([3.4,.45,1],bk,x,.5,-10.4,h);for(const q of[-1.4,1.4])box([.12,.4,.9],bk,x+q,.2,-10.4,h)}mirr(g,h)}}),
 /* black and white frames one inside the other, all the way to a white door */
 opart:room(DARKR,{bg:0x0a0a0b,fog:[0x101012,40,160],hp:.8,build(g){road(g,60,120,-20,0x111113,.68);const h=new THREE.Group(),bk=fl(0x0c0c0e),w=fl(0xdadada);for(let i=0;i<22;i++){const m=i%2?w:bk,z=6-i*2.2,s=1-i*.012,X=9.4*s,Y=7.6*s,r=i*.0;const f=new THREE.Group();box([X*2+3,1.5,2.2],m,0,Y+.75,0,f);for(const q of[-1,1])box([1.5,Y+1.5,2.2],m,q*(X+.75),(Y+1.5)/2,0,f);f.position.set(.5,0,z);f.rotation.z=r;h.add(f)}
   box([22,12,.4],gl(0xffffff,1.05),.5,6,-43.4,h);for(let i=0;i<10;i++)box([17,.02,1.1],gl(0xe8e8e8,.75),.5,.012,-7.7-i*4.4,g);mirr(g,h)}})
});
/* rain on the neon street and the docks, embers in the red room */
for(const [k,w] of[['neon','rain'],['docks','rain'],['redroom','embers']]){const b=ENV[k].build;ENV[k].build=g=>{b(g);return weather(g,w)}}
P.cineKit={ENV,box,put,fl,gl,em,bm,lin,cyl,cone,ico,rnd,line,pine,palm,towers,sign,art,fuse,car(n,sc){const c=carById(n);return c&&build(sc,c.id)}};
const envTex={};let PM=null;
function envMap(name){if(envTex[name])return envTex[name];PM=PM||new THREE.PMREMGenerator(R);const e=ENV[name],sc=new THREE.Scene();sc.background=new THREE.Color(e.hp>=.8?0x8a96a0:0x050608);
 for(const q of e.soft){const m=new THREE.Mesh(new THREE.PlaneGeometry(q[0],q[1]),new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(q[7][0],q[7][1],q[7][2]),side:THREE.DoubleSide}));m.position.set(q[2],q[3],q[4]);m.rotation.set(q[5],q[6],0);sc.add(m)}
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(18,18,16,24,1,true),new THREE.MeshBasicMaterial({color:0x101216,side:THREE.BackSide}));wall.position.y=6;sc.add(wall);return envTex[name]=PM.fromScene(sc,.03).texture}
let SRC=null;const cache={};
function carById(n){return P.CARS&&P.CARS.find(c=>c.name===n)}
function build(sc,id){if(cache[id])return cache[id];const car=P.BYID[id],idx=P.modelOf(id,0),src=typeof CAR_MODELS!=='undefined'&&CAR_MODELS[idx];if(!src)return null;
 const model=src.clone(true),g=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);g.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);g.scale.setScalar(k);const outer=new THREE.Group();g.rotation.y=(sz.x>sz.z?Math.PI/2:0)+(window.__cinFlip?0:Math.PI);outer.add(g);
 outer.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m&&m.isMeshStandardMaterial)m.envMapIntensity=.55})}});
 return cache[id]={g:outer,L:Math.max(sz.x,sz.z)*k}}
function photo(){const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.25,300),hemi=new THREE.HemisphereLight(0xffffff,0x222222,1),key=new THREE.DirectionalLight(0xffffff,2),rim=new THREE.DirectionalLight(0xffffff,1),p1=new THREE.PointLight(0xffffff,0,26),p2=new THREE.PointLight(0xffffff,0,26),env=new THREE.Group(),fade=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:1,depthTest:false,depthWrite:false,fog:false}));
 key.castShadow=true;key.shadow.mapSize.set(4096,4096);key.shadow.bias=-.0005;key.shadow.radius=4;{const sh=key.shadow.camera;sh.left=-16;sh.right=16;sh.top=16;sh.bottom=-16;sh.near=1;sh.far=60}sc.add(hemi,key,key.target,rim,p1,p2,env,cam);fade.renderOrder=999;fade.position.z=-.3;cam.add(fade);const sets={};let curEnv=null,curCars=[],curBl=.2;
 return{sc,cam,fade,dirty:1,get bl(){return curBl},get cars(){return curCars},set(s){this.dirty=1;const e=ENV[s.env];curBl=e.bl||.2;if(curEnv!==s.env){/* each set is built once and then only switched on and off, the menu visits them all day */if(sets[curEnv])sets[curEnv].visible=false;let q=sets[s.env];if(!q){q=sets[s.env]=new THREE.Group();const a=e.build(q);fuse(q);const b=P.cineDress?P.cineDress(s.env,q,sc):null;q.userData.anim=typeof a==='function'||b?t=>{if(typeof a==='function')a(t);if(b)b(t,cam)}:null;env.add(q)}this.anim=q.userData.anim;q.visible=true;curEnv=s.env}
  sc.background=new THREE.Color(e.bg);sc.environment=envMap(s.env);sc.fog=new THREE.Fog(e.fog[0],e.fog[1],e.fog[2]);hemi.color.setHex(e.hs);hemi.groundColor.setHex(e.hg);hemi.intensity=e.hp*.6;key.color.setHex(e.kc);key.intensity=e.kp*.5;key.position.set(...e.kp3);rim.color.setHex(e.rc);rim.intensity=e.rp*(s.m?.16:.55);/* the menu shots keep the floor glare down, it sits right behind the lettering */rim.position.set(...e.rp3);
  [p1,p2].forEach((p,i)=>{const q=e.pts[i];p.intensity=q?q[1]*(s.m?.16:.4):0;if(q){p.color.setHex(q[0]);p.position.set(...q[2])}});
  curCars.forEach(o=>sc.remove(o));curCars=[];let ok=true;const used=new Set(s.cars.map(q=>q[0]));s.cars.forEach((q,i)=>{let c=carById(q[0]),b=c&&build(sc,c.id);
   /* a menu formation never has a hole: a car whose model is not there is replaced */
   if(!b&&s.m)for(const n of Object.values(C)){if(used.has(n))continue;c=carById(n);b=c&&build(sc,c.id);if(b){used.add(n);break}}
   if(!b){if(i===0)ok=false;return}const o=b.g.clone(true);o.position.set(q[1],0,q[2]);o.rotation.y=(q[3]||0)*Math.PI/180;sc.add(o);curCars.push(o);if(e.noMir)return;const m=o.clone(true);m.scale.y=-1;m.traverse(q=>{if(q.isMesh){q.castShadow=false;q.receiveShadow=false}});sc.add(m);curCars.push(m)});return ok&&curCars.length>0}}}
/* the studio's own render path (MSAA, bloom, tone map, vignette) at native resolution */
const ST={on:false,last:0,sh:0,mix:1},SCR=['menu','s8cards','s8quick','s8setup','s8career','s8res'];let POST=null;
function off(){if(!ST.on)return;ST.on=false;P.menuShadowHold=false;R.shadowMap.autoUpdate=true;R.toneMapping=ST.tm;R.shadowMap.enabled=ST.se;R.shadowMap.type=ST.st;$('c').style.imageRendering='';R.setRenderTarget(null);try{rs()}catch(e){}}
function draw(pt){if(!ST.on){ST.on=true;ST.sh=0;ST.last=0;ST.tm=R.toneMapping;ST.se=R.shadowMap.enabled;ST.st=R.shadowMap.type;R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;$('c').style.imageRendering='auto'}
 const d=P.studioDPR?P.studioDPR():1;if(R.domElement.width!==Math.max(2,innerWidth*d|0)||R.domElement.height!==Math.max(2,innerHeight*d|0)){P.sizeNative();ST.last=0/* a new size empties the canvas: draw into it in the same frame */}if(!POST){POST=P.makePost();POST.bl.value=.2;POST.th.value=2.1}
 const W=R.domElement.width,H=R.domElement.height;R.setScissorTest(false);R.setViewport(0,0,W,H);/* the shadows only change when the shot does */
 const now=performance.now();if(now-ST.last<12&&!pt.dirty)return;
 /* hold the frame rate: if the average frame runs under about 50 a second, draw a little smaller; go back up when there is room */
 const gap=now-ST.last;if(gap<100){ST.avg=ST.avg?ST.avg+(gap-ST.avg)*.04:gap;if(now-(ST.tuned||0)>2500){if(ST.avg>20&&P.STUK>.65){P.STUK-=.1;ST.tuned=now}else if(ST.avg<13.5&&P.STUK<1){P.STUK=Math.min(1,P.STUK+.1);ST.tuned=now+4000}}}ST.last=now;P.menuShadowHold=true;R.shadowMap.autoUpdate=false;if(pt.dirty||!ST.sh){R.shadowMap.needsUpdate=true;ST.sh=1;pt.dirty=0}
 POST.bl.value=pt.bl;POST.render(pt.sc,pt.cam);if(ST.mix<1)POST.over(ST.mix);R.setRenderTarget(null)}
const sh0=show;show=function(n){if(ST.on&&SCR.indexOf(n)<0)off();if(n!=='menu')ST.mix=1;return sh0.apply(this,arguments)};setInterval(()=>{if(ST.on&&SCR.indexOf(scr)<0)off()},200);

/* ===== menu lettering that stands in the studio: extruded solids with pale faces and dark sides, mirrored in the glass floor, picked with a ray ===== */
const LB={root:null,mir:null,rows:[],sc:null,want:null,gen:-1,ray:null,font:0,busy:-1e9};
/* the browser also sends moves for a mouse that lies still, whenever the page changes under it: those do not count */
let lbMX=-1,lbMY=-1;for(const n of['pointermove','pointerdown','keydown'])addEventListener(n,e=>{if(n==='pointermove'){if(e.clientX===lbMX&&e.clientY===lbMY)return;lbMX=e.clientX;lbMY=e.clientY}LB.busy=performance.now()},{capture:true,passive:true});
/* the game's own embedded Inter at its heaviest: an upright, open face that stays legible when it is extruded. Nothing is built until it has loaded, or the outlines would be traced from a system font */
const lbFont=px=>'900 '+px+'px "PT Inter","Inter",Arial,sans-serif';
/* real letter solids: the text is drawn to a canvas, its outlines are traced (marching squares), simplified and extruded with a bevel */
const GC={},LMAX=18;
function lbGeo(txt){if(GC[txt])return GC[txt];
 const px=140,c=document.createElement('canvas'),g=c.getContext('2d'),ls=()=>{try{g.letterSpacing=(px*.12)+'px';g.wordSpacing=(px*.16)+'px'}catch(e){}};g.font=lbFont(px);ls();const W=Math.ceil(g.measureText(txt).width+px*.6),H=Math.ceil(px*1.25);c.width=W;c.height=H;g.font=lbFont(px);ls();g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='#fff';g.lineJoin='miter';g.miterLimit=3;g.lineWidth=px*.065;g.strokeText(txt,px*.2,H*.54);g.fillText(txt,px*.2,H*.54);
 const d=g.getImageData(0,0,W,H).data,v=(x,y)=>(x<0||y<0||x>=W||y>=H)?0:(d[(y*W+x)*4+3]>127?1:0);
 const adj=new Map(),kk=p=>p[0]+','+p[1],add=(a,b)=>{const ka=kk(a),kb=kk(b);if(!adj.has(ka))adj.set(ka,[]);if(!adj.has(kb))adj.set(kb,[]);adj.get(ka).push(b);adj.get(kb).push(a)};
 for(let y=-1;y<H;y++)for(let x=-1;x<W;x++){const i=v(x,y)*8+v(x+1,y)*4+v(x+1,y+1)*2+v(x,y+1);if(i===0||i===15)continue;const T=[2*x+1,2*y],R=[2*x+2,2*y+1],B=[2*x+1,2*y+2],L=[2*x,2*y+1];
  switch(i){case 1:case 14:add(L,B);break;case 2:case 13:add(B,R);break;case 3:case 12:add(L,R);break;case 4:case 11:add(T,R);break;case 5:add(T,R);add(L,B);break;case 6:case 9:add(T,B);break;case 7:case 8:add(T,L);break;case 10:add(T,L);add(B,R);break}}
 const rm=(l,p)=>{for(let i=0;i<l.length;i++)if(l[i][0]===p[0]&&l[i][1]===p[1]){l.splice(i,1);return}};
 const loops=[];for(const [k,l] of adj){while(l.length){const sp=k.split(',').map(Number);let cur=sp;const loop=[sp];let nx=l.pop();rm(adj.get(kk(nx)),cur);cur=nx;let guard=0;while(kk(cur)!==k&&guard++<200000){loop.push(cur);const ll=adj.get(kk(cur));nx=ll.pop();rm(adj.get(kk(nx)),cur);cur=nx}if(loop.length>3)loops.push(loop)}}
 const dp=(pts,e)=>{if(pts.length<3)return pts;let mx=0,mi=0;const A=pts[0],B=pts[pts.length-1],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1;for(let i=1;i<pts.length-1;i++){const q=Math.abs((pts[i][0]-A[0])*dy-(pts[i][1]-A[1])*dx)/L;if(q>mx){mx=q;mi=i}}if(mx>e){const l=dp(pts.slice(0,mi+1),e),r=dp(pts.slice(mi),e);return l.slice(0,-1).concat(r)}return[A,B]};
 const simp=lp=>{const h=lp.length>>1,a=dp(lp.slice(0,h+1),1.6),b=dp(lp.slice(h).concat([lp[0]]),1.6);return a.slice(0,-1).concat(b.slice(0,-1))};
 const L2=loops.map(simp).filter(q=>q.length>=3);
 const area=q=>{let a=0;for(let i=0;i<q.length;i++){const p=q[i],n=q[(i+1)%q.length];a+=p[0]*n[1]-n[0]*p[1]}return a/2};
 const inside=(pt,q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){if(((q[i][1]>pt[1])!==(q[j][1]>pt[1]))&&(pt[0]<(q[j][0]-q[i][0])*(pt[1]-q[i][1])/(q[j][1]-q[i][1])+q[i][0]))c=!c}return c};
 const info=L2.map((q,i)=>({q,a:Math.abs(area(q)),par:L2.map((o,j)=>j!==i&&inside(q[0],o)?j:-1).filter(j=>j>=0)}));
 const X=p=>p[0]/2/H*1.12,Y=p=>(H/2-p[1]/2)/H;
 const shapes=[];const map=new Map();info.forEach((o,i)=>{if(o.par.length%2===0){const sh=new THREE.Shape(o.q.map(p=>new THREE.Vector2(X(p),Y(p))));shapes.push(sh);map.set(i,sh)}});
 info.forEach((o,i)=>{if(o.par.length%2===1){let best=-1,ba=1e18;o.par.forEach(j=>{if(map.has(j)&&info[j].a<ba){ba=info[j].a;best=j}});if(best>=0)map.get(best).holes.push(new THREE.Path(o.q.map(p=>new THREE.Vector2(X(p),Y(p)))))}});
 const geo=new THREE.ExtrudeGeometry(shapes,{depth:.8,bevelEnabled:true,bevelThickness:.035,bevelSize:.014,bevelSegments:1,curveSegments:1});geo.translate(0,0,-.62);
 /* every solid knows which letter it belongs to and where that letter's middle is, so letters can move one by one inside a single mesh. groups come in pairs: faces, sides */
 const n=geo.attributes.position.count,aL=new Float32Array(n*2),pa=geo.attributes.position,gr=geo.groups,lt=[];
 for(let q=0;q<gr.length;q+=2){let a=1e9,b=-1e9;for(const h of[gr[q],gr[q+1]])for(let i=h.start;i<h.start+h.count;i++){const x=pa.getX(i);if(x<a)a=x;if(x>b)b=x}lt.push({q,x:(a+b)/2})}
 lt.sort((a,b)=>a.x-b.x).forEach((l,k)=>{for(const h of[gr[l.q],gr[l.q+1]])for(let i=h.start;i<h.start+h.count;i++){aL[i*2]=l.x;aL[i*2+1]=Math.min(k,LMAX-1)}});geo.setAttribute('aL',new THREE.BufferAttribute(aL,2));
 return GC[txt]={geo,wd:W/H*1.12,lx:lt.slice(0,LMAX).map(l=>l.x)}}
/* the letters are drawn by their own small shader. S holds, for every letter: x how far it is lifted (springs), y how far its colour has turned, z its roll, w how far it is on the way to its place in the next scene (M). The words fly there while the old scene still
   stands, so when the picture changes they are already in place. CW runs the new colour through the words, E turns a new list up and an old one away */
const LVS=`attribute vec2 aL;uniform vec4 S[${LMAX}];uniform mat4 M;uniform vec2 E;uniform float CW;varying vec3 vN,vP;varying vec2 vS;varying float vD;
void main(){vec4 s=S[int(aL.y+.5)];vec3 p=position,n=normal;float back=clamp((.2-p.z)/.86,0.,1.);/* the long blue block grows out behind a letter once it has turned over */p.z-=back*s.x*.75*smoothstep(.75,1.,cos(s.z));p.z+=s.x*.24;
 vec3 c=vec3(aL.x,0.,-.2);float a=s.z,ca=cos(a),sa=sin(a);p-=c;p*=1.+.03*s.x;p.yz=mat2(ca,sa,-sa,ca)*p.yz;n.yz=mat2(ca,sa,-sa,ca)*n.yz;
 float b=s.w*6.2832,cb=cos(b),sb=sin(b);p.xz=mat2(cb,-sb,sb,cb)*p.xz;n.xz=mat2(cb,-sb,sb,cb)*n.xz;p*=1.-.35*sin(3.1416*clamp(s.w,0.,1.));
 /* a new list: every letter turns up out of its own middle, where the old one turned away */
 float g=clamp(E.x-aL.y*.1,0.,1.);if(E.y>.5)g=1.-g;g=g*g*(3.-2.*g);a=(1.-g)*(E.y>.5?-2.2:2.2);ca=cos(a);sa=sin(a);p.yz=mat2(ca,sa,-sa,ca)*p.yz;n.yz=mat2(ca,sa,-sa,ca)*n.yz;p*=g;p+=c;
 p=mix(p,(M*vec4(p,1.)).xyz,s.w);vN=n;vP=vec3(position.xy,back);vS=vec2(s.y,smoothstep(0.,1.,CW-aL.y*.09));vec4 m=modelViewMatrix*vec4(p,1.);vD=m.z;gl_Position=projectionMatrix*m;}`;
const LFS=`uniform vec3 f0,f1,g0,g1,hf,hs;uniform float side,T,al;varying vec3 vN,vP;varying vec2 vS;varying float vD;
void main(){float h=clamp(vS.x,0.,1.),w=clamp(vS.y,0.,1.);vec3 n=vN/max(length(vN),1e-4),c;
 if(side<.5){c=mix(mix(f0,f1,w),hf,h);c*=.93+.14*(vP.y+.5);c*=.55+.45*abs(n.z);}
 else{vec3 s=mix(mix(g0,g1,w),hs,h);float l=.62+.3*n.y+.18*n.x;c=s*l*mix(1.25,mix(.55,.16,h),vP.z);/* the cut edge round the face catches the light */float e=smoothstep(.25,.6,n.z)*step(vP.z,.2);c=mix(c,mix(mix(f0,f1,w),hf*1.5+.12,h)*.8,e);}
 gl_FragColor=vec4(c,al);}`;
function lbRow(txt){const o=lbGeo(txt.toUpperCase()),n=o.lx.length,S=[];for(let i=0;i<LMAX;i++)S.push(new THREE.Vector4(0,0,0,0));const v3=()=>({value:new THREE.Color(1,1,1)}),
  U={S:{value:S},M:{value:new THREE.Matrix4()},E:{value:new THREE.Vector2(9,0)},CW:{value:9},T:{value:0},al:{value:1},f0:v3(),f1:v3(),g0:v3(),g1:v3(),hf:v3(),hs:v3()},mk=q=>new THREE.ShaderMaterial({vertexShader:LVS,fragmentShader:LFS,uniforms:Object.assign({side:{value:q}},U),transparent:true,side:q?THREE.FrontSide:THREE.DoubleSide}),face=mk(0),side=mk(1),mesh=new THREE.Mesh(o.geo,[face,side]);mesh.renderOrder=1000;mesh.frustumCulled=false;
 const grp=new THREE.Group();grp.add(mesh);grp.userData={f:mesh,face,side,U,S,n,lx:o.lx,v:new Float32Array(LMAX),wd:o.wd,tx:0,tz:0,on:null,at:-9,hx:o.wd/2,rollAt:-9,cw:-9,press:-9};return grp}
/* bright sets get dark letters: the words must stand out from whatever is behind them. They make their own light, so no set can wash them out or tint them */
function lbPaint(r,on,lock){const u=r.userData,U=u.U,c=(q,x,k)=>q.value.setHex(x).multiplyScalar(k),lt=LB.lt;
 if(lt){c(U.f1,lock?0x4e5560:0x0c0f14,1);c(U.g1,0x7d858f,.75)}else{c(U.f1,lock?0x5c636e:0xd3d9e2,.84);c(U.g1,0x2a303a,.75)}
 U.hf.value.setRGB(.012,lt?.17:.27,lt?.72:1.05);U.hs.value.setRGB(.01,.14,.62);
 if(u.on!==on){u.on=on;u.at=LB.now;/* the wave starts where the pointer touched the word */u.hx=on?LB.px(r):u.hx;if(on)u.rollAt=LB.now}}
/* a soft shade between the set and the letters, on the list's side only: windows, neon and cars behind the words lose their contrast */
function lbScrim(){const g=new THREE.PlaneGeometry(1,1,16,8);
 const m=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0)},k:{value:.7}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float k;void main(){float x=smoothstep(1.,.62,v.x),y=smoothstep(0.,.28,v.y);gl_FragColor=vec4(c,k*x*y);}',transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide});
 const o=new THREE.Mesh(g,m);o.renderOrder=998;o.frustumCulled=false;return o}
function lbBuild(sc){const w=LB.want;if(!w)return;if(LB.font<2){if(!LB.font){LB.font=1;const ok=()=>{LB.font=2};try{document.fonts.load(lbFont(140),'QUICK PLAY').then(ok,ok)}catch(e){ok()}}return}
 lbDrop();if(LB.root){sc.remove(LB.mir);/* the old words fly off while the new ones come in */LB.gh={root:LB.root,rows:LB.rows,t:LB.now,sc}}
 LB.root=new THREE.Group();LB.sc=new THREE.Group();LB.root.add(LB.sc);LB.rows=w.main.map(lbRow);LB.rows.forEach(r=>LB.sc.add(r));
 LB.mir=new THREE.Group();LB.mir.scale.y=-1;LB.mirR=LB.root.clone(true);LB.mir.add(LB.mirR);LB.mirS=LB.mirR.children[0];LB.mir.traverse(m=>{if(m.isMesh)m.renderOrder=-1});sc.add(LB.root,LB.mir);LB.gen=w.gen;LB.key=w.main.join('|');if(!LB.scr)LB.scr=lbScrim();sc.add(LB.scr);lbLayout(true);LB.inT=LB.gh?LB.now+.13:-9}
function lbDrop(){const g=LB.gh;if(!g)return;LB.gh=null;g.sc.remove(g.root);g.rows.forEach(r=>{r.userData.face.dispose();r.userData.side.dispose()})}
function lbLayout(snap){const w=LB.want;if(!w||!LB.root)return;LB.rows.forEach((r,i)=>{const on=i===w.sel,u=r.userData;const k=on?1.1:1;if(!u.f.geometry.boundingBox)u.f.geometry.computeBoundingBox();/* on the right the list hangs from its right edge */u.tx=LB.r?-u.f.geometry.boundingBox.max.x*k-(on?.45:0):(on?.45:0);u.tz=on?.3:0;r.position.y=-i;r.scale.setScalar(k);if(snap){r.position.x=u.tx;r.position.z=u.tz}lbPaint(r,on,w.lock&&w.lock[i])});syncMir()}
function syncMir(){if(!LB.mirS)return;const a=LB.sc.children,b=LB.mirS.children;for(let i=0;i<a.length&&i<b.length;i++){b[i].position.copy(a[i].position);b[i].scale.copy(a[i].scale)}}
/* the block hangs in front of the lens, on whichever side the shot leaves free, turned in towards the cars. It keeps its size and place on screen in every shot, however the camera flies, so it can always be read and hit; a slow swing keeps the depth visible */
const lbA=new THREE.Vector3(),lbF=new THREE.Vector3(),lbU=new THREE.Vector3(),lbX=new THREE.Vector3(),lbQ=new THREE.Quaternion(),lbY=new THREE.Vector3(0,1,0);
const isLt=c=>c.lt!==undefined?!!c.lt:!!ENV[c.env].lt;
/* where the block stands for a camera c with field of view fov: d the distance, A the top corner, Q the turn, k the size of a row */
function lbStand(c,fov,right,e,W,H){const t=Math.tan(fov*Math.PI/360),tw=t*W/H,top=.135,step=.064,n=LB.rows.length;lbF.set(0,0,-1).applyQuaternion(c.quaternion);lbU.set(0,1,0).applyQuaternion(c.quaternion);lbX.set(1,0,0).applyQuaternion(c.quaternion);
 /* close enough to the lens that the last row never sinks into the floor */
 const fall=lbF.y-lbU.y*t*((top+step*n)*2-1),d=Math.max(.9,Math.min(2.4,fall<0?(c.position.y-.08)/-fall*.8:2.4)),sg=right?1:-1;
 lbA.copy(c.position).addScaledVector(lbF,d).addScaledVector(lbX,sg*1.22*tw*d).addScaledVector(lbU,(1-top*2)*t*d);lbQ.setFromAxisAngle(lbY,-sg*(Math.atan(1.22*tw)+.24+(e-.5)*.1)).premultiply(c.quaternion);return{t,tw,k:t*d*2*step}}
function lbPlace(cur,e,c,W,H){if(!LB.root||!cur)return;const right=cur.s==='r',lt=isLt(cur);if(LB.r!==right||LB.lt!==lt){const nc=LB.lt!==undefined&&LB.lt!==lt;for(const r of LB.rows){const U=r.userData.U;U.f0.value.copy(U.f1.value);U.g0.value.copy(U.g1.value);if(nc)r.userData.cw=LB.now}LB.r=right;LB.lt=lt;lbLayout(true)}
 const o=lbStand(c,cur.f_,right,e,W,H),{t,tw}=o,sg=right?1:-1;
 for(const g of[LB.root,LB.mirR]){g.position.copy(lbA);g.quaternion.copy(lbQ)}for(const g of[LB.sc,LB.mirS]){g.scale.setScalar(o.k);g.position.y=0}LB.mir.visible=lbF.y>-.3&&!cur.r;
 /* the shade covers the list's half of the frame: from the screen edge (1.34 half widths out) to a little past the longest word. It crosses over with the words */
 const z=LB.scr,sd=3,wd=1.15*tw*sd,N=LB.nx,q=N?ez((LB.now-N.t)/.95):0,sx=N?sg+((N.right?1:-1)-sg)*q:sg;z.quaternion.copy(c.quaternion);z.position.copy(c.position).addScaledVector(lbF,sd).addScaledVector(lbX,sx*(1.36*tw*sd-wd/2));z.scale.set(-sx*wd||1e-4,2.1*t*sd,1);z.material.uniforms.c.value.setHex(lt?0xdfe4e9:ENV[cur.env].mono?0x050505:0x04060a);z.material.uniforms.k.value=lt?.55:cur.env==='neon'||cur.env==='opart'||cur.env==='checker'?.9:.74}
/* the flight: work out where every word will stand on the screen in shot s, seen through that shot's own lens and its shifted frame */
const nCam=new THREE.PerspectiveCamera();
function lbAim(s,c,W,H){if(!LB.root)return;const n=nCam,A=s.a,rs=s.s==='r';n.near=c.near;n.far=c.far;n.position.set(...A[0]);n.up.set(0,1,0);n.lookAt(...A[1]);if(s.r)n.rotateZ(s.r*Math.PI/180);n.fov=s.fov;n.aspect=W/H;n.setViewOffset(W,H,(rs?1:-1)*W*.17,0,W,H);n.updateMatrixWorld(true);const o=lbStand(n,s.fov,rs,0,W,H),m=new THREE.Matrix4().compose(lbA,lbQ,new THREE.Vector3(o.k,o.k,o.k));
 LB.nx={t:LB.now,right:rs,P:n.projectionMatrix.clone(),R:new THREE.Matrix4().copy(n.matrixWorld).invert().multiply(m)}}
const lbTx=(u,right,on)=>{const k=on?1.1:1;return right?-u.f.geometry.boundingBox.max.x*k-(on?.45:0):(on?.45:0)};
/* one step of the lettering: springs for the chosen word, the flight between two scenes, the entrance after a menu change */
const lbM=new THREE.Matrix4(),lbN=new THREE.Matrix4(),lbO=new THREE.Matrix4(),ez=x=>{x=cl(x,0,1);const y=1-x;return x>=1?1:x<.5?4*x*x*x:1-4*y*y*y};
function lbTick(dt,c){if(!LB.root)return;const now=LB.now,N=LB.nx;let moved=0;LB.root.updateMatrixWorld(true);
 /* from the next shot's lens to this one's: the same spot on the screen at the same depth */
 if(N)lbN.copy(c.matrixWorld).multiply(lbM.copy(c.projectionMatrix).invert()).multiply(N.P).multiply(N.R);
 LB.rows.forEach((r,k)=>{const u=r.userData,U=u.U,dx=u.tx-r.position.x,dz=u.tz-r.position.z,on=u.on;U.T.value=now-u.at;U.CW.value=(now-u.cw)*3.4;U.E.value.set((now-LB.inT-k*.035)*5.2,0);if(Math.abs(dx)>.002||Math.abs(dz)>.002){const q=1-Math.exp(-dt*14);r.position.x+=dx*q;r.position.z+=dz*q;moved=1}
  if(N){const g=on?1.1:1;lbO.makeScale(g,g,g).setPosition(lbTx(u,N.right,on),-k,on?.3:0);U.M.value.copy(lbM.copy(u.f.matrixWorld).invert()).multiply(lbN).multiply(lbO)}
  for(let i=0;i<u.n;i++){const q=u.S[i],x=u.lx[i],w=Math.abs(x-u.hx)*.035,t=now-u.at-w,o=N&&!N.right?i:u.n-1-i;
   /* the chosen word lifts and takes its colour, letter after letter, with no bounce */
   let tg=on&&t>0?1:!on&&t<0?q.x:0;/* a click: the word is pushed in, then springs out */if(on){const p=now-u.press-w;if(p>0&&p<.09)tg-=1.5}for(let h=0;h<2;h++){const d2=dt/2;u.v[i]+=((tg-q.x)*230-u.v[i]*30)*d2;q.x+=u.v[i]*d2}
   const ht=on&&t>.06?1:!on&&t<0?q.y:0;q.y+=(ht-q.y)*(1-Math.exp(-dt*(on?16:9)));
   /* only a click turns the word over */
   const pr=on&&now-u.press<1.2;q.z=pr?-6.2832*ez((now-u.press-w*.6)/.4):0;
   q.w=N?ez((now-N.t-k*.028-Math.min(o,12)*.016)/.62):0}});
 const g=LB.gh;if(g){const a=now-g.t;g.root.position.copy(LB.root.position);g.root.quaternion.copy(LB.root.quaternion);if(a>=.62)lbDrop();else g.rows.forEach((r,k)=>r.userData.U.E.value.set((a-k*.02)*6.4,1))}
 if(moved)syncMir()}
/* a click turns the chosen word over. The menu waits this long (ms) before it goes on */
LB.press=i=>{const r=LB.rows[i];if(!r)return 0;const u=r.userData;u.hx=LB.px(r);u.press=LB.now;return 330};
/* where the pointer is along a word, in the word's own units */
LB.px=r=>LB.hov!=null&&LB.rows[LB.hov]===r?LB.hovX:LB.r?r.userData.wd:0;
function lbPick(x,y){if(!LB.root||!pt0)return null;LB.ray=LB.ray||new THREE.Raycaster();LB.ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight*2-1)),pt0.cam);LB.root.updateMatrixWorld(true);
 /* the whole word is the target, gaps between the letters included */
 let best=null,bd=1e9;const v=new THREE.Vector3(),bx=new THREE.Box3();const fl_=LB.nx&&LB.now-LB.nx.t>.5;LB.rows.forEach((r,i)=>{const g=r.userData.f.geometry,m={matrixWorld:new THREE.Matrix4().copy(r.userData.f.matrixWorld)};/* while they fly the target goes over to the new place halfway */if(fl_)m.matrixWorld.multiply(r.userData.U.M.value);if(!g.boundingBox)g.computeBoundingBox();const inv=new THREE.Matrix4().copy(m.matrixWorld).invert(),ry=LB.ray.ray.clone().applyMatrix4(inv);bx.copy(g.boundingBox);bx.min.y=Math.min(bx.min.y,-.5);bx.max.y=Math.max(bx.max.y,.5);bx.min.x-=.35;bx.max.x+=.35;/* the rows touch: no dead strip between two buttons */if(ry.intersectBox(bx,v)){const dd=v.applyMatrix4(m.matrixWorld).distanceTo(LB.ray.ray.origin);if(dd<bd){bd=dd;best={g:'m',i,x:v.applyMatrix4(inv).x}}}});LB.hov=best?best.i:null;if(best)LB.hovX=best.x;return best}
let pt0=null;
/* a shuffled run of stills, forever */
function menuScene2(){const pt=photo();pt0=pt;let t0=performance.now()/1000,order=[],cur=null,shotT=0,last=-1;
 const DUR=7.4,LEAD=1.06;let nxt=-1;LB.now=0;let mx=0,my=0,cx=0,cy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 function next(n){n=n|0;if(!order.length){/* 0.02: the menus show only the studio sets (black void, white, pale), the backdrop the glossy black bars were made for */order=SH.map((_,i)=>i).filter(i=>SH[i].m);if(!order.length)order=SH.map((_,i)=>i);const ev=i=>SH[i]?SH[i].env:'';/* shuffled until no set follows itself */for(let n=0;n<400;n++){for(let i=order.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}if(order.every((q,i)=>ev(q)!==ev(i?order[i-1]:last)))break}}
  const k=order.shift(),s=SH[k];last=k;if(!s||!carById(s.cars[0][0])&&!s.m){return n<SH.length?next(n+1):-1}return k}
 /* the change itself: the old picture (with the words already standing where the new one wants them) is held on the screen until the new set is ready, then wiped away. No black in between */
 let fresh=0;
 function cut(k){let s=SH[k];if(!s)return;if(cur&&POST&&ST.on){try{POST.hold(pt.sc,pt.cam);ST.mix=0}catch(e){ST.mix=1}}let ok=pt.set(s);for(let i=0;!ok&&i<20;i++){const q=next();if(q<0)break;s=SH[q];ok=pt.set(s)}if(ok)cur=s;LB.nx=null;nxt=-1;shotT=0;fresh=2}
 const self={sc:pt.sc,cam:pt.cam,draw(){draw(pt)},
  tick(time){const now=performance.now()/1000,dt=Math.min(.05,now-t0);t0=now;LB.now+=dt;const W=innerWidth,H=innerHeight;
   if(!cur){cut(next());if(!cur)return}shotT+=dt;/* the frames in which a set is built and sent to the graphics card do not count for the wipe */if(fresh>0)fresh--;else if(ST.mix<1)ST.mix=Math.min(1,ST.mix+dt/.7);
   /* never change the scene while someone is using the buttons. Otherwise the words set off first, and the picture follows once they have landed */if(nxt<0&&shotT>DUR-LEAD){if(now*1000-LB.busy<2500||LB.gh||ST.mix<1)shotT=DUR-LEAD;else{nxt=next();if(nxt>=0)lbAim(SH[nxt],pt.cam,W,H);else shotT=0}}if(nxt>=0&&shotT>=DUR)cut(nxt);const u=cl(shotT/DUR,0,1),e=sm(u),A=cur.a,B=cur.b,c=pt.cam;
   c.position.set(A[0][0]+(B[0][0]-A[0][0])*e,A[0][1]+(B[0][1]-A[0][1])*e,A[0][2]+(B[0][2]-A[0][2])*e);
   c.lookAt(A[1][0]+(B[1][0]-A[1][0])*e,A[1][1]+(B[1][1]-A[1][1])*e,A[1][2]+(B[1][2]-A[1][2])*e);
   /* the camera leans a little with the pointer */cx+=(mx-cx)*(1-Math.exp(-dt*3.5));cy+=(my-cy)*(1-Math.exp(-dt*3.5));c.translateX(cx*.34);c.translateY(-cy*.16);c.rotateY(cx*.022);c.rotateX(cy*.012);if(cur.r)c.rotateZ(cur.r*Math.PI/180);cur.f_=cur.fov+((cur.f2||cur.fov)-cur.fov)*e;c.fov=cur.f_;c.aspect=W/H;c.updateProjectionMatrix();const rs_=cur.s==='r';if(typeof pt.anim==='function')pt.anim(now);if(cur.spin&&pt.cars[0]){const y=(cur.cars[0][3]||0)*Math.PI/180+shotT*.24;pt.cars[0].rotation.y=pt.cars[1].rotation.y=y;ST.sh=0/* its shadow turns with it */}c.setViewOffset(W,H,(rs_?1:-1)*W*.17,0,W,H);c.updateMatrixWorld();if(rs_!==LB.bR||isLt(cur)!==LB.bL){LB.bR=rs_;LB.bL=isLt(cur);document.body.classList.toggle('pxR',rs_);document.body.classList.toggle('pxLt',LB.bL)}
   if(LB.want&&LB.gen!==LB.want.gen)lbBuild(pt.sc);lbPlace(cur,e,c,W,H);lbTick(dt,c);
   pt.fade.visible=false}};
 window.__cin={self,pt,SH,setLabels(w){/* the words are only built again when they say something else */const k=w.main.join('|');LB.want=w;if(LB.root&&LB.key===k){LB.gen=w.gen;const q=w.sel+'/'+(w.lock||[]).join();if(LB.sk!==q){LB.sk=q;lbLayout(false)}}else{LB.gen=-1;LB.sk=null}},pick:lbPick,hasLabels:()=>!!LB.root,LB,get cur(){return cur},press:LB.press,go(i,c){LB.nx=null;nxt=-1;if(c)cut(i);else{pt.set(SH[i]);cur=SH[i];ST.mix=1}shotT=c?0:1.2;order=[]},fly(i){nxt=i;shotT=DUR-LEAD;lbAim(SH[i],pt.cam,innerWidth,innerHeight)},ST,seek(t){shotT=t}};
 return self}

/* Brand Central: a one second fade up from black on the way in, a quick black dip on the way out */
(function(){const mk=(css)=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;width:100%;pointer-events:none;'+css;return d};
 let top=null,bot=null,line=null,dip=null,was=false;
 function ensure(){if(top)return;top=mk('top:0;height:50.2%;background:#000;z-index:99998;transform:translateY(-101%);will-change:transform');bot=mk('bottom:0;height:50.2%;background:#000;z-index:99998;transform:translateY(101%);will-change:transform');line=mk('top:50%;height:2px;background:linear-gradient(90deg,transparent,#fff,transparent);z-index:99999;opacity:0;box-shadow:0 0 22px 4px rgba(255,235,190,.6)');dip=mk('top:0;height:100%;background:#000;z-index:99997;opacity:0');document.body.append(top,bot,line,dip)}
 function open_(){ensure();dip.style.transition='none';dip.style.opacity=1;void dip.offsetWidth;setTimeout(()=>{dip.style.transition='opacity 1s ease';dip.style.opacity=0},60)}
 function dip_(){ensure();dip.style.transition='none';dip.style.opacity=1;void dip.offsetWidth;setTimeout(()=>{dip.style.transition='opacity .55s ease';dip.style.opacity=0},160)}
 new MutationObserver(()=>{const st=document.body.classList.contains('studio'),brand=st&&P.SR&&P.SR.kind==='brand';if(brand&&!was)open_();else if(!st&&was)dip_();was=brand}).observe(document.body,{attributes:true,attributeFilter:['class']})})();
menuScene=menuScene2;
})();
