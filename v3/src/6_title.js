/* ---- the fall: nine old things that somebody has lost hang in the shaft, one under the other. Each of them does something of its own to him, and only when he has knocked it into place it is a letter. The I is the post, he gets hold of it; the T is a pickaxe, and that one he takes along.
   Counted from the middle of the shaft (x) and from where the word begins (y; the pictures begin a little higher); the pictures come from v3/paint/title.js ---- */
Object.assign(BOX,{title_t:[-7,-1.6,7,21.6],title_w:[-20.5,-1.6,20.5,21.6],title_l:[0,0,11.5,4.6],title_n1:[-2.2,-1.6,2.2,10],title_n2:[-2.2,10,2.2,21.6]});
const TIY=i=>1.27+i*1.885,TIX=i=>i%2?.04:-.03,TIA=[-.05,.04,-.03,.05,0,-.04,0,.03,-.03],TH=17.5,CEL=2.3,TT={ph:'',seen:0},
  // how each of them lies until he comes by
  TI0=[-1.5,-1.62,1.56,1.48,0,-.16,0,0,0],
  tBg=()=>SW/(SH/TH)>13.4?'title_w':'title_t',TPS=()=>[tBg(),'title_l','title_n1','title_n2'],titleOk=()=>TPS().every(ready);
// how large he is drawn (a stretch of the way of its own, seen from nearer)
const SCF=()=>S.st==='fall'?1.47:SZ;
/* what he does on his way down. x, y: his boots (or his seat, when he sits); 'g' he falls freely to the next place, 'o' slower and slower, 'i' faster and faster, 'e' both, 'h' he stays */
const GF=24,C_={D:.17,E:.66,S:1.26,s:1.53,P:1.9,W:2.2,w:2.4,r:2.46,u:2.55,H:3.2,h:3.3,k:3.62,I:3.98},
 PATH=[[0,.1,-1.15,'g'],[C_.D,-.02,.82,'e'],[.36,.3,1.0,'g'],[C_.E,.26,2.52,'e'],[.72,.26,2.6,'g'],[C_.S,-.04,4.4,'h'],[C_.s,-.04,4.4,'g'],[C_.P,-.3,6.35,'g'],[C_.W,-.06,9.16,'o'],[C_.w,-.06,10.12,'h'],[C_.r,-.06,10.12,'i'],[C_.u,-.02,9.0,'g'],[C_.H,.04,10.2,'o'],[C_.h,.04,10.66,'h'],[C_.k,.04,10.66,'g'],[C_.I,.55,13.4,'h'],[9,.55,13.4,'h']],
 pathAt=t=>{let i=0;while(i<PATH.length-2&&t>=PATH[i+1][0])i++;const[a,x0,y0,m]=PATH[i],[b,x1,y1]=PATH[i+1],T=b-a,s=clamp(t-a,0,T),k=s/T;if(m==='h')return[x0,y0];const q=m==='o'?1-(1-k)*(1-k):m==='i'?k*k:ease(k);return[lerp(x0,x1,m==='g'?k:q),m==='g'?y0+((y1-y0)/T-GF*T/2)*s+GF*s*s/2:lerp(y0,y1,q)]};
// a table of poses, joined by a smooth curve that never runs past a key
const kf_=(T,k)=>{const n=T.length-1;if(k<=T[0][0])return T[0][1];if(k>=T[n][0])return T[n][1];let i=0;while(k>T[i+1][0])i++;const[a,A]=T[i],[b,B]=T[i+1],h=b-a,s=(k-a)/h,P=T[i-1],N=T[i+2],m=(x,y)=>x*y<=0?0:2*x*y/(x+y),s2=s*s,s3=s2*s;
  return A.map((v,j)=>{const d=(B[j]-v)/h,p=P?(v-P[1][j])/(a-P[0]):d,q=N?(N[1][j]-B[j])/(N[0]-b):d,m0=m(p,d),m1=m(d,q);return(2*s3-3*s2+1)*v+(s3-2*s2+s)*h*m0+(3*s2-2*s3)*B[j]+(s3-s2)*h*m1})};
