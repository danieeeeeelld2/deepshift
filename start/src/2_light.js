/* ---- where one looks from, the painted land, and the light of the hour on everything that moves in it.
   The world is counted from the post: x 0 is its middle, y 0 the line where the path begins, one unit is u css px ---- */
const VER='6',SZ=1.15,BOX={t:[-2.6,-3.2,2.6,4],w:[-8.4,-4.9,8.4,3.2],tree:[-5.75,-4.25,-1.05,.3],pick:[-.75,-.95,.75,.15],earth_t:[-2.6,.1,2.6,7.4],earth_w:[-8.4,.1,8.4,5.2],sky_t:[-2.6,-5.4,2.6,0],sky_w:[-8.4,-5,8.4,0],shaft:[-1.2,.05,1.2,7.4]};
let u=108,X0=0,Y0=0;const V={nm:'t',cx:-.42,top:4.1};
function fit(){const wide=SW/SH>.78;u=wide?clamp(SH/6.6,46,200):Math.min(SW/3.6,SH/6.9);V.nm=wide?'w':'t';V.cx=wide?-.45:-.53;V.top=wide?SH/u*.62:SH/u*.53;V.deep=wide?V.top-2.15:V.top-2.05;for(const k in POOL)POOL[k].width=POOL[k].height=1,delete POOL[k];for(const k in KEEP){KEEP[k].width=1;delete KEEP[k]}want();if(S.st==='gal')galFit()}
// pictures: fetched one after another, the hour that comes next first, and kept as a canvas of just this screen's sharpness
const PICT={},KEEP={},fetchP=n=>{if(PICT[n])return PICT[n];const a=PICT[n]={im:new Image(),ok:0};const done=()=>{a.ok=1};a.im.onload=()=>{a.im.decode?a.im.decode().then(done,done):done()};a.im.onerror=()=>{setTimeout(()=>{if(PICT[n]===a)delete PICT[n]},900)};a.im.src='../start/art/'+n+'.webp?v='+VER;return a};
const boxOf=n=>n.startsWith('land_')?BOX[n[5]]:n.startsWith('sky_')?BOX[n.slice(0,5)]:n.startsWith('tree')?BOX.tree:n.startsWith('pick')?BOX.pick:n.startsWith('shaft')?BOX.shaft:BOX[n];
function want(){const h=S.day|0,L=['sky_','land_'].map(k=>k+V.nm+'_'+(h+1)).concat(['tree_'+(h+1),'pick_'+(h+1)]);for(let i=1;i<5;i++)if(h+i<5)L.push('sky_'+V.nm+'_'+(h+1+i),'land_'+V.nm+'_'+(h+1+i),'tree_'+(h+1+i),'pick_'+(h+1+i));L.push(...DEEP());if(h>2||low()||S.st==='fall')L.push(...TPS());if(S.st==='fall'||S.st==='gone')L.push(...GPS);if(S.st==='gal'){L.length=0;L.push(...GPS)}let n=0;for(const k of L){const a=PICT[k];if(a&&a.ok)continue;if(!a)fetchP(k);if(++n>=4)break}}
const ready=n=>{const a=PICT[n];return a&&a.ok};
const DEEP=()=>['earth_'+V.nm,'shaft_d','shaft_l'],deepOk=()=>DEEP().every(k=>KEEP[k]||ready(k));
// the four pictures of an hour; whether they are there; and the next hour's are painted ahead, one at a time, so that nothing stops when it comes
const PH=h=>['sky_'+V.nm+'_','land_'+V.nm+'_','tree_','pick_'].map(k=>k+(h+1)),has=h=>PH(h).every(k=>KEEP[k]||ready(k)),
  ahead=()=>{const h=Math.min(4,Math.ceil(S.dq<1?S.dB:S.day));for(const k of PH(h).concat(PH(Math.min(4,h+1)),h>1?DEEP():[]))if(!KEEP[k]&&ready(k))return void keep(k)};
