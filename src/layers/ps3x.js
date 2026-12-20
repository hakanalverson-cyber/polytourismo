/* ===== Poly GT layer: ps3x, the PS3-era art direction (Dec 20, Hakan: "capture the artistic style of a ps3 racer", not more colour, not a new button shape).
   One design system for every screen, built from the materials those games used rather than flat fills:
   - smoked glass panels: a dark blue-black body, a glossy top half (the hard sheen line at 50%), a bright 1 px top edge, a soft drop shadow
   - chrome: silver gradient lettering for the big titles, brushed-metal strips for the header and the help bar
   - focus: a polished silver-white bar with a cool blue glow and a light sweep running across it
   - depth: the rendered race scenes behind the menus are thrown out of focus (depth of field), with light streaks and a fine screen texture over them;
     the hero car is a studio render standing on a mirror floor with its reflection
   - type: condensed italic display lettering for titles and numbers, Inter for the small print, wide letter-spaced captions
   The main menu is rebuilt here (ps3.js steps aside when P.x3 is set); every other screen keeps its markup and is restyled. ===== */
(function ptPS3X(){'use strict';
const P=window.PT8;if(!P||document.getElementById('x3css'))return;P.x3=true;
const $=id=>document.getElementById(id),sfx=n=>{try{P.sfx&&P.sfx(n)}catch(e){}};
const css=document.createElement('style');css.id='x3css';
/* ---------- tokens and shared materials ---------- */
css.textContent=`
body.x3{--A:#5fb6ff;--A2:#cfe4ff;--AB:#5fb6ff;--FT:#08111d;--TINT:none;
 --xG1:#182130;--xG2:#090d14;--xLine:rgba(255,255,255,.14);--xHi:rgba(255,255,255,.42);--xTx:#eef3f8;--xDim:#93a1b2;--xBlue:#5fb6ff;--xRed:#e0252e;--xGold:#f4c86a;
 --xGlass:linear-gradient(180deg,rgba(255,255,255,.13) 0%,rgba(255,255,255,.045) 48%,rgba(255,255,255,0) 50.5%,rgba(255,255,255,.025) 100%),linear-gradient(180deg,rgba(26,34,48,.90),rgba(8,11,17,.94));
 --xGlassL:linear-gradient(180deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.03) 48%,rgba(255,255,255,0) 50.5%,rgba(255,255,255,.02) 100%),linear-gradient(180deg,rgba(22,29,41,.72),rgba(8,11,17,.80));
 --xEdge:inset 0 1px 0 rgba(255,255,255,.34),inset 0 0 0 1px rgba(255,255,255,.07),inset 0 -1px 0 rgba(0,0,0,.55);
 --xDrop:0 14px 34px rgba(0,0,0,.55),0 3px 8px rgba(0,0,0,.45);
 --xFocus:linear-gradient(180deg,#ffffff 0%,#eef3f8 44%,#ccd7e3 50.5%,#dce5ef 78%,#f4f8fc 100%);
 --xFocusS:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(60,90,130,.35),0 0 0 1px rgba(255,255,255,.85),0 0 22px rgba(95,182,255,.55),0 6px 18px rgba(0,0,0,.5);
 --xChrome:linear-gradient(180deg,#ffffff 0%,#f1f4f8 38%,#a9b4c1 50%,#7d8896 54%,#c9d1da 78%,#ffffff 100%);
 --xMetal:linear-gradient(180deg,#3a4250 0%,#262c36 48%,#1b2029 52%,#232933 100%);
 --xR:7px}
body.x3 .x3glass{background:var(--xGlass);box-shadow:var(--xEdge),var(--xDrop);border-radius:var(--xR)}
body.x3 .x3chrome{background:var(--xChrome);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 0 rgba(0,0,0,.55)) drop-shadow(0 6px 14px rgba(0,0,0,.55))}
@keyframes x3sweep{0%{transform:translateX(-130%) skewX(-20deg)}55%,100%{transform:translateX(330%) skewX(-20deg)}}
@keyframes x3pulse{0%,100%{box-shadow:var(--xFocusS)}50%{box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(60,90,130,.35),0 0 0 1px #fff,0 0 34px rgba(95,182,255,.85),0 6px 18px rgba(0,0,0,.5)}}
@keyframes x3in{from{opacity:0;transform:translateX(-26px)}to{opacity:1;transform:none}}
@keyframes x3up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes x3fade{from{opacity:0}to{opacity:1}}
@keyframes x3streak{0%{transform:translateX(-40vw) rotate(-8deg);opacity:0}15%{opacity:.9}60%{opacity:.5}100%{transform:translateX(120vw) rotate(-8deg);opacity:0}}
@keyframes x3drift{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-3vw,-2vh,0)}}
@keyframes x3float{0%,100%{transform:translateY(0)}50%{transform:translateY(-.6vh)}}

/* the shared focus treatment: polished bar, blue glow, a light sweep */
body.x3 .x3f{position:relative;overflow:hidden}
body.x3 .x3f.on::after,body.x3 .x3sw::after{content:"";position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));animation:x3sweep 2.8s ease-in-out infinite;pointer-events:none}

/* the screen texture and grain laid over every menu backdrop (very fine scanlines, a soft vignette) */
#x3tex{position:fixed;inset:0;z-index:2;pointer-events:none;display:none;
 background:repeating-linear-gradient(0deg,rgba(255,255,255,.022) 0 1px,rgba(0,0,0,0) 1px 3px),radial-gradient(120% 95% at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)}
body.x3.pxOn #x3tex{display:block}
#x3tex::before{content:"";position:absolute;inset:-10%;opacity:.14;mix-blend-mode:overlay;animation:x3grain .5s steps(4) infinite;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.4 -.2'/></filter><rect width='180' height='180' filter='url(%23n)'/></svg>")}
#x3tex::after{content:"";position:absolute;inset:0;mix-blend-mode:soft-light;background:linear-gradient(120deg,rgba(255,150,70,.3),rgba(255,120,60,0) 45%,rgba(40,130,220,0) 60%,rgba(40,130,220,.3))}

/* ---------- header: one brushed-metal and glass band on every screen ---------- */
html body.x3 #pxBar{left:0!important;right:0!important;top:0!important;height:auto!important;min-height:0!important;padding:1.3vh 3vw 1.2vh!important;gap:0!important;align-items:center!important;border:0!important;
 background:linear-gradient(180deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.035) 47%,rgba(255,255,255,0) 50%),linear-gradient(180deg,rgba(14,19,28,.92),rgba(6,9,14,.86))!important;
 box-shadow:inset 0 -1px 0 rgba(255,255,255,.22),0 1px 0 rgba(0,0,0,.8),0 10px 30px rgba(0,0,0,.45)!important;backdrop-filter:blur(10px) saturate(1.2);-webkit-backdrop-filter:blur(10px) saturate(1.2)}
html body.x3 #pxBar::after{display:block!important;left:0!important;right:0!important;bottom:-3px!important;width:auto!important;height:2px!important;background:linear-gradient(90deg,rgba(95,182,255,0) 0%,rgba(95,182,255,.9) 18%,rgba(255,255,255,.95) 50%,rgba(95,182,255,.9) 82%,rgba(95,182,255,0) 100%)!important;opacity:.55;filter:blur(.3px)}
html body.x3 #pxBar .pxlg{position:relative;display:flex!important;align-items:center;gap:.35em!important;padding:0 1.8vw 0 0!important;font:italic 900 clamp(22px,3.9vh,36px)/1 var(--cd)!important;letter-spacing:.01em!important}
html body.x3 #pxBar .pxlg b{background:var(--xChrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent!important;filter:drop-shadow(0 2px 0 rgba(0,0,0,.7))}
html body.x3 #pxBar .pxlg i{display:inline-block;padding:.08em .32em .04em .26em!important;border-radius:4px;font:italic 900 .78em/1 var(--cd)!important;color:#fff!important;-webkit-text-fill-color:#fff;background:linear-gradient(180deg,#ff6a6f 0%,#e0252e 48%,#b3141c 52%,#d21f28 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 0 1px rgba(0,0,0,.5),0 0 14px rgba(224,37,46,.45)}
html body.x3 #pxBar .pxdv,html body.x3 #pxBar .pxsc,html body.x3 #pxBar .pxcl>div{border-left:1px solid rgba(255,255,255,.14)!important;box-shadow:-1px 0 0 rgba(0,0,0,.6)}
html body.x3 #pxBar .pxdv{display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px!important;padding:0 1.6vw!important;font:italic 700 clamp(15px,2.4vh,21px)/1 var(--cd)!important;color:#fff!important;text-shadow:0 2px 0 #000}
html body.x3 #pxBar .pxdv::before{content:"";width:clamp(22px,3.4vh,30px);height:clamp(22px,3.4vh,30px);border-radius:50%;flex:none;
 background:radial-gradient(circle at 50% 38%,#fff 0 18%,transparent 19%),radial-gradient(ellipse at 50% 100%,#fff 0 46%,transparent 47%),linear-gradient(180deg,#6fa9e6,#245a9c);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 0 2px rgba(255,255,255,.25),0 2px 6px rgba(0,0,0,.6);opacity:.95}
html body.x3 #pxBar .pxdv small{order:2!important;margin:0!important;padding:3px 7px!important;border-radius:3px;font:600 clamp(9px,1.2vh,11px) var(--gt)!important;letter-spacing:.12em!important;opacity:1!important;color:#a9b7c8!important;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
html body.x3 #pxBar .pxsc{position:relative;padding:0 1.6vw!important;font:italic 800 clamp(22px,3.8vh,34px)/1 var(--cd)!important;letter-spacing:.02em!important;text-transform:uppercase!important;background:var(--xChrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent!important;filter:drop-shadow(0 2px 0 rgba(0,0,0,.7))}
html body.x3 #pxBar .pxcl{gap:0!important;align-items:center!important}
html body.x3 #pxBar .pxcl>div{margin-left:0!important;padding:0 0 0 1.6vw!important;margin-right:1.6vw!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important}
html body.x3 #pxBar .pxcl>div:last-child{margin-right:0!important}
html body.x3 #pxBar .pxcl small{font:600 clamp(8px,1.15vh,10px) var(--gt)!important;letter-spacing:.24em!important;color:#8d9bad!important;opacity:1!important;margin-bottom:3px!important}
html body.x3 #pxBar .pxcl b,html body.x3 #pxBar .pxcl span{font:italic 800 clamp(17px,2.8vh,25px)/1 var(--cd)!important;letter-spacing:.03em!important;color:#fff!important;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #000}
html body.x3 #pxBar .pxcl>div:first-child b{color:var(--xGold)!important;text-shadow:0 2px 0 #000,0 0 14px rgba(244,200,106,.35)}

/* ---------- help bar (button prompts), PS3 style: round glossy face buttons ---------- */
.x3help{position:absolute;left:0;right:0;bottom:0;height:5.4vh;min-height:36px;display:flex;align-items:center;justify-content:flex-end;gap:2.2vw;padding:0 3vw;box-sizing:border-box;z-index:8;
 background:linear-gradient(180deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,0) 50%),linear-gradient(180deg,rgba(10,14,20,.78),rgba(4,6,10,.92));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 -8px 24px rgba(0,0,0,.35);
 font:600 clamp(11px,1.6vh,14px) var(--gt);letter-spacing:.08em;color:#d6dee8;text-transform:uppercase}
.x3help span{display:flex;align-items:center;gap:.6em;white-space:nowrap}
.x3help small{font:500 .82em var(--gt);letter-spacing:.06em;color:#7e8da0;text-transform:none}
.x3b{display:inline-grid;place-items:center;width:clamp(20px,2.9vh,26px);height:clamp(20px,2.9vh,26px);border-radius:50%;flex:none;font:700 clamp(10px,1.5vh,13px)/1 var(--gt);color:#fff;
 background:radial-gradient(circle at 50% 30%,#59606c 0%,#272c34 60%,#14171c 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -2px 3px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.7),0 2px 4px rgba(0,0,0,.5)}
.x3b svg{width:56%;height:56%}
.x3b.k{width:auto;padding:0 .55em;border-radius:5px;font:700 clamp(9px,1.3vh,11px)/1 var(--gt);letter-spacing:.06em}

/* ---------- glass "blade" button used by every list (main menu, pause, career) ---------- */
.x3bl{position:relative;display:flex;align-items:center;gap:1vw;height:clamp(38px,5.8vh,54px);padding:0 1.3vw 0 1.1vw;border-radius:var(--xR);cursor:pointer;overflow:hidden;
 background:var(--xGlassL);box-shadow:var(--xEdge),0 4px 12px rgba(0,0,0,.35);color:#e9eef4;font:italic 700 clamp(17px,2.8vh,25px)/1 var(--cd);letter-spacing:.04em;text-transform:uppercase;text-shadow:0 2px 0 rgba(0,0,0,.65);
 transition:transform .18s cubic-bezier(.2,.8,.2,1),background .15s,color .15s,box-shadow .2s;animation:x3in .38s cubic-bezier(.2,.8,.2,1) both}
.x3bl i.ar{margin-left:auto;width:0;height:0;border-style:solid;border-width:.32em 0 .32em .5em;border-color:transparent transparent transparent currentColor;opacity:.4}
.x3bl em{margin-left:auto;font:italic 700 .62em var(--cd);letter-spacing:.16em;color:#8d9bad}
.x3bl .dot{width:.42em;height:.42em;border-radius:50%;flex:none;background:radial-gradient(circle at 40% 35%,#fff,#7b8796 70%);box-shadow:0 0 0 1px rgba(0,0,0,.5);opacity:.55}
.x3bl:hover{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 50%,rgba(255,255,255,.02) 51%),linear-gradient(180deg,rgba(40,52,72,.85),rgba(14,19,28,.9))}
.x3bl.on{transform:translateX(.9vw);background:var(--xFocus);color:#07101c;text-shadow:0 1px 0 rgba(255,255,255,.8);animation:x3in .38s cubic-bezier(.2,.8,.2,1) both,x3pulse 2.2s ease-in-out .4s infinite;box-shadow:var(--xFocusS)}
.x3bl.on .dot{opacity:1;background:radial-gradient(circle at 40% 35%,#d9f0ff,#2f8ee8 70%);box-shadow:0 0 10px #5fb6ff,0 0 0 1px rgba(0,40,90,.6)}
.x3bl.on i.ar{opacity:.85}.x3bl.on em{color:#2d4664}
.x3bl.lock{opacity:.5}
.x3bl::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0));transform:translateX(-130%) skewX(-20deg);pointer-events:none}
.x3bl.on::after{animation:x3sweep 3s ease-in-out .3s infinite}

/* =================== MAIN MENU =================== */
/* Dec 20 (Hakan: no floating car, no floating pieces): the whole screen is a trailer reel of the game's own race shots, full bleed and sharp,
   each one with its own camera move and cut; the menu is one rail docked to the right edge, header to footer, with the current car at its foot */
body.x3.ps3m #menu #px{display:none!important}
html body.x3.ps3m #menu #gxBg{opacity:0!important}
#x3m{position:absolute;inset:0;z-index:4;color:#fff;font-family:var(--gt);-webkit-font-smoothing:antialiased;user-select:none;overflow:hidden;--rw:clamp(380px,31vw,560px)}
#x3m .reel{position:absolute;inset:0;overflow:hidden;background:#000}
#x3m .reel .sh{position:absolute;inset:0;overflow:hidden}
#x3m .reel canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(1.07) contrast(.94) saturate(.86) sepia(.14);transform-origin:var(--ox,50%) var(--oy,50%);animation:var(--mv) 5.4s linear both;will-change:transform}
@keyframes x3push{from{transform:scale(1.04)}to{transform:scale(1.16)}}
@keyframes x3pull{from{transform:scale(1.2)}to{transform:scale(1.05)}}
@keyframes x3panR{from{transform:scale(1.14) translateX(-3.2%)}to{transform:scale(1.14) translateX(3.2%)}}
@keyframes x3panL{from{transform:scale(1.14) translateX(3.2%)}to{transform:scale(1.14) translateX(-3.2%)}}
@keyframes x3rise{from{transform:scale(1.16) translateY(2.6%)}to{transform:scale(1.1) translateY(-2%)}}
#x3m .reel canvas.bl{mix-blend-mode:screen;opacity:.3;filter:blur(26px) sepia(.55) saturate(1.8) hue-rotate(-12deg);animation:var(--mv) 5.4s linear both,x3bloom 2.6s ease-in-out infinite alternate}
@keyframes x3bloom{from{opacity:.2}to{opacity:.42}}
#x3m .reel .sh.cut{animation:x3cut .5s ease-out both}
@keyframes x3cut{0%{filter:brightness(2.6)}100%{filter:none}}
#x3m .reel .sh.whip{animation:x3whip .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes x3whip{0%{transform:translateX(26%);filter:blur(14px) brightness(1.3);opacity:.2}100%{transform:none;filter:none;opacity:1}}
#x3m .reel .sh.punch{animation:x3punch .45s cubic-bezier(.15,.8,.2,1) both}
@keyframes x3punch{0%{transform:scale(1.35);filter:blur(8px);opacity:0}100%{transform:none;filter:none;opacity:1}}
#x3m .reel::before{content:"";position:absolute;inset:0;z-index:2;box-shadow:inset 0 0 0 100vmax rgba(255,232,205,.07);pointer-events:none;mix-blend-mode:soft-light;background:linear-gradient(120deg,rgba(255,150,70,.55),rgba(255,120,60,0) 40%,rgba(40,120,200,0) 60%,rgba(40,130,220,.55))}
#x3m .reel::after{content:"";position:absolute;top:-10%;bottom:-10%;width:30%;left:0;z-index:3;pointer-events:none;mix-blend-mode:screen;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,226,180,.35) 50%,rgba(255,255,255,0));filter:blur(14px);animation:x3leak 7s ease-in-out infinite;opacity:0}
@keyframes x3leak{0%{transform:translateX(-60%) skewX(-18deg);opacity:0}20%{opacity:1}55%{opacity:.8}100%{transform:translateX(330%) skewX(-18deg);opacity:0}}
#x3m .lbx{position:absolute;left:0;right:var(--rw);height:0;background:#000;z-index:5;pointer-events:none;animation:x3lb 1s .2s cubic-bezier(.2,.8,.2,1) both}
#x3m .lbx.t{top:calc(var(--hb,62px) + 1px)}#x3m .lbx.b{bottom:5.4vh}
@keyframes x3lb{to{height:3.4vh}}
#x3m .grain{position:absolute;inset:-10%;z-index:4;pointer-events:none;opacity:.24;mix-blend-mode:overlay;animation:x3grain .5s steps(4) infinite;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.4 -.2'/></filter><rect width='180' height='180' filter='url(%23n)'/></svg>")}
@keyframes x3grain{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(3%,3%)}100%{transform:translate(0,0)}}
#x3m .grade{position:absolute;inset:0;pointer-events:none;z-index:6;background:
 radial-gradient(120% 90% at 35% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%),
 linear-gradient(0deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 20%),linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 16%)}
#x3m .cap{position:absolute;left:0;bottom:calc(5.4vh + 3vh);padding:1.2vh 3vw 1.2vh 3vw;display:flex;align-items:center;gap:1.1vw;background:linear-gradient(90deg,rgba(0,0,0,.7),rgba(0,0,0,.45) 70%,rgba(0,0,0,0));border-left:4px solid var(--xRed)}
#x3m .cap.go{animation:x3cap .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes x3cap{from{transform:translateX(-30px);opacity:0}to{transform:none;opacity:1}}
#x3m .cap .mklogo{height:clamp(22px,3.4vh,32px)!important;width:auto!important;max-width:90px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.8))}
#x3m .cap .mklogo img{height:100%;width:auto;object-fit:contain}
#x3m .cap b{font:italic 900 clamp(22px,4vh,38px)/1 var(--cd);text-transform:uppercase;letter-spacing:.01em;text-shadow:0 2px 8px rgba(0,0,0,.6)}
#x3m .cap small{display:block;font:600 clamp(8px,1.15vh,10px) var(--gt);letter-spacing:.3em;color:#aebdd0;text-transform:uppercase;margin-bottom:.4vh}
#x3m .rail{position:absolute;top:0;right:0;bottom:0;width:var(--rw);box-sizing:border-box;padding:calc(var(--hb,62px) + 2.6vh) 2vw calc(5.4vh + 2.2vh);display:flex;flex-direction:column;
 background:linear-gradient(90deg,rgba(7,10,16,.78),rgba(7,10,16,.9) 22%,rgba(7,10,16,.94));backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2);
 box-shadow:-40px 0 80px rgba(0,0,0,.45);animation:x3rail .5s cubic-bezier(.2,.8,.2,1) both}
#x3m .rail::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(220,235,255,.75) 30%,rgba(140,190,255,.55) 70%,rgba(255,255,255,0))}
@keyframes x3rail{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}
#x3m .tabs{display:grid;grid-template-columns:repeat(var(--n,7),1fr);border-radius:6px;overflow:hidden;background:rgba(0,0,0,.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.06)}
#x3m .tab{position:relative;height:clamp(38px,5.6vh,52px);display:flex;align-items:center;justify-content:center;cursor:pointer;color:#8da0b5;transition:color .15s,background .15s;
 background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0) 50%)}
#x3m .tab+.tab{box-shadow:inset 1px 0 0 rgba(255,255,255,.08)}
#x3m .tab svg{width:clamp(18px,2.7vh,24px);height:clamp(18px,2.7vh,24px)}
#x3m .tab:hover{color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 50%)}
#x3m .tab.on{color:#07101c;background:var(--xFocus);box-shadow:var(--xFocusS)}
#x3m .kick{display:flex;align-items:center;gap:12px;margin-top:3.2vh;font:italic 700 clamp(11px,1.7vh,15px) var(--cd);letter-spacing:.3em;color:#9fb4cc;text-transform:uppercase}
#x3m .kick u{text-decoration:none;color:#fff}
#x3m .kick::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.3),rgba(255,255,255,0))}
#x3m h1{margin:.5vh 0 0;font:italic 900 clamp(40px,7.6vh,74px)/.95 var(--cd);letter-spacing:-.005em;text-transform:uppercase;white-space:nowrap}
#x3m h1.go{animation:x3in .4s cubic-bezier(.2,.8,.2,1) both}
#x3m .desc{margin:1.2vh 0 2.4vh;font:400 clamp(12px,1.75vh,15px)/1.5 var(--gt);color:#b9c5d2}
#x3m .list{display:flex;flex-direction:column;gap:.7vh}
#x3m .list .x3bl:nth-child(2){animation-delay:.04s}#x3m .list .x3bl:nth-child(3){animation-delay:.08s}#x3m .list .x3bl:nth-child(4){animation-delay:.12s}#x3m .list .x3bl:nth-child(5){animation-delay:.16s}
#x3m .info{display:grid;grid-template-columns:repeat(3,1fr);margin-top:2.4vh;border-top:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1)}
#x3m .info div{padding:1.3vh 0 1.3vh .9vw}
#x3m .info div+div{border-left:1px solid rgba(255,255,255,.08)}
#x3m .info div:first-child{padding-left:0}
#x3m .info small{display:block;font:600 clamp(8px,1.15vh,10px) var(--gt);letter-spacing:.22em;color:#8193a8;text-transform:uppercase}
#x3m .info b{display:block;margin-top:.5vh;font:italic 800 clamp(18px,3vh,26px)/1 var(--cd);color:#fff;font-variant-numeric:tabular-nums}
#x3m .car{margin-top:auto;padding-top:2vh;border-top:1px solid rgba(255,255,255,.1)}
#x3m .car small{display:block;font:600 clamp(8px,1.15vh,10px) var(--gt);letter-spacing:.3em;color:#8193a8;text-transform:uppercase}
#x3m .car .row{display:flex;align-items:center;gap:.9vw;margin-top:1vh}
#x3m .car .mklogo{height:clamp(24px,3.6vh,34px)!important;width:auto!important;max-width:80px;flex:none}
#x3m .car .mklogo img{height:100%;width:auto;object-fit:contain}
#x3m .car b{font:italic 900 clamp(15px,2.5vh,24px)/1 var(--cd);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#x3m .car .chips{display:flex;gap:6px;margin-top:1.2vh;flex-wrap:wrap}
.x3chip{display:inline-flex;align-items:center;gap:6px;height:clamp(20px,2.8vh,26px);padding:0 10px;border-radius:4px;font:700 clamp(9px,1.3vh,11px)/1 var(--gt);letter-spacing:.14em;text-transform:uppercase;color:#dfe8f2;
 background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04) 50%,rgba(255,255,255,0) 51%),rgba(10,14,22,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.08)}
.x3chip.cls{color:#0b0f15;font-weight:900;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.1) 50%,rgba(0,0,0,0) 51%),var(--c,#c9d1da)}
#x3m .x3help{justify-content:space-between}
#x3m .x3help .l{display:flex;gap:1.6vw;align-items:center;color:#8ea0b5}
#x3m .x3help .r{display:flex;gap:2.2vw}
`+`
/* =================== EVERY OTHER SCREEN =================== */
/* fix: chrome lettering needs its own background to survive the older "background:none" rules */
html body.x3 .x3chrome,html body.x3 #pxBar .pxsc{background:var(--xChrome)!important;-webkit-background-clip:text!important;background-clip:text!important}
html body.x3 #pxBar .pxdv::before{display:none}

/* buttons on the menu screens: glass, the main action polished silver */
html body.x3 #s8show .btn,html body.x3 #s8career .btn,html body.x3 #s8res .btn,html body.x3 #s8setup .btn,html body.x3 #s8pick .btn,html body.x3 #s8cards .btn,html body.x3 #s8quick .btn,html body.x3 #s8rally .btn,html body.x3 #ptOptions button{
 border:0!important;border-radius:6px!important;clip-path:none!important;background:var(--xGlassL)!important;box-shadow:var(--xEdge),0 3px 10px rgba(0,0,0,.45)!important;color:#e6edf5!important;
 font:italic 700 clamp(13px,2vh,17px)/1 var(--cd)!important;letter-spacing:.08em!important;text-transform:uppercase!important;text-shadow:0 1px 0 rgba(0,0,0,.7)!important;transition:background .15s,box-shadow .2s,color .15s,transform .15s!important}
html body.x3 #s8show .btn:hover,html body.x3 #s8career .btn:hover,html body.x3 #s8res .btn:hover,html body.x3 #s8setup .btn:hover,html body.x3 #s8pick .btn:hover,html body.x3 #s8cards .btn:hover,html body.x3 #s8quick .btn:hover,html body.x3 #s8rally .btn:hover,html body.x3 #ptOptions button:hover{
 background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06) 50%,rgba(255,255,255,.02) 51%),linear-gradient(180deg,rgba(44,58,80,.9),rgba(14,19,28,.92))!important;color:#fff!important}
html body.x3 #s8show .btn.go,html body.x3 #s8res .btn.go,html body.x3 #s8setup .btn.go,html body.x3 #s8pick .btn.go,html body.x3 #s8cards .btn.go,html body.x3 #s8quick .btn.go,html body.x3 #s8rally .btn.go,html body.x3 #s8career .btn.go,html body.x3 #ptOptions button.on,html body.x3 #ptOptions button.sel{
 background:var(--xFocus)!important;color:#07101c!important;text-shadow:0 1px 0 rgba(255,255,255,.8)!important;box-shadow:var(--xFocusS)!important;animation:x3pulse 2.2s ease-in-out infinite}
/* the bottom bars of the menu screens become the brushed help bar */
html body.x3 #s8show .bot,html body.x3 .v8s>.bot,html body.x3 .v8s .ft8,html body.x3 #s8career .gcFoot{background:linear-gradient(180deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,0) 50%),linear-gradient(180deg,rgba(10,14,20,.82),rgba(4,6,10,.94))!important;
 box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 -10px 26px rgba(0,0,0,.4)!important;border:0!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}

/* ---------- garage and Brand Central: the grid ---------- */
html body.x3 #s8show.gv-grid{background:radial-gradient(90% 70% at 50% 0%,rgba(70,100,150,.22),rgba(0,0,0,0) 60%),linear-gradient(180deg,#0b1018 0%,#05070b 100%)!important}
html body.x3 #s8show .lst .cats{gap:0!important;border-radius:7px;overflow:hidden;box-shadow:var(--xEdge),0 6px 16px rgba(0,0,0,.45);display:inline-flex!important;width:auto!important}
html body.x3 #s8show .lst .cats button{border:0!important;border-right:1px solid rgba(0,0,0,.55)!important;box-shadow:inset -1px 0 0 rgba(255,255,255,.08)!important;border-radius:0!important;padding:9px 14px!important;
 background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.035) 50%,rgba(255,255,255,0) 51%),linear-gradient(180deg,#1b2433,#0b1019)!important;font:italic 700 clamp(11px,1.65vh,14px)/1 var(--cd)!important;letter-spacing:.1em!important;color:#b9c6d6!important}
html body.x3 #s8show .lst .cats button i{color:#6f8299!important;font:600 .8em var(--gt)!important;margin-left:4px}
html body.x3 #s8show .lst .cats button.sel{background:var(--xFocus)!important;color:#07101c!important}
html body.x3 #s8show .lst .cats button.sel i{color:#38506e!important}
html body.x3 #s8show .lst.cards .gh{font:italic 800 clamp(20px,3.4vh,30px)/1 var(--cd)!important;letter-spacing:.03em!important;color:#fff!important;border-bottom:0!important;padding:26px 2px 12px!important;position:relative;text-shadow:0 2px 0 #000}
html body.x3 #s8show .lst.cards .gh::after{content:"";position:absolute;left:0;right:0;bottom:4px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.4),rgba(255,255,255,.05) 60%,rgba(255,255,255,0))}
html body.x3 #s8show .lst.cards .gh small,html body.x3 #s8show .lst.cards .gh i{font:600 12px var(--gt)!important;letter-spacing:.14em!important;color:#7f93ab!important}
html body.x3 .gc{border:0!important;border-radius:9px!important;overflow:hidden!important;padding:7px 7px 10px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 8px 22px rgba(0,0,0,.55)!important;transform:none;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s!important}
html body.x3 .gc .th{border-radius:6px!important;overflow:hidden;position:relative;
 background:radial-gradient(60% 45% at 50% 78%,rgba(160,200,255,.32),rgba(0,0,0,0) 70%),linear-gradient(180deg,#2b3547 0%,#141b27 58%,#0c1018 59%,#1a2230 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 0 0 1px rgba(255,255,255,.05)}
html body.x3 .gc .th::after{content:"";position:absolute;left:0;right:0;top:0;height:50%;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.02));pointer-events:none}
html body.x3 .gc b,html body.x3 .gc .nm{display:block;margin-top:7px!important;font:italic 700 clamp(13px,1.9vh,16px)/1.15 var(--cd)!important;letter-spacing:.03em!important;color:#f1f5fa!important;text-transform:uppercase!important;text-shadow:0 1px 0 #000}
html body.x3 .gc small{color:#8ea0b6!important;font:600 10px var(--gt)!important;letter-spacing:.12em!important;text-transform:uppercase}
html body.x3 .gc span.cls,html body.x3 #s8res i.cls,html body.x3 .gcCarI span.cls{border-radius:3px!important;font:italic 900 11px/1 var(--cd)!important;padding:3px 6px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 1px rgba(0,0,0,.5)!important;background-image:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,.05) 50%,rgba(0,0,0,0) 51%)!important}
html body.x3 .gc:hover{transform:translateY(-3px)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.14),0 0 18px rgba(95,182,255,.35),0 12px 26px rgba(0,0,0,.6)!important}
html body.x3 .gc.sel{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.06) 48%,rgba(255,255,255,0) 50.5%),linear-gradient(180deg,rgba(46,64,92,.95),rgba(14,20,31,.96))!important;box-shadow:inset 0 1px 0 #fff,0 0 0 2px rgba(255,255,255,.9),0 0 26px rgba(95,182,255,.7),0 12px 26px rgba(0,0,0,.6)!important}
html body.x3 .gc.lock .th canvas{filter:brightness(0) invert(.17) drop-shadow(0 0 1px rgba(170,210,255,.85)) drop-shadow(0 0 7px rgba(95,182,255,.3))}
html body.x3 .gc.lock b{color:#9aaabd!important}
html body.x3 .gtstrip .gc.sel{transform:translateY(-10px)!important}
/* Brand Central makers: logos on polished silver plates, as in a GT dealership */
html body.x3 .mk{border:0!important;border-radius:9px!important;position:relative;overflow:hidden;align-items:flex-start;
 background:linear-gradient(180deg,#f3f6f9 0%,#dde3ea 46%,#bcc6d1 50.5%,#ccd5de 100%)!important;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.12),0 0 0 1px rgba(0,0,0,.6),0 10px 24px rgba(0,0,0,.55)!important;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s!important}
html body.x3 .mk b{color:#0d1520!important;font:italic 800 clamp(16px,2.4vh,21px)/1 var(--cd)!important;letter-spacing:.03em!important;text-shadow:0 1px 0 #fff}
html body.x3 .mk span,html body.x3 .mk small{color:#4d5d70!important;font-weight:600!important}
html body.x3 .mk .mklogo{color:#1b2430!important;opacity:1!important;filter:drop-shadow(0 1px 0 #fff)}
html body.x3 .mk::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,0) 35%,rgba(255,255,255,.85) 48%,rgba(255,255,255,0) 60%);background-size:300% 100%;background-position:130% 0;pointer-events:none;transition:background-position .7s ease}
html body.x3 .mk:hover{transform:translateY(-4px) scale(1.02)!important;box-shadow:inset 0 1px 0 #fff,0 0 0 2px #fff,0 0 28px rgba(95,182,255,.75),0 14px 28px rgba(0,0,0,.6)!important}
html body.x3 .mk:hover::after{background-position:-60% 0}
html body.x3 #shMk b,html body.x3 #shMk .mkn,html body.x3 #shMk>div:not(.mklogo){font-family:var(--cd)!important;font-style:italic!important;font-weight:900!important;text-transform:uppercase}
html body.x3 #shMk .cl>*{border:0!important;border-radius:4px!important;color:#dfe8f2!important;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04) 50%,rgba(255,255,255,0) 51%),rgba(10,14,22,.75)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.08),0 2px 6px rgba(0,0,0,.5)!important}
/* the spec panel beside the car */
html body.x3 #shStat{border:0!important;border-radius:10px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 20px 50px rgba(0,0,0,.6)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
html body.x3 #shStat .nm{font:italic 800 clamp(22px,3.5vh,32px)/1 var(--cd)!important;letter-spacing:.01em!important;text-transform:uppercase;background:var(--xChrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 0 rgba(0,0,0,.7))}
html body.x3 #shStat .pp{font-family:var(--cd)!important;font-style:italic}
html body.x3 #shStat .bar u{border-radius:3px;overflow:hidden;background:rgba(255,255,255,.08)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
html body.x3 #shStat .bar u i,html body.x3 #shStat .bar u b,html body.x3 #shStat .bar i{background:linear-gradient(180deg,#d8eeff 0%,#7cc0ff 45%,#2f86da 55%,#5aa8f0 100%)!important;box-shadow:0 0 8px rgba(95,182,255,.6)}
html body.x3 #shStat .gears9>div,html body.x3 #shStat .fx{border-radius:5px!important;border:0!important;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.02) 50%,rgba(0,0,0,0) 51%),rgba(6,9,14,.6)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 0 0 1px rgba(255,255,255,.06)!important}
html body.x3 #shStat .btn.sm{padding:4px 8px!important;font-size:12px!important}

/* ---------- career hub ---------- */
html body.x3 #s8career.gcOn .gcDlg{border:0!important;border-radius:10px!important;padding:1.6vh 1vw!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 24px 60px rgba(0,0,0,.6)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
html body.x3 #s8career.gcOn .gcDlg h6{font:italic 700 clamp(12px,1.8vh,15px)/1 var(--cd)!important;letter-spacing:.26em!important;color:#9fb4cc!important}
html body.x3 #s8career.gcOn .gcRow{border-radius:7px!important;background:var(--xGlassL)!important;box-shadow:var(--xEdge),0 3px 10px rgba(0,0,0,.35)!important;color:#e9eef4!important;text-shadow:0 2px 0 rgba(0,0,0,.6)!important;position:relative;overflow:hidden}
html body.x3 #s8career.gcOn .gcRow:hover{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 50%,rgba(255,255,255,.02) 51%),linear-gradient(180deg,rgba(40,52,72,.85),rgba(14,19,28,.9))!important}
html body.x3 #s8career.gcOn .gcRow.on{background:var(--xFocus)!important;color:#07101c!important;text-shadow:0 1px 0 rgba(255,255,255,.8)!important;box-shadow:var(--xFocusS)!important;padding-left:24px!important;animation:x3pulse 2.2s ease-in-out infinite}
html body.x3 #s8career.gcOn .gcRow.on::before{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0));animation:x3sweep 3s ease-in-out infinite;pointer-events:none}
html body.x3 #s8career.gcOn .gcRow.on .mi,html body.x3 #s8career.gcOn .gcRow.on em{color:#24405f!important}
html body.x3 #s8career.gcOn .gcO{border-radius:7px!important;background:var(--xGlassL)!important;box-shadow:var(--xEdge)!important}
html body.x3 #s8career.gcOn .gcO.on{background:var(--xFocus)!important;box-shadow:var(--xFocusS)!important}
html body.x3 #s8career.gcOn .gcO.on b,html body.x3 #s8career.gcOn .gcO.on em,html body.x3 #s8career.gcOn .gcO.on small,html body.x3 #s8career.gcOn .gcO.on .pz u{color:#07101c!important}
html body.x3 #s8career.gcOn .gcBox,html body.x3 #s8career.gcOn .gcTier,html body.x3 #s8career.gcOn .gcCarI,html body.x3 #s8career.gcOn .gcBub{border:0!important;border-radius:10px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 18px 44px rgba(0,0,0,.55)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
html body.x3 #s8career.gcOn .gcBox{border-top:0!important}
html body.x3 #s8career.gcOn .gcBox .pic{border-radius:50%!important;border:0!important;background:radial-gradient(circle at 50% 30%,#64728a,#1b2230 70%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 0 0 2px rgba(255,255,255,.35),0 0 0 4px rgba(0,0,0,.5),0 0 18px rgba(95,182,255,.4)!important;color:#fff!important;font:italic 900 26px var(--cd)!important}
html body.x3 #s8career.gcOn .gcBox b,html body.x3 #s8career.gcOn .gcBub b{color:#fff!important;font:italic 800 clamp(17px,2.7vh,23px)/1 var(--cd)!important;letter-spacing:.04em!important}
html body.x3 #s8career.gcOn .gcBox .nm small,html body.x3 #s8career.gcOn .gcBox .nm span{color:#8ea3bb!important}
html body.x3 #s8career.gcOn .gcBub::after{background:rgba(10,14,22,.9)!important}
html body.x3 #s8career.gcOn .gcTier .bar{border-radius:3px;overflow:hidden;background:rgba(255,255,255,.08)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
html body.x3 #s8career.gcOn .gcTier .bar i{background:linear-gradient(180deg,#d8eeff 0%,#7cc0ff 45%,#2f86da 55%,#5aa8f0 100%)!important;box-shadow:0 0 8px rgba(95,182,255,.6)!important}
html body.x3 #s8career.gcOn .gcVig{background:radial-gradient(120% 90% at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.65) 100%)!important}
/* lite builds have no garage model: the hub sits on the same out-of-focus race scenes as the main menu */
html body.x3.x3cbg #v8Bg.on canvas{filter:blur(5px) saturate(1.1) brightness(.6) contrast(1.05)!important;transform:scale(1.06)}
html body.x3.x3cbg #s8career{background:radial-gradient(80% 70% at 70% 40%,rgba(100,150,220,.12),rgba(0,0,0,0) 70%),linear-gradient(90deg,rgba(2,4,8,.25),rgba(2,4,8,.6))!important}

/* ---------- results ---------- */
html body.x3 #s8res{background:radial-gradient(80% 70% at 70% 40%,rgba(90,140,210,.14),rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(3,6,11,.55),rgba(3,6,11,.85))!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
html body.x3 #resBox{border:0!important;border-radius:12px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 30px 80px rgba(0,0,0,.7)!important;animation:x3fade .5s ease both}
html body.x3 #resBox h1{font:italic 900 clamp(38px,7.4vh,68px)/1 var(--cd)!important;letter-spacing:0!important;text-transform:uppercase;background:var(--xChrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 rgba(0,0,0,.6)) drop-shadow(0 8px 18px rgba(0,0,0,.5))}
html body.x3 #resBox .sub{color:#9fb4cc!important;letter-spacing:.2em!important}
html body.x3 #resBox .lbmh span{color:#7d90a6!important;font:600 10px var(--gt)!important;letter-spacing:.24em!important}
html body.x3 #resBox .lbmr{border:0!important;border-radius:7px!important;background:var(--xGlassL)!important;box-shadow:var(--xEdge),0 4px 12px rgba(0,0,0,.4)!important;animation:x3in .4s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*.06s)}
html body.x3 #resBox .lbmr b{font:italic 900 clamp(22px,3.6vh,32px)/1 var(--cd)!important;background:var(--xChrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
html body.x3 #resBox .lbmr .n i{font:italic 800 clamp(16px,2.5vh,22px)/1 var(--cd)!important;letter-spacing:.04em!important;color:#fff!important;text-transform:uppercase}
html body.x3 #resBox .lbmr strong{font:italic 800 clamp(17px,2.6vh,23px)/1 var(--cd)!important;color:#fff!important;font-variant-numeric:tabular-nums}
html body.x3 #resBox .lbmr.me{background:var(--xFocus)!important;box-shadow:var(--xFocusS)!important}
html body.x3 #resBox .lbmr.me b{background:linear-gradient(180deg,#1a3c66,#0a1a30);-webkit-background-clip:text;background-clip:text}
html body.x3 #resBox .lbmr.me .n i,html body.x3 #resBox .lbmr.me strong,html body.x3 #resBox .lbmr.me span{color:#07101c!important;text-shadow:0 1px 0 rgba(255,255,255,.7)}
html body.x3 #resBox .lbmr.me small{color:#3a5574!important}
html body.x3 #resBox .rscar{border:0!important;border-radius:9px!important;overflow:hidden;background:radial-gradient(60% 40% at 50% 72%,rgba(160,200,255,.35),rgba(0,0,0,0) 70%),linear-gradient(180deg,#2b3547 0%,#121925 62%,#0a0e15 63%,#161d29 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 10px 26px rgba(0,0,0,.5)!important}
html body.x3 #resBox .rscar canvas{-webkit-box-reflect:below -14% linear-gradient(transparent 62%,rgba(255,255,255,.22))}
html body.x3 #resBox .rsn{background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0) 50%),rgba(6,9,14,.8)!important;border:0!important}
html body.x3 #resBox .rsn b{font:italic 800 clamp(18px,3vh,26px)/1 var(--cd)!important;letter-spacing:.02em!important;text-transform:uppercase}
html body.x3 #resBox .rsn .rsw{color:var(--xGold)!important}
html body.x3 #resBox .pay{border:0!important;border-bottom:1px solid rgba(255,255,255,.08)!important}
html body.x3 #resBox .pay.tot{border-radius:7px;padding-left:12px!important;padding-right:12px!important;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.02) 50%,rgba(0,0,0,0) 51%),rgba(6,9,14,.6)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)!important;font:italic 800 clamp(16px,2.6vh,22px) var(--cd)!important}
html body.x3 #resBox .pay.tot span:last-child{color:var(--xGold)!important}
html body.x3 #resBox .rsbtn{border-top:1px solid rgba(255,255,255,.08)!important}
html body.x3 #resBox .rsbtn .btn{border-radius:6px!important;height:clamp(36px,5.4vh,48px)!important;min-width:150px}

/* ---------- pause ---------- */
html body.x3 #pause{background:radial-gradient(70% 90% at 22% 50%,rgba(6,10,18,.92),rgba(6,10,18,.55) 55%,rgba(6,10,18,.25))!important;backdrop-filter:blur(5px) saturate(.9)!important;-webkit-backdrop-filter:blur(5px) saturate(.9)!important}
html body.x3 #pause .w{left:5vw!important;width:min(30vw,440px)!important;padding:2.4vh 1.6vw 2.2vh!important;border-radius:12px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 30px 80px rgba(0,0,0,.7)!important;animation:x3in .35s cubic-bezier(.2,.8,.2,1) both}
html body.x3 #pause .w .tb{border:0!important;margin:0 0 2vh!important;padding:0 0 1.4vh!important;font:italic 900 clamp(44px,9vh,84px)/1 var(--cd)!important;background:var(--xChrome)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;color:transparent!important;filter:drop-shadow(0 3px 0 rgba(0,0,0,.65)) drop-shadow(0 10px 20px rgba(0,0,0,.5));text-shadow:none!important}
html body.x3 #pause .w .tb::after{left:0!important;right:0!important;bottom:0!important;width:auto!important;height:1px!important;background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,0))!important}
html body.x3 #pause .w .b{gap:.8vh!important}
html body.x3 #pause .w .b button{border-radius:7px!important;height:clamp(40px,6vh,56px)!important;padding:0 1.2vw!important;background:var(--xGlassL)!important;box-shadow:var(--xEdge),0 4px 12px rgba(0,0,0,.4)!important;color:#e9eef4!important;font:italic 700 clamp(18px,3vh,27px)/1 var(--cd)!important;letter-spacing:.04em!important;text-shadow:0 2px 0 rgba(0,0,0,.6)!important;position:relative;overflow:hidden;transition:transform .18s cubic-bezier(.2,.8,.2,1),background .15s!important}
html body.x3 #pause .w .b button:hover,html body.x3 #pause .w .b button:focus{transform:translateX(.8vw)!important;padding-left:1.2vw!important;background:var(--xFocus)!important;color:#07101c!important;text-shadow:0 1px 0 rgba(255,255,255,.8)!important;box-shadow:var(--xFocusS)!important;outline:none}
html body.x3 #pause .w .b button:hover::after,html body.x3 #pause .w .b button:focus::after{display:block!important;content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0));animation:x3sweep 3s ease-in-out infinite}
#x3pi{position:absolute;right:5vw;bottom:9vh;text-align:right;color:#fff;font-family:var(--gt);pointer-events:none;animation:x3up .45s .1s both}
#x3pi small{display:block;font:600 clamp(9px,1.3vh,11px) var(--gt);letter-spacing:.3em;color:#9fb4cc;text-transform:uppercase}
#x3pi b{display:block;margin:.5vh 0 1.4vh;font:italic 900 clamp(26px,5vh,48px)/1 var(--cd);text-transform:uppercase}
#x3pi .row{display:flex;justify-content:flex-end;gap:1px;border-radius:8px;overflow:hidden;box-shadow:var(--xEdge),0 10px 26px rgba(0,0,0,.5)}
#x3pi .row div{min-width:7vw;padding:1.1vh 1vw;text-align:left;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,0) 50%),rgba(8,12,19,.86)}
#x3pi .row div small{font-size:9px;letter-spacing:.22em}
#x3pi .row div b{margin:.4vh 0 0;font-size:clamp(20px,3.4vh,30px);color:#fff;-webkit-text-fill-color:#fff;background:none}
#x3pi .row div small{color:#8ea3bb}
#pause .x3help{position:fixed}

/* ---------- settings ---------- */
html body.x3 #ptOptions{background:radial-gradient(90% 70% at 50% 0%,rgba(70,100,150,.22),rgba(0,0,0,0) 60%),linear-gradient(180deg,#0b1018 0%,#05070b 100%)!important}
html body.x3 #ptOptions>div,html body.x3 #ptOptions .w,html body.x3 #ptOptions section{border-radius:12px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 30px 70px rgba(0,0,0,.6)!important}

/* ---------- race HUD: smoked glass plates, chrome numerals ---------- */
html body.x3 .gtP .pb{clip-path:none!important;border-radius:8px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 4px 12px rgba(0,0,0,.45)!important;min-width:48px!important;height:48px!important}
html body.x3 .gtP .pb .gd{font-family:var(--cd)!important;font-style:italic;font-weight:900;background:linear-gradient(180deg,#fff 0%,#fff 50%,#c9d6e4 52%,#fff 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-size:36px!important;filter:drop-shadow(0 2px 0 rgba(0,0,0,.8))}
html body.x3 .gtP .pc small{font:700 9.5px/12px var(--gt)!important;letter-spacing:.22em!important;color:#a9bdd3!important;text-shadow:0 1px 2px #000}
html body.x3 .gtP .pc .gd{font-family:var(--cd)!important;font-style:italic;font-weight:800;font-size:24px!important;color:#fff;text-shadow:0 2px 0 #000,0 0 10px rgba(0,0,0,.6)}
html body.x3 .gtTw .r{margin-bottom:2px!important}
html body.x3 .gtTw .r b,html body.x3 .gtTw .r span{clip-path:none!important;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 50%,rgba(255,255,255,0) 51%),rgba(10,14,22,.80)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.22)!important;color:#eef3f8!important}
html body.x3 .gtTw .r b{border-radius:5px 0 0 5px!important;font:italic 800 13px/23px var(--cd)!important;color:#cfe0f2!important}
html body.x3 .gtTw .r span{border-radius:0 5px 5px 0!important;font:600 11.5px/23px var(--gt)!important}
html body.x3 .gtTw .r.me b,html body.x3 .gtTw .r.me span{background:var(--xFocus)!important;color:#07101c!important;text-shadow:0 1px 0 rgba(255,255,255,.7)!important;box-shadow:inset 0 1px 0 #fff,0 0 14px rgba(95,182,255,.55)!important}
html body.x3 .gtTw .r em{clip-path:none!important;border-radius:5px!important;background:linear-gradient(180deg,#ff7a7f 0%,#e0252e 48%,#b3141c 52%,#d21f28 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 2px 6px rgba(0,0,0,.5)!important;font:italic 800 12.5px/23px var(--cd)!important;letter-spacing:.04em}
html body.x3 .gtTw .gp{font:italic 700 12px/15px var(--cd)!important;color:#cfe0f2;text-shadow:0 1px 2px #000}
html body.x3 .gtMir{border:0!important;border-radius:0 0 12px 12px!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),0 0 0 3px #11161e,0 0 0 4px rgba(255,255,255,.25),0 8px 20px rgba(0,0,0,.6)!important}
html body.x3 .gtTot .gd{font-family:var(--cd)!important;font-style:italic;font-weight:800;font-size:26px!important;color:#fff;text-shadow:0 2px 0 #000,0 0 12px rgba(0,0,0,.6)}
html body.x3 .h8spd{clip-path:none!important}
html body.x3 .gtL1 .h8spd,html body.x3 .hud .h8spd{border-radius:14px 14px 0 0!important;padding:6px 14px 2px!important;
 background:linear-gradient(180deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,.035) 48%,rgba(255,255,255,0) 50.5%),linear-gradient(180deg,rgba(20,27,38,.78),rgba(6,9,14,.88))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.07),0 -2px 0 rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.55)!important}

/* ---------- pit stop panel ---------- */
html body.x3 .ptQ .bar{border-radius:20px!important;box-shadow:var(--xEdge),0 6px 16px rgba(0,0,0,.55)!important}
html body.x3 .ptQ .bar span{background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 50%,rgba(255,255,255,0) 51%),rgba(10,14,22,.86)!important;font:italic 700 calc(var(--u)*13)/calc(var(--u)*30) var(--cd)!important;letter-spacing:.14em!important}
html body.x3 .ptQ .bar span.tm{background:linear-gradient(180deg,#ff7a7f 0%,#e0252e 48%,#b3141c 52%,#d21f28 100%)!important;color:#fff!important}
html body.x3 .ptQ .ks{gap:calc(var(--u)*6)!important}
html body.x3 .ptQ .ks b,html body.x3 .ptQ .ty{border-radius:calc(var(--u)*10)!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 8px 20px rgba(0,0,0,.55)!important;font-family:var(--cd)!important;font-style:italic}
html body.x3 .ptQ .ks b.now,html body.x3 .ptQ.mnu .ks b:hover{background:var(--xFocus)!important;color:#07101c!important;box-shadow:var(--xFocusS)!important;animation:x3pulse 1.6s ease-in-out infinite}
html body.x3 .ptQ .ks b.now::before,html body.x3 .ptQ.mnu .ks b:hover::before,html body.x3 .ptQ.mnu .ks b:hover small{color:#2d4664!important}
html body.x3 .ptQ.bad .ks b.now{background:linear-gradient(180deg,#ff7a7f 0%,#e0252e 48%,#b3141c 52%,#d21f28 100%)!important;color:#fff!important}
html body.x3 .ptQ .cap{font:italic 800 calc(var(--u)*22) var(--cd)!important;letter-spacing:.04em!important;text-transform:uppercase;text-shadow:0 2px 0 #000,0 0 14px rgba(0,0,0,.7)!important}

html body.x3 .ptQ .pm{border-radius:calc(var(--u)*12)!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 18px 44px rgba(0,0,0,.6)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
html body.x3 .ptQ .pm .cap{font:italic 800 calc(var(--u)*17)/1 var(--cd)!important;letter-spacing:.06em!important;color:#fff!important;border-bottom:1px solid rgba(255,255,255,.14)!important;padding-bottom:calc(var(--u)*8)!important}
html body.x3 .ptQ.mnu .ks b{background:var(--xGlassL)!important;font:italic 700 calc(var(--u)*19)/1.1 var(--cd)!important;letter-spacing:.04em!important;text-transform:uppercase;position:relative;overflow:hidden}
html body.x3 .ptQ.mnu .ks b small{font:600 calc(var(--u)*9.5)/1.25 var(--gt)!important;font-style:normal!important;letter-spacing:.08em!important;text-transform:none;color:#8ea3bb!important}
html body.x3 .ptQ .ks b::before{border-radius:50%!important;font-style:normal!important;color:#fff!important;background:radial-gradient(circle at 50% 30%,#59606c 0%,#272c34 60%,#14171c 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -2px 3px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.7)!important}
html body.x3 .ptQ.mnu .ks b:hover::after,html body.x3 .ptQ .ks b.now::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0));animation:x3sweep 3s ease-in-out infinite}
/* ---------- driver registration ---------- */
html body.x3 #ps3Reg{background:radial-gradient(90% 70% at 50% 0%,rgba(70,100,150,.28),rgba(0,0,0,0) 60%),linear-gradient(180deg,#0b1018 0%,#05070b 100%)!important}
html body.x3 #ps3Reg .k{border-radius:7px!important;background:var(--xGlassL)!important;background-color:transparent!important;box-shadow:var(--xEdge),0 3px 8px rgba(0,0,0,.5)!important;font-family:var(--cd)!important;font-style:italic;font-weight:700}
html body.x3 #ps3Reg .k.on,html body.x3 #ps3Cf .k.on{background:var(--xFocus)!important;color:#07101c!important;box-shadow:var(--xFocusS)!important}
html body.x3 #ps3Reg .lic{border-radius:14px!important;background:linear-gradient(135deg,#f2f5f9 0%,#c9d4e1 38%,#9fb0c5 62%,#e8edf3 100%)!important;background-color:transparent!important;box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(255,255,255,.6),0 26px 60px rgba(0,0,0,.7),0 0 40px rgba(95,182,255,.25)!important}
html body.x3 #ps3Reg .lic .nm{color:#0c1d36!important}
html body.x3 #ps3Reg .lic .t b,html body.x3 #ps3Reg .lic .t span{color:#1d3d66!important}
html body.x3 #ps3Cf .bx{border:0!important;border-radius:12px!important;background:var(--xGlass)!important;box-shadow:var(--xEdge),0 30px 80px rgba(0,0,0,.7)!important}
`;
css.textContent=css.textContent.replace(/html body\.x3 /g,'html body.x3:not(#_x1):not(#_x2):not(#_x3) ');
document.head.appendChild(css);
/* ---- the old theme switch and its colours go: one palette ---- */
const ap=()=>{if(!document.body)return setTimeout(ap,40);document.body.classList.add('x3');['th-neon','th-silver','th-yellow'].forEach(c=>document.body.classList.remove(c));
 if(!$('x3tex')){const t=document.createElement('div');t.id='x3tex';document.body.appendChild(t)}};ap();
P.themeSet=()=>{};P.themeNext=()=>{};P.themeName=()=>'PS3';

/* ---- shared helpers other layers can use ---- */
const BTN={x:'<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="#8fc8ff" stroke-width="2.6" stroke-linecap="round"/></svg>',
 o:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="5.6" fill="none" stroke="#ff7b84" stroke-width="2.4"/></svg>',
 t:'<svg viewBox="0 0 20 20"><path d="M10 4.5l5.6 10H4.4z" fill="none" stroke="#6fe0b5" stroke-width="2.2" stroke-linejoin="round"/></svg>',
 s:'<svg viewBox="0 0 20 20"><rect x="5" y="5" width="10" height="10" fill="none" stroke="#f39be0" stroke-width="2.2"/></svg>',
 lr:'<svg viewBox="0 0 20 20"><path d="M7.5 5L3 10l4.5 5M12.5 5L17 10l-4.5 5" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
 ud:'<svg viewBox="0 0 20 20"><path d="M5 7.5L10 3l5 4.5M5 12.5L10 17l5-4.5" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'};
P.x3btn=k=>'<i class="x3b">'+(BTN[k]||k)+'</i>';
P.x3help=list=>list.map(([b,l,k])=>'<span>'+P.x3btn(b)+l+(k?'<small>'+k+'</small>':'')+'</span>').join('');

/* ---- hero car: a studio render with transparent background, its mirror image under it ---- */
let HR=null;const HRC=new Map();
P.x3hero=(id,alt)=>{const key=id+'|'+(alt||0);if(HRC.has(key))return HRC.get(key);
 if(typeof CAR_MODELS==='undefined'||!P.modelOf)return null;const src=CAR_MODELS[P.modelOf(id,alt||0)];if(!src)return null;
 const W=1400,H=760;
 if(!HR){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.setClearColor(0,0);r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xdfe9ff,0x2a2f38,.85));
  const k=new THREE.DirectionalLight(0xfff3e4,1.35);k.position.set(5,7,6);sc.add(k);
  const f=new THREE.DirectionalLight(0xbfd8ff,.55);f.position.set(-6,2.5,4);sc.add(f);
  const rim=new THREE.DirectionalLight(0x9cc8ff,1.25);rim.position.set(-3,4,-8);sc.add(rim);
  const rim2=new THREE.DirectionalLight(0xffffff,.7);rim2.position.set(7,3,-6);sc.add(rim2);
  const cam=new THREE.PerspectiveCamera(24,W/H,.1,100);cam.position.set(-6.2,1.25,6.6);cam.lookAt(.15,.62,0);HR={r,sc,cam}}
 const model=src.clone(true),car=new THREE.Group(),ctd=new THREE.Group();ctd.add(model);car.add(ctd);ctd.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3()),ct=bb.getCenter(new THREE.Vector3()),k=(src.userData.gl?src.userData.gl*1.093:4.7)/Math.max(sz.x,sz.z,.001);
 ctd.position.set(-ct.x,-bb.min.y,-ct.z);car.scale.setScalar(k);car.rotation.y=(sz.x>sz.z?Math.PI/2:0)+Math.PI;HR.sc.add(car);
 try{if(P.LV&&P.LV.paint)P.LV.paint(model,id,alt||0)}catch(e){}
 HR.r.render(HR.sc,HR.cam);HR.sc.remove(car);
 /* find the lowest painted row: that is where the tyres meet the floor, and the mirror image starts there */
 const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const tg=tmp.getContext('2d',{willReadFrequently:true});tg.drawImage(HR.r.domElement,0,0);
 let base=H-1;{const d=tg.getImageData(0,0,W,H).data;outer:for(let y=H-1;y>0;y--){for(let x=0;x<W;x+=3)if(d[(y*W+x)*4+3]>40){base=y;break outer}}}
 let top=0;{const d=tg.getImageData(0,0,W,H).data;outer2:for(let y=0;y<H;y++){for(let x=0;x<W;x+=3)if(d[(y*W+x)*4+3]>40){top=y;break outer2}}}
 const ch=base-top+1,RH=Math.round(ch*.55),out=document.createElement('canvas');out.width=W;out.height=ch+RH+4;const g=out.getContext('2d');
 /* a soft contact shadow and a pool of light on the mirror floor, so the car stands on something */
 {const cx=W*.5,cy=ch-2,rx=W*.40,ry=Math.max(14,ch*.07);g.save();g.translate(cx,cy);g.scale(1,ry/rx);const sh=g.createRadialGradient(0,0,0,0,0,rx);sh.addColorStop(0,'rgba(0,0,0,.75)');sh.addColorStop(.55,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.beginPath();g.arc(0,0,rx,0,Math.PI*2);g.fill();g.restore()}
 g.drawImage(tmp,0,top,W,ch,0,0,W,ch);
 /* reflection: flipped, faded, a touch blurred */
 const rf=document.createElement('canvas');rf.width=W;rf.height=RH;const rg=rf.getContext('2d');rg.save();rg.translate(0,ch);rg.scale(1,-1);rg.drawImage(tmp,0,top,W,ch,0,0,W,ch);rg.restore();
 rg.globalCompositeOperation='destination-in';const gr=rg.createLinearGradient(0,0,0,RH);gr.addColorStop(0,'rgba(0,0,0,.42)');gr.addColorStop(.5,'rgba(0,0,0,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');rg.fillStyle=gr;rg.fillRect(0,0,W,RH);
 try{g.filter='blur(1.5px)'}catch(e){}g.drawImage(rf,0,ch+2);try{g.filter='none'}catch(e){}
 {const ln=g.createLinearGradient(W*.05,0,W*.95,0);ln.addColorStop(0,'rgba(170,210,255,0)');ln.addColorStop(.5,'rgba(200,228,255,.55)');ln.addColorStop(1,'rgba(170,210,255,0)');g.fillStyle=ln;g.fillRect(W*.05,ch+1,W*.9,1.5)}
 HRC.set(key,out);return out};