// a pose: how far he is turned, leans, his head; near hand, far hand; near boot, far boot (x, how high, turned); sitting, with his legs hanging, beard blown up, squashed
const Q=(r,l,h,n,f,a,b,k=0,d=0,u=0,s=0)=>[r,l,h,...n,...f,...a,...b,k,d,u,s],
 setQ=v=>{ME.rot=v[0];ME.hd=v[2];ME.pose={lean:v[1],hands:[[v[3],v[4]],[v[5],v[6]]],ft:[ftA(v[7],v[8],v[9]),ftA(v[10],v[11],v[12])]};ME.ko=v[13];ME.dang=v[14];ME.bu=v[15];ME.sq=v[16]},
 OUCH=Q(.04,.3,.05,[-.33,-.2],[-.24,-.16],[-.07,.05,.55],[.07,.03,.4],0,0,0,-.16),
 POSF=[[0,Q(-.1,.0,-.1,[-.42,-.82],[.5,-.66],[-.22,.12,.5],[.28,.15,-.4],0,0,1)],[C_.D,Q(0,.3,.1,[-.5,-.5],[.58,-.46],[-.2,0,0],[.25,0,0],0,0,.4,.24)],
  [.3,Q(-.42,-.05,-.05,[-.5,-.62],[.52,-.74],[.02,.12,-.4],[.42,.2,-.7],0,0,.2,-.04)],[.5,Q(-.5,.1,-.1,[-.45,-.6],[.5,-.7],[.3,.2,-.8],[.5,.26,-1],.6,0,.7,0)],[C_.E,Q(-.12,.05,.05,[-.45,-.5],[.52,-.5],[.4,.1,-1],[.5,.1,-1],1,0,.5,.22)],
  [.78,OUCH],[.98,OUCH],[1.14,Q(0,.1,0,[-.5,-.55],[.55,-.5],[.1,.1,-.2],[.3,.12,-.5],.6,.6,.7,-.04)],[C_.S,Q(0,.1,.1,[-.3,-.2],[.5,-.3],[.2,0,0],[.35,0,0],1,1,.1,.26)],[1.36,Q(0,.02,.02,[.1,-.2],[.36,-.17],[.2,0,0],[.35,0,0],1,1,0,0)],
  [C_.s,Q(0,-.06,-.02,[.1,-.2],[.36,-.17],[.2,0,0],[.35,0,0],1,1,0,-.02)],[1.7,Q(-1.05,-.1,.1,[-.2,-.7],[.5,-.7],[.35,.2,-.7],[.5,.25,-.9],1,.4,0,0)],
  [C_.W-.01,Q(-1.42,.3,.1,[.42,-.62],[.56,-.44],[.42,.12,-.5],[.5,.26,-.8],0,0,0,.06)],[C_.w,Q(-1.4,.62,.28,[.46,-.72],[.58,-.52],[.52,.2,-.75],[.56,.4,-1.0],0,0,0,.1)],[C_.r,Q(-1.4,.66,.3,[.46,-.74],[.58,-.54],[.53,.21,-.78],[.57,.42,-1.04],0,0,0,.12)],
  [C_.u+.02,Q(-.7,.1,-.1,[-.2,-.95],[.45,-.9],[-.02,.1,.5],[.1,.08,.4],0,0,0,-.2)],[2.8,Q(.05,.0,-.12,[-.36,-.9],[.48,-.86],[-.14,.1,.5],[.14,.1,.2],0,0,.1,-.08)],[2.98,Q(.1,.12,.0,[-.5,-.62],[.56,-.6],[-.2,.1,.4],[.26,.18,-.5],0,0,.7,0)],
  [C_.H,Q(0,.05,.1,[-.42,-.8],[.5,-.76],[-.04,.04,.35],[.09,.02,.3],0,0,1,-.1)],[C_.h,Q(0,.16,.14,[-.05,-.14],[.24,-.14],[.2,0,0],[.35,0,0],1,1,.4,.3)],[3.44,Q(0,.3,.2,[.04,-.1],[.2,-.12],[.2,0,0],[.35,0,0],1,1,0,.02)],
  [C_.k,Q(.12,.42,.2,[.04,-.1],[.24,-.12],[.2,0,0],[.35,0,0],1,1,0,.04)],[3.8,Q(.5,.2,-.1,[.3,-.7],[.5,-.75],[-.2,.12,.6],[.1,.14,.3],.2,.2,.5,0)],[C_.I,Q(0,.1,.06,[.43,-.38],[.4,-.64],[.22,.19,-.5],[.32,.26,-.3],0,0,0,.14)],[C_.I+.1,Q(0,.12,.04,[.43,-.36],[.4,-.62],[.22,.13,-.5],[.32,.2,-.3],0,0,0,0)]],
 // his face on the way: [from when, face, where he looks]
 FACF=[[0,'wide',[.1,1]],[C_.D,'squint',[.3,1]],[.3,'wide',[.8,-.4]],[C_.E,'squint',[1,0]],[.76,'wide',[1,-.7]],[C_.S,'blink',[1,0]],[1.36,'happy',[1,0]],[1.56,'wide',[-.6,-.8]],[C_.W,'squint',[0,0]],[2.32,'wide',[.4,1]],[C_.u,'wide',[.2,-1]],[2.9,'wide',[.1,1]],[C_.H,'squint',[0,1]],[3.4,'ko',[0,0]],[3.58,'wide',[.6,1]],[C_.I,'squint',[1,0]]];
const fallGo=()=>{go('fall');S.film=1;S.zm=1;BITS.length=DUS.length=LUM.length=0;GAP.on=0;MAL=null;PLE.on=FP.on=CAP.on=AP.st=0;
  Object.assign(TT,{ph:'f',t:0,d:0,z:1,cy:0,L:TIA.map((_,i)=>({r:0,v:0,a:TI0[i],va:0,hit:0,g:0,dk:0})),lamp:0,on:0,la:0,cap:{on:0},py:0,pa:0,pv:0,next:0,hy:0,wl:0,deep:0,W:{k:0,vk:0,d:0,vd:0,free:0},rung:0,RG:[],a8:0,v8:0,oy:0,vo:0,dy:0,dv:0,sh:{h:0,a:0},lx:0,ly:0,ld:0});
  Object.assign(ME,{x:.1,y:-1.15,vy:6.6,face:1,fly:0,kick:0,bu:1,nc:1,cy:0,cv:0,kl:0,pk:0,ar:0,dig:0,ko:0,dang:0,tool:0,ball:-1,rot:0,sq:0,st:'wide',lk:[0,1],hd:0,ln:0,lg:0,trn:null,lau:0,coil:0,shk:0,pose:null,mid:null,top:0,brc:0,wr:0});sfx('swH',.5,.8)};
// he has knocked against one of them: it turns into its place. y: where it was hit
const ring_=(i,v,y)=>{const l=TT.L[i];l.v+=v||0;l.hit=1;crumbs(TIX(i)+rand(-.5,.5),y===undefined?TIY(i)-.5:y,3,.6)},
  tph=p=>{TT.ph=p;TT.t=0;TT.next=0},tat=x=>TT.t>=x&&TT.t-TT.d<x,
  EVF=[[C_.D,()=>{ring_(0,0,.9);sfx('knk',.55,.8);sfx('thud',.35,1.2);shake(.02)}],[C_.E,()=>{sfx('pst',.45,1.5);sfx('knk',.4,1.2);shake(.02)}],[.74,()=>{ring_(1,0,2.6);sfx('hurt',.4,1);sfx('swL',.4,1.1)}],
   [C_.S,()=>{sfx('tock',.6,.8);crumbs(0,4.6,2,.4)}],[C_.s,()=>{ring_(2,0,4.6);sfx('crp',.5,1.2)}],[C_.P,()=>{ring_(3,0,6.6);sfx('knk',.7,1.35);sfx('stomp',.3,1.5);shake(.03);dustAt(-.3,3,.5)}],
   [C_.W,()=>{TT.W.vd=9;sfx('pop',.45,.6);sfx('crp',.5,.8)}],[C_.r,()=>{TT.W.free=1;TT.W.vd=-14;TT.W.vk=6;sfx('swM',.6,1.15);sfx('note',.6,.5)}],
   [C_.H,()=>{TT.rung=1;ring_(5,0,10.2);sfx('brk',.6,1.25);shake(.03);TT.RG=[[-.2,-1],[.2,1]].map(([x,s])=>({x:TIX(5)+x,y:TIY(5)-.43,vx:s*1.7,vy:-2.4+s*.5,a:0,va:s*7}));dustAt(0,3,.5)}],[C_.h,()=>{ring_(5,4,10.7);sfx('thud',.6,1.1);sfx('hurtH',.42,1.05);shake(.035)}],[C_.k,()=>sfx('crp',.45,1.1)]];
