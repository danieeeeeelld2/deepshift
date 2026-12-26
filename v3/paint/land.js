// The garden with the post, painted beforehand hour by hour (dawn, morning, noon, evening, dusk) with the painters of world/src/post.js, so that a phone has nothing but pictures to lay down.
// A place is counted from the post: x 0 is its middle, y 0 the line where the path begins. Two shapes: t for an upright phone, w for a wide screen. BOX says what each picture shows.
//   sky_<shape>_<hour>    the sky with its veils and the light of the sun, small, because there is no edge in it
//   land_<shape>_<hour>   hills, hedge, path, bank, fence, bed, hut. Hour 5 ends where the path is cut off
//   earth_<shape>         the earth cut open, under hour 5
//   tree_<hour>           the apple tree behind the fence, on its own, so that it can sway
//   pick_<hour>           the two pickets beside the post, which can jump
(()=>{const W=window.W1,P=W.postKit,{far,hills,hedge,ground,near,row,only,fog,cast,rim,fence,picket,bed,veils}=P,SHD='#4c4a6c';
const BOX=W.BOX={t:[-2.6,-3.2,2.6,4],w:[-8.4,-4.9,8.4,3.2],tree:[-5.1,-4.75,-1,.2],pick:[-.75,-.95,.75,.15],earth_t:[-2.6,.1,2.6,7.4],earth_w:[-8.4,.1,8.4,5.2],sky_t:[-2.6,-5.4,2.6,0],sky_w:[-8.4,-5,8.4,0]},U_={t:100,w:60,tree:70,pick:100};
// everything an hour has at a place of its own is moved along: ax, ay from the old panel (post at 3.95, ground at 3.224) to the new picture
const move=(o,ax,ay)=>{const q=Object.assign({},o),m=L=>L&&L.map(v=>[v[0]+ax,v[1]+ay,...v.slice(2)]);q.sun=o.sun&&m([o.sun])[0];['gSun','hSun','sunL','veils'].forEach(k=>q[k]=m(o[k]));return q},hour=(i,b)=>move(P.hours[i],-b[0]-P.PX,-b[1]-P.GL);
// what throws a shade on the path at an hour: how far to the side, how far to the front, how strong, how soft
const SHD_=[[1.1,.12,.5,1.4],[.3,.13,.42,.9],[.02,.1,.45,.6],[-.6,.12,.45,.9],[-.25,.3,.55,.8]];
const TX=-3.05,TS=1.34;
// the game keeps a tree's picture by its name alone: a picture with another scale needs it painted anew, and before a layer is begun
const warm=()=>{ART.spr.delete('tree0_'+TS);treeSprite(0,TS)};
const apple=(x,y,r,c)=>{cord(SO([x,y-r*.9,x+.012,y-r*1.7]),.018,'#6a4a30');cel(SP([x-r,y-.1*r,x-.75*r,y-.8*r,x-.05*r,y-.72*r,x+.75*r,y-.82*r,x+r,y-.08*r,x+.62*r,y+.86*r,x,y+.8*r,x-.62*r,y+.86*r]),c,{sd:r*.5,lw:.9});fl(EL(x-r*.4,y-r*.35,r*.24,r*.15,-.6),'rgba(255,236,214,.45)')};
const tree=(X,Y,air)=>tf(X,Y,TS,()=>{const s=treeSprite(0,TS),k=1/(K);g.save();g.scale(k,k);blit0(s);g.restore();(APL[0]||[]).forEach(a=>apple(a.x,a.y,a.r*1.05,a.c))});
// the front of the earth under the turf (the game's own ground, with its bands taken for a base): layers with edges of their own, stones as they lie, two roots of the apple tree, crumbs. The turnips in it are alive and drawn by the page
const front=(nm,X0)=>{const [x0,,x1,y1]=BOX[nm],R=mulb(nm==='t'?21:22),w0=X0+x0-1,w1=X0+x1+1,H=y1+.4;
  g.fillStyle=W.lg(0,.84,0,4.2,[[0,'#ad6d45'],[.22,'#9a5c3b'],[.5,'#7f4a32'],[.78,'#623a29'],[1,'#4c2e23']]);g.fillRect(w0,.8,w1-w0,H);
  [[1.34,.3,.1,'#c07e50',.2],[1.86,.46,.14,'#6d3f2b',.26],[2.5,.34,.12,'#a4694a',.16],[3.1,.6,.16,'#452a20',.26]].forEach(([d,t,q,c,a],i)=>{const u=earthWave(w0,w1,1.2,d,41+i*19,.4,q,.5),v=earthWave(w0,w1,1.0,d+t,87+i*11,.4,q*1.4,.5);fl(waveBand(u,v),rgba(c,a))});
  const X=v=>X0+v,ST=[[-2.3,1.72,.07],[-1.62,2.02,.1],[-1.44,2.13,.05],[-.86,1.98,.055],[-.3,1.62,.05],[.2,1.34,.035],[.26,2.2,.09],[.82,2.06,.045],[.98,2.52,.13],[1.24,2.62,.06],[1.86,1.9,.09],[2.2,2.4,.07],[-2.1,2.72,.13],[-1.86,2.86,.06],[-.66,2.86,.12],[-1.2,3.3,.07],[.42,3.12,.08],[1.5,3.3,.12],[-2.3,3.5,.09],[-.2,3.6,.1]];
  if(nm==='w')for(let i=0,n=0;i<400&&n<58;i++){const x=(R()-.5)*(x1-x0),d=1.75+R()*(H-1.9),r=.045+R()*.05+.07*R()*Math.min(1,d/3);if(Math.abs(x)<2.5||ST.some(q=>Math.hypot(q[0]-x,q[1]-d)<q[2]+r+.13))continue;n++;ST.push([x,d,r])}
  tf(X(TX),.55,1,()=>{W.root([.5,.1,.72,.5,.96,.82,1.2,1.3,1.16,1.8],.085,'#8f6644');W.root([.78,.62,.6,1.1,.68,1.7,.5,2.3],.06,'#8f6644');if(nm==='w'){W.root([-.4,.1,-.8,.6,-.9,1.2,-1.4,1.6],.09,'#8f6644');W.root([.1,.1,.1,.9,-.1,1.4,.0,2.2],.1,'#8f6644')}});
  ST.forEach(([x,d,r],i)=>{if(x>x0-.3&&x<x1+.3)soilStone(X(x),d,r,R,['#b3a28c','#a39580','#958878'][(i*5)%3])});
  for(let i=0;i<(x1-x0)*52;i++){const x=R()*(x1-x0)+x0,y=1.0+R()*(H-1.1),r=.009+R()*.018;fl(EL(X(x),y,r*1.5,r,R()*3),R()<.6?'rgba(52,28,18,.34)':'rgba(222,168,120,.26)')}
  g.save();g.globalAlpha*=.4;g.fillStyle=brushPat();g.fillRect(w0,.8,w1-w0,H);g.restore()};
const paint=(nm,i,sky)=>{const b=BOX[(sky?'sky_':'')+nm],[x0,y0,x1,y1]=b,PX=-x0,Y=-y0,ax=PX-P.PX,o=hour(i,b),w=x1-x0,h=y1-y0,last=i===4;
  if(!sky)warm();if(sky){fl(rectP(-1,-1,w+2,h+2),W.lg(0,0,0,Y-.75,o.sky));if(o.veils)veils(o.veils);const [x,y,r,c,a]=o.sun;W.glow(x,y,r,c,a);W.glow(x,y,r*.42,c,a);return}
  let L=far(-ax,Y+.12);W.tint(L,o.far[0],o.far[1]);fog(L,Y-2.4,Y-1.2,o.far[2]||o.far[0],o.far[3]||.5);W.put(L);
  L=hills(P.STX-ax,Y+.28);W.lit(L,o.hAmb||'#ffffff',o.hSun||[]);W.tint(L,o.hill[0],o.hill[1]);fog(L,Y-1.3,Y-.5,o.hill[2]||o.hill[0],o.hill[3]||.45);W.put(L);
  // the light of the sun lies in the air before the hills too, but only where there is something behind it
  {const [x,y,r,c,a]=o.sun,G=W.layer(()=>W.glow(x,y,r*.85,c,a*.45));g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.9;g.drawImage(G,0,0);g.restore()}
  L=hedge(P.STX-ax,Y,o.skip||[36]);W.lit(L,o.gAmb||'#ffffff',o.gSun||[]);W.tint(L,o.hedge[0],o.hedge[1]);if(o.hRim)rim(L,...o.hRim);W.put(L);
  if(o.mist)W.mist(Y-.36,.42,o.mist[0],o.mist[1]*.6,7,9);
  W.earthTo=y1+.4;{const a=40+P.STX-ax,q=SOILT;SOILT=[{x:a+1,y:0,r:0,d(){front(nm,a+PX)}}];try{L=ground(P.STX-ax,Y,last?'none':PX)}finally{SOILT=q}}W.earthTo=0;if(last)only(L,-9,Y+.31);W.lit(L,o.gAmb||'#ffffff',o.gSun||[]);W.put(L);
  // the shades first, all of them as one, then what stands there
  const bend=last?x=>.05*Math.sign(x)*Math.max(0,1-Math.abs(x)/1.6):null,[kx,ky,sa,bl]=SHD_[i],V=[];if(nm==='w')V.push(()=>tree(PX+TX,Y));V.push(()=>bed(PX-2.65,Y));if(nm==='w')V.push(()=>tf(PX+3.07,Y-.02,1.75,W.hutArt));
  // the two pickets beside the post are pictures of their own (they can jump); here only their shade is painted
  const F1=()=>fence(PX,Y,-.3,bend,1),F2=()=>fence(PX,Y,-.3,bend,2);
  cast(row(o,...V,F1,F2),Y+.03,kx,ky,last?'#5a3a5c':SHD,sa,bl);if(nm==='w')V.shift();
  const G=row(o,...V,F1,()=>P.rest(PX,Y,-.3,bend));W.put(G);if(last){g.save();g.globalCompositeOperation='destination-out';fl(rectP(-1,Y+.312,w+2,h+2),'!#000');g.restore()}};
P.rest=(PX,Y,to,bend)=>{const keep=P.FL.concat(P.FR).filter(q=>q[0]!==-.5&&q[0]!==.52);keep.forEach(([x,h,w,l,t,k])=>{if(PX+x<to)return;const b=l+(bend?bend(x):0);picket(PX+x,Y+.03,h,w,b,t,k);nail2(PX+x+b*.6-.012,Y-.355);nail2(PX+x+b*.25+.014,Y-.125)})};
const nail2=(x,y)=>{fl(CIR(x,y,.017),'#4a3b34');fl(CIR(x-.004,y-.005,.006),'#a2917f')};
for(const nm of['t','w']){const [x0,y0,x1,y1]=BOX[nm];for(let i=0;i<5;i++){W.pic('land_'+nm+'_'+(i+1),{w:x1-x0,h:y1-y0,u:U_[nm]},()=>paint(nm,i));const q=BOX['sky_'+nm];W.pic('sky_'+nm+'_'+(i+1),{w:q[2]-q[0],h:q[3]-q[1],u:14},()=>paint(nm,i,1))}}
for(let i=0;i<5;i++){{const b=BOX.tree,o=hour(i,b);W.pic('tree_'+(i+1),{w:b[2]-b[0],h:b[3]-b[1],u:U_.tree},()=>{warm();W.put(near(o,()=>tree(TX-b[0],-b[1])))})}
  {const b=BOX.pick,o=hour(i,b);W.pic('pick_'+(i+1),{w:b[2]-b[0],h:b[3]-b[1],u:U_.pick},()=>W.put(near(o,()=>[P.FL[0],P.FR[0]].forEach(([x,h,w,l,t,k])=>{const X=x-b[0],Y=-b[1],e=i===4?l+.05*Math.sign(x)*Math.max(0,1-Math.abs(x)/1.6):l;picket(X,Y+.03,h,w,e,t,k);nail2(X+e*.6-.012,Y-.355);nail2(X+e*.25+.014,Y-.125)}))))}}
/* ---- the earth cut open. The hole itself is drawn live, a free strip stays for it in the middle ---- */
const EARTH='58,42,36';
const earth=nm=>{const [x0,y0,x1,y1]=BOX['earth_'+nm],w=x1-x0,h=y1-y0,PX=-x0,CY=.31-y0,X=v=>PX+v,D=v=>CY+v,R=mulb(14),E=[];{const q=mulb(5);for(let x=-1;x<=w+1;x+=.13){const d=Math.abs(x-PX);E.push(x,CY-.15*ease(clamp((.78-d)/.6,0,1))+(d<.3?0:(q()-.5)*.03))}}
  const pt=[...E,w+1,h+1,-1,h+1],p=PL(pt,1);p.closePath();p._bb=[-1,CY,w+1,h+1];g.save();g.clip(p);
  g.fillStyle=W.lg(0,CY,0,CY+5.2,[[0,'#8f5836'],[.09,'#7d4a30'],[.24,'#65402e'],[.5,'#513529'],[.8,'#412d25'],[1,'#382822']]);g.fillRect(-1,0,w+2,h+1);
  [[.3,.42,.07,'#a5673f',.32],[.86,.3,.12,'#4f2f22',.34],[1.3,.62,.1,'#74492f',.26],[2.1,.34,.15,'#38241d',.4],[2.62,.5,.12,'#5d3d2f',.24],[3.5,.4,.14,'#33221c',.4],[4.15,.6,.12,'#5a3c2e',.2],[5.2,.45,.14,'#2e1f1a',.4],[6.0,.5,.12,'#4d342a',.2]].forEach(([d,t,q,c,a],i)=>{const u=earthWave(-1,w+1,1.3,D(d),31+i*17,.4,q,.5),v=earthWave(-1,w+1,1.1,D(d+t),77+i*13,.4,q*1.4,.5);fl(waveBand(u,v),rgba(c,a))});
  // the roots of the apple tree come down on the left
  tf(X(TX),D(-.05),1,()=>{[[[.5,.1,.86,.5,1.0,1.0,1.42,1.36,1.5,1.9],.1],[[.86,.62,1.2,.7,1.55,.62,1.86,.8],.055],[[1.02,1.05,.8,1.5,.92,2.0,.7,2.5],.06],[[.1,.1,.2,.8,-.05,1.4,.12,2.1],.12],[[-.4,.1,-.8,.6,-.9,1.2,-1.4,1.6],.1],[[1.36,1.42,1.7,1.5,1.9,1.8],.035]].forEach(([a,r])=>W.root(a,r,'#8a6242'))});
  // what has been lying there for a long time: big things deep, small ones above; the middle stays free
  const free=[],put=(x,d,r)=>{free.push([x,d,r])},ok=(x,d,r)=>Math.abs(x)>.3+r&&free.every(q=>Math.hypot(q[0]-x,q[1]-d)>q[2]+r+.1);
  [[-1.02,.62,.06],[-1.42,.98,.1],[.62,.5,.05],[.8,.6,.035],[1.3,.8,.09],[1.62,.94,.05],[-.62,1.3,.05],[.52,1.55,.12],[1.9,1.7,.15],[1.62,1.86,.06],[-1.75,2.35,.17],[-1.42,2.5,.075],[.75,2.75,.08],[-.72,2.9,.11],[1.35,3.1,.17],[1.68,3.26,.07],[-1.5,3.7,.13],[.55,4.1,.15],[-.6,4.35,.08],[1.75,4.5,.12],[-1.8,4.95,.2],[.85,5.4,.1],[-.75,5.7,.14],[1.5,6.1,.2],[-1.5,6.5,.12]].forEach(([x,d,r],i)=>{put(x,d,r*1.2);soilStone(X(x),D(d),r,R,['#a99a86','#97897b','#8c8075'][(i*5)%3])});
  put(1.12,1.32,.17);tf(X(1.12),D(1.32),.82,()=>soilShell(0,0,2.1));put(-1.28,1.62,.34);tf(X(-1.28),D(1.66),.7,()=>fishBones(0,0,mulb(5)),.35);
  if(nm==='w')for(let i=0;i<260;i++){const x=(R()-.5)*w,d=.4+R()*(h-CY-.7),r=.05+R()*.05+.09*R()*Math.min(1,d/3);if(Math.abs(x)<2.3||!ok(x,d,r*1.3)||x>-4.8&&x<-1.6&&d<2.4)continue;if(free.length>74)break;put(x,d,r*1.3);soilStone(X(x),D(d),r,R,['#a99a86','#97897b','#8c8075'][i%3])}
  for(let i=0;i<w*46;i++){const x=R()*w,y=CY+.08+R()*(h-CY-.1),r=.009+R()*.018;fl(EL(x,y,r*1.5,r,R()*3),R()<.6?'rgba(36,22,16,.38)':'rgba(190,140,100,.25)')}
  g.globalAlpha*=.4;g.fillStyle=brushPat();g.fillRect(-1,0,w+2,h+1);g.restore();
  // deeper down it gets dark: what lies there is only just to be seen
  g.save();g.clip(p);g.fillStyle=W.lg(0,D(1.6),0,D(7),[[0,`!rgba(${EARTH},0)`],[.5,`!rgba(44,31,27,.5)`],[1,`!rgba(28,20,19,.93)`]]);g.fillRect(-1,0,w+2,h+1);g.restore();
  stk(PL(E,1),1.05)};
for(const nm of['t','w']){const b=BOX['earth_'+nm];W.pic('earth_'+nm,{w:b[2]-b[0],h:b[3]-b[1],u:U_[nm]},()=>earth(nm))}
})();1
