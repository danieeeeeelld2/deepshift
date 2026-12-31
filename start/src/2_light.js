/* ---- where one looks from, the painted land, and the light of the hour on everything that moves in it.
   The world is counted from the post: x 0 is its middle, y 0 the line where the path begins, one unit is u css px ---- */
const VER='9',SZ=1.15,BOX={t:[-2.6,-3.2,2.6,4],w:[-8.4,-4.9,8.4,3.2],tree:[-5.75,-4.25,-1.05,.3],pick:[-.75,-.95,.75,.15],earth_t:[-2.6,.1,2.6,7.4],earth_w:[-8.4,.1,8.4,5.2],sky_t:[-2.6,-5.4,2.6,0],sky_w:[-8.4,-5,8.4,0],shaft:[-1.2,.05,1.2,7.4]};
let u=108,X0=0,Y0=0;const V={nm:'t',cx:-.42,top:4.1};
// (the upright pictures are 5.2 units wide, the others 16.8: whatever is broader than that, a tablet for one, gets the next kind or stands a little nearer)
function fit(){const wide=SW/SH>.58;u=wide?clamp(Math.max(SH/6.6,SW/16.4),46,200):Math.min(SW/3.6,SH/6.9);V.nm=wide?'w':'t';V.cx=wide?-.45:-.53;V.top=wide?SH/u*.62:SH/u*.53;V.deep=wide?V.top-2.15:V.top-2.05;const sz=SW+'x'+SH;for(const k in POOL)POOL[k].width=POOL[k].height=1,delete POOL[k];for(const k in KEEP){if(KEEP[k].pic){if(fit.sz!==sz)KEEP[k].old=1}else{KEEP[k].width=1;delete KEEP[k]}}fit.sz=sz;want();if(S.st==='gal')galFit()}
/* The big pictures. A worker fetches and unpacks them, so that nothing here ever waits for one (to unpack a big one takes as long as three or four pictures of the game: the opening stood still for a moment whenever a new place came), and hands over a finished bitmap.
   Where a phone can't do that they come the plain way. What a scene needs next comes first and is unpacked; what comes later is only fetched (want). What has been used is let go again (letGo) */
const PICT={},KEEP={},imW=im=>im.naturalWidth||im.width,urlP=n=>window.OPB&&OPB[n]||new URL('../start/art/'+n+'.webp?v='+VER,document.baseURI).href,/* OPB: what the game has already fetched for the way down into the kitchen */
  // what has to be there before he climbs down to the cook: the cave, and the garden of the morning after (*: t upright, w sideways; read by opLoad in v2)
  KITP='gal_w gal_g kit_f heap_a heap_b view_mid view_far kit_p sky_*_1 land_*_1 tree_1 pick_1',
  plainP=(n,a)=>{const im=new Image(),done=()=>{a.im=im;a.ok=1};im.onload=()=>{im.decode?im.decode().then(done,done):done()};im.onerror=()=>{if(window.OPB)delete OPB[n];/* (what the phone has thrown away meanwhile comes from the network again) */setTimeout(()=>{if(PICT[n]===a)delete PICT[n]},900)};im.src=urlP(n)},
  WRK={w:null,ok:0,off(){if(WRK.w)WRK.w.terminate();WRK.w=null;for(const n in PICT)if(!PICT[n].ok)plainP(n,PICT[n])}},
  letGo=n=>{const a=PICT[n];if(!a)return;delete PICT[n];if(a.im){if(a.im.close)a.im.close();else a.im.src=''}},
  fetchP=n=>{const a=PICT[n]={im:null,ok:0};if(WRK.w)WRK.w.postMessage(['d',n,urlP(n)]);else plainP(n,a)};
try{if(window.Worker&&window.createImageBitmap&&!window.__plain){const w=WRK.w=new Worker(URL.createObjectURL(new Blob(["const B={},get=(n,u)=>B[n]||(B[n]=fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(e=>{delete B[n];throw e}));onmessage=e=>{const[k,n,u]=e.data,p=get(n,u);if(k==='d')p.then(b=>createImageBitmap(b)).then(i=>postMessage([n,i],[i])).catch(()=>postMessage([n,null]));else p.catch(()=>{})}"],{type:'text/javascript'})));
  w.onerror=e=>{if(e.preventDefault)e.preventDefault();WRK.off()};setTimeout(()=>{if(WRK.w&&!WRK.ok)WRK.off()},12000);
  w.onmessage=e=>{const[n,im]=e.data,a=PICT[n];if(!a||a.ok){if(im)im.close();return}if(!im)return plainP(n,a);
    // the first one is looked at: is there anything in it?
    if(!WRK.ok){const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,4,4);if(!x.getImageData(0,0,4,4).data.some(v=>v)){WRK.off();return}WRK.ok=1}
    a.im=im;a.ok=1}}}catch(e){WRK.w=null}