/* ---- pause: a race card on the right (track, position, lap) and the button prompts ---- */
setInterval(()=>{try{const pz=$('pause');if(!pz)return;const on=typeof scr!=='undefined'&&scr==='pause';let pi=$('x3pi');
 if(!on){pz.dataset.x3o='';return}
 if(!pz.dataset.x3o){pz.dataset.x3o='1';const b=pz.querySelector('.b button');if(b)try{b.focus({preventScroll:true})}catch(e){}}
 if(!pi){pi=document.createElement('div');pi.id='x3pi';pz.appendChild(pi);const hb=document.createElement('div');hb.className='x3help';hb.innerHTML=P.x3help([['ud','Choose'],['x','Select','Enter'],['o','Resume','Esc']]);pz.appendChild(hb)}
 const q=s=>{const e=document.querySelector(s);return e?e.textContent.trim():''};let tn='';try{tn=RACE.T.d.name||''}catch(e){}
 const pos=q('.gtP .pb'),tot=q('.gtP .pc:not(.lp) .gd').replace('/',''),lap=q('.gtP .lp .gd'),tm=q('.gtTot');
 const h=tn+'|'+pos+'|'+tot+'|'+lap+'|'+tm;if(pi.dataset.h===h)return;pi.dataset.h=h;
 pi.innerHTML='<small>Now racing</small><b class="x3chrome">'+tn+'</b><div class="row">'+(pos?'<div><small>Position</small><b>'+pos+(tot?'<span style="font-size:.55em;opacity:.7"> / '+tot+'</span>':'')+'</b></div>':'')+(lap?'<div><small>Lap</small><b>'+lap+'</b></div>':'')+(tm?'<div><small>Time</small><b>'+tm+'</b></div>':'')+'</div>';
 pi.style.animation='none';void pi.offsetWidth;pi.style.animation=''}catch(e){}},300);

