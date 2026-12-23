/* =====================================================================
   THE WORKBENCH: the build screen. The miner stands at his bench in a nook of the mine, by lantern light. Boards of gear hang from an iron rail
   on rollers; what he takes lies on the bench in front of him. Everything is drawn in its own px, q css px each, so on every screen
   planks, irons and gear keep their proportions: a larger screen shows a larger bench, a wider one shows more boards at once.
   Kinds of gear: w weapon, e edge, sk skills, sp spells, pk potions, r relics, vs who you fight.
   ===================================================================== */
const WB={on:0,L:null,S:new Map(),key:'',s:0,to:0,sv:0,drag:null,fly:[],fx:[],sel:null,hov:null,sw:0,swv:0,shake:0,t0:0};
const WBB=[{t:'Weapon',k:'w',e:'e',te:'Edge'},{t:'Skills',k:'sk'},{t:'Spells',k:'sp'},{t:'Potions',k:'pk'},{t:'Relics',k:'r'},{t:'Against',k:'vs'}];
const wbOf=k=>k==='e'?0:WBB.findIndex(b=>b.k===k);
const WBI={w:{all:()=>Object.keys(AW),n:k=>AW[k].n,d:k=>AW[k].d},e:{all:()=>Object.keys(AEDGE),n:k=>AEDGE[k].n,d:k=>AEDGE[k].d},
  sk:{max:2,all:()=>Object.keys(ASK),n:k=>SKILL[k].n,d:k=>ASK[k].d},sp:{max:2,all:()=>Object.keys(ASP),n:k=>SPELL[k].n,d:k=>ASP[k].d},
  pk:{max:3,all:()=>Object.keys(APT),n:k=>POT[k].n,d:k=>APT[k].d},r:{max:5,all:()=>ARK,n:k=>RELIC[k].n},vs:{all:()=>Object.keys(AVS),n:k=>AVS[k].n,d:k=>AVS[k].d}};
// what lies on the bench, place by place
const wbKit=k=>k==='w'||k==='e'||k==='vs'?[LO[k]]:LO[k];
const wbKey=v=>v.replace('!',''),wbCu=v=>v.endsWith('!');

/* ---- where everything is ---- */
function wbLay(){const W0=SW,H0=SH,I=AIN,port=H0>=W0*1.05,low=!port&&H0<540;let q;
  if(port){q=Math.min(W0/390,H0/600);if(W0>=600&&H0/W0<1.5)q=Math.min(q,H0/800)}else q=low?Math.min((W0-I.l-I.r)/776,H0/368):Math.min(W0/1440,H0/790);
  const w=W0/q,h=H0/q,it=I.t/q,ib=I.b/q,il=I.l/q,ir=I.r/q,L={q,w,h,port,low,desk:!port&&!low,it,ib},grid=(n,c,x,y,cw,ch)=>[...Array(n)].map((_,i)=>({x:x+cw*(i%c+.5),y:y+ch*((i/c|0)+.5),w:cw,h:ch}));
  let rail,bt,bh,by,B=[],gap;
  if(port){const f=clamp((h-it-ib-600)/244,0,1),ex=Math.max(0,h-it-ib-844),W=344;gap=9;
    const rw=lerp(76,112,f)+ex*.2,rb=lerp(57,88,f)+ex*.1,rt=lerp(64,82,f)+ex*.05,fr=lerp(68,94,f)+ib,m=lerp(4,10,f);by=h-fr-rt-rb-rw-3*m;
    rail=it+lerp(41,47,f);bt=rail+lerp(12,15,f);bh=by-lerp(9,22,f)-bt;L.nh=lerp(62,80,f);
    WBB.forEach((b,i)=>B.push({x:0,w:W,th:lerp(28,35,f)}));
    const y1=by+m+rw/2,y2=by+2*m+rw+rb/2-lerp(0,9,f),y3=by+3*m+rw+rb+rt/2,x0=w/2-195,ls=lerp(.66,.95,f);L.front=h-fr+lerp(2,4,f);L.cx=w/2;
    L.lan={x:x0+36,y:by+13+104*ls,s:ls};L.wp={x:x0+202,y:y1+2,S:lerp(150,190,f),r:-.1};L.ed={x:x0+346,y:y1+lerp(2,8,f),s:lerp(52,64,f)};
    L.belt={x0:x0+8,x1:x0+382,y:y2,z:lerp(.84,1.06,f)};L.tray=f>.5?{x:w/2,y:y3-lerp(2,4,f),p:lerp(57,66,f),R:lerp(21.5,29,f),lt:21}:{x:w/2+31,y:y3-lerp(2,4,f),p:55,R:lerp(20.5,23,f),ll:62};
    const fy=(L.front+10+h-ib)/2;L.vs={x:x0+70,y:fy,s:lerp(48,62,f)};L.go={x:x0+236,y:fy,w:lerp(178,196,f),h:lerp(44,54,f)}}
  else if(low){const W=Math.min(700,w-il-ir-40),cx=(il+w-ir)/2,x0=cx-361,ex=Math.max(0,h-368);gap=10;rail=it+20+ex*.06;bt=rail+10;bh=145+ex*.4;by=bt+bh+9;L.nw=.36;
    WBB.forEach(()=>B.push({x:0,w:W,th:29}));const y1=by+43+ex*.12,y2=by+120+ex*.34;L.front=h-14;L.cx=cx;
    L.lan={x:x0+1,y:by+100+ex*.2,s:.78};L.wp={x:x0+158,y:y1+2,S:138,r:-.06};L.ed={x:x0+270,y:y1+3,s:52};L.belt={x0:x0+318,x1:x0+734,y:y1,z:.98};
    L.tray={x:x0+253,y:y2,p:60,R:25,ll:57};L.vs={x:x0+468,y:y2-1,s:58};L.go={x:x0+615,y:y2,w:180,h:50}}
  else{const x0=w/2-720,Ws=[246,184,192,206,320,192],tot=Ws.reduce((a,b)=>a+b,0)+5*14;let x=w/2-tot/2;rail=it+64;bt=rail+18;bh=Math.min(290,(h-it)*.37);by=bt+bh+46;gap=14;
    Ws.forEach(W=>{B.push({x:x+W/2,w:W,th:38});x+=W+gap});L.front=h-46;const H=L.front-by;
    L.lan={x:x0+516,y:by+158,s:1.32};L.wp={x:x0+262,y:by+H*.45,S:340,r:-.16};L.ed={x:x0+508,y:by+H*.74,s:92};
    L.belt={x0:x0+624,x1:x0+1086,y:by+H*.27,z:1.32};L.tray={x:x0+855,y:by+H*.72,p:84,R:37,lt:25};
    L.note={x:x0+1262,y:by+H*.29,w:290,h:122};L.vs={x:x0+1160,y:by+H*.76,s:92};L.go={x:x0+1314,y:by+H*.76,w:180,h:62}}
  Object.assign(L,{rail,bt,bh,by,gap,B});
  // the belt's places: two tokens, two spell sheets, three bottles; what room is left goes between them
  {const T=L.belt,z=T.z,W=[44,44,39,39,41,41,41],G=[7,10,8,10,0,0],a=T.x0+41*z,e=T.x1-10*z,k=T.k=Math.min((e-a)/324,z*1.02),u=(e-a-289*k)/35;let x=a;T.p=[];W.forEach((v,i)=>{T.p.push({x:x+v*k/2,w:v*k});x+=v*k+(G[i]||0)*u})}
  L.tall=bh-B[0].th-12-(port?L.nh+12:0)>170;
  // inside a board: the title on its top plank, then the places, then (on a phone) the note. ys: where one plank ends and the next begins, never close to an edge of something else
  B.forEach((b,i)=>{const K0=WBB[i],k=K0.k,P=L.desk?28:30,x=-b.w/2+P,bw=b.w-2*P,y=b.th+4,n=WBI[k].all().length,lab=wbLab(L,k);let aw=bw,ah=bh-b.th-12;
    if(L.port){ah-=L.nh+12;b.note={x:0,y:bh-L.nh/2-9,w:bw,h:L.nh}}
    else if(low){aw=bw*(1-L.nw)-10;b.note={x:b.w/2-P-bw*L.nw/2,y:b.th+(bh-b.th)/2-1,w:bw*L.nw,h:bh-b.th-16}}
    const tall=ah>170,ys=[b.th],rows=(c,ch,...at)=>{for(let r=0;r<Math.ceil(n/c);r++)at.forEach(v=>ys.push(y+r*ch+(v<0?ch+v:v<=1?ch*v:v)))};b.tall=tall;b.c={};
    if(k==='w'){if(tall){const e=L.desk?96:Math.min(82,ah*.36),m=Math.round((y+ah-e-b.th)/48);b.c.w=grid(3,3,x,y,aw/3,ah-e);b.c.e=grid(2,2,x,y+ah-e,aw/2,e);b.led={x0:x,x1:x+aw};for(let j=1;j<=m;j++)ys.push(lerp(b.th,y+ah-e,j/m));ys.push(y+ah-lab+10)}
      else{const e=aw*.36;b.c.w=grid(3,3,x,y,(aw-e)/3,ah);b.c.e=grid(2,2,x+aw-e+10,y,(e-10)/2,ah);b.led={x0:x+aw-e+10,x1:x+aw};const m=Math.max(2,Math.round(ah/48));for(let j=1;j<=m;j++)ys.push(lerp(b.th,y+ah+5,j/m))}}
    else if(k==='r'){const c=wbRc(L),ch=ah/Math.ceil(n/c);b.c.r=grid(n,c,x,y,aw/c,ch);rows(c,ch,(ch-wbRl(L,b)[1])/2+8,low?.6:wbRl(L,b)[2]?.55:.76)}
    else{const c=tall?2:4,ch=ah/Math.ceil(n/c);b.c[k]=grid(n,c,x,y,aw/c,ch);if(k==='pk')rows(c,ch,.48,-lab+10);else{rows(c,ch,.5);if(tall)ys.push(y+ch);ys.push(y+ah+4)}}
    if(L.port)ys.push(b.note.y);b.ys=[0];ys.sort((a,b)=>a-b).forEach(v=>{if(v-b.ys[b.ys.length-1]>=26&&bh-v>=26)b.ys.push(v)});b.ys.push(bh)});
  return L}
// a relic's size on its board, the height it takes with its hook (and its name, where there is room for one), and the name's own height
const wbRc=L=>L.low?10:5;
const wbRl=(L,b)=>{const c=wbRc(L),P=L.desk?28:30,aw=(b.w-2*P)*(L.low?1-L.nw:1)-(L.low?10:0),ch=(L.bh-b.th-12-(L.port?L.nh+12:0))/Math.ceil(WBI.r.all().length/c),s=Math.min(aw/c*.43,L.low?30:36,(ch-28)/2.1),n=!L.low&&ch-25-2.1*Math.min(s,22)>=30?30:0,z=n?Math.min(s,(ch-29-n)/2.1):s;return [z,21+2.1*z+n,n]};

/* ---- materials ---- */
const WBC={iron:'#5b6064',steel:'#8b9296',brass:'#c9a24a',leather:'#7a4e30',paper:'#ead9b2',ink:'#33231a'};
const wbR=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);p._bb=[x,y,x+w,y+h];return p};
// one picture in design px, painted once: bb is its box round its own middle
function wbS(id,bb,fn){let s=WB.S.get(id);if(!s){s=mkSprite(bb,fn,WB.L.q/U);WB.S.set(id,s)}return s}
// the soft shadow of a picture, on its own, so that it can fall further away when the thing is lifted
function wbShd(id,s){const k=id+'|sh';let c=WB.S.get(k);if(!c){const pd=Math.ceil(9*dpr),o=s.c,W=o.width+2*pd,H=o.height+2*pd,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.shadowColor='rgba(26,12,6,1)';x.shadowBlur=6*dpr;x.shadowOffsetX=W+20;x.drawImage(o,pd-W-20,pd);c={c:cv,ox:s.ox+pd,oy:s.oy+pd};WB.S.set(k,c)}return c}
// put a picture down at (x,y): z how high it is held above the wood (0 lies, 1 in the hand), k its size, r its turn
function wbPut(id,s,x,y,o){o=o||{};const q=WB.L.q,z=o.z||0,k=(o.k||1)*(1+z*.07),r=o.r||0,kx=k*(o.kx||1),ky=k*(o.ky||1),a=o.a===undefined?1:o.a,dr=(S,dx,dy,al)=>{g.save();g.globalAlpha*=al;g.translate(dx,dy);if(r)g.rotate(r);g.scale(kx/(q*dpr),ky/(q*dpr));g.drawImage(S.c,-S.ox,-S.oy);g.restore()};
  if(o.sh!==0)dr(wbShd(id,s),x+1.6+z*7,y+2.6+z*13,(.5-z*.16)*a*(o.sh||1));dr(s,x,y-z*5,a)}
