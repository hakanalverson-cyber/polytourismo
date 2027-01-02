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
/* ---------- the scenes put together from parts (menuscn.js) are the menu's sets now; the ones built by hand in code stay as a fall-back for builds without the pack ---------- */
const MSC=P.MS;
function loadScenes(){const l=[];for(const S of MSC.all()){const id='S:'+S.id;ENV[id]=Object.assign(spot(DAY,{noMir:1,bl:.34,bg:0x808890,fog:[0x808890,40,400]}),{scene:S,build:g=>MSC.build(S,g)});
 (S.shots||[]).forEach((q,i)=>{const r=q.side==='r';l.push(Object.assign({m:1,env:id,S,k:i,cars:(q.cars||S.cars).map(c=>c.slice()),a:[q.p,q.l],b:[q.p2||q.p,q.l2||q.l],fov:q.fov||34,f2:q.f2,r:q.r||0,v:q.v||''},r?{s:'r'}:{}))})}
 if(l.length)SH.splice(0,SH.length,...l);return l.length}
if(MSC&&MSC.ready())loadScenes();
const envTex={};let PM=null;
function envMap(name){if(envTex[name])return envTex[name];PM=PM||new THREE.PMREMGenerator(R);const e=ENV[name];if(e.scene)return envTex[name]=PM.fromScene(MSC.envScene(e.scene),.02).texture;const sc=new THREE.Scene();sc.background=new THREE.Color(e.hp>=.8?0x8a96a0:0x050608);
 for(const q of e.soft){const m=new THREE.Mesh(new THREE.PlaneGeometry(q[0],q[1]),new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(q[7][0],q[7][1],q[7][2]),side:THREE.DoubleSide}));m.position.set(q[2],q[3],q[4]);m.rotation.set(q[5],q[6],0);sc.add(m)}
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(18,18,16,24,1,true),new THREE.MeshBasicMaterial({color:0x101216,side:THREE.BackSide}));wall.position.y=6;sc.add(wall);return envTex[name]=PM.fromScene(sc,.03).texture}
let SRC=null;const cache={};
/* a flat bonnet facing the sun turned into a white patch. In the menu sets the shine from a lamp stops at CAP; anywhere else the value is so high that nothing changes */
const CAP={value:1e3},capped=new WeakSet(),plain=THREE.Material.prototype.onBeforeCompile;
function capShine(m){if(capped.has(m)||m.onBeforeCompile!==plain)return;capped.add(m);m.onBeforeCompile=s=>{s.uniforms.uCap=CAP;s.fragmentShader='uniform float uCap;\n'+s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{float k=max(reflectedLight.directSpecular.r,max(reflectedLight.directSpecular.g,reflectedLight.directSpecular.b));if(k>0.)reflectedLight.directSpecular*=uCap/(uCap+k);}')};m.customProgramCacheKey=()=>'cap';m.needsUpdate=true}
function carById(n){return P.CARS&&P.CARS.find(c=>c.name===n)}
/* ---------- where a car's lamps are: read off the model itself. Headlights are the pale faces that look forward at the front corners, tail lights the red ones that look back.
   Gives [x,y,z,half width,half height] for each, in the car's own metres, front first. */
let texPix=null;
function texOf(map){if(!map||!map.image)return null;if(texPix&&texPix.m===map)return texPix;const im=map.image,w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});try{g.drawImage(im,0,0);return texPix={m:map,w,h,d:g.getImageData(0,0,w,h).data,fy:map.flipY}}catch(e){return null}}
/* lamps the painter drew in the colour of the body, or in pieces too thin to find: [across in car widths, height in metres, half width, half height] */
const LAMP_FIX={'FERRARI F40':{r:[.284,.79,.18,.06]},'DODGE VIPER GTS':{r:[.28,.7,.24,.06]},'DATSUN 240Z':{r:[.29,.7,.1,.1]},'FERRARI 288 GTO':{r:[.262,.74,.2,.05]},'FORD FOCUS RS':{r:[.28,1.2,.05,.12]},'BUGATTI DIVO':{f:[.364,.65,.1,.03]},'SUBARU BRZ':{f:[.29,.68,.15,.08]},'BMW M1 PROCAR':{f:[.277,.65,.14,.05]},'DODGE CHARGER R/T':{f:[.31,.64,.1,.06]},'PORSCHE 911 CARRERA':{r:[.31,.8,.16,.05]},'MAZDA RX7':{r:[.31,.82,.15,.06]},'PORSCHE 911 GT2 RS':{r:[.31,.77,.16,.04]},'FERRARI ENZO':{r:[.3,.8,.2,.05]},'MITSUBISHI GALANT VR4':{r:[.272,.8,.2,.05]}},
 LAMP_ONE={'DODGE VIPER (GEN 5)':'f','MAZDA RX-7 VEILSIDE':'r'};/* a second pale or red piece that is paint, not a lamp */