/* ---- the worm: until he comes it lies across the way, he falls on it as on a slack rope, it throws him up again, and is so cross about it that it curls up ---- */
const WS=[.5,-.52,.36,-.76,-.02,-.84,-.36,-.68,-.4,-.36,-.12,-.12,.24,.08,.42,.36,.3,.68,-.06,.82,-.42,.76,-.62,.62,-.8,.56],
 wormP=()=>{const W=TT.W,P=[],t=S.T,lv=clamp(W.k,0,1);for(let j=0;j<13;j++){const s=j/12,q=1-Math.pow(Math.abs(2*s-1),1.7),x=lerp(1.04,-.8,s),y=lerp(-.46,.56,s)+q*(.1+W.d)+.03*Math.sin(s*15+1)*(1-Math.min(1,W.d*2)),b=(1-s)*lv;P.push(lerp(x,WS[j*2],W.k)+.02*Math.sin(t*1.7+j*.5)*b,lerp(y,WS[j*2+1],W.k)+.016*Math.sin(t*1.7+j*.5+1)*b)}return P},
 worm=()=>{const W=TT.W,P=wormP(),c='#b97c74',th=lerp(.2,.15,clamp(W.d,0,1));taper(P,th,.13,c,{sd:.05,lw:1.05});const q=sampleSO(P,1),n=q.length/2,at=i=>{const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=q[b*2]-q[a*2],dy=q[b*2+1]-q[a*2+1],l=Math.hypot(dx,dy)||1;return[q[i*2],q[i*2+1],dx/l,dy/l]};
  for(let i=3;i<n-3;i+=2){if(i%4===1)continue;const[x,y,dx,dy]=at(i),w=th*.46*(1-.36*i/n);stk(SO([x-dy*w,y+dx*w,x+dx*.03,y+dy*.03,x+dy*w,y-dx*w]),.45,'#94594f')}
  {const[x,y,dx,dy]=at(Math.round(n*.3));tf(x,y,1,()=>{cel(SP([-.13,-.1,-.07,-.15,.07,-.152,.13,-.1,.145,0,.13,.1,.07,.152,-.07,.15,-.13,.1,-.145,0],.9),'#c79386',{sd:.045,lw:.95});stk(SO([-.05,-.1,-.035,0,-.05,.1]),.45,'#a4695d');stk(SO([.05,-.1,.065,0,.05,.1]),.45,'#a4695d')},Math.atan2(dy,dx))}
  // its eye: round while it is pulled out of shape, narrow and cross afterwards
  const k=clamp(W.k,0,1),big=1-k,[hx,hy,hd,he]=at(Math.round(lerp(4,1,k))),bl=TT.ph==='r'&&(S.T%2.7)<.1;tf(hx,hy,1,()=>{const x=lerp(.0,.02,k),y=lerp(-.02,-.035,k);if(bl)stk(SO([x-.04,y,x,y+.012,x+.04,y]),.9);else fl(EL(x,y,.034+.014*big,.044+.014*big),EYEC);if(k>.4)stk(SO([x-.08,y-.105,x,y-.075,x+.06,y-.095]),.9,'#6e3c34')},lerp(Math.atan2(-he,-hd)*.6,0,k))};
/* ---- the post is stuck a little further down than he left it: the lower end is gone with those who pulled ---- */
const iPost=()=>{tf(0,0,1.28,()=>{g.save();g.beginPath();g.moveTo(-1,-1);g.lineTo(1,-1);[[1,1.22],[.172,1.22],[.13,1.3],[.075,1.25],[.02,1.34],[-.05,1.33],[-.1,1.5],[-.172,1.4],[-1,1.4]].forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.clip();post(0,1.95,1.95,0);g.restore();
   // where it has snapped one sees the bright wood
   g.save();{const b=PL([-.172,1.24,-.172,1.4,-.1,1.5,-.05,1.33,.02,1.34,.075,1.25,.13,1.3,.172,1.22,.172,1.08,.12,1.16,.05,1.13,-.03,1.22,-.09,1.18],1);b.closePath();fl(b,'#c49a66');g.clip(b);[[-.13,1.2,-.115,1.46],[-.06,1.2,-.055,1.36],[.03,1.14,.035,1.36],[.11,1.12,.12,1.3]].forEach(a=>stk(PL(a,1),.5,'#8a6240'))}g.restore();ink(PL([-.172,1.1,-.172,1.4,-.1,1.5,-.05,1.33,.02,1.34,.075,1.25,.13,1.3,.172,1.22,.172,1.0],1),1);bind(0,1.0,.17,TWINE,3)});
   cord(SO([.2,1.33,.31,1.42,.28,1.56,.35,1.7]),.05,'#a58a62');[[.35,1.7,.38,1.77],[.35,1.7,.33,1.78]].forEach(a=>stk(SO(a),.8,'#a58a62'))},
 postAt=()=>[TIX(6),TIY(6)-.94+TT.py],
 drawPost=()=>{const[x,y]=postAt();g.save();g.translate(x,y);g.rotate(TT.pa);putOwn(own('ipost',[-.42,-.2,.5,2.0],iPost));g.restore()};
