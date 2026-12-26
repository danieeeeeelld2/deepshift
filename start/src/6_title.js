/* ---- the fall: old things that somebody has lost hang in the shaft, one under the other. Each of them does something of its own to him, and only when he has knocked it into place it is a letter. The I is he himself: he lands on the pipe and doesn't dare to move, stiff as the post he has just been hitting. The T is a pickaxe, and that one he takes along.
   Counted from the middle of the shaft (x) and from where the word begins (y; the pictures begin a little higher); the pictures come from start/paint/title.js, the walls stand in 0_walls.js ---- */
Object.assign(BOX,{title_t:[-7,-1.6,7,21.6],title_w:[-20.5,-1.6,20.5,21.6],title_l:[0,0,11.5,4.6],title_n1:[-2.2,-1.6,2.2,10],title_n2:[-2.2,10,2.2,21.6]});
const TIY=i=>1.27+i*1.885,TIX=i=>[-.03,-.05,-.03,.04,-.02,.04,.02,.04,-.03][i],TIA=[-.05,.03,-.03,.05,0,-.04,0,.03,-.03],TH=17.9,TC=8.72,CEL=2.3,TT={ph:'',seen:0},
  // how each of them lies until he comes by
  TI0=[-1.5,-.5,1.56,1.48-TAU,0,-.16,0,0,0],
  tBg=()=>SW/(SH/TH)>13.4?'title_w':'title_t',TPS=()=>[tBg(),'title_l','title_n1','title_n2'],titleOk=()=>TPS().every(ready);
// how large he is drawn (a stretch of the way of its own, seen from nearer)
const SCF=()=>S.st==='fall'?1.47:S.st==='gal'?GSC:SZ;
/* what he does on his way down. x, y: his boots (or his seat, when he sits); 'g' he falls freely to the next place, 'o' slower and slower, 'i' faster and faster, 'e' both, 'h' he stays.
   D, d: on the half wheel, off it; E, e: hung up on a peg by his collar, off it; S, s: he sits, the stool tips; P: past the axe; W, w, r, u: on the worm, deepest, thrown, off it; H: through a rung; h, k: astride the next one, off it; I: on the pipe */
const GF=24,C_={D:.16,d:.5,E:.9,e:1.3,S:1.55,s:1.86,P:2.1,W:2.46,w:2.66,r:2.72,u:2.81,H:3.42,h:3.52,k:3.9,I:4.22},
 PATH=[[0,.1,-1.15,'g'],[C_.D,-.02,.8,'h'],[C_.d,.3,.95,'g'],[C_.E,.5,4.1,'h'],[C_.e,.5,4.06,'g'],[C_.S,-.04,4.68,'h'],[C_.s,-.04,4.68,'g'],[C_.P,-.2,6.35,'g'],[C_.W,-.06,9.16,'o'],[C_.w,-.06,10.12,'h'],[C_.r,-.06,10.12,'i'],[C_.u,-.02,9.0,'g'],[C_.H,.04,10.2,'o'],[C_.h,.04,10.66,'h'],[C_.k,.12,10.7,'g'],[C_.I,-.1,13.5,'h'],[9,-.1,13.5,'h']],
 pathAt=t=>{let i=0;while(i<PATH.length-2&&t>=PATH[i+1][0])i++;const[a,x0,y0,m]=PATH[i],[b,x1,y1]=PATH[i+1],T=b-a,s=clamp(t-a,0,T),k=s/T;if(m==='h')return[x0,y0];const q=m==='o'?1-(1-k)*(1-k):m==='i'?k*k:ease(k);return[lerp(x0,x1,m==='g'?k:q),m==='g'?y0+((y1-y0)/T-GF*T/2)*s+GF*s*s/2:lerp(y0,y1,q)]};
// a table of poses, joined by a smooth curve that never runs past a key
const kf_=(T,k)=>{const n=T.length-1;if(k<=T[0][0])return T[0][1].slice();if(k>=T[n][0])return T[n][1].slice();let i=0;while(k>T[i+1][0])i++;const[a,A]=T[i],[b,B]=T[i+1],h=b-a,s=(k-a)/h,P=T[i-1],N=T[i+2],m=(x,y)=>x*y<=0?0:2*x*y/(x+y),s2=s*s,s3=s2*s;
  return A.map((v,j)=>{const d=(B[j]-v)/h,p=P?(v-P[1][j])/(a-P[0]):d,q=N?(N[1][j]-B[j])/(N[0]-b):d,m0=m(p,d),m1=m(d,q);return(2*s3-3*s2+1)*v+(s3-2*s2+s)*h*m0+(3*s2-2*s3)*B[j]+(s3-s2)*h*m1})};
// a pose: how far he is turned, leans, his head; near hand, far hand; near boot, far boot (x, how high, turned); sitting, with his legs hanging, beard blown up, squashed
const Q=(r,l,h,n,f,a,b,k=0,d=0,u=0,s=0)=>[r,l,h,...n,...f,...a,...b,k,d,u,s],
 setQ=v=>{ME.rot=v[0];ME.hd=v[2];ME.pose={lean:v[1],hands:[[v[3],v[4]],[v[5],v[6]]],ft:[ftA(v[7],v[8],v[9]),ftA(v[10],v[11],v[12])]};ME.ko=v[13];ME.dang=v[14];ME.bu=v[15];ME.sq=v[16]},
 STIFF=Q(0,-.02,-.05,[-.4,-.12],[.43,-.11],[-.075,0,0],[.085,0,0],0,0,0,-.05),
 POSF=[[0,Q(-.1,.0,-.1,[-.42,-.82],[.5,-.66],[-.22,.12,.5],[.28,.15,-.4],0,0,1)],[C_.D,Q(0,.24,.1,[-.5,-.5],[.58,-.46],[-.16,.06,0],[.2,.06,0],0,0,.4,.1)],[.26,Q(0,.06,.02,[-.52,-.6],[.58,-.56],[-.14,0,0],[.18,0,0],0,0,.1,0)],[C_.d,Q(.12,.02,.0,[-.52,-.66],[.56,-.62],[-.14,0,0],[.18,0,0],0,0,.2,0)],
  [.7,Q(-.12,.05,-.1,[-.48,-.72],[.54,-.7],[-.1,.12,.5],[.2,.1,-.3],0,0,.8,0)],[C_.E,Q(.0,.1,.12,[-.46,-.62],[.54,-.6],[-.02,.06,.4],[.14,.03,.5],0,0,.5,-.1)],
  // he hangs there like a coat: his collar up at his ears, his arms standing out, his boots feeling for the ground
  [1.0,Q(.02,.16,.2,[-.44,-.36],[.54,-.36],[-.06,.02,.6],[.1,.0,.55],0,0,.1,-.12)],[1.14,Q(-.03,.12,.16,[-.43,-.4],[.53,-.4],[-.13,.04,.5],[.17,.03,.35],0,0,0,-.07)],[C_.e,Q(.03,.14,.2,[-.44,-.38],[.54,-.38],[-.02,.03,.6],[.06,.05,.5],0,0,0,-.09)],
  [1.42,Q(-.05,.1,0,[-.46,-.6],[.54,-.56],[.05,.08,-.1],[.25,.1,-.4],.5,.5,.6,-.02)],[C_.S,Q(0,.1,.1,[-.3,-.2],[.5,-.3],[.2,0,0],[.35,0,0],1,1,.1,.14)],[1.65,Q(0,.02,.02,[.1,-.2],[.36,-.17],[.2,0,0],[.35,0,0],1,1,0,0)],
  [C_.s,Q(0,-.06,-.02,[.1,-.2],[.36,-.17],[.2,0,0],[.35,0,0],1,1,0,-.02)],
  // the stool goes, and he goes over backwards, his boots last
  [2.0,Q(-.55,.1,.1,[-.4,-.5],[.56,-.6],[.3,.1,-.5],[.45,.16,-.8],.8,.3,.1,0)],[C_.P+.04,Q(-1.05,.2,.05,[-.42,-.78],[.58,-.5],[.42,.16,-.7],[.52,.3,-1.0],.25,.1,.2,0)],
  [C_.W-.01,Q(-1.42,.3,.1,[-.42,-.8],[.59,-.44],[.42,.12,-.5],[.5,.26,-.8],0,0,0,.06)],[C_.w,Q(-1.4,.62,.28,[-.4,-.82],[.6,-.42],[.52,.2,-.75],[.56,.4,-1.0],0,0,0,.08)],[C_.r,Q(-1.4,.66,.3,[-.4,-.82],[.6,-.42],[.53,.21,-.78],[.57,.42,-1.04],0,0,0,.1)],
  [C_.u+.02,Q(-.7,.1,-.1,[-.44,-.8],[.52,-.74],[-.02,.1,.5],[.1,.08,.4],0,0,0,-.16)],[3.03,Q(.05,.0,-.12,[-.46,-.76],[.52,-.74],[-.14,.1,.5],[.14,.1,.2],0,0,.1,-.06)],[3.2,Q(.1,.12,.0,[-.5,-.62],[.56,-.6],[-.2,.1,.4],[.26,.18,-.5],0,0,.7,0)],
  [C_.H,Q(0,.05,.1,[-.45,-.74],[.52,-.72],[-.04,.04,.35],[.09,.02,.3],0,0,1,-.08)],[C_.h,Q(0,.16,.14,[-.05,-.14],[.24,-.14],[.2,0,0],[.35,0,0],1,1,.4,.18)],[3.66,Q(0,.3,.2,[.04,-.1],[.2,-.12],[.2,0,0],[.35,0,0],1,1,0,.02)],
  [C_.k-.06,Q(.16,.3,.1,[-.1,-.2],[.36,-.24],[.2,0,0],[.35,0,0],1,1,0,.0)],[4.02,Q(.2,.05,-.05,[-.44,-.6],[.54,-.6],[-.06,.14,.5],[.16,.1,.1],.2,.2,.5,-.04)],[C_.I,Q(0,.16,.1,[-.44,-.4],[.52,-.4],[-.13,.09,0],[.15,.09,0],0,0,.3,.12)]],
 // his face on the way: [from when, face, where he looks]
 FACF=[[0,'wide',[.1,1]],[C_.D,'squint',[.3,1]],[.24,'wide',[.2,1]],[C_.d,'wide',[.6,.8]],[C_.E,'squint',[.6,.4]],[1.0,'open',[-.7,.1]],[1.17,'open',[.6,1]],[C_.e,'wide',[.2,1]],[C_.S,'blink',[1,0]],[1.65,'happy',[1,0]],[1.88,'wide',[-.6,-.8]],[C_.W,'squint',[0,0]],[2.58,'wide',[.4,1]],[C_.u,'wide',[.2,-1]],[3.1,'wide',[.1,1]],[C_.H,'squint',[0,1]],[3.62,'ko',[0,0]],[3.8,'wide',[.6,1]],[C_.I,'squint',[1,0]]];