/* the lamps themselves light up: the same faces once more, just in front, in the colour of the light */
const LMAT={};function lampOn(l,front){const t=l.flatMap(q=>q.tri||[]);if(!t.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(t.flat(),3));const k=front?'f':'r',m=LMAT[k]=LMAT[k]||new THREE.MeshBasicMaterial({color:front?new THREE.Color(2.6,2.35,1.9):new THREE.Color(1.9,.05,.03),side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,fog:false,toneMapped:false});const o=new THREE.Mesh(g,m);o.name='lampOn';o.visible=false;o.userData.fx=1;return o}
function carLamps(outer,dim,name){const L=dim[0],W=dim[1],F=[],B=[],v=[0,1,2].map(()=>new THREE.Vector3()),e1=new THREE.Vector3(),e2=new THREE.Vector3(),n=new THREE.Vector3();outer.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(outer.matrixWorld).invert();
 outer.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.material.map||/tire|front|rear/i.test(o.name))return;const T=texOf(o.material.map),g=o.geometry,p=g.attributes.position,u=g.attributes.uv,ix=g.index;if(!T||!u)return;const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),N=ix?ix.count:p.count;
  for(let i=0;i<N;i+=3){const a=[0,1,2].map(k=>ix?ix.getX(i+k):i+k);a.forEach((q,k)=>v[k].fromBufferAttribute(p,q).applyMatrix4(m));const cx=(v[0].x+v[1].x+v[2].x)/3,cy=(v[0].y+v[1].y+v[2].y)/3,cz=(v[0].z+v[1].z+v[2].z)/3;if(Math.abs(cz)<L*.1)continue;
   e1.subVectors(v[1],v[0]);e2.subVectors(v[2],v[0]);n.crossVectors(e1,e2);const A=n.length()/2;if(A<1e-6)continue;n.normalize();
   const uu=(u.getX(a[0])+u.getX(a[1])+u.getX(a[2]))/3,vv=(u.getY(a[0])+u.getY(a[1])+u.getY(a[2]))/3,x=Math.min(T.w-1,Math.max(0,(uu-Math.floor(uu))*T.w|0)),yy=vv-Math.floor(vv),y=Math.min(T.h-1,Math.max(0,(T.fy?1-yy:yy)*T.h|0)),j=(y*T.w+x)*4,r=T.d[j]/255,gg=T.d[j+1]/255,b=T.d[j+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);
   const q=[cx,cy,cz,A,v.map(q=>[q.x,q.y,q.z]),n.z,(r*31|0)+','+(gg*31|0)+','+(b*31|0)];if(cz>0&&mn>.62&&mx>.78)F.push(q);else if(cz<0&&r>.42&&gg<r*.45&&b<r*.5)B.push(q)}});
 /* faces that share a corner and a colour are one piece. A lamp is a small piece by itself near a corner of the car; the painted body is one big piece, so a white car's body is never taken for its lamp */
 const pieces=l=>{const up=l.map((_,i)=>i),f=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i},at=new Map();l.forEach((q,i)=>{for(const c of q[4]){const k=q[6]+'|'+c.map(w=>Math.round(w*400)).join();if(at.has(k))up[f(i)]=f(at.get(k));else at.set(k,i)}});const g=new Map();l.forEach((q,i)=>{const r=f(i);(g.get(r)||g.set(r,[]).get(r)).push(q)});
  return[...g.values()].map(k=>{const A=k.reduce((a,q)=>a+q[3],0),P_=k.flatMap(q=>q[4]),mm=i=>[Math.min(...P_.map(c=>c[i])),Math.max(...P_.map(c=>c[i]))],X=mm(0),Y=mm(1),Z=mm(2);return{k,A,c:[0,1,2].map(i=>k.reduce((a,q)=>a+q[i]*q[3],0)/A),hw:(X[1]-X[0])/2,hh:(Y[1]-Y[0])/2,hd:(Z[1]-Z[0])/2,X,nz:k.reduce((a,q)=>a+Math.abs(q[5])*q[3],0)/A}})};
 const side=(all,s,front)=>{let best=null,bs=0;for(const q of all){const[x,y,z]=q.c;if(x*s<W*.17||y<.3||y>1.12||Math.abs(z)<L*.24||q.A<.0022||q.hw>.4||q.hh>.26||q.hd>.5||q.X[0]*q.X[1]<0||q.nz<.06)continue;const near=all.filter(w=>w!==q&&w.c[0]*s>0&&w.hw<.4&&w.hh<.26&&w.hd<.5&&Math.hypot(w.c[0]-x,w.c[1]-y,w.c[2]-z)<.17).reduce((a,w)=>a+w.A,0),sc=Math.min(q.A+near*.5,.1)*(.35+Math.abs(x)/W*1.4)*(.4+q.nz)*(y<.45?.45:1);if(sc>bs){bs=sc;best=q}}
  if(!best)return null;const set=all.filter(w=>w===best||(w.c[0]*s>0&&w.hw<.4&&w.hh<.26&&w.hd<.5&&Math.hypot(w.c[0]-best.c[0],w.c[1]-best.c[1],w.c[2]-best.c[2])<.17)),r=[...best.c,best.hw,best.hh];r.tri=set.flatMap(w=>w.k.flatMap(q=>q[4]));
  /* twin lamps: every other pale piece beside it that looks like a lamp of its own. It only counts when the other side of the car has the same one (see pair) */
  r.more=[];for(const w of all.slice().sort((a,b)=>b.A-a.A)){if(set.includes(w)||w.c[0]*s<W*.1||w.c[1]<.3||w.c[1]>1.12||w.hw>.3||w.hh>.2||w.hd>.5||w.nz<.06||w.X[0]*w.X[1]<0||w.A<Math.max(.0016,best.A*.3)||w.A>best.A*3.2||Math.abs(w.c[1]-best.c[1])>.2||Math.abs(w.c[2]-best.c[2])>.45||Math.hypot(w.c[0]-best.c[0],w.c[1]-best.c[1])>.62||r.more.some(m=>Math.hypot(w.c[0]-m[0],w.c[1]-m[1],w.c[2]-m[2])<.1))continue;const m=[...w.c,w.hw,w.hh];m.tri=w.k.flatMap(q=>q[4]);r.more.push(m)}return r};
 const ray=new THREE.Raycaster(),snap=(x,y,s)=>{ray.set(new THREE.Vector3(x,y,s*9).applyMatrix4(outer.matrixWorld),new THREE.Vector3(0,0,-s).transformDirection(outer.matrixWorld));const h=ray.intersectObject(outer,true)[0];return h?h.point.clone().applyMatrix4(inv).z:null};
 const flip=q=>{const r=[-q[0],q[1],q[2],q[3],q[4]];if(q.tri)r.tri=q.tri.map(c=>[-c[0],c[1],c[2]]);return r};
 const fix=LAMP_FIX[name]||{},pair=(l,s,key)=>{const M=fix[key];if(M){const a=[W*M[0],M[1],snap(W*M[0],M[1],s)||s*L*.44,M[2]||.1,M[3]||.05];return[a,flip(a)]}const g=pieces(l);let a=side(g,1),b=side(g,-1);if(a&&b){const same=(m,n)=>Math.hypot(m[0]+n[0],m[1]-n[1],m[2]-n[2])<.1,ea=a.more,eb=b.more;a.twins=ea.filter(m=>eb.some(n=>same(m,n))).concat(eb.filter(n=>ea.some(m=>same(m,n))))}
   const ex=a&&b&&LAMP_ONE[name]!==key&&a.twins||[];if(a&&b&&(Math.abs(a[1]-b[1])>.09||Math.abs(a[0]+b[0])>.14||Math.abs(a[2]-b[2])>.14)){if(a.tri.length>=b.tri.length)b=null;else a=null}
   if(!a&&!b){const x=W*.3,y=s>0?.6:.75,z=snap(x,y,s);a=[x,y,z==null?s*L*.44:z,.1,.05];a[5]=1;b=flip(a);b[5]=1;return[a,b]}return a&&b?[a,b,...ex]:[a||flip(b),b||flip(a)]};
 return{f:pair(F,1,'f'),r:pair(B,-1,'r')}}
P.carLamps=carLamps;
function build(sc,id){if(cache[id])return cache[id];const car=P.BYID[id],idx=P.modelOf(id,0),src=typeof CAR_MODELS!=='undefined'&&CAR_MODELS[idx];if(!src)return null;
 const model=src.clone(true),g=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);g.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);g.scale.setScalar(k);const outer=new THREE.Group();g.rotation.y=(sz.x>sz.z?Math.PI/2:0)+(window.__cinFlip?0:Math.PI);outer.add(g);
 outer.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m&&m.isMeshStandardMaterial){m.envMapIntensity=.55;capShine(m)}})}});
 outer.userData.dim=[Math.max(sz.x,sz.z)*k,Math.min(sz.x,sz.z)*k];try{outer.userData.lamps=carLamps(outer,outer.userData.dim,car.name);for(const k of['f','r']){const q=lampOn(outer.userData.lamps[k],k==='f');if(q)outer.add(q);outer.userData.lamps[k].forEach(w=>{delete w.tri})}}catch(e){console.warn('lamps',e)}return cache[id]={g:outer,L:Math.max(sz.x,sz.z)*k}}
