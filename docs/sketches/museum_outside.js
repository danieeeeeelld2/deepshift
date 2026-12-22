// three sketches of the Museum's outside, drawn with the game's own kit. (0,0) = middle of the door, on the path
var LS=['#d6c5a0','#cbb991','#dccca8'],LSd=['#b7a37b','#ac9871','#bfac85'];
function mxWall(pts,cols,seed,o){const p=RPB(pts,.03,.01,seed);fl(p,cols[0]);g.save();g.clip(p);const b=p._bb||[Math.min(...pts.filter((_,i)=>i%2===0)),Math.min(...pts.filter((_,i)=>i%2)),Math.max(...pts.filter((_,i)=>i%2===0)),Math.max(...pts.filter((_,i)=>i%2))];
  stones(b[0]-.1,b[1]-.1,b[2]+.1,b[3],seed,Object.assign({rh:.22,w:.46,lw:.42,cols,nohl:1},o||{}));g.restore();ink(p,1)}
function mxSteps(a,b,n){for(let k=0;k<n;k++){const y0=.05-k*.115,yT=y0-.135,x0=a+k*.13,x1=b-k*.13,N=4,R=mulb(k*7+3);let x=x0;for(let i=0;i<N;i++){const w=(x1-x0)/N*(i<N-1?.85+R()*.3:9),xx=Math.min(x1,x+w),c=LS[(i+k)%3],p=RPB([x+.004,y0,x+.004,yT,xx-.004,yT-.002,xx-.004,y0],.025,.008,51+k*9+i);
    cel(p,c,{sd:.035,dx:.5,lw:.85});g.save();g.clip(p);fl(PL([x-.02,yT-.03,xx+.02,yT-.03,xx+.02,yT+.042,x-.02,yT+.04]),hi(c,.13));stk(SO([x+.02,yT+.043,(x+xx)/2,yT+.047,xx-.02,yT+.043]),.33,sh(c,.2));g.restore();x=xx}}}
function mxCol(x,y0,y1,r){const c='#dccca8',t=r*.82,p=RPB([x-r,y0-.1,x-r*1.01,y0-(y0-y1)*.4,x-t,y1+.12,x+t,y1+.12,x+r*1.01,y0-(y0-y1)*.4,x+r,y0-.1],.02,.004,Math.round(x*9)+7);
  cel(p,c,{sd:r*.62,dx:-1,dy:.05,sc:'#b9a67e',lw:.95});g.save();g.clip(p);[-.5,-.08,.36].forEach((k,i)=>stk(SO([x+k*r,y0-.12,x+k*r*1.0,(y0+y1)/2,x+k*t,y1+.14]),.42,'#a08c66'));g.restore();
  cel(RR(x-r*1.22,y0-.115,r*2.44,.06,.028),'#cbb991',{sd:.015,lw:.8});cel(RR(x-r*1.42,y0-.062,r*2.84,.066,.012),'#d6c5a0',{sd:.02,lw:.85});
  cel(RPB([x-t*1.02,y1+.125,x+t*1.02,y1+.125,x+r*1.32,y1+.055,x-r*1.32,y1+.055],.015,.003,4),'#cbb991',{sd:.015,lw:.8});cel(RR(x-r*1.45,y1,r*2.9,.062,.012),'#dccca8',{sd:.018,lw:.85})}