// four finger tips that come round the far edge of the post
const tipsAt=(x,y)=>{const F=[0,1,2,3].map(i=>RRc(x-.02+.012*Math.abs(i-1.3),y-.13+i*.066,x+.115,y-.072+i*.066,.03));g.lineJoin='round';F.forEach(p=>{g.lineWidth=2*OLW/K;g.strokeStyle=OUT;g.stroke(p)});F.forEach((p,i)=>fl(p,['#6f5036','#6a4c33','#64462f','#5c402b'][i]))},
 // he holds on to it from the right: it stands between him and his near arm
 HUGQ=(n,f,h,l)=>Q(0,l||.12,h,[.43,n],[.4,f],[.22,.13,-.5],[.32,.2,-.3]),
 hugMid=()=>{const k=K;g.save();g.setTransform(TT.M);K=u;drawPost();const[x,y]=postAt();tipsAt(x-.24,ME.y+.1+(ME.pose.hands[1][1])*1.47);K=k;g.restore()};
/* ---- a pickaxe: one piece of iron with an eye in its middle, the handle goes through it. Grip at 0,0, the handle along +x (as in the game) ---- */
const PK_={h:.62,s:1.86,y:.55},cornerP=L=>{const N=[[]];for(const v of L){if(v==='c'){const q=N[N.length-1];N.push(q.slice(-2))}else N[N.length-1].push(v)}N[N.length-1].push(L[0],L[1]);const o=[];N.forEach(q=>{const s=q.length>4?sampleSO(q,1):q;for(const v of s)o.push(v)});const p=PL(o,1);p.closePath();return p};
pickaxe=function(L){const hp=SO([-.15,.006,L*.45,-.014,L+.13,.002]);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.08+OLW*1.5/K;g.stroke(hp);g.strokeStyle='#a4734a';g.lineWidth=.08;g.stroke(hp);g.save();g.strokeStyle='#7f5434';g.lineWidth=.026;g.translate(0,.019);g.stroke(hp);g.restore();stk(SO([L*.05,-.012,L*.3,-.02,L*.55,-.018]),.4,'#8a5c38');stk(SO([L+.13,-.03,L+.1,.0]),.5,'#5e3c22');
  const p=cornerP([L-.125,-.415,L-.02,-.32,L+.05,-.2,L+.06,-.09,'c',L+.092,-.06,L+.092,.06,L+.062,.095,'c',L+.056,.2,L-.0,.31,L-.108,.4,'c',L-.13,.385,L-.128,.372,'c',L-.05,.27,L-.018,.19,L-.02,.1,'c',L-.068,.062,L-.07,-.06,L-.022,-.095,'c',L-.018,-.2,L-.05,-.3]);p._bb=[L-.13,-.42,L+.09,.41];
  cel(p,'#7a838e',{sd:.045,dx:-1,dy:.15,sc:'#565d68',lw:1});g.save();g.clip(p);stk(SO([L-.03,-.29,L+.03,-.19,L+.042,-.1]),.5,'#b9c0c6');stk(SO([L+.04,.12,L+.03,.21,L-.01,.275]),.45,'#a2abb4');
  // its eye, rubbed bright by years of work, and rust where nobody has rubbed
  fl(SP([L-.05,-.055,L-.01,-.07,L+.05,-.05,L+.06,.03,L+.02,.066,L-.045,.05],.8),rgba('#9aa3ac',.6));fl(SP([L-.0,.2,L+.03,.17,L+.02,.24,L-.03,.29,L-.02,.24],.7),rgba('#8f5636',.75));fl(SP([L-.06,-.34,L-.03,-.33,L-.045,-.3,L-.075,-.33],.7),rgba('#8f5636',.7));g.restore();ink(p,1)};
const drawPick=()=>{g.save();g.translate(TIX(8),TIY(8)+TT.dy+TT.oy-.2);g.rotate(TIA[8]+TT.a8);g.translate(0,PK_.y+.2);putOwn(own('ipick',[-.86,-1.6,.86,.42],()=>{g.rotate(-Math.PI/2);tf(0,0,PK_.s,()=>pickaxe(PK_.h))}));g.restore()},
 // where his boots stand on it, and where its handle comes out between them
 STY=TIY(8)-.64-.1,standAt=()=>STY+TT.dy+TT.oy,GRQ=[.0,-.13];
/* on the pickaxe: he stands, finds out what he is standing on, takes hold of it, and pulls */
const L2=[-.235,0,-.1],R2=[.235,0,.1],POST=[[0,Q(0,.36,.12,[-.42,-.42],[.56,-.38],L2,R2,0,0,.3,.3)],[.16,Q(-.05,-.04,-.08,[-.52,-.6],[.56,-.6],L2,R2,0,0,0,-.08)],[.34,Q(.04,.1,.05,[-.5,-.48],[.56,-.46],L2,R2,0,0,0,.02)],[.5,Q(0,.04,.0,[-.44,-.42],[.52,-.42],L2,R2)],[.66,Q(0,.16,.3,[-.36,-.3],[.46,-.3],L2,R2)],[.98,Q(0,.18,.32,[-.36,-.3],[.46,-.3],L2,R2)],
   [1.24,Q(0,1.3,.1,[.02,-.06],[.09,-.1],L2,R2,0,0,0,.1)],[1.34,Q(0,1.3,.08,[.02,-.06],[.09,-.1],L2,R2,0,0,0,.1)],[1.48,Q(0,.86,-.14,[.02,-.075],[.09,-.115],L2,R2,0,0,0,-.05)],[1.66,Q(0,.84,-.12,[.02,-.075],[.09,-.115],L2,R2,0,0,0,-.05)],[1.8,Q(0,1.2,.06,[.02,-.06],[.09,-.1],L2,R2,0,0,0,.1)],[1.92,Q(0,.74,-.22,[.02,-.075],[.09,-.115],L2,R2,0,0,0,-.08)],[2.2,Q(0,.7,-.24,[.02,-.075],[.09,-.115],L2,R2,0,0,0,-.09)]],
  FACT=[[0,'squint',[1,0]],[.2,'wide',[1,.1]],[.52,'open',[1,0]],[.62,'open',[.1,1]],[.76,'wide',[.1,1]],[.98,'happy',[0,0]],[1.36,'squint',[0,0]],[1.68,'open',[0,1]],[1.82,'squint',[0,0]]],
  faceAt=(T,t)=>{let i=0;while(i<T.length-1&&t>=T[i+1][0])i++;ME.st=T[i][1];ME.lk=T[i][2]};