function photo(){const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.3,1400),hemi=new THREE.HemisphereLight(0xffffff,0x222222,1),key=new THREE.DirectionalLight(0xffffff,2),rim=new THREE.DirectionalLight(0xffffff,1),p1=new THREE.PointLight(0xffffff,0,26),p2=new THREE.PointLight(0xffffff,0,26),env=new THREE.Group(),fade=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:1,depthTest:false,depthWrite:false,fog:false}));
 key.castShadow=true;key.shadow.mapSize.set(4096,4096);key.shadow.bias=-.0005;key.shadow.radius=4;{const sh=key.shadow.camera;sh.left=-16;sh.right=16;sh.top=16;sh.bottom=-16;sh.near=1;sh.far=60}sc.add(hemi,key,key.target,rim,p1,p2,env,cam);fade.renderOrder=999;fade.position.z=-.3;cam.add(fade);const sets={};let curEnv=null,curCars=[],curBl=.2,headH=null;
 return{sc,cam,fade,key,dirty:1,get bl(){return curBl},get cars(){return curCars},set(s){this.dirty=1;const e=ENV[s.env];curBl=e.bl||.2;if(curEnv!==s.env){/* each set is built once and then only switched on and off, the menu visits them all day */if(sets[curEnv])sets[curEnv].visible=false;let q=sets[s.env];if(!q){q=sets[s.env]=new THREE.Group();const a=e.build(q);fuse(q);const b=P.cineDress?P.cineDress(s.env,q,sc):null;q.userData.anim=typeof a==='function'||b?t=>{if(typeof a==='function')a(t);if(b)b(t,cam)}:null;env.add(q)}this.anim=q.userData.anim;q.visible=true;curEnv=s.env}
  sc.background=new THREE.Color(e.bg);sc.environment=envMap(s.env);sc.fog=new THREE.Fog(e.fog[0],e.fog[1],e.fog[2]);if(!e.scene&&key.shadow.camera.right!==16){const c=key.shadow.camera;c.left=-16;c.right=16;c.top=16;c.bottom=-16;c.near=1;c.far=60;c.updateProjectionMatrix();key.shadow.bias=-.0005;key.shadow.normalBias=0;key.shadow.radius=4;key.target.position.set(0,0,0)}hemi.color.setHex(e.hs);hemi.groundColor.setHex(e.hg);hemi.intensity=e.hp*.6;key.color.setHex(e.kc);key.intensity=e.kp*.5;key.position.set(...e.kp3);rim.color.setHex(e.rc);rim.intensity=e.rp*(s.m?.16:.55);/* the menu shots keep the floor glare down, it sits right behind the lettering */rim.position.set(...e.rp3);
  [p1,p2].forEach((p,i)=>{const q=e.pts[i];p.intensity=q?q[1]*(s.m?.16:.4):0;if(q){p.color.setHex(q[0]);p.position.set(...q[2])}});
  p1.distance=p2.distance=26;p1.decay=p2.decay=1;if(e.scene)MSC.light(e.scene,{sc,hemi,key,rim,p1,p2,shot:s});curCars.forEach(o=>sc.remove(o));curCars=[];let ok=true;const used=new Set(s.cars.map(q=>q[0]));s.cars.forEach((q,i)=>{let c=carById(q[0]),b=c&&build(sc,c.id);
   /* a menu formation never has a hole: a car whose model is not there is replaced */
   if(!b&&s.m)for(const n of Object.values(C)){if(used.has(n))continue;c=carById(n);b=c&&build(sc,c.id);if(b){used.add(n);break}}
   if(!b){if(i===0)ok=false;return}const o=b.g.clone(true);o.position.set(q[1],0,q[2]);o.rotation.y=(q[3]||0)*Math.PI/180;sc.add(o);curCars.push(o);if(e.noMir)return;const m=o.clone(true);m.scale.y=-1;m.traverse(q=>{if(q.isMesh){q.castShadow=false;q.receiveShadow=false}});sc.add(m);curCars.push(m)});
  {const on=!!(e.scene&&(e.scene.beams||!e.scene.nolights)&&(MSC.MOODS[e.scene.mood]||{}).lamp);curCars.forEach(o=>o.traverse(q=>{if(q.name==='lampOn')q.visible=on}))}if(headH){sc.remove(headH);headH.geometry.dispose();headH=null}this.refl=null;if(e.scene){const D=curCars.map(o=>o.userData.dim||[4.6,1.9]),h=MSC.heads(e.scene,s.cars,i=>D[i]||[4.6,1.9],i=>curCars[i]&&curCars[i].userData.lamps),F=sets[s.env].userData.ms.floor,u=F.material.userData.u;
   if(u.hd.value.length!==h.f.length){const nf=MSC.floor(e.scene.floor||{b:'asphalt'},MSC.MOODS[e.scene.mood]||MSC.MOODS.day,u.lp.value.map(q=>[q.x,7,q.y]),h.f);nf.material.userData.u.lp.value=u.lp.value;F.parent.add(nf);F.parent.remove(F);F.material.dispose();F.geometry.dispose();sets[s.env].userData.ms.floor=nf}else h.f.forEach((q,i)=>{u.hd.value[i].set(q[0],q[1],q[2],q[3]);u.hz.value[i].set(q[4],q[5],q[6])});
   if(h.h){headH=h.h;sc.add(headH)}const fl=sets[s.env].userData.ms.floor;if(fl.material.userData.u.wet.value>0)this.refl=fl}
  return ok&&curCars.length>0},drop(n,keep){const q=sets[n];if(q){env.remove(q);q.traverse(o=>{if(o.isMesh&&o.geometry&&!o.userData.part&&!o.userData.ppl)o.geometry.dispose()});delete sets[n]}if(envTex[n]&&!keep){envTex[n].dispose();delete envTex[n]}if(curEnv===n)curEnv=null},root:n=>sets[n]}}
/* the studio's own render path (MSAA, bloom, tone map, vignette) at native resolution */
const ST={on:false,last:0,sh:0,mix:1},SCR=['menu','s8show','s8cards','s8quick','s8setup','s8career','s8res'];let POST=null;
function off(){if(!ST.on)return;ST.on=false;CAP.value=1e3;P.menuShadowHold=false;R.shadowMap.autoUpdate=true;R.toneMapping=ST.tm;R.shadowMap.enabled=ST.se;R.shadowMap.type=ST.st;$('c').style.imageRendering='';R.setRenderTarget(null);try{rs()}catch(e){}}
function draw(pt){CAP.value=.55;if(!ST.on){ST.on=true;ST.sh=0;ST.last=0;ST.tm=R.toneMapping;ST.se=R.shadowMap.enabled;ST.st=R.shadowMap.type;R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;$('c').style.imageRendering='auto'}
 const d=P.studioDPR?P.studioDPR():1;if(R.domElement.width!==Math.max(2,innerWidth*d|0)||R.domElement.height!==Math.max(2,innerHeight*d|0)){P.sizeNative();ST.last=0/* a new size empties the canvas: draw into it in the same frame */}if(!POST){POST=P.makePost();POST.bl.value=.2;POST.th.value=2.1}
 const W=R.domElement.width,H=R.domElement.height;R.setScissorTest(false);R.setViewport(0,0,W,H);/* the shadows only change when the shot does */
 const now=performance.now();if(now-ST.last<12&&!pt.dirty)return;
 /* Hakan: the menu always runs on ultra. Nothing here makes the picture smaller when a frame runs long */
 ST.last=now;P.menuShadowHold=true;R.shadowMap.autoUpdate=false;if(pt.dirty||!ST.sh){R.shadowMap.needsUpdate=true;ST.sh=1;pt.dirty=0}
 if(pt.refl)reflect(pt);
 POST.bl.value=pt.bl;POST.render(pt.sc,pt.cam);if(ST.mix<1)POST.over(sm(ST.mix),ST.dir);R.setRenderTarget(null)}