const wbTxt=(s,x,y,px,c,al)=>{g.font=`700 ${px}px ${FONT}`;g.textAlign=al||'center';g.textBaseline='alphabetic';g.fillStyle=c||WBC.ink;g.fillText(s,x,y+px*capR())};
const wbTw=(s,px)=>{g.font=`700 ${px}px ${FONT}`;return g.measureText(s).width};
// a sawn plank from its own tree: its long edges wander a little, its grain runs the whole way, parts round a knot and stays clear of lettering (keep: boxes)
function wbPlank(x0,y0,x1,y1,c,sd,o){o=o||{};const R=mulb(sd*131+7),w=x1-x0,h=y1-y0,am=Math.min(1.1,h*.022),keep=o.keep||[],rr=Math.min(2.6,h*.1),p=new Path2D(),n=Math.max(4,Math.round(w/26)),fa=R()*6,fb=R()*6,ed=(x,f)=>am*(Math.sin(x*.019+f)*.7+Math.sin(x*.047+f*2.3)*.4),tl=(R()-.5)*1.6,bl=(R()-.5)*1.6;
  p.moveTo(x0+rr+tl,y0+ed(x0,fa));for(let i=1;i<n;i++){const x=x0+w*i/n;p.lineTo(x,y0+ed(x,fa))}p.lineTo(x1-rr+bl,y0+ed(x1,fa));p.quadraticCurveTo(x1+bl,y0,x1+bl,y0+rr);p.lineTo(x1+tl,y1-rr);p.quadraticCurveTo(x1+tl,y1,x1-rr+tl,y1+ed(x1,fb));for(let i=n-1;i>0;i--){const x=x0+w*i/n;p.lineTo(x,y1+ed(x,fb))}p.lineTo(x0+rr+bl,y1+ed(x0,fb));p.quadraticCurveTo(x0+bl,y1,x0+bl,y1-rr);p.lineTo(x0+tl,y0+rr);p.quadraticCurveTo(x0+tl,y0,x0+rr+tl,y0+ed(x0,fa));p.closePath();p._bb=[x0,y0,x1,y1];
  cel(p,c,{sd:Math.min(6,h*.12),dx:-.1,dy:1,lw:1});
  g.save();g.clip(p);const lt=g.createLinearGradient(0,y0,0,y1);lt.addColorStop(0,'rgba(255,226,178,.26)');lt.addColorStop(Math.min(.5,5/h),'rgba(255,226,178,.05)');lt.addColorStop(.62,'rgba(60,30,12,0)');lt.addColorStop(1,'rgba(60,30,12,.24)');g.fillStyle=lt;g.fillRect(x0-4,y0-4,w+8,h+8);
  const kn=o.kn===0?null:(o.kn||R()<.55)?[x0+w*(o.kx||(.15+R()*.7)),y0+h*(.34+R()*.32),9+R()*7,3.2+R()*2.4]:null,dk=sh(c,.22),bad=(a,b,yy)=>keep.some(k=>b>k[0]-3&&a<k[2]+3&&yy>k[1]-2&&yy<k[3]+2),stop=(a,b,yy)=>keep.filter(k=>b>k[0]-6&&a<k[2]+6&&yy>k[1]-3&&yy<k[3]+3).sort((u,v)=>u[0]-v[0])[0],wv=(x,yy)=>{let d=Math.sin(x*.017+sd*2.1)*1.6+Math.sin(x*.043+sd+yy*.05)*.7;if(kn){const e=(x-kn[0])/(kn[2]*1.9),f=(yy-kn[1])/11;d+=(yy<kn[1]?-1:1)*kn[3]*1.9*Math.exp(-e*e)*Math.exp(-Math.abs(f))}return yy+d};
  const L=Math.max(2,Math.round(h/10));for(let i=0;i<L;i++){const yy=y0+4+(h-8)*(i+.5+(R()-.5)*.6)/L;let x=x0+3+R()*50;while(x<x1-26){let e=Math.min(x1-4,x+50+R()*190);const a=[],q=stop(x,e,yy);if(q){if(q[0]-7-x<24){x=Math.max(x,q[2])+7;continue}e=q[0]-7}for(let u=0;u<=7;u++){const xx=lerp(x,e,u/7);a.push(xx,wv(xx,yy))}if(!(kn&&Math.abs(yy-kn[1])<3&&x<kn[0]+kn[2]&&e>kn[0]-kn[2]))stk(SO(a),.38+R()*.14,rgba(dk,(.26+R()*.26)*(o.gr||1)));x=e+26+R()*90}}
  if(kn&&!bad(kn[0]-kn[2],kn[0]+kn[2],kn[1])){fl(ELL(kn[0],kn[1],kn[2]*.72,kn[3]*1.02,.05),rgba(dk,.5));stk(ELL(kn[0],kn[1],kn[2]*.98,kn[3]*1.36,.05),.4,rgba(dk,.7));fl(ELL(kn[0]-.6,kn[1]-.2,kn[2]*.34,kn[3]*.5,.05),sh(c,.2))}
  // the sawn ends, a shade darker, with a check or two
  [[x0,1],[x1,-1]].forEach(([x,d])=>{const e=g.createLinearGradient(x,0,x+d*9,0);e.addColorStop(0,'rgba(54,28,12,.34)');e.addColorStop(1,'rgba(54,28,12,0)');g.fillStyle=e;g.fillRect(Math.min(x,x+d*9),y0-3,9,h+6);for(let i=0;i<2;i++){const yy=y0+h*(.2+R()*.6);stk(SO([x,yy,x+d*(5+R()*9),yy+(R()-.5)*2]),.5,rgba(dk,.8))}});
  g.restore();return p}
// a forged rivet or nail head, seen from the front
const wbNail=(x,y,r,c)=>{cel(CIR(x,y,r),c||WBC.steel,{sd:r*.5,dx:.6,lw:.9});fl(CIR(x-r*.3,y-r*.34,r*.3),'rgba(255,250,236,.7)')};
// flat forged iron: an eye of radius r at y0 takes the roller's bolt, the lower end at y1 is drawn out to a rounded leaf, riveted at every y in rv
function wbStrap(x,y0,y1,rv,r){const w=5.2,p=new Path2D(),n=Math.sqrt(r*r-w*w)+2;p.moveTo(x-w,y0+n);p.arc(x,y0,r,Math.PI-Math.acos(w/r),Math.acos(w/r)+TAU);p.lineTo(x+w,y0+n);p.lineTo(x+w-.5,y1-15);p.bezierCurveTo(x+w+3.6,y1-10,x+3.4,y1-3,x,y1);p.bezierCurveTo(x-3.4,y1-3,x-w-3.6,y1-10,x-w+.5,y1-15);p.closePath();p._bb=[x-r,y0-r,x+r,y1];
  g.save();g.translate(1.6,2.4);fl(p,'rgba(34,16,8,.3)');g.restore();cel(p,WBC.iron,{sd:2.4,dx:.8,dy:.2,lw:1});g.save();g.clip(p);stk(SO([x-w+2.3,y0+n+2,x-w+2.6,(y0+y1)/2,x-w+2.3,y1-12]),.7,'rgba(214,222,224,.42)');for(let i=0,R=mulb(x*3+9);i<(y1-y0)/26;i++){const yy=y0+14+R()*(y1-y0-28),xx=x-2+R()*5;fl(EL(xx,yy,1.7,1.1,R()*3),'rgba(28,30,32,.26)')}g.restore();
  wbNail(x,y0,r*.42,'#a9b1b5');rv.forEach(y=>wbNail(x,y,2.5,'#7f868a'))}
// parchment: hand-cut, its edges worn and a little darker, one corner lifting
function wbPaper(x0,y0,x1,y1,sd,o){o=o||{};const R=mulb(sd*57+3),w=x1-x0,h=y1-y0,a=[],e=(ax,ay,bx,by)=>{const L=Math.hypot(bx-ax,by-ay),n=Math.max(2,Math.round(L/15)),nx=-(by-ay)/L,ny=(bx-ax)/L;for(let i=0;i<n;i++){const t=i/n,k=i?(R()-.5)*(o.rag||2):(R()-.5)*.8;a.push(ax+(bx-ax)*t+nx*k,ay+(by-ay)*t+ny*k)}};
  e(x0,y0,x1,y0);e(x1,y0,x1,y1);e(x1,y1,x0,y1);e(x0,y1,x0,y0);const p=RPB(a,1.1,.12,sd);cel(p,o.c||WBC.paper,{sd:4,dx:.6,lw:1});
  g.save();g.clip(p);g.lineJoin='round';g.strokeStyle='rgba(150,104,52,.16)';[9,5].forEach(v=>{g.lineWidth=v;g.stroke(p)});for(let i=0,n=Math.round(w*h/900);i<n;i++)fl(EL(x0+R()*w,y0+R()*h,.8+R()*1.3,.6+R()*.8,R()*3),`rgba(140,98,54,${(.1+R()*.14).toFixed(2)})`);g.restore();return p}

/* ---- the gear, each thing drawn round its own middle ---- */
const WBH={pick:{e:52,x:-28},hammer:{e:50,x:-30},dagger:{e:0,x:0}};
// S px to the length of a hundred
function wbTool(k,S,a){if(k==='dagger'){[[-.235,-.1],[.235,.1]].forEach(([y,t])=>tf(0,y*S,S*1.1,()=>ICO.tool('dag',a+t),t));return}const H=WBH[k];tf(-(H.x)*S/100,0,S,()=>ICO.tool(k,a,H.e))}
const {V:WV,IN:WIN,BL:WBL,bev:WBEV,wire:WWIRE,cut:WCUT}=ICO.kit;
// a small grindstone in its trestle, with a crank to turn it, seen a little from above like everything that stands on the bench. s: its width
function wbStone(s){tf(0,0,s/100,()=>{
  // the sled it stands on: its top lies open to the eye, its front edge below
  const tp=WV('M-37 24L37 24L47 37.5L-47 37.5Z',-47,24,47,37.5);WBL(tp,'#a5714a',2,2,.1,.1);
  // the far leg pair, then the stone, its rim seen from above
  [[-1,'#7d5032'],[1,'#7d5032']].forEach(([d,c])=>{const p=WV(`M${d*3-4.5} -14L${d*3+4.5} -14L${d*24+5} 29L${d*24-5} 29Z`,Math.min(d*3-4.5,d*24-5),-14,Math.max(d*3+4.5,d*24+5),29);WBL(p,c,3,2,.1,.12)});
  WBL(CIR(-1,-19,31.5),'#857a6b',6,3,.1,.13);const f=CIR(1,-11,31.5);WBL(f,'#b0a492',8,3.6,.13,.14);
  WIN(f,()=>{stk(CIR(1,-11,22.5),.55,'#8b8070');[[.2,27],[2.7,27.5],[4.2,27],[5.6,27.5],[3.4,19]].forEach(([a,r])=>fl(EL(1+Math.cos(a)*r,-11+Math.sin(a)*r,2.6,1.5,a),'#8b8070'))});ink(f,1);
  // the near pair takes the axle
  const lg=WV('M-5.5 -12C-5.5 -17 7.5 -17 7.5 -12L30 33.5L19.5 33.5L1 -2L-17.5 33.5L-28 33.5Z',-28,-20,30,34);WBL(lg,'#96623a',3,2.4,.12,.13);
  const fr=WV('M-47 37.5L47 37.5L47 47C47 48.500 46 49.500 44.500 49.500L-44.500 49.500C-46 49.500-47 48.500-47 47Z',-47,37.5,47,49.5);WBL(fr,'#8a5a34',2.4,2,.1,.13);
  // the crank
  WWIRE(new Path2D('M1-12L23-33'),5.4,'#78828c','#aab3ba');WWIRE(new Path2D('M23-33L38-37'),7,'#9c633a','#c08a58');WBL(CIR(1,-12,6.5),'#78828c',2.4,2,.16,.13);fl(CIR(1,-12,2.2),OUT)})}
// a squat crock of venom: it wells over the rim, and the brush stands in it
function wbCrock(s){tf(0,0,s/100,()=>{const c='#8bb44c',d='#5f8936',l='#c3de86';
  WWIRE(new Path2D('M9-20L33-50'),7,'#b0743f','#d6a06a');
  const b=WV('M-32-17C-46-4-44 27-28 43C-14 48 14 48 28 43C44 27 46-4 32-17Z',-46,-17,46,48);WBL(b,'#a9714c',11,4,.12,.14);WIN(b,()=>{stk(SO([-43,12,0,18,43,12]),.8,'#7c4c30');stk(SO([-42,19,0,25,42,19]),.8,'#7c4c30');fl(EL(-25,3,5,12,.2),'rgba(255,226,190,.3)')});
  WBL(WV('M-37-20C-20-29 20-29 37-20C40-15 38-10 34-8C16-2-16-2-34-8C-38-10-40-15-37-20Z',-40,-29,40,-2),'#b98058',4,2.6,.12,.12);
  const g1=WV('M-28-18C-14-24 14-24 28-18C31-15 29-12 27-11C25-9 24-6 24 3C24 10 14 10 14 3C14-2 13-5 10-6L-6-6C-9-5-9-1-9 5L-9 19C-9 27-21 27-21 19L-21 0C-21-6-24-9-27-11C-30-13-31-15-28-18Z',-31,-24,31,27);cel(g1,c,{sd:4,dx:.7,sc:d,lw:1});fl(EL(-7,-16,12,2.4,-.04),l);fl(ELL(-17,12,1.7,6,0),l);fl(CIR(11,-13,2.6),l);ink(g1,1)})}