addEventListener('keydown',e=>{if(typeof scr==='undefined'||scr!=='pause')return;const U=e.code==='ArrowUp'||e.code==='KeyW',D_=e.code==='ArrowDown'||e.code==='KeyS';if(!U&&!D_)return;
 const bs=[...document.querySelectorAll('#pause .b button')].filter(b=>b.offsetParent);if(!bs.length)return;let i=bs.indexOf(document.activeElement);i=i<0?0:(i+(U?bs.length-1:1))%bs.length;bs[i].focus({preventScroll:true});sfx('move');e.preventDefault()},true);
/* ---- the showroom (garage, Brand Central): a mirror floor under the car, no chalk rings, a pool of light and two light bars.
   studioDress (freeroam.js) runs every frame and resets the floor, the rings and the mirror image, so this wraps it and puts ours back after it ---- */
{const sd0=P.studioDress;
 const dress=S=>{if(!S||!S.sc)return;
  if(!S.x3){S.x3=1;
   if(S.floor){S.floor.material=new THREE.MeshLambertMaterial({color:0x0e1218,transparent:true,opacity:.84});S.floor.receiveShadow=true}
   if(S.dark)S.dark.position.y=-2.6;
   /* the wall must not reach under the floor, or it shows through the glass */if(S.wall){S.wall.scale.y=16/18;S.wall.position.y=8}
   const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),gr=g.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(150,195,255,.16)');gr.addColorStop(.45,'rgba(90,140,220,.05)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
   const pool=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pool.rotation.x=-Math.PI/2;pool.position.y=.006;pool.renderOrder=2;S.sc.add(pool);S.x3pool=pool;
   const lm=new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(1.7,1.8,2.0)});S.x3bars=[];for(const z of[-2.2,2.2]){const b=new THREE.Mesh(new THREE.BoxGeometry(9,.06,.22),lm);b.position.set(0,7.6,z);S.sc.add(b);S.x3bars.push(b)}}
  if(S.floor&&S.floor.material.color)S.floor.material.color.setHex(0x0e1218);
  if(S.turn)S.turn.children.forEach(o=>{if(o.geometry&&o.geometry.type==='RingGeometry')o.visible=false});
  /* the car's mirror image hangs under its own wrapper, so it follows every move (turntable, reveal) */
  if(S.car&&S.mir&&S.mir.parent!==S.car){if(S.mir.parent)S.mir.parent.remove(S.mir);S.mir.position.set(0,0,0);S.mir.rotation.set(0,0,0);S.mir.scale.set(1,-1,1);S.car.add(S.mir)}};
 P.studioDress=(S,SR)=>{if(sd0)sd0(S,SR);const home=!!(SR&&SR.home&&SR.kind==='garage');
  if(home){if(S&&S.x3pool){S.x3pool.visible=false;S.x3bars.forEach(b=>b.visible=false)}return}
  try{dress(S);if(S.x3pool){S.x3pool.visible=true;S.x3bars.forEach(b=>b.visible=true)}}catch(e){}}}