/* a wet or polished floor: the scene is drawn once more, upside down and smaller, and the floor's shader lays it over itself, softer the further it stands from a puddle */
let RF=null,rcam=null;const FLIP=new THREE.Matrix4().makeScale(1,-1,1);
function reflect(pt){const W=Math.max(2,R.domElement.width>>1),H=Math.max(2,R.domElement.height>>1);if(!RF||RF.width!==W||RF.height!==H){if(RF)RF.dispose();const hdr=R.capabilities.isWebGL2&&!!R.extensions.get('EXT_color_buffer_float');RF=new THREE.WebGLRenderTarget(W,H,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType,stencilBuffer:true})}
 const sc=pt.sc,f=pt.refl,u=f.material.userData.u,hid=[f,LB.root,LB.scr,LB.gh&&LB.gh.root,f.parent&&f.parent.userData.sign].filter(o=>o&&o.visible),k=pt.key;if(!rcam){rcam=new THREE.PerspectiveCamera();rcam.matrixAutoUpdate=false}pt.cam.updateMatrixWorld();rcam.matrix.copy(pt.cam.matrixWorld);rcam.matrixWorld.copy(pt.cam.matrixWorld);rcam.matrixWorldInverse.copy(pt.cam.matrixWorldInverse);rcam.projectionMatrix.copy(pt.cam.projectionMatrix);rcam.projectionMatrixInverse.copy(pt.cam.projectionMatrixInverse);
 hid.forEach(o=>o.visible=false);const nu=R.shadowMap.needsUpdate;R.shadowMap.needsUpdate=false;const sm=k.shadow.matrix.clone();k.shadow.matrix.multiply(FLIP);sc.scale.y=-1;R.setRenderTarget(RF);R.clear();R.render(sc,rcam);sc.scale.y=1;sc.updateMatrixWorld(true);k.shadow.matrix.copy(sm);R.shadowMap.needsUpdate=nu;hid.forEach(o=>o.visible=true);R.setRenderTarget(null);
 u.tR.value=RF.texture;u.rOn.value=1;u.rz.value.set(R.domElement.width,R.domElement.height)}
/* the same picture for other screens (the career's garage): size, tone, bloom and the polished floor, and everything put back afterwards */
P.cineFrame=pt=>{const d=P.studioDPR?P.studioDPR():1;if(R.domElement.width!==Math.max(2,innerWidth*d|0)||R.domElement.height!==Math.max(2,innerHeight*d|0))P.sizeNative();if(!POST){POST=P.makePost();POST.th.value=2.1}const tm=R.toneMapping,ty=R.shadowMap.type,c0=CAP.value;CAP.value=.55;R.toneMapping=THREE.NoToneMapping;R.shadowMap.type=THREE.PCFSoftShadowMap;
 try{const W=R.domElement.width,H=R.domElement.height;R.setScissorTest(false);R.setViewport(0,0,W,H);if(pt.refl)reflect(pt);POST.bl.value=pt.bl==null?.2:pt.bl;POST.render(pt.sc,pt.cam)}finally{R.setRenderTarget(null);R.toneMapping=tm;R.shadowMap.type=ty;CAP.value=c0}};P.capShine=capShine;
const sh0=show;show=function(n){if(ST.on&&SCR.indexOf(n)<0)off();if(n!=='menu')ST.mix=1;return sh0.apply(this,arguments)};setInterval(()=>{if(ST.on&&SCR.indexOf(scr)<0)off()},200);

