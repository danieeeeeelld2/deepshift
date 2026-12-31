/* ---- the page ---- */
const cx0=g;let cap_=window.devicePixelRatio>2?2:3,low_dpr=0,slow=0,fps=.016,lastT=0;
const size=()=>{dpr=Math.min(cap_,window.devicePixelRatio||1);SW=innerWidth;SH=innerHeight;cv.width=Math.round(SW*dpr);cv.height=Math.round(SH*dpr);cv.style.width=SW+'px';cv.style.height=SH+'px';fit();if(S.st!=='gal'){U=u;GY=V.top*u;camX=V.cx-SW/2/u;VW=SW/u;OLW=u*.022}npat=null;artCheck();for(const k in CL)delete CL[k];if(S.st==='gal'){hAll();hBuild(99);if(GA.pads){insets();actLayout();$('fp').style.display='none'}}};
const clean=()=>{if(S.st==='gal'||S.st==='fall')return;const h=S.day|0;for(const k in KEEP){const m=/_(\d)$/.exec(k);if(m&&+m[1]>1&&+m[1]<h+1&&!k.startsWith('land_'+V.nm+'_4')){KEEP[k].width=1;delete KEEP[k]}}};
// Deepshift V3 plays the opening only once: whoever closes the page in the middle of it goes on at the last place he had reached (v3/index.html reads it as OPAT)
let at_=window.OPAT||'';const atKeep=()=>{if(window.STARTING)return;const L=['','fall','gallery','lift'],a=S.st==='fall'?1:S.st!=='gal'?0:GA.ph==='v'?3:GA.ph==='l'?1:2;if(a>L.indexOf(at_)){at_=L[a];try{localStorage.setItem('deepshift-world-opening',at_)}catch(e){}}};
let cl_=0,nT=0;
const loop_=now=>{if(UPS.on)return;requestAnimationFrame(loop_);if(window.__freeze)return;const dt=Math.min(.05,Math.max(0,(now-lastT)/1000));lastT=now;fps+=(dt-fps)*.05;if(fps>.025&&cap_>1.5&&!window.__lockDpr&&!document.hidden){slow+=dt;if(slow>1.4){cap_=cap_>2?2:1.5;low_dpr=1;slow=0;size()}}else slow=0;tick(dt)};
const tick=dt=>{const h=Math.min(4,S.day|0),ok=S.st==='fall'?titleOk():S.st==='gal'?hBuild(8):has(h)&&(S.day===h||has(h+1))&&(!(S.st==='great'||low())||deepOk());want();if(S.st==='fall'){if(ok&&(TT.ph==='t'||TT.ph==='h')&&!(++nT%2))galPrep()}else if(S.st!=='gal'&&ok&&!(++nT%4))ahead();if(ok&&S.day>=4&&(nT%8)<2)poleC(nT%8);if(S.film>0&&S.st!=='gal'&&!(S.st==='gone'&&S.t>2)&&!(MRN.on&&/[dx]/.test(MRN.p))&&ok)S.film=Math.max(0,S.film-dt/.7);if(ok){step(dt/2);step(dt/2)}amb();if(UPS.on)return;if(!window.__nodraw)draw();if((cl_+=dt)>1){cl_=0;clean();if(window.V3GAME&&!KC)atKeep()}};
['mvL','mvR','fst','fgd','fp','fpf','fpk'].forEach(id=>{const e=$(id);if(e)HID.push([e,e.style.cssText,e.dataset.dc])});
[...document.body.children].forEach(el=>{if(el.tagName==='SCRIPT'||el.tagName==='STYLE')return;HID.push([el,el.style.cssText,el.dataset.dc]);if(el.id!=='game')el.style.display='none'});
reset();
const pd=e=>{e.preventDefault();e.stopPropagation();sndOn();down(e.pointerId,e.clientX,e.clientY)},pu=e=>{e.stopPropagation();sndOn();lift(e.pointerId)};
on_(window,'pointerdown',pd,true);on_(window,'pointerup',pu,true);on_(window,'pointermove',e=>{if(S.st==='gal'){e.preventDefault();galMove(e.pointerId,e.clientX,e.clientY)}},true);on_(window,'pointercancel',e=>{e.stopPropagation();drop(e.pointerId)},true);on_(window,'contextmenu',e=>e.preventDefault(),true);
// the keys that strike: the same as in the game, too
const hitK=e=>e.key===' '||e.key==='Enter'||e.key==='ArrowDown'||AK[e.code]==='strike';
on_(window,'keydown',e=>{if(S.st==='gal'){sndOn();if(galKey(e,1))e.preventDefault();return}if(hitK(e)){e.preventDefault();if(!e.repeat){sndOn();down('k')}}},true);on_(window,'keyup',e=>{if(S.st==='gal'){galKey(e,0);return}if(hitK(e))lift('k')},true);on_(window,'blur',()=>{if(S.st==='gal')galOff();for(const q of [...FI])drop(q)});
on_(window,'resize',size);size();ONLYF();
window.__op={GA,GH,S,PO,ME,HN,KN,PLE,AP,CAP,FP,BITS,PICT,KEEP,V,GR,down,lift,step,draw,tick,go,reset,want,hour,get u(){return u},get BL(){return BL},get CH(){return CH},X:c=>eval(c)};
requestAnimationFrame(t=>{lastT=t;loop_(t)});
