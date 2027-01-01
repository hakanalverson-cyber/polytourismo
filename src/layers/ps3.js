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
/* ===== ROUND 47: one look for every menu. Inspired by PS3-era racing menus: a metal side rail with glossy bars and a blue highlight, framed photo tiles, a dotted map and a thin grid behind, status pills on top ===== */
:root,body{--A:#2a8cf0;--A2:#9ad4ff;--FB:linear-gradient(180deg,#63b6ff 0%,#2a86ea 48%,#1259b8 52%,#2f8ef0 100%);--FT:#fff;--GL:linear-gradient(180deg,#454a54 0%,#22262d 48%,#0d0f13 52%,#262a31 100%)}
html body *:not(canvas):not(svg):not(path):not(circle):not(input[type=range]):not(.pxr):not(.pxr *):not(.av){border-radius:0!important}
/* backdrop: the old rendered scenes, dark, under a dotted map and a grid */
html body #menu #gxBg{display:block!important}
html body #menu #gxBg canvas.on{animation:pxKB 18s cubic-bezier(.25,.6,.3,1) forwards!important;filter:saturate(.7) brightness(.55)}
@keyframes pxKB{from{scale:1.13;translate:-1.6% .6%}to{scale:1.03;translate:0 0}}
html body #menu #gxBg:after{background:linear-gradient(180deg,#02050cb0 0%,#02050cd8 35%,#02050cf0 100%),linear-gradient(90deg,#02050c,#02050c00 40%)!important}
html body #px.v3{background:none!important;font-family:var(--gt)}
html body #px.v3 .pxmap{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(#7fb4ff 0 1.1px,transparent 1.6px);background-size:11px 11px;-webkit-mask-image:radial-gradient(60% 55% at 62% 52%,#000,#0000 88%);mask-image:radial-gradient(60% 55% at 62% 52%,#000,#0000 88%)}
html body #px.v3 .pxgrid{position:absolute;inset:0;background:linear-gradient(90deg,#ffffff14 1px,transparent 1px) 0 0/9.7vw 100%,linear-gradient(0deg,#ffffff14 1px,transparent 1px) 0 0/100% 17vh}
/* side rail */
html body #px.v3 .pxside{position:absolute;left:0;top:0;bottom:0;width:23vw;display:flex}
html body #px.v3 .pxvt{width:3.4vw;background:radial-gradient(#ffffff22 1.2px,transparent 1.8px) 0 0/7px 7px,linear-gradient(90deg,#1a1d23,#0b0c10);display:flex;align-items:center;justify-content:center;border-right:1px solid #ffffff22;writing-mode:vertical-rl;transform:rotate(180deg);font:900 clamp(26px,5.4vh,48px)/1 var(--gt);letter-spacing:.08em;color:#e9eef6}
html body #px.v3 .pxpan{flex:1;display:flex;flex-direction:column;padding:12vh 1.2vw 12vh 1.2vw;background:linear-gradient(180deg,#0c0e12f0,#07080bf5);box-shadow:inset -1px 0 0 #ffffff20,12px 0 30px #0008}
html body #px.v3 .pxpro{display:flex;flex-direction:column;align-items:center;gap:.5vh;margin-bottom:2.4vh;text-align:center}
html body #px.v3 .pxpro .av{width:clamp(70px,13vh,118px);aspect-ratio:1;display:grid;place-items:center;border:2px solid #d9e2ee;background:linear-gradient(180deg,#3b424d,#0b0d11);box-shadow:inset 0 0 18px #000,0 0 0 4px #00000080;color:#9fb4cc}
html body #px.v3 .pxpro .av svg{width:62%;height:62%}
html body #px.v3 .pxpro b{font:800 clamp(16px,2.6vh,22px) var(--gt);letter-spacing:.04em;text-transform:uppercase;color:#fff}
html body #px.v3 .pxpro small{font:600 clamp(10px,1.4vh,12px) var(--gt);letter-spacing:.2em;color:#7f8ba0}
html body #px.v3 .pxbh{font:600 clamp(10px,1.45vh,12px) var(--gt);letter-spacing:.3em;text-transform:uppercase;color:#7f8ba0;margin:0 0 .8vh;text-align:right;padding-right:.4vw}
html body #px.v3 .pxbars{display:flex;flex-direction:column;gap:.7vh}
html body #px.v3 .pxbar{position:relative;display:flex;align-items:center;justify-content:flex-end;gap:12px;height:clamp(36px,6vh,54px);padding:0 1.3vw;background:var(--GL);background-image:linear-gradient(115deg,#ffffff2e 0 34%,#0000 35%),var(--GL);box-shadow:inset 0 1px 0 #ffffff50,inset 0 -1px 0 #000,0 0 0 1px #000a;font:800 clamp(14px,2.3vh,21px) var(--gt);letter-spacing:.02em;text-transform:uppercase;color:#fff;cursor:pointer;overflow:hidden;transition:filter .12s}
html body #px.v3 .pxbar em{font:700 1.3em var(--gt);font-style:normal;opacity:.8}
html body #px.v3 .pxbar:hover{filter:brightness(1.25)}
html body #px.v3 .pxbar.on{background:var(--FB);background-image:linear-gradient(115deg,#ffffff50 0 34%,#0000 35%),var(--FB);box-shadow:inset 0 1px 0 #ffffffd0,0 0 0 1px #000a,0 0 22px #2a8cf099}
html body #px.v3 .pxbar.lock{color:#ffffff70}
html body #px.v3 .pxrd{display:flex;gap:1vw;justify-content:center;margin-top:auto}
html body #px.v3 .pxr{width:clamp(56px,10vh,92px);display:flex;flex-direction:column;align-items:center;gap:.7vh;cursor:pointer}
html body #px.v3 .pxr .ci{width:100%;aspect-ratio:1;display:grid;place-items:center;border-radius:50%!important;background:radial-gradient(circle at 50% 22%,#6a707c,#262a32 55%,#0b0c10);box-shadow:inset 0 1px 0 #ffffff60,0 0 0 2px #000,0 0 0 3px #ffffff30,0 6px 12px #000a;color:#fff;transition:box-shadow .15s}
html body #px.v3 .pxr .ci svg{width:clamp(26px,5vh,44px);height:clamp(26px,5vh,44px)}
html body #px.v3 .pxr small{font:600 clamp(9px,1.3vh,11px) var(--gt);letter-spacing:.14em;text-transform:uppercase;color:#7f8ba0}
html body #px.v3 .pxr.on .ci{background:radial-gradient(circle at 50% 22%,#8fcaff,#2a86ea 55%,#0f4a9a);box-shadow:inset 0 1px 0 #fff,0 0 0 2px #000,0 0 0 3px #fff,0 0 22px #2a8cf0}
html body #px.v3 .pxr.on small{color:#fff}
/* mosaic */
html body #px.v3 .pxmos{position:absolute;left:24.6vw;right:3vw;top:12vh;bottom:15vh;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(6,1fr);gap:1.3vh .9vw}
html body #px.v3 .pxk{position:relative;overflow:hidden;cursor:pointer;background:#000;border:2px solid #dfe6f0;box-shadow:0 0 0 1px #000,0 10px 24px #000a;transition:box-shadow .18s,transform .18s,filter .18s;filter:brightness(.78)}
html body #px.v3 .pxk:nth-child(1){grid-area:1/1/5/4}html body #px.v3 .pxk:nth-child(2){grid-area:1/4/5/7}html body #px.v3 .pxk:nth-child(3){grid-area:5/1/7/3}html body #px.v3 .pxk:nth-child(4){grid-area:5/3/7/5}html body #px.v3 .pxcur{grid-area:5/5/7/7}
html body #px.v3 .pxk canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.75) contrast(1.25);transform:scale(1.02);transition:transform 5s ease-out,filter .3s}
html body #px.v3 .pxk .tint{position:absolute;inset:0;background:linear-gradient(0deg,#02060ed8 0%,#02060e30 50%,#0000 100%),linear-gradient(135deg,#2a5fb066,#0000 60%);mix-blend-mode:normal}
html body #px.v3 .pxk b{position:absolute;left:1vw;top:1.4vh;font:500 clamp(16px,2.8vh,26px) "PT Cond",var(--gt);letter-spacing:.04em;color:#fff;text-shadow:0 2px 8px #000}
html body #px.v3 .pxk:nth-child(1) b,html body #px.v3 .pxk:nth-child(2) b{top:auto;bottom:1.2vh;left:auto;right:1.2vw;font:300 clamp(36px,8vh,78px)/1 var(--gt);letter-spacing:-.01em;-webkit-text-stroke:1.5px #fff;color:#ffffff22;text-shadow:0 2px 14px #000}
html body #px.v3 .pxk.on{filter:none;transform:translateY(-3px);border-color:#fff;box-shadow:0 0 0 1px #000,0 0 0 4px #2a8cf0,0 0 34px #2a8cf0cc,0 16px 34px #000c}
html body #px.v3 .pxk.on canvas{filter:grayscale(0) contrast(1.1) saturate(1.2);transform:scale(1.1)}
html body #px.v3 .pxk:nth-child(n+3) b{font-size:clamp(14px,2.4vh,22px)}
html body #px.v3 .pxcur{position:relative;border:2px solid #ffffff55;background:linear-gradient(180deg,#171a20,#0a0b0e);padding:1.4vh 1vw;display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 0 0 1px #000}
html body #px.v3 .pxcur small{font:600 clamp(9px,1.3vh,11px) var(--gt);letter-spacing:.3em;color:#7f8ba0}
html body #px.v3 .pxcur b{font:800 clamp(14px,2.4vh,21px)/1.1 var(--gt);text-transform:uppercase;margin:.5vh 0}
html body #px.v3 .pxcur span{font:600 clamp(10px,1.5vh,13px) var(--gt);letter-spacing:.14em;color:#9ad4ff;text-transform:uppercase}
html body #px.v3 .pxdesc{position:absolute;left:24.6vw;right:3vw;bottom:9.4vh;font:400 clamp(10px,1.5vh,13px) var(--gt);letter-spacing:.42em;text-transform:uppercase;color:#aab6c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #px.v3 .pxft{position:absolute;left:50%;bottom:0;transform:translateX(-50%);display:flex;gap:2vw;padding:1.2vh 3vw;background:linear-gradient(180deg,#3a3f48,#14171c);border:1px solid #ffffff40;border-bottom:0;clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 100%,0 100%);font:600 clamp(11px,1.7vh,15px) var(--gt);letter-spacing:.08em;color:#fff}
html body #px.v3 .pxft b{display:inline-block;margin-right:8px;padding:0 8px;border:1px solid #ffffffa0;border-radius:12px!important;font-weight:700}
/* top bar: a dark strip with status pills */
/* the song card keeps to the side without the menu words */
html body.px3d.pxR #ptNowPlaying{right:auto!important;left:var(--px,4.4vw)!important}
html body.px3d.pxR #px.v4 .pxdesc{left:auto!important;right:5vw!important;text-align:right!important}
html body.px3d #px.v4,html body.px3d.pxR #px.v4{background:radial-gradient(ellipse at 50% 52%,#0000 52%,#00000088 100%),linear-gradient(0deg,#000000a0,#0000 22%)!important}html body.px3d #px.v4 .pxdesc,html body.px3d #meOpen,html body.px3d #ptNowPlaying{filter:opacity(1);transition-property:opacity,transform,filter!important;transition-duration:.35s,.5s,.18s!important}html body.px3d.pxW #px.v4 .pxdesc,html body.px3d.pxW #meOpen,html body.px3d.pxW #ptNowPlaying{filter:opacity(0)}
html body.px3d.pxLt #px.v4 .pxdesc{color:#fff!important;text-shadow:0 1px 5px #000,0 0 2px #000!important}
html body.px3d.pxLt #px.v4{background:linear-gradient(0deg,#000000c0,#0000 24%)!important}
html body.px3d #pxBar{background:linear-gradient(180deg,#000,#000000f0 82%,#0009)!important}
html body #pxBar{left:0!important;right:0!important;top:0!important;height:6.4vh!important;padding:0 3vw 0 4vw!important;gap:12px!important;align-items:center!important;background:linear-gradient(180deg,#000000e8,#000000a0 70%,#0000)!important;border:0!important}
html body #pxBar::after{display:none!important}
html body #pxBar>*{border:0!important;box-shadow:none!important;text-shadow:none!important}
html body #pxBar .pxlg{display:flex;gap:.25em;font:900 clamp(18px,3.2vh,28px)/1 var(--gt)!important;letter-spacing:.06em!important;color:#fff!important;padding:0 1vw 0 0!important;margin-left:0}
html body #pxBar .pxlg i{color:var(--A2)!important}
html body #pxBar .pxdv{display:flex;align-items:center;gap:10px;padding:.5vh 1.2vw!important;border-radius:999px!important;background:linear-gradient(180deg,#d63b45,#7a0d18)!important;box-shadow:inset 0 1px 0 #ffffff80!important;font:800 clamp(12px,1.9vh,16px) var(--gt)!important;letter-spacing:.06em!important;text-transform:uppercase;color:#fff!important;cursor:pointer}
html body #pxBar .pxdv small{display:none}
html body #pxBar .pxsc{padding:.5vh 1.2vw!important;border-radius:999px!important;background:linear-gradient(180deg,#58a8ff,#1259b8)!important;box-shadow:inset 0 1px 0 #ffffffa0!important;font:800 clamp(12px,1.9vh,16px) var(--gt)!important;letter-spacing:.08em!important;text-transform:uppercase;color:#fff!important;margin:0!important}
html body #pxBar .pxcl{margin-left:auto!important;display:flex!important;align-items:center;gap:12px!important}
html body #pxBar .pxcl>div{display:flex;flex-direction:row;align-items:baseline;gap:8px;padding:.5vh 1.2vw!important;border-radius:999px!important;margin:0!important;border:0!important;background:linear-gradient(180deg,#2d3138,#0c0e12)!important;box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000!important;font:700 clamp(12px,1.9vh,16px) var(--gt)!important;letter-spacing:.04em!important}
html body #pxBar .pxcl small{font:600 .7em var(--gt)!important;letter-spacing:.16em!important;opacity:.55!important;margin:0!important}
html body #pxBar .pxcl b{color:#fff!important}html body #pxBar .pxcl>div:last-child span,html body #pxBar .pxcl>div:last-child small{color:#6ee7ff!important}
/* pause: the same glossy bars */
html body #pause{background:linear-gradient(90deg,#02050cf0 0%,#02050ccc 36%,#02050c30 75%)!important;backdrop-filter:none!important}
html body #pause .w{left:5vw!important;width:min(26vw,380px)!important}
html body #pause .w .tb{font:900 clamp(34px,7.6vh,68px)/1 var(--gt)!important;font-style:normal!important;letter-spacing:.04em!important;border-bottom:1px solid #ffffff30!important;color:#fff!important}
html body #pause .w .tb::after{background:var(--A)!important}
html body #pause .w .b button{justify-content:flex-end!important;text-align:right!important;background:var(--GL)!important;background-image:linear-gradient(115deg,#ffffff2e 0 34%,#0000 35%),var(--GL)!important;box-shadow:inset 0 1px 0 #ffffff50,inset 0 -1px 0 #000,0 0 0 1px #000a!important;font:800 clamp(14px,2.4vh,22px) var(--gt)!important;font-style:normal!important;letter-spacing:.02em!important;padding:0 1.3vw!important}
html body #pause .w .b button:hover,html body #pause .w .b button:focus{background:var(--FB)!important;background-image:linear-gradient(115deg,#ffffff50 0 34%,#0000 35%),var(--FB)!important;color:#fff!important;box-shadow:inset 0 1px 0 #ffffffd0,0 0 22px #2a8cf099!important;padding-left:1.3vw!important}
html body #pause .w{position:absolute!important;left:5vw!important;top:50%!important;transform:translateY(-50%)!important;width:min(26vw,380px)!important;min-width:280px;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important}
html body #pause .w .tb{text-align:left!important;padding:0 0 1.2vh!important;margin:0 0 2.4vh!important;background:none!important;box-shadow:none!important;text-transform:uppercase;position:relative;border:0!important;border-bottom:1px solid #ffffff30!important}
html body #pause .w .tb::after{content:"";position:absolute;left:0;bottom:-2px;width:64px;height:3px}
html body #pause .w .b{padding:0!important;display:flex!important;flex-direction:column;gap:5px}
html body #pause .w .b button{display:flex!important;align-items:center;width:100%!important;height:clamp(38px,6vh,54px)!important;margin:0!important;border:0!important;color:#fff!important;text-transform:uppercase;transform:none!important}
html body #pause .w .b button,html body #pause .w,html body #pause .w .tb{border-radius:0!important}
html body #pause .w .b button{text-transform:uppercase!important;clip-path:polygon(0 0,100% 0,100% 100%,14px 100%)!important}
html body #pause .w .tb{text-shadow:0 3px 14px #000!important}
/* ===== round 48: the 3D showroom car is the hero, the tiles run along the bottom, a plain pause menu ===== */
html body.ps3m #menu #gxBg{display:none!important}
html body.ps3m #menu{background:none!important}
html body #px.v3 .pxmap{opacity:.22;-webkit-mask-image:linear-gradient(90deg,#0000 20%,#000 60%);mask-image:linear-gradient(90deg,#0000 20%,#000 60%)}
html body #px.v3 .pxgrid{opacity:.5}
html body #px.v3{background:linear-gradient(0deg,#02040af0 0%,#02040a90 34%,#0000 56%),radial-gradient(90% 90% at 62% 40%,#2a4a7a40,#02040a00 60%)!important}
html body #px.v3 .pxmos{top:auto!important;bottom:11.5vh!important;height:25vh;grid-template-columns:repeat(4,1fr)!important;grid-template-rows:1fr!important;gap:.9vw!important;left:24.6vw!important}
html body #px.v3 .pxk:nth-child(1){grid-area:1/1}html body #px.v3 .pxk:nth-child(2){grid-area:1/2}html body #px.v3 .pxk:nth-child(3){grid-area:1/3}html body #px.v3 .pxk:nth-child(4){grid-area:1/4}
html body #px.v3 .pxk b,html body #px.v3 .pxk:nth-child(1) b,html body #px.v3 .pxk:nth-child(2) b,html body #px.v3 .pxk:nth-child(n+3) b{top:auto!important;bottom:1.2vh!important;left:1vw!important;right:auto!important;font:500 clamp(16px,2.9vh,26px) "PT Cond",var(--gt)!important;-webkit-text-stroke:0!important;color:#fff!important;text-shadow:0 2px 8px #000!important;letter-spacing:.06em;text-transform:uppercase}
html body #px.v3 .pxcur{position:fixed!important;grid-area:auto!important;right:3vw;top:11vh;left:auto;bottom:auto;text-align:right;align-items:flex-end;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;max-width:34vw}
html body #px.v3 .pxcur b{font:300 clamp(24px,5.6vh,52px)/1 var(--gt)!important;letter-spacing:-.01em;text-transform:uppercase;text-shadow:0 3px 16px #000}
html body #px.v3 .pxcur span{text-shadow:0 2px 8px #000}
html body #px.v3 .pxdesc{bottom:8.6vh!important}
/* pause: left column of bars, big title, nothing else */
html body #pause{background:linear-gradient(90deg,#02040af2 0%,#02040ad8 30%,#02040a40 66%,#0000 100%)!important}
html body #pause .w{left:0!important;top:0!important;bottom:0!important;transform:none!important;width:30vw!important;min-width:320px;padding:14vh 2.2vw 0 4.4vw!important;display:flex;flex-direction:column;background:linear-gradient(90deg,#05070cf5,#05070c00)!important;border-left:3.4vw solid #0e1015!important}
html body #pause .w .tb{font:900 clamp(30px,6.4vh,58px)/1 var(--gt)!important;margin:0 0 3vh!important;padding:0 0 1.4vh!important}
html body #pause .w .b{gap:6px!important}
html body #pause .w .b button{height:clamp(40px,6.4vh,58px)!important;clip-path:none!important;justify-content:flex-end!important}
html body #pause .w .tb::after{width:96px!important;height:3px!important;background:#2a8cf0!important}
/* ===== round 49: pause menu as a centred glass panel ===== */
html body #pause{background:radial-gradient(90% 90% at 50% 50%,#04070dbb,#02040af0)!important;backdrop-filter:blur(3px)!important}
html body.ptPause #pause{display:flex!important;align-items:center;justify-content:center}
html body #pause .w{position:relative!important;left:auto!important;top:auto!important;bottom:auto!important;transform:none!important;width:min(34vw,460px)!important;min-width:320px;padding:0!important;margin:0!important;border:1px solid #ffffff55!important;border-left:1px solid #ffffff55!important;background:linear-gradient(180deg,#0e1420f0,#05080ef5)!important;box-shadow:0 0 0 1px #000,0 30px 80px #000c,inset 0 1px 0 #ffffff40!important;display:block!important}
html body #pause .w .tb{display:block;text-align:left!important;margin:0!important;padding:1.6vh 1.6vw!important;background:linear-gradient(180deg,#2a6fc8,#123f86)!important;border:0!important;border-bottom:1px solid #000!important;font:800 clamp(14px,2.2vh,19px) var(--gt)!important;letter-spacing:.3em!important;text-transform:uppercase;color:#fff!important;text-shadow:none!important;box-shadow:inset 0 1px 0 #ffffffa0!important}
html body #pause .w .tb::after{display:none!important}
html body #pause .w .b{padding:.8vh 0!important;display:block!important}
html body #pause .w .b button{display:flex!important;align-items:center;justify-content:flex-start!important;text-align:left!important;width:100%!important;height:clamp(42px,6.6vh,58px)!important;margin:0!important;padding:0 1.8vw!important;background:none!important;background-image:none!important;border:0!important;border-bottom:1px solid #ffffff18!important;box-shadow:none!important;clip-path:none!important;color:#cfd8e8!important;font:600 clamp(16px,2.7vh,24px) var(--gt)!important;letter-spacing:.02em!important;text-transform:none!important}
html body #pause .w .b button:last-child{border-bottom:0!important}
html body #pause .w .b button:hover,html body #pause .w .b button:focus{background:linear-gradient(180deg,#58a8ff,#1259b8)!important;background-image:linear-gradient(180deg,#58a8ff,#1259b8)!important;color:#fff!important;box-shadow:inset 0 1px 0 #ffffffb0,0 0 24px #2a8cf099!important;padding-left:1.8vw!important}
/* ===== round 50: depth and motion on every menu ===== */
html body #px.v3 .pxr .ci{display:flex!important;align-items:center;justify-content:center}
html body #px.v3 .pxr .ci svg{display:block;margin:0;flex:none}
html body #pxFx{position:fixed;inset:0;z-index:3;pointer-events:none;overflow:hidden;display:none}
html body.pxOn #pxFx,html body.ps3m #pxFx{display:block}
html body #pxFx i{position:absolute;top:-20%;height:140%;width:2px;background:linear-gradient(180deg,#0000,#8fc8ff88 40%,#ffffffcc 50%,#8fc8ff88 60%,#0000);transform:skewX(-24deg);opacity:0;animation:pxStreak 3.4s linear infinite}
@keyframes pxStreak{0%{opacity:0;translate:-12vw 0}15%{opacity:.5}60%{opacity:.25}100%{opacity:0;translate:24vw 0}}
html body #pxGh{position:fixed;left:2vw;bottom:-3vh;z-index:2;pointer-events:none;font:900 clamp(90px,26vh,260px)/.8 var(--gt);letter-spacing:-.03em;text-transform:uppercase;color:transparent;-webkit-text-stroke:2px #8fc8ff2e;white-space:nowrap;display:none;transition:opacity .4s}
html body.pxOn #pxGh{display:block}
html body #pxVg{position:fixed;inset:0;z-index:1;pointer-events:none;background:radial-gradient(120% 100% at 50% 40%,#0000 45%,#000000b0 100%);display:none}
html body.pxOn #pxVg,html body.ps3m #pxVg{display:block}
html body #px.v3 .pxk{animation:pxUp .6s cubic-bezier(.2,.8,.2,1) both;-webkit-box-reflect:below 3px linear-gradient(transparent 70%,#ffffff26)}
html body #px.v3 .pxk:nth-child(2){animation-delay:.07s}html body #px.v3 .pxk:nth-child(3){animation-delay:.14s}html body #px.v3 .pxk:nth-child(4){animation-delay:.21s}
@keyframes pxUp{from{opacity:0;transform:translateY(40px) scale(.96)}to{opacity:1;transform:none}}
html body #px.v3 .pxk.on{transform:translateY(-8px) scale(1.05)!important;z-index:2}
html body #px.v3 .pxbar{animation:pxIn2 .35s both}
@keyframes pxIn2{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
html body #px.v3 .pxcur b{background:linear-gradient(180deg,#fff,#9ab9e6);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 3px 10px #000)}
html body #px.v3 .pxcur::before{content:"";display:block;width:12vw;height:3px;margin:0 0 1vh auto;background:linear-gradient(90deg,#0000,#2a8cf0);box-shadow:0 0 16px #2a8cf0}
html body .gc,html body .mk,html body #ptOptions section,html body #pause .w{backdrop-filter:blur(6px)}
html body .gc{transition:transform .2s,box-shadow .2s}
html body .gc:hover,html body .mk:hover{transform:translateY(-5px) scale(1.02)!important}
/* cards: framed tiles */
html body .gc,html body .mk{background:#06080dee!important;border:2px solid #dfe6f0!important;box-shadow:0 0 0 1px #000,0 8px 18px #0009!important;clip-path:none!important}
html body .gc:hover,html body .mk:hover{box-shadow:0 0 0 1px #000,0 0 0 4px #2a8cf0,0 0 28px #2a8cf0cc,0 12px 26px #000a!important;background:#0c1220!important}
html body .gc.sel{border-color:#fff!important;box-shadow:0 0 0 1px #000,0 0 0 4px #2a8cf0,0 0 28px #2a8cf099!important;background:#0c1830!important}
html body .gc b,html body .gc .nm,html body .mk b,html body .mk .nm{font-family:var(--gt)!important;font-style:normal!important;font-weight:700!important;letter-spacing:.02em!important;text-transform:none!important}
html body .gc .th{background:radial-gradient(ellipse at 50% 90%,#586274,#1a1d24 70%)!important}
/* settings, career hub: metal panels, glossy rows */
html body #ptOptions{background:radial-gradient(120% 120% at 30% 20%,#1a2030,#04060a 70%)!important}
html body #ptOptions>div,html body #ptOptions .w,html body #ptOptions section{background:#080b11f2!important;box-shadow:inset 0 0 0 1px #ffffff22,0 0 0 1px #000!important;border:0!important;border-top:3px solid var(--A)!important}
html body #ptOptions button{font-family:var(--gt)!important;font-style:normal!important;font-weight:800!important;letter-spacing:.02em!important;text-transform:uppercase;background:var(--GL)!important;box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000!important;border:0!important;color:#fff!important}
html body #ptOptions button.on,html body #ptOptions button:hover{background:var(--FB)!important}
html body #s8career.gcOn .gcDlg{background:#06080ed8!important;box-shadow:inset 0 0 0 1px #ffffff22,0 0 0 1px #000,0 20px 50px #000a!important;border:0!important;border-top:3px solid var(--A)!important}
html body #s8career.gcOn .gcDlg h6{font:700 clamp(10px,1.5vh,12px) var(--gt)!important;letter-spacing:.3em!important;color:#7f8ba0!important}
html body #s8career.gcOn .gcPf2 b{font:800 clamp(18px,3vh,26px)/1 var(--gt)!important;font-style:normal!important;text-transform:uppercase!important}
html body #s8career.gcOn .gcRow{background:var(--GL)!important;background-image:linear-gradient(115deg,#ffffff2e 0 34%,#0000 35%),var(--GL)!important;box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000!important;justify-content:flex-end!important;font:800 clamp(14px,2.3vh,20px) var(--gt)!important;font-style:normal!important;letter-spacing:.02em!important;text-transform:uppercase!important;color:#fff!important;padding:0 18px!important}
html body #s8career.gcOn .gcRow.on{background:var(--FB)!important;background-image:linear-gradient(115deg,#ffffff50 0 34%,#0000 35%),var(--FB)!important;box-shadow:inset 0 1px 0 #ffffffd0,0 0 20px #2a8cf099!important;color:#fff!important;padding-left:18px!important}
html body #s8career.gcOn .gcRow.on .mi{color:#fff}
html body #s8career.gcOn .gcRow em{color:#ffffff90!important;margin-left:0!important;order:-1;margin-right:auto}
html body #s8career.gcOn .gcO{background:var(--GL)!important;box-shadow:inset 0 1px 0 #ffffff50,0 0 0 1px #000!important}
html body #s8career.gcOn .gcO.on{background:var(--FB)!important}
html body #s8career.gcOn .gcO.on b,html body #s8career.gcOn .gcO.on em,html body #s8career.gcOn .gcO.on small,html body #s8career.gcOn .gcO.on .pz u{color:#fff!important}
html body #s8career.gcOn .gcO b{font:700 clamp(14px,2.3vh,19px) var(--gt)!important;font-style:normal!important;text-transform:none!important;letter-spacing:0!important}
html body #s8career.gcOn .gcO em{color:var(--A2)!important}
html body #s8career.gcOn .gcTier,html body #s8career.gcOn .gcCarI,html body #s8career.gcOn .gcBox{background:#06080ee0!important;box-shadow:inset 0 0 0 1px #ffffff22,0 0 0 1px #000!important;border:0!important;border-top:3px solid var(--A)!important}
html body #s8career.gcOn .gcTier b,html body #s8career.gcOn .gcCarI b,html body #s8career.gcOn .gcBox b,html body #s8career.gcOn .gcBub b{font:800 clamp(13px,2.1vh,18px) var(--gt)!important;font-style:normal!important;text-transform:uppercase!important;color:var(--A2)!important;letter-spacing:.06em!important}
html body #s8career.gcOn .gcTier .bar i{background:var(--FB)!important}
html body #s8career.gcOn .gcBub{background:#06080eec!important;box-shadow:inset 3px 0 0 var(--A)!important}
html body #s8career.gcOn .gcBub::after{background:#06080eec!important}
/* HUD matched */
html body .gtP .pb,html body .gtBadge b,html body .gtTw .r b,html body .gtTw .r span,html body .gtRiv,html body .h8spd{background:linear-gradient(180deg,#2a2e36e8,#0a0c10ee)!important;box-shadow:inset 0 1px 0 #ffffff48,0 0 0 1px #000!important;clip-path:none!important}
html body .gtTw .r.me b,html body .gtTw .r.me span{background:var(--FB)!important;color:#fff!important;box-shadow:inset 0 1px 0 #ffffffd0,0 0 16px #2a8cf099!important}
html body #pxBar .pxlg *,html body #px.v3 *{font-style:normal}

/* ===== round 51: the old cinematic 3D menu, nothing on top but a list ===== */
html body.ps3m #menu #gxBg{display:none!important}
html body.ps3m #menu{background:none!important}
html body #px.v4{background:linear-gradient(90deg,#000000a0 0%,#00000040 24%,#0000 44%),linear-gradient(0deg,#000000a8 0%,#0000 18%)!important;font-family:var(--gt)}
html body #pxFx,html body #pxGh{display:none!important}
html body #px.v4 .pxcats{position:absolute;left:3.4vw;top:16vh;width:19vw;display:flex;flex-direction:column;gap:.7vh}
html body #px.v4 .pxc4{display:flex;align-items:center;gap:14px;height:clamp(34px,5.6vh,50px);padding:0 1.2vw;cursor:pointer;background:linear-gradient(90deg,#000000a0,#00000040);border-left:3px solid #ffffff30;color:#e8edf5;text-shadow:0 1px 6px #000;transition:background .15s,padding .15s,border-color .15s}
html body #px.v4 .pxc4 i{font:700 clamp(10px,1.5vh,13px) var(--gt);font-style:normal;color:#7fb4ff;letter-spacing:.1em}
html body #px.v4 .pxc4 b{font:700 clamp(15px,2.5vh,22px) var(--gt);letter-spacing:.04em;text-transform:uppercase}
html body #px.v4 .pxc4.on{background:linear-gradient(180deg,#58a8ff,#1259b8);border-left-color:#fff;padding-left:1.8vw;box-shadow:inset 0 1px 0 #ffffffb0,0 0 24px #2a8cf080;color:#fff}
html body #px.v4 .pxc4.on i{color:#fff}
html body #px.v4 .pxbars{position:absolute;left:23.6vw;width:17vw;display:flex;flex-direction:column;gap:.6vh}
html body #px.v4 .pxbar{height:clamp(30px,4.8vh,44px);padding:0 1.1vw;display:flex;align-items:center;justify-content:space-between;background:#000000b0;border-left:3px solid #ffffff30;color:#d8e0ee;font:600 clamp(13px,2.1vh,19px) var(--gt);letter-spacing:.02em;cursor:pointer;animation:pxIn2 .3s both}
html body #px.v4 .pxbar.on{background:#fff;color:#08111f;border-left-color:#2a8cf0}
html body #px.v4 .pxbar.lock{opacity:.5}html body #px.v4 .pxbar em{font:700 .6em var(--gt);font-style:normal;letter-spacing:.14em}
html body #px.v4 .pxcur{position:absolute;right:3.4vw;top:12vh;text-align:right}
html body #px.v4 .pxcur small{display:block;font:600 clamp(9px,1.3vh,11px) var(--gt);letter-spacing:.3em;color:#9ad4ff}
html body #px.v4 .pxcur b{display:block;margin-top:.4vh;font:300 clamp(24px,5.6vh,52px)/1 var(--gt);letter-spacing:-.01em;text-transform:uppercase;background:linear-gradient(180deg,#fff,#9ab9e6);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 10px #000)}
html body #px.v4 .pxcur b.sw{animation:pxIn2 .7s both}
html body #px.v4 .pxdesc{position:absolute;left:3.4vw;bottom:9vh;width:34vw;font:400 clamp(11px,1.7vh,14px)/1.5 var(--gt);color:#d4dcea;text-shadow:0 1px 8px #000}
html body #px.v4 .pxft{position:absolute;left:3.4vw;bottom:3.4vh;display:flex;gap:26px;font:600 clamp(11px,1.6vh,14px) var(--gt);letter-spacing:.08em;color:#c9d6ea;text-shadow:0 1px 6px #000}
html body #px.v4 .pxft b{display:inline-block;margin-right:8px;padding:0 8px;border:1px solid #ffffffa0;border-radius:12px!important;font-weight:700}

/* ===== round 54: lettering that sits in the studio (GRID) plus engineering diagrams (Gran Turismo) ===== */
html body #px.v4{background:radial-gradient(ellipse at 70% 55%,#0000 40%,#000000a8 100%),linear-gradient(90deg,#000000b0,#0000 55%),linear-gradient(0deg,#000000b0,#0000 24%)!important}
html body #px.v4 .pxcats{left:5vw;top:19vh;width:50vw;gap:.2vh;transform:perspective(1500px) rotateY(17deg) rotateZ(-1.5deg);transform-origin:0 50%;transform-style:preserve-3d}
html body #px.v4 .pxc4{position:relative;display:block;height:auto;padding:0;background:none!important;border:0!important;box-shadow:none!important;cursor:pointer;line-height:.98;opacity:calc(1 - var(--d,0)*.12);transition:transform .25s cubic-bezier(.2,.9,.3,1.2),opacity .2s;filter:blur(calc(var(--d,0)*.25px))}
html body #px.v4 .pxc4 u{display:none}
html body #px.v4 .pxc4 b{display:inline-block;font:800 italic clamp(30px,7.4vh,82px)/.98 var(--cd,var(--gt));letter-spacing:.015em;text-transform:uppercase;white-space:nowrap;color:#e9edf2;text-shadow:1px 1px 0 #9aa3ae,2px 2px 0 #7d8691,3px 3px 0 #5f6770,4px 5px 0 #454b53,6px 9px 14px #000000b0;transition:color .2s}
html body #px.v4 .pxc4.on{transform:translateX(1.4vw) translateZ(40px);filter:none;opacity:1}
html body #px.v4 .pxc4.on b{color:#ffffff;text-shadow:1px 1px 0 #cfe6ff,2px 2px 0 #8fc4ff,3px 3px 0 #4a96e8,4px 5px 0 #2561b0,6px 9px 16px #000000c0,0 0 28px #5fb0ff88}
html body #px.v4 .pxc4 i{display:none}
html body #px.v4 .pxbars{top:auto!important;bottom:15.5vh;left:5vw;width:auto;flex-direction:row;flex-wrap:wrap;gap:0}
html body #px.v4 .pxbar{height:auto;padding:.4vh 1.4vw .4vh 0;margin-right:1.4vw;background:none;border:0;border-right:1px solid #ffffff30;clip-path:none;color:#9aa6b6;font:600 clamp(12px,1.9vh,17px) var(--gt);letter-spacing:.24em;text-transform:uppercase;text-shadow:0 1px 6px #000}
html body #px.v4 .pxbar:last-child{border-right:0}
html body #px.v4 .pxbar.on{background:none;color:#fff;box-shadow:inset 0 -2px 0 #4cb0ff}
html body #px.v4 .pxbar.lock{opacity:.4}
html body #px.v4 .pxcur{top:12vh;right:4.4vw}
html body #px.v4 .pxcur small{color:#8ab4e6;letter-spacing:.34em;text-shadow:none}
html body #px.v4 .pxcur b{padding:0;font:300 clamp(24px,5vh,48px)/1 var(--gt);letter-spacing:.04em;text-shadow:none!important;background:none;color:#fff;filter:drop-shadow(0 3px 10px #000a)}
html body #px.v4 .pxdesc{bottom:9vh;left:5vw;width:24vw;color:#b4c0d0;text-shadow:0 1px 6px #000;font-weight:400}
html body #px.v4 .pxft{left:5vw;color:#b4c0d0;text-shadow:0 1px 6px #000}
html body #px.v4 .pxft b{border-color:#ffffff70}
html body #px.v4 .pxdots,html body #px.v4 .pxsh,html body #px.v4 .pxspec,html body #px.v4 .pxcur{display:none!important}
html body.px3d #px.v4 .pxcats,html body.px3d #px.v4 .pxbars{opacity:0;pointer-events:none}
html body.px3d #px.v4{background:radial-gradient(ellipse at 50% 52%,#0000 52%,#00000088 100%),linear-gradient(0deg,#000000a0,#0000 22%)!important}
html body #px.v4 .pxspec{position:absolute;right:4.4vw;top:19.5vh;width:24vw;padding:1.2vh 1vw;background:linear-gradient(270deg,#000000a0,#0000);color:#cfe0f5;font:600 clamp(9px,1.35vh,12px) var(--gt);letter-spacing:.22em;text-transform:uppercase;text-shadow:0 1px 4px #000}
html body #px.v4 .pxspec svg{display:block;width:100%;height:auto;overflow:visible}
html body #px.v4 .pxspec .ln{fill:none;stroke:#bcd8ff;stroke-width:1;opacity:.85}
html body #px.v4 .pxspec .dm{fill:none;stroke:#7fb4f0;stroke-width:.8}
html body #px.v4 .pxspec text{fill:#9cc4f4;font:600 7px var(--gt);letter-spacing:.2em}
html body #px.v4 .pxspec .hd{display:flex;justify-content:space-between;border-bottom:1px solid #ffffff40;padding-bottom:.7vh;margin-bottom:1vh}
html body #px.v4 .pxspec .hd b{color:#fff;font-weight:700}
html body #px.v4 .pxspec .r{display:flex;align-items:center;gap:.8vw;margin-top:.9vh}
html body #px.v4 .pxspec .r span{width:8vw;color:#9cb4d4}
html body #px.v4 .pxspec .r em{flex:1;height:.9vh;display:block;background:repeating-linear-gradient(90deg,#ffffff22 0 6px,transparent 6px 8px)}
html body #px.v4 .pxspec .r em i{display:block;height:100%;background:repeating-linear-gradient(90deg,#fff 0 6px,transparent 6px 8px);width:var(--v)}
html body #px.v4 .pxspec .r b{width:2.2vw;text-align:right;color:#fff}
/* variant B: Gran Turismo leaning, lettering flatter and lighter */
body.pxvB #px.v4 .pxcats{transform:perspective(1800px) rotateY(8deg)}
body.pxvB #px.v4 .pxc4 b{font-weight:600;font-style:normal;letter-spacing:.12em;text-shadow:0 2px 12px #000a;font-size:clamp(26px,6vh,64px)}
body.pxvB #px.v4 .pxc4.on b{text-shadow:0 0 26px #5fb0ff99,0 2px 12px #000a;color:#fff}
/* variant C: GRID leaning, the lettering lit warm like the garage lamps */
body.pxvC #px.v4 .pxc4 b{color:#f3ead8;text-shadow:1px 1px 0 #c9b690,2px 2px 0 #9a875f,3px 3px 0 #6f6140,4px 5px 0 #3f3724,6px 9px 14px #000000b0}
body.pxvC #px.v4 .pxc4.on b{color:#fff6dc;text-shadow:1px 1px 0 #ffe9a0,2px 2px 0 #ffcf55,3px 3px 0 #d49a14,4px 5px 0 #8a5d08,6px 9px 16px #000000c0,0 0 28px #ffc75c80}
body.pxvC #px.v4 .pxbar.on{box-shadow:inset 0 -2px 0 #ffcf55}
/* top bar, round 55: no pills. A hairline, light tracked type, thin dividers */
html body #pxBar{height:5.6vh!important;padding:0 4.4vw!important;gap:0!important;background:linear-gradient(180deg,#000000a0,#0000)!important;align-items:center!important}
html body #pxBar::after{display:block!important;content:""!important;position:absolute!important;left:4.4vw!important;right:4.4vw!important;bottom:0!important;top:auto!important;width:auto!important;height:1px!important;background:linear-gradient(90deg,#ffffff90,#ffffff30 55%,#ffffff10)!important}
html body #pxBar .pxlg{font:800 italic clamp(15px,2.5vh,24px)/1 var(--cd,var(--gt))!important;letter-spacing:.34em!important;padding:0 2vw 0 0!important}
html body #pxBar .pxlg i{color:#6fc0ff!important}
html body #pxBar .pxdv{background:none!important;border-radius:0!important;box-shadow:none!important;padding:0 1.6vw!important;border-left:1px solid #ffffff40!important;font:600 clamp(10px,1.55vh,13px) var(--gt)!important;letter-spacing:.3em!important;color:#e6edf6!important;text-transform:uppercase}
html body #pxBar .pxdv:hover{color:#6fc0ff!important;box-shadow:none!important}
html body #pxBar .pxsc{background:none!important;border-radius:0!important;box-shadow:none!important;padding:0 1.6vw!important;border-left:1px solid #ffffff40!important;font:300 clamp(10px,1.55vh,13px) var(--gt)!important;letter-spacing:.34em!important;color:#aebbd0!important;text-transform:uppercase}
html body #pxBar .pxcl{gap:0!important}
html body #pxBar .pxcl>div{background:none!important;border-radius:0!important;box-shadow:none!important;padding:0 1.6vw!important;border-left:1px solid #ffffff40!important;gap:.8vw;font:500 clamp(11px,1.8vh,15px) var(--gt)!important;letter-spacing:.14em!important}
html body #pxBar .pxcl>div:first-child{border-left:1px solid #ffffff40!important}
html body #pxBar .pxcl small{font:600 clamp(8px,1.2vh,10px) var(--gt)!important;letter-spacing:.32em!important;opacity:.6!important}
html body #pxBar .pxcl b{font-weight:600!important}
html body #pxBar .pxcl>div:last-child span,html body #pxBar .pxcl>div:last-child small{color:#8fc8ff!important}
#pxBar::before{content:"";position:absolute;left:-3.4vw;right:-3.4vw;top:-3.2vh;bottom:-2vh;background:linear-gradient(180deg,#000000b0,#0000);z-index:-1}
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

/* the licence desk: the menu's own set and cars stay on screen behind it */
{const R='html body#pg#pg#pg#pg#pg#pg #ps3Reg',c2=document.createElement('style');c2.textContent=`
body.gxAsking #menu{visibility:hidden}
${R}{background:linear-gradient(0deg,#05070af0 0,#05070a90 34vh,#05070a40 62vh),linear-gradient(90deg,#05070ae0 0,#05070a80 40vw,#05070a60)!important;align-items:center!important;justify-content:space-between!important;padding:calc(var(--tb) + 1vh) var(--px) var(--ft)!important;gap:4vw}
${R} canvas.wv{display:none}
${R} .hd i{display:none}${R} .hd{background:linear-gradient(180deg,#05070a,#05070a00)!important;box-shadow:none!important}${R} .hd::after{background:#ffffff40}
${R} .col{align-items:flex-start;gap:2.4vh}
${R} .ttl{font:300 clamp(26px,5.2vh,54px)/1.08 var(--gt)!important;max-width:14ch;letter-spacing:-.02em!important;text-shadow:0 2px 14px #000a!important}
${R} .sub{margin:0;text-align:left;max-width:42ch;color:#c3cbd7!important}
${R} .lic{position:relative;width:clamp(320px,33vw,540px)!important;aspect-ratio:1.72;padding:0!important;border-radius:12px!important;color:#0d1116;background:radial-gradient(ellipse at 80% 0,#fff,#fff0 60%),linear-gradient(135deg,#f7f9fb,#d5dce4 52%,#eef1f5)!important;box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px #ffffff90,0 30px 70px #000a!important;overflow:hidden}
${R} .lic .t{padding:5% 6% 0;background:none!important;align-items:center}
${R} .lic .t b{font:600 clamp(13px,2.1vh,20px)/1 var(--gt)!important;letter-spacing:.3em!important;color:#0d1116!important}${R} .lic .t span{color:#5b6572!important;font:400 clamp(10px,1.5vh,13px)/1 var(--gt)!important}
${R} .lic .nm{margin:auto 6% 0!important;color:#0d1116!important;font:400 clamp(26px,5.4vh,52px)/1.1 var(--gt)!important;letter-spacing:-.02em!important;border-bottom:1px solid #0d111630;padding-bottom:6px}
${R} .lic .nm::before{content:"Driver";display:block;margin-bottom:6px;font:400 clamp(10px,1.5vh,13px)/1 var(--gt);letter-spacing:0;color:#5b6572}
${R} .lic .bar{display:none}
${R} .lic .ft{margin:0!important;padding:3% 6% 5%;color:#3a414d!important;font:400 clamp(10px,1.5vh,13px)/1 var(--gt)!important}
${R} .lic::after{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,#4fb0f2,#2386d6)}
${R} .kb{gap:5px!important;width:clamp(500px,45vw,740px)!important}
${R} .k{height:clamp(36px,6.6vh,60px);background:linear-gradient(180deg,#12161cd9,#0b0e13d9)!important;color:#eef1f5!important;font:400 clamp(15px,2.3vh,22px)/1 var(--gt)!important;box-shadow:inset 0 0 0 1px #ffffff1f!important;transition:background .1s,color .1s!important}
${R} .k.act{font-size:clamp(12px,1.75vh,16px)!important;font-weight:500!important}
${R} .k:hover{background:#2a323ddd!important}${R} .k.on{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important;box-shadow:0 8px 20px #0007!important}
${R} .k.dim{opacity:.4}
${R} .ft2{border:0!important;left:0!important;right:0!important;padding:0 var(--px)!important;width:auto!important;box-sizing:border-box;justify-content:flex-start!important;gap:2vw!important}
@media (max-width:900px){${R}{flex-direction:column!important;align-items:center!important;justify-content:flex-end!important}${R} .kb{width:94vw!important}${R} .lic{width:min(360px,80vw)!important;transform:none}${R} .sub{display:none}}
`;document.head.appendChild(c2)}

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
  '<div class="col"><div class="ttl">'+(opt.rename?'Change your name':'What should we call you?')+'</div><div class="sub">Your name goes on your driver licence and is the name the whole career, the results and the leaderboards use.</div>'+
  '<div class="lic"><div class="t"><b>POLY GT</b><span>Driver licence</span></div><div class="nm"></div><div class="bar"></div><div class="ft"><span class="no"></span><span>Class Rookie</span></div></div></div>'+
  '<div class="col"><div class="kb"></div><div class="err"></div></div>'+
  '<div class="ft2"><span><b>\u2190\u2191\u2193\u2192</b>Move</span><span><b>Enter</b>Select</span><span><b>Backspace</b>Delete</span><span>'+(opt.rename?'<b>Esc</b>Cancel':'You can also just type')+'</span></div>'+
  '<div id="ps3Cf"><div class="bx"><h3>Is this your name?</h3><div class="n"></div><p>This name is printed on your licence and used for your whole career. Think of it as your driver name for good.</p><div class="bt"><div class="k" data-c="1">Yes, that\u2019s me</div><div class="k" data-c="0">Change it</div></div></div></div>';
 document.body.appendChild(o);live=o;
 const kb=o.querySelector('.kb'),nmE=o.querySelector('.nm'),noE=o.querySelector('.no'),errE=o.querySelector('.err'),cfE=o.querySelector('#ps3Cf');
 const cells=[];ROWS.forEach((s,ri)=>{cells[ri]=[];for(let i=0;i<s.length;i++){const d=document.createElement('div');d.className='k';d.textContent=s[i];d.dataset.k=s[i];kb.appendChild(d);cells[ri].push({e:d,col:i,span:1})}});
 {const row=[];[['Space','w4',4,' '],['Delete','w3 act',3,'DEL'],['Confirm','w3 act',3,'OK']].forEach(([t,cl,sp,v],i)=>{const d=document.createElement('div');d.className='k '+cl;if(t==='Space')d.className='k w4 act';d.textContent=t;d.dataset.k=v;kb.appendChild(d);row.push({e:d,col:[0,4,7][i],span:sp})});cells.push(row)}
 const at=(ri,col)=>{const row=cells[ri];for(const q of row)if(col>=q.col&&col<q.col+q.span)return q;return row[row.length-1]};
 const paint=()=>{const t=name;nmE.innerHTML=(t.replace(/&/g,'&amp;').replace(/</g,'&lt;')||'<span style="opacity:.35">Your name</span>')+'<u></u>';noE.textContent='No. '+(t.trim()?lic(t.trim()):'--------');errE.textContent=err;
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
 const TITLES={ptOptions:'Settings',s8res:'Results',s8quick:'Quick Play',s8cards:'Choose a mode',s8pick:'Choose a circuit',s8setup:'Race setup',s8rally:'Rally'};
 const tick=()=>{try{mk();if(!bar)return;const on=typeof scr!=='undefined'&&scr!=='game'&&scr!=='pause'&&P.bootDone&&!document.body.classList.contains('ptTitle')&&!document.body.classList.contains('gxAsking')&&!document.getElementById('ps3Reg');document.body.classList.toggle('pxOn',!!on);if(!on)return;
  const sv=P.SV(),n=(sv.name||'').trim();const dv=$('pxDv');const h=(n||'New driver')+(sv.lic?'|'+sv.lic.no:'');if(dv.dataset.h!==h){dv.dataset.h=h;dv.innerHTML=(n||'New driver')+(sv.lic?'<small>No. '+sv.lic.no+'</small>':'')}
  $('pxCr').textContent=fmt(sv.cr);const d=new Date();$('pxDt').textContent=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).replace(/,/g,'').toUpperCase();$('pxTm').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  let t='';if(scr==='menu')t='';else if(scr==='s8show')t=(P.SR&&P.SR.kind==='brand')?'Brand Central':'Garage';else if(scr==='s8career')t='Career';else if(TITLES[scr])t=TITLES[scr];else{const h2=document.querySelector('#'+scr+' .hdr h2');t=h2?h2.textContent.replace(/\s+/g,' ').trim():''}
  const sc=$('pxSc');if(t!==last){last=t;sc.textContent=t;sc.style.display=t?'':'none'}}catch(e){}};
 setInterval(tick,400);tick()}
/* ---- colour themes are gone (round 47): one look ---- */
/* ---- depth layers behind every menu (round 50): light streaks, a vignette and a ghost screen title ---- */
{const mk=()=>{if(!document.body||document.getElementById('pxFx'))return;const f=document.createElement('div');f.id='pxFx';for(let i=0;i<9;i++){const e=document.createElement('i');e.style.left=(8+i*11)+'vw';e.style.animationDelay=(-(i*.77)%3.4)+'s';e.style.animationDuration=(2.6+(i%4)*.5)+'s';f.appendChild(e)}document.body.appendChild(f);const v=document.createElement('div');v.id='pxVg';document.body.appendChild(v);const g=document.createElement('div');g.id='pxGh';document.body.appendChild(g)};
 setInterval(()=>{try{mk();const g=document.getElementById('pxGh'),sc=document.getElementById('pxSc'),t=(typeof scr!=='undefined'&&scr==='menu')?'':(sc&&sc.style.display!=='none'?sc.textContent:'');if(g&&g.textContent!==t){g.textContent=t}}catch(e){}},400)}
/* ---- main menu, round 51: nothing but the cinematic studio shoots behind a plain list. Every action still calls the game's own (hidden) buttons ---- */
{const $=id=>document.getElementById(id),sfx=n=>{try{P.sfx&&P.sfx(n)}catch(e){}};
 let M=null,ci=0,ii=0,lvl=0,cats=[],built=false,shown='';
 const DESC={career:'Your own racing career. Vince books the races, Nina keeps the car alive, the winnings buy the next one.',quick:'Every mode just for fun. Pays no credits.',garage:'Your cars, their paint and their tuning.',brand:'Every maker, every new car and what it costs.',driver:'The name on your licence, used by the whole career.',set:'Controls, graphics and sound.',log:'What changed in each version of the game.'};
 const build=()=>{const menu=$('menu'),dock=$('gxDock'),drop=$('gxDrop');if(!menu||!dock||built)return;const old=[...dock.querySelectorAll('.gxm')];if(!old.length)return;built=true;
  const NM={career:'Career',quick:'Quick Play',garage:'Garage',brand:'Brand Central'},GO={career:'Enter career',garage:'Open garage',brand:'Browse brands'};
  cats=old.map((b,i)=>({k:b.dataset.k||'t'+i,n:NM[b.dataset.k]||(b.querySelector('b')?b.querySelector('b').textContent:'').replace(/NEW$/,'').trim(),old:b,items:()=>[{l:GO[b.dataset.k]||'Open',go:()=>b.click()}]}));
  const qi=cats.findIndex(c=>c.k==='quick');if(qi>=0)cats[qi].items=()=>[...drop.querySelectorAll('.gxi')].map(e=>({l:e.querySelector('span')?e.querySelector('span').textContent:e.textContent,lock:e.classList.contains('lock'),go:()=>e.click()}));
  cats.push({k:'driver',n:'Driver',items:()=>[{l:'Change driver name',go:()=>{P.registerDriver&&P.registerDriver(()=>{},{rename:1})}}]});
  cats.push({k:'set',n:'Settings',items:()=>[{l:'Open settings',go:()=>$('gxSet').click()}]});
  cats.push({k:'log',n:'Update log',items:()=>[{l:'What is new',go:()=>$('gxLog').click()}]});
  M=document.createElement('div');M.id='px';M.className='v4';
  M.innerHTML='<div class="pxcats"></div><div class="pxbars"></div><div class="pxcur"><small>NOW SHOWING</small><b></b></div><div class="pxdesc"></div><div class="pxft"><span><b>\u2191\u2193</b>Section</span><span><b>Enter</b>Select</span><span><b>Esc</b>Back</span></div>';
  for(let i=0;i<0;i++){const t=document.createElement('i');t.className='pxsh';t.style.cssText='left:'+(46+Math.random()*50)+'vw;top:'+(12+Math.random()*80)+'vh;--s:'+(10+Math.random()*30)+'px;--r:'+(Math.random()*360|0)+'deg;--d:'+(3+Math.random()*4)+'s;animation-delay:-'+(Math.random()*5)+'s';M.appendChild(t)}
  menu.insertBefore(M,menu.firstChild.nextSibling);document.body.classList.add('ps3m');
  const box=M.querySelector('.pxcats');
  cats.forEach((c,i)=>{const e=document.createElement('div');e.className='pxc4';e.innerHTML='<u>'+c.n+'</u><b>'+c.n+'</b>';e.onmouseenter=()=>{if(i!==ci)focus(i)};e.onclick=()=>{if(i!==ci)focus(i);run()};box.appendChild(e);c.e=e});
  focus(0,1);window.__lbDirty=1;sync()};
 const focus=(i,quiet)=>{ci=i;ii=0;lvl=0;window.__lbDirty=1;if(!quiet)sfx('move');cats.forEach((c,j)=>{c.e.classList.toggle('on',j===i);c.e.style.setProperty('--d',Math.abs(j-i))});draw()};
 const draw=()=>{if(!M)return;try{sync()}catch(e){}const c=cats[ci],its=c.items(),box=M.querySelector('.pxbars');box.innerHTML='';
  box.style.top=(c.e.offsetTop+M.querySelector('.pxcats').offsetTop)+'px';
  its.forEach((it,j)=>{const e=document.createElement('div');e.className='pxbar'+(it.lock?' lock':'')+(j===ii?' on':'');e.innerHTML='<span>'+it.l+'</span>'+(it.lock?'<em>SOON</em>':'');
   e.onmouseenter=()=>{if(ii!==j){ii=j;sfx('move');draw()}};e.onclick=()=>{ii=j;run()};box.appendChild(e)});
  M.querySelector('.pxdesc').textContent=DESC[c.k]||''};
 const enter=q=>{lvl=1;ii=0;if(!q)sfx('select');window.__lbDirty=1;draw()};const back=()=>{lvl=0;ii=0;sfx('back');window.__lbDirty=1;draw()};
 /* the chosen word turns over once more before the menu goes on: the hover effect, played for the click */
 let busy_=0;const run=()=>{/* the word starts turning and the screen changes in the same moment: nothing waits on the animation */try{const c=window.__cin;if(c&&c.press&&c.hasLabels())c.press(lvl?ii:ci)}catch(e){}run_()};
 const run_=q=>{const its=cats[ci].items();if(!lvl&&its.length>1){enter(q);return}if(lvl&&ii>=its.length){back();return}const it=its[ii];if(!it)return;if(it.lock){sfx('back');return}if(!q)sfx('select');it.go()};

 const mx=k=>Math.max(...P.CARS.map(c=>+c[k]||0),1);
 const BP='<svg viewBox="0 0 360 132"><path class="ln" d="M12 92 L34 88 L66 62 Q104 42 156 40 Q206 40 240 58 L304 68 Q338 74 350 88 L350 96 L12 96Z"/><path class="ln" d="M84 64 Q118 50 158 49 L158 66 L74 68Z M170 49 Q206 49 232 62 L226 68 L170 68Z"/><circle class="ln" cx="82" cy="96" r="17"/><circle class="ln" cx="82" cy="96" r="8"/><circle class="ln" cx="282" cy="96" r="17"/><circle class="ln" cx="282" cy="96" r="8"/><path class="dm" d="M12 118 H350 M12 113 V123 M350 113 V123 M82 108 V123 M282 108 V123"/><path class="dm" d="M362 40 V96 M357 40 H367 M357 96 H367"/><path class="dm" d="M12 30 H350" stroke-dasharray="2 3"/><text x="181" y="127" text-anchor="middle">OVERALL LENGTH</text><text x="47" y="116" text-anchor="middle">F</text><text x="316" y="116" text-anchor="middle">R</text><text x="12" y="24">SIDE ELEVATION  1:20</text></svg>';
 const spec=n=>{const c=P.CARS.find(q=>q.name===n);const el=M&&M.querySelector('.pxspec');if(!el)return;if(!c){el.innerHTML='';return}
  const row=(l,k)=>{const v=Math.round(100*(+c[k]||0)/mx(k));return '<div class="r"><span>'+l+'</span><em><i style="--v:'+v+'%"></i></em><b>'+v+'</b></div>'};
  el.innerHTML='<div class="hd"><span>CLASS <b>'+c.cls+'</b></span><span>'+(c.type||'')+'</span><span><b>'+(c.drive||'')+'</b></span></div>'+BP+row('TOP SPEED','top')+row('ACCELERATION','acc')+row('GRIP','grip')+row('BRAKING','brk')};
 /* a short fact on the right of each button */
 const note=k=>{try{const sv=P.SV();if(k==='career'||k==='car'){const n=P.gcTier&&P.gcTier().n;return n?n[0]+n.slice(1).toLowerCase():''}if(k==='garage'){const n=Object.values(sv.owned||{}).filter(v=>v>0).length;return n+(n===1?' car':' cars')}if(k==='brand')return new Set(P.CARS.map(c=>c.name.split(' ')[0])).size>20?'37 makers':'';if(k==='driver')return sv.name||'';if(k==='log')return'v'+(P.VERSION||'')}catch(e){}return''};
 let gen=0;const sync=()=>{try{const ci_=window.__cin;if(!ci_||!ci_.setLabels||!M)return;const c=cats[ci],its=c.items();ci_.setLabels(lvl?{gen:ci_.__g=(ci_.__g||0)+(window.__lbDirty?1:0),main:its.map(q=>q.l).concat(['Back']),sel:ii,sub:[],ssel:0,lock:its.map(q=>!!q.lock).concat([false])}:{gen:ci_.__g=(ci_.__g||0)+(window.__lbDirty?1:0),main:cats.map(q=>q.n),note:cats.map(q=>note(q.k)),sel:ci,sub:[],ssel:0,lock:[]});window.__lbDirty=0;document.body.classList.toggle('px3d',!!ci_.hasLabels())}catch(e){}};
 const mark=()=>{window.__lbDirty=1;sync()};
 const nm=()=>{if(!M)return;sync();try{const cur=window.__cin&&window.__cin.cur,n=cur&&cur.cars&&cur.cars[0]&&cur.cars[0][0];if(n&&n!==shown){shown=n;const b=M.querySelector('.pxcur b');b.classList.remove('sw');void b.offsetWidth;b.textContent=n;b.classList.add('sw')}}catch(e){}};
 addEventListener('keydown',e=>{if(!M||busy_||typeof scr==='undefined'||scr!=='menu'||document.getElementById('ps3Reg')||document.body.classList.contains('gxAsking'))return;if(e.target&&e.target.tagName==='INPUT')return;const k=e.code;
  const L=k==='ArrowLeft'||k==='KeyA',R=k==='ArrowRight'||k==='KeyD',U=k==='ArrowUp'||k==='KeyW',D_=k==='ArrowDown'||k==='KeyS',E=k==='Enter'||k==='NumpadEnter'||k==='Space',B=k==='Escape'||k==='Backspace';if(!(L||R||U||D_||E||(B&&lvl)))return;
  e.stopImmediatePropagation();e.preventDefault();const n=cats[ci].items().length+(lvl?1:0);
  if(lvl){if(U){ii=(ii+n-1)%n;sfx('move');draw()}else if(D_){ii=(ii+1)%n;sfx('move');draw()}else if(B||L)back();else run();return}
  if(U)focus((ci+cats.length-1)%cats.length);else if(D_)focus((ci+1)%cats.length);else if(R||E)run()},true);
 const hitOK=e=>!busy_&&typeof scr!=='undefined'&&scr==='menu'&&M&&!document.getElementById('ps3Reg')&&!document.body.classList.contains('gxAsking')&&!(e.target.closest&&e.target.closest('#pxBar'));
 let hx=-1,hy=-1;addEventListener('mousemove',e=>{if(!hitOK(e)||!window.__cin||!window.__cin.pick)return;if(e.clientX===hx&&e.clientY===hy)return;hx=e.clientX;hy=e.clientY;const h=window.__cin.pick(e.clientX,e.clientY);document.body.style.cursor=h?'pointer':'';if(!h)return;if(lvl){if(h.i!==ii){ii=h.i;sfx('move');draw()}}else if(h.i!==ci)focus(h.i)});
 addEventListener('click',e=>{if(!hitOK(e)||!window.__cin||!window.__cin.pick)return;const h=window.__cin.pick(e.clientX,e.clientY);if(!h){if(lvl)back();return}if(lvl){ii=h.i;run()}else{if(h.i!==ci)focus(h.i);run()}});
 setInterval(()=>{if(built){if(typeof scr!=='undefined'&&scr==='menu')nm();return}if(typeof scr!=='undefined'&&P.bootDone)build()},500);
}
})();