const fallSkip=()=>{tph('o');ME.mid=null;ME.nc=0;ME.ball=-1;ME.rot=0;TT.on=1;TT.t=.7;TT.vo=9;ME.x=TIX(8);TT.cap.on=0;TT.deep=TIY(8);TT.z=1};
const fallStep=dt=>{TT.hy*=Math.exp(-dt*1.6);dt*=1+1.3*TT.hy;TT.d=dt;TT.t+=dt;const t=TT.t,P=TT.ph,h=SH/u;if(S.film>0&&P!=='o')S.film=Math.max(0,S.film-dt/.2);
  for(const l of TT.L){l.g+=((l.on?.62:0)-l.g)*(1-Math.exp(-dt*(l.on?9:5)));if(l.on&&l.g>.3&&!l.pk){l.pk=1;l.g=1.25}if(P!=='r')l.on=0;l.v+=(-110*l.r-5.5*l.v)*dt;l.r+=l.v*dt;if(l.hit){l.va+=(-130*l.a-11*l.va)*dt;l.a+=l.va*dt}l.dk+=(l.dt||0-l.dk)*(1-Math.exp(-dt*5))}
  {const W=TT.W;if(W.free){W.vk+=(-170*(W.k-1)-11*W.vk)*dt;W.k+=W.vk*dt;W.vd+=(-300*W.d-14*W.vd)*dt;W.d+=W.vd*dt}}
  for(const q of TT.RG){q.vy+=14*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt}
  if(P==='f'){const p=pathAt(t);ME.x=p[0];ME.y=p[1];setQ(kf_(POSF,t));faceAt(FACF,t);EVF.forEach(([a,fn])=>{if(tat(a))fn()});
    // backwards off the stool: a ball that strikes the axe on its way round
    const b0=1.68,b1=C_.W-.05;if(t>b0&&t<b1){const k=(t-b0)/(b1-b0);ME.ball=.42;ME.rot=lerp(.86,-5.3,k);ME.pose=null;ME.ko=ME.dang=ME.bu=ME.sq=0}else ME.ball=-1;
    if(!TT.W.free&&t>=C_.W)TT.W.d=ME.y-9.16;if(t>3.7)ME.face=-1;
    if(t>=C_.I){tph('h');ME.mid=hugMid;TT.y0=ME.y;TT.pv=2.4;sfx('stomp',.6,1.2);sfx('knk',.7,.7);sfx('crp',.6);shake(.05);crumbs(-.2,11.8,9,1.3);dustAt(.0,3,.5);TT.cap={on:1,x:.62,y:8.0,vy:4.5,vx:-.5,a:-4.2,va:5,n:0}}}
  else if(P==='h'||P==='r'){let n=-.36,f=-.62,hd=.04,l=.12,y=13.4;
    if(P==='h'){ME.st=t<.16?'squint':t<.3?'blink':'wide';ME.lk=t<.36?[1,.8]:[.3,-1];hd=t<.36?.08:-.2;
      // his cap comes after him: it knocks against the ladder, hops, and there it is again
      const c=TT.cap;if(c.on){c.vy+=17*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt;if(!c.n&&c.y>10.35){c.n=1;c.y=10.35;c.vy=-3.0;const T=.62;c.vx=(ME.x-.03-c.x)/T;c.va=(0-c.a%TAU)/T+0;sfx('tock',.5,1.25);ring_(5,-2.5,10.3)}
        const top=ME.y+.1-1.03*1.47;if(c.n&&c.vy>0&&c.y>top){c.on=0;ME.nc=0;ME.cy=-.05;ME.cv=0;TT.sq=.16;sfx('pop',.45,.7);sfx('tock',.3,.8);TT.la=.2;TT.pv+=1.4}}
      if(TT.la>0){ME.st='blink';if((TT.la-=dt)<=0){TT.la=0;TT.on=1;sfx('tock',.55,1.7);ME.st='open';tph('r')}}}
    else{// there is light, and there is something to read. He has other worries: he looks up to where he came from, takes hold a little higher, and again, and the post is too smooth for that
      TT.L.forEach((q,i)=>{if(tat(.8+i*.095)){q.on=1;snd('note',.62,1,undefined,0,i)}});ME.st=t<.12?'blink':t<1.5?'open':t<1.6?'blink':t<2.38?'open':'wide';ME.lk=t<.5?[1,.2]:t<1.62?[.4,-1]:t<2.38?[.5,-.9]:t<2.62?[1,.1]:[.5,1];hd=t<.5?0:t<2.38?-.22:t<2.62?-.04:.16;
      const s=(a,b)=>ease(clamp((t-a)/(b-a),0,1)),up=.2*s(1.72,1.86)+.2*s(2.1,2.24);f-=.2*s(1.58,1.7)*(1-s(1.72,1.86))+.2*s(1.96,2.08)*(1-s(2.1,2.24));n-=.14*s(1.5,1.6)*(1-s(1.76,1.88))+.14*s(1.9,1.98)*(1-s(2.12,2.24));if(tat(1.74)||tat(2.12)){sfx('crp',.4,1.25);crumbs(.1,11.7,2,.4)}
      y-=up;if(t>2.42){const q=t-2.42;if(tat(2.42))sfx('slid',.42,1.5);y+=.55*q+2.6*q*q}l=.12+.1*s(1.7,1.8)*(1-s(1.86,1.96))+.1*s(2.08,2.18)*(1-s(2.24,2.34))}
    if(TT.sq)TT.sq*=Math.exp(-dt*11);const v=HUGQ(n,f,hd,l);v[16]=(TT.sq||0)+.03*Math.max(0,1-t*4)*(P==='h'?1:0);ME.x+=(.55-ME.x)*Math.min(1,dt*20);ME.y=y;setQ(v);
    if(P==='r'&&(ME.y>13.72)){tph('d');TT.vy=3.4;ring_(7,9,13.6);sfx('knk',.6,1.55);shake(.025)}}
  else if(P==='d'){// past the end of it; the arm of the pipe gives way under his boots and springs back
    ME.mid=null;TT.vy+=(t<.1?4:GF)*dt;ME.y+=TT.vy*dt;ME.x+=(TIX(8)-ME.x)*Math.min(1,dt*7);const k=clamp(t/.14,0,1);setQ(kf_([[0,HUGQ(-.36,-.62,.16)],[1,Q(-.06,.05,.05,[-.45,-.74],[.52,-.7],[-.24,.14,.3],[.28,.16,-.3],0,0,.8)]],k));ME.st='wide';ME.lk=[.2,1];
    if(ME.y>=STY){ME.y=STY;tph('t');TT.dv=2.2;sfx('stomp',.6,1.2);sfx('knk',.6,.8);sfx('crp',.5);shake(.045);ME.cy=-.05;ME.cv=-1.7;ME.face=1;for(const s of[-1,1]){crumbs(s*.7,TIY(8)-.35,5,.7);dustAt(s*.7,3,.6)}}}
  else if(P==='t'){ME.x+=(TIX(8)-ME.x)*Math.min(1,dt*14);setQ(kf_(POST,t));faceAt(FACT,t);const w=t>1.44&&t<1.7||t>1.9;ME.y=standAt()+(w?.008*Math.sin(S.T*95):0);
    // twice he pulls at what he stands on
    if(tat(1.4)||tat(1.86)){sfx('crp',.6,.9);TT.v8+=t<1.6?.9:1.3;TT.dv+=1.1}if(tat(1.46)||tat(1.92)||tat(2.06))for(const s of[-1,1])crumbs(s*.74,TIY(8)-.4,t<1.7?3:5,.7);if(tat(1.5)||tat(1.95))shake(.02);
    if(TT.next&&t>.5&&t<1.2)TT.t=1.2;if(t>2.2){tph('o');sfx('pop',.9,.8);sfx('slid',.45,1.1);for(const s of[-1,1])crumbs(s*.74,TIY(8)-.4,9,1.3);TT.vo=.4;TT.x0=ME.x;shake(.04)}}
  else if(P==='o'){// it comes, and he with it: he rides down on it, and it takes him a moment to notice
    TT.vo+=17*dt;TT.oy+=TT.vo*dt;TT.v8+=(-30*(TT.a8-.09*Math.sin(t*7))-4*TT.v8)*dt;const k=ease(clamp((t-.24)/.2,0,1)),A=POST[POST.length-1][1],B=Q(0,.3,.14,[.02,-.085],[.1,-.125],L2,R2,0,0,.55,-.05);setQ(A.map((v,i)=>lerp(v,B[i],k)));ME.rot=TT.a8*.8;ME.y=standAt();ME.x=TIX(8);ME.st=t<.24?'happy':'wide';ME.lk=[.3,1];
    S.film=clamp((t-.7)/.3,0,1);if(tat(1.2))sfx('stomp',.5,.6);if(t>1.9){TT.seen=1;ME.rot=0;ME.pose=null;ME.mid=null;reset();S.film=1}}
  // the pickaxe gives a little under his weight
  if(P==='t'){TT.dv+=(-190*TT.dy-9*TT.dv)*dt;TT.dy+=TT.dv*dt;TT.v8+=(-120*TT.a8-7*TT.v8)*dt}if(P==='t'||P==='o')TT.a8+=TT.v8*dt;
  // the light of his lamp, and where one looks from: near him while he falls, and far back when there is something to read
  TT.lamp+=((TT.on?1:0)-TT.lamp)*(1-Math.exp(-dt*(TT.on?4.5:9)));TT.wl+=((P==='r'?1:P==='h'?.34:P==='d'?.3:TT.on?.1:0)-TT.wl)*(1-Math.exp(-dt*(P==='d'?3.4:4.5)));
  const dkT=P==='d'||P==='t'||P==='o'?.62:0;TT.L[7].dk+=(dkT-TT.L[7].dk)*(1-Math.exp(-dt*5));
  TT.deep=Math.max(TT.deep,ME.y);const far=P==='r',z1=far?SH/TH/u:1,c1=far?TH/2:P==='t'?TIY(8)+.15:P==='o'?TIY(8)+.7:P==='f'?TT.deep+.1:P==='d'?ME.y+.7:ME.y-.75,r=far?3.6:P==='f'?9:7;TT.z*=Math.exp(Math.log(z1/TT.z)*(1-Math.exp(-dt*r)));const v=h/TT.z/2;TT.cy=clamp(TT.cy+(c1-TT.cy)*(1-Math.exp(-dt*r)),v-1.6,Math.max(v-1.6,21.6-v));
  // the post, and whoever stands down there in the light
  if(P==='h'||P==='r'){TT.pv+=(-240*TT.py-11*TT.pv)*dt;TT.py+=TT.pv*dt;TT.pa=.05*Math.sin(t*11)*Math.exp(-t*3)*(P==='h'?1:0)}
  {const q=TT.sh,to_=P==='r'&&t>1.2||P==='d'?.75:P==='t'?(t<.12?.75:t<.5?.05:t<1.9?1:t<2.05?.8:0):0;q.h+=(to_-q.h)*(1-Math.exp(-dt*(P==='t'&&t<.5||to_===0?16:5)));q.a+=((P==='t'&&t>.5?-.16:0)-q.a)*(1-Math.exp(-dt*5));q.x=P==='t'&&t>=2.05||P==='o'?(q.x||0)+3.2*dt:0}
  if(ME.cy||ME.cv){ME.cv+=15*dt;ME.cy+=ME.cv*dt;if(ME.cy>=0&&ME.cv>0){ME.cv=0;ME.cy=0}}
  for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t<0)continue;b.vy+=(b.g||9)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;if(b.y>22||b.t>2.2)BITS.splice(i,1)}dusStep(dt)};