// a skill: the round, stitched token you know from the fight. D: its width
function wbToken(k,D,lp){const r=D/2,p=CIR(0,0,r-.6);if(lp){const q=wbR(-5.6,-r-11,11.2,16,5);cel(q,WBC.leather,{sd:2,dx:.5,lw:1});fl(CIR(0,-r-6,3),'#33200f')}cel(p,'#c39c56',{sd:0,lw:1});const G=g.createRadialGradient(-r*.24,-r*.42,r*.06,0,0,r*1.1);G.addColorStop(0,'#e2c380');G.addColorStop(.6,'#c39c58');G.addColorStop(1,'#a07a3c');fl(p,G);
  g.save();g.clip(p);g.lineWidth=5;const E=g.createLinearGradient(0,-r,0,r);E.addColorStop(0,'rgba(255,246,222,.62)');E.addColorStop(.5,'rgba(255,246,222,.16)');E.addColorStop(.62,'rgba(43,29,22,.05)');E.addColorStop(1,'rgba(43,29,22,.34)');g.strokeStyle=E;g.stroke(p);g.restore();
  const q=r-(D<72?5.4:7),n=Math.round(TAU*q/8.4),l=TAU*q/n;g.save();g.setLineDash([l*.56,l*.44]);g.lineCap='butt';g.lineWidth=1.4;g.strokeStyle='rgba(70,48,26,.55)';g.stroke(CIR(0,0,q));g.restore();ink(p,1);tf(0,0,D*.8,()=>ICO(k))}
// a spell: its picture inked on parchment. w x h, n: its name below the picture
function wbSheet(k,w,h,z,sd){wbPaper(-w/2,-h/2,w/2,h/2,sd,{rag:2.4});const ph=z?z.hg:h*.3,t=z?13:2.5,s=Math.min(w-(z?12:5),h-t-ph-(z?1:2.5));tf(0,-h/2+t+(h-t-ph)/2,s,()=>ICO(k));if(z)wbNmPut(z.N,k,0,h/2-ph/2-1.5)}
const wbFs=(n,w,f)=>{const t=wbTw(n,f);return t>w?f*w/t:f};
// who you fight: a wanted poster
function wbPoster(k,w,h,z,sd,nl){wbPaper(-w/2,-h/2,w/2,h/2,sd+4,{rag:3.4,c:'#dcc596'});const ph=z?z.hg:0,tp=z||nl?13.5:7.5,bh=h-tp-(z?4:7.5)-ph,bw=w-15,s=Math.min(bw,bh*1.16),y=-h/2+tp+bh/2,q=wbR(-bw/2,y-bh/2,bw,bh,2);
  g.save();g.clip(q);const G=g.createLinearGradient(0,y-bh/2,0,y+bh/2);G.addColorStop(0,'#a88a62');G.addColorStop(1,'#7c6044');g.fillStyle=G;g.fillRect(-w/2,y-bh/2,w,bh);tf(0,y,1,()=>icoV(k,bw,bh));g.restore();ink(q,1);if(z)wbNmPut(z.N,k,0,h/2-ph/2-1.5);if(nl)wbNail(0,-h/2+5.4,2.7,'#7f868a')}

// a roller's radius
const wbWr=L=>L.desk?12:L.low?8:10.5;

/* ---- the place ---- */
// the nook: dark hewn rock, a log across the top with the rail bolted under it, and the bench. Painted once, for the whole screen
function wbBack(L){const {w,h,rail,by}=L,R=mulb(17);
  g.fillStyle='#473a33';g.fillRect(0,0,w,h);const lay=['#4b3e37','#43372f','#4f423a','#463931'];for(let i=0,y=rail-10;y<by+10;i++){const hh=54+R()*46,a=[-20,by+60,-20,y];for(let x=-20,n=0;x<=w+40;x+=64,n++)a.push(x+20,y+Math.sin(n*1.3+i*2.1)*6+(R()-.5)*7);a.push(w+60,by+60);const p=PL(a,true);p.closePath();fl(p,lay[i%4]);y+=hh}
  blotches(R,12,-40,-40,w+80,by+80,60,170,['rgba(20,10,6,','rgba(150,112,84,']);
  // the shadow the log throws, the log, and the iron that carries the rail
  const lr=L.desk?25:L.low?12:17,ly=rail-(L.desk?47:L.low?26:35);{const s=g.createLinearGradient(0,ly,0,ly+lr*4.4);s.addColorStop(0,'rgba(20,10,5,.75)');s.addColorStop(1,'rgba(20,10,5,0)');g.fillStyle=s;g.fillRect(0,ly,w,lr*4.4);g.fillStyle='#2e1f17';g.fillRect(0,-4,w,Math.max(0,ly+4))}
  tf(0,0,100,()=>logBar(-.6,w/100+.6,ly/100,lr/100,11,1));
  const at=[];if(L.desk)L.B.forEach(b=>at.push(b.x));else{const W=L.B[0].w+L.gap,d=L.low?236:115;for(let m=-3;m<=3;m++)[-d,0,d].forEach(o=>at.push(L.cx+m*W+o))}
  at.filter(x=>x>-20&&x<w+20).forEach(x=>{cel(wbR(x-6.5,ly-lr-6,13,rail-ly+lr+6+4,2.4),WBC.iron,{sd:3,dx:.8,lw:1});stk(SO([x-3.4,ly-lr,x-3.4,rail-6]),.6,'rgba(214,222,224,.4)');wbNail(x,ly-lr*.2,2.7,'#7f868a');wbNail(x,ly+lr*.66,2.7,'#7f868a')});
  {const y=rail,p=wbR(-8,y-4,w+16,8.4,1.5);fl(wbR(-8,y+1,w+16,8,1),'rgba(20,10,5,.4)');cel(p,'#6a7074',{sd:0,lw:1});fl(rectP(-8,y-3.4,w+8,y-1),'rgba(222,230,232,.5)');fl(rectP(-8,y+2,w+8,y+4),'rgba(24,20,18,.3)');at.forEach(x=>wbNail(x,y+.4,2.5,'#8d9498'))}
  wbTop(L)}
// the bench: thick old boards seen from above and a little from the front, the front edge and the apron under it. The boards grow wider toward the
// viewer, and no joint runs along an edge of what always lies on them, along a tool's handle, or out of the belt's tip
function wbJoints(L){const {by,front,belt:B,tray:T}=L,H=front-by,n=Math.max(2,Math.round(H/84)),lt=T.lt||0,t0=T.y-T.R-10-lt,N=L.note,far=(y,w,r)=>[y,w,r||14],e=[far(B.y-12.5*B.z,3),far(B.y,3),far(B.y+12.5*B.z,3),far(B.y-29*B.k,1),far(B.y+25*B.k,1),far(t0,3),far(t0+T.R*2+20+lt,3),far(L.wp.y,3,27),far(L.lan.y+7*L.lan.s,1),far(L.ed.y+L.ed.s*.5,1)],o=[by];
  if(N)e.push(far(N.y-N.h/2,2),far(N.y+N.h/2,2));if(L.go.y<front)e.push(far(L.go.y-L.go.h/2,2),far(L.go.y+L.go.h/2,2),far(L.vs.y-L.vs.s*.51,1),far(L.vs.y+L.vs.s*.51,1));
  let sum=0,at=0;for(let i=0;i<n;i++)sum+=1+.34*i;for(let i=0;i<n-1;i++){at+=1+.34*i;const y0=by+H*at/sum;let b=[9e9,y0];for(let d=-22;d<=22;d++){const y=y0+d,c=e.reduce((s,[v,w,r])=>s+w*Math.max(0,1-Math.abs(y-v)/r)**2,.6*(d/20)**2);if(c<b[0])b=[c,y]}o.push(b[1])}
  o.push(front);return o}
function wbTop(L){const {w,h,by,front}=L,H=front-by,ys=wbJoints(L),n=ys.length-1;
  {const s=g.createLinearGradient(0,by-26,0,by);s.addColorStop(0,'rgba(18,9,5,0)');s.addColorStop(1,'rgba(18,9,5,.62)');g.fillStyle=s;g.fillRect(0,by-26,w,26)}
  // one long plank after another; a knot only where nothing will lie on it
  const kn=L.desk?{1:.165,3:.05}:{};const cs=['#7d5840','#76523b','#815c44','#78543d'];
  for(let i=0;i<n;i++)wbPlank(-14,ys[i],w+14,ys[i+1],cs[i%4],i*7+3,{kn:kn[i]?undefined:0,kx:kn[i]});
  // the back edge, in the wall's shadow; the front edge catches the light
  {const s=g.createLinearGradient(0,by,0,by+22);s.addColorStop(0,'rgba(24,12,6,.42)');s.addColorStop(1,'rgba(24,12,6,0)');g.fillStyle=s;g.fillRect(0,by,w,22)}
  const e=L.low?6:9;g.fillStyle='#4b3021';g.fillRect(0,front,w,h-front+6);if(h-front>30){const m=L.desk?1:Math.max(1,Math.round((h-front-e)/62));let yy=front+e;for(let i=0;i<m;i++){const y1=lerp(front+e,h+8,(i+1)/m);wbPlank(-14,yy,w+14,y1,i%2?'#603f2a':'#66442d',61+i,{kn:0});yy=y1}}
  {const s=g.createLinearGradient(0,front+e,0,front+e+24);s.addColorStop(0,'rgba(16,8,4,.62)');s.addColorStop(1,'rgba(16,8,4,0)');g.fillStyle=s;g.fillRect(0,front+e,w,24)}
  const ed=wbR(-10,front-1,w+20,e+1.6,1.6);cel(ed,'#a5714a',{sd:0,lw:1});fl(rectP(-10,front,w+10,front+2.2),'rgba(255,222,172,.42)');fl(rectP(-10,front+e-2.2,w+10,front+e),'rgba(48,24,10,.3)')}
// the carved tray: five round hollows in a block of walnut, and a small brass plate that says what they are for (on its top rim, or left of them)
function wbTray(L){const T=L.tray,n=5,lt=T.lt||0,ll=T.ll||0,W=T.p*n+18+ll,H=T.R*2+20+lt,x0=T.x-(T.p*n+18)/2-ll,y0=T.y-T.R-10-lt,p=wbR(x0,y0,W,H,Math.min(30,H*.36));g.save();g.translate(2.4,4.4);fl(p,'rgba(26,12,6,.42)');g.restore();cel(p,'#6b4630',{sd:5,dx:.4,lw:1});
  g.save();g.clip(p);const R=mulb(9);for(let i=0;i<11;i++){const y=y0+5+(H-10)*(i+.5)/11,a=[];for(let u=0;u<=6;u++)a.push(x0+W*u/6,y+Math.sin(u*1.2+i*.8)*1.5+(R()-.5));stk(SO(a),.4,'rgba(48,26,14,.5)')}g.lineWidth=3.4;g.strokeStyle='rgba(255,216,164,.26)';g.translate(.8,1.6);g.stroke(p);g.restore();ink(p,1);
  for(let i=0;i<n;i++){const x=T.x+(i-2)*T.p,c=CIR(x,T.y,T.R);cel(c,'#3f281a',{sd:0,lw:1});g.save();g.clip(c);const G=g.createRadialGradient(x+T.R*.34,T.y+T.R*.5,T.R*.1,x,T.y,T.R*1.06);G.addColorStop(0,'#6a4630');G.addColorStop(.62,'#4a2f1f');G.addColorStop(1,'#26160d');g.fillStyle=G;g.fillRect(x-T.R,T.y-T.R,T.R*2,T.R*2);
    g.lineWidth=2.6;g.strokeStyle='rgba(255,214,160,.2)';g.beginPath();g.arc(x,T.y,T.R-1.5,.15*Math.PI,.85*Math.PI);g.stroke();for(let k=0;k<3;k++){g.lineWidth=.8;g.strokeStyle='rgba(20,10,5,.34)';g.beginPath();g.arc(x+1,T.y+2,T.R*(.42+k*.2),Math.PI*1.05,Math.PI*1.8);g.stroke()}g.restore();ink(c,1)}
  const f=L.desk?16:14,pw=wbTw('Relics',f)+(ll?20:30),pl=f+5,x=ll?x0+ll/2+7:T.x,y=ll?T.y:y0+(lt+10)/2+.5,q=wbR(x-pw/2,y-pl/2,pw,pl,3.4);g.save();g.translate(.8,1.4);fl(q,'rgba(26,12,6,.42)');g.restore();
  cel(q,'#c29a48',{sd:0,lw:1});g.save();g.clip(q);const G=g.createLinearGradient(x-pw/2,y-pl/2,x+pw/2,y+pl/2);G.addColorStop(0,'#e0c077');G.addColorStop(.5,'#c9a24f');G.addColorStop(1,'#a37c34');g.fillStyle=G;g.fillRect(x-pw/2,y-pl/2,pw,pl);g.restore();ink(q,1);
  wbTxt('Relics',x,y,f,WBC.ink);if(!ll)[-1,1].forEach(d=>wbNail(x+d*(pw/2-6),y,1.7,'#a9b1b5'))}