// links for a look at one place, everything goes on from there: start/?go=fall, ?go=gallery (he lands), ?go=lift (the wall comes down at once, and soon after it the lift), ?go=house (out of the dark into the game)
const GOQ=window.OPAT||(/[?&]go=(fall|gallery|lift|house)\b/.exec(location.search)||[])[1],ONLYF=()=>{if(!GOQ)return;S.day=4;if(GOQ==='fall'){fallGo();TT.seen=0;return}galNew();galGo(0);if(GOQ==='house')S.film=1};
// (it is dark for a moment: what the garden has needed is given back to the phone)
const fallGo=()=>{go('fall');for(const O of[KEEP,POOL])for(const k in O){O[k].width=1;delete O[k]}for(const k in PICT)if(!TPS().includes(k)&&!GPS.includes(k))letGo(k);S.film=1;S.zm=1;BITS.length=DUS.length=LUM.length=0;GAP.on=0;MAL=null;PLE.on=FP.on=CAP.on=AP.st=0;
  Object.assign(TT,{ph:'f',t:0,d:0,z:1,cy:0,L:TIA.map((_,i)=>({r:0,v:0,a:TI0[i],va:0,to:0,hit:0,g:0})),lamp:0,on:0,la:0,cap:{on:0},next:0,hy:0,wl:0,fy:99,day:.5,deep:0,W:{k:0,vk:0,d:0,vd:0,free:0,up:0},rung:0,RG:[],a8:0,v8:0,oy:0,vo:0,dy:0,dv:0,sh:{h:0,a:0,x:0},lx:0,ly:0,ld:0,ug:0,n:0,tg:0,au:0});
  Object.assign(ME,{x:.1,y:-1.15,vy:6.6,face:1,fly:0,kick:0,bu:1,nc:1,cy:0,cv:0,kl:0,pk:0,ar:0,dig:0,ko:0,dang:0,tool:0,ball:-1,rot:0,sq:0,st:'wide',lk:[0,1],hd:0,ln:0,lg:0,trn:null,lau:0,coil:0,shk:0,pose:null,top:0,brc:0,wr:0});sfx('swH',.5,.8)};
// he has knocked against one of them: it turns into its place. y: where it was hit
const ring_=(i,v,y)=>{const l=TT.L[i];l.v+=v||0;l.hit=1;crumbs(TIX(i)+rand(-.5,.5),y===undefined?TIY(i)-.5:y,3,.6)},
  tph=p=>{TT.ph=p;TT.t=0;TT.next=0},tat=x=>TT.t>=x&&TT.t-TT.d<x,
  EVF=[[C_.D,()=>{sfx('knk',.55,.8);sfx('thud',.3,1.3);shake(.016);crumbs(0,1.0,2,.4)}],[.3,()=>sfx('tock',.4,.8)],[.41,()=>sfx('tock',.45,.95)],[C_.d,()=>{ring_(0,0,.9);TT.L[0].va=9;sfx('knk',.5,1.05);sfx('swL',.4,1.1)}],
   [C_.E,()=>{ring_(1,0,2.9);TT.L[1].va=5;sfx('crp',.5,1.3);sfx('knk',.45,1.3);shake(.014)}],[C_.e,()=>{TT.L[1].va=-10;sfx('pst',.45,1.7);sfx('pop',.4,1.3)}],
   [C_.S,()=>{sfx('tock',.6,.8);crumbs(0,4.9,2,.4)}],[C_.s,()=>{ring_(2,0,4.8);sfx('crp',.5,1.2)}],[C_.P,()=>{ring_(3,0,6.6);sfx('anv',.24,1.25);sfx('knk',.5,1.35);shake(.024);dustAt(-.3,3,.5)}],
   [C_.W,()=>{TT.W.up=1;TT.W.vd=9;sfx('pop',.45,.6);sfx('crp',.5,.8)}],[C_.r,()=>{TT.W.free=1;TT.W.vd=-14;TT.W.vk=6;sfx('swM',.6,1.15);sfx('note',.6,.5)}],
   [C_.H,()=>{TT.rung=1;ring_(5,0,10.2);sfx('brk',.6,1.25);shake(.03);TT.RG=[[-.2,-1],[.2,1]].map(([x,s])=>({x:TIX(5)+x,y:TIY(5)-.43,vx:s*1.5,vy:-2.2+s*.5,a:0,va:s*7,s}));dustAt(0,3,.5)}],[C_.h,()=>{ring_(5,3,10.7);sfx('thud',.6,1.1);sfx('hurtH',.42,1.05);shake(.03)}],
   // the ladder has had enough and leans over
   [3.76,()=>{TT.L[5].to=.42;sfx('crp',.5,1.05)}],[C_.k,()=>{TT.L[5].to=0;sfx('swL',.35,1.1)}]];