const letter=(i,dx,dy,r)=>{const m=PICT.title_l.im,q=m.naturalWidth/(CEL*5);g.save();g.translate(TIX(i)+(dx||0),TIY(i)+(dy||0));g.rotate(TIA[i]+(r||0));g.drawImage(m,(i%5)*CEL*q,(i/5|0)*CEL*q,CEL*q,CEL*q,-CEL/2,-CEL/2,CEL,CEL);g.restore()},
  // one of the nine as it hangs there now
  thing=i=>{const l=TT.L[i],q=l.r*.16+l.a;if(i===4){g.save();g.translate(TIX(4),TIY(4));worm();g.restore()}else if(i===8)drawPick();else if(i!==6)letter(i,0,0,q);
    if(i===5){g.save();g.translate(TIX(5),TIY(5));g.rotate(TIA[5]+q);const w='#a98556';if(!TT.rung)cel(RPB([-.34,-.52,.36,-.51,.36,-.34,-.34,-.35],.03,.01,5),w,{sd:.05,lw:1});else{cel(PL([-.33,-.52,-.2,-.5,-.245,-.46,-.15,-.42,-.22,-.38,-.33,-.35],1),w,{sd:.03,lw:.95});cel(PL([.35,-.51,.24,-.5,.29,-.45,.17,-.44,.26,-.38,.35,-.34],1),w,{sd:.03,lw:.95})}g.restore()}};