const boxOf=n=>n.startsWith('land_')?BOX[n[5]]:n.startsWith('sky_')?BOX[n.slice(0,5)]:n.startsWith('tree')?BOX.tree:n.startsWith('pick')?BOX.pick:n.startsWith('shaft')?BOX.shaft:BOX[n];
const AHD_=new Set();
function want(){const h=S.day|0,D=[],W=[];if(MRN.on)D.push(...PH(0));else if(S.st==='gal'||KC){D.push(...GPS);if(KC&&/[uz]/.test(KK.p))D.push(...PH(0))}else if(S.st==='fall')D.push(...TPS(),...GPS);else{const e=Math.min(4,Math.max(h+1,S.dq<1?Math.ceil(S.dB):0)),d=low()||S.st==='great';for(let i=h;i<5;i++)(i<=e?D:W).push(...PH(i));D.push(...DEEP());(h>2||d?D:W).push(...TPS());(S.st==='gone'?D:W).push(...GPS)}
  let n=0;for(const k of D){const a=PICT[k];if(a?a.ok:KEEP[k]&&!KEEP[k].old)continue;if(!a)fetchP(k);if(++n>=4)return}
  // the line is free: the next ones are fetched, one at a time
  if(WRK.ok)for(const k of W)if(!AHD_.has(k)&&!PICT[k]&&!KEEP[k]){AHD_.add(k);WRK.w.postMessage(['f',k,urlP(k)]);return}}
const ready=n=>{const a=PICT[n];return a&&a.ok};
const DEEP=()=>['earth_'+V.nm,'shaft_d','shaft_l'],deepOk=()=>DEEP().every(k=>KEEP[k]||ready(k));
// the four pictures of an hour; whether they are there; and the next hour's are painted ahead, one at a time, so that nothing stops when it comes
const PH=h=>['sky_'+V.nm+'_','land_'+V.nm+'_','tree_','pick_'].map(k=>k+(h+1)),has=h=>PH(h).every(k=>KEEP[k]||ready(k)),
  ahead=()=>{const h=Math.min(4,Math.ceil(S.dq<1?S.dB:S.day));for(const k of PH(h).concat(PH(Math.min(4,h+1)),h>1?DEEP():[]))if(!KEEP[k]&&ready(k))return void keep(k)};
// what of a picture this screen can ever show, painted once at its own sharpness
// (old: painted for another size of the window, good until the picture has come again)
const keep=n=>{let c=KEEP[n];const a=PICT[n],h=a&&a.ok;if(c&&!(c.old&&h))return c;if(!h)return null;const b=boxOf(n),k=u*dpr,w=SW/u/2+.75,x0=Math.max(b[0],V.cx-w),x1=Math.min(b[2],V.cx+w),q=imW(a.im)/(b[2]-b[0]);if(c)c.width=1;c=KEEP[n]=document.createElement('canvas');c.pic=1;c.width=Math.ceil((x1-x0)*k);c.height=Math.ceil((b[3]-b[1])*k);c.b=[x0,b[1],x0+c.width/k,b[1]+c.height/k];const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a.im,(x0-b[0])*q,0,(c.width/k)*q,(c.height/k)*q,0,0,c.width,c.height);letGo(n);return c};
const lay=(n,a)=>{const c=keep(n);if(!c)return false;if(a!==undefined&&a<=0)return true;g.save();if(a<1)g.globalAlpha*=a;g.drawImage(c,c.b[0],c.b[1],c.b[2]-c.b[0],c.b[3]-c.b[1]);g.restore();return true};