const OPx=a=>ICO.kit.OP(a),WBST='rgba(240,214,170,.6)';
// a row of stitches with a whole number of them
const wbStitch=(p,len,s,w,c)=>{const n=Math.max(2,Math.round(len/s)),l=len/n;g.save();g.setLineDash([l*.56,l*.44]);g.lineCap='butt';g.lineWidth=w;g.strokeStyle=c||WBST;g.stroke(p);g.restore()};
// the belt, laid out flat: a broad strap with a brass buckle, two seats for tokens, two sleeves for spell sheets, a row of loops for bottles
function wbBelt(L){const B=L.belt,z=B.z,k=B.k,y=B.y,x0=B.x0+14*z,x1=B.x1,hh=12.5*z;
  const p=new Path2D();p.moveTo(x0,y-hh);p.lineTo(x1-15*z,y-hh);p.quadraticCurveTo(x1-3*z,y-hh*.9,x1,y);p.quadraticCurveTo(x1-3*z,y+hh*.9,x1-15*z,y+hh);p.lineTo(x0,y+hh);p.closePath();p._bb=[x0,y-hh,x1,y+hh];
  g.save();g.translate(2,3.6);fl(p,'rgba(26,12,6,.42)');g.restore();cel(p,WBC.leather,{sd:3.5,dx:.1,lw:1});g.save();g.clip(p);fl(rectP(x0,y-hh,x1,y-hh+2.6),'rgba(255,214,160,.26)');fl(rectP(x0,y+hh-3,x1,y+hh),'rgba(40,18,8,.3)');g.restore();ink(p,1);
  [-hh+4*z,hh-4*z].forEach(d=>{const q=new Path2D();q.moveTo(x0+16*z,y+d);q.lineTo(x1-14*z,y+d);wbStitch(q,x1-x0-30*z,8*z,1.3*z,'rgba(240,214,170,.5)')});
  // the buckle: a square of brass, its tongue across it
  {const bk=wbR(B.x0+2*z,y-16.5*z,25*z,33*z,5*z);g.save();g.translate(1.8,3);g.lineWidth=5.4*z;g.strokeStyle='rgba(26,12,6,.4)';g.stroke(bk);g.restore();WWIRE(bk,5*z,'#c9a24a','#f0d48c');WWIRE(OPx([B.x0+4*z,y+.4*z,B.x0+17*z,y-.6*z,B.x0+31*z,y+.4*z]),4*z,'#b98f3c','#ecd08a')}
  B.p.forEach((c,i)=>{const x=c.x;if(i<2){const r=c.w/2-.6,q=CIR(x,y,r);g.save();g.translate(1.6,3);fl(q,'rgba(26,12,6,.36)');g.restore();cel(q,'#5f3b25',{sd:2.5,lw:1});wbStitch(CIR(x,y,r-4.6*k),TAU*(r-4.6*k),8*k,1.3*k,'rgba(240,214,170,.42)');fl(CIR(x,y,2.2*k),'#33200f')}
    else if(i<4){const w=c.w-3*k,q=wbR(x-w/2,y-17*k,w,40*k,5*k);g.save();g.translate(1.6,3);fl(q,'rgba(26,12,6,.36)');g.restore();cel(q,'#4d2f1d',{sd:2.5,lw:1})}})}
// in front of what sits on the belt: the sleeves' stitched pockets, and one narrow band over the bottles, held by a stud between every two
function wbBeltFront(L){const B=L.belt,k=B.k,y=B.y;for(let i=2;i<4;i++){const {x,w}=B.p[i],q=new Path2D(),t=y+6*k,b=y+25*k,a=x-w/2,e=x+w/2;
    q.moveTo(a,t);q.quadraticCurveTo(x,t+4.4*k,e,t);q.lineTo(e-1*k,b-5*k);q.quadraticCurveTo(e-1*k,b,e-6*k,b);q.lineTo(a+6*k,b);q.quadraticCurveTo(a+1*k,b,a+1*k,b-5*k);q.closePath();q._bb=[a,t,e,b];cel(q,'#8a5a38',{sd:3,dx:.5,lw:1});
    g.save();g.clip(q);const s=new Path2D();s.moveTo(a+4.6*k,t+3.4*k);s.lineTo(a+5*k,b-7*k);s.quadraticCurveTo(a+5.2*k,b-4.4*k,a+8.4*k,b-4.4*k);s.lineTo(e-8.4*k,b-4.4*k);s.quadraticCurveTo(e-5.2*k,b-4.4*k,e-5*k,b-7*k);s.lineTo(e-4.6*k,t+3.4*k);wbStitch(s,(b-t-7*k)*2+w-12*k,7*k,1.3*k);g.restore()}
  const P=B.p,a=P[4].x-P[4].w/2+1.4*k,e=P[6].x+P[6].w/2-1.4*k,t=y+4.4*k,b=y+15.4*k,q=wbR(a,t,e-a,b-t,3.4*k);g.save();g.translate(1.2,2.6);fl(q,'rgba(26,12,6,.36)');g.restore();cel(q,'#8a5a38',{sd:2.2,dx:.3,lw:1});
  g.save();g.clip(q);for(let i=4;i<7;i++){const {x,w}=P[i],G=g.createLinearGradient(x-w/2,0,x+w/2,0);G.addColorStop(0,'rgba(40,18,8,.42)');G.addColorStop(.3,'rgba(255,214,160,.3)');G.addColorStop(.62,'rgba(255,214,160,.06)');G.addColorStop(1,'rgba(40,18,8,.42)');g.fillStyle=G;g.fillRect(x-w/2,t,w,b-t)}g.restore();ink(q,1);
  [P[4].x-P[4].w/2+4.6*k,(P[4].x+P[5].x)/2,(P[5].x+P[6].x)/2,P[6].x+P[6].w/2-4.6*k].forEach(x=>wbNail(x,(t+b)/2,2.5*k,'#c9a24a'))}
// the miner's lantern: a brass-bound tank, a glass in its wire guard, a vented cap and a bail to carry it. Seen a little from above; stands on (0,0)
function wbLantern(t,fl_){const f=fl_||1;
  shadowE(2,2,36,11,.62,'#1a0c05');
  // the bail stands up behind the cap; it turns on two bolts in the cap's rim
  WWIRE(new Path2D('M-20.500-71.500C-27.500-90-18-110 0-110C18-110 27.500-90 20.500-71.500'),2.7,'#5b6064','#9aa2a6');
  // the tank: a low round box, seen a little from above, with a brass band
  const tk=WV('M-24-17C-25.500-11-25.500-5-24-.5C-16 8 16 8 24-.5C25.500-5 25.500-11 24-17Z',-25.5,-17,25.5,6);WBL(tk,'#6b5a4a',6,3,.12,.14);
  const bd=WV('M-25-11.500C-16-3 16-3 25-11.500L25-6C16 2.500-16 2.500-25-6Z',-25,-12,25,1);WBL(bd,'#c29a48',2.4,1.8,.16,.12);
  const ld=ELL(0,-17,24,6.6);WBL(ld,'#7d6a58',2,1.8,.12,.1);
  // the guard's ring runs right round the glass: its far half first
  const gr=(a,b)=>{const p=new Path2D();p.ellipse(0,-44,21.8,5.6,0,a,b);WWIRE(p,1.7,'#5b6064')};gr(Math.PI,TAU);
  // the glass, full of light, and the flame on its wick
  const gl=WV('M-13.500-22.500C-24-34-23-52-12-64L12-64C23-52 24-34 13.500-22.500C8-19-8-19-13.500-22.500Z',-23,-64,23,-20);cel(gl,'#ffe28a',{sd:0,lw:1});g.save();g.clip(gl);const G=g.createRadialGradient(0,-37,3,0,-42,28);G.addColorStop(0,'!#fff3c2');G.addColorStop(.38,'!#ffe193');G.addColorStop(1,'!#e59a3c');g.fillStyle=G;g.fillRect(-26,-66,52,50);
  const s=.94+.1*Math.sin(t*9.1)+.06*Math.sin(t*23.7),lx=(Math.sin(t*5.3)*1.3).toFixed(2),ty=(-33-19*s*f).toFixed(1);fl(rectP(-3,-26,3,-18),'#5a3a22');
  fl(WV(`M0-24C-7-24-9.500-30-7-36C-5-41-1.500-43 ${lx} ${ty}C2.500-45 5-41 7-36C9.500-30 7-24 0-24Z`,-10,-56,10,-24),'!#f58f22');fl(WV(`M0-24.500C-4.600-24.500-6-29-4.200-33C-2.800-36.200-.8-38 ${(lx*.6).toFixed(2)} ${(-29-12*s*f).toFixed(1)}C1.600-38.500 3-36 4.200-33C6-29 4.600-24.500 0-24.500Z`,-6,-44,6,-24),'!#ffd34f');fl(EL(0,-28,2.2,3.4,0),'!#fff6cf');
  fl(EL(-14,-46,2,8,.2),'rgba(255,255,246,.7)');g.restore();ink(gl,1);
  gr(0,Math.PI);[-1,1].forEach(d=>WWIRE(new Path2D(`M${d*8}-19C${d*12}-36 ${d*11}-54 ${d*7}-62`),1.7,'#5b6064'));
  // glass and guard stand in the burner's ring
  const br=WV('M-15.500-24C-9-18.500 9-18.500 15.500-24L17-18C10-12.500-10-12.500-17-18Z',-17,-24,17,-13.5);WBL(br,'#c29a48',2,1.6,.16,.12);
  const cr=WV('M-15-64C-8-58.500 8-58.500 15-64L13-72C6-67-6-67-13-72Z',-15,-72,15,-59);WBL(cr,'#c29a48',2,1.6,.16,.12);
  const cp=WV('M-19.500-71C-11-63.500 11-63.500 19.500-71C15.500-79 9.500-84 8.500-89L-8.500-89C-9.500-84-15.500-79-19.500-71Z',-20,-89,20,-65);WBL(cp,'#5b6064',5,2.6,.14,.13);[-7.500,0,7.500].forEach(x=>{g.save();g.lineCap='round';g.lineWidth=2.6;g.strokeStyle='#ffcf6a';g.beginPath();g.moveTo(x*.96,-73.5+Math.abs(x)*-.12);g.lineTo(x*.8,-77.5+Math.abs(x)*-.1);g.stroke();g.restore()});
  WBL(WV('M-9.500-89C-5-84.500 5-84.500 9.500-89L8.500-95L-8.500-95Z',-10,-95,10,-85),'#6d747a',2.4,1.8,.14,.12);const lt=ELL(0,-95,8.5,2.9);WBL(lt,'#7f868a',1.4,1.4,.14,.1);
  [-1,1].forEach(d=>{const x=d*20.2;cel(CIR(x,-71.5,3.4),'#8b9296',{sd:1.2,dx:.6,lw:.9});fl(CIR(x-.9,-72.5,1),'rgba(255,250,236,.7)')})}
// one board: planks held together by the two iron straps it hangs from, the title burnt into the top plank, and whatever holds its gear
function wbBoard(L,i){const b=L.B[i],W=b.w,H=L.bh,x0=-W/2,x1=W/2,K0=WBB[i],fs=L.desk?25:L.low?18:lerp(20,24,clamp((L.bh-240)/110,0,1)),ys=b.ys;
  {const s=wbR(x0+3,4,W+2,H+4,5);g.save();g.shadowColor='rgba(14,6,3,.75)';g.shadowBlur=11*L.q*dpr;g.shadowOffsetX=4*L.q*dpr;g.shadowOffsetY=6*L.q*dpr;fl(s,'#2a1810');g.restore()}
  const cs=['#a57b54','#9d734d','#a77e57','#9a714c','#a37851'],ledY=b.led?b.c.e[0].y+b.c.e[0].h/2-wbLab(L,'e'):null,nb=wbNmB(L,i);
  for(let k=0;k<ys.length-1;k++){const j=mulb(i*17+k*5+2),d=(j()-.5)*5;wbPlank(x0+(k?d:0),ys[k],x1+(k?(j()-.5)*5:0),ys[k+1],cs[(i*2+k)%5],i*11+k+1,{keep:k?nb:[[-W*.36,4,W*.36,b.th-4]],kn:0})}
  const ttl=(s,x,y,f)=>letterHand(s,x,y,f,'#3a2414');if(!K0.e)ttl(K0.t,0,b.th/2+.5,fs);else if(b.tall)ttl(K0.t,0,b.th/2+.5,fs);else{const c=b.c;ttl(K0.t,c.w[1].x,b.th/2+.5,fs);ttl(K0.te,(c.e[0].x+c.e[1].x)/2,b.th/2+.5,fs)}
  [x0+13,x1-13].forEach((x,k)=>wbStrap(x,-(L.bt-L.rail)-3-wbWr(L),H-16,ys.slice(0,-1).map((y,m)=>(y+ys[m+1])/2).filter(y=>y<H-26),L.low?6:7.4));
  // what the gear hangs on
  Object.keys(b.c).forEach(k=>b.c[k].forEach((c,j)=>wbHold(L,i,k,c,j)));
  if(b.led){const y=ledY,a=b.led,N=wbNm(L,'e',b.c.e[0].w-8,L.low?13:15.5,L.low?0:13);wbShelf(a.x0,a.x1,y,wbLab(L,'e')-3,5);
    b.c.e.forEach((c,j)=>wbNmPut(N,WBI.e.all()[j],c.x,y+(wbLab(L,'e')-3)/2-.5))}
  if(b.note){const N=b.note;g.save();g.translate(2.2,3.4);fl(wbR(N.x-N.w/2,N.y-N.h/2,N.w,N.h,2),'rgba(34,16,8,.34)');g.restore();wbPaper(N.x-N.w/2,N.y-N.h/2,N.x+N.w/2,N.y+N.h/2,31+i,{rag:2});[-1,1].forEach(d=>wbNail(N.x+d*(N.w/2-7),N.y-N.h/2+7,2.6,'#6d6a66'))}}