// whoever stands before the lantern down there throws a shadow up the wall: a pot upside down on the head, ears and a snout under its rim, a turnip under the arm. h: how far it has come up, a: its head turned
const ghost=()=>{const q=TT.sh;if(q.h<.02)return;g.save();g.clip(PL([-.86,16.8,1.0,16.8,1.2,18.5,1.62,21.7,-1.42,21.7,-1.0,18.5]));g.globalCompositeOperation='multiply';g.translate(.02+(q.x||0),22.2-3.45*q.h);const p=new Path2D(),H=new Path2D(),m=new DOMMatrix().translate(0,.75).rotate(q.a*57.3).translate(0,-.75);
  const hole=new Path2D();hole.ellipse(-1.08,-.315,.05,.035,.2,0,TAU,true);
  [RPB([-.34,-.6,.32,-.62,.42,.02,-.44,.02],.07,.0,3),RPB([-.52,-.04,.5,-.04,.5,.08,-.52,.08],.05,.0,4),RPB([-1.2,-.42,-.38,-.24,-.4,-.1,-1.22,-.27],.06,.0,5),hole,EL(-.5,.22,.23,.27,-.3),EL(.47,.2,.17,.22,.3),SP([-.42,.0,.4,.0,.56,.24,.78,.44,.93,.52,.92,.62,.72,.68,.4,.7,.1,.78,-.26,.7,-.46,.4],.8),EL(.94,.53,.075,.065)].forEach(z=>H.addPath(z));p.addPath(H,m);
  [SP([-.68,3.6,-.66,1.7,-.52,1.05,-.22,.6,.26,.6,.5,.95,.64,1.6,.68,3.6],.8),EL(.72,1.5,.33,.3),SP([.6,1.72,.84,1.74,.74,2.05],.6),SP([.66,1.28,.58,1.0,.66,.84,.76,.96,.78,1.28],.8),SP([.76,1.26,.92,.98,1.08,.92,1.06,1.08,.88,1.32],.8)].forEach(z=>p.addPath(z));g.globalAlpha=.62;g.fillStyle='!#8a4a2c';g.fill(p,'nonzero');g.restore()};