/* ---- the worm: until he comes it lies across the way, he falls on it as on a slack rope, it throws him up again, and is so cross about it that it curls up ---- */
const WS=[.5,-.52,.36,-.76,-.02,-.84,-.36,-.68,-.4,-.36,-.12,-.12,.24,.08,.42,.36,.3,.68,-.06,.82,-.42,.76,-.62,.62,-.8,.56],
 wormP=()=>{const W=TT.W,P=[],t=S.T,lv=clamp(W.k,0,1);for(let j=0;j<13;j++){const s=j/12,q=1-Math.pow(Math.abs(2*s-1),1.7),x=lerp(1.04,-.8,s),y=lerp(-.46,.56,s)+q*(.1+W.d)+(W.up?0:.05*Math.sin(s*9-t*2.2)*q+.09*Math.max(0,Math.sin(t*1.9))*Math.max(0,s*3-2)),b=(1-s)*lv;P.push(lerp(x,WS[j*2],W.k)+.02*Math.sin(t*1.7+j*.5)*b,lerp(y,WS[j*2+1],W.k)+.016*Math.sin(t*1.7+j*.5+1)*b)}return P},
 worm=()=>{const W=TT.W,P=wormP(),c='#b97c74',th=lerp(.2,.15,clamp(W.d,0,1));taper(P,th,.13,c,{sd:.05,lw:1.05});const q=sampleSO(P,1),n=q.length/2,at=i=>{const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=q[b*2]-q[a*2],dy=q[b*2+1]-q[a*2+1],l=Math.hypot(dx,dy)||1;return[q[i*2],q[i*2+1],dx/l,dy/l]};
  for(let i=3;i<n-3;i+=2){if(i%4===1)continue;const[x,y,dx,dy]=at(i),w=th*.46*(1-.36*i/n);stk(SO([x-dy*w,y+dx*w,x+dx*.03,y+dy*.03,x+dy*w,y-dx*w]),.45,'#94594f')}
  {const[x,y,dx,dy]=at(Math.round(n*.3));tf(x,y,1,()=>{cel(SP([-.13,-.1,-.07,-.15,.07,-.152,.13,-.1,.145,0,.13,.1,.07,.152,-.07,.15,-.13,.1,-.145,0],.9),'#c08a7c',{sd:.045,lw:.95});},Math.atan2(dy,dx))}
  // its eye: round while it is pulled out of shape, narrow and cross afterwards
  const k=clamp(W.k,0,1),big=1-k,[hx,hy,hd,he]=at(Math.round(lerp(4,1,k))),bl=!W.up||TT.ph==='r'&&(S.T%2.7)<.1;tf(hx,hy,1,()=>{const x=lerp(.0,.02,k),y=lerp(-.02,-.035,k);if(bl)stk(SO([x-.055,y-.012,x,y+.022,x+.055,y-.008]),1);else fl(EL(x,y,.034+.014*big,.044+.014*big),EYEC);if(k>.4)stk(SO([x-.08,y-.105,x,y-.075,x+.06,y-.095]),.9,'#6e3c34')},lerp(Math.atan2(-he,-hd)*.6,0,k))};
/* ---- a pickaxe: one piece of iron with an eye in its middle, the handle goes through it. Grip at 0,0, the handle along +x (as in the game) ---- */
const PK_={h:.62,s:1.86,y:.55},cornerP=L=>{const N=[[]];for(const v of L){if(v==='c'){const q=N[N.length-1];N.push(q.slice(-2))}else N[N.length-1].push(v)}N[N.length-1].push(L[0],L[1]);const o=[];N.forEach(q=>{const s=q.length>4?sampleSO(q,1):q;for(const v of s)o.push(v)});const p=PL(o,1);p.closePath();return p};
pickaxe=function(L){const hp=SO([-.15,.006,L*.45,-.014,L+.13,.002]);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.08+OLW*1.5/K;g.stroke(hp);g.strokeStyle='#a4734a';g.lineWidth=.08;g.stroke(hp);g.save();g.strokeStyle='#7f5434';g.lineWidth=.026;g.translate(0,.019);g.stroke(hp);g.restore();stk(SO([L*.05,-.012,L*.3,-.02,L*.55,-.018]),.4,'#8a5c38');stk(SO([L+.13,-.03,L+.1,.0]),.5,'#5e3c22');
  const p=cornerP([L-.125,-.415,L-.02,-.32,L+.05,-.2,L+.06,-.09,'c',L+.092,-.06,L+.092,.06,L+.062,.095,'c',L+.056,.2,L-.0,.31,L-.108,.4,'c',L-.13,.385,L-.128,.372,'c',L-.05,.27,L-.018,.19,L-.02,.1,'c',L-.068,.062,L-.07,-.06,L-.022,-.095,'c',L-.018,-.2,L-.05,-.3]);p._bb=[L-.13,-.42,L+.09,.41];
  cel(p,'#7a838e',{sd:.045,dx:-1,dy:.15,sc:'#565d68',lw:1});g.save();g.clip(p);stk(SO([L-.03,-.29,L+.03,-.19,L+.042,-.1]),.5,'#b9c0c6');stk(SO([L+.04,.12,L+.03,.21,L-.01,.275]),.45,'#a2abb4');
  // its eye, rubbed bright by years of work, and rust where nobody has rubbed
  fl(SP([L-.05,-.055,L-.01,-.07,L+.05,-.05,L+.06,.03,L+.02,.066,L-.045,.05],.8),rgba('#9aa3ac',.6));fl(SP([L-.0,.2,L+.03,.17,L+.02,.24,L-.03,.29,L-.02,.24],.7),rgba('#8f5636',.75));fl(SP([L-.06,-.34,L-.03,-.33,L-.045,-.3,L-.075,-.33],.7),rgba('#8f5636',.7));g.restore();ink(p,1)};
const drawPick=()=>{g.save();g.translate(TIX(8),TIY(8)+TT.dy+TT.oy-.2);g.rotate(TIA[8]+TT.a8);g.translate(0,PK_.y+.2);putOwn(own('ipick',[-.86,-1.6,.86,.42],()=>{g.rotate(-Math.PI/2);tf(0,0,PK_.s,()=>pickaxe(PK_.h))}));g.restore()},
 // where his boots stand on it, and where its handle comes out between them
 STY=TIY(8)-.64-.1,standAt=()=>STY+TT.dy+TT.oy;
