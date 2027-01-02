/* ===== Poly GT layer: the flat screens (round 65, Dec 22, Hakan: "rework the other ui", "not everything has to be 3d", "I still want the elegance of gran turismo") =====
   The main menu keeps its 3D lettering. Every other screen follows one flat system, taken from the black and white showrooms:
   - black pages, white picture tiles, hairlines, no pills, no gloss, no glows
   - lists on the left in the menu's heavy capitals, the picture or the numbers on the right
   - the selected thing is always the menu's blue, as a solid block
   Rules start with html body#pg: one id more than anything in the older sheets, so this file wins and is the only place to change a screen's look. */
(function ui3(){'use strict';
const P=window.PT8;if(!P)return;document.body.id='pg';
const old=document.getElementById('ui3css');if(old)old.remove();
const css=document.createElement('style');css.id='ui3css';const CS=[];CS.push(`
html body#pg{--b:#2f9fe8;--b2:#7cc8ff;--k:#08090b;--w:#f4f5f7;--dm:#9da3ab;--ln:#ffffff26;--px:4.4vw;--tb:5.6vh;--ft:clamp(50px,7.6vh,72px);--sel:linear-gradient(90deg,var(--A2) 0 3px,#ffffff38 3px,#ffffff12);--gls:linear-gradient(180deg,#12161cd9,#0b0e13d9);--btn:linear-gradient(180deg,#4fb0f2,#2386d6);--A:#2f9fe8;--A2:#7cc8ff;
 --gxa:#2f9fe8;--gxaS:none;--gx:#121418;--gxhi:none;--gxb:#16181d;--GL:#16181d;--FB:#2f9fe8;--ac:#f4f5f7}
/* ---- page ---- */
html body#pg .v8s:not(#s8setup):not(#s8show):not(#s8career)::before,html body#pg #v8Bg{display:none!important}
html body#pg #s8pick,html body#pg #s8rally,html body#pg #s8cards,html body#pg #s8quick,html body#pg #s8res{background:var(--k)!important}
html body#pg #pxVg,html body#pg #pxFx,html body#pg #pxGh{display:none!important}
html body#pg.ps3m.px3d #pxVg{display:none!important}
/* ---- the strip along the bottom: the mirror of the top bar ---- */
html body#pg .foot8,html body#pg #s8show .bot{position:absolute!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;height:var(--ft)!important;min-height:0!important;box-sizing:border-box!important;margin:0!important;padding:0 var(--px)!important;display:flex!important;align-items:center!important;gap:14px!important;background:#000!important;border:0!important;box-shadow:inset 0 1px 0 #ffffff2e!important;backdrop-filter:none!important;z-index:20}
html body#pg .foot8::before,html body#pg .foot8::after,html body#pg #s8show .bot::before,html body#pg #s8show .bot::after{display:none!important}
html body#pg .btn,html body#pg #resBox button,html body#pg #ptOptions footer button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;height:clamp(32px,4.7vh,44px)!important;padding:0 22px!important;border-radius:0!important;background:#ffffff14!important;box-shadow:none!important;color:var(--w)!important;font:600 clamp(12px,1.75vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;text-shadow:none!important;transform:none!important;transition:background .12s,color .12s!important;filter:none!important}
html body#pg .btn::before,html body#pg .btn::after{display:none!important}
html body#pg .btn span{all:unset!important;font:inherit!important;letter-spacing:inherit!important}
html body#pg .btn:hover,html body#pg #resBox button:hover,html body#pg #ptOptions footer button:hover{background:var(--w)!important;color:#000!important}
html body#pg #resBox button.fxOn,html body#pg #resBox button.fxOn:hover{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important;box-shadow:none!important}html body#pg #resBox button.fxOn span{color:#0d1116!important}html body#pg #s8career .gcNone{margin:0 0 8px;padding:12px 14px;font:400 clamp(13px,1.9vh,17px)/1.4 var(--gt);color:#c3cbd7;background:linear-gradient(180deg,#12161cd9,#0b0e13d9);border:1px solid #ffffff1f}
html body#pg .btn.go{background:var(--b)!important;color:#fff!important;padding:0 34px!important}
html body#pg .btn.go:hover{background:var(--w)!important;color:#000!important}
html body#pg .btn.go:disabled,html body#pg .btn.go.dis,html body#pg .btn.go.off{background:#ffffff14!important;color:#ffffff70!important}
html body#pg .hint8{flex:1!important;display:flex!important;align-items:center;justify-content:center;gap:8px;margin:0!important;font:500 clamp(11px,1.55vh,14px) var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg .hint8 u{all:unset!important;font:600 clamp(10px,1.4vh,13px) var(--gt)!important;color:#fff!important;padding:0 7px!important;margin-left:10px!important;line-height:1.7!important;box-shadow:inset 0 0 0 1px #ffffff60!important;background:none!important;border-radius:0!important}
/* ---- circuit select: names on the left, the circuit fills the rest ---- */
html body#pg #s8pick .pkGrid{position:absolute!important;left:0!important;right:auto!important;top:var(--tb)!important;bottom:var(--ft)!important;width:33vw!important;height:auto!important;max-width:none!important;margin:0!important;padding:14.5vh 0 3vh!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;gap:0!important;overflow:hidden auto!important;scrollbar-width:none;mask-image:none!important;-webkit-mask-image:none!important;background:none!important}
html body#pg #s8pick .pk{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;flex:none!important;display:block!important;padding:0 1.6vw 0 var(--px)!important}
html body#pg #s8pick .pk::before,html body#pg #s8pick .pk::after{display:none!important}
html body#pg #s8pick .pk>canvas{display:none!important}
html body#pg #s8pick .pk .pkI{all:unset!important;display:flex!important;align-items:center!important;gap:14px!important;height:clamp(36px,5.7vh,56px)!important;box-sizing:border-box!important}
html body#pg #s8pick .pk .pkI b{all:unset!important;flex:1!important;font:500 clamp(17px,3vh,30px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffc8!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html body#pg #s8pick .pk .pkI small{all:unset!important;font:500 clamp(11px,1.6vh,14px) var(--gt)!important;color:var(--dm)!important;white-space:nowrap!important}
html body#pg #s8pick .pk:hover .pkI b{color:#fff!important}
html body#pg #s8pick .pk.sel{background:var(--sel)!important}
html body#pg #s8pick .pk.sel .pkI b,html body#pg #s8pick .pk.sel .pkI small{color:#fff!important}
html body#pg #s8pick .pk.sel>canvas:first-child{display:block!important;position:fixed!important;left:33vw!important;right:0!important;top:var(--tb)!important;bottom:var(--ft)!important;width:67vw!important;height:calc(100vh - var(--tb) - var(--ft))!important;object-fit:cover!important;border:0!important;filter:none!important;opacity:1!important;transform:none!important;animation:u3in .45s ease-out}
@keyframes u3in{from{opacity:0}to{opacity:1}}
html body#pg #s8pick .pk.pkAdd .pkI b{font-weight:600!important;letter-spacing:0!important;text-transform:none!important;font-size:clamp(14px,2.1vh,20px)!important;color:var(--b2)!important}
html body#pg #s8pick .pk.pkAdd .pkPlus{display:none!important}
html body#pg .u3h{position:absolute;left:var(--px);top:calc(var(--tb) + 4.4vh);z-index:6;margin:0;font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;color:#fff;text-transform:none;pointer-events:none}
html body#pg .u3h small{display:block;margin-top:1.1vh;font:400 clamp(12px,1.8vh,17px)/1 var(--gt);letter-spacing:0;text-transform:none;color:var(--dm)}
html body#pg .u3pk{position:absolute;left:33vw;right:0;bottom:var(--ft);z-index:5;box-sizing:border-box;display:flex;align-items:flex-end;gap:3vw;padding:9vh var(--px) 3vh 3vw;pointer-events:none;background:linear-gradient(0deg,#000000d8,#0000)}
html body#pg .u3pk canvas{width:17vw;height:20vh;object-fit:contain}
html body#pg .u3pk dl{margin:0 0 0 auto;display:flex;gap:2.6vw}
html body#pg .u3f{margin:0}html body#pg .u3f dt{font:500 clamp(11px,1.6vh,15px)/1 var(--gt);color:#ffffffb0}
html body#pg .u3f dd{margin:.9vh 0 0;font:300 clamp(22px,4.4vh,46px)/1 var(--gt);letter-spacing:-.02em;color:#fff;font-variant-numeric:tabular-nums}
html body#pg .u3f dd i{font:500 .42em var(--gt);letter-spacing:0;font-style:normal;margin-left:.2em;color:#ffffffc0}
html body#pg .u3no{position:absolute;left:33vw;right:0;top:var(--tb);bottom:var(--ft);display:none;flex-direction:column;align-items:flex-start;justify-content:center;padding:0 8vw 0 6vw;background:#f1f2f4;color:#0b0c0e}
html body#pg #s8pick.none .u3no{display:flex}html body#pg #s8pick.none .u3pk{display:none}
html body#pg .u3no b{font:300 clamp(26px,5.2vh,54px)/1.02 var(--gt);text-transform:none}
html body#pg .u3no p{margin:2.2vh 0 3.4vh;max-width:36em;font:400 clamp(14px,2.1vh,19px)/1.5 var(--gt);color:#3c4148}
html body#pg .u3no button{all:unset!important;cursor:pointer!important;background:var(--b)!important;color:#fff!important;font:600 clamp(13px,2vh,18px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;padding:1.9vh 2.2vw!important}
html body#pg .u3no button:hover{background:#0b0c0e}
/* ---- race setup: the live circuit stays, the options become one list on the left ---- */
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom):not(.cine) #prepVig{background:linear-gradient(90deg,var(--k) 0 36vw,#0000 36vw),linear-gradient(0deg,#0009,#0000 26%)!important}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCards:not(.g4){position:absolute!important;left:0!important;right:auto!important;top:15.6vh!important;bottom:0!important;height:auto!important;justify-content:flex-start!important;width:36vw!important;max-width:none!important;margin:0!important;padding:0 0 3.4vh!important;display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:0!important;max-height:none!important;overflow:hidden auto!important;scrollbar-width:none}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCard{display:contents!important}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCard h5{display:none!important}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCards:not(.g4) .gxr{flex:none!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;height:clamp(34px,5.3vh,52px)!important;padding:0 1.6vw 0 var(--px)!important;border-radius:0!important;background:none!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important;animation:none!important;transform:none!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr .l{font:400 clamp(14px,2.15vh,20px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffc8!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr .v{font:600 clamp(14px,2.15vh,20px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#fff!important;gap:12px!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr .v em{font:inherit!important;letter-spacing:0!important;text-transform:none!important;min-width:0!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr .v i{font:400 1.3em/1 var(--gt)!important;opacity:.55;padding:0 4px!important;background:none!important;box-shadow:none!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr.on{background:var(--sel)!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr.on .l,html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxCards:not(.g4) .gxr.on .v i{color:#fff!important;opacity:1}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxTn{position:absolute!important;left:var(--px)!important;top:3.4vh!important;bottom:auto!important;max-width:44vw!important;padding:0!important}
html body#pg #s8setup #gxSu.g2 .gxTn small{display:none!important}
html body#pg #s8setup.prepLive.pillOn #gxSu.g2 .gxTn>b{display:block!important;font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;text-shadow:none!important}
html body#pg #s8setup #gxSu.g2 .gxFacts{margin-top:1.1vh!important;gap:1.1vw!important;display:flex!important}
html body#pg #s8setup #gxSu.g2 .gxFacts span{all:unset!important;font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;color:#ffffffc8!important;text-transform:none!important}
html body#pg #s8setup #gxSu.g2 .gxMapBox{background:none!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important;right:var(--px)!important;top:auto!important;bottom:3.4vh!important;width:20vw!important;height:auto!important;mix-blend-mode:screen}
html body#pg #s8setup #gxSu.g2 .gxMapBox canvas{width:100%!important;height:auto!important;background:none!important;box-shadow:none!important}
/* ---- car step: name and numbers on the left, the car in the light, four actions along the bottom ---- */
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxHero{padding:0!important;margin:0!important;left:0!important;right:0!important}
html body#pg .gxP.solo{padding:0!important;top:0!important;bottom:0!important}
html body#pg .gxP.solo .gxSoloI,html body#pg #zoomCard .gxSoloI{position:absolute!important;left:var(--px)!important;top:4.4vh!important;width:min(20vw,340px)!important;margin:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important}
html body#pg .gxSoloI .gxGar{display:none!important}
html body#pg .gxSoloI .gxMk{order:1;font:500 clamp(13px,2vh,18px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffd0!important;margin-top:1.2vh!important}
html body#pg .gxSoloI .gxMk svg{width:24px!important;box-shadow:none!important}
html body#pg .gxSoloI h3{order:0;margin:0!important;font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;color:#fff!important;text-shadow:none!important;width:max-content;max-width:52vw}
html body#pg .gxSoloI .gxSub{order:2}html body#pg .gxSoloI .gxPill{order:2;align-self:flex-start;margin:2.4vh 0 0!important;padding:.9vh 12px!important;background:var(--b)!important;box-shadow:none!important;color:#fff!important;font:600 clamp(13px,1.9vh,17px)/1 var(--gt)!important}
html body#pg .gxSoloI .gxPK,html body#pg .gxSoloI .gxPD,html body#pg .gxSoloI .gxPTag{order:3;width:100%!important}
html body#pg .gxSoloI .gxPK{margin:2.2vh 0 0!important;padding:0!important;border:0!important;display:block!important}
html body#pg .gxSoloI .gxKV{display:flex!important;align-items:baseline!important;justify-content:space-between!important;padding:1.05vh 0!important;border-bottom:1px solid #ffffff2e;font:400 clamp(12px,1.85vh,17px)/1 var(--gt)!important;color:#ffffffb8!important}
html body#pg .gxSoloI .gxKV span{text-align:left!important}html body#pg .gxSoloI .gxKV b{font:600 clamp(13px,2vh,18px)/1 var(--gt)!important;color:#fff!important}
html body#pg .gxSoloI .gxPTag{display:none!important}
html body#pg .gxSoloI .gxPD{margin:2vh 0 0!important;padding:0!important;border:0!important;gap:1.5vh!important}
html body#pg .gxSoloI .gxPR{grid-template-columns:5.2em 1fr 4.4em!important;font:400 clamp(12px,1.85vh,17px)/1 var(--gt)!important}
html body#pg .gxSoloI .gxPR span{font:inherit!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb8!important}
html body#pg .gxSoloI .gxPR u{height:4px!important;background:#ffffff30!important}html body#pg .gxPR u i{background:#fff!important;box-shadow:none!important}
html body#pg .gxPR b,html body#pg .gxPR span{white-space:nowrap}html body#pg .gxSoloI .gxPR b{font:600 1em/1 var(--gt)!important}
html body#pg .gxP.solo .gxSB{position:absolute!important;left:0!important;right:0!important;bottom:0!important;margin:0!important;gap:0!important;padding:0 var(--px)!important;display:grid!important;grid-template-columns:repeat(4,1fr)!important;background:#000000b8!important;box-shadow:inset 0 1px 0 #ffffff2e!important}
html body#pg .gxP.solo .gxSB button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:grid!important;grid-template-columns:auto 1fr!important;column-gap:14px!important;align-items:center!important;align-content:center!important;height:clamp(58px,9.6vh,92px)!important;padding:0 1.4vw!important;color:#fff!important;border-right:1px solid #ffffff24!important;transition:background .12s!important}
html body#pg .gxP.solo .gxSB button:first-child{border-left:1px solid #ffffff24!important}
html body#pg .gxP.solo .gxSB button:hover{background:var(--sel)!important}html body#pg .gxP.solo .gxSB button:hover svg{transform:none!important}html body#pg .gxP.solo .gxSB button:hover small{color:#fff!important}
html body#pg .gxP.solo .gxSB svg{grid-row:1/3;width:clamp(26px,4.4vh,40px)!important;height:clamp(26px,4.4vh,40px)!important}
html body#pg .gxP.solo .gxSB span{margin:0!important;font:600 clamp(13px,2.05vh,19px)/1.1 var(--gt)!important;letter-spacing:0!important}
html body#pg .gxP.solo .gxSB button span:last-child{grid-row:1/3}
html body#pg .gxP.solo .gxSB small{margin-top:.5vh!important;max-width:none!important;font:400 clamp(11px,1.65vh,15px)/1.1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb0!important}
html body#pg .gxDots,html body#pg #suSteps{display:none!important}
/* ---- garage and dealer grids: categories on the left, white picture tiles ---- */
html body#pg #s8show.gv-grid{background:var(--k)!important}html body#pg #s8show #ptBrandBg{display:none!important}
html body#pg #s8show .lst.cards{position:absolute!important;left:0!important;right:0!important;top:var(--tb)!important;bottom:var(--ft)!important;width:auto!important;height:auto!important;max-height:none!important;margin:0!important;padding:4.4vh var(--px) 4vh calc(var(--px) + 19vw)!important;box-sizing:border-box!important;overflow:hidden auto!important;background:none!important;mask-image:none!important;-webkit-mask-image:none!important;scrollbar-width:thin;scrollbar-color:#ffffff40 #0000;scroll-padding-top:2vh;transform:none!important}
html body#pg #s8show .lst.cards .cats{position:fixed!important;left:0!important;top:calc(var(--tb) + 17.5vh)!important;width:calc(var(--px) + 16.4vw)!important;display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:0!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;backdrop-filter:none!important}
html body#pg #s8show .cats button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:space-between!important;height:clamp(28px,5vh,50px)!important;padding:0 1.1vw 0 var(--px)!important;font:500 clamp(15px,2.5vh,25px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb8!important}
html body#pg #s8show .cats button i{all:unset!important;font:500 clamp(11px,1.6vh,14px)/1 var(--gt)!important;letter-spacing:0!important;color:var(--dm)!important}
html body#pg #s8show .cats button:hover{color:#fff!important}
html body#pg #s8show .cats button.on{background:var(--sel)!important;color:#fff!important}html body#pg #s8show .cats button.on i{color:#fff!important}
html body#pg #s8show .gtools{all:unset!important;position:fixed!important;left:var(--px)!important;bottom:calc(var(--ft) + 2.6vh)!important;top:auto!important;display:block!important;z-index:4!important}
html body#pg #s8show .gtools em{display:none!important}
html body#pg #s8show .gtools button{all:unset!important;cursor:pointer!important;display:flex!important;align-items:center!important;gap:12px!important;font:500 clamp(12px,1.85vh,17px)/1 var(--gt)!important;color:#fff!important}
html body#pg #s8show .gtools button span{all:unset!important;display:block!important;width:18px!important;height:18px!important;box-shadow:inset 0 0 0 1.5px #ffffffa0!important;box-sizing:border-box!important}
html body#pg #s8show .gtools button span::before,html body#pg #s8show .gtools button span::after{display:none!important}
html body#pg #s8show .gtools button.on span{background:var(--sel)!important;box-shadow:inset 0 0 0 3px #08090b,0 0 0 1.5px var(--b)!important}
html body#pg #s8show .gh{all:unset!important;display:flex!important;align-items:baseline!important;gap:12px!important;margin:3.6vh 0 1.6vh!important;font:500 clamp(16px,2.7vh,28px)/1 var(--gt)!important;letter-spacing:0!important;color:#fff!important;text-transform:none!important;scroll-margin-top:2vh!important}
html body#pg #s8show .gh::before,html body#pg #s8show .gh::after{display:none!important}
html body#pg #s8show .gh:first-of-type,html body#pg #s8show .cats+.gh{margin-top:0!important}
html body#pg #s8show .gh i{all:unset!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;color:var(--dm)!important}
html body#pg #s8show .gg,html body#pg .mkg{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(clamp(170px,16.4vw,300px),1fr))!important;gap:clamp(10px,1.3vw,22px)!important;margin:0!important;padding:0!important}
html body#pg .gc{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:grid!important;grid-template-columns:1fr auto!important;column-gap:10px!important;align-content:start!important;background:#fff!important;color:#0b0c0e!important;outline:0 solid var(--b)!important;transition:outline-width .1s!important;transform:none!important;filter:none!important;opacity:1!important;box-shadow:none!important;overflow:hidden!important;position:relative!important}
html body#pg .gc::before,html body#pg .gc::after{display:none!important}
html body#pg .gc .th{all:unset!important;grid-column:1/3!important;display:block!important;background:linear-gradient(180deg,#f7f8f9 0,#e3e5e9 62%,#cfd2d7 63%,#eceef0 100%)!important}
html body#pg .gc .th{overflow:hidden!important;padding:0!important}html body#pg .gc .th::before,html body#pg .gc .th::after{display:none!important}
html body#pg .gc .th canvas{display:block!important;width:100%!important;height:auto!important;filter:none!important;background:none!important;box-shadow:none!important;scale:1.45;translate:0 -4%}
html body#pg .gc b,html body#pg .gc .nm{all:unset!important;grid-column:1/3!important;min-width:0!important;padding:11px 12px 0!important;font:600 clamp(11px,1.7vh,15px)/1.15 var(--gt)!important;color:#0b0c0e!important;letter-spacing:-.005em!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html body#pg .gc small{all:unset!important;grid-column:1/3!important;display:flex!important;align-items:center!important;gap:8px!important;padding:7px 12px 11px!important;font:500 clamp(10px,1.55vh,14px)/1 var(--gt)!important;color:#5a6068!important;white-space:nowrap!important}
html body#pg .cls{all:unset!important;display:inline-grid!important;place-items:center!important;min-width:1.7em!important;height:1.7em!important;font:600 clamp(10px,1.5vh,13px)/1 var(--gt)!important;background:#0b0c0e!important;color:#fff!important;text-shadow:none!important}
html body#pg .gc.lock .th canvas{filter:none!important;opacity:.62!important}
html body#pg .gc.lock{background:#d9dbdf!important}html body#pg .gc.lock .th{background:linear-gradient(180deg,#d5d8dc 0,#c4c7cc 62%,#b3b7bd 63%,#c9ccd1 100%)!important}
html body#pg .gc.lock b{color:#4a4f56!important}
html body#pg .gc:hover,html body#pg .gc.sel,html body#pg .gc.foc,html body#pg .gc.on{background:var(--sel)!important;outline-width:4px!important;transform:none!important;box-shadow:none!important}
html body#pg .gc:hover b,html body#pg .gc.sel b,html body#pg .gc.foc b,html body#pg .gc:hover small,html body#pg .gc.sel small,html body#pg .gc.foc small{color:#fff!important}
html body#pg #s8show .cats button,html body#pg #s8show .gh,html body#pg #s8show .gtools button,html body#pg #s8show .gtools{background:none!important;box-shadow:none!important;border:0!important;text-shadow:none!important}
html body#pg #s8show .cats button.on{background:var(--sel)!important}
html body#pg #s8show.gv-grid,html body#pg #s8show.gv-grid .lst.cards{background:var(--k)!important}
html body#pg #s8show.gv-grid #shAct,html body#pg #s8show.gv-grid #shLv,html body#pg #s8show.gv-grid #shNav,html body#pg #s8show.gv-grid #shTabs,html body#pg #s8show.gv-grid #shSw,html body#pg #s8show.u3mk #shAct,html body#pg #s8show.u3mk #shLv,html body#pg #s8show.u3mk #shNav,html body#pg .btn[style*="display: none"],html body#pg .btn[style*="display:none"]{display:none!important}
html body#pg #s8setup #gxSu.g2{position:absolute!important;left:0!important;right:0!important;top:var(--tb)!important;bottom:var(--ft)!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;max-width:none!important}
html body#pg #s8setup #gxSu.g2 .gxHero{position:absolute!important;inset:0!important;margin:0!important;padding:0!important;height:auto!important;width:auto!important;border:0!important;box-shadow:none!important}
/* ---- Brand Central: badges on white ---- */
html body#pg #s8show.u3mk{background:var(--k)!important}
html body#pg #s8show.u3mk .lst{position:absolute!important;left:0!important;right:0!important;top:var(--tb)!important;bottom:var(--ft)!important;width:auto!important;height:auto!important;max-height:none!important;margin:0!important;padding:17vh var(--px) 5vh!important;box-sizing:border-box!important;overflow:hidden auto!important;background:var(--k)!important;mask-image:none!important;-webkit-mask-image:none!important;scrollbar-width:none}
html body#pg #s8show.u3mk .u3h{z-index:7}
html body#pg .mkg{grid-template-columns:repeat(auto-fill,minmax(max(170px,14vw),1fr))!important;letter-spacing:0!important;gap:clamp(8px,1vw,18px)!important}
html body#pg .mk{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:grid!important;grid-template-columns:1fr auto!important;grid-template-rows:minmax(0,1fr) auto auto!important;aspect-ratio:1.18!important;background:#fff!important;color:#0b0c0e!important;outline:0 solid var(--b)!important;transition:outline-width .1s!important;transform:none!important}
html body#pg .mk::before,html body#pg .mk::after{display:none!important}
html body#pg .mk .mklogo{all:unset!important;grid-column:1/3!important;display:grid!important;place-items:center!important;width:auto!important;height:auto!important;min-height:0!important;padding:1.6vh 1.2vw .6vh!important;background:none!important;filter:none!important}
html body#pg .mk .mklogo img,html body#pg .mk .mklogo svg{display:block!important;max-width:68%!important;max-height:100%!important;width:68%!important;height:100%!important;object-fit:contain!important;filter:none!important}
html body#pg .mk b{all:unset!important;grid-column:1/3!important;padding:0 12px!important;font:600 clamp(11px,1.8vh,16px)/1.1 var(--gt)!important;color:#0b0c0e!important;letter-spacing:-.005em!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html body#pg .mk>span:not(.mklogo),html body#pg .mk small{all:unset!important;padding:6px 12px 12px!important;font:500 clamp(10px,1.5vh,13px)/1 var(--gt)!important;color:#5a6068!important;white-space:nowrap!important}
html body#pg .mk:hover,html body#pg .mk.sel,html body#pg .mk.foc,html body#pg .mk.on{outline-width:4px!important;transform:none!important;box-shadow:none!important}
html body#pg .mk:hover b,html body#pg .mk.sel b,html body#pg .mk.foc b{color:var(--b)!important}
/* ---- one car on the turntable ---- */
html body#pg #s8show:not(.gv-grid):not(.u3mk) .stat{position:absolute!important;left:auto!important;right:0!important;top:var(--tb)!important;bottom:var(--ft)!important;width:clamp(300px,27vw,460px)!important;height:auto!important;max-height:none!important;margin:0!important;padding:4.4vh var(--px) 3vh 2vw!important;box-sizing:border-box!important;overflow:hidden auto!important;scrollbar-width:none;background:var(--k)!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important;transform:none!important}
html body#pg .stat .nm{font:500 clamp(18px,3.1vh,32px)/1.05 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;color:#fff!important}
html body#pg .stat .tp{margin:1vh 0 0!important;padding:0!important;border:0!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:capitalize!important;color:var(--dm)!important}
html body#pg .stat .pp{display:flex!important;align-items:center!important;gap:12px!important;margin:2.4vh 0 1.4vh!important;padding:0!important;border:0!important}
html body#pg .stat .pp small{order:3;margin:0!important;font:400 clamp(11px,1.6vh,14px)/1.2 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg .stat .pp b{order:1;margin:0!important;font:300 clamp(34px,7vh,72px)/.9 var(--gt)!important;letter-spacing:-.04em!important;color:#fff!important}
html body#pg .stat .pp .cls{order:2;background:var(--b)!important;font-size:clamp(14px,2.2vh,20px)!important}
html body#pg .stat .bar{display:grid!important;grid-template-columns:6.2em minmax(0,1fr) 4.4em!important;gap:12px!important;align-items:center!important;margin:0!important;padding:.95vh 0!important;border:0!important}
html body#pg .stat .bar span,html body#pg .stat .bar em{font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;color:#ffffffc8!important;text-transform:none!important}
html body#pg .stat .bar em{font-weight:700!important;color:#fff!important;text-align:right!important}
html body#pg .stat .bar i{height:4px!important;background:#ffffff30!important;box-shadow:none!important}html body#pg .stat .bar i u{background:#fff!important;box-shadow:none!important;height:100%!important}
html body#pg .stat .fxrow{display:flex!important;gap:18px!important;margin:1.4vh 0!important;padding:0!important}
html body#pg .stat .fx{all:unset!important;font:500 clamp(11px,1.65vh,15px)/1 var(--gt)!important;color:#fff!important}html body#pg .stat .fx.dn{color:#ff8a7a!important}html body#pg .stat .fx.up{color:#7fe08a!important}
html body#pg .stat .gears9{gap:0!important;margin:1.6vh 0!important;border:0!important;row-gap:1.2vh!important}
html body#pg .stat .gears9>div{all:unset!important;box-shadow:inset 1px 0 0 #ffffff33!important;padding-left:9px!important;font:300 clamp(15px,2.5vh,24px)/1 var(--gt)!important;color:#fff!important}
html body#pg .stat .gears9 small{all:unset!important;display:block!important;margin-bottom:5px!important;font:400 clamp(10px,1.4vh,12px)/1 var(--gt)!important;color:var(--dm)!important;text-transform:capitalize!important}
html body#pg .stat .spec{display:flex!important;justify-content:space-between!important;margin:0!important;padding:1.4vh 0!important;border:0!important;border-top:1px solid var(--ln)!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffc8!important}
html body#pg .stat .spec b{font:600 1em/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#fff!important}
html body#pg .stat .tune{margin:0!important;padding:1.4vh 0 0!important;border:0!important;border-top:1px solid var(--ln)!important}
html body#pg .stat .tune .th{display:flex!important;align-items:center!important;justify-content:space-between!important;margin:0 0 .6vh!important;background:none!important}html body#pg .stat .tune .th b{font:500 clamp(14px,2.2vh,20px)/1 var(--gt)!important;letter-spacing:0!important;color:#fff!important}
html body#pg .stat .tune .tr{display:grid!important;grid-template-columns:1fr auto auto auto 4em!important;gap:9px!important;align-items:center!important;margin:0!important;padding:.55vh 0!important}
html body#pg .stat .tune .tr span:first-child{font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;color:#ffffffc8!important}
html body#pg .stat .tune .tr em{font:600 clamp(11px,1.6vh,14px)/1 var(--gt)!important;letter-spacing:0!important;text-align:right!important;text-transform:capitalize!important}
html body#pg .stat .btn.sm{height:clamp(24px,3.4vh,32px)!important;padding:0 11px!important;font-size:clamp(11px,1.6vh,14px)!important}
html body#pg .stat .pp5{gap:3px!important}html body#pg .stat .pp5 i{width:4px!important;height:14px!important;background:#ffffff38!important;box-shadow:none!important}html body#pg .stat .pp5 i.ctr{background:#fff!important}html body#pg .stat .pp5 i.on{background:var(--b)!important}
html body#pg .stat .tune .tn{font:400 clamp(11px,1.55vh,14px)/1.45 var(--gt)!important;letter-spacing:0!important;color:var(--dm)!important;margin-top:1.2vh!important}
html body#pg #s8show .gtmk{left:var(--px)!important;top:calc(var(--tb) + 4.4vh)!important}
html body#pg #s8show .gtmk b{font:300 clamp(24px,4.8vh,52px)/1 var(--gt)!important;letter-spacing:-.005em!important}
html body#pg #s8show .gtmk>span:not(.mklogo){font:400 clamp(13px,2.1vh,19px)/1 var(--gt)!important;letter-spacing:0!important;color:#ffffffc8!important}
html body#pg #s8show .gtmk .cl i{all:unset!important;margin-right:16px!important;font:500 clamp(12px,1.8vh,16px)/1 var(--gt)!important;color:#fff!important;text-transform:capitalize!important}
html body#pg #s8show .gnav{display:flex;align-items:center;gap:0!important}html body#pg #s8show .gnav em{padding:0 16px!important;font:500 clamp(12px,1.75vh,16px)/1 var(--gt)!important;letter-spacing:0!important;color:#fff!important}
html body#pg #s8show .drag{display:none!important}
html body#pg .stat .bar,html body#pg .stat .tr{width:100%!important;max-width:100%!important;box-sizing:border-box!important}
html body#pg #s8show.u3gar:not(.gv-grid):not(.u3mk) .stat{right:auto!important;left:0!important;padding:4.4vh 1.8vw 3vh var(--px)!important;width:clamp(320px,31vw,500px)!important}
/* ---- settings: sections on the left, one line per setting ---- */
html body#pg #ptOptions{background:var(--k)!important;padding:0!important;display:block!important}
html body#pg.ptPause #ptOptions{background:#08090bf5!important}
/* closed until the game opens it: before the first show() it has no inline style at all */
html body#pg #ptOptions:not([style*="grid"]){display:none!important}
html body#pg #ptOptions section{all:unset!important;position:absolute!important;inset:0!important}
html body#pg #ptOptions h2{all:unset!important;display:block!important;position:absolute!important;left:var(--px)!important;top:calc(var(--tb) + 4.4vh)!important;font:300 0/1 var(--gt)!important;color:#fff!important}
html body#pg #ptOptions h2::after{content:"Settings";font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt);letter-spacing:-.005em;text-transform:none}
html body#pg #ptOptions nav{all:unset!important;position:absolute!important;left:0!important;top:calc(var(--tb) + 14.5vh)!important;width:33vw!important;display:flex!important;flex-direction:column!important}
html body#pg #ptOptions nav button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;height:clamp(34px,5.7vh,56px)!important;padding:0 1.6vw 0 var(--px)!important;font:500 clamp(17px,3vh,30px)/clamp(34px,5.7vh,56px) var(--gt)!important;letter-spacing:0!important;color:#ffffffc8!important;text-transform:none!important}
html body#pg #ptOptions nav button:hover{color:#fff!important}html body#pg #ptOptions nav button.sel{background:var(--sel)!important;color:#fff!important}
html body#pg #ptOptions main{all:unset!important;position:absolute!important;left:38vw!important;right:var(--px)!important;top:calc(var(--tb) + 14.5vh)!important;bottom:calc(var(--ft) + 2vh)!important;overflow:hidden auto!important;scrollbar-width:none!important;display:block!important}
html body#pg #ptOptions label{all:unset!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;gap:18px!important;min-height:clamp(34px,5.7vh,56px)!important;border-bottom:1px solid var(--ln)!important}
html body#pg #ptOptions label span{all:unset!important;flex:1!important;font:400 clamp(14px,2.15vh,20px)/1.1 var(--gt)!important;text-transform:lowercase!important;color:#ffffffd8!important}
html body#pg #ptOptions label span::first-letter{text-transform:none!important}
html body#pg #ptOptions label span{display:block!important}
html body#pg #ptOptions output{font:600 clamp(14px,2.15vh,20px)/1 var(--gt)!important;color:#fff!important;font-variant-numeric:tabular-nums}
html body#pg #ptOptions select,html body#pg #ptOptions label button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;min-width:5em!important;height:clamp(26px,3.9vh,38px)!important;padding:0 14px!important;text-align:center!important;font:600 clamp(12px,1.85vh,17px)/clamp(26px,3.9vh,38px) var(--gt)!important;background:#ffffff1a!important;color:#fff!important}
html body#pg #ptOptions select option{background:#16181d!important;color:#fff!important}
html body#pg #ptOptions label button.sel,html body#pg #ptOptions label button.on{background:var(--sel)!important;color:#fff!important}
html body#pg #ptOptions input[type=range]{-webkit-appearance:none!important;appearance:none!important;width:17vw!important;height:20px!important;background:linear-gradient(#ffffff50,#ffffff50) center/100% 2px no-repeat!important;box-shadow:none!important;margin:0!important;cursor:pointer;border:0!important;accent-color:var(--b)}
html body#pg #ptOptions input[type=range]::-webkit-slider-runnable-track{height:20px!important;background:none!important;border:0!important;box-shadow:none!important}
html body#pg #ptOptions input[type=range]::-webkit-slider-thumb{-webkit-appearance:none!important;width:8px!important;height:20px!important;margin:0!important;background:#fff!important;border:0!important;border-radius:0!important;box-shadow:none!important}
html body#pg #ptOptions input[type=range]:hover::-webkit-slider-thumb{background:var(--sel)!important}
html body#pg #ptOptions footer{all:unset!important;position:absolute!important;left:0!important;right:0!important;bottom:0!important;height:var(--ft)!important;box-sizing:border-box!important;padding:0 var(--px)!important;display:flex!important;align-items:center!important;gap:14px!important;background:#000!important;box-shadow:inset 0 1px 0 #ffffff2e!important}
html body#pg #ptOptions p{all:unset!important;position:absolute!important;right:var(--px)!important;bottom:0!important;height:var(--ft)!important;display:flex!important;align-items:center!important;font:0/0 var(--gt)!important}
html body#pg #ptOptions p::after{content:"Changes are saved as you make them";font:400 clamp(12px,1.75vh,16px)/1 var(--gt);color:var(--dm)}
/* ---- update log ---- */
html body#pg #ptLog{background:var(--k)!important;backdrop-filter:none!important}
html body#pg #ptLog .cols{position:absolute!important;inset:var(--tb) 0 var(--ft)!important;display:block!important;margin:0!important;padding:0!important;gap:0!important;background:none!important;border:0!important;box-shadow:none!important}
html body#pg #ptLog .pnl{all:unset!important;position:absolute!important;top:0!important;bottom:0!important;overflow:hidden auto!important;scrollbar-width:none!important;background:none!important}
html body#pg #ptLog .lgL{left:0!important;width:33vw!important;top:14.5vh!important}
html body#pg #ptLog .lgD{left:38vw!important;right:var(--px)!important;padding:4.4vh 0 4vh!important;box-sizing:border-box!important}
html body#pg #ptLog .lgS{padding:2vh 0 1vh var(--px)!important;margin:0!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}html body#pg #ptLog .lgS:first-child{padding-top:0!important}
html body#pg #ptLog .lgR{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;display:flex!important;align-items:center!important;gap:14px!important;width:100%!important;height:clamp(30px,4.7vh,46px)!important;padding:0 1.6vw 0 var(--px)!important;color:#fff!important}
html body#pg #ptLog .lgR b{all:unset!important;flex:none!important;width:3.1em!important;font:500 clamp(14px,2.2vh,20px)/1 var(--gt)!important;color:#fff!important;text-transform:none!important}
html body#pg #ptLog .lgR span{all:unset!important;flex:1!important;min-width:0!important;font:400 clamp(12px,1.85vh,17px)/1.2 var(--gt)!important;color:#ffffffc0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html body#pg #ptLog .lgR:hover span{color:#fff!important}html body#pg #ptLog .lgR.on{background:var(--sel)!important}html body#pg #ptLog .lgR.on span{color:#fff!important}
html body#pg #ptLog .vv{border:0!important;padding:0!important}html body#pg #ptLog .vv b{font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important}
html body#pg #ptLog .vv small{font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg #ptLog .lgD h3{margin:1.4vh 0 2.4vh!important;font:400 clamp(16px,2.6vh,25px)/1.2 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#fff!important}
html body#pg #ptLog .lgD li{padding:1.5vh 0!important;border-bottom:1px solid var(--ln)!important;font:400 clamp(13px,1.95vh,18px)/1.5 var(--gt)!important;color:#ffffffd0!important;max-width:46em}html body#pg #ptLog .lgD li::before{display:none!important}
/* ---- pause ---- */
html body#pg #pause{background:linear-gradient(90deg,#08090b 0 33vw,#08090b40 33vw)!important;backdrop-filter:none!important;display:none}
html body#pg.ptPause #pause{display:block!important}
html body#pg #pause .w{all:unset!important;position:absolute!important;left:0!important;top:0!important;bottom:0!important;width:33vw!important;display:block!important}
html body#pg #pause .tb{all:unset!important;position:absolute!important;left:var(--px)!important;top:calc(var(--tb) + 4.4vh)!important;font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;color:#fff!important}
html body#pg #pause .tb::before,html body#pg #pause .tb::after{display:none!important}
html body#pg #pause .b{all:unset!important;position:absolute!important;left:0!important;right:0!important;top:calc(var(--tb) + 18vh)!important;display:flex!important;flex-direction:column!important}
html body#pg #pause .b button{all:unset!important;box-sizing:border-box!important;cursor:pointer!important;height:clamp(42px,7vh,70px)!important;padding:0 var(--px)!important;font:400 clamp(19px,3.5vh,36px)/clamp(42px,7vh,70px) var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffc8!important}
html body#pg #pause .b button::before,html body#pg #pause .b button::after{display:none!important}
html body#pg #pause .b button:hover,html body#pg #pause .b button:focus,html body#pg #pause .b button.fxOn{background:var(--sel)!important;color:#fff!important}
/* ---- driver registration ---- */
html body#pg #ps3Reg{background:var(--k)!important;align-items:center!important}html body#pg #ps3Reg canvas.wv{display:none!important}
html body#pg #ps3Reg .hd{left:0!important;right:0!important;top:0!important;height:var(--tb)!important;padding:0 var(--px)!important;box-sizing:border-box!important;background:#000!important;align-items:center!important;letter-spacing:.3em!important;font:400 clamp(10px,1.55vh,13px)/1 var(--gt)!important}
html body#pg #ps3Reg .hd::after{left:var(--px)!important;right:var(--px)!important;bottom:0!important}html body#pg #ps3Reg .hd b{font:600 clamp(15px,2.5vh,24px)/1 var(--gt)!important;letter-spacing:.34em!important}
html body#pg #ps3Reg .hd i{letter-spacing:0!important}
html body#pg #ps3Reg .ttl{align-self:flex-start;font:300 clamp(26px,5vh,54px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;text-shadow:none!important}
html body#pg #ps3Reg .sub{align-self:flex-start;text-align:left!important;font:400 clamp(12px,1.85vh,17px)/1.45 var(--gt)!important}
html body#pg #ps3Reg .lic{background:#fff!important;color:#0b0c0e!important;border-radius:0!important;box-shadow:none!important}html body#pg #ps3Reg .lic::before{display:none!important}
html body#pg #ps3Reg .lic .t{font:600 clamp(10px,1.5vh,13px)/1 var(--gt)!important;letter-spacing:0!important}html body#pg #ps3Reg .lic .t b{font:500 clamp(14px,2.3vh,20px)/1 var(--gt)!important;color:#0b0c0e!important;letter-spacing:0!important}html body#pg #ps3Reg .lic .t span{color:#0b0c0e!important}
html body#pg #ps3Reg .lic .nm{font:300 clamp(24px,3.2vw,50px)/1.05 var(--gt)!important;letter-spacing:-.01em!important;color:#0b0c0e!important}
html body#pg #ps3Reg .lic .bar{height:8px!important;background:linear-gradient(90deg,var(--b) 0 62%,#0b0c0e 62%)!important}html body#pg #ps3Reg .lic .ft{font:500 clamp(10px,1.5vh,13px)/1 var(--gt)!important;letter-spacing:0!important;color:#5a6068!important}
html body#pg #ps3Reg .kb{gap:3px!important}html body#pg #ps3Reg .k,html body#pg #ps3Cf .k{border-radius:0!important;background:#ffffff14!important;box-shadow:none!important;color:#fff!important;font:600 clamp(15px,2.4vh,22px)/1 var(--gt)!important;transform:none!important}
html body#pg #ps3Reg .k.act{font:600 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important}
html body#pg #ps3Reg .k:hover{background:#ffffff38!important}html body#pg #ps3Reg .k.on,html body#pg #ps3Cf .k.on,html body#pg #ps3Cf .k:hover{background:var(--sel)!important;color:#fff!important}
html body#pg #ps3Reg .ft2{left:0!important;right:0!important;bottom:0!important;height:var(--ft)!important;align-items:center!important;background:#000!important;box-shadow:inset 0 1px 0 #ffffff2e!important;font:500 clamp(11px,1.55vh,14px)/1 var(--gt)!important;letter-spacing:0!important;color:var(--dm)!important}
html body#pg #ps3Reg .ft2 b{border-radius:0!important;background:none!important;box-shadow:inset 0 0 0 1px #ffffff60!important;font:600 clamp(10px,1.4vh,13px)/1.7 var(--gt)!important}
html body#pg #ps3Cf{background:#000000d0!important}html body#pg #ps3Cf .bx{border-radius:0!important;border:0!important;background:#fff!important;color:#0b0c0e!important;text-align:left!important;box-shadow:none!important}html body#pg #ps3Cf h3{font:400 clamp(15px,2.2vh,20px)/1.2 var(--gt)!important;letter-spacing:0!important}html body#pg #ps3Cf .n{color:#0b0c0e!important;text-shadow:none!important;font:300 clamp(28px,5vh,52px)/1 var(--gt)!important;letter-spacing:-.01em!important}html body#pg #ps3Cf p{color:#4a4f56!important;font:400 clamp(13px,1.9vh,17px)/1.5 var(--gt)!important}html body#pg #ps3Cf .bt{justify-content:flex-start!important}html body#pg #ps3Cf .k{background:#0b0c0e!important}
html body#pg .mk.dk{background:#0b0c0e!important;box-shadow:inset 0 0 0 1px #ffffff2e!important}html body#pg .mk.dk b{color:#fff!important}html body#pg .mk.dk>span:not(.mklogo),html body#pg .mk.dk small{color:var(--dm)!important}
html body#pg #s8show .gtstrip{left:0!important;right:clamp(300px,27vw,460px)!important;bottom:var(--ft)!important;box-sizing:border-box!important;padding:0 var(--px) 2.6vh!important;gap:clamp(8px,.8vw,14px)!important;overflow:auto hidden!important;scrollbar-width:none;background:none!important;mask-image:none!important;-webkit-mask-image:none!important}
html body#pg #s8show .gtstrip .gc{flex:none!important;width:clamp(120px,11.4vw,200px)!important}
html body#pg #s8show .gtstrip .gc:hover,html body#pg #s8show .gtstrip .gc.sel,html body#pg #s8show .gtstrip .gc.on{outline-width:0!important}
/* ---- career: the garage scene stays; talk, cars and the career menu are black columns at the edge, like pause ---- */
html body#pg #s8career.gcOn .gcMenu,html body#pg #s8career.gcOn .gcDlg{position:absolute!important;top:var(--tb)!important;bottom:var(--ft)!important;height:auto!important;max-height:none!important;width:33vw!important;box-sizing:border-box!important;margin:0!important;padding:4.4vh 0 3vh!important;background:var(--k)!important;border:0!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important;display:flex!important;flex-direction:column!important;transform:none!important;transition:opacity .18s!important}
html body#pg #s8career.gcOn .gcMenu{left:0!important;right:auto!important}
html body#pg #s8career.gcOn .gcDlg{right:0!important;left:auto!important}html body#pg #s8career.gcOn.cars .gcDlg{left:0!important;right:auto!important}
html body#pg #s8career.gcOn .gcPf2{display:block!important;margin:0 0 5vh!important;padding:0 var(--px)!important;border:0!important}html body#pg #s8career.gcOn .gcPf2 .av{display:none!important}
html body#pg #s8career.gcOn .gcPf2 b{font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;color:#fff!important}
html body#pg #s8career.gcOn .gcPf2 small{margin-top:1.1vh!important;font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;letter-spacing:0!important;color:var(--dm)!important;text-transform:none!important}
html body#pg #s8career.gcOn .gcDlg h6{margin:0 0 3vh!important;padding:0 2.2vw!important;display:flex!important;align-items:baseline!important;font:500 clamp(18px,3.4vh,34px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;color:#fff!important}
html body#pg #s8career.gcOn .gcDlg h6:empty{display:none!important}html body#pg #s8career.gcOn .gcDlg h6 span{font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg #s8career.gcOn .gcCh{display:flex!important;flex-direction:column!important;gap:0!important;margin:0!important;padding:0!important;overflow:hidden auto!important;scrollbar-width:none;min-height:0}
html body#pg #s8career.gcOn .gcDlg:not(:has(h6:not(:empty))) .gcCh{margin-top:auto!important;margin-bottom:auto!important}
html body#pg #s8career.gcOn .gcRow{flex:none!important;flex-direction:row!important;justify-content:flex-start!important;gap:14px!important;height:auto!important;min-height:clamp(46px,7.4vh,74px)!important;padding:8px 2.2vw!important;border-radius:0!important;border:0!important;background:none!important;box-shadow:none!important;text-shadow:none!important;color:#ffffffd0!important;font:600 clamp(15px,2.5vh,24px)/1.15 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;transform:none!important}
html body#pg #s8career.gcOn .gcMenu .gcRow{padding:0 var(--px)!important;font:500 clamp(17px,3vh,30px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important}
html body#pg #s8career.gcOn .gcRow .mi{display:none!important}
html body#pg #s8career.gcOn .gcRow span{flex:1!important;white-space:normal!important}
html body#pg #s8career.gcOn .gcRow em{order:3!important;margin:0!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:lowercase!important;color:var(--dm)!important}
html body#pg #s8career.gcOn .gcRow::after,html body#pg #s8career.gcOn .gcO::after{display:none!important}
html body#pg #s8career.gcOn .gcRow:hover{background:none!important;color:#fff!important}
html body#pg #s8career.gcOn .gcRow.on{background:var(--sel)!important;color:#fff!important;padding-left:2.2vw!important}html body#pg #s8career.gcOn .gcMenu .gcRow.on{padding-left:var(--px)!important}html body#pg #s8career.gcOn .gcRow.on em{color:#fff!important}
html body#pg #s8career.gcOn .gcO{border-radius:0!important;border:0!important;background:none!important;box-shadow:none!important;padding:1.4vh 2.2vw!important;margin:0!important;transform:none!important}
html body#pg #s8career.gcOn .gcO.on{background:var(--sel)!important}
html body#pg #s8career.gcOn .gcO b{font:600 clamp(14px,2.2vh,20px)/1.15 var(--gt)!important;letter-spacing:0!important;color:#fff!important;text-transform:none!important}
html body#pg #s8career.gcOn .gcO em,html body#pg #s8career.gcOn .gcO small{font-family:var(--gt)!important;font-size:clamp(11px,1.65vh,15px)!important;font-weight:400!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb8!important}html body#pg #s8career.gcOn .gcO.on em,html body#pg #s8career.gcOn .gcO.on small{color:#fff!important}
html body#pg #s8career.gcOn .gcO .sw{border-radius:0!important;background-color:#eceef0!important;box-shadow:none!important}
html body#pg #s8career.gcOn .gcBox{left:0!important;bottom:calc(var(--ft) + 4vh)!important;width:min(58vw,1050px)!important;padding:2.4vh 2.4vw 2.4vh var(--px)!important;align-items:flex-start!important}
html body#pg #s8career.gcOn .gcBox .pic{border-radius:0!important;width:clamp(56px,9vh,86px)!important;height:clamp(56px,9vh,86px)!important;background:#eceef0!important;color:#0b0c0e!important;box-shadow:none!important;font:300 clamp(24px,4.4vh,44px)/1 var(--gt)!important}
html body#pg #s8career.gcOn .gcBox .nm b,html body#pg #s8career.gcOn .gcBub b{font:500 clamp(15px,2.4vh,22px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#fff!important}
html body#pg #s8career.gcOn .gcBox .nm small{font:400 clamp(11px,1.65vh,15px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg #s8career.gcOn .gcBox .tx{font:400 clamp(15px,2.4vh,23px)/1.4 var(--gt)!important;color:#ffffffe8!important}
html body#pg #s8career.gcOn .gcBub{padding:12px 16px!important;font:400 clamp(13px,2vh,18px)/1.35 var(--gt)!important}html body#pg #s8career.gcOn .gcBub::after{background:var(--k)!important;box-shadow:none!important}
html body#pg .gcPad u,html body#pg .gcFoot u{border-radius:0!important;background:none!important;box-shadow:inset 0 0 0 1px #ffffff60!important;font:600 clamp(10px,1.4vh,13px)/1 var(--gt)!important;color:#fff!important}
html body#pg #s8career.gcOn .gcPad{flex:1!important;font:500 clamp(11px,1.55vh,14px)/1 var(--gt)!important;color:var(--dm)!important}
/* ---- results ---- */
html body#pg #s8res{overflow:hidden!important}
html body#pg #resBox{all:unset!important;position:absolute!important;inset:var(--tb) 0 0!important;box-sizing:border-box!important;padding:4.4vh var(--px) calc(var(--ft) + 2vh)!important;display:block!important;overflow:hidden auto!important;scrollbar-width:none!important;color:#fff!important}
html body#pg #resBox h1{margin:0!important;font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;text-align:left!important;color:#fff!important}
html body#pg #resBox .sub{margin:1.1vh 0 0!important;font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:capitalize!important;text-align:left!important;color:var(--dm)!important}
html body#pg #resBox .goal,html body#pg #resBox .medalbig,html body#pg #resBox .promo{display:inline-block!important;margin:1.6vh 12px 0 0!important;padding:.9vh 12px!important;background:var(--b)!important;color:#fff!important;box-shadow:none!important;border:0!important;font:600 clamp(12px,1.85vh,17px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important}
html body#pg #resBox .goal.no{background:#ffffff1a!important}html body#pg #resBox .medalbig{color:#0b0c0e!important}
html body#pg #resBox .rsgrid{display:grid!important;grid-template-columns:1.35fr 1fr!important;gap:3vw!important;margin:0!important;align-items:start!important}
html body#pg #resBox .lb{margin:3vh 0 0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important}
html body#pg #resBox .lbmh{padding:0 14px 1vh!important;border-bottom:1px solid #ffffff60!important;font:400 clamp(11px,1.65vh,15px)/1 var(--gt)!important;color:var(--dm)!important}html body#pg #resBox .lbmh span{font:inherit!important;letter-spacing:0!important;text-transform:capitalize!important;color:var(--dm)!important}
html body#pg #resBox .lbmr{margin:0!important;padding:.7vh 14px!important;min-height:clamp(40px,6.6vh,64px)!important;box-sizing:border-box!important;background:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid var(--ln)!important;align-items:center!important;animation:none!important;opacity:1!important}
html body#pg #resBox .lbmr b{font:500 clamp(18px,3.2vh,32px)/1 var(--gt)!important;color:#fff!important}
html body#pg #resBox .lbmr .n i{font:600 clamp(13px,2.1vh,19px)/1.1 var(--gt)!important;color:#fff!important;letter-spacing:0!important}html body#pg #resBox .lbmr .n small{font:400 clamp(11px,1.6vh,14px)/1.2 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:var(--dm)!important}
html body#pg #resBox .lbmr .r{font:500 clamp(13px,2.05vh,19px)/1 var(--gt)!important;color:#fff!important;font-variant-numeric:tabular-nums!important}html body#pg #resBox .lbmr .r.fl{color:var(--b2)!important}
html body#pg #resBox .lbmr.me{background:var(--sel)!important}html body#pg #resBox .lbmr.me small,html body#pg #resBox .lbmr.me .r{color:#fff!important}
html body#pg #resBox .rscar{margin:0 0 2.4vh!important;padding:0!important;background:#fff!important;color:#0b0c0e!important;box-shadow:none!important;border:0!important}
html body#pg #resBox .rscar canvas{display:block!important;width:100%!important;height:auto!important;max-height:34vh!important;object-fit:cover!important;background:linear-gradient(180deg,#f7f8f9 0,#e3e5e9 62%,#cfd2d7 63%,#eceef0 100%)!important}
html body#pg #resBox .rscar .rsn{all:unset!important;display:block!important;padding:12px 16px 14px!important}html body#pg #resBox .rscar b{display:block!important;font:500 clamp(15px,2.6vh,25px)/1.1 var(--gt)!important;text-transform:none!important;color:#0b0c0e!important;letter-spacing:-.005em!important}
html body#pg #resBox .rscar small,html body#pg #resBox .rscar .rsn>span{font:500 clamp(11px,1.65vh,15px)/1.3 var(--gt)!important;letter-spacing:0!important;color:#5a6068!important;text-transform:none!important}
html body#pg #resBox .pay{margin:0!important;padding:1.15vh 0!important;background:none!important;border:0!important;border-bottom:1px solid var(--ln)!important;font:400 clamp(12px,1.85vh,17px)/1 var(--gt)!important;letter-spacing:0!important;color:#ffffffc8!important}html body#pg #resBox .pay span{font:inherit!important;letter-spacing:0!important;color:inherit!important}
html body#pg #resBox .pay.tot{font-weight:600!important;color:#fff!important}
html body#pg #resBox .rsbtn{position:fixed!important;left:0!important;right:0!important;bottom:0!important;height:var(--ft)!important;margin:0!important;padding:0 var(--px)!important;box-sizing:border-box!important;display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:14px!important;background:#000!important;box-shadow:inset 0 1px 0 #ffffff2e!important}
html body#pg #resBox .rsbtn .go{order:9!important;margin-left:auto!important}
html body#pg.u3flat::after,html body#pg.u3flat::before{display:none!important}
html body#pg .stat .bar em,html body#pg .stat .bar i,html body#pg .stat .tr em{width:auto!important;min-width:0!important;margin:0!important}
html body#pg #resBox .sub{display:block!important}
html body#pg #resBox .btn.go{background:var(--b)!important;color:#fff!important}html body#pg #resBox .btn.go:hover{background:var(--w)!important;color:#000!important}
html body#pg #resBox .pay,html body#pg #resBox .pay span{text-transform:lowercase!important}html body#pg #resBox .pay span{display:inline-block!important}html body#pg #resBox .pay span::first-letter{text-transform:none!important}html body#pg #resBox .pay span:last-child{text-transform:none!important}
html body#pg #resBox .lbmr .n i,html body#pg #resBox .lbmr .n{text-transform:none!important}
html body#pg .stat .bar,html body#pg .stat .tune .tr{font-size:clamp(12px,1.8vh,16px)!important}
html body#pg #ptOptions nav::before,html body#pg #ptOptions nav::after,html body#pg #ptOptions nav button::before,html body#pg #ptOptions nav button::after,html body#pg #ptOptions main::before,html body#pg #ptOptions main::after,html body#pg #ptOptions label::before,html body#pg #ptOptions label::after,html body#pg #ptOptions section::before,html body#pg #ptOptions section::after{display:none!important}
html body#pg #s8pick.none #pkGo,html body#pg #s8pick.none .pkAdd{visibility:hidden!important}
/* two to four players: the same type, one column each */
html body#pg .gxP:not(.solo){top:0!important;bottom:0!important;padding:3vh 1.8vw 0 var(--px)!important;gap:0!important}html body#pg .gxP:not(.solo)+.gxP:not(.solo){padding-left:2.4vw!important;border-left:1px solid #ffffff2e!important}
html body#pg .gxP:not(.solo) .gxPH{position:static!important;margin:0!important;min-height:0!important;display:flex!important}html body#pg .gxP:not(.solo) .gxPL{display:none!important}
html body#pg .gxP:not(.solo) .gxPH b{all:unset!important;font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;color:#ffffffc8!important}html body#pg .gxP:not(.solo) .gxPH b::before{content:"Player "}
html body#pg .gxP:not(.solo) .gxPm{display:none!important}
html body#pg .gxP:not(.solo) .gxPI{gap:0!important}html body#pg .gxP:not(.solo) h3{margin:1.1vh 0 0!important;font:400 clamp(20px,4.4vh,46px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important;text-shadow:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body#pg .gxP:not(.solo) .gxPT{margin:1.4vh 0 0!important;gap:16px!important}html body#pg .gxP:not(.solo) .gxPT i,html body#pg .gxP:not(.solo) .gxPT em{all:unset!important;font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;color:#fff!important;text-transform:capitalize!important}
html body#pg .gxP:not(.solo) .gxPT em{background:var(--sel)!important;padding:.7vh 10px!important;font-weight:600!important}
html body#pg .gxP:not(.solo) .gxPD{margin:1.8vh 0 0!important;gap:1.1vh!important;width:min(100%,250px)!important}html body#pg .gxP:not(.solo) .gxPR{grid-template-columns:5em 1fr 4.3em!important;font:400 clamp(11px,1.7vh,15px)/1 var(--gt)!important}
html body#pg .gxP:not(.solo) .gxPR span{font:inherit!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb8!important}html body#pg .gxP:not(.solo) .gxPR b{font:600 1em/1 var(--gt)!important}
html body#pg .gxP:not(.solo) .gxPSet{gap:0!important;margin-top:auto!important;box-shadow:inset 0 1px 0 #ffffff2e!important}
html body#pg .gxP:not(.solo) .gxPSet label,html body#pg .gxP:not(.solo) .gxPB{height:clamp(38px,6vh,58px)!important;padding:0 14px 0 0!important;background:none!important;box-shadow:none!important;border:0!important}html body#pg .gxP:not(.solo) .gxPB{padding:0 0 0 14px!important;border-left:1px solid #ffffff2e!important}
html body#pg .gxP:not(.solo) .gxPB:hover{background:var(--sel)!important}html body#pg .gxP:not(.solo) .gxPB:hover span{color:#fff!important}
html body#pg .gxP:not(.solo) .gxPSet span{font:400 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffb8!important}
html body#pg .gxP:not(.solo) .gxPSet b,html body#pg .gxP:not(.solo) .gxPSet input{font:600 clamp(12px,1.9vh,17px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:capitalize!important}
html body#pg .gxP:not(.solo) .gxPS{margin:0!important;padding:0 0 2.6vh!important;gap:8px!important}
html body#pg .gxPC{border:0!important;box-shadow:none!important;padding:0!important;background:#fff!important;opacity:1!important;transform:none!important}
html body#pg .gxPC canvas{background:linear-gradient(180deg,#f7f8f9 0,#e3e5e9 62%,#cfd2d7 63%,#eceef0 100%)!important}
html body#pg .gxPC span{margin:0!important;padding:8px 8px 9px!important;font:600 clamp(9px,1.45vh,13px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:#0b0c0e!important}
html body#pg .gxPC.on{background:var(--sel)!important}html body#pg .gxPC.on span{color:#fff!important}
html body#pg .gxPC.lk{background:#c9ccd1!important}html body#pg .gxPC.lk canvas{filter:none!important;opacity:.4!important}html body#pg .gxPC.lk span{color:#4a4f56!important}
html body#pg .gxPC.gar{background:#000000b8!important;color:#fff!important}html body#pg .gxPC.gar span{color:#fff!important;text-align:center!important}html body#pg .gxPC.gar:hover{background:var(--sel)!important}
html body#pg #s8setup .gxr input{all:unset!important;box-sizing:border-box!important;width:12vw!important;height:clamp(26px,3.9vh,38px)!important;padding:0 10px!important;background:#ffffff1a!important;color:#fff!important;font:600 clamp(13px,2vh,18px)/1 var(--gt)!important;text-align:right!important}
html body#pg #s8setup .gxr.gxx .l{color:#ffffff9c!important}html body#pg #s8setup .gxr.gxx.on .l{color:#fff!important}
/* the race screen: same flat black, same blue for you */
html body#pg .gtP .pb,html body#pg .gtBadge b,html body#pg .gtTw .r b,html body#pg .gtTw .r span,html body#pg .gtRiv,html body#pg .h8spd{background:#08090be0!important;box-shadow:none!important;border:0!important;border-radius:0!important}
html body#pg .gtTw .r.me b,html body#pg .gtTw .r.me span{background:var(--b)!important;color:#fff!important;box-shadow:none!important}
html body#pg #pause .b button,html body#pg #ptOptions nav button,html body#pg #s8setup .gxr,html body#pg .foot8 .btn,html body#pg #resBox button,html body#pg #s8career .gcRow,html body#pg .pk,html body#pg .cats button{translate:none!important;scale:none!important}
html body#pg.ptPause.u3flat #pause{display:none!important}
html body#pg #s8setup.carIdle.carSolo:not(.cine) #prepVig{background:linear-gradient(90deg,#08090bd8 0,#08090ba0 20vw,#0000 33vw)!important}
html body#pg #cineUI .cnN b{font:300 clamp(24px,min(5.6vh,3.4vw),60px)/1 var(--gt)!important;letter-spacing:-.005em!important;text-transform:none!important}
html body#pg #cineUI .cnN small{font:400 clamp(12px,1.8vh,17px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#ffffffc8!important}
html body#pg #cineUI .cnN{left:var(--px)!important}html body#pg #cineUI .cnB em{font:500 clamp(12px,1.8vh,16px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important}
html body#pg #cineUI .cnB s{background:var(--b)!important}
html body#pg .mk .mklogo{position:relative!important;height:100%!important;box-sizing:border-box!important}
html body#pg .mk .mklogo img,html body#pg .mk .mklogo svg{position:absolute!important;left:16%!important;top:12%!important;width:68%!important;height:80%!important;max-height:none!important;margin:0!important;padding:0!important}
html body#pg #s8career.gcOn .gcBub{width:max-content!important;max-width:280px!important}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCards:not(.g4) .gxr.on{background:var(--sel)!important}
html body#pg #s8setup .gxr::after,html body#pg #s8setup .gxr::before{display:none!important}
/* the corner radii of older sheets */
html body#pg .v8s *:not(.av):not(.pic):not(.pic *):not(input[type=range]),html body#pg #ptOptions *:not(input[type=range]),html body#pg #ptLog *{border-radius:0!important}
/* ==== round 72 (Hakan: "the dirt 3 main menu ui doesn't mean all of the other stuff should be dirt 3", "make sure the gran turismo look doesn't look out of place"):
   light type, glass sheets with a hairline, one blue for the button that goes on, a pane of light for what is selected. The same sheet as the showroom (x9 in ui.js) ==== */
html body#pg #s8pick,html body#pg #s8rally,html body#pg #s8cards,html body#pg #s8quick{background:linear-gradient(90deg,#07090df2 0,#07090dd0 34vw,#07090d60 70vw,#07090d90)!important}
html body#pg .foot8,html body#pg #s8show .bot,html body#pg #ptOptions footer,html body#pg #resBox .rsbtn,html body#pg #ps3Reg .ft2{background:linear-gradient(0deg,#05070af0,#05070a00)!important;box-shadow:none!important}
html body#pg .btn,html body#pg #resBox button,html body#pg #ptOptions footer button{background:#ffffff14!important;box-shadow:inset 0 0 0 1px #ffffff2b!important;font-weight:500!important}
html body#pg .btn:hover,html body#pg #resBox button:hover,html body#pg #ptOptions footer button:hover{background:#ffffff2e!important;color:#fff!important}
html body#pg .btn.go,html body#pg #resBox .btn.go,html body#pg .u3no button{background:var(--btn)!important;box-shadow:inset 0 1px 0 #ffffff66,0 6px 18px #0006!important;color:#fff!important}
html body#pg .btn.go:hover,html body#pg #resBox .btn.go:hover,html body#pg .u3no button:hover{background:linear-gradient(180deg,#6cc0f8,#2f95e6)!important;color:#fff!important}
html body#pg .btn.go:disabled,html body#pg .btn.go.dis,html body#pg .btn.go.off{background:#ffffff14!important;box-shadow:inset 0 0 0 1px #ffffff14!important}
html body#pg .hint8 u,html body#pg .gcPad u,html body#pg .gcFoot u{box-shadow:inset 0 0 0 1px #ffffff3d!important;font-weight:500!important}
html body#pg .u3h{letter-spacing:-.015em!important;text-shadow:0 1px 8px #0008}
html body#pg .u3no{left:auto;right:var(--px);top:50%;bottom:auto;transform:translateY(-50%);width:44vw;box-sizing:border-box;padding:5vh 3vw;background:var(--gls);border:1px solid #ffffff1f;border-top-color:#ffffff40;color:#fff}html body#pg .u3no p{color:#c3cbd7}
/* setup: the sheet fades into the circuit instead of ending in a wall */
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom):not(.cine) #prepVig{background:linear-gradient(90deg,#090c11f2 0 22vw,#090c11c0 34vw,#090c1100 52vw),linear-gradient(0deg,#05070ae0,#05070a00 24%)!important}
html body#pg #s8setup.prepLive.pillOn:not(.carIdle):not(.carZoom) #gxSu.g2 .gxCards:not(.g4) .gxr{border-bottom:1px solid #ffffff14!important}
html body#pg .gxP.solo .gxSB{background:linear-gradient(180deg,#12161cc8,#0b0e13e0)!important}
html body#pg .gxPC{background:var(--gls)!important;box-shadow:inset 0 0 0 1px #ffffff1c!important}html body#pg .gxPC canvas{background:none!important}html body#pg .gxPC span{color:#fff!important}html body#pg .gxPC.on{background:linear-gradient(180deg,#39424fe8,#20262fe8)!important;box-shadow:inset 0 0 0 1px #fff,inset 0 -3px 0 var(--A2)!important}html body#pg .gxPC.lk{background:var(--gls)!important}html body#pg .gxPC.lk span{color:#8f99a8!important}
/* settings */
html body#pg #ptOptions{background:linear-gradient(90deg,#07090df5 0,#07090de0 40vw,#07090dc0)!important}html body#pg.ptPause #ptOptions{background:#07090deb!important}
html body#pg #ptOptions nav button{font-size:clamp(15px,2.4vh,23px)!important}html body#pg #ptOptions nav button{display:block!important;line-height:clamp(34px,5.7vh,56px)!important;text-transform:lowercase!important}html body#pg #ptOptions nav button::first-letter{text-transform:uppercase!important}html body#pg #ptOptions nav button:nth-of-type(2){text-transform:none!important}
html body#pg #ptOptions label{border-bottom-color:#ffffff14!important}
html body#pg #ptOptions label button.sel,html body#pg #ptOptions label button.on{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important}
/* log, pause */
html body#pg #ptLog{background:linear-gradient(90deg,#07090dfa,#07090df0)!important}
html body#pg #pause{background:linear-gradient(90deg,#07090df2 0,#07090dc8 30vw,#07090d30 60vw)!important}
html body#pg #pause .b button{font-size:clamp(17px,2.9vh,28px)!important;height:clamp(40px,6.4vh,62px)!important;line-height:clamp(40px,6.4vh,62px)!important;width:33vw!important}
/* results: the race still running behind a dark glass */
html body#pg #s8res{background:linear-gradient(90deg,#07090df0 0,#07090dd8 55vw,#07090db0)!important}
html body#pg #resBox .lbmr.me{background:var(--sel)!important}html body#pg #resBox .lbmr b{font-weight:400!important}
html body#pg #resBox .rscar{background:var(--gls)!important;border:1px solid #ffffff1f!important;color:#fff!important}html body#pg #resBox .rscar canvas{background:radial-gradient(ellipse at 50% 70%,#ffffff24,#ffffff05 62%)!important}html body#pg #resBox .rscar b{color:#fff!important}html body#pg #resBox .rscar small,html body#pg #resBox .rscar .rsn>span{color:#c3cbd7!important}
html body#pg #resBox .goal,html body#pg #resBox .promo{background:#1c3c58e0!important;box-shadow:inset 0 0 0 1px var(--A2)!important;font-weight:500!important}html body#pg #resBox .goal.no{background:#ffffff14!important;box-shadow:inset 0 0 0 1px #ffffff2b!important}
/* registration */
html body#pg #ps3Reg{background:radial-gradient(ellipse at 50% 30%,#1c2531,#0a0d12 70%)!important}
html body#pg #ps3Reg .k,html body#pg #ps3Cf .k{font-weight:400!important;box-shadow:inset 0 0 0 1px #ffffff14!important}html body#pg #ps3Reg .k.on,html body#pg #ps3Cf .k.on,html body#pg #ps3Cf .k:hover{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important}
html body#pg #ps3Reg .lic{background:linear-gradient(135deg,#fdfdfe,#dfe4ea 55%,#f4f6f8)!important;box-shadow:0 24px 60px #000a!important}html body#pg #ps3Reg .lic .nm{font-weight:500!important}
html body#pg #ps3Cf .bx{background:var(--gls)!important;border:1px solid #ffffff30!important;color:#fff!important}html body#pg #ps3Cf .n{color:#fff!important}html body#pg #ps3Cf p{color:#c3cbd7!important}
/* ---- career: nothing between you and the garage but the words and a few panes of glass ---- */
html body#pg #s8career.gcOn .gcVig{opacity:1!important;background:linear-gradient(0deg,#05070ad8,#05070a00 30%)!important}
html body#pg #s8career.gcOn.talk .gcVig{background:linear-gradient(0deg,#05070af0,#05070a70 26%,#05070a00 46%),linear-gradient(270deg,#05070aa8,#05070a00 46%)!important}
html body#pg #s8career.gcOn .gcFoot{justify-content:flex-start!important}html body#pg #s8career.gcOn .gcPad{justify-content:flex-start!important}
/* who is speaking: a caption on the picture, like a film's */
html body#pg #s8career.gcOn .gcBox{left:var(--px)!important;bottom:calc(var(--ft) + 1.6vh)!important;width:min(56vw,1050px)!important;padding:0!important;gap:1.5vw!important;align-items:center!important;background:none!important;box-shadow:none!important;border:0!important}
html body#pg #s8career.gcOn .gcBox .pic{width:clamp(62px,10.6vh,108px)!important;height:clamp(62px,10.6vh,108px)!important;align-self:center!important;background:#1b2129!important;color:#fff!important;border-radius:50%!important;overflow:hidden!important;font:300 clamp(24px,4.4vh,44px)/1 var(--gt)!important;box-shadow:0 0 0 1px #ffffff59,0 10px 26px #0008!important}html body#pg #s8career.gcOn .gcBox .pic img{border-radius:50%!important}
html body#pg #s8career.gcOn .gcBox .nm{margin:0 0 .9vh!important;gap:12px!important}html body#pg #s8career.gcOn .gcBox .nm b{font:500 clamp(14px,2.05vh,20px)/1 var(--gt)!important;text-transform:none!important;color:var(--A2)!important}html body#pg #s8career.gcOn .gcBox .nm small{color:#aeb7c4!important}
html body#pg #s8career.gcOn .gcBox .tx{font:300 clamp(17px,2.85vh,28px)/1.38 var(--gt)!important;letter-spacing:-.005em!important;color:#fff!important;text-shadow:0 1px 10px #000c!important;min-height:2.76em!important}
/* your answers: separate panes, as many as there are */
html body#pg #s8career.gcOn .gcDlg{top:auto!important;bottom:calc(var(--ft) + 1.6vh)!important;right:var(--px)!important;width:clamp(300px,27vw,460px)!important;max-height:calc(100vh - var(--tb) - var(--ft) - 6vh)!important;padding:0!important;background:none!important;box-shadow:none!important}
html body#pg #s8career.gcOn .gcDlg .gcCh{gap:6px!important;margin:0!important}
html body#pg #s8career.gcOn .gcDlg .gcRow{min-height:clamp(42px,6.1vh,60px)!important;padding:6px 1.3vw!important;background:var(--gls)!important;box-shadow:inset 0 0 0 1px #ffffff1c!important;font:500 clamp(14px,2vh,19px)/1.2 var(--gt)!important;color:#dfe5ed!important;transition:background .14s,color .14s!important}
html body#pg #s8career.gcOn .gcDlg .gcRow.on{padding:6px 1.3vw!important;background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;box-shadow:0 10px 26px #0007!important;color:#0d1116!important}html body#pg #s8career.gcOn .gcDlg .gcRow.on em{color:#46505d!important}
html body#pg #s8career.gcOn .gcDlg .gcRow em{font-weight:400!important;color:#aeb7c4!important}html body#pg #s8career.gcOn .gcDlg .gcRow.off{opacity:.55!important}
html body#pg #s8career.gcOn .gcDlg h6{margin:0 0 1.4vh!important;padding:0 2px!important;font:300 clamp(20px,3.5vh,36px)/1 var(--gt)!important;letter-spacing:-.015em!important;text-shadow:0 1px 8px #000a!important}html body#pg #s8career.gcOn .gcDlg h6 span{color:#c3cbd7!important}
html body#pg #s8career.gcOn .gcDlg .gcO,html body#pg #s8career.gcOn .gcDlg .gcTu{background:var(--gls)!important;box-shadow:inset 0 0 0 1px #ffffff1c!important;padding:1.15vh 1vw!important}html body#pg #s8career.gcOn .gcDlg .gcO.on,html body#pg #s8career.gcOn .gcDlg .gcTu.on{background:linear-gradient(180deg,#39424ff0,#20262ff0)!important;box-shadow:inset 0 0 0 1px #fff,inset 0 -3px 0 var(--A2)!important}
html body#pg #s8career.gcOn .gcO .sw{background-color:#0000!important;background-size:118%!important}html body#pg #s8career.gcOn .gcO b{font-weight:500!important}html body#pg #s8career.gcOn .gcO .pz i{font-style:normal!important;font-weight:500!important;color:#fff!important}html body#pg #s8career.gcOn .gcO .pz u{text-decoration:none!important}
html body#pg #s8career.gcOn .gcMenu{background:linear-gradient(90deg,#07090df5,#07090de0 70%,#07090d00)!important;width:44vw!important}html body#pg #s8career.gcOn .gcMenu .gcRow{font:500 clamp(15px,2.4vh,23px)/1 var(--gt)!important;width:33vw!important}
html body#pg .cls{background:none!important;box-shadow:inset 0 0 0 1px #ffffff59!important;font-weight:600!important}
`);
CS.push(`
/* ---- career: one slim strip bottom left. Your car, your garage and your rank, two lines each, nothing else over the room ---- */
html body#pg #s8career.gcOn .hudB{position:absolute;z-index:2;left:var(--px);bottom:calc(var(--ft) + 1.6vh);display:flex;align-items:stretch;height:clamp(46px,6.4vh,70px);border:1px solid #ffffff1f;border-top-color:#ffffff40;background:linear-gradient(180deg,#12161ce0,#0b0e13e0);box-shadow:0 10px 26px #0006;transition:opacity .25s}
html body#pg #s8career.gcOn .hudB .hud{position:relative!important;box-sizing:border-box!important;display:flex!important;align-items:center;width:auto!important;height:100%!important;min-height:0!important;margin:0!important;padding:0 clamp(14px,1.2vw,22px)!important;border:0!important;border-left:1px solid #ffffff17!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#fff!important;text-align:left!important;font-family:var(--gt)!important;text-transform:none!important;letter-spacing:0!important;transform:none!important;pointer-events:auto;cursor:pointer;transition:background .15s,color .15s!important}
html body#pg #s8career.gcOn .hudB .hud:first-child{border-left:0!important;padding-left:clamp(6px,.6vw,12px)!important}
html body#pg #s8career.gcOn .hudB .tx{display:flex!important;flex-direction:column;justify-content:center;min-width:0;padding:0!important}html body#pg #s8career.gcOn .hudB b{display:block;font:500 clamp(13px,1.85vh,18px)/1.1 var(--gt)!important;letter-spacing:-.005em!important;color:inherit!important;white-space:nowrap}
html body#pg #s8career.gcOn .hudB small{display:block;margin-top:.55vh;font:400 clamp(11px,1.45vh,14px)/1.1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#a9b3c1!important;white-space:nowrap}html body#pg #s8career.gcOn .hudB em{font-style:normal}
html body#pg #s8career.gcOn .hudB .cls{margin:0 .55em 0 0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;font:600 1em/1 var(--gt)!important;color:#7cc8ff!important}html body#pg #s8career.gcOn .hudB .cn.bad{color:#ff9a8c}
html body#pg #s8career.gcOn .hudC .th{flex:none;width:clamp(62px,5.6vw,104px);align-self:stretch;margin-right:.7vw;background:center/150% no-repeat}
html body#pg #s8career.gcOn .hudR{min-width:clamp(120px,10vw,180px)}html body#pg #s8career.gcOn .hudR .pg{position:absolute;left:0;right:0;bottom:0;height:2px;background:#ffffff1f}html body#pg #s8career.gcOn .hudR .pg u{display:block;height:100%;background:#7cc8ff}
html body#pg #s8career.gcOn .hudB button.hud:hover{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important}html body#pg #s8career.gcOn .hudB button.hud:hover small{color:#46505d!important}html body#pg #s8career.gcOn .hudB button.hud:hover .cls{color:#1f6fae!important}
html body#pg #s8career.gcOn.talk .hudB,html body#pg #s8career.gcOn.menu .hudB,html body#pg #s8career.gcOn.pcv .hudB,html body#pg #s8career.gcOn.cars .hudB{opacity:0!important;pointer-events:none!important}

/* the card over whatever you point at, and the signs over the empty spots */
html body#pg #s8career.gcOn .gcTag{padding:10px 16px 11px!important;border-radius:0!important;background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;box-shadow:0 12px 30px #0008!important;text-align:left;transition:opacity .15s,transform .2s cubic-bezier(.2,.8,.2,1)!important}html body#pg #s8career.gcOn .gcTag::before{display:none!important}html body#pg #s8career.gcOn .gcTag::after{content:"";position:absolute;left:50%;bottom:-6px;width:12px;height:12px;margin-left:-6px;background:#ced5de;transform:rotate(45deg)}
html body#pg #s8career.gcOn .gcTag b{display:block;font:500 clamp(14px,2vh,19px)/1.1 var(--gt);color:#0d1116}html body#pg #s8career.gcOn .gcTag small{display:block;margin-top:4px;font:400 clamp(11px,1.5vh,14px)/1.1 var(--gt);color:#46505d}
html body#pg #s8career.gcOn .gcBays{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .25s}html body#pg #s8career.gcOn .gcBays.on{opacity:1}html body#pg #s8career.gcOn .gcBays button{position:absolute;transform:translate(-50%,-50%)!important;display:flex;align-items:center;gap:10px;margin:0!important;padding:10px 18px 10px 12px!important;pointer-events:none;border:1px solid #ffffff2e!important;border-radius:0!important;background:linear-gradient(180deg,#12161ce8,#0b0e13e8)!important;box-shadow:0 12px 30px #0007!important;color:#fff!important;font:500 clamp(13px,1.85vh,18px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap;cursor:pointer}html body#pg #s8career.gcOn .gcBays.on button{pointer-events:auto}html body#pg #s8career.gcOn .gcBays button[hidden]{display:none!important}
html body#pg #s8career.gcOn .gcBays button i{display:grid;place-items:center;width:1.5em;height:1.5em;font:300 1.35em/1 var(--gt);font-style:normal;color:#0d1116;background:linear-gradient(180deg,#fbfcfd,#ced5de)}html body#pg #s8career.gcOn .gcBays button:hover,html body#pg #s8career.gcOn .gcBays button.on{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important}html body#pg #s8career.gcOn .gcBays button:hover i,html body#pg #s8career.gcOn .gcBays button.on i{background:#0d1116;color:#fff}
/* lists: cars, races, things for sale. Silver when picked, like everywhere else */
html body#pg #s8career.gcOn .gcDlg{width:clamp(340px,33vw,560px)!important}html body#pg #s8career.gcOn.cars .gcDlg{left:var(--px)!important;right:auto!important}
html body#pg #s8career.gcOn .gcDlg .gcO{display:grid!important;grid-template-columns:clamp(92px,8.4vw,142px) 1fr auto!important;gap:1vw!important;padding:.9vh 1vw!important;border:1px solid #ffffff1c!important;box-shadow:none!important;transition:background .12s!important}
html body#pg #s8career.gcOn .gcDlg .gcO .sw,html body#pg #s8career.gcOn .gcDlg .gcO canvas{width:100%!important;height:clamp(50px,7.8vh,82px)!important;border-radius:0!important;background-color:#0000!important;box-shadow:none!important}
html body#pg #s8career.gcOn .gcDlg .gcO .pz i{font:500 clamp(13px,1.95vh,18px)/1 var(--gt)!important}html body#pg #s8career.gcOn .gcDlg .gcO .pz u{display:block;margin-bottom:.6vh;font:400 clamp(10px,1.4vh,13px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:lowercase!important;color:#aeb7c4!important}html body#pg #s8career.gcOn .gcDlg .gcO .pz u::first-letter{text-transform:uppercase}
html body#pg #s8career.gcOn .gcDlg .gcO .cls{font:600 clamp(11px,1.5vh,14px)/1 var(--gt)!important;padding:.3em .5em!important;border-radius:0!important;color:inherit!important;box-shadow:inset 0 0 0 1px currentColor!important}
html body#pg #s8career.gcOn .gcDlg .gcO.on,html body#pg #s8career.gcOn .gcDlg .gcTu.on{background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;border-color:#fff!important;box-shadow:0 10px 26px #0007!important}html body#pg #s8career.gcOn .gcDlg .gcO.on b,html body#pg #s8career.gcOn .gcDlg .gcO.on .pz i,html body#pg #s8career.gcOn .gcDlg .gcO.on .cls,html body#pg #s8career.gcOn .gcDlg .gcTu.on b{color:#0d1116!important}html body#pg #s8career.gcOn .gcDlg .gcO.on em,html body#pg #s8career.gcOn .gcDlg .gcO.on small,html body#pg #s8career.gcOn .gcDlg .gcO.on .pz u,html body#pg #s8career.gcOn .gcDlg .gcO.on .pz s,html body#pg #s8career.gcOn .gcDlg .gcTu.on small{color:#46505d!important}html body#pg #s8career.gcOn .gcDlg .gcO.on canvas{background:#12161c!important}
/* tuning */
html body#pg #s8career.gcOn .gcDlg .gcTu{display:grid!important;grid-template-columns:6.6em 1fr!important;gap:.6vh 1vw!important;padding:1.2vh 1vw!important;border:1px solid #ffffff1c!important;border-radius:0!important;box-shadow:none!important;font-size:clamp(13px,1.9vh,18px)}html body#pg #s8career.gcOn .gcDlg .gcTu b{font:500 1em/1 var(--gt)!important;color:#dfe5ed}html body#pg #s8career.gcOn .gcDlg .gcTu .seg i{height:10px!important;border-radius:0!important;background:#ffffff22!important;box-shadow:none!important}html body#pg #s8career.gcOn .gcDlg .gcTu .seg i.z{background:#ffffff66!important}html body#pg #s8career.gcOn .gcDlg .gcTu .seg i.f{background:var(--A2)!important;box-shadow:none!important}
html body#pg #s8career.gcOn .gcDlg .gcTu.on .seg i{background:#0d111626!important}html body#pg #s8career.gcOn .gcDlg .gcTu.on .seg i.z{background:#0d111670!important}html body#pg #s8career.gcOn .gcDlg .gcTu.on .seg i.f{background:#1583cf!important}html body#pg #s8career.gcOn .gcDlg .gcTu .seg u{font:500 1.3em/1 var(--gt)!important;color:#aeb7c4!important}html body#pg #s8career.gcOn .gcDlg .gcTu.on .seg u{color:#0d1116!important}html body#pg #s8career.gcOn .gcDlg .gcTu small{font:400 clamp(10px,1.45vh,13px)/1 var(--gt)!important;letter-spacing:0!important;text-transform:none!important;color:#9aa4b3}
/* the career menu, and the garages in it */
html body#pg #s8career.gcOn .gcMenu .gcCh{gap:6px!important;padding:0 var(--px)!important}html body#pg #s8career.gcOn .gcMenu:not(.gar) .gcRow{width:clamp(290px,25vw,430px)!important;min-height:clamp(46px,6.8vh,66px)!important;padding:0 1.3vw!important;background:var(--gls)!important;border:1px solid #ffffff1c!important;border-top-color:#ffffff33!important}html body#pg #s8career.gcOn .gcMenu .gcRow.on,html body#pg #s8career.gcOn .gcMenu:not(.gar) .gcRow.on{padding-left:1.3vw!important;background:linear-gradient(180deg,#fbfcfd,#ced5de)!important;color:#0d1116!important;border-color:#fff!important;box-shadow:0 12px 30px #0007!important}
html body#pg #s8career.gcOn .gcMenu.gar{width:100vw!important;padding:0!important;justify-content:center!important;background:linear-gradient(180deg,#07090de8,#07090dc4 45%,#07090de8)!important}html body#pg #s8career.gcOn .gcMenu.gar .gcPf2{margin:0 0 3.4vh!important}html body#pg #s8career.gcOn .gcMenu.gar .gcPf2>div:last-child{display:flex;align-items:baseline;justify-content:space-between}
html body#pg #s8career.gcOn .gcGs{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1vw;padding:0 var(--px)}
html body#pg #s8career.gcOn .gcGs .gcG{display:block!important;width:auto!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden;background:var(--gls)!important;border:1px solid #ffffff1f!important;border-top-color:#ffffff40!important;box-shadow:0 14px 36px #0007!important;cursor:pointer;color:#fff!important;transition:transform .25s cubic-bezier(.2,.8,.2,1),background .12s!important}html body#pg #s8career.gcOn .gcGs .gcG.on{padding:0!important;transform:translateY(-8px)!important}
html body#pg #s8career.gcOn .gcGs .pc{display:block;aspect-ratio:16/10;background:#0c0f14 center/cover no-repeat}html body#pg #s8career.gcOn .gcGs .gcG.off .pc{filter:saturate(.25) brightness(.62)}html body#pg #s8career.gcOn .gcGs .gcG>div{padding:2vh 1.2vw 2vh}html body#pg #s8career.gcOn .gcGs b{display:block;font:500 clamp(17px,2.7vh,27px)/1.1 var(--gt)!important;letter-spacing:-.01em;color:inherit}html body#pg #s8career.gcOn .gcGs small{display:block;min-height:2.6em;margin:.9vh 0 1.7vh;font:400 clamp(12px,1.75vh,16px)/1.3 var(--gt)!important;color:#aeb7c4}
html body#pg #s8career.gcOn .gcGs p{display:flex;align-items:center;justify-content:space-between;margin:0;padding-top:1.5vh;border-top:1px solid #ffffff1c}html body#pg #s8career.gcOn .gcGs p span{flex:none!important;font:500 clamp(13px,1.85vh,18px)/1 var(--gt);color:#c3cbd7}html body#pg #s8career.gcOn .gcGs p em{font:600 clamp(13px,1.95vh,19px)/1 var(--gt)!important;text-transform:none!important;color:inherit!important}html body#pg #s8career.gcOn .gcGs .gcG.on p em{color:#0d1116!important}html body#pg #s8career.gcOn .gcDlg .gcTu small span{display:inline-block;text-transform:lowercase}html body#pg #s8career.gcOn .gcDlg .gcTu small span::first-letter{text-transform:uppercase}html body#pg #s8career.gcOn .gcGs .on small,html body#pg #s8career.gcOn .gcGs .on p span{color:#46505d!important}html body#pg #s8career.gcOn .gcGs .on p{border-color:#0d111626}html body#pg #s8career.gcOn .gcGs .gcG.no{animation:gcNo .35s}@keyframes gcNo{20%,60%{translate:-7px 0}40%,80%{translate:7px 0}}
html body#pg #s8career.gcOn .gcBub{border-radius:0!important;border:1px solid #ffffff1f!important;border-top-color:#ffffff40!important;box-shadow:0 14px 36px #0007!important}
`);
CS.push(`
/* ---- career, one size down: small type, thin rows, the room stays the picture ---- */
html body#pg #s8career.gcOn .gcBox{width:min(46vw,820px)!important;gap:1vw!important}html body#pg #s8career.gcOn .gcBox .pic{width:clamp(46px,7.2vh,78px)!important;height:clamp(46px,7.2vh,78px)!important}
html body#pg #s8career.gcOn .gcBox .nm{margin:0 0 .5vh!important}html body#pg #s8career.gcOn .gcBox .nm b{font-size:clamp(12px,1.65vh,16px)!important}html body#pg #s8career.gcOn .gcBox .nm small{font-size:clamp(11px,1.4vh,14px)!important}html body#pg #s8career.gcOn .gcBox .tx{font:400 clamp(14px,2vh,20px)/1.4 var(--gt)!important;min-height:2.8em!important}
html body#pg #s8career.gcOn .gcDlg{width:clamp(250px,20vw,350px)!important}html body#pg #s8career.gcOn .gcDlg:has(.gcO),html body#pg #s8career.gcOn .gcDlg:has(.gcTu){width:clamp(300px,25vw,430px)!important}html body#pg #s8career.gcOn .gcDlg .gcCh{gap:4px!important}
html body#pg #s8career.gcOn .gcDlg .gcRow,html body#pg #s8career.gcOn .gcDlg .gcRow.on{min-height:clamp(32px,4.5vh,46px)!important;height:auto!important;padding:4px clamp(11px,.9vw,16px)!important;font-size:clamp(12.5px,1.65vh,16px)!important}html body#pg #s8career.gcOn .gcDlg .gcRow em{font-size:clamp(11px,1.4vh,13.5px)!important}
html body#pg #s8career.gcOn .gcDlg h6{margin:0 0 .9vh!important;font:400 clamp(15px,2.15vh,22px)/1 var(--gt)!important;letter-spacing:-.01em!important}html body#pg #s8career.gcOn .gcDlg h6 span{font-size:clamp(11px,1.4vh,13.5px)!important}
html body#pg #s8career.gcOn .gcDlg .gcO{grid-template-columns:clamp(60px,4.8vw,84px) 1fr auto!important;gap:.8vw!important;min-height:0!important;padding:.55vh .7vw!important}html body#pg #s8career.gcOn .gcDlg .gcO .sw,html body#pg #s8career.gcOn .gcDlg .gcO canvas{height:clamp(34px,5vh,54px)!important}
html body#pg #s8career.gcOn .gcDlg .gcO b{font-size:clamp(12.5px,1.7vh,16px)!important;line-height:1.2!important}html body#pg #s8career.gcOn .gcDlg .gcO em,html body#pg #s8career.gcOn .gcDlg .gcO small{font-size:clamp(10.5px,1.32vh,13px)!important;line-height:1.3!important}html body#pg #s8career.gcOn .gcDlg .gcO .pz i{font-size:clamp(12px,1.6vh,15px)!important}html body#pg #s8career.gcOn .gcDlg .gcO .pz u{margin-bottom:.3vh!important;font-size:clamp(10px,1.2vh,12px)!important}html body#pg #s8career.gcOn .gcDlg .gcO .cls{font-size:clamp(10px,1.25vh,12px)!important}
html body#pg #s8career.gcOn .gcDlg .gcTu{gap:.35vh .8vw!important;padding:.75vh .8vw!important;font-size:clamp(12px,1.55vh,15px)!important}html body#pg #s8career.gcOn .gcDlg .gcTu .seg i{height:6px!important}html body#pg #s8career.gcOn .gcDlg .gcTu small{font-size:clamp(10px,1.2vh,12px)!important}
html body#pg #s8career.gcOn .gcMenu{width:46vw!important}html body#pg #s8career.gcOn .gcMenu:not(.gar){background:linear-gradient(90deg,#07090de0,#07090da0 42%,#07090d00)!important}html body#pg #s8career.gcOn .gcMenu .gcCh{gap:4px!important}html body#pg #s8career.gcOn .gcMenu:not(.gar) .gcRow,html body#pg #s8career.gcOn .gcMenu:not(.gar) .gcRow.on{width:clamp(220px,17vw,300px)!important;min-height:clamp(34px,4.8vh,48px)!important;padding:0 clamp(12px,1vw,18px)!important;font-size:clamp(13px,1.75vh,17px)!important}
html body#pg #s8career.gcOn .gcMenu .gcPf2{margin-bottom:1.8vh!important}html body#pg #s8career.gcOn .gcMenu .gcPf2 b{font:300 clamp(20px,3.1vh,31px)/1.1 var(--gt)!important}html body#pg #s8career.gcOn .gcMenu .gcPf2 small{font-size:clamp(11px,1.45vh,14px)!important}
html body#pg #s8career.gcOn .gcMenu.gar .gcPf2{width:min(66vw,1060px)!important;margin:0 auto 2vh!important;padding:0!important;box-sizing:border-box}html body#pg #s8career.gcOn .gcGs{width:min(66vw,1060px);margin:0 auto;padding:0!important;gap:.8vw!important}html body#pg #s8career.gcOn .gcGs .gcG>div{padding:1.3vh .9vw 1.3vh!important}html body#pg #s8career.gcOn .gcGs b{font-size:clamp(14px,1.95vh,19px)!important}html body#pg #s8career.gcOn .gcGs small{min-height:0!important;margin:.5vh 0 1.1vh!important;font-size:clamp(11px,1.4vh,13.5px)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body#pg #s8career.gcOn .gcGs p{padding-top:1vh!important}html body#pg #s8career.gcOn .gcGs p span{font-size:clamp(11px,1.4vh,14px)!important}html body#pg #s8career.gcOn .gcGs p em{font-size:clamp(12px,1.5vh,15px)!important}html body#pg #s8career.gcOn .gcGs .gcG.on{transform:translateY(-4px)!important}
html body#pg #s8career.gcOn .gcBays button{padding:5px 11px 5px 6px!important;gap:7px!important;font-size:clamp(11.5px,1.45vh,14px)!important;box-shadow:0 6px 16px #0006!important}html body#pg #s8career.gcOn .gcBays button i{font-size:1.15em!important}
html body#pg #s8career.gcOn .gcBays button.pc{padding:5px 11px 6px!important}html body#pg #s8career.gcOn .gcBays button.pc::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:clamp(8px,1.6vh,16px);background:#ffffff80}
html body#pg #s8career.gcOn .gcTag{padding:7px 11px 8px!important}html body#pg #s8career.gcOn .gcTag b{font-size:clamp(12.5px,1.6vh,15px)!important}html body#pg #s8career.gcOn .gcTag small{margin-top:2px!important;font-size:clamp(10.5px,1.25vh,12.5px)!important}
html body#pg #s8career.gcOn .gcBub{padding:7px 11px 8px!important;font-size:clamp(12px,1.5vh,14.5px)!important;line-height:1.35!important;max-width:260px!important}html body#pg #s8career.gcOn .gcBub b{font-size:inherit!important}
body.gcOut #ptNowPlaying{visibility:hidden}
`);
css.textContent=CS.join('').replace(/body#pg/g,'body#pg#pg#pg');document.head.appendChild(css);

/* ---- circuit select: heading, map and figures around the list ---- */
const $=id=>document.getElementById(id);
function pickSync(){const s=$('s8pick'),g=$('pkGrid');if(!s||!g)return;
 let h=s.querySelector('.u3h'),i=s.querySelector('.u3pk'),n=s.querySelector('.u3no');
 if(!h){h=document.createElement('h1');h.className='u3h';s.appendChild(h);i=document.createElement('div');i.className='u3pk';s.appendChild(i);n=document.createElement('div');n.className='u3no';s.appendChild(n);
  n.innerHTML='<b>No circuits loaded yet</b><p>This version of the game keeps the circuits in their own files to stay small. Load one or more .ptrack files and they stay here for next time.</p><button>Load circuits</button>';
  n.querySelector('button').onclick=()=>{const a=$('pkAdd');if(a)a.click()}}
 const L=[...g.querySelectorAll('.pk[data-i]')],e=g.querySelector('.pk.sel');s.classList.toggle('none',!L.length);
 const t=(($('pkTitle')&&$('pkTitle').querySelector('em')||{}).textContent||'Quick Play').replace(/^TIME ATTACK$/,'TIME TRIAL'),ry=s.classList.contains('rally4');
 const pm=n.querySelector('p');if(P.pickMsg&&pm)pm.textContent=P.pickMsg;const hh=(t[0]+t.slice(1).toLowerCase())+'<small>'+(L.length?'Choose a '+(ry?'stage':'circuit')+', '+L.length+' to pick from':'')+'</small>';if(h._t!==hh){h._t=hh;h.innerHTML=hh}
 if(!e){i.innerHTML='';i._k='';return}const k=+e.dataset.i,key=k+'|'+t;if(i._k===key)return;i._k=key;
 const F=[];const sm=e.querySelector('small').textContent.split('·').map(x=>x.trim());
 const km=sm.find(x=>/km$/.test(x));if(km)F.push(['Length',km.replace(/ ?km/,''),'km']);
 const best=((P.SV().ta||{})[k]||{}).best;const surf=sm[0];if(surf)F.unshift(['Surface',surf.charAt(0).toUpperCase()+surf.slice(1).toLowerCase()]);
 F.push(['Best lap',best?P.fmtT(best).replace(/^0/,''):'None yet']);
 i.innerHTML='<canvas width="440" height="300"></canvas><dl>'+F.map(f=>'<div class="u3f"><dt>'+f[0]+'</dt><dd>'+f[1]+(f[2]?'<i>'+f[2]+'</i>':'')+'</dd></div>').join('')+'</dl>';
 const c=e.querySelector('.pkShape'),v=i.querySelector('canvas');if(c)v.getContext('2d').drawImage(c,0,0,v.width,v.height)}
/* the setup's map: its own dark card made see-through once, so only the line stays over the picture */
/* the update log's heading, like every other screen */
function logSync(){const l=$('ptLog');if(!l||!l.classList.contains('on')||l.querySelector('.u3h'))return;const h=document.createElement('h1');h.className='u3h';h.innerHTML='Update log<small>What changed in each version</small>';l.appendChild(h)}
function mapClear(){const c=document.querySelector('#s8setup .gxMap');if(!c||c._u3)return;c._u3=1;const g=c.getContext('2d'),m=g.getImageData(0,0,c.width,c.height),d=m.data;
 for(let i=0;i<d.length;i+=4){const v=Math.max(d[i],d[i+1],d[i+2]);d[i+3]=v<40?0:Math.min(255,(v-40)*1.6)}g.putImageData(m,0,0)}
/* makers whose badge is drawn in white get a black tile */
function badgeSync(l){l.querySelectorAll('.mk:not([data-u3])').forEach(m=>{const im=m.querySelector('img');if(!im){m.dataset.u3=1;return}if(!im.complete||!im.naturalWidth)return;m.dataset.u3=1;
 try{const c=document.createElement('canvas');c.width=48;c.height=32;const g=c.getContext('2d');g.drawImage(im,0,0,48,32);const d=g.getImageData(0,0,48,32).data;let n=0,w=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>90){n++;if(Math.min(d[i],d[i+1],d[i+2])>185)w++}m.classList.toggle('dk',n>0&&w/n>.5)}catch(e){}})}
/* garage: which category is on screen */
function gridSync(){const l=$('shList'),s=$('s8show');if(!l||!s)return;let h=s.querySelector('.u3h');if(!h){h=document.createElement('h1');h.className='u3h';s.appendChild(h)}
 const mk=!!l.querySelector('.mk');s.classList.toggle('u3mk',mk);if(mk)badgeSync(l);const grid=mk||s.classList.contains('gv-grid');h.style.display=grid?'':'none';if(!grid)return;const n=l.querySelectorAll('.gc,.mk').length,own=P.ownedList?P.ownedList().length:0;
 const t=(($('shTitle')||{}).textContent||'').replace(/^your\s+/i,'').trim()||'Garage',hh=t+'<small>'+(mk?n+' makers':/garage/i.test(t)?own+' of '+n+' cars owned':n+' cars')+'</small>';if(h._t!==hh){h._t=hh;h.innerHTML=hh}
 const cs=[...l.querySelectorAll('.cats button')];if(!cs.length)return;const top=l.getBoundingClientRect().top+80;let cur=null;for(const g of l.querySelectorAll('.gh'))if(!cur||g.getBoundingClientRect().top<=top)cur=g.dataset.sec;
 if(l.scrollTop+l.clientHeight>=l.scrollHeight-4&&l._jump)cur=l._jump;cs.forEach(b=>b.classList.toggle('on',b.dataset.jump===cur))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#s8show .cats button');if(b)$('shList')._jump=b.dataset.jump},true);
/* pause: leaving is the last choice, not the third of four */
for(const [i,t] of[['ptBack','Return'],['ptReset','Defaults'],['ptFull','Fullscreen']]){const b=$(i);if(b)b.textContent=t}{document.querySelectorAll('#ptOptions footer button,#ptOptions nav button').forEach(b=>{const t=b.textContent.trim();if(t===t.toUpperCase()&&t!=='HUD')b.textContent=t[0]+t.slice(1).toLowerCase()})}
{const q=$('pQuit'),b=q&&q.parentNode;if(b){const o=[...b.querySelectorAll('button')].find(x=>x.textContent==='Options');if(o)o.textContent='Settings';b.appendChild(q)}}
P.u3Pick=pickSync;const flat=()=>{const n=typeof scr==='undefined'?'':scr;document.body.classList.toggle('u3flat',/^(s8|ptOpt|bikeprep)/.test(n));const s=$('s8show');if(s&&P.SR)s.classList.toggle('u3gar',P.SR.kind==='garage')};
if(!window.__u3sh){window.__u3sh=1;const sh=show;show=n=>{sh(n);try{flat()}catch(e){}}}
if(window.__u3iv)clearInterval(window.__u3iv);window.__u3iv=setInterval(()=>{try{flat();if(scr==='s8pick')pickSync();else if(scr==='s8setup')mapClear();else if(scr==='s8show')gridSync();logSync()}catch(e){console.warn('ui3',e)}},120);
/* pause and results answer to the arrow keys: one button is always the chosen one */
{const BX={pause:'#pause .b button',s8res:'#resBox button'};let at=0;const list=()=>[...document.querySelectorAll(BX[scr]||'#none')].filter(b=>b.offsetParent),paint=()=>list().forEach((b,i)=>b.classList.toggle('fxOn',i===at));
 const sh=show;show=n=>{sh(n);if(BX[n]){at=0;setTimeout(paint,0)}};
 addEventListener('pointerover',e=>{if(!BX[scr])return;const i=list().indexOf(e.target.closest&&e.target.closest('button'));if(i>=0&&i!==at){at=i;paint()}});
 addEventListener('keydown',e=>{if(!BX[scr]||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const l=list(),k=e.code,d=/^(ArrowDown|ArrowRight|KeyS|KeyD)$/.test(k)?1:/^(ArrowUp|ArrowLeft|KeyW|KeyA)$/.test(k)?-1:0;if(!l.length)return;
  if(d){e.preventDefault();e.stopImmediatePropagation();at=(at+d+l.length)%l.length;paint();P.sfx&&P.sfx('move')}else if((k==='Enter'||k==='NumpadEnter')&&!e.repeat&&!(scr==='s8res'&&P.resHook&&!at)){e.preventDefault();e.stopImmediatePropagation();const b=l[at];if(b)b.click()}},true)}
/* Settings slides in over the live menu picture and out again, instead of snapping to another screen */
{const box=$('ptOptions'),st=document.createElement('style');if(box){st.textContent=`html body#pg #ptOptions{transition:opacity .2s ease!important;animation:none!important}html body#pg #ptOptions.ho.ho{display:block!important}html body#pg #ptOptions.pre{opacity:0!important;pointer-events:none!important}html body#pg #ptOptions section{animation:none!important}
html body#pg #ptOptions h2,html body#pg #ptOptions nav,html body#pg #ptOptions main,html body#pg #ptOptions footer{transition:transform .36s cubic-bezier(.16,.84,.28,1),opacity .24s ease!important}html body#pg #ptOptions nav{transition-delay:.02s!important}html body#pg #ptOptions main{transition-delay:.05s!important}
html body#pg #ptOptions.pre h2,html body#pg #ptOptions.pre nav{transform:translateX(-34px)!important;opacity:0!important;transition-delay:0s!important}html body#pg #ptOptions.pre main{transform:translateX(34px)!important;opacity:0!important;transition-delay:0s!important}html body#pg #ptOptions.pre footer{transform:translateY(18px)!important;opacity:0!important}
html body#pg #ptOptions nav button,html body#pg #ptOptions.pre main label,html body#pg #ptOptions main.fxIn label{animation:none!important}@media (prefers-reduced-motion:reduce){html body#pg #ptOptions,html body#pg #ptOptions *{transition:none!important}}`;document.head.appendChild(st);box.classList.add('pre');let t=0;
 const sh=show;show=n=>{const was=scr;if(n==='ptOptions'&&was!==n)box.classList.add('pre');if(was==='ptOptions'&&n!==was)box.classList.add('ho');sh(n);clearTimeout(t);if(n==='ptOptions'){box.classList.remove('ho');void box.offsetWidth;requestAnimationFrame(()=>{if(scr==='ptOptions')box.classList.remove('pre')});t=setTimeout(()=>{if(scr==='ptOptions')box.classList.remove('pre')},120)}else if(was==='ptOptions'){box.classList.add('pre');t=setTimeout(()=>box.classList.remove('ho'),260)}}}}
/* in full screen the browser keeps the first Esc for itself and only leaves full screen, so the game never saw it. Ask for the key; where a browser will not
   give it, leaving full screen without any other key or click counts as that Esc */
{let held=0,inp=0;for(const n of['keydown','pointerdown','click'])addEventListener(n,()=>{inp=performance.now()},{capture:true,passive:true});
 document.addEventListener('fullscreenchange',()=>{const k=navigator.keyboard;if(document.fullscreenElement){if(k&&k.lock)k.lock(['Escape']).then(()=>{held=1},()=>{})}else if(held){held=0;k.unlock&&k.unlock()}else if(performance.now()-inp>500&&scr!=='game'&&scr!=='menu'&&scr!=='bike')dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true,cancelable:true}))})}
})();