// what of a picture this screen can ever show, painted once at its own sharpness
const keep=n=>{let c=KEEP[n];if(c)return c;const a=PICT[n];if(!a||!a.ok)return null;const b=boxOf(n),k=u*dpr,w=SW/u/2+.75,x0=Math.max(b[0],V.cx-w),x1=Math.min(b[2],V.cx+w),q=a.im.naturalWidth/(b[2]-b[0]);c=KEEP[n]=document.createElement('canvas');c.width=Math.ceil((x1-x0)*k);c.height=Math.ceil((b[3]-b[1])*k);c.b=[x0,b[1],x0+c.width/k,b[1]+c.height/k];const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a.im,(x0-b[0])*q,0,(c.width/k)*q,(c.height/k)*q,0,0,c.width,c.height);return c};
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
// a canvas to work on; fn paints in units
const POOL={},pool=(id,w,h)=>{let c=POOL[id];if(!c){c=POOL[id]=document.createElement('canvas');c.x=c.getContext('2d')}if(c.width<w||c.height<h){const W=Math.max(c.width,w),H=Math.max(c.height,h);c.width=W;c.height=H}return c};
const onto=(id,x0,y0,x1,y1,fn)=>{const k=u*dpr;x0=Math.floor(x0*k)/k;y0=Math.floor(y0*k)/k;const w=2*Math.ceil((x1-x0)*k/2),h=2*Math.ceil((y1-y0)*k/2),c=pool(id,w,h),x=c.x;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-x0*k,-y0*k);const sg=g,sk=K;g=x;K=u;x.save();try{fn()}finally{x.restore();g=sg;K=sk}if(window.__onto)window.__onto(id,c,w,h);return{c,w,h,x0,y0,k}};
// the light of the hour on what has been painted there: the shade's tone, the warm side towards the sun, and a thin bright edge just inside the outline. On a sharp screen it is worked out at half
// the size and laid over the drawing at full size: light has no fine lines. There it ends a hair inside the outline (in_), or a pale seam would show round everything
const light=(L,o)=>{const H=hourL(),{c,w,h,x0,y0}=L,s_=L.k>150?.5:1,k=L.k*s_,W=w*s_,Z=h*s_,T=pool('light',W,Z),x=T.x,d=c.x,cx=x0+W/k/2,cy=y0+Z/k/2,all=()=>x.fillRect(0,0,W,Z),its=(a,b)=>x.drawImage(c,0,0,w,h,a||0,b||0,W,Z),in_=()=>{x.globalCompositeOperation='destination-in';if(s_<1)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])its(a,b);else its()},over=op=>{d.globalCompositeOperation=op;d.drawImage(T,0,0,W,Z,0,0,w,h)};
  o=o||{};x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(W,0,4,Z+4);x.clearRect(0,Z,W+4,4);x.save();x.beginPath();x.rect(0,0,W,Z);x.clip();x.globalAlpha=1;x.globalCompositeOperation='copy';x.fillStyle=rgb(H.amb);all();d.save();d.setTransform(1,0,0,1,0,0);d.beginPath();d.rect(0,0,w,h);d.clip();
  if(H.sl[3]>.02){const X=(H.sun[0]-x0)*k,Y=(H.sun[1]+.5-y0)*k,R=6*k,q=x.createRadialGradient(X,Y,0,X,Y,R),s=H.sl[3];x.globalCompositeOperation='lighter';[[0,1],[.3,.62],[.65,.2],[1,0]].forEach(([a,b])=>q.addColorStop(a,rgb(H.sl,s*b)));x.fillStyle=q;all()}
  // under the ground there is no evening
  if(o.deep){const q=x.createLinearGradient(0,(.12-y0)*k,0,(1.1-y0)*k);q.addColorStop(0,'!rgba(240,230,219,0)');q.addColorStop(1,'!rgba(240,230,219,1)');x.globalCompositeOperation='source-over';x.fillStyle=q;all()}
  in_();over('multiply');
  if(!o.dull){let dx=H.sun[0]-cx,dy=Math.min(H.sun[1]-cy,-.35);const q=Math.hypot(dx,dy)||1,a=OLW*dpr*1.05*s_,m=a+.026*k;dx/=q;dy/=q;x.globalCompositeOperation='copy';its(-dx*a,-dy*a);x.globalCompositeOperation='destination-out';its(-dx*m,-dy*m);x.globalCompositeOperation='destination-in';its();x.globalCompositeOperation='source-in';{const s=H.rim[3]*.62,c=rgb(H.rim.slice(0,3).map(v=>v*s));if(o.deep){const q=x.createLinearGradient(0,(-.1-y0)*k,0,(.35-y0)*k);q.addColorStop(0,c);q.addColorStop(1,'!#000');x.fillStyle=q}else x.fillStyle=c}all();over('color-dodge')}
  // light from below, out of the hole
  if(o.up>.03){const y=((o.uy||.3)-y0)*k,q=x.createLinearGradient(0,y,0,y-.95*k),c1=ember(o.up*.42);x.globalCompositeOperation='copy';q.addColorStop(0,c1);q.addColorStop(.45,ember(o.up*.2));q.addColorStop(1,'!rgba(0,0,0,0)');x.fillStyle=q;all();x.globalCompositeOperation='destination-in';const r=x.createRadialGradient(-x0*k,y,.15*k,-x0*k,y,1.05*k);r.addColorStop(0,'#000');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;all();in_();over('color-dodge')}
  d.restore();x.restore();return L};
const put=(L,a)=>{g.save();if(a!==undefined)g.globalAlpha*=a;g.drawImage(L.c,0,0,L.w,L.h,L.x0,L.y0,L.w/L.k,L.h/L.k);g.restore()};
// what stands or moves there throws one shade: plain shapes, laid down on the path away from the sun (a squashed outline of thin things would break into dashes). P: paths [path, x, y of its foot]
const shade=(P,a)=>{const H=hourL(),[kx,ky,s]=H.sh,q=new Path2D();for(const[p,x,y,sc,z]of P){const k=sc||1,h=z||0;q.addPath(p,new DOMMatrix([k,0,-kx*k,-ky*k,x+kx*h,y+ky*h]))}
  g.save();g.beginPath();g.rect(-20,.0,40,S.brk>0?.31:.5);g.clip();g.globalCompositeOperation='multiply';g.fillStyle=rgb(H.sh.slice(3),s*(a===undefined?1:a));g.fill(q);g.restore()};
// small things that fly are painted once per hour
const bit=(id,r,fn)=>{const n='bit'+id+'_'+Math.round(S.day*2);let c=KEEP[n];if(!c){const L=light(onto('bit',-r,-r,r,r,fn),{dull:1});c=KEEP[n]=document.createElement('canvas');c.width=L.w;c.height=L.h;c.getContext('2d').drawImage(L.c,0,0,L.w,L.h,0,0,L.w,L.h);c.r=r}return c};
const putBit=(c,x,y,a,s)=>{g.save();g.translate(x,y);if(a)g.rotate(a);if(s!==undefined)g.scale(s,s);g.drawImage(c,-c.r,-c.r,2*c.r,2*c.r);g.restore()};