// a double oak door under a glowing fanlight, in a ring of cut stone
function mxDoor(x,y,w,h){const fr=archP(x-w/2-.11,y,w+.22,h+.12);cel(fr,'#cbb991',{sd:.03,lw:.95});const op=archP(x-w/2,y,w,h);
  const cy=y-h+w/2;for(let i=0;i<=6;i++){const a=Math.PI*(1-i/6);stk(SO([x+Math.cos(a)*w/2,cy-Math.sin(a)*w/2,x+Math.cos(a)*(w/2+.11),cy-Math.sin(a)*(w/2+.115)]),.45,'#8f7c58')}[.35,.7].forEach(k=>[-1,1].forEach(d=>stk(SO([x+d*w/2,y-(h-w/2)*k,x+d*(w/2+.11),y-(h-w/2)*k]),.45,'#8f7c58')));
  const gg=g.createLinearGradient(0,y-h,0,y);gg.addColorStop(0,'#f4d793');gg.addColorStop(.5,'#d99e55');fl(op,gg);g.save();g.clip(op);const ly=cy+.02;
  [-60,-20,20,60].forEach(d=>stk(SO([x,ly,x+Math.sin(d*Math.PI/180)*w,ly-Math.cos(d*Math.PI/180)*w]),.7,'#5a3a26'));
  g.save();g.clip(rectP(x-w/2,ly,x+w/2,y+.05));planks(x-w/2,ly,x+w/2,y,'#a8663a',31,false,w/6.2);g.restore();
  plank(x-w/2,ly,x+w/2,ly,.07,'#6e4732',{sd:.01,lw:.75});stk(SO([x,ly,x+.003,y]),1.05);
  [.2,.74].forEach(k=>[-1,1].forEach(d=>plank(x+d*w*.49,lerp(ly,y,k),x+d*w*.2,lerp(ly,y,k),.05,'#4d5158',{sd:0,lw:.55})));g.restore();
  [-1,1].forEach(d=>{stk(CIR(x+d*.085,lerp(ly,y,.5)+.03,.042),1.5);g.lineWidth=.02;g.strokeStyle='#d2a94c';g.stroke(CIR(x+d*.085,lerp(ly,y,.5)+.03,.042));fl(CIR(x+d*.085,lerp(ly,y,.5)-.012,.02),OUT)});ink(op,.95)}
// a lit arched window with a relic's shadow on its stand
function mxWin(x,y,w,h,k){const fr=archP(x-w/2-.07,y+.015,w+.14,h+.085);cel(fr,'#cbb991',{sd:.02,lw:.85});const gp=archP(x-w/2,y,w,h),gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'#f6dc9c');gr.addColorStop(1,'#d08f4a');fl(gp,gr);g.save();g.clip(gp);const c='#6d4528';
  if(k!==undefined){fl(RPB([x-.1,y+.02,x+.1,y+.02,x+.075,y-.2,x-.075,y-.2],.01,.002,2),c);fl(RR(x-.115,y-.235,.23,.045,.01),c);tf(x,y-.235,1,()=>{
    if(k===0){fl(SP([-.05,0,-.1,-.11,-.05,-.2,-.045,-.25,.045,-.25,.05,-.2,.1,-.11,.05,0]),c);stk(SO([-.06,-.21,-.12,-.18,-.09,-.11]),.9,c);stk(SO([.06,-.21,.12,-.18,.09,-.11]),.9,c)}
    else if(k===1){fl(PL([-.1,0,-.115,-.17,-.055,-.09,0,-.21,.055,-.09,.115,-.17,.1,0]),c);[-.115,0,.115].forEach((q,i)=>fl(CIR(q,i===1?-.22:-.18,.022),c))}
    else{fl(SP([-.12,0,-.1,-.05,-.07,-.17,0,-.22,.07,-.17,.1,-.05,.12,0]),c);fl(CIR(0,.005,.03),c);fl(CIR(0,-.235,.028),c)}})}
  fl(PL([x-w*.45,y,x-w*.2,y,x+w*.2,y-h,x-w*.05,y-h]),'rgba(255,250,235,.2)');g.restore();ink(gp,.75);cel(RR(x-w/2-.1,y,w+.2,.06,.012),'#dccca8',{sd:.02,lw:.8})}