// how tall the front of a shelf is (its names stand on it, in one line or two), and the room the names under other things take
const wbLab=(L,k)=>L.low?20:(k==='pk'&&(L.desk||!L.tall))||(k==='e'&&L.port&&!L.tall)?41:24;
const wbNh=(L,k)=>L.low?16:k==='w'?(L.desk||!L.tall?29:19):k==='sk'&&L.desk?32:19;
// one size and one way of breaking for the names of a kind
const wbNk=(L,k,w)=>k==='w'?wbNm(L,k,w-6,L.low?14:16,L.low?0:L.desk?15:L.tall?0:14):k==='sk'?wbNm(L,k,w-(L.desk?5:11),L.low?14:16,L.desk?99:0):wbNm(L,k,w-5,13.5,99);
// where names stand on the bare wood of a board: the grain keeps clear of them
function wbNmB(L,i){const b=L.B[i],o=[];Object.keys(b.c).forEach(k=>{if(k==='e'||k==='pk'||(k==='r'&&!wbRl(L,b)[2]))return;const z=wbSz(L,k);b.c[k].forEach((c,j)=>{const key=WBI[k].all()[j],sh=k==='sp'||k==='vs',N=sh?z.N:wbNk(L,k,c.w),y=sh?c.y+z.bh/2-z.hg/2-1.5:wbAt(L,k,j).n,l=N.l[key],w=Math.max(...l.map(s=>wbTw(s,N.f))),h=((l.length-1)*1.02+.74)*N.f;o.push([c.x-w/2,y-h/2,c.x+w/2,y+h/2])})});return o}
// a shelf seen a little from above: a strip of its top, on which things stand, and its front edge, lighter where the names are burnt in. y: the front edge's upper line
const wbUnder=(x0,x1,y,d)=>{const G=g.createLinearGradient(0,y,0,y+d);G.addColorStop(0,'rgba(30,14,7,.5)');G.addColorStop(.4,'rgba(30,14,7,.2)');G.addColorStop(1,'rgba(30,14,7,0)');g.fillStyle=G;g.beginPath();g.moveTo(x0+1,y);g.lineTo(x1,y);g.lineTo(x1+3,y+d);g.lineTo(x0+4,y+d);g.fill()};
function wbShelf(x0,x1,y,h,sd){wbUnder(x0,x1,y+h-1,14);const d=WBSD,p=new Path2D();p.moveTo(x0+4,y-d);p.lineTo(x1-4,y-d);p.lineTo(x1,y+1);p.lineTo(x0,y+1);p.closePath();p._bb=[x0,y-d,x1,y+1];cel(p,'#cda276',{sd:0,lw:1});g.save();g.clip(p);const G=g.createLinearGradient(0,y-d,0,y);G.addColorStop(0,'rgba(54,28,12,.42)');G.addColorStop(1,'rgba(54,28,12,.04)');g.fillStyle=G;g.fillRect(x0,y-d,x1-x0,d+1);g.restore();ink(p,1);wbPlank(x0,y-.5,x1,y+h,'#b98d62',sd+90,{kn:0,gr:.5,keep:[[x0+6,y,x1-6,y+h]]})}
const WBSD=7;
// names of one kind are all written in one size; where there is room for two lines, one that would have to be smaller than two (px) breaks in two
function wbNm(L,k,w,f,two){const id='nm'+k+Math.round(w*4);let r=WB.S.get(id);if(r)return r;r={f,l:{},n:1};WBI[k].all().forEach(v=>{const n=WBI[k].n(v),a=n.split(' ');let l=[n];if(two&&a.length>1&&wbFs(n,w,f)<two){let bw=1e9;for(let i=1;i<a.length;i++){const c=[a.slice(0,i).join(' '),a.slice(i).join(' ')],m=Math.max(wbTw(c[0],f),wbTw(c[1],f));if(m<bw){bw=m;l=c}}}
    r.l[v]=l;r.n=Math.max(r.n,l.length);l.forEach(s=>{r.f=Math.min(r.f,wbFs(s,w,f))})});WB.S.set(id,r);return r}
const wbNmPut=(N,v,x,y,c)=>{const l=N.l[v];l.forEach((s,i)=>wbTxt(s,x,y+(i-(l.length-1)/2)*N.f*1.02,N.f,c||WBC.ink))};
// how large each thing is on its board and on the bench; hg the room its name takes on a sheet
function wbSz(L,k){let r=WB.S.get('sz'+k);if(r)return r;const b=L.B[wbOf(k)],c=b.c[k][0],nm=wbNh(L,k),T=L.belt;
  if(k==='w')r={b:Math.min((c.w-4)/.86,(c.h-nm-21)/1.44,190),k:L.wp.S*.62};
  else if(k==='e')r={b:Math.min(c.w-10,(c.h-wbLab(L,k)-7)/1.02,86),k:L.ed.s};
  else if(k==='sk')r={b:Math.min(c.w-8,c.h-nm-26,92),k:T.p[0].w};
  else if(k==='sp'||k==='vs'){const mx=L.port?120:140,w=Math.min(c.w-10,(c.h-14)*1.1,mx),h=Math.min(c.h-14,w*1.6),N=wbNm(L,k,w-11,L.low?14.5:16.5,L.low?11.2:13);r=Object.assign({b:w,bh:h,N,hg:N.n*N.f*1.02+7},k==='sp'?{k:T.p[2].w-4.5*T.k,kh:50*T.k}:{k:L.vs.s,kh:L.vs.s*1.02})}
  else if(k==='pk')r={b:Math.min(c.w-6,(c.h-wbLab(L,k)-9)/.9,96),k:49*T.k};
  else r={b:wbRl(L,b)[0],k:L.tray.R*.86};WB.S.set('sz'+k,r);return r}
// the shelf, nail, peg or hook of one place, its name, and a paler shape where the thing kept the wood from darkening
function wbHold(L,i,k,c,j){const z=wbSz(L,k),key=WBI[k].all()[j],P=wbAt(L,k,j),pale=p=>{fl(p,'rgba(255,222,170,.2)');stk(p,.5,'rgba(66,36,16,.42)')};
  if(k==='e')wbSil('e'+key,()=>(key==='sharp'?wbStone:wbCrock)(z.b),z.b,P.x,P.y,0,.62);
  else if(k==='w'){const r=key==='dagger'?Math.PI/2:-Math.PI/2;wbSil(key,()=>wbTool(key,z.b,r),z.b,c.x,P.y,r);if(key!=='dagger'){const [y,d]=wbFork(key,P,z.b);tf(c.x,y,1,()=>{const u=new Path2D(`M${-d}-5L${-d} .5Q${-d} 4 ${3.5-d} 4L${d-3.5} 4Q${d} 4 ${d} .5L${d}-5`);g.save();g.translate(1.6,3);g.lineWidth=5.4;g.lineCap='round';g.strokeStyle='rgba(30,14,7,.42)';g.stroke(u);g.restore();WWIRE(u,3.9,'#6d747a','#b4bcc0')})}wbNmPut(wbNk(L,k,c.w),key,c.x,P.n)}
  else if(k==='sk'){pale(CIR(c.x,P.y,z.b/2-1));wbNmPut(wbNk(L,k,c.w),key,c.x,P.n)}
  else if(k==='sp'||k==='vs'){pale(wbR(c.x-z.b/2+1,c.y-z.bh/2+1,z.b-2,z.bh-2,1.5));wbNmPut(z.N,key,c.x,c.y+z.bh/2-z.hg/2-1.5)}
  else if(k==='pk'){const n=L.B[i].tall?2:4,y=c.y+c.h/2-wbLab(L,k);if(!(j%n))wbShelf(c.x-c.w/2,c.x-c.w/2+c.w*n,y,wbLab(L,k)-3,j);wbNmPut(wbNm(L,k,c.w-(L.desk?10:5),L.low?13:15.5,L.desk||!L.tall&&!L.low?14:0),key,c.x,y+(wbLab(L,k)-3)/2-.5)}
  else if(k==='r'){const n=wbRc(L);if(!(j%n)){const a=c.x-c.w/2;wbUnder(a,a+c.w*n,P.h+6.5,10);wbPlank(a,P.h-7.5,a+c.w*n,P.h+7.5,'#b98d62',j+70,{kn:0,gr:.5})}
    fl(CIR(c.x-3.4,P.h+1.6,4),'rgba(40,20,8,.4)');wbHook(c.x,P.h,0);if(P.n)wbNmPut(wbNk(L,k,c.w),key,c.x,P.n);
    if(j===WBI.r.all().length-1)for(let e=j%n+1;e<n;e++){const x=c.x+(e-j%n)*c.w;fl(CIR(x-3.4,P.h+1.6,4),'rgba(40,20,8,.4)');wbHook(x,P.h,0)}}}
// where the fork's plate sits below a weapon's head, and how far its two prongs stand apart
const wbFork=(key,P,S)=>key==='pick'?[P.y-(8-WBH.pick.x)*S/100,17*S/100]:[P.y-(-6-WBH.hammer.x)*S/100,17*S/100];
// an iron hook screwed into the batten: its stem, and (f) the tip that comes up in front of the ring it holds
function wbHook(x,y,f){tf(x,y,1,()=>{if(!f){cel(CIR(-3.4,-.4,3.6),'#8b9296',{sd:1.2,dx:.6,lw:.9});WWIRE(new Path2D('M-3.4 0L-3.4 8.4C-3.4 14.6 3.600 14.600 3.600 8.600'),2.7,'#5b6064','#aab2b6')}else WWIRE(new Path2D('M.4 13C2.600 12.600 3.600 11 3.600 8.400'),2.7,'#5b6064','#aab2b6')})}
// what comes in front of the gear on a board: pegs under the heads, the daggers' strap, nails through paper and token loops, the tips of the hooks
function wbHoldF(L,i){const b=L.B[i];Object.keys(b.c).forEach(k=>b.c[k].forEach((c,j)=>{const z=wbSz(L,k),key=WBI[k].all()[j],P=wbAt(L,k,j),S=z.b/100;
  if(k==='w'){if(key==='dagger'){const w=50*S,q=wbR(c.x-w,P.y-3*S,2*w,17*S,3);g.save();g.translate(1.4,2.6);fl(q,'rgba(30,14,7,.4)');g.restore();cel(q,'#8a5a38',{sd:2.4,dx:.3,lw:1});[-1,0,1].forEach(d=>wbNail(c.x+d*(w-6.6*S),P.y+5.5*S,2.5,'#c9a24a'))}
      else{const [y,o]=wbFork(key,P,z.b);tf(c.x,y,1,()=>[-1,1].forEach(d=>WWIRE(new Path2D(`M${d*o}-5L${d*o} .5Q${d*o} 4 ${d*(o-3.5)} 4`),3.9,'#6d747a','#b4bcc0')))}}
  else if(k==='sk')wbNail(c.x,P.h,3.3,'#7f868a');else if(k==='sp'||k==='vs')wbNail(c.x,c.y-z.bh/2+6,2.7,'#7f868a');else if(k==='r')wbHook(c.x,P.h,1)}))}
// a thing's shape, burnt into the wood where it hangs or stands: fn draws it S large, turned by r
function wbSil(k,fn,S,x,y,r,tint){const id='sil'+k+Math.round(S*4);let q=WB.S.get(id);if(!q){q=mkSprite([-.85*S,-.85*S,.85*S,.85*S],fn,WB.L.q/U);const n=q.c.getContext('2d');n.setTransform(1,0,0,1,0,0);n.globalCompositeOperation='source-atop';n.globalAlpha=tint||1;n.fillStyle='#3c2412';n.fillRect(0,0,q.c.width,q.c.height);WB.S.set(id,q)}
  g.save();g.globalAlpha=.44;g.translate(x,y);g.rotate(r);g.scale(1/(WB.L.q*dpr),1/(WB.L.q*dpr));g.drawImage(q.c,-q.ox,-q.oy);g.restore()}