/* on the pickaxe. He finds his balance; there is a light down there, and in the light somebody stands and looks up. Whoever it is, they are gone at once. He grins, and takes hold of the very thing he is standing on; and from here on he does what the finger says: a touch is a pull. If nobody touches, he pulls by himself after a while */
const L2=[-.235,0,-.1],R2=[.235,0,.1],TPL=1.62,
  // a point of the shaft as a place for a hand
  inF=(wx,wy,L)=>{const z=SCF(),x=(wx-ME.x)/z,y=(wy-.1-ME.y)/z+.22,r=L,c=Math.cos(r),n=Math.sin(r);return[x*c+y*n,-x*n+y*c-.14]},
  // d: how deep he squats, his boots stay where they are
  sqt=(v,d)=>{const w=v.slice();for(const i of[8,11])w[i]+=d;return w},
  POST=[[0,Q(0,.26,.1,[-.44,-.46],[.56,-.42],L2,R2,0,0,.2,.1)],[.15,Q(-.05,-.04,-.08,[-.52,-.62],[.56,-.6],L2,R2,0,0,0,-.06)],[.32,Q(.04,.08,.04,[-.5,-.46],[.56,-.44],L2,R2)],[.5,Q(-.01,.05,.12,[-.46,-.4],[.54,-.4],L2,R2)],[.72,Q(0,.3,.36,[-.4,-.36],[.5,-.36],L2,R2)],[1.14,Q(0,.36,.4,[-.4,-.36],[.5,-.36],L2,R2)],
   [1.22,Q(-.03,.2,.2,[-.46,-.5],[.54,-.46],L2,R2,0,0,0,-.05)],[1.34,Q(0,.08,-.02,[-.36,-.16],[.46,-.18],L2,R2)],[1.5,Q(0,.1,-.04,[-.34,-.14],[.44,-.16],L2,R2,0,0,0,-.02)]],SQD=[[0,[.1]],[.16,[0]],[.3,[.03]],[1.5,[0]]],
  FACT=[[0,'squint',[1,0]],[.18,'wide',[1,.2]],[.46,'open',[.3,1]],[.74,'wide',[.2,1]],[1.24,'wide',[.9,.7]],[1.33,'happy',[0,0]],[1.56,'open',[.3,1]]],
  faceAt=(T,t)=>{let i=0;while(i<T.length-1&&t>=T[i+1][0])i++;ME.st=T[i][1];ME.lk=T[i][2]},
  // he has it with both hands. k: 0 he takes breath, 1 he pulls
  gripQ=(k,d)=>{const L=lerp(.66,.46,k),Y=standAt()+.08,X=TIX(8),a=inF(X+.3,Y,L),b=inF(X+.5,Y,L);return sqt(Q(0,L,lerp(.14,-.16,k),a,b,L2,R2,0,0,0,-.05*k),d)},
  tug=()=>{if(TT.n>2)return;if(TT.n<2||galOk()&&hBuild(99))TT.n++;TT.tt=0;TT.au=0;const n=TT.n;sfx('crp',.6,.85+.12*n);sfx('knk',.26+.08*n,1.5);TT.dv-=1.1+.35*n;TT.v8+=(n%2?-1:1)*(.7+.3*n);shake(.008*n);for(const s of[-1,1])crumbs(s*.72,TIY(8)-.38,1+2*n,.6);if(n>2)TT.off=.16};
// a finger comes down while he is on his way: everything goes a little faster; on the pickaxe it pulls. Whoever has seen it before gets down at once
const fallTap=()=>{if(TT.ph==='t'&&TT.t>TPL-.12){TT.own=1;tug();return}TT.next=1;TT.hy=Math.min(1.4,TT.hy+.6);if(TT.seen&&TT.ph!=='o'&&S.film<=0&&galOk())fallSkip()},
 fallSkip=()=>{tph('o');ME.nc=0;ME.ball=-1;ME.rot=0;TT.on=1;TT.t=.42;TT.vo=9;ME.x=TIX(8);TT.cap.on=0;TT.deep=TIY(8);TT.z=1;TT.sh.h=0;TT.off=0};
const LITT=i=>.84+i*.09,// when the light has reached the letter i
 // what each of them says to it, besides a string of the harp: wood, wood, a stool, an axe, the worm, a ladder, himself, a pipe, a pickaxe
 SAYS=[['knk',.3,.75],['tock',.34,.95],['tock',.36,1.2],['anv',.12,1.5],['pop',.24,1.4],['knk',.26,1.15],0,['anv',.14,.8],['anv',.13,1.15]];