// the ammonite: the town's badge for things dug up
function mxAmm(x,y,r,c){tf(x,y,1,()=>{const o=[];for(let i=0;i<=16;i++){const a=i/16*TAU,q=r*(.86+.14*Math.cos((a-.2)/2))*(i%2?1.025:.975);o.push([Math.cos(a)*q,Math.sin(a)*q])}cel(CIR(0,0,r),c,{sd:r*.22,dx:-.5,lw:.85});
  const S=[];for(let i=0;i<=46;i++){const u=i/46,a=u*TAU*2.35-.4,q=r*(1-.88*u);S.push(Math.cos(a)*q,Math.sin(a)*q)}stk(SO(S),.62,'#6a5236');
  for(let i=0;i<13;i++){const a=i/13*TAU-.4,q0=r*(1-.375*(i/13))*.97,q1=q0*.66;stk(SO([Math.cos(a)*q0,Math.sin(a)*q0,Math.cos(a+.13)*(q0+q1)/2,Math.sin(a+.13)*(q0+q1)/2,Math.cos(a+.1)*q1,Math.sin(a+.1)*q1]),.4,'#8a7048')}})}
var carve=(s,x,y,sz)=>{letterHand(s,x,y+.008,sz,'rgba(255,248,226,.75)');letterHand(s,x,y,sz,'#4a3524')};
function mxLamp(x,y){stk(SO([x,y-.1,x,y]),1.1);tf(x,y,1,()=>lantern(0,0,.62,true));g.save();g.globalCompositeOperation='lighter';rglow(x,y+.1,.42,'#e8a050',.3);g.restore()}
function mxFoot(a,b){dirtFringe(a+.25,b-.25,.07,57,.022);dirtLap(a-.12,a+.32,.065,.1,51,{pk:.42});dirtLap(b-.32,b+.12,.065,.09,52,{pk:.55})}
var MUS={
// A: a small temple, finished at last
A(){cShad(-1.78,1.78,.07,.07,.42);
  mxWall([-1.36,-.28,1.36,-.28,1.35,-2.1,-1.35,-2.1],LSd,21);{const p=rectP(-1.35,-2.1,1.35,-1.5),gr=g.createLinearGradient(0,-2.1,0,-1.5);gr.addColorStop(0,'rgba(70,46,28,.42)');gr.addColorStop(1,'rgba(70,46,28,0)');fl(p,gr)}
  mxDoor(0,-.29,.74,1.28);mxWin(-.93,-.72,.3,.72,0);mxWin(.93,-.72,.3,.72,2);
  mxSteps(-1.66,1.66,3);[-1.32,-.58,.58,1.32].forEach(x=>mxCol(x,-.29,-1.94,.125));mxLamp(-.58,-1.42);mxLamp(.58,-1.42);
  // entablature, then the pediment under its raking cornice
  cel(RPB([-1.56,-1.93,1.56,-1.93,1.57,-2.2,-1.57,-2.2],.02,.006,8),'#d6c5a0',{sd:.05,lw:1});carve('MUSEUM',0,-2.062,.235);
  const pd=PL([-1.68,-2.24,0,-3.04,1.68,-2.24]);cel(pd,'#c3b088',{sd:.05,lw:.9});[[-.86,-2.335],[.86,-2.335]].forEach(([x,y])=>stk(SO([x-.22,y,x,y-.02,x+.2,y+.01]),.4,'#9a8660'));mxAmm(0,-2.5,.185,'#dccca8');
  cel(RPB([-1.68,-2.18,1.68,-2.18,1.7,-2.28,-1.7,-2.28],.02,.005,9),'#dccca8',{sd:.03,lw:.95});
  [-1,1].forEach(d=>cel(RPB([d*1.76,-2.26,d*1.7,-2.38,0,-3.13,0,-2.97],.02,.005,10),d<0?'#dccca8':'#cbb991',{sd:.03,lw:.95}));
  cel(SP([-.13,-3.0,-.1,-3.12,0,-3.2,.1,-3.12,.13,-3.0,0,-2.98]),'#dccca8',{sd:.03,lw:.9});mxFoot(-1.66,1.66)},
// B: a round hall under a green copper dome
B(){cShad(-1.7,1.7,.07,.07,.42);
  // dome on its ring of little windows
  mxWall([-1.02,-2.0,1.02,-2.0,1.0,-2.5,-1.0,-2.5],LS,33,{rh:.17,w:.34});[-.68,0,.68].forEach(x=>mxWin(x,-2.13,x?.17:.2,.24));
  const D=new Path2D();D.moveTo(-1.08,-2.56);D.bezierCurveTo(-1.12,-3.12,-.62,-3.58,0,-3.62);D.bezierCurveTo(.62,-3.58,1.12,-3.12,1.08,-2.56);D.quadraticCurveTo(0,-2.46,-1.08,-2.56);D.closePath();D._bb=[-1.08,-3.62,1.08,-2.5];
  cel(D,'#7d9c88',{sd:.16,dx:-.5,sc:'#5f7d6c',hl:EL(-.5,-3.2,.13,.24,.5),hc:'#a9c3ae',ha:.6,lw:1.1});g.save();g.clip(D);[-.78,-.42,0,.42,.78].forEach(k=>stk(SO([k*1.1,-2.48,k*1.06,-2.85,k*.76,-3.28,k*.12,-3.62]),.55,'#4c6759'));[[-.6,-2.62,.12],[.22,-2.7,.1],[.62,-2.95,.09]].forEach(([x,y,r])=>fl(EL(x,y,r,r*.7),'rgba(176,112,66,.3)'));g.restore();ink(D,1.1);
  cel(RPB([-1.16,-2.48,1.16,-2.48,1.17,-2.6,-1.17,-2.6],.03,.006,12),'#dccca8',{sd:.03,lw:.95});
  cel(RPB([-.17,-3.56,.17,-3.56,.14,-3.8,-.14,-3.8],.02,.004,3),'#dccca8',{sd:.03,lw:.85});fl(archP(-.06,-3.59,.12,.16),'#f0c878');stk(archP(-.06,-3.59,.12,.16),.6);cel(SP([-.2,-3.79,-.13,-3.94,0,-4.04,.13,-3.94,.2,-3.79,0,-3.77]),'#7d9c88',{sd:.04,dx:-.5,lw:.9});plank(0,-4.0,0,-4.16,.035,PAL.gold,{sd:0,lw:.6});cel(CIR(0,-4.2,.055),PAL.gold,{sd:.015,lw:.75});
  // the round wall: blocks narrow toward its sides
  const W=RPB([-1.4,-.27,1.4,-.27,1.38,-1.98,-1.38,-1.98],.03,.01,22);fl(W,LS[0]);g.save();g.clip(W);stones(-1.5,-2.1,1.5,-.27,23,{rh:.22,w:.48,lw:.42,cols:LS,nohl:1});[-1,1].forEach(d=>{const gr=g.createLinearGradient(d*1.4,0,d*.85,0);gr.addColorStop(0,'rgba(96,68,40,.5)');gr.addColorStop(1,'rgba(96,68,40,0)');fl(rectP(Math.min(d*1.4,d*.8),-2,Math.max(d*1.4,d*.8),-.2),gr)});g.restore();ink(W,1);
  cel(RPB([-1.5,-1.96,1.5,-1.96,1.52,-2.1,-1.52,-2.1],.03,.006,13),'#dccca8',{sd:.035,lw:1});
  mxWin(-1.0,-.78,.32,.68,1);mxWin(1.0,-.78,.32,.68,2);mxDoor(0,-.28,.7,1.16);mxSteps(-1.6,1.6,3);
  // the porch: two columns and a low round gable that carries the name
  [-.6,.6].forEach(x=>mxCol(x,-.29,-1.56,.105));const G=new Path2D();G.moveTo(-.86,-1.55);G.lineTo(-.86,-1.78);G.quadraticCurveTo(0,-2.36,.86,-1.78);G.lineTo(.86,-1.55);G.closePath();G._bb=[-.86,-2.1,.86,-1.55];cel(G,'#d6c5a0',{sd:.05,lw:1});
  stk(SO([-.8,-1.76,-.4,-1.955,0,-2.015,.4,-1.955,.8,-1.76]),.45,'#9a8660');carve('MUSEUM',0,-1.7,.22);mxLamp(-.6,-1.12);mxLamp(.6,-1.12);mxFoot(-1.6,1.6)},
// C: a collector's house; two great tusks for a doorway
C(){cShad(-1.62,1.62,.07,.07,.42);
  // upper floor: plaster and dark timber, and the big ammonite the house is known for
  const up=RPB([-1.3,-1.86,1.3,-1.86,1.28,-2.72,-1.28,-2.72],.03,.01,5);cel(up,'#dccba0',{sd:.05,dx:-.3,lw:1});[[-1.24,-1.22],[1.24,1.22],[-.56,-.56],[.56,.56]].forEach(([a,b])=>plank(a,-1.88,b,-2.74,.12,PAL.timber,{lw:.85}));
  plank(-1.18,-1.94,-.62,-2.66,.075,PAL.timber,{lw:.7});plank(1.18,-1.94,.62,-2.66,.075,PAL.timber,{lw:.7});
  // roof
  const rf=new Path2D();rf.moveTo(-1.66,-2.58);rf.quadraticCurveTo(-.95,-2.98,-.62,-3.66);rf.quadraticCurveTo(0,-3.78,.62,-3.66);rf.quadraticCurveTo(.95,-2.98,1.66,-2.58);rf.quadraticCurveTo(0,-2.72,-1.66,-2.58);rf.closePath();rf._bb=[-1.66,-3.78,1.66,-2.58];tiles(rf,'#7b8f6c',-1.7,-3.8,1.7,-2.55,.18,.25,29);ink(rf,1.15);
  // the gable in front of the roof, with its round frame
  const gb=PL([-.78,-2.66,0,-3.5,.78,-2.66]);cel(gb,'#dccba0',{sd:.05,lw:.95});plank(-.82,-2.68,.82,-2.68,.12,PAL.timber,{lw:.85});plank(-.92,-2.6,.02,-3.6,.13,'#8a5f40',{lw:.95});plank(.92,-2.6,-.02,-3.6,.13,'#8a5f40',{lw:.95});mxAmm(0,-2.99,.235,'#d8bd86');
  board(0,-2.3,.98,.32,'MUSEUM',.2,{c:'#c9925a'});
  // ground floor: limestone, two show windows
  mxWall([-1.24,.02,1.24,.02,1.22,-1.84,-1.22,-1.84],LS,41);cel(RPB([-1.31,.04,1.31,.04,1.29,-.15,-1.29,-.15],.03,.008,42),'#b7a37b',{sd:.05,lw:.95});mxWin(-.88,-.62,.42,.84,1);mxWin(.88,-.62,.42,.84,0);plank(-1.4,-1.84,1.4,-1.86,.14,PAL.timber,{lw:.95});[-1.05,-.62,.62,1.05].forEach(x=>cel(RR(x-.05,-1.8,.1,.08,.01),'#5a3a26',{sd:0,lw:.55}));
  mxDoor(0,-.19,.6,1.1);mxSteps(-.92,.92,2);
  [-1,1].forEach(d=>{const t=new Path2D();t.moveTo(d*.62,-.16);t.bezierCurveTo(d*.8,-.8,d*.68,-1.5,d*.05,-1.74);t.bezierCurveTo(d*.42,-1.42,d*.52,-.8,d*.42,-.17);t.closePath();t._bb=[Math.min(d*.05,d*.75),-1.74,Math.max(d*.05,d*.75),-.16];cel(t,'#efe3c6',{sd:.05,dx:d*.5,sc:'#cdbb92',lw:1});[[.44,.6,-.5],[.45,.63,-.75]].forEach(([a,b,y])=>stk(SO([d*a,y,d*(a+b)/2,y+.03,d*b,y]),.45,'#a08c66'));cel(RPB([d*.35,-.16,d*.7,-.16,d*.675,-.3,d*.375,-.3],.02,.004,6),'#cbb991',{sd:.03,lw:.9})});
  mxLamp(-1.34,-1.66,.12);mxLamp(1.34,-1.66,.12);mxFoot(-1.24,1.24)}
};
var MUSK='A';(function(){const o=bSoon,a=bldAnim;bSoon=function(b){if(b.k==='museum'){MUS[MUSK]();return}return o(b)};bldAnim=function(b,...r){if(b.k==='museum')return;return a(b,...r)}})();
