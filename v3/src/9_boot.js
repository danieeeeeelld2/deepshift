/* ---- the page ---- */
const cx0=g;let cap_=3,slow=0,fps=.016,lastT=0;
const size=()=>{dpr=Math.min(cap_,window.devicePixelRatio||1);SW=innerWidth;SH=innerHeight;cv.width=Math.round(SW*dpr);cv.height=Math.round(SH*dpr);cv.style.width=SW+'px';cv.style.height=SH+'px';fit();if(S.st!=='gal'){U=u;GY=V.top*u;camX=V.cx-SW/2/u;VW=SW/u;OLW=u*.022}npat=null;artCheck();for(const k in CL)delete CL[k];if(S.st==='gal'){hAll();hBuild(99);if(GA.pads){insets();actLayout();$('fp').style.display='none'}}};
const clean=()=>{if(S.st==='gal'||S.st==='fall')return;const h=S.day|0;for(const k in KEEP){const m=/_(\d)$/.exec(k);if(m&&+m[1]>1&&+m[1]<h+1&&!k.startsWith('land_'+V.nm+'_4')){KEEP[k].width=1;delete KEEP[k]}}};
let cl_=0,nT=0;
const loop_=now=>{requestAnimationFrame(loop_);if(window.__freeze)return;const dt=Math.min(.05,Math.max(0,(now-lastT)/1000));lastT=now;fps+=(dt-fps)*.05;if(fps>.027&&cap_>2&&!window.__lockDpr&&!document.hidden){slow+=dt;if(slow>1.6){cap_=2;slow=0;size()}}else slow=0;tick(dt)};
const tick=dt=>{const h=Math.min(4,S.day|0),ok=S.st==='fall'?titleOk():S.st==='gal'?hBuild(8):has(h)&&(S.day===h||has(h+1))&&(!(S.st==='great'||low())||deepOk());want();if(S.st==='fall'){if(ok&&(TT.ph==='t'||TT.ph==='h')&&!(++nT%2))galPrep()}else if(S.st!=='gal'&&ok&&!(++nT%4))ahead();if(ok&&S.st==='tower'&&!(nT%8))poleC();if(S.film>0&&S.st!=='gal'&&!(S.st==='gone'&&S.t>2)&&ok)S.film=Math.max(0,S.film-dt/.7);if(ok){step(dt/2);step(dt/2)}amb();if(!window.__nodraw)draw();if((cl_+=dt)>1){cl_=0;clean()}};
reset();
[...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||el.id==='game')return;el.style.display='none'});document.title='Deepshift V3';
const pd=e=>{e.preventDefault();e.stopPropagation();sndOn();down(e.pointerId,e.clientX,e.clientY)},pu=e=>{e.stopPropagation();sndOn();lift(e.pointerId)};
addEventListener('pointerdown',pd,true);addEventListener('pointerup',pu,true);addEventListener('pointermove',e=>{if(S.st==='gal'){e.preventDefault();galMove(e.pointerId,e.clientX,e.clientY)}},true);addEventListener('pointercancel',e=>{e.stopPropagation();drop(e.pointerId)},true);addEventListener('contextmenu',e=>e.preventDefault(),true);
addEventListener('keydown',e=>{if(S.st==='gal'){sndOn();if(galKey(e,1))e.preventDefault();return}if(e.key===' '||e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();if(!e.repeat){sndOn();down('k')}}},true);addEventListener('keyup',e=>{if(S.st==='gal'){galKey(e,0);return}if(e.key===' '||e.key==='Enter'||e.key==='ArrowDown')lift('k')},true);addEventListener('blur',()=>{if(S.st==='gal')galOff();for(const q of [...FI])drop(q)});
addEventListener('resize',size);size();ONLYF();
window.__v3={GA,GH,S,PO,ME,HN,KN,PLE,AP,CAP,FP,BITS,PICT,KEEP,V,GR,down,lift,step,draw,tick,go,reset,want,hour,get u(){return u},get BL(){return BL},get CH(){return CH},X:c=>eval(c)};
requestAnimationFrame(t=>{lastT=t;loop_(t)});