const fallStep=dt=>{TT.hy*=Math.exp(-dt*1.6);dt*=1+1.3*TT.hy;if(TT.ph==='t'&&TT.t<TPL)dt*=1.25;TT.d=dt;TT.t+=dt;const t=TT.t,P=TT.ph,h=SH/u,ss=(a,b)=>ease(clamp((t-a)/(b-a),0,1));if(S.film>0&&P!=='o')S.film=Math.max(0,S.film-dt/.2);
  TT.L.forEach((l,i)=>{l.g+=((l.on?.62:0)-l.g)*(1-Math.exp(-dt*(l.on?9:5)));if(l.on&&l.g>.3&&!l.pk){l.pk=1;l.g=1.25}if(P!=='r')l.on=0;l.v+=(-110*l.r-5.5*l.v)*dt;l.r+=l.v*dt;if(l.hit){const k=i===3?52:130,c=i===3?8:11;l.va+=(-k*(l.a-l.to)-c*l.va)*dt;l.a+=l.va*dt}});
  {const W=TT.W;if(W.free){W.vk+=(-170*(W.k-1)-11*W.vk)*dt;W.k+=W.vk*dt;W.vd+=(-300*W.d-14*W.vd)*dt;W.d+=W.vd*dt}}
  // the two pieces of the rung: they knock against the walls and go on down
  for(const q of TT.RG){q.vy+=14*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;const w=wallT(q.s,q.y)-q.s*.13;if((q.x-w)*q.s>0){q.x=w;q.vx*=-.45;q.va*=-.6;if(q.vy>0&&!q.k){q.k=1;sfx('tock',.2,1.5)}}}
  if(P==='f'){const p=pathAt(t);ME.x=p[0];ME.y=p[1];const v=kf_(POSF,t);
    if(t>C_.D&&t<C_.d){// on half a wheel one has to keep walking
      const q=t-C_.D,a=-1.5+.3*Math.sin(q*15)*(.5+q);TT.L[0].a=a;ME.x+=.5*(a+1.5);v[0]-=.5*(a+1.5);const f=q*36;v[8]=.1*Math.max(0,Math.sin(f));v[11]=.1*Math.max(0,-Math.sin(f));v[4]+=.16*Math.sin(f*.5);v[6]-=.16*Math.sin(f*.5)}
    if(t>=C_.E&&t<C_.e){// the peg gives and springs, and he with it
      const q=t-C_.E,l=TT.L[1];ME.y+=.24*Math.sin(q*19)*Math.exp(-q*5.5)+.3*l.a;ME.x+=.03*Math.sin(q*9)}
    setQ(v);faceAt(FACF,t);EVF.forEach(([a,fn])=>{if(tat(a))fn()});if(t>C_.h&&t<C_.k)ME.rot+=.4*TT.L[5].a;
    if(!TT.W.free&&t>=C_.W)TT.W.d=ME.y-9.16;
    if(t>=C_.I){tph('h');sfx('stomp',.55,1.2);sfx('anv',.2,.62);sfx('knk',.5,.8);ring_(7,3,13.6);TT.L[7].va=3;shake(.045);dustAt(.0,3,.5);TT.cap={on:1,x:.5,y:8.2,vy:4.5,vx:-.35,a:-4.2,va:5,n:0}}}
  else if(P==='h'||P==='r'){// he stands on the end of a pipe that is only just holding, and doesn't dare to move: a post
    ME.x+=(-.1-ME.x)*Math.min(1,dt*20);ME.y=13.5+.1*TT.L[7].a;let v=STIFF.slice(),hd=-.04;
    if(P==='h'){const k=ss(.1,.34);v=kf_([[0,Q(0,.16,.1,[-.44,-.4],[.52,-.4],[-.13,.09,0],[.15,.09,0],0,0,.3,.1)],[.1,Q(.08,.02,-.04,[-.5,-.58],[.56,-.5],[-.1,0,0],[.12,0,0],0,0,0,-.05)],[.2,Q(-.07,.0,.0,[-.48,-.46],[.55,-.54],[-.09,0,0],[.1,0,0],0,0,0,0)],[.34,STIFF]],t);
      ME.st=t<.12?'squint':'wide';ME.lk=t<.34?[.6,1]:t<.62?[1,0]:[.2,-1];hd=lerp(v[2],t>.62?-.1:-.04,k);
      // his cap comes after him: it knocks against the ladder, hops, and there it is again
      const c=TT.cap,top=ME.y+.1-1.05*1.47;if(c.on){c.vy+=17*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt;if(!c.n&&c.y>10.35){c.n=1;c.y=10.35;c.vy=-3.0;const T=(3+Math.sqrt(9+34*(top-10.35)))/17;c.vx=(ME.x-.03-c.x)/T;c.va=(0-c.a%TAU)/T;sfx('tock',.5,1.25);ring_(5,-2.5,10.3)}
        if(c.n&&c.vy>0&&c.y>top){c.on=0;ME.nc=0;ME.cy=-.05;ME.cv=0;TT.sq=.13;sfx('pop',.45,.7);sfx('tock',.3,.8);TT.la=.2;TT.L[7].va+=2}}
      if(TT.la>0){ME.st='blink';if((TT.la-=dt)<=0){TT.la=0;TT.on=1;sfx('tock',.55,1.7);ME.st='open';tph('r')}}}
    else{// there is light, and it runs down from one thing to the next, and each of them says something. He looks up to where he came from; then it is his turn
      TT.L.forEach((q,i)=>{if(tat(LITT(i))){q.on=1;q.v+=i%2?2.4:-2.4;snd('note',.6,1,undefined,0,i);if(SAYS[i])sfx(...SAYS[i])}});const me=LITT(6);
      if(tat(me)){TT.sq=-.12;ME.cy=-.02;ME.cv=-1.5}
      ME.st=t<.12?'blink':t<me-.02?'open':t<me+.1?'wide':t<2.3?'open':'wide';ME.lk=t<.4?[1,.1]:t<me?[.4,-1]:t<me+.24?[1,0]:[.4,1];hd=t<.4?-.04:t<me+.1?-.04-.14*ss(.4,.55):lerp(-.18,.14,ss(me+.1,me+.3));
      // the last sounds have been too much for the pipe
      if(tat(2.2)){TT.L[7].to=.1;sfx('crp',.5,.9)}if(t>2.2)v[0]+=.03*Math.sin(t*60);if(tat(2.48)){TT.L[7].to=.95;sfx('crp',.55,.7);sfx('anv',.16,.55)}
      if(t>2.58){tph('d');TT.vy=1.2;ME.x+=.1;sfx('swL',.4,.9);shake(.02)}}
    if(TT.sq)TT.sq*=Math.exp(-dt*10);v[16]+=TT.sq||0;v[2]=hd;if(TT.ph!=='d')setQ(v)}
  else if(P==='d'){// the arm of the pipe goes down under his boots, he slides off it, and it springs back
    TT.vy+=(t<.12?9:GF)*dt;ME.y+=TT.vy*dt;if(t<.16)ME.x+=2.6*dt;else ME.x+=(TIX(8)-ME.x)*Math.min(1,dt*8);if(tat(.16)){TT.L[7].to=0;TT.L[7].v+=5}
    setQ(kf_([[0,STIFF],[.1,Q(.2,.0,-.05,[-.44,-.5],[.52,-.5],[-.06,.02,.3],[.2,.02,.2],0,0,.3)],[.24,Q(-.04,.04,.05,[-.47,-.74],[.53,-.7],[-.24,.14,.3],[.28,.16,-.3],0,0,.9)],[.5,Q(0,.1,.08,[-.47,-.7],[.54,-.66],[-.24,.06,.1],[.24,.05,-.1],0,0,.9)]],t));ME.st='wide';ME.lk=[.2,1];
    if(ME.y>=STY){ME.y=STY;tph('t');TT.dv=2.2;sfx('stomp',.6,1.2);sfx('anv',.22,.9);sfx('crp',.5);shake(.045);ME.cy=-.05;ME.cv=-1.7;Object.assign(TT,{n:0,tt:9,au:0,own:0,off:0});for(const s of[-1,1]){crumbs(s*.7,TIY(8)-.35,5,.7);dustAt(s*.7,3,.6)}}}
  else if(P==='t'){ME.x+=(TIX(8)-ME.x)*Math.min(1,dt*14);TT.tt+=dt;const q=TT.tt,pull=q<.07?q/.07:q<.2?1:Math.max(0,1-(q-.2)/.24),k=ss(TPL-.16,TPL+.06),d=lerp(kf_(SQD,t)[0],lerp(.13,.05,pull),k);
    ME.y=standAt()+d*SCF()+(pull>.6?.007*Math.sin(S.T*95):0);let v=sqt(kf_(POST,t),d);if(k>0){const G=gripQ(ease(pull),d);v=v.map((a,i)=>lerp(a,G[i],k))}setQ(v);if(t<TPL-.04)faceAt(FACT,t);else{ME.st=pull>.25?'squint':'open';ME.lk=[.3,1]}
    if(TT.next&&t>1.24&&t<TPL)TT.t=TPL;if(tat(1.2)){sfx('ku',.3,1.5);sfx('tock',.3,1.5)}if(tat(1.32))sfx('ku',.22,1.4);if(tat(1.44))sfx('ku',.14,1.35);
    if(t>TPL&&!TT.off){TT.au+=dt;if(TT.au>(TT.own?1.3:TT.n?.52:.3))tug()}
    if(TT.off&&(TT.off-=dt)<=0){tph('o');sfx('pop',.9,.8);sfx('slid',.45,1.1);sfx('anv',.2,.7);for(const s of[-1,1])crumbs(s*.74,TIY(8)-.4,9,1.3);TT.vo=.4;shake(.04)}}
  else if(P==='o'){// it comes, and he with it: he rides down on it, and it takes him a moment to notice
    TT.vo+=17*dt;TT.oy+=TT.vo*dt;TT.v8+=(-30*(TT.a8-.09*Math.sin(t*7))-4*TT.v8)*dt;const k=ss(.2,.42),d=lerp(.05,.12,k);ME.x=TIX(8);ME.y=standAt()+d*SCF();const A=gripQ(1,d),B=sqt(Q(0,.36,.1,[.04,-.02],[.12,-.05],L2,R2,0,0,.5,-.04),d);setQ(TT.qv=A.map((v,i)=>lerp(v,B[i],k)));ME.rot=TT.a8*.8;ME.st=t<.26?'happy':'wide';ME.lk=[.3,1];
    if(t>.46){TT.seen=1;galNew();return galGo(1)}}
  // the pickaxe gives a little under his weight
  if(P==='t'){TT.dv+=(-190*TT.dy-9*TT.dv)*dt;TT.dy+=TT.dv*dt;TT.v8+=(-120*TT.a8-7*TT.v8)*dt}if(P==='t'||P==='o')TT.a8+=TT.v8*dt;
  // the light of his lamp, the light that comes down from above, and where one looks from: near him while he falls, and far back when there is something to read
  TT.lamp+=((TT.on?1:0)-TT.lamp)*(1-Math.exp(-dt*(TT.on?4.5:9)));TT.wl+=((P==='r'?.26:P==='h'?.3:P==='d'?.3:TT.on?.1:0)-TT.wl)*(1-Math.exp(-dt*4));
  TT.fy=P==='r'?TIY(0)-1.2+(t-LITT(0)+.05)*1.885/.09:P==='d'?99:-9;const dy_=P==='r'?1:P==='d'?.8:P==='f'?.5*(1-.6*ss(1.4,3)):.2;TT.day+=(dy_-TT.day)*(1-Math.exp(-dt*(P==='r'?14:3)));TT.fw=(TT.fw||0)+((P==='r'?1:0)-(TT.fw||0))*(1-Math.exp(-dt*(P==='r'?30:3.4)));
  TT.ug+=((P==='t'||P==='o'?1:P==='d'?.4:0)-TT.ug)*(1-Math.exp(-dt*8));
  TT.deep=Math.max(TT.deep,ME.y);const far=P==='r',z1=far?SH/TH/u:1,c1=far?TC:P==='t'?TIY(8)+.15:P==='o'?TIY(8)+.7:P==='f'?TT.deep+.1:P==='d'?ME.y+.7:ME.y-.75,r=far?4.4:P==='f'?9:7;TT.z*=Math.exp(Math.log(z1/TT.z)*(1-Math.exp(-dt*r)));const v=h/TT.z/2;TT.cy=clamp(TT.cy+(c1-TT.cy)*(1-Math.exp(-dt*r)),v-1.6,Math.max(v-1.6,21.6-v));
  // whoever stands down there in the light: they come up on the wall, look, and make off
  {const q=TT.sh;if(P==='t'){const up=t>.28&&t<1.7;q.h+=((up?1:0)-q.h)*(1-Math.exp(-dt*(t<1.2?7:2)));q.a+=((t>.8?-.2:0)-q.a)*(1-Math.exp(-dt*9));if(t>1.2){q.v=(q.v||0)+13*dt;q.x+=q.v*dt}else q.v=0;q.b=t>1.14?.14*Math.abs(Math.sin((t-1.14)*17)):0}else if(P==='o')q.x+=5*dt}
  if(ME.cy||ME.cv){ME.cv+=15*dt;ME.cy+=ME.cv*dt;if(ME.cy>=0&&ME.cv>0){ME.cv=0;ME.cy=0}}
  for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t<0)continue;b.vy+=(b.g||9)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;if(b.y>22||b.t>2.2)BITS.splice(i,1)}dusStep(dt)};