/* the hours. amb: the light in the shade, sl: the sun's light on things [colour, how much], rim: the edge towards the sun [colour, how much], sh: a shade on the path [to the side, to the front, how strong, colour], sun: where it stands */
const HX=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),HR=[
  {amb:'#cfd4d3',sl:['#ffd998',.62],rim:['#fff0c4',.62],sh:[1.5,.16,.55,'#4c4a6c'],sun:[-2.55,-1.86]},
  {amb:'#f1f0e8',sl:['#fff4d8',.0],rim:['#fffbe8',.56],sh:[.5,.15,.5,'#4c4a6c'],sun:[-1.33,-2.72]},
  {amb:'#fdf5e6',sl:['#fff4d8',.0],rim:['#fffdf0',.62],sh:[.03,.1,.52,'#4c4a6c'],sun:[0,-3.05]},
  {amb:'#ecd6b4',sl:['#ffc678',.35],rim:['#fff0c0',.64],sh:[-.6,.13,.5,'#4c4a6c'],sun:[1.0,-2.42]},
  {amb:'#c6a2a0',sl:['#ffb260',.62],rim:['#ffc684',.64],sh:[-.95,.2,.52,'#4a2c4c'],sun:[1.0,-1.74]}].map(h=>({amb:HX(h.amb),sl:HX(h.sl[0]).concat(h.sl[1]),rim:HX(h.rim[0]).concat(h.rim[1]),sh:h.sh.slice(0,3).concat(HX(h.sh[3])),sun:h.sun}));
