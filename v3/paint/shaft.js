// The hole the post has torn into the ground, cut open: shaft_d as it lies there in the dark, shaft_l the same hole lit from below. The page lays the second one over the first as far as the light has climbed.
// Its walls stand in v3/src/0_shaft.js (SHG: L, R the walls from above to below, T the back edge of its mouth). Places are counted from the post (x 0) and the line where the path begins (y 0)
(()=>{const W=window.W1,BOX=W.BOX||(W.BOX={}),{L,R,T}=W.SHG;BOX.shaft=[-1.2,.05,1.2,7.4];
const hole=()=>{const p=SP([...L.flat(),...R.slice().reverse().flat(),...T.flat()],.7);p._bb=[-.65,.15,.65,7.6];return p};
// stones that stick out of the walls: where the post strikes against them, and small ones between. [x, y, size, colour]
const ST=[[-.45,1.31,.1,0],[.44,1.9,.165,1],[-.6,2.74,.06,0],[-.46,2.57,.095,2],[.47,3.18,.15,0],[-.6,3.52,.115,2],[-.5,4.69,.175,1],[.66,5.45,.065,0],[.57,5.28,.1,2],[-.62,6.3,.13,2]],
  SC=['#8d8072','#7d7268','#978876'],
  // torn roots hang out of the walls
  // [the root, how thick, how it ends: 1 a tuft, 2 torn off, 0 it goes back into the wall]
  RT=[[[-.52,.58,-.39,.7,-.335,.95,-.385,1.24,-.3,1.52,-.33,1.72],.05,1],[[.6,1.13,.45,1.19,.37,1.31],.062,2],[[.56,2.12,.38,2.24,.315,2.46,.37,2.66,.56,2.74],.036,0],[[-.56,3.2,-.42,3.3,-.37,3.62,-.29,3.86,-.35,4.12,-.31,4.36],.034,1],[[.6,4.56,.43,4.66,.36,4.92,.44,5.1,.4,5.2],.05,1],[[-.62,5.62,-.45,5.72,-.4,5.86],.05,2]];
// how much a piece of wall looks down (1) or up (-1); the stretches of it that look one way
const down=(P,i,s)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];return s*(b[0]-a[0])/(Math.hypot(b[0]-a[0],b[1]-a[1])||1)};
const runs=(P,s,f)=>{const o=[];let r=null;for(let i=0;i<P.length;i++){if(f(down(P,i,s))){if(!r){r=[];if(i)r.push(P[i-1])}r.push(P[i])}else{if(r&&r.length>1)o.push(r);r=null}}if(r&&r.length>1)o.push(r);return o};
// light on such a stretch: broad in its middle and gone at both ends. s to which side the hole lies
const lens=(r,s,w)=>{const q=sampleSO(r.flat(),1),n=q.length/2,A=[],B=[];for(let i=0;i<n;i++){const t=i/(n-1),k=w*Math.sin(Math.PI*Math.pow(t,.8))**.8;A.push(q[i*2]-s*.01,q[i*2+1]);B.unshift(q[i*2+1]);B.unshift(q[i*2]+s*k)}const p=PL(A.concat(B),1);p.closePath();return p};
// the wall at the back of the hole: earth in layers, with stones in it
const backW=lit=>{const E=(d,k,j)=>earthWave(-1,1,.42,d,71+k*13+j,.3,.09,.5);
  // a few layers of earth, none like the next
  [[.7,.16,0],[1.24,.42,1],[2.16,.2,0],[2.62,.5,1],[3.74,.26,0],[4.5,.16,1],[4.98,.62,0],[6.2,.4,1]].forEach(([d,t,j],i)=>{const k=clamp((d-.3)/6.4,0,1),up=clamp(1-(d-.4)/2.4,0,1);if(!lit&&up<=.02)return;const p=waveBand(E(d,i,0),E(d+t,i,5));g.save();g.globalAlpha=lit?.38:.42*up;fl(p,lit?'!'+(j?mix('#5c2719','#b8642e',k):mix('#8a4224','#efa650',k)):j?'!#160d0b':'!#5b3a2d');g.restore()});
  // and what sticks in it at the back
  const Q=mulb(77);[[-.17,1.02,.06],[-.05,1.1,.03],[.2,2.42,.082],[-.2,3.5,.04],[-.1,4.02,.075],[.03,4.13,.036],[.24,5.02,.045],[-.24,5.95,.085],[.1,6.7,.05]].forEach(([x,y,r])=>{const k=clamp((y-.3)/6.4,0,1),up=clamp(1-(y-.4)/2,0,1);if(!lit&&up<=.05)return;const P=[],o=Q()*TAU;for(let j=0;j<7;j++){const a=o+j/7*TAU,q=r*(.78+Q()*.38);P.push(x+Math.cos(a)*q*1.25,y+Math.sin(a)*q)}const p=SP(P,.75);g.save();g.globalAlpha=lit?.7:.65*up;fl(p,lit?'!'+mix('#6d3622','#bb7a3f',k):'!#4e3f36');g.clip(p);fl(EL(x+r*.2,y+r*.85,r*1.5,r*.55),lit?'!'+mix('#a55c36','#f3bd74',k):'!#2a1c17');g.restore()})};