const letter=(i,r,p)=>{const m=PICT.title_l.im,q=imW(m)/(CEL*5);g.save();g.translate(TIX(i),TIY(i));if(p)g.translate(p[0],p[1]);g.rotate(TIA[i]+(r||0));if(p)g.translate(-p[0],-p[1]);g.drawImage(m,(i%5)*CEL*q,(i/5|0)*CEL*q,CEL*q,CEL*q,-CEL/2,-CEL/2,CEL,CEL);g.restore()},
  // one of the things as it hangs there now. The stool stands on the root as long as it is a stool
  thing=i=>{const l=TT.L[i],q=l.r*.16+l.a;if(i===4){g.save();g.translate(TIX(4),TIY(4));worm();g.restore()}else if(i===8)drawPick();else if(i===2){g.save();g.translate(0,.28*clamp(l.a/1.56,0,1));letter(i,q);g.restore()}else if(i!==6)letter(i,q,i===7?[-.4,.36]:i===1?[-.48,-.76]:null);
    if(i===5){g.save();g.translate(TIX(5),TIY(5));g.rotate(TIA[5]+q);const w='#a98556';if(!TT.rung)cel(RPB([-.34,-.52,.36,-.51,.36,-.34,-.34,-.35],.03,.01,5),w,{sd:.05,lw:1});else{cel(PL([-.33,-.52,-.2,-.5,-.245,-.46,-.15,-.42,-.22,-.38,-.33,-.35],1),w,{sd:.03,lw:.95});cel(PL([.35,-.51,.24,-.5,.29,-.45,.17,-.44,.26,-.38,.35,-.34],1),w,{sd:.03,lw:.95})}g.restore()}};
// whoever stands before the lantern down there throws a shadow up the wall: a saucepan upside down on the head, ears and a snout under its rim, and in the paw a ladle. h: how far it has come up, a: its head turned, b: a hop. Every part is laid down by itself, so that it is one shadow, a little soft at its edge
const GHO=(()=>{const L=[];return()=>{if(L.length)return L;const pan=RPB([-.33,-.56,.33,-.56,.4,-.04,-.4,-.04],.075,.015,3),rim=RPB([-.455,-.075,.455,-.075,.455,.02,-.455,.02],.04,.0,4),hdl=new Path2D('M-.42-.085C-.7-.1-.95-.15-1.16-.2C-1.27-.225-1.33-.17-1.32-.105C-1.31-.045-1.25-.02-1.15-.035C-.9-.07-.65-.03-.42.005Z');
  L.push([[pan,rim,hdl,EL(-.4,.17,.17,.2,-.35),EL(.4,.13,.13,.17,.3),SP([-.42,-.02,.4,-.02,.55,.22,.76,.42,.95,.5,.95,.6,.76,.66,.45,.7,.1,.78,-.24,.7,-.45,.38],.8),EL(.975,.525,.075,.068)]],
   [[SP([-.72,3.9,-.72,1.9,-.6,1.2,-.3,.62,.24,.58,.5,.95,.68,1.7,.74,3.9],.8),
    // the arm that holds the ladle up, the paw round its handle, and the ladle: a round bowl that hangs at the end of its handle
    SP([.38,1.2,.62,1.5,.9,1.42,1.02,1.2,1.0,1.02,.86,1.08,.72,1.2,.5,1.0],.8),SP([.88,1.02,1.0,.94,1.14,.98,1.18,1.1,1.1,1.22,.95,1.24,.86,1.14],.9),RPB([1.02,1.62,1.09,1.63,1.1,.24,1.02,.24],.03,.0,6),EL(1.02,1.63,.075,.075),SP([1.02,.2,1.24,.16,1.47,.19,1.45,.36,1.33,.49,1.18,.49,1.06,.38],.75)]]);return L}})(),
 ghost=()=>{const q=TT.sh;if(q.h<.02||q.x>4)return;const M=g,k=u*dpr*.5,w=Math.ceil(3.2*k),h=Math.ceil(4.6*k),c=pool('ghost',w,h),d=c.x,[H,B]=GHO();d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.globalAlpha=1;d.clearRect(0,0,w,h);d.fillStyle='!#8a4a2c';const Z=.88;
  const at=(m)=>d.setTransform(...m),m0=new DOMMatrix([k*Z,0,0,k*Z,1.45*k,.75*k]),m1=m0.translate(0,.75).rotate(q.a*57.3).translate(0,-.75);const f=m=>[m.a,m.b,m.c,m.d,m.e,m.f];at(f(m1));H[0].forEach(p=>d.fill(p));d.globalCompositeOperation='destination-out';d.beginPath();d.ellipse(-1.2,-.12,.05,.035,.2,0,TAU);d.fill();d.globalCompositeOperation='source-over';at(f(m0));B[0].forEach(p=>d.fill(p));
  M.save();M.clip(wallP());M.globalCompositeOperation='multiply';M.imageSmoothingQuality='high';M.globalAlpha=.66*Math.min(1,q.h*1.4);M.drawImage(c,0,0,w,h,.16+q.x-1.45,Math.min(21.9,TIY(8)+.15+SH/u/2+1.5)-2.85*q.h-(q.b||0)-.75,3.2,4.6);M.restore()};
// his collar, as long as he hangs by it: pulled up over the peg like that of a coat on its hook
const collar=()=>{if(TT.ph!=='f'||TT.t<C_.E||TT.t>C_.e+.03)return;const l=TT.L[1],a=TIA[1]+l.a+l.r*.16,X=.86,Y=.235,px=TIX(1)-.48+X*Math.cos(a)-Y*Math.sin(a),py=TIY(1)-.76+X*Math.sin(a)+Y*Math.cos(a),bx=ME.x,by=ME.y-.98;cel(cornerP([bx-.5,by+.3,'c',bx-.4,by-.02,lerp(bx-.3,px-.1,.6),lerp(by,py,.6),px-.1,py-.03,'c',px-.04,py-.1,px+.05,py-.085,'c',lerp(bx+.1,px+.05,.5),lerp(by,py,.5),bx+.12,by+.2,'c']),'#82483a',{sd:.05,lw:1});stk(SO([px-.03,py-.02,lerp(px,bx-.24,.5),lerp(py,by,.55),bx-.26,by+.06]),.6,'#5c3028')};
// the walls: how far it is to them at a height, the shaft as a shape, and where a line meets them
const wallT=(s,y)=>{const P=s<0?TWALL.A:TWALL.B;let i=0;while(i<P.length-2&&P[i+1][1]<y)i++;const[a,b]=P[i],[c,d]=P[i+1];return lerp(a,c,clamp((y-b)/(d-b||1),0,1))};let wP_=null;
const wallP=()=>wP_||(wP_=(()=>{const p=PL([...TWALL.A.flat(),...TWALL.B.slice().reverse().flat()],1);p.closePath();return p})()),
 hitT=(x,y,D)=>{const c=Math.cos(D),n=Math.sin(D);let d=0;while(d<2.9){const X=x+c*d,Y=y+n*d;if(X<wallT(-1,Y)||X>wallT(1,Y))break;d+=.04}return d};