/* =================== MAIN MENU =================== */
const IC={
 career:'<path d="M8 3h8v4a4 4 0 0 1-8 0z"/><path d="M8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4M12 11v4M8.5 20h7M10 15h4l.5 5h-5z"/>',
 quick:'<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5l3.2-3.2M10 3.5h4M12 3.5v3M18.5 6.5l1.4-1.4"/>',
 garage:'<path d="M3.5 15.5l1.6-5.2A2 2 0 0 1 7 9h10a2 2 0 0 1 1.9 1.3l1.6 5.2"/><rect x="2.5" y="15" width="19" height="3.5" rx="1"/><circle cx="7" cy="19.5" r="1.6"/><circle cx="17" cy="19.5" r="1.6"/><path d="M7.5 12.5h9"/>',
 brand:'<path d="M3 10l9-6 9 6"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-5h6v5"/><path d="M8 12.5h8"/>',
 driver:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.3"/><path d="M5 16.5c.6-1.8 2-2.6 3.5-2.6s2.9.8 3.5 2.6M14 10h4.5M14 13h4.5"/>',
 set:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>',
 log:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4.5"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(IC[k]||'')+'</svg>';
{let M=null,ci=0,ii=0,cats=[],built=false,lastCar='';
 const DESC={career:'Your own racing career. Vince books the races, Nina keeps the car alive, and the winnings buy the next one.',quick:'Every mode just for fun: races, Time Trial, Versus and Elimination. Pays no credits.',garage:'Your cars, their paint and their tuning.',brand:'Every maker, every new car, and what it costs.',driver:'The name on your licence. It is the name the whole career and the results use.',set:'Controls, graphics and sound.',log:'What changed in each version of the game.'};
 const fmt=n=>Number(n||0).toLocaleString('en-US');
 const INFO={career:sv=>[['Races',fmt(sv.stats.races)],['Wins',fmt(sv.stats.wins)],['Earned',fmt(sv.stats.earned)+' Cr.']],
  garage:sv=>[['Cars owned',fmt(Object.keys(sv.owned||{}).filter(k=>sv.owned[k]&1).length)],['In the game',fmt((P.CARS||[]).length)],['Credits',fmt(sv.cr)+' Cr.']],
  brand:sv=>{const mk=new Set((P.CARS||[]).map(c=>P.makerOf?P.makerOf(c):''));return[['Makers',fmt(mk.size)],['Cars',fmt((P.CARS||[]).length)],['Credits',fmt(sv.cr)+' Cr.']]},
  driver:sv=>[['Driver',(sv.name||'-')],['Licence',sv.lic?sv.lic.no:'-'],['Races',fmt(sv.stats.races)]],
  log:()=>[['Version',P.VERSION||'-'],['Build','Lite'],['Engine','three.js']]};
 const build=()=>{const menu=$('menu'),dock=$('gxDock'),drop=$('gxDrop');if(!menu||!dock||built)return;const old=[...dock.querySelectorAll('.gxm')];if(!old.length)return;built=true;
  document.body.classList.add('ps3m');
  const NM={career:'Career',quick:'Quick Play',garage:'Garage',brand:'Brand Central'},GO={career:'Enter career',garage:'Open garage',brand:'Browse the makers'};
  cats=old.map((b,i)=>({k:b.dataset.k||'t'+i,n:NM[b.dataset.k]||(b.querySelector('b')?b.querySelector('b').textContent:'').replace(/NEW$/,'').trim(),items:()=>[{l:GO[b.dataset.k]||'Open',go:()=>b.click()}]}));
  const qi=cats.findIndex(c=>c.k==='quick');if(qi>=0)cats[qi].items=()=>[...drop.querySelectorAll('.gxi')].map(e=>({l:(e.querySelector('span')?e.querySelector('span').textContent:e.textContent).replace(/SOON$/,''),lock:e.classList.contains('lock'),go:()=>e.click()}));
  cats.push({k:'driver',n:'Driver',items:()=>[{l:'Change driver name',go:()=>{P.registerDriver&&P.registerDriver(()=>{try{P.menuStats&&P.menuStats()}catch(e){}car(1)},{rename:1})}}]});
  cats.push({k:'set',n:'Settings',items:()=>[{l:'Open settings',go:()=>$('gxSet').click()}]});
  cats.push({k:'log',n:'Update log',items:()=>[{l:'What is new',go:()=>$('gxLog').click()}]});
  M=document.createElement('div');M.id='x3m';
  M.innerHTML='<div class="reel"></div><div class="grain"></div><div class="lbx t"></div><div class="lbx b"></div><div class="grade"></div><div class="cap"></div>'+
   '<div class="rail"><div class="tabs" style="--n:'+cats.length+'"></div><div class="kick"></div><h1 class="x3chrome"></h1><div class="desc"></div><div class="list"></div><div class="info"></div>'+
   '<div class="car"><small>Current car</small><div class="row"><span class="mkl"></span><b class="x3chrome"></b></div><div class="chips"></div></div></div>'+
   '<div class="x3help"><div class="l">Poly GT <span style="opacity:.6">'+(P.VERSION||'')+'</span></div><div class="r">'+P.x3help([['lr','Category'],['ud','Choose'],['x','Select','Enter']])+'</div></div>';
  menu.insertBefore(M,menu.firstChild.nextSibling);
  const tb=M.querySelector('.tabs');
  cats.forEach((c,i)=>{const e=document.createElement('div');e.className='tab';e.title=c.n;e.innerHTML=svg(c.k);
   e.onmouseenter=()=>{if(i!==ci)focus(i)};e.onclick=()=>{if(i!==ci)focus(i);else run()};tb.appendChild(e);c.e=e});
  car(1);focus(0,1);reel()};
 /* the reel: the game's own race shots (main menu scenes and the location shoots), one every few seconds, each with a camera move and a cut */
 const MV=[['x3push','35%','55%'],['x3pull','40%','50%'],['x3panR','50%','50%'],['x3panL','50%','50%'],['x3rise','40%','60%']],CUT=['cut','whip','punch','cut'];
 let rt=0,last=-1,mvN=0;
 const shots=()=>{const o=[];(P.MENU_SCENES||[]).forEach((x,k)=>{const v=P.menuShotCached&&P.menuShotCached(k);if(v)o.push({v,id:x.cars&&x.cars[0]&&x.cars[0][0]})});
  (P.MENU_LOC||[]).forEach(k=>{const v=P.locShotCached&&P.locShotCached(k,'m');if(v)o.push({v,id:P.SHOOTS&&P.SHOOTS[k]&&P.SHOOTS[k].car&&P.SHOOTS[k].car[0]})});return o};
 const reel=()=>{clearTimeout(rt);if(!M)return;const on=typeof scr!=='undefined'&&scr==='menu'&&!document.hidden;const L=shots(),box=M.querySelector('.reel');
  if(on&&(L.length||P.bootCv)){let s;if(L.length){let n=L.length>1?(Math.random()*(L.length-1)|0):0;if(L.length>1&&n>=last)n++;last=n;s=L[n]}else s={v:P.bootCv};
   const src=s.v,k=Math.min(1,1600/src.width),c=document.createElement('canvas');c.width=Math.round(src.width*k);c.height=Math.round(src.height*k);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
   const m=MV[mvN++%MV.length];c.style.setProperty('--mv',m[0]);c.style.setProperty('--ox',m[1]);c.style.setProperty('--oy',m[2]);
   const bl=document.createElement('canvas');bl.className='bl';bl.width=320;bl.height=Math.round(320*c.height/c.width);{const g=bl.getContext('2d');g.filter='brightness(1.25) contrast(2.2)';g.drawImage(src,0,0,bl.width,bl.height)}
   const w=document.createElement('div');w.className='sh '+(box.children.length?CUT[(Math.random()*CUT.length)|0]:'');w.appendChild(c);w.appendChild(bl);box.appendChild(w);
   const old=[...box.children].filter(x=>x!==w);setTimeout(()=>old.forEach(x=>x.remove()),600);
   const cp=M.querySelector('.cap'),cc=null;if(cc){const mk=P.makerOf?P.makerOf(cc):'';cp.style.display='';cp.innerHTML=(P.LOGO?P.LOGO(mk,32):'')+'<div><small>Poly GT</small><b>'+cc.name+'</b></div>';cp.classList.remove('go');void cp.offsetWidth;cp.classList.add('go')}else cp.style.display='none';
   rt=setTimeout(reel,L.length>1?4600:9000)}else rt=setTimeout(reel,400)};
 const car=force=>{if(!M)return;try{const hb=$('pxBar');if(hb&&hb.offsetHeight)M.style.setProperty('--hb',hb.offsetHeight+'px');
  const sv=P.SV(),sl=sv.sel&&sv.sel[0]||{id:'merc',alt:0},c=P.BYID&&P.BYID[sl.id];if(!c)return;const key=sl.id+'|'+(sl.alt||0)+'|'+sv.stats.races;
  if(force||key!==lastCar){lastCar=key;const mk=P.makerOf?P.makerOf(c):'';M.querySelector('.car .mkl').innerHTML=P.LOGO?P.LOGO(mk,34):'';
   M.querySelector('.car b').textContent=c.name;
   const col=(P.CLSCOL&&P.CLSCOL[c.cls])||'#c9d1da';M.querySelector('.car .chips').innerHTML=(c.cls?'<span class="x3chip cls" style="--c:'+col+'">Class '+c.cls+'</span>':'')+(c.type?'<span class="x3chip">'+c.type+'</span>':'')+'<span class="x3chip">'+fmt(sv.stats.races)+' races / '+fmt(sv.stats.wins)+' wins</span>'}}catch(e){console.warn('x3 car',e)}};
 const focus=(i,quiet)=>{const ch=i!==ci;ci=i;ii=0;if(!quiet)sfx('move');cats.forEach((c,j)=>c.e.classList.toggle('on',j===i));
  const c=cats[ci],h=M.querySelector('h1');h.textContent=c.n;if(ch||quiet){h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}
  M.querySelector('.kick').innerHTML='<u>'+String(ci+1).padStart(2,'0')+'</u> / '+String(cats.length).padStart(2,'0');M.querySelector('.desc').textContent=DESC[c.k]||'';
  const inf=M.querySelector('.info'),f=INFO[c.k];if(f){const sv=P.SV();inf.style.display='';inf.innerHTML=f(sv).map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('');inf.style.animation='none';void inf.offsetWidth;inf.style.animation=''}else inf.style.display='none';
  draw()};
 const draw=()=>{if(!M)return;const its=cats[ci].items(),box=M.querySelector('.list');box.innerHTML='';
  its.forEach((it,j)=>{const e=document.createElement('div');e.className='x3bl'+(it.lock?' lock':'')+(j===ii?' on':'');e.innerHTML='<i class="dot"></i><span>'+it.l+'</span>'+(it.lock?'<em>Soon</em>':'<i class="ar"></i>');
   e.onmouseenter=()=>{if(ii!==j){ii=j;sfx('move');paint()}};e.onclick=ev=>{ev.stopPropagation();ii=j;run()};box.appendChild(e)})};
 const paint=()=>{if(!M)return;[...M.querySelectorAll('.list .x3bl')].forEach((e,j)=>{e.classList.toggle('on',j===ii);e.style.animation=j===ii?'x3pulse 2.2s ease-in-out infinite':'none'})};
 const run=()=>{const it=cats[ci].items()[ii];if(!it)return;if(it.lock){sfx('back');return}sfx('select');it.go()};
 addEventListener('keydown',e=>{if(!M||typeof scr==='undefined'||scr!=='menu'||$('ps3Reg')||document.body.classList.contains('gxAsking'))return;if(e.target&&e.target.tagName==='INPUT')return;const k=e.code;
  const L=k==='ArrowLeft'||k==='KeyA',R=k==='ArrowRight'||k==='KeyD',U=k==='ArrowUp'||k==='KeyW',D_=k==='ArrowDown'||k==='KeyS',E=k==='Enter'||k==='NumpadEnter'||k==='Space';if(!(L||R||U||D_||E))return;
  e.stopImmediatePropagation();e.preventDefault();const n=cats[ci].items().length;
  if(L)focus((ci+cats.length-1)%cats.length);else if(R)focus((ci+1)%cats.length);else if(U){ii=(ii+n-1)%n;sfx('move');paint()}else if(D_){ii=(ii+1)%n;sfx('move');paint()}else run()},true);
 setInterval(()=>{if(built){if(typeof scr!=='undefined'&&scr==='menu'&&M&&M.isConnected){car();if(!M.querySelector('.reel .sh'))reel()}return}if(typeof scr!=='undefined'&&P.bootDone)build()},700);
 P.x3menu=()=>M;}
})();