/* ===== the menu's buttons: real plates of dark glass that stand in the scene, in the style of Brand Central and the career. The chosen one is silver and stands out towards you ===== */
const LB={root:null,mir:null,rows:[],sc:null,want:null,gen:-1,ray:null,font:0,busy:-1e9};
/* the browser also sends moves for a mouse that lies still, whenever the page changes under it: those do not count */
let lbMX=-1,lbMY=-1;for(const n of['pointermove','pointerdown','keydown'])addEventListener(n,e=>{if(n==='pointermove'){if(e.clientX===lbMX&&e.clientY===lbMY)return;lbMX=e.clientX;lbMY=e.clientY}LB.busy=performance.now()},{capture:true,passive:true});
/* a plate is PW by PH, one row is 1 high. TOP.. the whole stack is centred on the screen */
P.LBOFF=.115;/* how far the picture moves over to leave the buttons their strip */
const PW=4.9,PH=.8,PD=.16,STEP=.064,lbFont=(w,px)=>w+' '+px+'px "PT Inter","Inter",Arial,sans-serif';
const pGeo=new THREE.BoxGeometry(PW,PH,PD);pGeo.translate(0,0,-PD/2);pGeo.computeBoundingBox();
/* quiet and straight, like the menus of a big racing sim. Not chosen: a white word over a hairline. Chosen: a flat white slab with dark type. No gloss, no slant, no glow */
function plateTex(txt,note,on){const W=1470,H=240,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),x0=64;
 if(on){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#f6f7f9');gr.addColorStop(1,'#e7eaee');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 else{const gr=g.createLinearGradient(x0,0,W,0);gr.addColorStop(0,'#ffffff5c');gr.addColorStop(.6,'#ffffff2e');gr.addColorStop(1,'#ffffff00');g.fillStyle=gr;g.fillRect(x0,H-4,W-x0,3);g.shadowColor='#000000f0';g.shadowBlur=34}
 g.textBaseline='middle';g.font=lbFont(on?600:500,114);try{g.letterSpacing='1.5px'}catch(e){}g.fillStyle=on?'#12161c':'#ffffff';g.fillText(txt,x0,H*.53);if(!on)g.fillText(txt,x0,H*.53);
 if(on&&note){const w=g.measureText(txt).width;g.font=lbFont(400,72);g.fillStyle='#46505c';g.textAlign='right';if(w+g.measureText(note).width+x0+110<W)g.fillText(note,W-56,H*.54)}
 const t=new THREE.CanvasTexture(c);t.anisotropy=R.capabilities.getMaxAnisotropy?R.capabilities.getMaxAnisotropy():8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
/* S: x how far it is chosen, y how far it is pushed in, z how far it is on the way to its place in the next scene (M), w how far it has come in */
const LVS=`uniform vec4 S;uniform mat4 M;varying vec2 vU;varying vec3 vN;varying vec3 vP;
void main(){vec3 p=position,n=normal;p.z*=mix(.5,1.,S.x);p.z-=S.y*.14;
 vU=uv;vN=n;vP=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const LFS=`uniform vec4 S;uniform sampler2D t0,t1;uniform float T,Dx,Lk;varying vec2 vU;varying vec3 vN;varying vec3 vP;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float wd(vec2 u){vec4 q=texture2D(t0,u);return min(1.,q.b*q.a*1.25);}
void main(){float h=clamp(S.x,0.,1.);vec3 c;float al=h;
 if(vP.z>.5){/* the word is a thin block: a short dark side, straight down */vec4 q=texture2D(t0,vU);float w=min(1.,q.b*q.a*1.25),d=0.;for(int i=1;i<5;i++)d=max(d,wd(vU+vec2(Dx*.0007,.0075)*float(i))*step(.05,vU.y));
  float sh=q.a*(1.-w)*.8;c=mix(vec3(.004,.005,.008),vec3(.07,.08,.1),d);c=mix(c,vec3(1.7)*Lk,w);float a0=max(w,max(d*.9,sh));
  /* the slab is drawn in from its left edge */float e=smoothstep(0.,.02,h*1.04-vU.x);c=mix(c,li(texture2D(t1,vU).rgb)*1.02,e);al=mix(a0,1.,e);}
 else c=vec3(.2,.22,.25)*(.5+.5*abs(vP.y)+.15*vN.y);
 al*=smoothstep(0.,1.,S.w);if(al<.01)discard;gl_FragColor=vec4(c,al);}`;
function lbRow(txt,note,lock){const U={S:{value:new THREE.Vector4(0,0,0,0)},M:{value:new THREE.Matrix4()},T:{value:9},Dx:{value:1},Lk:{value:lock?.42:1},t0:{value:plateTex(txt,note,0)},t1:{value:plateTex(txt,note,1)}},
  m=new THREE.ShaderMaterial({vertexShader:LVS,fragmentShader:LFS,uniforms:U,transparent:true}),mesh=new THREE.Mesh(pGeo,m);mesh.renderOrder=1000;mesh.frustumCulled=false;const grp=new THREE.Group();grp.add(mesh);grp.userData={f:mesh,mat:m,U,v:0,x:0,on:false,at:-9,press:-9};return grp}
/* a soft shade behind the plates, on their side only */
function lbScrim(){const g=new THREE.PlaneGeometry(1,1,16,8);
 const m=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0)},k:{value:.7}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float k;void main(){float x=smoothstep(1.,.18,v.x);gl_FragColor=vec4(c,k*x);}',transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide});
 const o=new THREE.Mesh(g,m);o.renderOrder=998;o.frustumCulled=false;return o}
function lbBuild(sc){const w=LB.want;if(!w)return;if(LB.font<2){if(!LB.font){LB.font=1;const ok=()=>{LB.font=2};try{Promise.all([document.fonts.load(lbFont(600,79),'Quick Play'),document.fonts.load(lbFont(500,46),'37'),document.fonts.load(lbFont(400,46),'37')]).then(ok,ok)}catch(e){ok()}}return}
 lbDrop();if(LB.root)LB.gh={root:LB.root,rows:LB.rows,t:LB.now,sc};
 LB.root=new THREE.Group();LB.sc=new THREE.Group();LB.root.add(LB.sc);LB.rows=w.main.map((t,i)=>lbRow(t,w.note&&w.note[i],w.lock&&w.lock[i]));LB.rows.forEach(r=>LB.sc.add(r));
 sc.add(LB.root);LB.gen=w.gen;LB.key=lbKey(w);if(!LB.scr)LB.scr=lbScrim();sc.add(LB.scr);lbLayout(true);LB.inT=LB.gh?LB.now+.1:LB.now}
const lbKey=w=>w.main.join('|')+'|'+(w.note||[]).join('|')+'|'+(w.lock||[]).join();
function lbDrop(){const g=LB.gh;if(!g)return;LB.gh=null;g.sc.remove(g.root);g.rows.forEach(r=>{const u=r.userData;u.U.t0.value.dispose();u.U.t1.value.dispose();u.mat.dispose()})}
/* where a row stands on its side: the outer edge in line, the chosen one a little further in and forward */
const lbTx=(right,on)=>(right?-1:1)*(PW/2+(on?.16:0)),lbTz=on=>on?.12:0;
function lbLayout(snap){const w=LB.want;if(!w||!LB.root)return;LB.rows.forEach((r,i)=>{const on=i===w.sel,u=r.userData;u.tx=lbTx(LB.r,on);u.tz=lbTz(on);/* the others make room for it */u.ty=-i;if(snap){r.position.x=u.tx;r.position.z=u.tz;r.position.y=u.ty}if(u.on!==on){u.on=on;u.at=LB.now}})}
/* the block stands in front of the lens, on the side the shot leaves free, turned in a little towards the cars. It keeps its size and place on screen in every shot, however the camera flies, so it can always be read and hit */
const lbA=new THREE.Vector3(),lbF=new THREE.Vector3(),lbU=new THREE.Vector3(),lbX=new THREE.Vector3(),lbQ=new THREE.Quaternion(),lbY=new THREE.Vector3(0,1,0);
function lbStand(c,fov,right,e,W,H){const t=Math.tan(fov*Math.PI/360),tw=t*W/H,n=LB.rows.length,step=Math.min(STEP,STEP*W/H/1.5),top=.5-step*(n-1)/2;lbF.set(0,0,-1).applyQuaternion(c.quaternion);lbU.set(0,1,0).applyQuaternion(c.quaternion);lbX.set(1,0,0).applyQuaternion(c.quaternion);
 /* close enough to the lens that the last row never sinks into the floor */
 const fall=lbF.y-lbU.y*t*((top+step*n)*2-1),d=Math.max(.9,Math.min(2.4,fall<0?(c.position.y-.08)/-fall*.8:2.4)),sg=right?1:-1;
 lbA.copy(c.position).addScaledVector(lbF,d).addScaledVector(lbX,sg*1.145*tw*d).addScaledVector(lbU,(1-top*2)*t*d);lbQ.setFromAxisAngle(lbY,-sg*(.15+(e-.5)*.05)).premultiply(c.quaternion);return{t,tw,k:t*d*2*step}}
function lbPlace(cur,e,c,W,H){if(!LB.root||!cur)return;const right=cur.s==='r';if(LB.r!==right){LB.r=right;lbLayout(true)}
 const o=lbStand(c,cur.f_,right,e,W,H),{t,tw}=o,sg=right?1:-1;LB.root.position.copy(lbA);LB.root.quaternion.copy(lbQ);LB.sc.scale.setScalar(o.k);
 const z=LB.scr,sd=3,wd=.98*tw*sd,N=LB.nx,q=N?ez((LB.now-N.t)/.95):0,sx=N?sg+((N.right?1:-1)-sg)*q:sg;z.quaternion.copy(c.quaternion);z.position.copy(c.position).addScaledVector(lbF,sd).addScaledVector(lbX,sx*(1.25*tw*sd-wd/2));z.scale.set(-sx*wd||1e-4,2.1*t*sd,1);z.material.uniforms.c.value.setHex(0x04060a);z.material.uniforms.k.value=.84}
/* the flight: work out where every plate will stand on the screen in shot s, seen through that shot's own lens and its shifted frame */
const nCam=new THREE.PerspectiveCamera();
function lbAim(s,c,W,H){if(!LB.root)return;const n=nCam,A=s.a,rs=s.s==='r';n.near=c.near;n.far=c.far;n.position.set(...A[0]);n.up.set(0,1,0);n.lookAt(...A[1]);if(s.r)n.rotateZ(s.r*Math.PI/180);n.fov=s.fov;n.aspect=W/H;n.setViewOffset(W,H,(rs?1:-1)*W*P.LBOFF,0,W,H);n.updateMatrixWorld(true);const o=lbStand(n,s.fov,rs,0,W,H),m=new THREE.Matrix4().compose(lbA,lbQ,new THREE.Vector3(o.k,o.k,o.k));
 LB.nx={t:LB.now,right:rs,P:n.projectionMatrix.clone(),R:new THREE.Matrix4().copy(n.matrixWorld).invert().multiply(m)}}
/* one step: springs for the chosen plate, the flight between two scenes, the entrance after a menu change */
const lbM=new THREE.Matrix4(),lbN=new THREE.Matrix4(),lbO=new THREE.Matrix4(),ez=x=>{x=cl(x,0,1);const y=1-x;return x>=1?1:x<.5?4*x*x*x:1-4*y*y*y},eo=x=>{x=1-cl(x,0,1);return 1-x*x*x};
function lbTick(dt,c){if(!LB.root)return;const now=LB.now,N=LB.nx;LB.root.updateMatrixWorld(true);
 /* from the next shot's lens to this one's: the same spot on the screen at the same depth */
 if(N)lbN.copy(c.matrixWorld).multiply(lbM.copy(c.projectionMatrix).invert()).multiply(N.P).multiply(N.R);
 LB.rows.forEach((r,k)=>{const u=r.userData,S=u.U.S.value,q=1-Math.exp(-dt*15);r.position.x+=(u.tx-r.position.x)*q;r.position.z+=(u.tz-r.position.z)*q;r.position.y+=(u.ty-r.position.y)*q;S.x+=((u.on?1:0)-S.x)*(1-Math.exp(-dt*(u.on?13:10)));
  const p=now-u.press;S.y=p<.34?Math.sin(Math.min(1,p/.34)*Math.PI):0;S.w=LB.of?1-ez((now-LB.of-k*.012)/.2):eo((now-LB.inT-k*.035)/.42);u.U.T.value=now-u.at;
  if(N){lbO.makeTranslation(lbTx(N.right,u.on),-k,lbTz(u.on));u.U.M.value.copy(lbM.copy(r.matrixWorld).invert()).multiply(lbN).multiply(lbO);S.z=ez((now-N.t-k*.035)/.72)}else S.z=0});
 const g=LB.gh;if(g){const a=now-g.t;g.root.position.copy(LB.root.position);g.root.quaternion.copy(LB.root.quaternion);if(a>=.4)lbDrop();else g.rows.forEach((r,k)=>{r.userData.U.S.value.w=1-ez((a-k*.012)/.26)})}}
LB.press=i=>{const r=LB.rows[i];if(!r)return 0;r.userData.press=LB.now;return 200};
function lbPick(x,y){if(!LB.root||!pt0)return null;LB.ray=LB.ray||new THREE.Raycaster();LB.ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight*2-1)),pt0.cam);LB.root.updateMatrixWorld(true);
 /* the rows touch: no dead strip between two buttons. While they fly the target goes over to the new place halfway */
 let best=null,bd=1e9;const v=new THREE.Vector3(),bx=new THREE.Box3(),fl_=LB.nx&&LB.now-LB.nx.t>.5;LB.rows.forEach((r,i)=>{const m=new THREE.Matrix4().copy(r.userData.f.matrixWorld);if(fl_)m.multiply(r.userData.U.M.value);const ry=LB.ray.ray.clone().applyMatrix4(new THREE.Matrix4().copy(m).invert());bx.copy(pGeo.boundingBox);bx.min.y=-.5;bx.max.y=.5;if(ry.intersectBox(bx,v)){const dd=v.applyMatrix4(m).distanceTo(LB.ray.ray.origin);if(dd<bd){bd=dd;best={g:'m',i}}}});return best}
let pt0=null;
/* a shuffled run of stills, forever */
function menuScene2(){const pt=photo();pt0=pt;let t0=performance.now()/1000,order=[],cur=null,shotT=0;
 const DUR=7.4,WIPE=.9;let nxt=-1;LB.now=0;let mx=0,my=0,cx=0,cy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 /* what comes next: the words change sides every time, no car comes back within three pictures, the camera never stands the same way twice in a row, and a place rests for a while */
 const PAST=[],TURN={};let side='r',plan=null;
 const userMade=q=>{try{return !q.S||!q.S.pool||!!MSC.user()[q.S.id]}catch(e){return true}};
 /* how many cars of a picture would stand under the buttons if those came on side sd: another picture goes first then */
 function under(q,sd){const K=q.un=q.un||{};if(K[sd]!=null)return K[sd];const c=new THREE.PerspectiveCamera(q.fov,innerWidth/innerHeight,.3,900),v=new THREE.Vector3(),rs=sd==='r';c.position.set(...q.a[0]);c.lookAt(...q.a[1]);c.setViewOffset(1600,900,(rs?1:-1)*1600*P.LBOFF,0,1600,900);c.updateMatrixWorld(true);let n=0;for(const w of q.cars){v.set(w[1],.7,w[2]).project(c);if(rs?v.x>.42&&v.x<1.15:v.x<-.42&&v.x>-1.15)n++}return K[sd]=n}
 function next(){const L=SH.map((_,i)=>i).filter(i=>SH[i]&&SH[i].m);if(!L.length)return -1;const envs=new Set(L.map(i=>SH[i].env)).size,rest=Math.min(envs-1,5),seen=new Set(PAST.slice(0,3).flatMap(q=>q.cars));
  let best=-1,bs=-1e9;for(const i of L){const q=SH[i],at=PAST.findIndex(w=>w.env===q.env);let sc=Math.random()*6-(TURN[i]||0)*9;if(at>=0&&at<rest)sc-=90-at*12;const v=q.v||'';if(v&&PAST[0]&&PAST[0].v===v)sc-=70;else if(v&&PAST[1]&&PAST[1].v===v)sc-=25;else if(v&&PAST[2]&&PAST[2].v===v)sc-=8;
   if(v&&PAST[0]&&/^rear/.test(v)&&/^rear/.test(PAST[0].v))sc-=50;sc-=under(q,side==='r'?'l':'r')*30;if(userMade(q))sc-=q.cars.filter(c=>seen.has(c[0])).length*60;if(sc>bs){bs=sc;best=i}}
  const q=SH[best];TURN[best]=(TURN[best]||0)+1;side=side==='r'?'l':'r';let cars=q.cars;
  if(!userMade(q)){const used=new Set(seen),pick=()=>{for(const l of[q.S.pool,(P.CARS||[]).filter(c=>!c.rallyOnly).map(c=>c.name)]){const f=l.filter(n=>!used.has(n)&&carById(n));if(f.length){const n=f[Math.random()*f.length|0];used.add(n);return n}}return q.cars[0][0]};cars=q.cars.map(c=>[pick(),...c.slice(1)])}
  plan=Object.assign({},q,{s:side,cars});PAST.unshift({env:q.env,v:q.v||'',cars:cars.map(c=>c[0])});PAST.length=Math.min(PAST.length,6);return best}
 /* the cars stand clear of the buttons: the first car is turned to the middle of the free part of the picture, then the lens opens until it (and, if that goes, its company) fits there from the start of the shot to its end. Hakan's own backgrounds keep the frame that was set for them */
 const FC=new THREE.PerspectiveCamera(),FV=new THREE.Vector3();
 function fit(s){if(userMade(s))return s;s=Object.assign({},s,{a:s.a.map(q=>q.slice()),b:s.b.map(q=>q.slice())});const W=innerWidth,H=innerHeight,rs=s.s==='r',C_=pt.cars.map((o,i)=>{const d=o.userData.dim||[4.6,1.9],a=o.rotation.y,x=Math.sin(a),z=Math.cos(a),l=[];for(const i of[-1,1])for(const j of[-1,1])for(const y of[0,1.25])l.push([o.position.x+i*d[0]/2*x+j*d[1]/2*z,y,o.position.z+i*d[0]/2*z-j*d[1]/2*x]);return l});
  const view=(E,f)=>{FC.position.set(...E[0]);FC.up.set(0,1,0);FC.lookAt(...E[1]);FC.fov=f;FC.aspect=W/H;FC.near=.3;FC.far=900;FC.setViewOffset(W,H,(rs?1:-1)*W*P.LBOFF,0,W,H);FC.updateMatrixWorld(true)},span=l=>{let a=9,b=-9,y=9;for(const q of l){FV.set(...q).project(FC);if(FV.z>1)continue;a=Math.min(a,FV.x);b=Math.max(b,FV.x);y=Math.min(y,FV.y)}return[a,b,y]};
  const lo=rs?-.95:-.47,hi=rs?.47:.95,mid=(lo+hi)/2;let f=s.fov;const in_=(l,m)=>{for(const E of[s.a,s.b]){view(E,f);const q=span(l);if(q[0]<lo-m||q[1]>hi+m||q[2]<-.9)return false}return true};
  const aim=()=>{for(const E of[s.a,s.b])for(let k=0;k<3;k++){view(E,f);const q=span(C_[0]),off=(q[0]+q[1])/2-mid,an=off*Math.tan(f*Math.PI/360)*W/H;if(Math.abs(off)<.1)break;const dx=E[1][0]-E[0][0],dz=E[1][2]-E[0][2],c=Math.cos(an),n=Math.sin(an);E[1]=[E[0][0]+dx*c-dz*n,E[1][1],E[0][2]+dx*n+dz*c]}};
  if(!C_.length)return s;aim();const top=s.fov*1.5;while(f<top&&!in_(C_[0],0)){f*=1.04;aim()}const all=C_.flat(),f0=f;while(f<Math.min(top,f0*1.22)&&!in_(all,.12))f*=1.04;if(!in_(all,.12))f=f0;if(s.f2)s.f2*=f/s.fov;s.fov=f;s.fitted=f/SH0(s);
  /* nobody stands under the buttons, half outside the picture or in front of the first car; at most four people stay */
  const pp=[],g=pt.root(s.env);if(g)g.traverse(o=>{if(o.userData&&o.userData.ppl)pp.push(o)});let n=0;const ex=pp.map(o=>{let bad=0,far=0;for(const E of[s.a,s.b]){view(E,f);const c0=span(C_[0]),x=o.position.x,z=o.position.z,l=[];for(const y of[.05,1.75])l.push([x-.3,y,z],[x+.3,y,z],[x,y,z-.3],[x,y,z+.3]);const q=span(l),d=w=>Math.hypot(w.x-E[0][0],w.z-E[0][2]);far=d(o.position);if(q[0]<lo-.01||q[1]>hi+.02)bad=1;if(q[1]>c0[0]+.02&&q[0]<c0[1]-.02&&far<d(pt.cars[0].position)+.4)bad=1}return{o,bad,far}}).sort((a,b)=>a.bad-b.bad||b.far-a.far);ex.forEach(q=>{q.o.visible=!q.bad&&n<4;if(q.o.visible)n++});
  return s}
 const SH0=s=>{const q=SH.find(w=>w.env===s.env&&w.k===s.k);return q?q.fov:s.fov};
 /* the change itself: the old picture (with the words already standing where the new one wants them) is held on the screen until the new set is ready, then wiped away. No black in between */
 let fresh=0;
 function cut(k){let s=plan||SH[k];plan=null;if(!s)return;if(cur&&POST&&ST.on){try{POST.hold(pt.sc,pt.cam);ST.mix=0;/* from the side the buttons leave to the side they come in on */ST.dir=s.s==='r'?1:-1}catch(e){ST.mix=1}}let ok=pt.set(s);for(let i=0;!ok&&i<20;i++){const q=next();if(q<0)break;s=plan||SH[q];plan=null;ok=pt.set(s)}if(ok)cur=fit(s);LB.nx=null;nxt=-1;shotT=0;fresh=2}
 /* the background editor (menuedit.js) borrows the stage: while ED is set it moves the camera and nothing else does */
 let ED=null,START='',START_K=0;
 const self={sc:pt.sc,cam:pt.cam,draw(){if(ED)ED();draw(pt)},
  tick(time){if(ED){for(const q of[LB.root,LB.scr])if(q)q.visible=false;t0=performance.now()/1000;return}
   const now=performance.now()/1000,dt=Math.min(.05,now-t0);t0=now;LB.now+=dt;const W=innerWidth,H=innerHeight;
   if(K9){K9='';cur=null;nxt=-1;LB.nx=null;for(const q of[LB.root,LB.scr])if(q)q.visible=true}
   if(!cur){const k=START?SH.findIndex(s=>s.env===START):-1;START='';cut(k>=0?k+Math.min(START_K,SH.filter(s=>s.env===SH[k].env).length-1):next());if(!cur)return}shotT+=dt;/* the frames in which a set is built and sent to the graphics card do not count for the wipe */if(fresh>0)fresh--;else if(ST.mix<1)ST.mix=Math.min(1,ST.mix+Math.min(dt,.05)/WIPE);
   /* never change the scene while someone is using the buttons. The buttons belong to the picture: the old ones go and the new ones come as the wipe passes over them */if(nxt<0&&shotT>DUR){if(now*1000-LB.busy<2500||LB.gh||ST.mix<1)shotT=DUR;else{nxt=next();if(nxt<0)shotT=0}}if(nxt>=0&&shotT>=DUR)cut(nxt);const u=cl(shotT/DUR,0,1),e=sm(u),A=cur.a,B=cur.b,c=pt.cam;
   c.position.set(A[0][0]+(B[0][0]-A[0][0])*e,A[0][1]+(B[0][1]-A[0][1])*e,A[0][2]+(B[0][2]-A[0][2])*e);
   c.lookAt(A[1][0]+(B[1][0]-A[1][0])*e,A[1][1]+(B[1][1]-A[1][1])*e,A[1][2]+(B[1][2]-A[1][2])*e);
   /* the camera leans a little with the pointer */cx+=(mx-cx)*(1-Math.exp(-dt*3.5));cy+=(my-cy)*(1-Math.exp(-dt*3.5));c.translateX(cx*.34);c.translateY(-cy*.16);c.rotateY(cx*.022);c.rotateX(cy*.012);if(cur.r)c.rotateZ(cur.r*Math.PI/180);cur.f_=cur.fov+((cur.f2||cur.fov)-cur.fov)*e;c.fov=cur.f_;c.aspect=W/H;c.updateProjectionMatrix();const rs_=cur.s==='r';if(typeof pt.anim==='function')pt.anim(now);if(cur.spin&&pt.cars[0]){const y=(cur.cars[0][3]||0)*Math.PI/180+shotT*.24;pt.cars[0].rotation.y=pt.cars[1].rotation.y=y;ST.sh=0/* its shadow turns with it */}c.setViewOffset(W,H,(rs_?1:-1)*W*P.LBOFF,0,W,H);c.updateMatrixWorld();{/* the text under the buttons fades out with the old side and in with the new one */const B=document.body.classList,w=ST.mix<.62;if(w!==LB.bW){LB.bW=w;B.toggle('pxW',w)}if(!w&&rs_!==LB.bR){LB.bR=rs_;B.toggle('pxR',rs_)}}
   if(LB.want&&LB.gen!==LB.want.gen)lbBuild(pt.sc);if(LB.root)LB.root.visible=!document.getElementById('ps3Reg');/* Settings opens over the same picture: the words leave, and come back with a fresh start */if(typeof scr!=='undefined'&&scr==='ptOptions'){if(!LB.of)LB.of=LB.now}else if(LB.of){LB.of=0;LB.inT=LB.now}lbPlace(cur,e,c,W,H);lbTick(dt,c);
   pt.fade.visible=false}};
 let K9='',a9=0,tk9=0,t9=0;const G9={x:.13,y:.06,f:1};
 /* Garage and Brand Central: one showroom, the chosen car on its turntable, a few others (rest) waiting by the wall. o: {turn: how far it has been dragged, held, mk, rest, x, y: where on the screen the car stands} */
 function show9(id,o){const car=P.BYID[id];if(!car||!MSC||!MSC.ready())return false;o=o||{};if(!ENV.hall9)ENV.hall9=Object.assign(spot(DAY,{noMir:1,bl:.3,bg:0x0c0e13,fog:[0x0c0e13,60,400]}),{scene:MSC.HALL,build:g=>MSC.build(MSC.HALL,g)});
  const rest=(o.rest||[]).map(i=>P.BYID[i]).filter(Boolean).slice(0,3),key=id+'|'+rest.map(c=>c.id),RP=[[-5.6,-6.4,34],[5.5,-6.3,-34],[10.3,-6.4,-34]]/* on the deck behind it */;
  if(K9!==key){if(!pt.set({m:1,env:'hall9',cars:[[car.name,0,0,0]].concat(rest.map((c,i)=>[c.name,...RP[i]])),a:[[0,2,10],[0,1,0]]}))return false;pt.cars.forEach((q,i)=>{if(i&&q)q.position.y=.42});if(K9.split('|')[0]!==id){/* a new car: it turns into place while the camera glides in */t9=performance.now()/1000;a9=0}K9=key;tk9=performance.now()/1000}
  MSC.hallSign(pt.root('hall9'),o.mk);{const q=pt.root('hall9')&&pt.root('hall9').userData.sign;if(q){const x=o.sign==null?2.3:o.sign;q.position.x+=(x-q.position.x)*.12}}lbDrop();for(const q of[LB.root,LB.scr])if(q)q.visible=false;const now=performance.now()/1000,dt=Math.min(.05,now-tk9);tk9=now;if(!o.held)a9+=dt*.16;const W=innerWidth,H=innerHeight,cm=pt.cam,c=pt.cars[0];
  if(c){const y=-.62+a9+(o.turn||0)-1.5*Math.exp(-(now-t9)*2.6);if(Math.abs(y-(c.userData.y9||9))>.0015){c.userData.y9=y;c.rotation.y=y;c.position.y=.014;pt.dirty=1;const u=pt.root('hall9').userData.ms.floor.material.userData.u.hd.value[0];if(u)u.set(0,0,Math.sin(y),Math.cos(y))}}
  const k=1-Math.exp(-dt*5);G9.x+=((o.x==null?.13:o.x)-G9.x)*k;G9.y+=((o.y==null?.06:o.y)-G9.y)*k;G9.f+=((o.far||1)-G9.f)*k;const s=Math.sin(now*.11),f=G9.f;const g=Math.exp(-(now-t9)*2.4);cm.position.set((1.1+s*.6+g*2.4)*f,1.12+(f-1)*.7+Math.sin(now*.09)*.14+g*.5,(11+g*1.6)*f);cm.lookAt(0,.86+(f-1)*.5,0);cm.fov=29;cm.aspect=W/H;cm.setViewOffset(W,H,-W*G9.x,H*G9.y,W,H);cm.updateProjectionMatrix();pt.fade.visible=false;ST.mix=1;draw(pt);return true}
 window.__cin={carOf(id){const b=build(pt.sc,id);return b&&b.g},edit(f,start,k){ED=f;if(!f){K9='edit';START=start||'';START_K=k||0;order=[];LB.gh=null}ST.mix=1;pt.dirty=1},mkEnv:S=>Object.assign(spot(DAY,{noMir:1,bl:.34,bg:0x808890,fog:[0x808890,40,400]}),{scene:S}),self,pt,SH,ENV,loadScenes,show9,off,setLabels(w){/* the words are only built again when they say something else */const k=lbKey(w);LB.want=w;if(LB.root&&LB.key===k){LB.gen=w.gen;const q=w.sel;if(LB.sk!==q){LB.sk=q;lbLayout(false)}}else{LB.gen=-1;LB.sk=null}},pick:lbPick,hasLabels:()=>!!LB.root,LB,get cur(){return cur},press:LB.press,go(i,c){LB.nx=null;nxt=-1;plan=null;if(c)cut(i);else{pt.set(SH[i]);cur=fit(SH[i]);ST.mix=1}shotT=c?0:1.2;order=[]},fly(i){if(i==null)i=next();else plan=null;nxt=i;shotT=DUR},PAST,ST,seek(t){shotT=t}};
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