let L_=null,Ld=-1;const hourL=()=>{const d=S.day;if(d===Ld)return L_;Ld=d;const i=Math.min(3,d|0),f=d-i,A=HR[i],B=HR[i+1],m=k=>A[k].map((v,j)=>lerp(v,B[k][j],f));return L_={amb:m('amb'),sl:m('sl'),rim:m('rim'),sh:m('sh'),sun:m('sun')}};
// the light down there: a glow of embers when it is weak, gold when it is strong
const ember=(l,a)=>`!rgba(${Math.min(255,290*l)|0},${Math.min(236,206*l**1.55)|0},${Math.min(190,124*l**2.5)|0},${a===undefined?1:a})`;
const rgb=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a===undefined?1:a})`;
// a canvas to work on; fn paints in units (it only grows, and by more than is asked for: a canvas made anew in every picture costs more than what is painted into it)
const POOL={},pool=(id,w,h)=>{let c=POOL[id];if(!c){c=POOL[id]=document.createElement('canvas');c.x=c.getContext('2d')}if(c.width<w||c.height<h){const up=v=>Math.ceil(v*1.1/64)*64,W=c.width<w?up(w):c.width,H=c.height<h?up(h):c.height;c.width=W;c.height=H}return c};
const onto=(id,x0,y0,x1,y1,fn)=>{const k=u*dpr;x0=Math.floor(x0*k)/k;y0=Math.floor(y0*k)/k;const w=2*Math.ceil((x1-x0)*k/2),h=2*Math.ceil((y1-y0)*k/2),c=pool(id,w,h),x=c.x;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,Math.min(c.width,w+4),Math.min(c.height,h+4));x.setTransform(k,0,0,k,-x0*k,-y0*k);const sg=g,sk=K;g=x;K=u;x.save();try{fn()}finally{x.restore();g=sg;K=sk}if(window.__onto)window.__onto(id,c,w,h);return{id,c,w,h,x0,y0,k}};
/* The light is in the paint. Whoever stands somewhere is painted in the light of that place: every colour is multiplied by it (m: 1 leaves it as it is) and gets something added to it (a) before it touches the canvas.
   To lay the light over a finished figure takes a dozen passes back and forth between two canvases, for every figure and every picture: a phone had to paint three times as much for that as for all the rest, and the opening stuttered.
   So keep it that way: a tone for the figure, one veil when it gets darker with the depth, one bright edge (edge_, sides_) that is worked out small from the finished figure and laid over the screen. Never read a canvas that has just been painted more often than that. start/tools/cost.js counts it */
let TN=null,TNk='';const TNC=new Map(),TNO=[],
  tnC=v=>{const k=TNk+v;let o=TNC.get(k);if(o!==undefined)return o;const c=muteD(v);let C=null,A=1,m;if(c[0]==='#'){const h=c.length<6?[...c.slice(1)].map(x=>x+x).join(''):c.slice(1);C=[0,2,4].map(i=>parseInt(h.substr(i,2),16));if(h.length===8)A=parseInt(h.slice(6),16)/255}else if((m=/^rgba?\(([^)]+)\)$/.exec(c))){const q=m[1].split(',').map(Number);C=q;if(q.length>3)A=q[3]}
    o=!C||isNaN(C[0]+C[1]+C[2])?v:`!rgba(${[0,1,2].map(i=>Math.round(clamp(C[i]*TN[i]+TN[i+3],0,255)))},${A})`;if(TNC.size>9000)TNC.clear();TNC.set(k,o);return o},
  tone=(m,a,fn)=>{const o=TN,k=TNk;TN=[0,1,2].map(i=>Math.round(m[i]*64)/64).concat(a?a.map(v=>Math.round(v)):[0,0,0]);TNk=TN.join()+'|';try{return fn()}finally{TN=o;TNk=k}};
(()=>{const P=CanvasRenderingContext2D.prototype,G=CanvasGradient.prototype,ac=G.addColorStop;for(const k of['fillStyle','strokeStyle']){const d=Object.getOwnPropertyDescriptor(P,k);TNO.push(()=>Object.defineProperty(P,k,d));Object.defineProperty(P,k,{configurable:true,get:d.get,set(v){d.set.call(this,TN&&typeof v==='string'?tnC(v):v)}})}
  TNO.push(()=>{G.addColorStop=ac});G.addColorStop=function(o,c){ac.call(this,o,TN&&typeof c==='string'?tnC(c):c)}})();
// An iPhone draws nothing at all when the piece cut out of a bitmap reaches even a thousandth of a point beyond its edge (every other picture is simply cut there; without this the garden had no ground on one). So it is cut here, for all of them
if(window.ImageBitmap){const P=CanvasRenderingContext2D.prototype,d=P.drawImage;TNO.push(()=>{P.drawImage=d});P.drawImage=function(im,a,b,w,h,X,Y,W,H){if(arguments.length<9||!(im instanceof ImageBitmap))return d.apply(this,arguments);
  const x0=Math.max(0,a),y0=Math.max(0,b),x1=Math.min(a+w,im.width-(x0>0?1/64:0)),y1=Math.min(b+h,im.height-(y0>0?1/64:0)),p=W/w,q=H/h;if(x1>x0&&y1>y0)d.call(this,im,x0,y0,x1-x0,y1-y0,X+(x0-a)*p,Y+(y0-b)*q,(x1-x0)*p,(y1-y0)*q)}}
// the light of the hour at a place: the shade's tone and, nearer to the sun, its warmth; deep: under the ground there is no evening
const hourAt=(x,y,deep)=>{const H=hourL(),d=Math.hypot(x-H.sun[0],y-H.sun[1]-.5)/6,s=H.sl[3]*(d<.3?lerp(1,.62,d/.3):d<.65?lerp(.62,.2,(d-.3)/.35):d<1?lerp(.2,0,(d-.65)/.35):0),q=deep?clamp((y-.12)/.98,0,1):0;if(!H.mA){H.mA=muteRGB(...H.amb);H.mS=muteRGB(...H.sl)}return[240,230,219].map((D,i)=>lerp(Math.min(255,H.mA[i]+H.mS[i]*s),D,q)/255)},
  inDay=(x,y,fn)=>tone(hourAt(x,y),0,fn);
// it gets darker toward one end of a picture: st [[height in units, how dark 0..1],…], c: the dark
const HXf=c=>HX(c).map(v=>v/255),veil=(L,st,c)=>{const d=L.c.x,{w,h,y0,k}=L,a=st[0][0],b=st[st.length-1][0],q=d.createLinearGradient(0,(a-y0)*k,0,(b-y0)*k);for(const[y,v]of st)q.addColorStop(clamp((y-a)/(b-a),0,1),`!rgba(${c||'22,12,9'},${v.toFixed(3)})`);d.save();d.setTransform(1,0,0,1,0,0);d.globalAlpha=1;d.globalCompositeOperation='source-atop';d.fillStyle=q;d.fillRect(0,0,w,h);d.restore();return L};
// where L, just inside its outline, looks towards (X,Y): a: so many px inside, cuts [[how wide in px, how much of it goes there],…], s: worked out at this size. fill paints it
const band=(L,id,X,Y,a,cuts,s,fill)=>{const{c,w,h}=L,W=Math.ceil(w*s),Z=Math.ceil(h*s),T=pool(id,W+4,Z+4),x=T.x,its=(m,q)=>{x.globalAlpha=q;x.drawImage(c,0,0,w,h,-X*m*s,-Y*m*s,W,Z)};x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.save();x.beginPath();x.rect(0,0,W+4,Z+4);x.clip();x.globalCompositeOperation='copy';its(a,1);x.globalCompositeOperation='destination-out';for(const[m,q]of cuts)its(m,q);x.globalCompositeOperation='destination-in';its(0,1);x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle=fill(x,W,Z);x.fillRect(0,0,W,Z);x.restore();return{T,W,Z}},
  // laid over the picture where L stands; or (on) over L itself
  over=(B,L,op,q,on)=>{const c=on?L.c.x:g;c.save();if(on)c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation=op;c.globalAlpha=(on?1:c.globalAlpha)*(q===undefined?1:Math.min(1,q));if(on)c.drawImage(B.T,0,0,B.W,B.Z,0,0,L.w,L.h);else c.drawImage(B.T,0,0,B.W,B.Z,L.x0,L.y0,L.w/L.k,L.h/L.k);c.restore()};
// the light of the hour on a finished figure: a thin bright edge on the side of the sun, and what comes up out of the hole (up, from the height uy)
const edge_=(L,o)=>{o=o||{};const H=hourL(),{x0,y0,w,h}=L,s=L.k>150?.5:1,k=L.k,cx=x0+w/k/2,cy=y0+h/k/2;{let X=H.sun[0]-cx,Y=Math.min(H.sun[1]-cy,-.35);const q=Math.hypot(X,Y)||1,a=OLW*dpr*1.05,v=H.rim[3]*.62,c=rgb(H.rim.slice(0,3).map(z=>z*v));over(band(L,'e_'+L.id,X/q,Y/q,a,[[a+.026*k,1]],s,(x,W,Z)=>{if(!o.deep)return c;const q=x.createLinearGradient(0,(-.1-y0)*k*s,0,(.35-y0)*k*s);q.addColorStop(0,c);q.addColorStop(1,'!#000');return q}),L,'color-dodge',1,o.on)}
  if(o.up>.03){const W=Math.ceil(w*s),Z=Math.ceil(h*s),T=pool('u_'+L.id,W+4,Z+4),x=T.x,K_=k*s,y=((o.uy||.3)-y0)*K_,q=x.createLinearGradient(0,y,0,y-.95*K_),r=x.createRadialGradient(-x0*K_,y,.15*K_,-x0*K_,y,1.05*K_);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.save();x.beginPath();x.rect(0,0,W+4,Z+4);x.clip();x.globalCompositeOperation='copy';q.addColorStop(0,ember(o.up*.42));q.addColorStop(.45,ember(o.up*.2));q.addColorStop(1,'!rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,W,Z);
    x.globalCompositeOperation='destination-in';r.addColorStop(0,'#000');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,W,Z);for(const e of[1,-1])x.drawImage(L.c,0,0,w,h,e,e,W,Z);x.restore();over({T,W,Z},L,'color-dodge',1,o.on)}return L};
const put=(L,a)=>{g.save();if(a!==undefined)g.globalAlpha*=a;g.drawImage(L.c,0,0,L.w,L.h,L.x0,L.y0,L.w/L.k,L.h/L.k);g.restore()};
// what stands or moves there throws one shade: plain shapes, laid down on the path away from the sun (a squashed outline of thin things would break into dashes). P: paths [path, x, y of its foot]
const shade=(P,a)=>{const H=hourL(),[kx,ky,s]=H.sh,q=new Path2D();for(const[p,x,y,sc,z]of P){const k=sc||1,h=z||0;q.addPath(p,new DOMMatrix([k,0,-kx*k,-ky*k,x+kx*h,y+ky*h]))}
  g.save();g.beginPath();g.rect(-20,.0,40,S.brk>0?.31:.5);g.clip();g.globalCompositeOperation='multiply';g.fillStyle=rgb(H.sh.slice(3),s*(a===undefined?1:a));g.fill(q);g.restore()};
// small things that fly are painted once per hour
const bit=(id,r,fn)=>{const n='bit'+id+'_'+Math.round(S.day*2);let c=KEEP[n];if(!c){const L=inDay(0,0,()=>onto('bit',-r,-r,r,r,fn));c=KEEP[n]=document.createElement('canvas');c.width=L.w;c.height=L.h;c.getContext('2d').drawImage(L.c,0,0,L.w,L.h,0,0,L.w,L.h);c.r=r}return c};
const putBit=(c,x,y,a,s)=>{g.save();g.translate(x,y);if(a)g.rotate(a);if(s!==undefined)g.scale(s,s);g.drawImage(c,-c.r,-c.r,2*c.r,2*c.r);g.restore()};