/* ---- poses: a thing on its board (in the board's own frame), and the same thing on the bench ---- */
function wbAt(L,k,j){const b=L.B[wbOf(k)],c=b.c[k][j],z=wbSz(L,k),S=z.b,nm=wbNh(L,k),bot=c.y+c.h/2,top=c.y-c.h/2;
  if(k==='w'){const o=top+(c.h-S*1.44-7-nm)/2;return {x:c.x,y:o+S*.72,n:o+S*1.44+7+nm/2,r:WBI.w.all()[j]==='dagger'?Math.PI/2:-Math.PI/2,s:S}}
  if(k==='e')return {x:c.x,y:bot-wbLab(L,k)-2.5-S*.485,r:0,s:S};
  if(k==='sk'){const o=top+(c.h-S-12-3-nm)/2;return {x:c.x,h:o+6,y:o+12+S/2,n:o+12+S+3+nm/2,r:0,s:S}}
  if(k==='pk')return {x:c.x,y:bot-wbLab(L,k)-2.5-S*.393,r:0,s:S};
  if(k==='r'){const [,H,nh]=wbRl(L,b),o=top+(c.h-H)/2;return {x:c.x,h:o+7.5,y:o+19.5+1.08*S,n:nh?o+21+2.1*S+nh/2+2:0,r:0,s:S}}return {x:c.x,y:c.y,r:0,s:S}}
const wbBX=(L,i)=>L.desk?L.B[i].x+(WB.to-WB.s)*260:(L.cx||L.w/2)+(i-WB.s)*(L.B[i].w+L.gap);
const wbFrom=(L,k,key)=>{const p=wbAt(L,k,WBI[k].all().indexOf(key));return {x:p.x+wbBX(L,wbOf(k)),y:p.y+L.bt,r:p.r,s:p.s}};
function wbIn(L,k,i){const z=wbSz(L,k),B=L.belt;if(k==='w')return {x:L.wp.x,y:L.wp.y,r:L.wp.r,s:z.k};if(k==='e')return {x:L.ed.x,y:L.ed.y,r:0,s:z.k};if(k==='vs')return {x:L.vs.x,y:L.vs.y,r:-.035,s:z.k};
  if(k==='r')return {x:L.tray.x+(i-2)*L.tray.p,y:L.tray.y-1,r:0,s:z.k};return {x:B.p[k==='sk'?i:k==='sp'?i+2:i+4].x,y:B.y+(k==='sk'?0:k==='sp'?-4*B.k:-5*B.k),r:0,s:z.k}}
// the picture of a thing, S large; b: as it is on its board (sheets and posters carry their names there)
function wbSpr(L,k,key,cu,S,b,r){const z=wbSz(L,k),id=[k,key,cu?1:0,Math.round(S*4),b?1:0,r?r.toFixed(3):0].join('|'),j=WBI[k].all().indexOf(key);let bb,fn;
  if(k==='w'){const m=S*.92;bb=[-m,-m,m,m];fn=()=>wbTool(key,S,WB.lit||0)}else if(k==='e'){bb=[-.52*S,-.56*S,.52*S,.52*S];fn=()=>key==='sharp'?wbStone(S):wbCrock(S)}
  else if(k==='sk'){bb=[-.52*S,-.52*S-(b?14:0),.52*S,.52*S];fn=()=>wbToken(key,S,b)}else if(k==='pk'){bb=[-.56*S,-.56*S,.56*S,.56*S];fn=()=>tf(0,0,S,()=>potArt(key))}
  else if(k==='r'){bb=[-1.3*S,-1.3*S,1.3*S,1.3*S];fn=()=>tf(0,0,S,()=>{const s=relicSpr(key,cu?'cu':null,S*L.q);g.drawImage(s.c,-s.E,-s.E,2*s.E,2*s.E)})}
  else{const h=b?z.bh*S/z.b:z.kh*S/z.k;const e=r?8:4;bb=[-S/2-e,-h/2-e,S/2+e,h/2+e];fn=()=>tf(0,0,1,()=>(k==='sp'?wbSheet:wbPoster)(key,S,h,b?z:null,j,L.port),r||0)}
  return [id,wbS(id,bb,fn)]}
// a tool lies turned on the bench but hangs upright on its board, so it is painted once for each, lit from the same side
function wbThing(L,k,key,cu,p,o){o=o||{};const b=o.b;WB.lit=p.r;let id,s;if(k==='w'){id='w|'+key+'|'+Math.round(p.s*4)+'|'+p.r.toFixed(2);s=WB.S.get(id);if(!s){const m=p.s*.92,q=p.r;s=wbS(id,[-m,-m,m,m],()=>tf(0,0,1,()=>wbTool(key,p.s,q),q))}}else[id,s]=wbSpr(L,k,key,cu,p.s,b,k==='vs'?p.r:0);
  if(k==='e'&&!b){const a=Math.atan2(p.y+p.s*.4-L.lan.y,p.x-L.lan.x),z=o.z||0,w=p.s*.5;tf(p.x+Math.cos(a)*w*.34,p.y+p.s*.41+Math.sin(a)*w*.16,1,()=>shadowE(0,0,w*(1.24+.3*z),w*(.44+.1*z),.74-.3*z,'#1a0c05'));o=Object.assign({},o,{sh:0})}
  wbPut(id,s,p.x,p.y,Object.assign({},o,{r:(o.r===undefined?p.r:o.r)-(k==='w'||k==='vs'?p.r:0)}));
  if(k==='r'&&cu)WB.smk.push([p.x,p.y-(o.z||0)*5,p.s*(1+(o.z||0)*.07),WBI.r.all().indexOf(key)])}

/* ---- one frame ---- */
// is anything on its way, swinging or settling?
const wbBusy=t=>!!(WB.fly.length||WB.fx.length||WB.held||WB.s!==WB.to||WB.sw||WB.swv||WB.shake>0||(WB.jolt&&t-WB.jolt[0]<.3)||(WB.honed&&t-WB.honed<.7)||Object.values(WB.bump).some(b=>t-b<.3));
function wbWheel(x,y,r,a){cel(CIR(x,y,r),'#6d747a',{sd:r*.3,dx:.6,lw:1});fl(CIR(x,y,r*.66),'#4c5154');tf(x,y,1,()=>{for(let i=0;i<5;i++){const c=i*TAU/5;g.lineCap='round';g.lineWidth=r*.2;g.strokeStyle='#8b9296';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(c)*r*.68,Math.sin(c)*r*.68);g.stroke()}},a);cel(CIR(x,y,r*.3),'#8b9296',{sd:r*.1,dx:.6,lw:.8})}
const wbTake=(k,key)=>k==='w'||k==='e'||k==='vs'?LO[k]===key:k==='pk'?false:LO[k].some(v=>wbKey(v)===key);
function benchRender(now){const L=WB.L,q=L.q,t=WB.t=now/1000,so=OLW,ky=ART.fontGen+'|'+dpr;if(WB.key!==ky){WB.key=ky;WB.S.clear()}OLW=clamp(1.95*Math.sqrt(q),1.6,2.5);g.setTransform(dpr,0,0,dpr,0,0);K=1;g.globalAlpha=1;g.globalCompositeOperation='source-over';
  wbTick(L,t);
  // while nothing moves, the whole bench is one kept picture; only the flame, its glow and a curse's smoke are drawn anew
  const busy=wbBusy(t),sg=busy?'':JSON.stringify([LO,WB.sel,WB.hov,WB.press,WB.to,ky,L.w,L.h]),kept=!busy&&sg===WB.sg&&WB.snap;WB.calm=!busy&&sg===WB.sg?WB.calm+1:0;WB.sg=sg;if(!kept)WB.snap=null;
  if(kept){g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(WB.snap,0,0);g.restore()}else tf(0,0,q,()=>{WB.smk=[];const back=wbS('back',[0,0,L.w,L.h],()=>{wbBack(L);wbTray(L);wbBelt(L);if(L.note){const N=L.note;g.save();g.translate(2.6,4.4);fl(wbR(N.x-N.w/2,N.y-N.h/2,N.w,N.h,2),'rgba(26,12,6,.4)');g.restore();wbPaper(N.x-N.w/2,N.y-N.h/2,N.x+N.w/2,N.y+N.h/2,41,{rag:2.6})}});wbBlit(back,0,0);
    // the boards on their rail
    for(let i=0;i<6;i++){const b=L.B[i],x=wbBX(L,i);if(x+b.w/2<-24||x-b.w/2>L.w+24)continue;const wr=wbWr(L);
      [-1,1].forEach(d=>wbWheel(x+d*(b.w/2-13),L.rail-4-wr+1,wr,x/wr));
      wbBlit(wbS('bd'+i,[-b.w/2-16,-(L.bt-L.rail)-16-wr,b.w/2+22,L.bh+24],()=>wbBoard(L,i)),x,L.bt);
      Object.keys(b.c).forEach(k=>WBI[k].all().forEach((key,j)=>{const c=b.c[k][j],p=wbAt(L,k,j);if(!wbTake(k,key)&&!WB.fly.some(f=>f.k===k&&f.key===key&&f.to<0)&&!(WB.held&&WB.held.k===k&&WB.held.key===key&&WB.held.i<0)){const P={x:p.x+x,y:p.y+L.bt,r:p.r,s:p.s},z=WB.press&&WB.press.k===k&&WB.press.key===key&&WB.press.i<0?.7:WB.hov&&WB.hov.k===k&&WB.hov.key===key&&WB.hov.i<0?.45:0,hg=k==='r'?1.04*p.s:k==='sk'?p.s/2+4:0,sw=hg?WB.sw*(k==='r'?1:.5):0;
          wbThing(L,k,key,0,Object.assign(P,sw?{x:P.x-Math.sin(sw)*hg,y:P.y-(1-Math.cos(sw))*hg,r:P.r+sw}:{}),{b:1,z})}}));
      wbBlit(wbS('bf'+i,[-b.w/2,0,b.w/2,L.bh],()=>wbHoldF(L,i)),x,L.bt);
      if(b.note)wbNote(L,i,x+b.note.x,L.bt+b.note.y,b.note.w-26,b.note.h-14)}
    if(L.note)wbNote(L,null,L.note.x,L.note.y,L.note.w-34,L.note.h-26);
    // what lies on the bench
    ['w','e','vs','sk','sp','pk','r'].forEach(k=>{if(k==='r')wbBlit(wbS('front',[0,L.belt.y-40*L.belt.z,L.w,L.belt.y+40*L.belt.z],()=>wbBeltFront(L)),0,0);
      wbKit(k).forEach((v,i)=>{const key=wbKey(v),cu=wbCu(v);if(WB.fly.some(f=>f.k===k&&f.to===i)||(WB.held&&WB.held.k===k&&WB.held.i===i))return;const p=wbIn(L,k,i),B=WB.bump[k+i],e=B?clamp((t-B)/.24,0,1):1,sq=e<1?Math.sin(e*Math.PI)*.12*(1-e):0,sh_=k==='r'&&WB.shake>0?Math.sin(WB.shake*46)*2.6*WB.shake:0;
        const z=(WB.press&&WB.press.k===k&&WB.press.i===i?.6:WB.hov&&WB.hov.k===k&&WB.hov.i===i?.35:0)+(k==='w'?0:wbJolt(t,i));wbThing(L,k,key,cu,Object.assign(p,{x:p.x+sh_}),{z,kx:1+sq,ky:1-sq,sh:k==='pk'||k==='sp'?.6:1});if(k==='w')wbEdge(L,p,key,t,z)})});
    // gear on its way
    WB.fly.forEach(f=>{const e=clamp((t-f.t0)/f.d,0,1),u=ease(e),a=f.a,b=f.to<0?wbFrom(L,f.k,f.key):wbIn(L,f.k,f.to),sc=lerp(a.s,b.s,u);let dr=b.r-a.r;while(dr>Math.PI)dr-=TAU;while(dr<-Math.PI)dr+=TAU;
      const rr=a.r+dr*u;wbThing(L,f.k,f.key,f.cu,{x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u)-Math.sin(Math.PI*u)*f.h,r:f.k==='w'?a.r:rr,s:a.s},{b:f.b,z:Math.sin(Math.PI*u)*.9+.1,k:sc/a.s,r:rr})});
    if(WB.held){const H=WB.held;wbThing(L,H.k,H.key,H.cu,{x:H.x,y:H.y,r:H.p.r,s:H.p.s},{b:H.i<0,z:1});if(H.k==='w'&&H.i>=0&&LO.e==='venom')wbCoat(H.key,{x:H.x,y:H.y,r:H.p.r,s:H.p.s},1,1)}
    wbFx(L,t);wbLight(L)});
  if(!kept&&WB.calm>1){const c=g.canvas,s=document.createElement('canvas');s.width=c.width;s.height=c.height;s.getContext('2d').drawImage(c,0,0);WB.snap=s}
  tf(0,0,q,()=>{WB.smk.forEach(([x,y,s,i])=>tf(x,y,s,()=>curseSmoke(t,i)));wbFlick(L,t);const j=wbJolt(t,1);tf(L.lan.x,L.lan.y-j*7,L.lan.s,()=>wbLantern(t,1+j*.5))});
  OLW=so}