// the beam of his lamp, as a kept picture: soft at its sides, and gone after a man's length or two
const beamC=()=>KEEP.beam_||(KEEP.beam_=(()=>{const w=232,h=240,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),m=q.createImageData(w,h);for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){const X=(i+.5)/w*2.9,Y=((j+.5)/h-.5)*3,r=Math.hypot(X,Y),n=Math.atan2(Y,X+.12)/.46,s=Math.max(0,1-n*n),f=Math.max(0,1-r/2.8);m.data[k]=255;m.data[k+1]=lerp(214,190,1-f);m.data[k+2]=lerp(150,116,1-f);m.data[k+3]=255*s*s*Math.pow(f,1.6)}q.putImageData(m,0,0);return c})());
const fallDraw=()=>{g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!titleOk()){g.fillStyle='#180e08';g.fillRect(0,0,SW,SH);return}
  const n=tBg(),b=BOX[n],P=TT.ph,z=TT.z;g.save();g.translate(SW/2+S.sx*u*z,SH/2+S.sy*u*z);g.scale(u*z,u*z);g.translate(0,-TT.cy);TT.M=g.getTransform();for(const k of u*z*dpr>125?[n,'title_n1','title_n2']:[n]){const q=BOX[k];if(q[3]>TT.cy-SH/u/z&&q[1]<TT.cy+SH/u/z)g.drawImage(PICT[k].im,q[0],q[1],q[2]-q[0],q[3]-q[1])}ghost();
  for(let i=0;i<9;i++)if(i!==6)thing(i);
  // what the light of his lamp has touched shines for a moment
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=(TT.L[i].g||0)*(i<7||P==='r'?1:P==='d'?Math.max(0,1-TT.t*9):0);if(i===6||a<.02)continue;g.globalAlpha=Math.min(1,a*(i===4?.2:i===8?.26:.5));thing(i)}g.restore();
  if(!ME.mid)drawPost();
  for(const q of TT.RG){g.save();g.translate(q.x,q.y);g.rotate(q.a);cel(PL(q.vx<0?[-.13,-.08,.12,-.07,.07,-.02,.17,.02,.1,.08,-.13,.08]:[.13,-.08,-.1,-.07,-.05,-.01,-.15,.03,-.08,.08,.13,.08],1),'#a98556',{sd:.03,lw:.95});g.restore()}
  for(const q of BITS){if(q.t<0)continue;g.save();g.globalAlpha=clamp((2.2-q.t)/.5,0,1);putBit(bit('c'+q.i,.09,()=>crumb(0,0,CR_[q.i],0,q.i)),q.x,q.y,q.a);g.restore()}
  manF();
  if(P==='t'&&TT.t>1.24||P==='o'){/* his fists close over the end of the handle */}
  if(TT.cap.on){g.save();g.translate(TT.cap.x,TT.cap.y);g.scale(1.47,1.47);g.rotate(TT.cap.a);g.translate(0,-.1);K=u;MAN.cap();g.restore()}
  // where his lamp is, and which way it shines
  if(TT.lm&&!ME.nc){const I=TT.M.inverse().multiply(TT.lm[0]),[x,y]=[TT.lm[1],TT.lm[2]];TT.lx=I.a*x+I.c*y+I.e;TT.ly=I.b*x+I.d*y+I.f;TT.ld=Math.atan2(I.b,I.a)}
  // how dark it is, worked out small and laid over the picture: day comes in from above, cold dark below it, somebody's lamp from far down, and in between there is only his own
  {const W=SW/u/z,H=SH/u/z,y0=TT.cy-H/2,l=TT.lamp,q=l*(l>.02&&l<.6?.75+.25*Math.sin(S.T*60):1),wl=TT.wl,x=TT.lx,y=TT.ly,D=TT.ld,ux=Math.cos(D),uy=Math.sin(D),nW=72,nH=Math.max(32,Math.round(72*SH/SW)),c=TT.dk||(TT.dk=document.createElement('canvas'));if(c.width!==nW||c.height!==nH){c.width=nW;c.height=nH}
    const d=c.getContext('2d');d.setTransform(nW/W,0,0,nH/H,nW/2,-y0*nH/H);d.globalAlpha=1;d.globalCompositeOperation='source-over';
    const G=d.createLinearGradient(0,0,0,21.6),s=(y,a)=>G.addColorStop(y/21.6,'!'+mix(a,'#fff6ea',wl*.92));s(0,'#f0dccb');s(3.4,'#dcc5b8');s(7,'#b9a8ae');s(11.5,'#a096b0');s(15.4,'#a095ae');s(17.2,'#d6c2bc');s(18.8,'#ffffff');s(21.6,'#ffffff');d.fillStyle=G;d.fillRect(-W/2-1,y0-1,W+2,H+2);
    // at the sides it stays darker
    const W_=Math.max(W/2,3.4),h=d.createLinearGradient(-W_,0,W_,0),e=v=>.5+v/W_/2;[[-W_,'#6a6170'],[-4.2,'#736a77'],[-2.7,'#8a7f87'],[-1.75,'#bdb2b4'],[-1.0,'#ffffff'],[1.1,'#ffffff'],[1.85,'#bdb2b4'],[2.8,'#8a7f87'],[4.3,'#736a77'],[W_,'#6a6170']].filter(([v])=>Math.abs(v)<=W_).forEach(([v,k])=>h.addColorStop(clamp(e(v),0,1),'!'+k));d.globalCompositeOperation='multiply';d.fillStyle=h;d.fillRect(-W/2-1,y0-1,W+2,H+2);
    // round him it is a little lighter; the rest goes where he looks
    const R0=(x,y,r,a)=>{const R=d.createRadialGradient(x,y,0,x,y,r);R.addColorStop(0,`!rgba(255,238,210,${a})`);R.addColorStop(.35,`!rgba(255,230,198,${.8*a})`);R.addColorStop(.7,`!rgba(240,208,176,${.34*a})`);R.addColorStop(1,'!rgba(230,196,170,0)');d.fillStyle=R;d.fillRect(x-r,y-r,2*r,2*r)};
    if(!TT.on||q<.9){d.globalCompositeOperation='lighten';const X=ME.x,Y=ME.y-.75,r=2.5,R=d.createRadialGradient(X,Y,0,X,Y,r),a=(1-q)*.9;R.addColorStop(0,`!rgba(236,216,206,${a})`);R.addColorStop(.45,`!rgba(222,202,200,${.8*a})`);R.addColorStop(1,'!rgba(190,176,190,0)');d.fillStyle=R;d.fillRect(X-r,Y-r,2*r,2*r)}
    if(q>.02){d.globalCompositeOperation='lighten';R0(x-.1*ux,y+.35,1.9,.94*q);[[.7,1.3,.8],[1.6,1.7,.62],[2.7,2.1,.36]].forEach(([w,r,a])=>R0(x+ux*w,y+uy*w,r,a*q))}
    g.save();g.imageSmoothingQuality='high';g.globalCompositeOperation='multiply';g.drawImage(c,-W/2,y0,W,H);
    g.globalCompositeOperation='screen';if(y0+H>17.6){const A=g.createLinearGradient(0,17.6,0,21.6);A.addColorStop(0,'!rgba(255,150,60,0)');A.addColorStop(1,'!rgba(255,160,70,.2)');g.fillStyle=A;g.fillRect(-W/2-1,17.6,W+2,4.2)}
    if(q>.02){const R=g.createRadialGradient(x+.05*ux,y+.05*uy,0,x+.05*ux,y+.05*uy,.5);R.addColorStop(0,`!rgba(255,226,160,${.62*q})`);R.addColorStop(.35,`!rgba(255,200,124,${.2*q})`);R.addColorStop(1,'!rgba(255,176,100,0)');g.fillStyle=R;g.fillRect(x-.6,y-.6,1.2,1.2);
      // the beam: soft at its sides, and gone after a man's length or two
      g.globalAlpha=.5*q;g.translate(x,y);g.rotate(D);g.drawImage(beamC(),0,-1.5,2.9,3)}g.restore()}
  g.restore();if(S.film>0){g.fillStyle=`rgba(24,14,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}};
