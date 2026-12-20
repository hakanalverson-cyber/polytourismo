/* ===== Poly GT layer: PS3 / Gran Turismo style (Dec 20, Hakan: zero the UI style, PS3-like but still Gran Turismo) =====
   Round 1 of the restyle: Driver Registration. The first time the game starts (and after the history reset) you must register a driver name on a licence card with an
   on-screen keyboard. The name is confirmed once, printed on the licence and used for the whole career. Keyboard, mouse and touch all work. */
(function ptPS3(){'use strict';
const P=window.PT8;if(!P||document.getElementById('ps3css'))return;
const css=document.createElement('style');css.id='ps3css';css.textContent=`
#ps3Reg{position:fixed;inset:0;z-index:99980;display:flex;align-items:center;justify-content:center;gap:4vw;padding:0 4vw;box-sizing:border-box;color:#fff;font-family:var(--gt,"Inter","Segoe UI",Arial,sans-serif);opacity:0;transition:opacity .45s;background:radial-gradient(120% 90% at 50% 20%,#2c2e33 0%,#101216 45%,#07080a 100%);-webkit-font-smoothing:antialiased;user-select:none}
#ps3Reg.on{opacity:1}#ps3Reg.out{opacity:0}
#ps3Reg canvas.wv{position:absolute;inset:0;width:100%;height:100%;opacity:.85;pointer-events:none}
#ps3Reg .hd{position:absolute;left:4vw;top:3.2vh;right:4vw;display:flex;align-items:baseline;gap:16px;letter-spacing:.2em;font-size:13px;color:#c9ccd1;text-transform:uppercase}
#ps3Reg .hd b{font:italic 800 22px var(--gt);letter-spacing:.06em;color:#fff}#ps3Reg .hd i{margin-left:auto;font-style:normal;opacity:.7}
#ps3Reg .hd::after{content:"";position:absolute;left:0;right:0;bottom:-10px;height:1px;background:linear-gradient(90deg,#ffffffb0,#ffffff10)}
#ps3Reg .col{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px}
#ps3Reg .ttl{font:300 30px var(--gt);letter-spacing:.04em;text-shadow:0 2px 14px #000a}#ps3Reg .sub{margin-top:-14px;font-size:13px;color:#c9ccd1;max-width:420px;text-align:center;line-height:1.5}
#ps3Reg .lic{position:relative;width:min(430px,38vw);aspect-ratio:1.586;border-radius:14px;padding:5% 6%;box-sizing:border-box;overflow:hidden;background:linear-gradient(135deg,#e9eef5 0%,#b8c6d8 38%,#8ea3bd 62%,#dfe6ef 100%);color:#10213a;box-shadow:0 0 0 1px #ffffffa0 inset,0 24px 60px #000c,0 0 50px color-mix(in srgb,var(--A) 33%,transparent);display:flex;flex-direction:column}
#ps3Reg .lic::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,#ffffff00 30%,#ffffff70 46%,#ffffff00 60%);transform:translateX(-120%);animation:ps3sh 4.5s ease-in-out infinite}
@keyframes ps3sh{60%,100%{transform:translateX(120%)}}
#ps3Reg .lic .t{display:flex;justify-content:space-between;font:800 11px var(--gt);letter-spacing:.22em;color:#27446b}
#ps3Reg .lic .t b{font:italic 900 15px var(--gt);letter-spacing:.06em;color:#0f2f5e}
#ps3Reg .lic .nm{margin-top:auto;font:italic 800 clamp(22px,2.6vw,38px)/1.1 var(--gt);letter-spacing:.03em;text-transform:uppercase;min-height:1.2em;white-space:nowrap;overflow:hidden;color:#0c1d36}
#ps3Reg .lic .nm u{display:inline-block;width:2px;height:.95em;background:var(--A);margin-left:3px;vertical-align:-.1em;animation:ps3bl 1s steps(1) infinite;text-decoration:none}
@keyframes ps3bl{50%{opacity:0}}
#ps3Reg .lic .ft{display:flex;justify-content:space-between;margin-top:8px;font:700 10px var(--gt);letter-spacing:.18em;color:#27446b}
#ps3Reg .lic .bar{height:5px;margin:10px 0 0;background:linear-gradient(90deg,var(--A),#4fa0e6 40%,#c81e1a);border-radius:3px}
#ps3Reg .kb{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;width:min(560px,46vw)}
#ps3Reg .k{display:grid;place-items:center;height:clamp(34px,5.6vh,48px);border-radius:7px;font:600 17px var(--gt);color:#e8f1fb;cursor:pointer;background:linear-gradient(180deg,#ffffff24,#ffffff08 45%,#00000030);box-shadow:inset 0 1px 0 #ffffff30,0 0 0 1px #ffffff14,0 3px 8px #0006;transition:background .12s,transform .12s}
#ps3Reg .k.w4{grid-column:span 4}#ps3Reg .k.w3{grid-column:span 3}#ps3Reg .k.act{font-size:13px;letter-spacing:.16em}
#ps3Reg .k.on,#ps3Reg .k:hover{color:#14100c;background:linear-gradient(180deg,#ffffff,#cfe3f7 48%,#a9c9ec 52%,#d7e8f9);box-shadow:inset 0 1px 0 #fff,0 0 0 1px #fff,0 0 22px var(--A);transform:translateY(-1px)}
#ps3Reg .k.dim{opacity:.35;pointer-events:none}
#ps3Reg .ft2{position:absolute;left:4vw;right:4vw;bottom:3.2vh;display:flex;gap:26px;justify-content:center;font-size:12px;color:#c9ccd1;letter-spacing:.08em}
#ps3Reg .ft2 b{display:inline-block;min-width:22px;padding:2px 8px;margin-right:7px;border-radius:5px;background:#ffffff22;color:#fff;font-weight:700;text-align:center}
#ps3Reg .err{min-height:18px;margin-top:-10px;font-size:12px;color:#ff9c8f;letter-spacing:.06em}
#ps3Cf{position:absolute;inset:0;display:none;place-items:center;background:#02070dc8;z-index:3}#ps3Cf.on{display:grid}
#ps3Cf .bx{width:min(520px,86vw);padding:30px 34px 26px;border-radius:14px;text-align:center;background:linear-gradient(180deg,#26405f,#101c2e);box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000,0 30px 80px #000d,0 0 40px color-mix(in srgb,var(--A) 25%,transparent)}
#ps3Cf h3{margin:0 0 8px;font:300 24px var(--gt);letter-spacing:.04em}#ps3Cf .n{margin:14px 0;font:italic 800 34px var(--gt);letter-spacing:.04em;text-transform:uppercase;color:#f4f4f4;text-shadow:0 0 20px #4f9bf0}
#ps3Cf p{margin:0 0 20px;font-size:13px;line-height:1.55;color:#c9ccd1}
#ps3Cf .bt{display:flex;gap:12px;justify-content:center}#ps3Cf .bt .k{width:150px;height:44px}
@media (max-width:900px){#ps3Reg{flex-direction:column;gap:14px;padding-top:7vh}#ps3Reg .lic{width:min(330px,70vw)}#ps3Reg .kb{width:92vw}}

/* race HUD matched */
html body .gtP .pb,html body .gtBadge b,html body .gtTw .r b,html body .gtTw .r span,html body .gtRiv,html body .h8spd{border-radius:0!important;background:#0e0f12e8!important;box-shadow:none!important;border:0!important}
html body .gtP .pb,html body .gtBadge b,html body .gtRiv{clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
html body .gtTw .r b{clip-path:polygon(0 0,100% 0,calc(100% - 8px) 100%,0 100%)}
html body .gtTw .r span{clip-path:polygon(0 0,100% 0,100% 100%,8px 100%)}
html body .gtTw .r.me b,html body .gtTw .r.me span{background:var(--A)!important;color:#0b0b0c!important;box-shadow:none!important}
html body .gtTw .r em{border-radius:0!important;background:#e02a1f!important;box-shadow:none!important}
html body .h8spd{clip-path:polygon(18px 0,100% 0,100% 100%,0 100%)}
html body .gtMir{border-radius:0!important;box-shadow:0 0 0 3px #0e0f12 inset!important}
html body #px .pxic svg{border-radius:0}
html body #ps3Cf .bx{background:#121316!important;border:0!important;border-left:5px solid var(--A)!important;box-shadow:none!important}
html body #ps3Cf .k.on,html body #ps3Reg .k.on{background:var(--A)!important;color:#0b0b0c!important;box-shadow:none!important}
html body #ps3Reg .k,html body #ps3Reg .lic{box-shadow:none!important;background-image:none!important;background-color:#16181c!important}
html body #ps3Reg{background:linear-gradient(100deg,#060607,#101114 60%,#0a0a0b)!important}
html body #ps3Reg .k.on{background-color:var(--A)!important}
html body #ps3Reg .lic .nm{color:#fff!important}html body #ps3Reg .lic .t b,html body #ps3Reg .lic .t span{color:var(--A2)!important}\n
/* ===== ROUND 45: one look for every menu. Condensed italic display type (Barlow Condensed), white for focus, orange only as a thin accent, square edges ===== */
html body *:not(canvas):not(svg):not(path):not(circle):not(input[type=range]):not(#_p1):not(#_p2):not(#_p3),html body *:not(canvas)::before,html body *:not(canvas)::after{border-radius:0!important}
html body #ps3Reg *:not(#_p1):not(#_p2):not(#_p3):not(#_p4){border-radius:0!important}
/* the old rendered race scenes behind the main menu, with a slow camera drift */
html body #menu #gxBg{display:block!important}
html body #menu #gxBg canvas.on{animation:pxKB 16s cubic-bezier(.25,.6,.3,1) forwards!important}
@keyframes pxKB{from{scale:1.13;translate:-1.6% .6%}to{scale:1.03;translate:0 0}}
html body #menu #gxBg:after{background:var(--TINT),linear-gradient(0deg,#000000f0 0%,#000000a0 30%,#00000000 62%),linear-gradient(180deg,#000000c0 0%,#00000000 20%),linear-gradient(90deg,#00000090 0%,#00000000 42%)!important}
/* shared top bar */
html body #pxBar{left:3.4vw!important;right:3.4vw!important;top:2.4vh!important;height:6vh!important;padding:0 0 1.2vh!important;gap:0!important;align-items:flex-end!important;border:0!important;border-bottom:1px solid #ffffff2a!important;background:none!important}
html body #pxBar::after{display:block!important;left:0!important;bottom:-1px!important;width:7vw!important;height:3px!important;background:var(--A)!important}
html body #pxBar>*{background:none!important;clip-path:none!important;box-shadow:none!important;padding:0!important;text-shadow:0 2px 10px #0009!important}
html body #pxBar .pxlg{display:flex;align-items:baseline;gap:.22em;font:italic 900 clamp(24px,4.4vh,40px)/1 var(--cd)!important;letter-spacing:.01em!important;color:#fff!important;padding-right:1.6vw!important}
html body #pxBar .pxlg i{color:var(--A)!important;margin:0!important}
html body #pxBar .pxdv{display:flex;flex-direction:column;justify-content:flex-end;gap:0!important;padding:0 1.6vw!important;border-left:1px solid #ffffff2a!important;font:italic 700 clamp(15px,2.5vh,22px)/1.05 var(--cd)!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:#fff!important;cursor:pointer}
html body #pxBar .pxdv small{order:-1;font:600 clamp(9px,1.25vh,11px) var(--gt)!important;letter-spacing:.16em!important;opacity:.55!important;margin-bottom:2px}
html body #pxBar .pxdv:hover{color:var(--A2)!important}
html body #pxBar .pxsc{padding:0 1.6vw!important;border-left:1px solid #ffffff2a!important;margin:0!important;font:italic 800 clamp(20px,3.6vh,32px)/1 var(--cd)!important;letter-spacing:.03em!important;text-transform:uppercase!important;color:#fff!important}
html body #pxBar .pxcl{margin-left:auto!important;display:flex!important;gap:0!important;align-items:flex-end!important}
html body #pxBar .pxcl>div{background:none!important;clip-path:none!important;padding:0 0 0 1.6vw!important;margin-left:1.6vw;border-left:1px solid #ffffff2a;display:flex;flex-direction:column;align-items:flex-start;font:italic 700 clamp(15px,2.5vh,22px)/1.05 var(--cd)!important;letter-spacing:.04em!important}
html body #pxBar .pxcl b{color:#fff!important;font-weight:700!important}html body #pxBar .pxcl>div:first-child b{color:var(--A2)!important}
html body #pxBar .pxcl small{font:600 clamp(9px,1.25vh,11px) var(--gt)!important;letter-spacing:.16em!important;opacity:.55!important;margin-bottom:2px}
/* main menu */
html body #px.v2{background:none!important;font-family:var(--gt)}
html body #px.v2 .pxcar{position:absolute;left:3.4vw;top:13vh;max-width:60vw;text-shadow:0 2px 16px #000c}
html body #px.v2 .pxcar small{display:flex;align-items:center;gap:10px;font:600 clamp(10px,1.4vh,12px) var(--gt);letter-spacing:.2em;text-transform:uppercase!important;color:var(--A2)}
html body #px.v2 .pxcar small::before{content:"";width:22px;height:2px;background:var(--A)}
html body #px.v2 .pxcar b{display:block;margin-top:.6vh;font:italic 900 clamp(30px,7vh,64px)/.95 var(--cd)!important;letter-spacing:.005em;text-transform:uppercase!important;color:#fff}
html body #px.v2 .pxcar span{display:block;margin-top:1vh;font:italic 600 clamp(13px,2.1vh,18px) var(--cd)!important;letter-spacing:.12em;text-transform:uppercase!important;color:#d0d3d8}
html body #px.v2 .pxrow{position:absolute;left:3.4vw;right:3.4vw;bottom:9vh;height:46vh;display:flex;gap:8px;align-items:stretch}
html body #px.v2 .pxk{position:relative;flex:1 1 0;min-width:0;overflow:hidden;cursor:pointer;background:#0c0d10;box-shadow:inset 0 3px 0 #ffffff26,0 10px 30px #0009;transition:flex-grow .38s cubic-bezier(.2,.8,.2,1),flex-basis .38s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
html body #px.v2 .pxk.on{flex:0 0 31vw;box-shadow:inset 0 0 0 2px #fff,inset 0 5px 0 var(--A),0 14px 40px #000c}
html body #px.v2 .pxk canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.85) brightness(.34) contrast(1.15);transition:filter .35s,transform 6s ease-out;transform:scale(1.04)}
html body #px.v2 .pxk:hover canvas{filter:grayscale(.6) brightness(.6)}
html body #px.v2 .pxk.on canvas{filter:none;transform:scale(1.12)}
html body #px.v2 .pxk .sh{position:absolute;inset:0;background:linear-gradient(0deg,#000000f5 0%,#000000c8 45%,#00000020 85%)}
html body #px.v2 .pxk.sw::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,#fff0,#ffffff38,#fff0);animation:pxSw .7s ease-out forwards;pointer-events:none}
@keyframes pxSw{to{left:130%}}
html body #px.v2 .pxk .tx{position:absolute;left:0;right:0;bottom:0;top:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 1.1vw 2.2vh;color:#fff}
html body #px.v2 .pxk .tx i{position:absolute;left:1.1vw;top:2.2vh;font:italic 800 clamp(14px,2.4vh,22px) var(--cd)!important;color:#ffffff80;letter-spacing:.04em}
html body #px.v2 .pxk.on .tx i{color:var(--A2)}
html body #px.v2 .pxk .tx b{font:italic 800 clamp(16px,2.8vh,25px)/1 var(--cd)!important;letter-spacing:.02em;text-transform:uppercase!important;color:#e8eaee;word-break:keep-all;overflow-wrap:normal;hyphens:none}
html body #px.v2 .pxk.on .tx b{font-size:clamp(28px,5.6vh,50px)!important;color:#fff}
html body #px.v2 .pxk .tx p{display:none;margin:.9vh 0 1.8vh;font:400 clamp(12px,1.85vh,15px)/1.45 var(--gt);color:#d6d9de;max-width:27vw}
html body #px.v2 .pxk.on .tx p{display:block;animation:pxIn .35s .1s both}
html body #px.v2 .its{display:flex;flex-direction:column;gap:4px}
html body #px.v2 .pxi{position:relative;display:flex;align-items:center;height:clamp(30px,4.6vh,42px);padding:0 14px 0 18px;background:#000000a8;box-shadow:inset 3px 0 0 #ffffff40;font:italic 700 clamp(15px,2.5vh,22px) var(--cd)!important;letter-spacing:.05em;text-transform:uppercase!important;color:#fff;cursor:pointer;animation:pxIn .3s both;transition:background .12s,color .12s,padding .15s}
html body #px.v2 .pxi:nth-child(2){animation-delay:.04s}html body #px.v2 .pxi:nth-child(3){animation-delay:.08s}html body #px.v2 .pxi:nth-child(4){animation-delay:.12s}html body #px.v2 .pxi:nth-child(5){animation-delay:.16s}
html body #px.v2 .pxi em{margin-left:auto;font:italic 700 .7em var(--cd)!important;letter-spacing:.14em;opacity:.45}
html body #px.v2 .pxi.on{background:var(--FB);color:var(--FT);box-shadow:inset 6px 0 0 var(--AB);padding-left:24px}
html body #px.v2 .pxi.on em{opacity:1;color:var(--FT)}
html body #px.v2 .pxi.lock{color:#ffffff70}html body #px.v2 .pxi.lock.on{color:var(--FT)}
@keyframes pxIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
html body #px.v2 .pxft{position:absolute;left:3.4vw;right:auto;bottom:3vh;display:flex;gap:26px;font:italic 700 clamp(12px,1.9vh,16px) var(--cd)!important;letter-spacing:.12em;text-transform:uppercase!important;color:#c9ccd1}
html body #px.v2 .pxft b{display:inline-block;margin-right:8px;padding:1px 8px;background:var(--FB);color:var(--FT);font:italic 800 1em var(--cd)!important;letter-spacing:.06em}
/* pause: a plain list on the left, the race still visible on the right */
html body #pause{background:linear-gradient(90deg,#000000e8 0%,#000000b0 34%,#00000020 70%)!important;backdrop-filter:none!important;justify-content:flex-start!important;align-items:center!important}
html body #pause .w{position:absolute!important;left:6vw!important;top:50%!important;transform:translateY(-50%)!important;width:min(26vw,380px)!important;min-width:280px;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important}
html body #pause .w .tb{text-align:left!important;padding:0 0 1.2vh!important;margin:0 0 2.4vh!important;background:none!important;border:0!important;border-bottom:1px solid #ffffff30!important;box-shadow:none!important;font:italic 900 clamp(40px,9vh,80px)/1 var(--cd)!important;letter-spacing:.01em!important;text-transform:uppercase!important;color:#fff!important;position:relative}
html body #pause .w .tb::after{content:"";position:absolute;left:0;bottom:-2px;width:64px;height:3px;background:var(--A)}
html body #pause .w .b{padding:0!important;display:flex!important;flex-direction:column;gap:4px}
html body #pause .w .b button{display:flex!important;align-items:center;width:100%!important;height:clamp(38px,6vh,54px)!important;margin:0!important;padding:0 18px!important;text-align:left!important;background:#00000080!important;border:0!important;box-shadow:inset 3px 0 0 #ffffff40!important;clip-path:none!important;color:#fff!important;font:italic 700 clamp(18px,3.2vh,28px) var(--cd)!important;letter-spacing:.05em!important;text-transform:uppercase!important;transform:none!important;transition:background .12s,padding .15s}
html body #pause .w .b button:hover,html body #pause .w .b button:focus{background:var(--FB)!important;color:var(--FT)!important;box-shadow:inset 6px 0 0 var(--AB)!important;padding-left:26px!important;transform:none!important}
/* every other screen: buttons, tabs and chips in the same type and the same white focus */
html body #s8show button,html body #ptOptions button,html body #s8career button,html body #s8res button,html body #s8setup button,html body #s8quick button,html body #s8cards button,html body #s8pick button{font-family:var(--cd)!important;font-style:italic!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important;clip-path:none!important}
html body .gc,html body .mk{clip-path:none!important;border:0!important;background:#0d0e11!important;box-shadow:inset 0 3px 0 #ffffff1c,0 6px 18px #0008!important;transform:none!important;transition:box-shadow .15s,background .15s}
html body .gc:hover,html body .mk:hover{background:#15171b!important;box-shadow:inset 0 0 0 2px #fff,inset 0 5px 0 var(--A),0 10px 26px #000a!important;transform:none!important}
html body .gc.sel{box-shadow:inset 0 0 0 2px var(--A),0 10px 26px #000a!important;background:#1a130c!important}
html body .gc .th{background:linear-gradient(180deg,#2a2c31,#141518)!important}
html body .gc b,html body .gc .nm,html body .mk b,html body .mk .nm{font-family:var(--cd)!important;font-style:italic!important;font-weight:800!important;letter-spacing:.03em!important;text-transform:uppercase!important}
html body #ptOptions{background:radial-gradient(120% 120% at 30% 20%,#1a1c20,#060607 70%)!important}
html body #ptOptions>div,html body #ptOptions .w,html body #ptOptions section{background:#0d0e11ee!important;box-shadow:inset 0 3px 0 var(--A)!important;border:0!important}
html body #px.v2 .pxi::before{display:none!important}
html body #pxBar .pxlg *,html body #pxBar .pxdv *:not(small),html body #pxBar .pxcl b,html body #pxBar .pxcl span,html body #px.v2 .pxi *,html body #px.v2 .pxft b,html body #px.v2 .pxcar span{font-family:inherit!important;font-style:inherit!important}
html body #pxBar .pxlg b{font-weight:900!important}
html body #pause .w::before,html body #pause .w::after,html body #pause .w .b::before,html body #pause .w .b::after,html body #pause .w .b button::before,html body #pause .w .b button::after{display:none!important}
html body #pause .w .b button *{font:inherit!important}
html body #pause .w .b button,html body #pause .w,html body #pause .w .tb{border-radius:0!important}html body #pause .w .tb::before{display:none!important}html body #pause .w .tb{text-shadow:0 4px 20px #000c!important}
/* career hub in the same look */
html body #s8career.gcOn .gcDlg{background:#000000cc!important;box-shadow:inset 0 3px 0 var(--A),0 20px 50px #000a!important;border:0!important;backdrop-filter:none!important}
html body #s8career.gcOn .gcDlg.on{transform:translate(0,-50%)!important}
html body #s8career.gcOn .gcDlg h6{font:italic 700 clamp(12px,1.8vh,15px) var(--cd)!important;letter-spacing:.16em!important;color:var(--A2)!important}
html body #s8career.gcOn .gcPf2 b{font:italic 800 clamp(22px,3.6vh,32px)/1 var(--cd)!important;text-transform:uppercase!important;letter-spacing:.02em!important}
html body #s8career.gcOn .gcCh{gap:4px!important}
html body #s8career.gcOn .gcRow{height:clamp(38px,5.6vh,52px)!important;padding:0 16px 0 18px!important;background:#ffffff0d!important;box-shadow:inset 3px 0 0 #ffffff40!important;color:#fff!important;font:italic 700 clamp(15px,2.4vh,22px) var(--cd)!important;letter-spacing:.05em!important;text-transform:uppercase!important;white-space:nowrap;text-shadow:none!important;transition:background .12s,padding .15s!important}
html body #s8career.gcOn .gcRow:hover{background:#ffffff1c!important}
html body #s8career.gcOn .gcRow.on{background:var(--FB)!important;color:var(--FT)!important;box-shadow:inset 6px 0 0 var(--AB)!important;padding-left:24px!important}
html body #s8career.gcOn .gcRow.on .mi{transform:none!important;color:var(--FT)}
html body #s8career.gcOn .gcRow em{font:italic 700 .6em var(--cd)!important;letter-spacing:.14em!important;color:#ffffff80!important}
html body #s8career.gcOn .gcRow.on em{color:var(--FT)!important;opacity:.7}
html body #s8career.gcOn .gcRow.on::after,html body #s8career.gcOn .gcO.on::after{display:none!important}
html body #s8career.gcOn .gcO{background:#ffffff0d!important;box-shadow:inset 3px 0 0 #ffffff40!important}
html body #s8career.gcOn .gcO.on{background:var(--FB)!important;box-shadow:inset 6px 0 0 var(--AB)!important}
html body #s8career.gcOn .gcO.on b,html body #s8career.gcOn .gcO.on em,html body #s8career.gcOn .gcO.on small,html body #s8career.gcOn .gcO.on .pz u{color:var(--FT)!important}
html body #s8career.gcOn .gcO b{font:italic 700 clamp(16px,2.5vh,21px) var(--cd)!important;text-transform:uppercase!important;letter-spacing:.03em!important}
html body #s8career.gcOn .gcO em{color:var(--A2)!important}
html body #s8career.gcOn .gcTier,html body #s8career.gcOn .gcCarI,html body #s8career.gcOn .gcBox{background:#000000c0!important;box-shadow:inset 0 3px 0 #ffffff26!important;border:0!important}
html body #s8career.gcOn .gcTier{top:11vh!important;left:3.4vw!important}html body #s8career.gcOn .gcCarI{left:3.4vw!important}
html body #s8career.gcOn .gcTier b,html body #s8career.gcOn .gcCarI b{font:italic 800 clamp(15px,2.4vh,20px) var(--cd)!important;text-transform:uppercase!important;letter-spacing:.04em!important}
html body #s8career.gcOn .gcTier .bar i{background:var(--A)!important;box-shadow:none!important}
html body #s8career.gcOn .gcCarI .cd i u{background:var(--FB)!important}
html body #s8career.gcOn .gcBox{box-shadow:inset 0 3px 0 var(--A)!important}
html body #s8career.gcOn .gcBox b,html body #s8career.gcOn .gcBub b{font:italic 800 clamp(16px,2.6vh,22px) var(--cd)!important;text-transform:uppercase!important;color:var(--A2)!important;letter-spacing:.04em!important}
html body #s8career.gcOn .gcBub{background:#000000d8!important;box-shadow:inset 3px 0 0 var(--A)!important}
html body #s8career.gcOn .gcBub::after{background:#000000d8!important;box-shadow:none!important}

/* ===== ROUND 46 palettes, from PS3 racing games. Neon (Juiced 2: black, hot pink, electric cyan) is the default; Silver (GT5: graphite, silver focus, GT red); Yellow (Burnout Paradise: black and taxi yellow) ===== */
:root,body.th-neon{--A:#ff2d78;--A2:#45e4ff;--FB:linear-gradient(90deg,#ff2d78,#ff4f5e);--FT:#ffffff;--AB:#45e4ff;--TINT:linear-gradient(0deg,#0e0318f2 0%,#1c063470 34%,#0000 66%),linear-gradient(90deg,#14052a90,#0000 50%)}
body.th-silver{--A:#e3062c;--A2:#c9d1db;--FB:linear-gradient(180deg,#ffffff,#d5dae1);--FT:#0b0d10;--AB:#e3062c;--TINT:linear-gradient(0deg,#05080cf0 0%,#0a101860 34%,#0000 66%)}
body.th-yellow{--A:#ffd200;--A2:#ffd200;--FB:#ffd200;--FT:#0a0a0a;--AB:#0a0a0a;--TINT:linear-gradient(0deg,#070604f0 0%,#0a080460 34%,#0000 66%)}
html body #pxBar .pxlg i,html body #px.v2 .pxcar small{color:var(--A)!important}
html body #px.v2 .pxk .tx i,html body #pxBar .pxcl>div:first-child b{color:var(--A2)!important}
html body #px.v2 .pxk.on .tx i{color:var(--A)!important}
html body .gtTw .r.me b,html body .gtTw .r.me span{background:var(--FB)!important;color:var(--FT)!important}
html body #px.v2 .pxk:not(.on) .sh{background:linear-gradient(0deg,#000000f8 0%,#000000c0 45%,color-mix(in srgb,var(--A) 12%,#000000a0) 100%)!important}
html body #px.v2 .pxk:not(.on){box-shadow:inset 0 3px 0 color-mix(in srgb,var(--A) 55%,transparent),0 10px 30px #0009!important}
`;css.textContent+=`
/* ---- one top bar on every screen (Hakan: the tab at the top stays the same); the screens' own headers keep their space but are not drawn ---- */
#pxBar{position:fixed;left:3.4vw;right:3.4vw;top:3.2vh;height:5.6vh;z-index:9000;display:none;align-items:center;gap:20px;border-bottom:1px solid #ffffff40;padding-bottom:1.6vh;color:#fff;font-family:var(--gt,"Inter","Segoe UI",Arial,sans-serif);pointer-events:none}
#pxBar::after{content:"";position:absolute;left:0;bottom:-1px;width:90px;height:3px;background:#ff9d4d}
body.pxOn #pxBar{display:flex}
#pxBar .pxlg{font:italic 900 clamp(20px,3.6vh,34px) var(--gt);letter-spacing:.08em}#pxBar .pxlg i{color:#ff9d4d}
#pxBar .pxdv{pointer-events:auto;display:flex;align-items:center;gap:10px;padding:6px 16px;border-radius:30px;background:linear-gradient(180deg,#ffffff30,#ffffff0c 50%,#00000028);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ffffff22;font:600 clamp(11px,1.7vh,14px) var(--gt);letter-spacing:.14em;text-transform:uppercase;color:#f0f0f0;cursor:pointer}
#pxBar .pxdv small{opacity:.65;letter-spacing:.1em}#pxBar .pxdv:hover{box-shadow:inset 0 1px 0 #fff,0 0 0 1px #fff,0 0 18px #ffa24d}
#pxBar .pxsc{font:300 clamp(15px,2.6vh,24px) var(--gt);letter-spacing:.3em;text-transform:uppercase;padding-left:20px;border-left:1px solid #ffffff40;text-shadow:0 2px 10px #000a}
#pxBar .pxcl{margin-left:auto;display:flex;align-items:center;gap:26px;font:300 clamp(15px,2.6vh,24px) var(--gt);letter-spacing:.08em}
#pxBar .pxcl b{font-weight:600;color:#ffd9b0}#pxBar .pxcl small{display:block;font-size:.5em;letter-spacing:.28em;opacity:.65;text-align:right}
body.pxOn .hdr,body.pxOn #gtBar,body.pxOn #menu .menuTop{visibility:hidden!important}
body.pxOn #s8career .crbox,body.pxOn #s8show .crbox,body.pxOn .crbox{display:none!important}
body.pxOn #ptOptions h2{display:none!important}body.pxOn #ptOptions{padding-top:9vh!important;box-sizing:border-box!important}
#tutOffer{display:none!important}

body.studio #c{visibility:visible!important}
#px .pxcap{position:absolute;right:3.4vw;bottom:9vh;text-align:right;text-shadow:0 2px 18px #000c}
#px .pxcap small{display:block;font:700 11px var(--gt);letter-spacing:.3em;color:#ffb878}
#px .pxcap b{display:block;font:300 clamp(22px,4vh,40px) var(--gt);letter-spacing:.04em;text-transform:uppercase}
#px .pxcap p{margin:.6vh 0 0;font:300 clamp(12px,1.9vh,16px) var(--gt);color:#c9ccd1}

/* ---- garage and brand grids: navy glass cards ---- */
body .gc,body .mk{border-radius:16px!important;background:linear-gradient(180deg,#ffffff1e,#ffffff08 42%,#00000030),#14161aeb!important;box-shadow:inset 0 1px 0 #ffffff48,0 0 0 1px #ffffff1c,0 8px 22px #0007!important;border:0!important;overflow:hidden;transition:transform .15s,box-shadow .15s}
body .gc:hover,body .mk:hover{transform:translateY(-3px);box-shadow:inset 0 1px 0 #fff,0 0 0 2px #f4f4f4,0 0 26px #ff9a3ca0,0 12px 28px #000a!important}
body .gc.sel{box-shadow:inset 0 1px 0 #fff,0 0 0 2px #fff,0 0 30px #ffa24d!important}
body .gc .th{background:radial-gradient(ellipse at 50% 85%,#5a5f68,#22252b 72%)!important;border-radius:12px!important}
body .gc.lock{opacity:.85}

/* ---- race HUD: navy glass pills with a white top highlight ---- */
body .gtP .pb,body .gtBadge b,body .gtTw .r b,body .gtTw .r span,body .gtRiv{background:linear-gradient(180deg,#ffffff26,#ffffff08 48%,#00000030 52%,#ffffff10),#14161aeb!important;box-shadow:inset 0 1px 0 #ffffff48,0 2px 8px #0007!important}
body .gtP .pb,body .gtBadge b{border-radius:8px!important}
body .gtTw .r b{border-radius:7px 0 0 7px!important}body .gtTw .r span{border-radius:0 7px 7px 0!important}
body .gtTw .r.me b,body .gtTw .r.me span{background:linear-gradient(180deg,#ffffff,#d8e8fa 48%,#b4d0f0 52%,#e2eefb)!important;color:#14100c!important;box-shadow:inset 0 1px 0 #fff,0 0 16px #ffa24d80!important}
body .gtTw .r em{border-radius:6px!important;background:linear-gradient(180deg,#f0655b,#c81e1a 50%,#a01510)!important;box-shadow:inset 0 1px 0 #ffffff70!important}
body .gtP .pc small.fl{background:linear-gradient(180deg,#e0605a,#a01510)!important;border-radius:5px!important}
body .gtMir{border:0!important;border-radius:0 0 14px 14px!important;overflow:hidden;box-shadow:0 0 0 2px #ffffff40 inset,0 6px 18px #000a!important}
body .gtRiv::after{border-top-color:#0b1c38!important}
body .h8spd{background:linear-gradient(180deg,#ffffff1a,#ffffff06 48%,#00000030 52%,#ffffff0c),#14161ae6!important;border:0!important;border-radius:16px!important;box-shadow:inset 0 1px 0 #ffffff48,0 0 0 1px #ffffff1c,0 8px 24px #000a!important}
body .gtTw .r.fl b{background:#06101fe6!important}

/* ---- settings and the other full screens ---- */
body #ptOptions{background:radial-gradient(120% 100% at 50% 30%,#2a2c31,#0a0b0d 75%)!important}
body #ptOptions>div,body #ptOptions .w,body #ptOptions section{background:linear-gradient(180deg,#ffffff16,#ffffff05 40%,#00000030),#14161af0!important;border:0!important;border-radius:16px!important;box-shadow:inset 0 1px 0 #ffffff48,0 0 0 1px #ffffff20,0 30px 80px #000c!important}
body #ptOptions h2{background:none!important;font:300 22px var(--gt)!important;letter-spacing:.2em!important;text-transform:uppercase;color:#fff!important;border:0!important;box-shadow:none!important}

/* ---- one PS3 palette for every screen: the game's own colour variables are re-pointed (navy glass, white highlights, azure selection) ---- */
:root{--bg:#0a0b0d;--pn:#14161a;--pn2:#1c1f24;--ln:#2c2f35;--ln2:#474b53;--tx:#f2f3f5;--dim:#9ca1a9;--ac:#f4f4f4;--ac2:#ffd98a;
 --gx:linear-gradient(180deg,#ffffff26 0%,#ffffff0a 48%,#00000026 52%,#ffffff10 100%),#16181cec;--gxhi:inset 0 1px 0 #ffffff50;--gxp:linear-gradient(180deg,#23262be8,#0e0f12f2);--gxl:#ffffff30;--gxd:#c9ccd1;
 --gxb:linear-gradient(180deg,#ffffff24,#ffffff0a 48%,#00000028 52%,#ffffff12);
 --gxa:linear-gradient(180deg,#ffb878 0%,#f0791f 48%,#d85f0c 52%,#5ea4ee 100%);--gxaS:inset 0 1px 0 #ffffffc0,inset 0 -1px 0 #0a2a5a66,0 0 22px #ff9a3c90;
 --ps-b1:#ffb878;--ps-b2:#f0791f;--ps-b3:#d85f0c}

body #pause{background:radial-gradient(120% 100% at 50% 40%,#0c2a5299,#08090be6)!important;backdrop-filter:blur(6px)}
body #pause .w{background:linear-gradient(180deg,#ffffff18,#ffffff06 40%,#00000030)!important;border:0!important;border-radius:18px!important;box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ffffff24,0 30px 80px #000c,0 0 60px #a8501040!important}
body #pause .w .tb{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;text-align:center!important;padding:22px 20px 6px!important;font:300 clamp(22px,3.6vh,32px) var(--gt)!important;letter-spacing:.3em!important;text-transform:uppercase!important;color:#fff!important;text-shadow:0 0 24px #ff9a3c}
body #pause .w .b{padding:10px 26px 26px!important}
body #pause .w .b button{background:none!important;box-shadow:none!important;border:0!important;border-radius:30px!important;height:clamp(40px,6.2vh,56px)!important;padding:0 22px!important;margin:3px 0!important;text-align:left!important;font:300 clamp(16px,2.6vh,23px) var(--gt)!important;letter-spacing:.05em!important;color:#e6e8eb!important;text-transform:none!important;transition:background .15s,transform .15s,color .15s}
body #pause .w .b button:hover,body #pause .w .b button:focus{color:#14100c!important;font-weight:600!important;transform:translateX(8px);background:linear-gradient(180deg,#fff,#e4e7eb 48%,#c4c9d0 52%,#eceef1)!important;box-shadow:inset 0 1px 0 #fff,0 0 28px #ffa24d90!important}

/* ---- the main menu: a PS3 cross bar (categories across, their items down) with the current car as the hero card ---- */
html body:after{background:none!important;box-shadow:inset 0 0 140px #0007!important}
body.ps3m #menu #gxTop,body.ps3m #menu #gxBot,body.ps3m #menu #gxShade,body.ps3m #menu .gxpad,body.ps3m #menu .mfoot{display:none!important}
#px{position:absolute;inset:0;z-index:4;color:#fff;font-family:var(--gt,"Inter","Segoe UI",Arial,sans-serif);-webkit-font-smoothing:antialiased;user-select:none;overflow:hidden;
 background:linear-gradient(90deg,#08090bd0 0%,#08090b80 30%,#08090b00 55%),linear-gradient(180deg,#08090bd9 0%,#08090b30 22%,#08090b00 45%,#08090b50 75%,#08090bf2 100%)}
#px canvas.wv{display:none}
#px .pxtop{position:absolute;left:3.4vw;right:3.4vw;top:3.2vh;height:5.6vh;display:flex;align-items:center;gap:20px;border-bottom:1px solid #ffffff40;padding-bottom:1.6vh}
#px .pxlg{font:italic 900 clamp(20px,3.6vh,34px) var(--gt);letter-spacing:.08em}#px .pxlg i{color:#ff9d4d}
#px .pxdv{display:flex;align-items:center;gap:10px;padding:6px 16px;border-radius:30px;background:linear-gradient(180deg,#ffffff30,#ffffff0c 50%,#00000028);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ffffff22;font:600 clamp(11px,1.7vh,14px) var(--gt);letter-spacing:.14em;text-transform:uppercase;color:#e3f0ff;cursor:pointer}
#px .pxdv small{opacity:.65;letter-spacing:.1em}#px .pxdv:hover{box-shadow:inset 0 1px 0 #fff,0 0 0 1px #fff,0 0 18px #ffa24d}
#px .pxcl{margin-left:auto;display:flex;align-items:center;gap:26px;font:300 clamp(15px,2.6vh,24px) var(--gt);letter-spacing:.08em}
#px .pxcl b{font-weight:600;color:#ffd9b0}#px .pxcl small{display:block;font-size:.5em;letter-spacing:.28em;opacity:.65;text-align:right}
#px .pxtrk{position:absolute;left:0;top:17vh;height:20vh;width:100%;transition:transform .34s cubic-bezier(.2,.7,.2,1)}
#px .pxc{position:absolute;top:0;width:12vw;display:flex;flex-direction:column;align-items:center;gap:1.4vh;cursor:pointer;opacity:.55;transition:opacity .25s,transform .25s}
#px .pxc.on{opacity:1}
#px .pxic{display:grid;place-items:center;width:clamp(54px,9vh,84px);aspect-ratio:1;border-radius:22%;background:linear-gradient(180deg,#ffffff3a,#ffffff10 50%,#00000030);box-shadow:inset 0 1px 0 #ffffff66,0 0 0 1px #ffffff2e,0 8px 22px #0009;transition:transform .25s,box-shadow .25s}
#px .pxc.on .pxic{transform:scale(1.28);background:linear-gradient(180deg,#ffffff80,#ffb87855 50%,#d85f0c88);box-shadow:inset 0 1px 0 #fff,0 0 0 2px #fff,0 0 40px #ff9a3c,0 10px 28px #000b}
#px .pxic svg{width:50%;height:50%;stroke-width:1.6}
#px .pxc b{margin-top:.8vh;font:600 clamp(10px,1.6vh,14px) var(--gt);letter-spacing:.22em;text-transform:uppercase;text-shadow:0 2px 10px #000b;white-space:nowrap}
#px .pxc.on b{font-size:clamp(13px,2.2vh,19px);letter-spacing:.2em}
#px .pxc small{margin-top:-.8vh;font:600 clamp(9px,1.4vh,12px) var(--gt);letter-spacing:.2em;color:#ffb878;opacity:0;transition:opacity .25s}#px .pxc.on small{opacity:1}
#px .pxls{position:absolute;left:3.4vw;top:49vh;width:30vw;min-width:340px;display:flex;flex-direction:column;gap:.7vh}
#px .pxi{display:flex;align-items:center;gap:14px;height:clamp(42px,6.8vh,62px);padding:0 22px;border-radius:40px;cursor:pointer;color:#e6e8eb;font:300 clamp(17px,2.9vh,27px) var(--gt);letter-spacing:.04em;transition:background .15s,color .15s,transform .15s,box-shadow .15s;background:linear-gradient(180deg,#ffffff14,#ffffff04 50%,#00000020);box-shadow:inset 0 1px 0 #ffffff22}
#px .pxi::before{content:"";width:9px;height:9px;border-radius:50%;background:#ffffff66;flex:none}
#px .pxi em{margin-left:auto;font:700 11px var(--gt);font-style:normal;letter-spacing:.18em;color:#c9a37a}
#px .pxi.lock{opacity:.4}
#px .pxi.on{color:#14100c;font-weight:600;transform:translateX(12px);background:linear-gradient(180deg,#ffffff,#e4e7eb 48%,#c4c9d0 52%,#eceef1);box-shadow:inset 0 1px 0 #fff,0 0 34px #ffa24da0,0 8px 20px #0008}
#px .pxi.on::before{background:#e0701a}#px .pxi.on em{color:#a85010}
#px .pxcard{position:absolute;right:3.4vw;top:44vh;width:min(36vw,520px);padding:2.2vh 2vw 2.4vh;border-radius:22px;background:linear-gradient(180deg,#ffffff24,#ffffff08 40%,#00000030),#14161aeb;box-shadow:inset 0 1px 0 #ffffff55,0 0 0 1px #ffffff26,0 26px 70px #000c,0 0 50px #a8501040;backdrop-filter:blur(8px)}
#px .pxcard small{display:block;font:700 11px var(--gt);letter-spacing:.26em;color:#ffb878}
#px .pxcard canvas{display:block;width:100%;aspect-ratio:1.68;margin:1vh 0;border-radius:12px;background:radial-gradient(ellipse at 50% 85%,#5a5f68,#22252b 70%)}
#px .pxcard b{display:block;font:300 clamp(18px,3.2vh,30px) var(--gt);letter-spacing:.04em}
#px .pxcard p{margin:.8vh 0 0;font:300 clamp(12px,1.9vh,16px)/1.55 var(--gt);color:#c9ccd1}
#px .pxft{position:absolute;left:0;right:0;bottom:3.2vh;display:flex;gap:28px;justify-content:center;font-size:12px;color:#c9ccd1;letter-spacing:.08em}
#px .pxft b{display:inline-block;min-width:22px;padding:2px 8px;margin-right:7px;border-radius:5px;background:#ffffff22;color:#fff;font-weight:700;text-align:center}
body.ps3m #menu #tutOffer{left:36vw!important;right:auto!important;bottom:9vh!important;max-width:22vw;z-index:6;border-radius:14px!important;background:linear-gradient(180deg,#ffffff1a,#ffffff06 40%,#00000030),#14161aeb!important;box-shadow:inset 0 1px 0 #ffffff44,0 0 0 1px #ffffff22,0 14px 40px #000a!important}
`;document.head.appendChild(css);

/* the PS3 wave: slow glowing ribbons, drawn at half size; stops itself when gone() says so */
function wave(cv,gone,fps){const g=cv.getContext('2d');const sz=()=>{cv.width=Math.max(2,innerWidth>>1);cv.height=Math.max(2,innerHeight>>1)};sz();let raf=0,last=0;const t0=performance.now();
 const loop=now=>{if(gone()){return}raf=requestAnimationFrame(loop);if(fps&&now-last<1000/fps)return;last=now;if(cv.width!==Math.max(2,innerWidth>>1))sz();const t=(now-t0)/1000,W=cv.width,H=cv.height;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(let k=0;k<5;k++){g.beginPath();const a=H*(.18+.09*k),ph=t*(.28+.07*k)+k*1.7;for(let x=0;x<=W;x+=8){const y=H*.62+Math.sin(x/W*5.2+ph)*a*.55+Math.sin(x/W*2.1-ph*.7)*a*.4;x?g.lineTo(x,y):g.moveTo(x,y)}
   g.lineTo(W,H);g.lineTo(0,H);g.closePath();const gr=g.createLinearGradient(0,H*.3,0,H);gr.addColorStop(0,'rgba(120,180,255,'+(.05+.015*k)+')');gr.addColorStop(1,'rgba(20,60,140,0)');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(190,225,255,'+(.10+.03*k)+')';g.lineWidth=1.2;g.stroke()}g.globalCompositeOperation='source-over'};
 raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf)}
const ROWS=['ABCDEFGHIJ','KLMNOPQRST','UVWXYZ0123','456789-\'._'];
let live=null;
const lic=n=>{let h=7;for(const ch of n)h=(h*131+ch.charCodeAt(0))>>>0;return String(10000000+(h%89999999))};
const clean=v=>v.replace(/[^A-Za-z0-9 \-'._]/g,'').replace(/\s+/g,' ');
const valid=v=>{const t=v.trim();return t.length>=3&&/[A-Za-z]/.test(t)};

P.registerDriver=(done,opt)=>{if(live)return;opt=opt||{};const cur=(P.SV().name||'').trim();let name=opt.rename?cur:'';let nav=0,r=0,c=0,phase='edit',cf=1,raf=0,err='';
 const o=document.createElement('div');o.id='ps3Reg';
 o.innerHTML='<canvas class="wv"></canvas><div class="hd"><b>POLY GT</b><span>'+(opt.rename?'Edit driver':'Driver registration')+'</span><i>Step 1 of 1</i></div>'+
  '<div class="col"><div class="ttl">'+(opt.rename?'CHANGE YOUR NAME':'WHAT SHOULD WE CALL YOU?')+'</div><div class="sub">Your name goes on your driver licence and is the name the whole career, the results and the leaderboards use.</div>'+
  '<div class="lic"><div class="t"><b>POLY GT</b><span>DRIVER LICENCE</span></div><div class="nm"></div><div class="bar"></div><div class="ft"><span class="no"></span><span>CLASS ROOKIE</span></div></div></div>'+
  '<div class="col"><div class="kb"></div><div class="err"></div></div>'+
  '<div class="ft2"><span><b>\u2190\u2191\u2193\u2192</b>Move</span><span><b>Enter</b>Select</span><span><b>Backspace</b>Delete</span><span>'+(opt.rename?'<b>Esc</b>Cancel':'You can also just type')+'</span></div>'+
  '<div id="ps3Cf"><div class="bx"><h3>Is this your name?</h3><div class="n"></div><p>This name is printed on your licence and used for your whole career. Think of it as your driver name for good.</p><div class="bt"><div class="k" data-c="1">YES, THAT\u2019S ME</div><div class="k" data-c="0">CHANGE IT</div></div></div></div>';
 document.body.appendChild(o);live=o;
 const kb=o.querySelector('.kb'),nmE=o.querySelector('.nm'),noE=o.querySelector('.no'),errE=o.querySelector('.err'),cfE=o.querySelector('#ps3Cf');
 const cells=[];ROWS.forEach((s,ri)=>{cells[ri]=[];for(let i=0;i<s.length;i++){const d=document.createElement('div');d.className='k';d.textContent=s[i];d.dataset.k=s[i];kb.appendChild(d);cells[ri].push({e:d,col:i,span:1})}});
 {const row=[];[['SPACE','w4',4,' '],['DELETE','w3 act',3,'DEL'],['CONFIRM','w3 act',3,'OK']].forEach(([t,cl,sp,v],i)=>{const d=document.createElement('div');d.className='k '+cl;if(t==='SPACE')d.className='k w4 act';d.textContent=t;d.dataset.k=v;kb.appendChild(d);row.push({e:d,col:[0,4,7][i],span:sp})});cells.push(row)}
 const at=(ri,col)=>{const row=cells[ri];for(const q of row)if(col>=q.col&&col<q.col+q.span)return q;return row[row.length-1]};
 const paint=()=>{const t=name;nmE.innerHTML=(t.replace(/&/g,'&amp;').replace(/</g,'&lt;')||'<span style="opacity:.35">YOUR NAME</span>')+'<u></u>';noE.textContent='No. '+(t.trim()?lic(t.trim()):'--------');errE.textContent=err;
  const ok=cells[4][2].e;ok.classList.toggle('dim',!valid(name));for(const rw of cells)for(const q of rw)q.e.classList.remove('on');const q=at(r,c);if(phase==='edit')q.e.classList.add('on');
  cfE.classList.toggle('on',phase==='cf');cfE.querySelector('.n').textContent=name.trim();cfE.querySelectorAll('.k').forEach(k=>k.classList.toggle('on',+k.dataset.c===cf))};
 const sfx=n=>{try{P.sfx&&P.sfx(n)}catch(e){}};
 const add=ch=>{if(name.length>=12){err='12 characters at most';sfx('back');paint();return}err='';
  if(ch===' '&&(!name||name.endsWith(' '))){paint();return}
  if(/[A-Z]/.test(ch)&&name&&!name.endsWith(' ')&&!name.endsWith('-')&&!name.endsWith("'"))ch=ch.toLowerCase();name+=ch;sfx('move');paint()};
 const del=()=>{name=name.slice(0,-1);err='';sfx('move');paint()};
 const ask=()=>{if(!valid(name)){err='Use at least 3 characters, with at least one letter';sfx('back');paint();return}name=name.trim();phase='cf';cf=1;sfx('select');paint()};
 const press=v=>{if(v==='DEL')del();else if(v==='OK')ask();else add(v)};
 const finish=ok=>{window.removeEventListener('keydown',kd,true);if(ok){const sv=P.SV();sv.name=name.trim().slice(0,12);sv.lic={no:lic(sv.name),date:Date.now()};sv.askedName=1;P.save();sfx('select');try{done&&done(sv.name)}catch(e){console.warn(e)}}
  o.classList.add('out');document.body.classList.remove('gxAsking');setTimeout(()=>{o.remove();live=null},450)};
 const kd=e=>{const k=e.code,tg=e.target;if(tg&&tg.tagName==='INPUT')return;e.stopImmediatePropagation();e.preventDefault();
  if(phase==='cf'){if(k==='ArrowLeft'||k==='ArrowRight'||k==='KeyA'||k==='KeyD'){cf=cf?0:1;sfx('move');paint}else if(k==='Enter'||k==='NumpadEnter'||k==='Space'){if(cf)finish(true);else{phase='edit';sfx('back');paint()}}else if(k==='Escape'||k==='Backspace'){phase='edit';sfx('back')}paint();return}
  if(k==='ArrowLeft'||k==='ArrowRight'||k==='ArrowUp'||k==='ArrowDown')nav=1;
  if(k==='ArrowLeft'){c=(c+9)%10;if(r===4)c=at(4,c).col;sfx('move')}else if(k==='ArrowRight'){const q=at(r,c);c=(q.col+q.span)%10;sfx('move')}
  else if(k==='ArrowUp'){r=(r+4)%5;sfx('move')}else if(k==='ArrowDown'){r=(r+1)%5;sfx('move')}
  else if(k==='Backspace'){del();return}
  else if(k==='Enter'||k==='NumpadEnter'){if(!nav)ask();else press(at(r,c).e.dataset.k);return}
  else if(k==='Escape'){if(opt.rename)finish(false);return}
  else if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey){const ch=e.key;if(/[A-Za-z0-9\-'._]/.test(ch)||ch===' '){nav=0;add(ch.length===1&&/[a-z]/.test(ch)?(name&&!name.endsWith(' ')?ch:ch.toUpperCase()):ch)}return}
  paint()};
 window.addEventListener('keydown',kd,true);
 kb.addEventListener('click',e=>{const t=e.target.closest('.k');if(!t)return;for(let ri=0;ri<cells.length;ri++)for(const q of cells[ri])if(q.e===t){r=ri;c=q.col}press(t.dataset.k)});
 cfE.addEventListener('click',e=>{const t=e.target.closest('.k');if(!t)return;if(+t.dataset.c)finish(true);else{phase='edit';sfx('back');paint()}});
 const stopWave=wave(o.querySelector('canvas'),()=>!o.isConnected);
 document.body.classList.add('gxAsking');requestAnimationFrame(()=>o.classList.add('on'));paint();
 return o};

/* ---- the shared top bar ---- */
{const $=id=>document.getElementById(id),fmt=n=>Number(n||0).toLocaleString('en-US')+' Cr.';let bar=null,last='';
 const mk=()=>{if(bar||!document.body)return;bar=document.createElement('div');bar.id='pxBar';bar.innerHTML='<div class="pxlg"><b>POLY</b><i>GT</i></div><div class="pxdv" id="pxDv"></div><div class="pxsc" id="pxSc" style="display:none"></div><div class="pxcl"><div><small>CREDITS</small><b id="pxCr"></b></div><div><small id="pxDt"></small><span id="pxTm"></span></div></div>';document.body.appendChild(bar);
  $('pxDv').onclick=()=>{if(typeof scr!=='undefined'&&scr==='menu'&&P.registerDriver)P.registerDriver(()=>{},{rename:1})}};
 const TITLES={ptOptions:'Settings',s8res:'Results',s8quick:'Quick Play',s8cards:'Choose a mode',s8pick:'Choose a car',s8setup:'Race setup',s8rally:'Rally'};
 const tick=()=>{try{mk();if(!bar)return;const on=typeof scr!=='undefined'&&scr!=='game'&&scr!=='pause'&&P.bootDone&&!document.body.classList.contains('ptTitle')&&!document.body.classList.contains('gxAsking')&&!document.getElementById('ps3Reg');document.body.classList.toggle('pxOn',!!on);if(!on)return;
  const sv=P.SV(),n=(sv.name||'').trim();const dv=$('pxDv');const h=(n||'New driver')+(sv.lic?'|'+sv.lic.no:'');if(dv.dataset.h!==h){dv.dataset.h=h;dv.innerHTML=(n||'New driver')+(sv.lic?'<small>No. '+sv.lic.no+'</small>':'')}
  $('pxCr').textContent=fmt(sv.cr);const d=new Date();$('pxDt').textContent=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).replace(/,/g,'').toUpperCase();$('pxTm').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  let t='';if(scr==='menu')t='';else if(scr==='s8show')t=(P.SR&&P.SR.kind==='brand')?'Brand Central':'Garage';else if(scr==='s8career')t='Career';else if(TITLES[scr])t=TITLES[scr];else{const h2=document.querySelector('#'+scr+' .hdr h2');t=h2?h2.textContent.replace(/\s+/g,' ').trim():''}
  const sc=$('pxSc');if(t!==last){last=t;sc.textContent=t;sc.style.display=t?'':'none'}}catch(e){}};
 setInterval(tick,400);tick()}
/* ---- colour themes (round 46) ---- */
{const TH=['neon','silver','yellow'],NM={neon:'Neon',silver:'Silver',yellow:'Yellow'};let cur='neon';try{cur=localStorage.getItem('pt-theme')||'neon'}catch(e){}if(!TH.includes(cur))cur='neon';
 const ap=()=>{if(!document.body)return setTimeout(ap,50);TH.forEach(t=>document.body.classList.toggle('th-'+t,t===cur))};ap();
 P.themeName=()=>NM[cur];P.themeSet=t=>{if(!TH.includes(t))return;cur=t;try{localStorage.setItem('pt-theme',t)}catch(e){}ap()};P.themeNext=()=>P.themeSet(TH[(TH.indexOf(cur)+1)%TH.length])}
/* ---- main menu, round 45 (Hakan: bring the old 3D scenes back, the buttons have to be good): the rendered race scenes run behind it with a slow camera drift,
   the categories are picture cards along the bottom and the focused one opens up to show what it holds. Every action still calls the game's own (hidden) buttons ---- */
{const $=id=>document.getElementById(id),sfx=n=>{try{P.sfx&&P.sfx(n)}catch(e){}};
 let M=null,ci=0,ii=0,cats=[],built=false;
 const DESC={career:'Your own racing career. Vince books the races, Nina keeps the car alive, and the winnings buy the next one.',quick:'Every mode just for fun: races, Time Trial, Versus and Elimination. Pays no credits.',garage:'Your cars, their paint and their tuning.',brand:'Every maker, every new car, and what it costs.',driver:'The name on your licence. It is the name the whole career and the results use.',set:'Controls, graphics and sound.',log:'What changed in each version of the game.'};
 const shots=()=>{const a=[];(P.MENU_SCENES||[]).forEach((x,k)=>{const v=P.menuShotCached&&P.menuShotCached(k);if(v)a.push(v)});(P.MENU_LOC||[]).forEach(k=>{const v=P.locShotCached&&P.locShotCached(k,'m');if(v)a.push(v)});return a};
 const build=()=>{const menu=$('menu'),dock=$('gxDock'),drop=$('gxDrop');if(!menu||!dock||built)return;const old=[...dock.querySelectorAll('.gxm')];if(!old.length)return;built=true;
  const NM={career:'Career',quick:'Quick Play',garage:'Garage',brand:'Brand Central'},GO={career:'Enter career',garage:'Open garage',brand:'Browse brands'};
  cats=old.map((b,i)=>({k:b.dataset.k||'t'+i,n:NM[b.dataset.k]||(b.querySelector('b')?b.querySelector('b').textContent:'').replace(/NEW$/,'').trim(),old:b,items:()=>[{l:GO[b.dataset.k]||'Open',go:()=>b.click()}]}));
  const qi=cats.findIndex(c=>c.k==='quick');if(qi>=0)cats[qi].items=()=>[...drop.querySelectorAll('.gxi')].map(e=>({l:e.querySelector('span')?e.querySelector('span').textContent:e.textContent,lock:e.classList.contains('lock'),go:()=>e.click()}));
  cats.push({k:'driver',n:'Driver',items:()=>[{l:'Change driver name',go:()=>{P.registerDriver&&P.registerDriver(()=>{try{P.menuStats&&P.menuStats()}catch(e){}car()},{rename:1})}}]});
  cats.push({k:'set',n:'Settings',items:()=>[{l:'Open settings',go:()=>$('gxSet').click()},{l:'Colours: '+P.themeName(),go:()=>{P.themeNext();draw()}}]});
  cats.push({k:'log',n:'Update log',items:()=>[{l:'What is new',go:()=>$('gxLog').click()}]});
  M=document.createElement('div');M.id='px';M.className='v2';
  M.innerHTML='<div class="pxcar"><small>Current car</small><b></b><span></span></div><div class="pxrow"></div>'+
   '<div class="pxft"><span><b>\u25c0 \u25b6</b>Category</span><span><b>\u25b2 \u25bc</b>Choose</span><span><b>Enter</b>Select</span></div>';
  menu.insertBefore(M,menu.firstChild.nextSibling);document.body.classList.add('ps3m');
  const row=M.querySelector('.pxrow');
  cats.forEach((c,i)=>{const e=document.createElement('div');e.className='pxk';e.innerHTML='<canvas width="480" height="400"></canvas><div class="sh"></div><div class="tx"><i>'+String(i+1).padStart(2,'0')+'</i><b>'+c.n+'</b><p>'+(DESC[c.k]||'')+'</p><div class="its"></div></div>';
   e.onmouseenter=()=>{if(i!==ci)focus(i)};e.addEventListener('click',ev=>{if(ev.target.closest('.pxi'))return;if(i!==ci)focus(i);else run()});row.appendChild(e);c.e=e;c.cv=e.querySelector('canvas')});
  const pics=()=>{if(!M.isConnected)return;const s=shots();let miss=false;cats.forEach((c,i)=>{if(c.pic)return;if(!s.length){miss=true;return}const src=s[(i*2+1)%s.length],cv=c.cv,g=cv.getContext('2d'),k=Math.max(cv.width/src.width,cv.height/src.height),w=src.width*k,h=src.height*k;
    /* each card shows a different part of its scene, so seven cards never look like one picture repeated */const ox=[.5,.3,.7,.45,.6,.35,.55][i%7];g.drawImage(src,(cv.width-w)*ox,(cv.height-h)/2,w,h);c.pic=s.length>i?1:0;if(!c.pic)miss=true});if(miss)setTimeout(pics,2500)};
  pics();car();focus(0,1)};
 const car=()=>{if(!M)return;try{const sv=P.SV(),sl=sv.sel&&sv.sel[0],c=sl&&P.CARS&&P.CARS.find(q=>q.id===sl.id);M.querySelector('.pxcar b').textContent=c?c.name:'';
  M.querySelector('.pxcar span').textContent=c?[(c.cls?'Class '+c.cls:''),sv.stats?sv.stats.races+' races':'',sv.stats?sv.stats.wins+' wins':''].filter(Boolean).join('   /   '):''}catch(e){}};
 const focus=(i,quiet)=>{const ch=i!==ci;ci=i;ii=0;if(!quiet)sfx('move');cats.forEach((c,j)=>{c.e.classList.toggle('on',j===i);if(j===i&&ch){c.e.classList.remove('sw');void c.e.offsetWidth;c.e.classList.add('sw')}});draw()};
 const draw=()=>{if(!M)return;const c=cats[ci],its=c.items(),box=c.e.querySelector('.its');box.innerHTML='';
  its.forEach((it,j)=>{const e=document.createElement('div');e.className='pxi'+(it.lock?' lock':'')+(j===ii?' on':'');e.innerHTML='<span>'+it.l+'</span>'+(it.lock?'<em>Soon</em>':'<em>\u25b6</em>');
   e.onmouseenter=()=>{if(ii!==j){ii=j;sfx('move');draw()}};e.onclick=ev=>{ev.stopPropagation();ii=j;run()};box.appendChild(e)});
  cats.forEach((q,j)=>{if(j!==ci)q.e.querySelector('.its').innerHTML=''})};
 const run=()=>{const its=cats[ci].items(),it=its[ii];if(!it)return;if(it.lock){sfx('back');return}sfx('select');it.go()};
 addEventListener('keydown',e=>{if(!M||typeof scr==='undefined'||scr!=='menu'||document.getElementById('ps3Reg')||document.body.classList.contains('gxAsking'))return;if(e.target&&e.target.tagName==='INPUT')return;const k=e.code;
  const L=k==='ArrowLeft'||k==='KeyA',R=k==='ArrowRight'||k==='KeyD',U=k==='ArrowUp'||k==='KeyW',D_=k==='ArrowDown'||k==='KeyS',E=k==='Enter'||k==='NumpadEnter'||k==='Space';if(!(L||R||U||D_||E))return;
  e.stopImmediatePropagation();e.preventDefault();const n=cats[ci].items().length;
  if(L)focus((ci+cats.length-1)%cats.length);else if(R)focus((ci+1)%cats.length);else if(U){ii=(ii+n-1)%n;sfx('move');draw()}else if(D_){ii=(ii+1)%n;sfx('move');draw()}else run()},true);
 setInterval(()=>{if(built){if(typeof scr!=='undefined'&&scr==='menu'&&M&&M.isConnected)car();return}if(typeof scr!=='undefined'&&P.bootDone)build()},700);
}
})();