const shaft=lit=>{const b=BOX.shaft;g.save();g.translate(-b[0],-b[1]);const H=hole(),B=[-1.3,0,2.6,7.8];g.save();g.clip(H);
  const G=lit?W.lg(0,.3,0,7.4,[[0,'!#4e2318'],[.3,'!#73351f'],[.62,'!#a9562a'],[.86,'!#dd8f42'],[1,'!#ffcb74']]):W.lg(0,.15,0,3.4,[[0,'!#6a412f'],[.14,'!#3d251c'],[.42,'!#21140f'],[1,'!#0f0908']]);g.fillStyle=G;g.fillRect(...B);backW(lit);
  // it is darkest in the middle, where it goes back furthest; from below comes the light
  if(lit){g.fillStyle=W.lg(-.5,0,.5,0,[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map(q=>[q,`!rgba(54,19,12,${(.13*(1-Math.cos(TAU*q))).toFixed(3)})`]));g.fillRect(...B)}
  // the side of the hole one looks at: near the edge it is lighter, further in it goes back into the dark
  for(const [P,s]of[[L,1],[R,-1]]){const o=P.map(([x,y],i)=>[x+s*(.075+.03*Math.sin(i*2.4)),y+.02*Math.sin(i*1.7)]),p=SP([...P.flat(),...o.slice().reverse().flat()],.7);
    if(lit){fl(p,W.lg(0,.3,0,7,[[0,'!#642f1f'],[.5,'!#a4582f'],[1,'!#e8a355']]));
      runs(P,s,d=>d>.3).forEach(r=>{g.save();g.globalAlpha=.6;fl(lens(r,s,.13),'!#46201a');g.restore()});
      runs(P,-s,d=>d>.2).forEach(r=>{const k=clamp((r[0][1]-.2)/6,0,1);g.save();g.globalAlpha=.75;fl(lens(r,s,.13),'!'+mix('#c56a35','#f8b45e',k));g.globalAlpha=.9;fl(lens(r,s,.055),'!'+mix('#e9a055','#ffe5a4',k));g.restore()})}
    else{fl(p,W.lg(0,.15,0,4.4,[[0,'!#84523a'],[.2,'!#54342a'],[.55,'!#33211b'],[1,'!#191110']]));runs(P,s,d=>d>.3).forEach(r=>{const k=clamp(1-(r[0][1]-.3)/3.2,0,1);if(k<=0)return;g.save();g.globalAlpha=.6*k;fl(lens(r,s,.07),'!#a06a4a');g.restore()})}}
  // the edge at the back of its mouth
  if(!lit){g.save();g.globalAlpha=.9;stk0(SO([.6,.26,.34,.215,.14,.182,-.1,.18,-.33,.212,-.6,.26]),.035,'!#a3684a');g.restore()}
  // roots come out of the wall and hang there
  RT.forEach(([a,w,end],i)=>{const y=a[1],k=lit?clamp((y+1)/7,0,1):clamp(1-(y-.3)/3.4,.12,1),e=a.length;(end===1?[[-.05,.06],[.035,.075]]:end===2?[[-.03,.03],[.0,.045],[.03,.025]]:[]).forEach(([dx,dy])=>stk(SO([a[e-2],a[e-1]-.05,a[e-2]+dx*.6,a[e-1]+dy*.4,a[e-2]+dx,a[e-1]+dy]),.75,lit?'!#6a3420':'!#2a1b15'));W.root(a,w,'!'+(lit?mix('#8a5230','#e2a35a',k):mix('#2c1d18','#7d583e',k)))});
  g.restore();ink(SO(L.flat()),1);ink(SO(R.flat()),1);
  ST.forEach(([x,y,r,c],i)=>{const Q=mulb(61+i*7),P=[],o=Q()*TAU;for(let k=0;k<8;k++){const a=o+k/8*TAU,q=r*(.88+Q()*.22);P.push(x+Math.cos(a)*q*1.16,y+Math.sin(a)*q)}const p=SP(P),k=lit?clamp((y+.6)/6.5,0,1):clamp(1-(y-.3)/3.6,.1,1),base=lit?mix('#80604a','#c08d58',k):mix('#2f2723',SC[c],k*.85),s=x<0?1:-1;
    // the half that sticks out of the wall catches the light from below, the other half is still in the earth
    fl(p,'!'+base);g.save();g.clip(p);if(lit){const G=g.createRadialGradient(x+s*r*.6,y+r*1.05,r*.1,x+s*r*.6,y+r*1.05,r*1.7);G.addColorStop(0,'!'+mix('#eba35c','#ffe9b0',k));G.addColorStop(.55,'!'+rgba(mix('#b87545','#e8b06c',k),.75));G.addColorStop(1,'!rgba(120,70,44,0)');g.fillStyle=G;g.fillRect(x-r*2,y-r*2,r*4,r*4);g.globalAlpha=.55;fl(EL(x-s*r*.3,y-r*.95,r*1.4,r*.6),'!#3c231c')}else{g.globalAlpha=.5*k;fl(EL(x-r*.2,y-r*.75,r*1.1,r*.5),'!#c3b4a0');g.globalAlpha=.5;fl(EL(x+r*.1,y+r*.8,r*1.3,r*.6),'!#1d1512')}g.restore();ink(p,.9)});
  g.restore()};
const stk0=(p,w,c)=>{g.lineCap=g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke(p)};
W.pic('shaft_d',{w:2.4,h:7.35,u:100},()=>shaft(0));W.pic('shaft_l',{w:2.4,h:7.35,u:100},()=>shaft(1));
})();1