// the beam of his lamp, as a kept picture: soft at its sides, and gone after a man's length or two
const beamC=()=>KEEP.beam_||(KEEP.beam_=(()=>{const w=232,h=240,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),m=q.createImageData(w,h);for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){const X=(i+.5)/w*2.9,Y=((j+.5)/h-.5)*3,r=Math.hypot(X,Y),n=Math.atan2(Y,X+.12)/.46,s=Math.max(0,1-n*n),f=Math.max(0,1-r/2.8);m.data[k]=255;m.data[k+1]=lerp(214,190,1-f);m.data[k+2]=lerp(150,116,1-f);m.data[k+3]=255*s*s*Math.pow(f,1.6)}q.putImageData(m,0,0);return c})()),
 /* the evening that falls in from above, as a kept picture: wider and thinner the further it gets, soft at its sides, and not the same all across (it comes past the grass at the edge of the hole). Its front, the part that is just running down, is soft too */
 DY0=-1.7,DY1=17.8,dayC=n=>KEEP['day_'+(n||'')]||(KEEP['day_'+(n||'')]=(()=>{const w=200,h=390,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),m=q.createImageData(w,h),sm=(a,b,v)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)};for(let j=0,k=0;j<h;j++){const f=(j+.5)/h,W=lerp(.36,.98,f),F=n?[[0,0],[.22,.1],[.45,.34],[.72,.62],[.93,.62],[1,0]]:[[0,1],[.22,.8],[.45,.44],[.72,.16],[1,0]];let a=0;for(let i=0;i<F.length-1;i++)if(f>=F[i][0]&&f<=F[i+1][0])a=lerp(F[i][1],F[i+1][1],(f-F[i][0])/(F[i+1][0]-F[i][0]));
   for(let i=0;i<w;i++,k+=4){const X=((i+.5)/w*2.2-1.1-.05*f)/W,s=1-sm(.62,1,Math.abs(X)),r=.8+.13*Math.sin(X*5.3+.7)+.11*Math.sin(X*11.7+2.1);m.data[k]=255;m.data[k+1]=lerp(216,204,f);m.data[k+2]=lerp(166,150,f);m.data[k+3]=255*.46*a*s*r}}q.putImageData(m,0,0);return c})()),
 dayTo=(y,n)=>{const c=dayC(n),k=c.height/(DY1-DY0),A=g.globalAlpha,cut=(a,b,al)=>{a=Math.max(a,DY0);b=Math.min(b,DY1);if(b-a<.01||al<.01)return;g.globalAlpha=A*al;g.drawImage(c,0,(a-DY0)*k,c.width,(b-a)*k,-1.1,a,2.2,b-a)};cut(DY0,y,1);for(let i=0;i<10;i++)cut(y+i*.16,y+(i+1)*.16,1-(i+.5)/10);g.globalAlpha=A};
/* light from far below on somebody who is on the screen already (y: where it is strongest, a: how strong, b: how much of it is a breath over all of him), in one pass: the breath, from his boots upward fainter and fainter, and on everything that looks down a thin bright edge and a broader soft one */
const undE=(L,y,a,b=1,br)=>{const k=L.k,s=k>110?.5:1,Y=(y-L.y0)*k*s,B=band(L,'n_'+L.id,0,1,OLW*dpr*1.1,[[.13*k,1],[.05*k,.5]],s,x=>{const G=x.createLinearGradient(0,Y,0,Y-2.5*k*s);[[0,.62,.4],[.6,.5,.26],[1,.3,.14]].forEach(([p,n,m])=>{const l=1-(1-Math.min(.95,n*a))*(1-Math.min(.9,m*a*b));G.addColorStop(p,`!rgb(${255*l|0},${158*l|0},${76*l|0})`)});return G});
    if(br){const T=pool('m_'+L.id,B.W+4,B.Z+4),x=T.x,G=x.createLinearGradient(0,Y,0,Y-2.5*k*s);[[0,1],[.15,.8],[.3,.61],[.5,.4],[.7,.22],[.85,.1],[1,0]].forEach(([p,f])=>G.addColorStop(p,'!rgb('+[.36,.223,.107].map(v=>255*(1-1/(1-f+f/(1-Math.min(.6,v*a*b))))|0)+')'));x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,B.W+4,B.Z+4);x.drawImage(L.c,0,0,L.w,L.h,0,0,B.W,B.Z);x.globalCompositeOperation='source-in';x.fillStyle=G;x.fillRect(0,0,B.W+4,B.Z+4);x.globalCompositeOperation='screen';x.drawImage(B.T,0,0,B.W,B.Z,0,0,B.W,B.Z);B.T=T}
    over(B,L,'color-dodge')};