const wbJolt=(t,i)=>{const J=WB.jolt,u=J?(t-J[0]-(i%3)*.012)/.2:9;return u>0&&u<1?Math.sin(Math.PI*u)*.55*J[1]:0};
const wbBlit=(s,x,y)=>{const q=WB.L.q;g.drawImage(s.c,x-s.ox/(q*dpr),y-s.oy/(q*dpr),s.c.width/(q*dpr),s.c.height/(q*dpr))};
// lantern light: a warm pool, and the dark beyond its reach. What breathes with the flame is the bright middle of it
function wbLight(L){const x=L.lan.x,y=L.lan.y-42*L.lan.s,R=Math.hypot(L.w,L.h);
  const d=g.createRadialGradient(x,y,R*.14,x,y,R*(L.desk?.74:.94));d.addColorStop(0,'rgba(22,10,6,0)');d.addColorStop(.42,'rgba(22,10,6,.09)');d.addColorStop(1,L.port?'rgba(22,10,6,.54)':'rgba(22,10,6,.46)');g.fillStyle=d;g.fillRect(0,0,L.w,L.h);
  lglow(x,y,R*(L.desk?.5:.6),'#ffdca8',.36)}
function wbFlick(L,t){const x=L.lan.x,y=L.lan.y-42*L.lan.s,R=Math.hypot(L.w,L.h),f=.5*Math.sin(t*9.1)+.32*Math.sin(t*23.7)+.4*Math.sin(t*3.1);lglow(x,y,R*(L.desk?.2:.23)*(1+.05*f),'#ffe6b8',.34*(1+.24*f))}
// words on parchment: the name in red-brown ink, then what the thing does; as large as the slip allows
function wbNote(L,i,x,y,w,h){const [n,d]=wbSaid(i);let px=L.desk?19:L.low?15.5:17,ls;const words=[...(n?(n+':').split(' ').map(s=>[s,1]):[]),...d.split(' ').map(s=>[s,0])],min=L.desk?14:12;
  const set=W=>{const r=[];let l=[],lw=0;const sp=g.measureText(' ').width;words.forEach(([s,a])=>{const sw=g.measureText(s).width;if(l.length&&lw+sp+sw>W){r.push([l,lw]);l=[];lw=0}l.push([s,a,lw?lw+sp:0]);lw=(lw?lw+sp:0)+sw});r.push([l,lw]);return r};
  for(;;){g.font=`700 ${px}px ${FONT}`;ls=set(w);if(ls.length*px*1.17<=h||px<=min)break;px-=.5}
  if(ls.length>1)for(let W=w-4;W>w*.4;W-=4){const r=set(W);if(r.length>ls.length)break;ls=r}
  g.textAlign='left';g.textBaseline='alphabetic';const lh=px*1.17,y0=y-(ls.length-1)*lh/2+px*capR();ls.forEach(([l,lw],j)=>l.forEach(([s,a,o])=>{g.fillStyle=a?'#8a3520':'#3b2a1f';g.fillText(s,x-lw/2+o,y0+j*lh)}))}
function wbSaid(i){const s=WB.hov&&WB.hov.key?WB.hov:WB.sel,ok=s&&(i===null||wbOf(s.k)===i);if(ok&&s.say)return ['',s.say];
  if(ok){const k=s.k,key=s.key;if(k==='r'){const j=LO.r.findIndex(v=>wbKey(v)===key),cu=j>=0&&wbCu(LO.r[j]),R=ARL[key];return [(cu?'Cursed ':'')+RELIC[key].n,R.d(R.v[cu?1:0])+(cu?' The curse: every hit on you takes at least 40 health.':'')]}return [WBI[k].n(key),WBI[k].d(key)]}
  if(i===null||i===0)return ['','Tap Strike to hit, hold it for a heavy blow. The three circles are your rolls. Roll just as a blow lands for a Perfect: that roll comes back at once.'];
  return i===5?[AVS[LO.vs].n,AVS[LO.vs].d]:['',['','Two of these go on your belt.','Two of these go in your belt.','Your belt holds three. Two of the same is fine.','Five fit in the tray. Tap one lying there to turn it to its cursed side.'][i]]}

/* ---- picking things up and laying them down ---- */
const WBSND={w:['equip',.9],e:['guard',.5],sk:['equip',.6],sp:['page',.9],pk:['glass',.9],r:['charm',.9],vs:['nail',.7]};
const wbSnd=(k,v)=>{const s=WBSND[k];snd(s[0],s[1]*(v||1))};
const wbDust=(x,y,rx,ry,n)=>{for(let i=0;i<n;i++){const a=TAU*(i+.5)/n+(i%2?.16:-.12),k=1+(i%3)*.22;WB.fx.push({t:'d',x:x+Math.cos(a)*rx,y:y+Math.sin(a)*ry,vx:Math.cos(a)*24*k,vy:Math.sin(a)*15*k-5,r:(6+i%3*2)*k,t0:WB.t,d:.36+i%3*.06})}};
// send a thing on its way: to a place on the bench (to >= 0) or home to its board (to < 0)
function wbSend(k,key,cu,a,to,b,late){const L=WB.L,B=to<0?wbFrom(L,k,key):wbIn(L,k,to),D=Math.hypot(B.x-a.x,B.y-a.y);WB.fly=WB.fly.filter(f=>!(f.k===k&&f.key===key&&(k!=='pk'||f.to===to)));WB.fly.push({k,key,cu,a,to,b,t0:WB.t+(late||0),d:clamp(.17+D/2600,.2,.34),h:clamp(D*.16,10,64)})}
// where a thing on the bench stands right now (it may still be on its way)
const wbNow=(k,i)=>{const v=wbKit(k)[i],f=WB.fly.find(f=>f.k===k&&f.to===i);if(!f)return wbIn(WB.L,k,i);const u=ease(clamp((WB.t-f.t0)/f.d,0,1)),b=wbIn(WB.L,k,i);return {x:lerp(f.a.x,b.x,u),y:lerp(f.a.y,b.y,u),r:lerp(f.a.r,b.r,u),s:lerp(f.a.s,b.s,u)}};
// the places after i close up: each thing slides one place to the left
function wbShift(k,i,was){LO[k].forEach((v,j)=>{if(j>=i)wbSend(k,wbKey(v),wbCu(v),was[j+1],j,0)})}
function wbTakeIt(k,key,from,at){const L=WB.L,a=from||wbFrom(L,k,key);
  if(k==='w'||k==='e'||k==='vs'){if(LO[k]!==key){const o=LO[k],p=wbNow(k,0);LO[k]=key;wbSend(k,o,0,p,-1,0);wbSend(k,key,0,a,0,1)}}
  else{const A=LO[k],m=WBI[k].max;if(k!=='pk'&&A.some(v=>wbKey(v)===key))return;
    if(A.length>=m){if(k==='r'){WB.shake=1;WB.sel={k,key,say:'The tray holds five. Tap one lying there to put it back.'};snd('no');return}
      const was=A.map((_,j)=>wbNow(k,j)),o=A.shift();if(k==='pk')wbSend(k,wbKey(o),0,was[0],-1,0);else wbSend(k,wbKey(o),0,was[0],-1,0);wbShift(k,0,was)}
    const i=at===undefined?A.length:Math.min(at,A.length);if(i<A.length){const was=A.map((_,j)=>wbNow(k,j));A.splice(i,0,key);A.forEach((v,j)=>{if(j>i)wbSend(k,wbKey(v),wbCu(v),was[j-1],j,0)})}else A.push(key);wbSend(k,key,0,a,i,1)}
  WB.sel={k,key};wbSnd(k,.7);aSave()}
function wbBackIt(k,i,from){const A=LO[k],v=A[i],was=A.map((_,j)=>wbNow(k,j));A.splice(i,1);wbSend(k,wbKey(v),wbCu(v),from||was[i],-1,0);wbShift(k,i,was);WB.sel={k,key:wbKey(v)};wbSnd(k,.6);aSave()}
// a tap on a board: take it, or call it home if it is on the bench
function wbTapB(k,key){WB.hov=null;if(k==='w'||k==='e'||k==='vs'||k==='pk'){if(k!=='pk'&&LO[k]===key){WB.sel={k,key};WB.bump[k+0]=WB.t;snd('ui',.7)}else wbTakeIt(k,key);return}
  const i=LO[k].findIndex(v=>wbKey(v)===key);i>=0?wbBackIt(k,i):wbTakeIt(k,key)}
// a tap on the bench: the first one asks what it is (and brings its board round); the next one puts it back. A relic turns cursed first
function wbTapK(k,i){const v=wbKit(k)[i],b=wbOf(k);WB.hov=null;if(!v){WB.sel=null;if(!wbGo(b)&&!WB.L.desk)WB.swv+=.9;snd('ui',.6);return}
  const key=wbKey(v),was=WB.sel&&WB.sel.k===k&&WB.sel.key===key&&!WB.sel.say&&(WB.L.desk||Math.round(WB.to)===b);wbGo(b);WB.sel={k,key};
  if(!was||k==='w'||k==='e'||k==='vs'){WB.bump[k+i]=WB.t;snd('ui',.7);return}
  if(k==='r'&&!wbCu(v)){LO.r[i]=key+'!';WB.bump[k+i]=WB.t;WB.fx.push({t:'c',x:wbIn(WB.L,k,i).x,y:wbIn(WB.L,k,i).y,t0:WB.t,d:.6});snd('smoke',.55);aSave();return}
  wbBackIt(k,i)}
function wbGo(i){if(WB.L.desk||Math.round(WB.to)===i)return false;WB.to=clamp(i,0,5);snd('rail',.35);return true}
/* ---- fingers. A tap takes or puts back; a pull lifts the thing off its hook and it goes where it is dropped; a sideways pull on the wall rolls the boards ---- */
function wbHit(x,y){const L=WB.L,q=L.q,X=x/q,Y=y/q;
  if(Y>L.by-4){let best=null,bd=1e9;['w','e','sk','sp','pk','r','vs'].forEach(k=>{const n=WBI[k].max||1;for(let i=0;i<n;i++){const p=wbIn(L,k,i),B=L.belt,pw=B.p[k==='sk'?i:k==='sp'?i+2:k==='pk'?i+4:0].w+4,hw=k==='w'?L.wp.S*.52:k==='e'?L.ed.s*.62:k==='vs'?L.vs.s*.62:k==='r'?L.tray.p/2:pw/2,hh=k==='w'?L.wp.S*.3:k==='e'?L.ed.s*.66:k==='vs'?L.vs.s*.68:k==='r'?L.tray.R+12:34*B.z,dx=Math.abs(X-p.x)/hw,dy=Math.abs(Y-p.y)/hh,d=Math.max(dx,dy);if(d<=1.02&&d<bd){bd=d;best={k,i,key:wbKit(k)[i]?wbKey(wbKit(k)[i]):null}}}});return best}
  for(let i=0;i<6;i++){const b=L.B[i],bx=wbBX(L,i);if(Math.abs(X-bx)>b.w/2)continue;if(Y<L.bt-4||Y>L.bt+L.bh+6)return null;if(!L.desk&&i!==Math.round(WB.s))return {board:i};
    for(const k in b.c){const j=b.c[k].findIndex(c=>Math.abs(X-bx-c.x)<=c.w/2&&Math.abs(Y-L.bt-c.y)<=c.h/2);if(j>=0)return {k,i:-1,key:WBI[k].all()[j]}}return {board:i}}
  return null}
function wbDown(e){const h=wbHit(e.clientX,e.clientY);WB.ptr={id:e.pointerId,x:e.clientX,y:e.clientY,h,s:WB.s,lx:e.clientX,lt:performance.now(),v:0,m:''};WB.hov=null;WB.press=h&&h.k?h:null}
function wbMove(e){const P=WB.ptr,L=WB.L;if(!P||P.id!==e.pointerId){if(e.pointerType==='mouse'&&!P){const h=wbHit(e.clientX,e.clientY);WB.hov=h&&h.k&&h.key?h:null;$('game').style.cursor=h&&h.k?'pointer':''}return}
  const dx=e.clientX-P.x,dy=e.clientY-P.y,wall=P.y/L.q<L.by;if(!P.m&&Math.hypot(dx,dy)>9){const h=P.h;if(!L.desk&&wall&&(Math.abs(dx)>Math.abs(dy)*1.1||!(h&&h.k)))P.m='roll';
      else if(h&&h.key&&!(h.i<0&&wbTake(h.k,h.key))){P.m='lift';const p=h.i<0?wbFrom(L,h.k,h.key):wbNow(h.k,h.i),v=h.i<0?h.key:wbKit(h.k)[h.i];WB.held={k:h.k,i:h.i,key:h.key,cu:wbCu(v),p,x:p.x,y:p.y,ox:p.x-P.x/L.q,oy:p.y-P.y/L.q};WB.sel={k:h.k,key:h.key};wbSnd(h.k,.45)}else P.m='none';WB.press=null}
  if(P.m==='roll'){const n=performance.now(),st=L.B[0].w+L.gap,dt=Math.max(1,n-P.lt),v=(e.clientX-P.lx)/dt;P.v=lerp(P.v,v,.5);P.lx=e.clientX;P.lt=n;let s=P.s-dx/L.q/st;if(s<0)s*=.32;if(s>5)s=5+(s-5)*.32;WB.s=WB.to=s}
  else if(P.m==='lift'){WB.held.x=e.clientX/L.q+WB.held.ox;WB.held.y=e.clientY/L.q+WB.held.oy-(e.pointerType==='touch'?10:0)}}