const fallDraw=()=>{g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!titleOk()){g.fillStyle='#180e08';g.fillRect(0,0,SW,SH);return}
  const n=tBg(),P=TT.ph,z=TT.z,low_=P==='t'||P==='o';g.save();g.translate(SW/2+S.sx*u*z,SH/2+S.sy*u*z);g.scale(u*z,u*z);const cX=TT.cx||0,me=!TT.nome;g.translate(-cX,-TT.cy);if(me)TT.M=TT.Mw=g.getTransform();{const near=u*z*dpr>125,w=SW/u/z/2+.15,y0=TT.cy-SH/u/z/2-.15,y1=TT.cy+SH/u/z/2+.15,part=(k,a,b)=>{const q=BOX[k],im=PICT[k].im,f=imW(im)/(q[2]-q[0]);a=Math.max(a,q[0],cX-w);b=Math.min(b,q[2],cX+w);const c=Math.max(y0,q[1]),d=Math.min(y1,q[3]);if(b>a&&d>c)g.drawImage(im,(a-q[0])*f,(c-q[1])*f,(b-a)*f,(d-c)*f,a,c,b-a,d-c)};
    // near by there is a sharper picture of the shaft itself, and the other one is only needed beside it
    if(near){part(n,-99,-1.7);part(n,1.7,99);part('title_n1',-9,9);part('title_n2',-9,9)}else part(n,-99,99)}ghost();
  if(TT.day>.02){g.save();g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,TT.day);dayTo(P==='r'?Math.max(TT.fy-.8,DY1*(1-1.4*ease(clamp(TT.t/.4,0,1)))):DY1);if(TT.fw>.02){g.globalAlpha=TT.fw*Math.min(1,TT.day);dayTo(P==='r'?TT.fy-.8:DY1,1)}g.restore()}
  for(let i=0;i<9;i++)if(i!==6&&!(i===8&&low_))thing(i);
  // what the light has touched shines for a moment
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=(TT.L[i].g||0)*(i<7||P==='r'?1:P==='d'?Math.max(0,1-TT.t*9):0);if(i===6||a<.02)continue;g.globalAlpha=Math.min(1,a*[.5,.5,.5,.5,.3,.66,0,1.15,.42][i]);thing(i)}g.restore();
  for(const q of TT.RG){g.save();g.translate(q.x,q.y);g.rotate(q.a);cel(PL(q.s<0?[-.15,-.075,.05,-.08,.16,-.045,.08,-.02,.2,.015,.07,.03,.12,.07,-.15,.08]:[.15,-.08,-.07,-.075,-.17,-.03,-.06,-.015,-.19,.03,-.09,.075,.15,.075],1),'#a98556',{sd:.03,lw:.95});stk(SO(q.s<0?[-.12,.01,-.02,.0,.06,-.03]:[.12,.0,.02,.01,-.06,.0]),.5,'#7c5636');g.restore()}
  for(const q of BITS){if(q.t<0)continue;g.save();g.globalAlpha=clamp((2.2-q.t)/.5,0,1);putBit(bit('c'+q.i,.09,()=>crumb(0,0,CR_[q.i],0,q.i)),q.x,q.y,q.a,.5+.75*Math.abs(q.va*3.7%1));g.restore()}
  collar();
  // he himself; down there the light comes from below, and the pickaxe has it too
  if(!me);else if(low_){const x=TIX(8),y=ME.y+.1,on=TT.ug>.02,P_=onto('pk',x-1.3,y-.6,x+1.3,y+2.1,drawPick);put(P_);if(on)undE(P_,y+1.9,TT.ug*.8,.42);const L=onto('pm',x-1.6,y-2.45,x+1.85,y+.5,()=>{TT.Mw=g.getTransform();manF()});put(L);if(on)undE(L,y+.4,TT.ug,.85,1)}
  else{manF();const a=TT.L[6].g;if(a>.02&&(P==='r'||P==='d')){const L=onto('pm',ME.x-1.3,ME.y-2.75,ME.x+1.5,ME.y+.85,()=>{TT.Mw=g.getTransform();manF()});g.save();g.globalCompositeOperation='lighter';put(L,Math.min(.5,a*.3));g.restore()}}
  if(TT.cap.on){g.save();g.translate(TT.cap.x,TT.cap.y);g.scale(1.47,1.47);g.rotate(TT.cap.a);g.translate(0,-.1);K=u*1.47;dwarfHat({lamp0:1},0,.1,0);K=u;g.restore()}
  // where his lamp is, which way it shines, and how far it gets
  if(me&&TT.lm&&!ME.nc){const I=TT.Mw.inverse().multiply(TT.lm[0]),[x,y]=[TT.lm[1],TT.lm[2]];TT.lx=I.a*x+I.c*y+I.e;TT.ly=I.b*x+I.d*y+I.f;TT.ld=Math.atan2(I.b,I.a)}
  // how dark it is, worked out small and laid over the picture: day comes in from above, cold dark below it, somebody's lamp from far down, and in between there is only his own
  {const W=SW/u/z,H=SH/u/z,y0=TT.cy-H/2,l=TT.lamp,q=l*(l>.02&&l<.6?.75+.25*Math.sin(S.T*60):1),wl=TT.wl,x=TT.lx,y=TT.ly,D=TT.ld,ux=Math.cos(D),uy=Math.sin(D),far=q>.02?hitT(x,y,D):0,nW=72,nH=Math.max(32,Math.round(72*SH/SW)),c=TT.dk||(TT.dk=document.createElement('canvas'));if(c.width!==nW||c.height!==nH){c.width=nW;c.height=nH}
    const d=c.getContext('2d');d.setTransform(nW/W,0,0,nH/H,nW/2-cX*nW/W,-y0*nH/H);d.globalAlpha=1;d.globalCompositeOperation='source-over';
    // the light that has come down so far lifts the dark behind it
    const G=d.createLinearGradient(0,-1.6,0,21.6),DK=[[0,'#e6d2c2'],[3.4,'#d0b9ae'],[7,'#b2a2a8'],[11.5,'#a096b0'],[14.6,'#a296aa'],[16.2,'#b6a49e'],[17.4,'#d8c4b6'],[18.8,'#ffffff'],[21.6,'#ffffff']],fr=TT.fw||0;
    for(let i=0;i<=24;i++){const Y=-1.6+23.2*i/24;let j=0;while(j<DK.length-2&&DK[j+1][0]<Y)j++;const k=clamp((Y-DK[j][0])/(DK[j+1][0]-DK[j][0]),0,1),up=Math.max(wl,fr*(P==='r'?clamp((TT.fy-Y)/2.2,0,1):1));G.addColorStop(i/24,'!'+mix(mix(DK[j][1],DK[j+1][1],k),'#fff6ea',up*.92))}d.fillStyle=G;d.fillRect(cX-W/2-1,y0-1,W+2,H+2);
    // at the sides it stays darker
    const W_=Math.max(W/2+Math.abs(cX),3.4),h=d.createLinearGradient(-W_,0,W_,0),e=v=>.5+v/W_/2;[[-W_,'#6a6170'],[-4.2,'#736a77'],[-2.7,'#8a7f87'],[-1.75,'#bdb2b4'],[-1.0,'#ffffff'],[1.1,'#ffffff'],[1.85,'#bdb2b4'],[2.8,'#8a7f87'],[4.3,'#736a77'],[W_,'#6a6170']].filter(([v])=>Math.abs(v)<=W_).forEach(([v,k])=>h.addColorStop(clamp(e(v),0,1),'!'+k));d.globalCompositeOperation='multiply';d.fillStyle=h;d.fillRect(cX-W/2-1,y0-1,W+2,H+2);
    // round him it is a little lighter; the rest goes where he looks, as far as the next wall
    const R0=(x,y,r,a)=>{const R=d.createRadialGradient(x,y,0,x,y,r);R.addColorStop(0,`!rgba(255,238,210,${a})`);R.addColorStop(.35,`!rgba(255,230,198,${.8*a})`);R.addColorStop(.7,`!rgba(240,208,176,${.34*a})`);R.addColorStop(1,'!rgba(230,196,170,0)');d.fillStyle=R;d.fillRect(x-r,y-r,2*r,2*r)};
    if(!TT.on||q<.9){d.globalCompositeOperation='lighten';const X=ME.x,Y=ME.y-.75,r=2.5,R=d.createRadialGradient(X,Y,0,X,Y,r),a=(1-q)*.9;R.addColorStop(0,`!rgba(236,216,206,${a})`);R.addColorStop(.45,`!rgba(222,202,200,${.8*a})`);R.addColorStop(1,'!rgba(190,176,190,0)');d.fillStyle=R;d.fillRect(X-r,Y-r,2*r,2*r)}
    if(q>.02){d.globalCompositeOperation='lighten';R0(x-.1*ux,y+.35,1.8,.94*q);[[.7,1.1,.8],[1.6,1.5,.62],[2.7,1.9,.36]].forEach(([w,r,a])=>{if(w<far+.3){const m=Math.min(w,far);R0(x+ux*m,y+uy*m,r,a*q)}})}
    g.save();g.imageSmoothingQuality='high';g.globalCompositeOperation='multiply';g.drawImage(c,cX-W/2,y0,W,H);
    g.globalCompositeOperation='screen';if(y0+H>17.6){const A=g.createLinearGradient(0,17.6,0,21.6);A.addColorStop(0,'!rgba(255,150,60,0)');A.addColorStop(1,'!rgba(255,160,70,.2)');g.fillStyle=A;g.fillRect(cX-W/2-1,17.6,W+2,4)}
    if(q>.02&&me){const R=g.createRadialGradient(x+.05*ux,y+.05*uy,0,x+.05*ux,y+.05*uy,.5);R.addColorStop(0,`!rgba(255,226,160,${.62*q})`);R.addColorStop(.35,`!rgba(255,200,124,${.2*q})`);R.addColorStop(1,'!rgba(255,176,100,0)');g.fillStyle=R;g.fillRect(x-.6,y-.6,1.2,1.2);
      // where the beam meets the wall there is a bright spot, and there it ends
      if(far>.12&&far<2.8){const X=x+ux*far,Y=y+uy*far,r=.16+.3*far,B=g.createRadialGradient(0,0,0,0,0,r);B.addColorStop(0,`!rgba(255,214,150,${.5*q*(1-far/3.2)})`);B.addColorStop(.5,`!rgba(255,196,124,${.2*q*(1-far/3.2)})`);B.addColorStop(1,'!rgba(255,176,100,0)');g.save();g.translate(X,Y);g.scale(.42,1);g.fillStyle=B;g.fillRect(-r,-r,2*r,2*r);g.restore()}
      g.save();g.clip(wallP());g.globalAlpha=.5*q;g.translate(x,y);g.rotate(D);g.drawImage(beamC(),0,-1.5,2.9,3);g.restore()}g.restore()}
  g.restore();if(S.film>0){g.fillStyle=`rgba(24,14,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}};