function wbUp(e,cancel){const P=WB.ptr,L=WB.L;if(!P||P.id!==e.pointerId)return;WB.ptr=null;WB.press=null;
  if(P.m==='roll'){const m=WB.s-P.s,f=Math.abs(P.v)>.3&&Math.abs(e.clientX-P.x)>22?-Math.sign(P.v):0,i=Math.round(P.s);WB.to=clamp(i+(f||(m>.16?1:m<-.16?-1:0)),0,5);if(i!==WB.to)snd('rail',.35);return}
  if(P.m==='lift'){const H=WB.held;WB.held=null;const a={x:H.x,y:H.y,r:H.p.r,s:H.p.s},k=H.k,on=H.y>L.by-6,hol=()=>clamp(Math.round((H.x-L.tray.x)/L.tray.p)+2,0,4);
    if(H.i<0){if(on&&!cancel&&!(k==='r'&&LO.r.length>=5))wbTakeIt(k,H.key,a,k==='r'?hol():undefined);else{wbSend(k,H.key,0,a,-1,1);if(on&&k==='r'){WB.shake=1;snd('no');WB.sel={k,key:H.key,say:'The tray holds five. Tap one lying there to put it back.'}}}return}
    if(!on&&!cancel&&WBI[k].max){wbBackIt(k,H.i,a);return}
    if(k==='r'&&on&&!cancel){const t=Math.min(hol(),LO.r.length-1);if(t!==H.i){const was=LO.r.map((_,j)=>wbNow('r',j)),o=LO.r.slice(),v=LO.r.splice(H.i,1)[0];LO.r.splice(t,0,v);LO.r.forEach((q,j)=>{const f=o.indexOf(q);if(q!==v&&f!==j)wbSend('r',wbKey(q),wbCu(q),was[f],j,0)});wbSend('r',wbKey(v),wbCu(v),a,t,0);aSave();return}}
    wbSend(k,H.key,H.cu,a,H.i,0);return}
  if(cancel||P.m)return;const h=P.h;if(!h){return}if(h.board!==undefined){wbGo(h.board);return}
  if(h.i<0)wbTapB(h.k,h.key);else wbTapK(h.k,h.i)}

/* ---- what moves by itself ---- */
function wbTick(L,t){const dt=clamp(t-(WB.lt||t),0,.05);WB.lt=t;const s0=WB.s;if(!(WB.ptr&&WB.ptr.m==='roll'))WB.s=Math.abs(WB.to-WB.s)<.0008?WB.to:lerp(WB.s,WB.to,1-Math.exp(-dt*13));
  // gear on hooks swings a little when its board starts and stops
  const v=dt?(WB.s-s0)/dt:0,acc=clamp((v-(WB.pv||0))*.05,-.12,.12);WB.pv=v;WB.swv+=(-WB.sw*150-WB.swv*7)*dt+acc*9*(dt?1:0);WB.sw=clamp(WB.sw+WB.swv*dt,-.32,.32);if(Math.abs(WB.sw)<.0006&&Math.abs(WB.swv)<.006)WB.sw=WB.swv=0;
  if(WB.shake>0)WB.shake=Math.max(0,WB.shake-dt*2.6);
  WB.fly=WB.fly.filter(f=>{if(t<f.t0+f.d)return true;if(f.to>=0){WB.bump[f.k+f.to]=t;const p=wbIn(L,f.k,f.to);if(f.b){if(f.k==='w'){const o=f.key==='dagger'?0:p.s*.3;wbDust(p.x+Math.cos(p.r)*o,p.y+Math.sin(p.r)*o,p.s*(f.key==='dagger'?.4:.2),p.s*.36,f.key==='dagger'?8:11);snd('thud',f.key==='hammer'?.7:.45);WB.jolt=[t,f.key==='hammer'?1:.55]}if(f.k==='e'){wbDust(p.x,p.y+p.s*.4,p.s*.4,p.s*.06,8);WB.jolt=[t,.4]}if(f.k==='r'||f.k==='sk')WB.fx.push({t:'g',x:p.x,y:p.y,r:p.s*(f.k==='r'?1.25:.7),t0:t,d:.45});if(f.k==='e'||f.k==='w')WB.honed=t+(f.k==='w'?.1:0)}}return false})}
// where each weapon cuts, in hundredths of its length with the haft along x: g the line its edge follows; v for each venomed end the steel from the point inward, one side and the other,
// and the tongues the venom runs in: how wide each is (t, then the gap after it) and how far it reaches
const WBEG={pick:{g:[[68,-9],[65,-17],[57,-29],[47,-38],[36,-44]],v:[1,-1].map(m=>({a:[[34,-46.4],[40.5,-34],[45.5,-25],[48.5,-16],[49.5,-9]],b:[[35.6,-47.2],[48.5,-39.5],[59,-29],[65.5,-18],[68.5,-9]],m,t:m>0?[[.46,.92,.17],[.37,.62,0]]:[[.37,.66,.17],[.46,.9,0]]}))},
  hammer:{g:[[34,-35],[40,-42],[54,-44],[67,-42],[73,-35]],v:[{a:[[45,-44.5],[36,-42.5],[32,-35],[31.5,-25],[32,-12]],b:[[62,-44.5],[70,-42.5],[74.5,-35],[74.5,-25],[73.5,-12]],m:1,t:[[.24,.62,.09],[.2,.96,.09],[.16,.58,.06],[.16,.76,0]]},{a:[[36,37.5],[31.5,34],[30.8,28],[31.5,20],[33,10]],b:[[70,37.5],[75,34],[75.500,28],[75,20],[73,10]],m:1,c:39.5,t:[[.2,.6,.1],[.24,.92,.1],[.36,.55,0]]}]},
  dagger:{g:[[-8,-31.5],[18,-38.5],[40,-36.5],[54,-29.5]],v:[1,-1].map(m=>({a:[[56,-31.1],[45,-35.9],[31,-39.1],[17,-38.9],[2,-35.5]],b:[[56,-28.7],[45,-19.9],[32,-13.5],[18,-11.1],[2,-13.5]],m,t:m>0?[[.26,.9,.12],[.24,.62,.1],[.28,.8,0]]:[[.3,.68,.1],[.22,.94,.12],[.26,.66,0]]}))}};
const wbOn=(a,u)=>{const f=clamp(u,0,1)*(a.length-1),i=Math.min(a.length-2,f|0);return [lerp(a[i][0],a[i+1][0],f-i),lerp(a[i][1],a[i+1][1],f-i)]};
const wbCr=(a,u)=>{const n=a.length-1,f=clamp(u,0,1)*n,i=Math.min(n-1,f|0),t=f-i,P=k=>a[clamp(k,0,n)],c=d=>{const p0=P(i-1)[d],p1=P(i)[d],p2=P(i+1)[d],p3=P(i+2)[d];return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t)};return [c(0),c(1)]};
// venom on the steel: it starts at the point and creeps inward (u 0..1) in round tongues, as thick as honey
function wbVenom(key,S,u){u=key==='hammer'?.56+.44*u:.3+.7*u;tf(0,0,S/100,()=>WBEG[key].v.forEach(E=>{const at=(q,v)=>{const a=wbCr(E.a,q),b=wbCr(E.b,q);return [lerp(a[0],b[0],v),E.m*lerp(a[1],b[1],v)]},A=[],put=(q,v)=>A.push(at(q,v)),e=.94*u,bs=.44*u;
    for(let i=12;i>=0;i--)put(bs*i/12,0);if(E.c)A.push([lerp(E.a[0][0],E.b[0][0],.5),E.c]);for(let i=0;i<=12;i++)put(bs*i/12,1);let v=1;E.t.forEach(([w,d,gp])=>{const r=e*d-bs;for(let i=0;i<=14;i++){const c=Math.PI*i/14;put(bs+r*Math.pow(Math.sin(c),.62),v-w*(1-Math.cos(c))/2)}v-=w;if(gp)for(let i=1;i<9;i++){const c=Math.PI*i/9;put(bs-.07*u*Math.sin(c),v-gp*(1-Math.cos(c))/2)}v-=gp});
    const p=new Path2D(),X=A.map(q=>q[0]),Y=A.map(q=>q[1]);A.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();p._bb=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];
    cel(p,'#8bb44c',{sd:3.4,dx:.7,sc:'#5f8936',lw:1});g.save();g.clip(p);g.lineCap=g.lineJoin='round';const ln=(v,q0,q1,w)=>{g.lineWidth=w*Math.min(1,u*1.6);g.strokeStyle='#cbe58c';g.beginPath();for(let i=0;i<=8;i++){const [x,y]=at(lerp(q0,q1,i/8)*u,v);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()},up=E.m>0&&E.a[0][1]<0?.2:.8;ln(up,.13,.36,3.2);ln(up,.47,.48,3);g.restore();ink(p,1)}))}
function wbCoat(key,p,z,u){const S=p.s,m=S*.92,q=WB.L.q,y=p.y-z*5,k=1+z*.07;if(u>=1){const s=wbS('vn|'+key+'|'+Math.round(S*4)+'|'+p.r.toFixed(2),[-m,-m,m,m],()=>tf(0,0,1,()=>wbVenom(key,S,1),p.r));g.save();g.translate(p.x,y);g.scale(k/(q*dpr),k/(q*dpr));g.drawImage(s.c,-s.ox,-s.oy);g.restore()}else tf(p.x,y,k,()=>wbVenom(key,S,u),p.r)}
// the chosen edge on the weapon lying there: a honed glint that runs out along the steel, or the venom
function wbEdge(L,p,key,t,z){if(WB.fly.some(f=>f.k==='e'&&f.to===0))return;const u=WB.honed?(t-WB.honed)/.55:9;if(u<=0)return;if(LO.e==='venom'){wbCoat(key,p,z,1-Math.pow(1-clamp(u,0,1),2));return}if(u>=1)return;
  const a=p.r,S=p.s/100;[1,-1].forEach(m=>{for(let i=0;i<5;i++){const e=u*1.4-i*.1;if(e<0||e>1)continue;const [x,y]=wbOn(WBEG[key].g,e),X=p.x+(x*Math.cos(a)-y*m*Math.sin(a))*S,Y=p.y+(x*Math.sin(a)+y*m*Math.cos(a))*S;twinkle(X,Y,(i?6.5-i:12)*(p.s/110),i?'#ffe6a0':'#fffbe0')}})}
function wbFx(L,t){WB.fx=WB.fx.filter(f=>t<f.t0+f.d);WB.fx.forEach(f=>{const u=clamp((t-f.t0)/f.d,0,1);
  if(f.t==='d'){const e=1-(1-u)*(1-u),r=f.r*(.55+e*.95),x=f.x+f.vx*e,y=f.y+f.vy*e;const G=g.createRadialGradient(x,y,0,x,y,r*1.35);G.addColorStop(0,'rgba(222,188,146,.62)');G.addColorStop(.5,'rgba(214,178,134,.42)');G.addColorStop(1,'rgba(206,168,122,0)');g.save();g.globalAlpha=(1-u)*(1-u*.4);g.fillStyle=G;g.fillRect(x-r*1.4,y-r*1.4,r*2.8,r*2.8);g.restore()}
  else if(f.t==='g'){g.save();g.globalCompositeOperation='lighter';rglow(f.x,f.y,f.r*(1+.5*u),'#ffd98a',.5*(1-u));g.restore()}
  else for(let i=0;i<7;i++){const a=i*TAU/7+u*1.4,r=10+u*20;rglow(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.8,9+u*7,'#2c1430',.55*(1-u))}})}

/* ---- open and close ---- */
function wbSize(){const L=WB.L=wbLay();WB.S.clear();WB.snap=null;WB.sg='';WB.calm=0;const b=$('wbgo'),q=L.q,G=L.go;if(b){Object.assign(b.style,{left:(G.x-G.w/2)*q+'px',top:(G.y-G.h/2)*q+'px',width:G.w*q+'px',height:G.h*q+'px',fontSize:Math.round(G.h*q*.43)+'px'})}}
function aSet(){A.phase='ready';A.card=1;aUnhang();$('abld').style.display=$('snd').style.display='none';$('fui').style.visibility=$('mv').style.visibility='hidden';WB.on=1;WB.fly=[];WB.fx=[];WB.held=WB.ptr=WB.press=WB.hov=WB.sel=null;WB.lt=0;WB.bump={};WB.jolt=null;WB.honed=0;WB.smk=[];wbSize();WB.s=WB.to-1.15;$('wbgo').style.display='';snd('rail',.4)}
function wbShut(){WB.on=0;WB.snap=null;$('wbgo').style.display='none';$('game').style.cursor='';WB.S.clear()}
function aSetGo(){wbShut();aStart(1,true)}
