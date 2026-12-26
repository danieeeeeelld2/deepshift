/* ---- the great view: what lies behind the wall. Painted ahead (start/paint/view.js): the cave, the sleeper with the village on him, the kettle under his nose. Live: every light by itself, the mist, the steam and the fire; and he breathes.
   One sees it in this order: lights in the mist; a castle; the hill it stands on, with houses; and when the hill breathes out for the first time it blows the last of the mist from its own face ---- */
const VB=3.1,// so long after the dust has settled his breath goes out
  // every window, every lantern, every light far off
  LN=[...LITS.w.map(q=>({t:0,x:q[0],y:q[1],w:q[2],h:q[3],k:q[4],a:q[5],cr:q[1]<-4.2&&q[0]>7.3&&q[0]<10.3?1:0})),...LITS.l.map(q=>({t:1,x:q[0],y:q[1],s:q[2]})),...LITS.e.map(q=>({t:2,x:q[0],y:q[1],r:q[2]}))].map((o,i)=>Object.assign(o,{n:i,b:1,p:i*2.399%TAU,v:o.cr||o.t?1:[1.2,.66,.92,.58,1.05,.72][(i*7+3)%6]})),
  // he breathes in 7.4 seconds. o: out (the first 2.4 of them, counted by G.bT), i: in, b: how full he is
  gBr=()=>{const t=GA.bT===undefined||GA.bT>7.4?7.4:GA.bT;return{b:t<2.4?1-ease(t/2.4):t<3.5?0:ease(clamp((t-3.5)/3.3,0,1)),o:t<2.4?Math.sin(Math.PI*t/2.4):0,i:t>3.5&&t<6.8?Math.sin(Math.PI*(t-3.5)/3.3):0}},
  // how far the sleeper goes along with whoever walks past him (on an upright phone crown, nose and kettle stay in the picture wherever he stands), the kettle, which stands nearer to us, and what lies far off
  gLag=()=>galW()?(GA.cx-8.9)*.57:(GA.cx-8.28)*.75-2,pLag=()=>gLag()-(galW()?.15*(GA.cx-8.3):.55+.15*(GA.cx-8.28)),vFar=()=>(GA.cx-8)*.88,
  // his back rises and falls, and with it everything that is built on it; his head hardly moves
  gRise=x=>.05*Math.exp(-(((x-4.9)/2.9)**2))+.017*Math.exp(-(((x-8.8)/1.6)**2)),vUp=(x,y,q)=>.8-(.8-y)*(1+gRise(x)*q),
  gKing=(n,a,x0,x1,q)=>{const im=PICT[n].im,b=BOX[n],s=gLag(),k=imW(im)/(b[2]-b[0]),h=b[3]-b[1],m=g.getTransform(),A=m.a,l=Math.max(0,Math.floor(A*Math.max(b[0]+s,x0)+m.e)),e=Math.min(cv.width,Math.floor(A*Math.min(b[2]+s,x1)+m.e)),st=Math.max(6,Math.round(.12*A));g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha*=a;
    for(let X=l;X<e;X+=st){const w=Math.min(st,e-X),v=(X-m.e)/A-s,z=1+gRise(v+w/A/2)*q;g.drawImage(im,(v-b[0])*k,0,w/A*k,(im.naturalHeight||im.height),X,A*(b[3]-h*z)+m.f,w,A*h*z)}g.restore()},
  // from golden dust to night: 0 as long as the mist is full of light, 1 when it has gone and only the fire is left
  vNight=()=>GA.vt>0?ease(clamp((GA.vt-.6)/2.8,0,1)):0,
  /* the mist: a sea of cloud, bank behind bank, each of them a drawn shape with light on its crest. While the wall stands it fills the whole cave. Then it sinks: first to the foot of the castle, and that stands on it for a moment; then the houses come out,
     and what lies before his face stays longest, until he blows it away. A little of it stays on the ground for ever.
     vSea: how high it stands at a place (x counted as the sleeper is), vCov: how deep in it a place lies (0 out of it, 1 deep inside), vCol: its colour: golden as long as it hangs in the light, brightest round the fire, and what is left of it far from the fire takes the colour of the night */
  vSea=(x,o)=>{const t=GA.vt||0;if(!(t>0))return -13.6;const a=ease(clamp((t-.05)/1.55,0,1)),b=ease(clamp((t-2.3)/1.0,0,1)),w=ease(clamp((t-VB-.05)/1.9,0,1)),hi=lerp(-13.6,-4.5,a);if(b<=0)return hi;
      const lo=-.5-.1*Math.sin(x*.9+t*.2)+1.1*Math.exp(-(((x-13.3-pLag()+gLag())/1.7)**2)),xl=lerp(7.5,19.5,w)+(o||0),q=clamp((x-xl)/(2.1+.8*w),0,1),H=lerp(hi,-4.35,b)*(1-.3*w);return lerp(lerp(hi,lo,b),Math.min(lo,H),Math.sqrt(1-(1-q)*(1-q)))},
  vCov=(x,y)=>.97*ease(clamp((y-vSea(x)+.05)/.6,0,1)),
  vCol=(x,y,l)=>{const nt=vNight(),fx=13.3+pLag()-gLag(),q=clamp((y+9.6)/9.9,0,1),C=VCO;let j=1;while(j<3&&C[j][0]<q)j++;const A=C[j-1],B=C[j],z=clamp((q-A[0])/(B[0]-A[0]),0,1),k=nt*(1-Math.exp(-(((x-fx+.3)/4.2)**2))),f=.6*Math.exp(-(((x-fx)/3.1)**2)-((y+.9)/2.6)**2),o=[0,0,0];for(let e=1;e<4;e++)o[e-1]=Math.round(clamp(lerp(lerp(lerp(A[e],B[e],z),lerp(A[e+3],B[e+3],z),k),e===1?255:e===2?228:158,f)*l,0,255));return`!rgb(${o})`},
  VCO=[[0,82,112,92,24,52,64],[.42,166,158,96,58,84,88],[.7,238,186,104,128,112,92],[1,255,212,138,176,132,96]],
  // the banks: [height at which it lies as long as the sea is full, how fast it drifts, its heads: place, half width, height]; and the lobes along a crest, small ones on the shoulders of a head, large ones on its top
  VBK=(()=>{const R=mulb(57);return[-13.2,-10.9,-8.9,-7.0,-5.3,-3.7,-2.2,-.95].map((y,i)=>{const L=[];let x=0;while(x<21){const w=.7+R()*1.2;x+=w*(.62+R()*.26);L.push([x,w,w*(.4+R()*.32)]);x+=w*(.62+R()*.26)}return{y,v:(i%2?1:-1)*(.04+.025*(i*5%4)),L,P:x}})})(),
  VLB=(()=>{const R=mulb(91),o=[];for(let i=0;i<23;i++)o.push([.2+.62*R()**1.6,.5+R()*.42,(R()-.5)*.12]);return o})(),VLT=VLB.reduce((a,b)=>a+b[0],0),
  vHead=(b,x)=>{const q=((x%b.P)+b.P)%b.P;let m=0;for(const[c,w,h]of b.L)for(const k of[0,-b.P,b.P]){const d=(q-c-k)/w;if(d>-1&&d<1)m=Math.max(m,h*(1-d*d)**.62)}return m},
  vCrest=(Y,x0,x1,o,T,bot,lb)=>{const p=new Path2D(),n=VLB.length,off=((o%VLT)+VLT)%VLT;let x=x0-.6-off*.5,y=Y(x),k=0;p.moveTo(x-.5,bot);p.lineTo(x,y);while(x<x1+.6){const[w,h,d]=VLB[k%n];let a=x,b=y,c=0;const st=w/4;while(c<w&&a<x1+2){const A=a+st*.45,B=Y(A);c+=Math.hypot(A-a,B-b);a=A;b=B}
        const Yk=b+d*Math.min(1,w),r=Math.hypot(a-x,Yk-y)||1,nx=(Yk-y)/r,ny=-(a-x)/r,H=r*h*lb*(1+.08*Math.sin(T*.8+k*2.1)),e=.12;p.bezierCurveTo(x-(a-x)*e+nx*H,y-(Yk-y)*e+ny*H,a+(a-x)*e+nx*H,Yk+(Yk-y)*e+ny*H,a,Yk);x=a;y=Yk;k++}p.lineTo(x+.5,bot);p.closePath();return p},
  vMists=(x0,x1)=>{const G=GA,s=gLag(),T=G.T,t=G.vt||0,X0=x0-s-.2,X1=x1-s+.2,yt=G.cy-SH/2/u/G.z-.3,low=ease(clamp((t-VB-1.2)/1.6,0,1)),gr=(y,l)=>{const q=g.createLinearGradient(X0,0,X1,0);for(let i=0;i<=5;i++)q.addColorStop(i/5,vCol(lerp(X0,X1,i/5),y,l));return q};
    const E=[];for(let i=0;i<=8;i++)E.push(vSea(lerp(X0,X1,i/8)));g.save();g.translate(s,0);
    VBK.forEach((b,j)=>{const N=b.y,la=j+1===VBK.length,nx=la?.4:VBK[j+1].y;if(nx+1.6<yt)return;let d=9,m=9;for(const e of E){d=Math.min(d,e<N?0:.3*(e-N));m=Math.min(m,e<N?N:e+.3*(e-N))}if(d>1.5&&!la)return;
      const o=b.v*T,hd=1-.72*low,ob=(4.5-j)*.42,Y=x=>{const e=vSea(x,ob);return(e<N?N:e+.3*(e-N))-vHead(b,x-o)*hd},yc=clamp(m,-9.5,.1),p=vCrest(Y,X0,X1,j*2.7+o,T+j,.62,1-.55*low);
      g.save();g.globalAlpha=.3;g.translate(-.03,-.1);fl(p,gr(yc,1.02));g.restore();fl(p,gr(yc,1));
      const q=g.createLinearGradient(0,m-1.0,0,m+1.5);q.addColorStop(0,'!rgba(255,240,196,.34)');q.addColorStop(.34,'!rgba(255,232,180,.13)');q.addColorStop(.5,'!rgba(255,226,170,0)');q.addColorStop(.52,'!rgba(96,70,60,0)');q.addColorStop(1,'!rgba(96,70,60,.2)');fl(p,q)});g.restore()},
  /* a light is a pane and a glow round it. In mist there is no pane, only the glow, and that is larger: light goes through mist, lines do not */
  vPane=(w,h,k)=>k?CIR(0,0,w):RPB([-w,h,-w*1.02,-h*.3,-w*.5,-h,w*.5,-h*1.02,w*1.02,-h*.3,w,h],w*.7,.012,3),
  vLit=(x0,x1,B,fn)=>{const s=gLag(),sf=vFar();for(const o of LN){const f=o.t===2,X=o.x+(f?sf:s);if(X<x0-.8||X>x1+.8)continue;const b=o.b*(GA.vt>0?1:GA.bl);if(b>.02)fn(o,X,f?o.y:vUp(o.x,o.y,B.b),b,f?X-s:o.x)}},
  vPanes=(x0,x1,B)=>{g.save();vLit(x0,x1,B,(o,X,Y,b)=>{let c,z=1;if(o.t===0)c=own('vp'+o.n,[-o.w*1.35,-o.h*1.3,o.w*1.35,o.h*1.3],()=>{const p=vPane(o.w,o.h,o.k),q=g.createLinearGradient(0,-o.h,0,o.h);q.addColorStop(0,'!#f6b04e');q.addColorStop(.55,'!#ffe39a');q.addColorStop(1,'!#f8bc62');fl(p,q);if(!o.k&&o.w>.052){stk(PL([.004,-o.h,-.004,o.h],1),.62,'#5a3a26');stk(PL([-o.w,0,o.w,-.004],1),.62,'#5a3a26')}stk(p,.8)});
      else if(o.t===1){z=o.s;c=own('vlm',[-.06,-.07,.06,.07],()=>fl(EL(0,0,.04,.05),'!#fff0bc'))}else{z=o.r/.06;c=own('vey',[-.08,-.09,.08,.09],()=>fl(RPB([-.048,.06,-.049,-.018,-.018,-.063,.021,-.063,.049,-.015,.048,.06],.036,.004,5),'!#ffeeb8'))}
      g.globalAlpha=Math.min(1,b);g.save();g.translate(X,Y);if(o.a)g.rotate(o.a);if(z!==1)g.scale(z,z);putOwn(c);g.restore()});g.restore()},
  vGlows=(x0,x1,B)=>{const T=GA.T,glo=own('vglo',[-1,-1,1,1],()=>{const q=g.createRadialGradient(0,0,0,0,0,1);[[0,1],[.25,.5],[.6,.14],[1,0]].forEach(([p,a])=>q.addColorStop(p,`!rgba(255,157,66,${a})`));g.fillStyle=q;g.fillRect(-1,-1,2,2)});g.save();
    g.globalCompositeOperation='screen';vLit(x0,x1,B,(o,X,y,b,x)=>{const f=o.t===2,d=vCov(x,o.y)*(f?.92:1),fl=1+.05*Math.sin(T*(5+o.n%4)+o.p)+.03*Math.sin(T*13.7+o.p*3),R=(o.t===0?Math.max(o.w,.05)*(o.cr?4.4:6):f?o.r*4.8:.34*o.s)*(1+1.5*d),a=(o.t===0?(o.cr?.36:.5):f?.17:.56)*o.v*(1+.35*d);
      g.globalAlpha=Math.min(1,a*b*fl);g.drawImage(glo,X-R,y+(o.t===0?o.h*.4:0)-R,2*R,2*R)});g.restore()},
  // the soup: its steam goes up into his nose when he breathes in, and is blown away when he breathes out
  GST=[],gSteam=(dt,B)=>{const G=GA;G.stT=(G.stT||0)-dt;while(G.stT<=0){G.stT+=.045;GST.push({x:rand(12.75,14.0),y:-1.5+VK,vx:rand(-.1,.1),vy:-rand(.35,.6),t:0,T:rand(1.7,2.7),r:rand(.13,.21)})}
    for(let i=GST.length-1;i>=0;i--){const q=GST[i];q.t+=dt;const nx=11.98+gLag()-pLag(),dx=nx-q.x,dy=-2.62-q.y,d=Math.hypot(dx,dy)||1;q.vx+=(B.i*3.1*dx/d-B.o*3.4*dx/d/(1+d*d*.4)-q.vx*.9-.05)*dt;q.vy+=(B.i*3.1*dy/d-B.o*1.2-.35-q.vy*.55)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.n=clamp((d-.12)/.62,0,1);if(q.x<nx-.03)q.T=Math.min(q.T,q.t+.4);if(d<.17&&B.i>.05||q.t>q.T)GST.splice(i,1)}},
  gCook=()=>own('cook',[-.3,-.62,.3,.06],()=>{const b=SP([-.1,.02,-.13,-.16,-.09,-.3,.03,-.33,.12,-.24,.11,.02]);b._bb=[-.14,-.34,.13,.03];cel(b,'#7d6256',{sd:.03,lw:.8});cel(SP([-.12,-.25,-.02,-.36,.1,-.34,.15,-.27,.23,-.24,.14,-.2,.0,-.19]),'#7d6256',{sd:.02,lw:.75});fl(CIR(.23,-.24,.022),'#dd9088');cel(SP([-.1,-.29,.02,-.42,.12,-.36,.1,-.31,.0,-.31],.8),'#a8503f',{sd:.015,lw:.75});cel(SP([-.08,-.33,-.18,-.3,-.22,-.18,-.17,-.17,-.13,-.26,.0,-.36],.7),'#a8503f',{sd:.01,lw:.7});cel(CIR(-.2,-.165,.028),'#e8d8c0',{sd:0,lw:.65})}),
  // the fire under the kettle, the one great light down here: it flickers on whatever stands round it. VK: so much higher the kettle stands than it is painted, on its three stones
  VK=-.4,
  vFlick=()=>{const T=GA.T;return 1+.16*Math.sin(T*9)+.12*Math.sin(T*23.7+1)+.07*Math.sin(T*3.1)},
  vGlow=(x,y,r,sy,a,c)=>{g.save();g.globalCompositeOperation='screen';g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`!rgba(${c},${Math.min(1,a)})`);q.addColorStop(.4,`!rgba(${c},${Math.min(1,a*.42)})`);q.addColorStop(1,`!rgba(${c},0)`);g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()},
  gView=(x0,x1)=>{const G=GA,B=gBr(),s=gLag();{const a=PICT.view_far.im,b=BOX.view_far;g.drawImage(a,b[0]+vFar(),b[1],b[2]-b[0],b[3]-b[1])}gKing('view_mid',1,x0,x1,B.b);
    // his whiskers: three hairs that grow out of the snout and lie back over the cheek; his breath makes them tremble
    if(x1-s>10&&x0-s<11.5){const o=B.o*.05,p=new Path2D();[[11.2,-2.74,10.78,-3.0,10.3,-2.92,.02],[11.13,-2.61,10.66,-2.76,10.14,-2.56,.022],[11.19,-2.49,10.86,-2.46,10.5,-2.28,.018]].forEach(([a,b,c,d,e,f,w],i)=>{const v=o*Math.sin(G.T*(15+i*3)+i*2);d+=v*.5;f+=v;p.moveTo(a,b-w);p.quadraticCurveTo(c,d-w*.6,e,f);p.quadraticCurveTo(c,d+w*.6,a,b+w);p.closePath()});g.save();g.translate(s,0);g.scale(1,1+gRise(11)*B.b);fl(p,OUT);g.restore()}
    // the kettle with its fire, and whoever has to stir
    vPanes(x0,x1,B);if(G.vt>6)vMists(x0,x1);const pl=pLag();if(x1-pl>11.4){const im=PICT.view_pot.im,b=BOX.view_pot,T=G.T,F=vFlick();g.save();g.translate(pl,0);vGlow(13.4,-.3,3.1,.92,.4*F,'255,160,74');
      {const a=Math.sin(T*1.7);g.save();g.translate(0,VK);g.save();g.translate(14.78,-1.42);g.rotate(-.05-.05*a);putOwn(gCook());g.restore();const X=13.62+.26*Math.cos(T*1.7),Y=-1.42+.05*Math.sin(T*1.7);const o=PL([14.86+.03*a,-1.86,X,Y],1);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.045+OLW*1.4/K;g.stroke(o);g.strokeStyle='#a8845a';g.lineWidth=.045;g.stroke(o);
        g.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1]);g.restore()}
      {const P=[new Path2D(),new Path2D(),new Path2D()];[[12.86,.27,.4],[13.12,.33,.58],[13.42,.36,.5],[13.7,.32,.62],[13.96,.25,.38]].forEach(([x,w,h],i)=>{const z=T*(5.2+i*.7)+i*2.1;aTongue(P,x+.02*Math.sin(z),.03,w+.03*Math.sin(z*1.3),h*(1+.2*Math.sin(z)+.14*Math.sin(z*2.3)),.2*Math.sin(z*.8))});aTongues(P)}
      vGlow(13.4,-.12,1.6,.8,.42*F,'255,140,58');vGlow(13.4,-.14,.75,.62,.4*F,'255,214,130');
      g.globalCompositeOperation='screen';for(const q of GST){const a=.17*Math.min(1,q.t*3)*Math.min(1,(q.T-q.t)*.9)*(q.n===undefined?1:q.n),r=q.r*(1+q.t*1.1)*(.4+.6*(q.n===undefined?1:q.n));if(a<.02)continue;const c=bit('steam',.5,()=>{const h=g.createRadialGradient(0,0,0,0,0,.5);h.addColorStop(0,'!rgba(255,232,190,.75)');h.addColorStop(.45,'!rgba(255,220,170,.36)');h.addColorStop(1,'!rgba(255,210,150,0)');g.fillStyle=h;g.fillRect(-.5,-.5,1,1)});g.globalAlpha=a;putBit(c,q.x,q.y,0,r*2)}g.restore()}
    if(!(G.vt>6))vMists(x0,x1);vGlows(x0,x1,B)},
  /* ---- he before it, with his back to us. His head follows what comes out of the mist: slowly back, up to the points of the castle, until his cap slips and he has to hold it; and when it breathes out and has a face, half a step back ---- */
  vLook=()=>{const o=vLook0(),L=LF,k=(L.ph==='d'?1:L.ph==='o'?1-ease(clamp((L.t-3.2)/.8,0,1)):0)*ease(clamp(L.k*2,0,1));if(k<.01)return o;const dx=lfX()-A.p.x;o.q=lerp(o.q,Math.sign(dx)*Math.min(.62,Math.abs(dx)*.5),k);o.up=lerp(o.up,clamp((L.h-.2)/(Math.abs(dx)*.55+1.6),0,.9),k);return o},
  vLook0=()=>{const G=GA,t=G.vt||0,B=gBr(),e=(a,b)=>ease(clamp((t-a)/(b-a),0,1)),hop=k=>k>0&&k<1?Math.sin(Math.PI*k):0,far=t>8,w=Math.sin(G.T*.42),
      up=far?.42+.3*w:e(.9,2.3)*(1-.62*e(VB+.75,VB+1.35)),sl=e(1.95,2.12),bk=e(2.75,3.0),hk=e(2.05,2.24)*(1-e(3.05,3.3)),d=Math.sign(11+gLag()-A.p.x)||1;
    return{up,q:d*(far?.3+.12*Math.sin(G.T*.3):.12*e(.6,1.4)+.26*e(VB+.7,VB+1.25)),v:.004*Math.sin(G.T*2.1)+.16*B.o*(.7+.3*Math.sin(G.T*11)),cp:[0,.1*sl*(1-bk),.1*sl*(1-bk)],hk,h:hk>.02?[lerp(.41,.385,hk),lerp(-.2,-.83+.05*(1-bk),hk)]:null,st:e(VB+.95,VB+1.2),hp:.09*hop((t-VB-.95)/.25)}},
  // turned to one side he feels it too: the breath goes past him along the ground
  vWind=()=>{const B=gBr(),T=GA.T;return B.o>.05?{bu:.22*B.o,bw:Math.sin(T*13)*.5*B.o,cp:[0,0,-.02*B.o]}:null},
  vStep=(t0,dt)=>{const G=GA,t=G.vt,d=x=>t0<x&&t>=x;
    [[.45,0,.3],[.92,2,.34],[1.36,4,.38],[1.78,5,.42],[2.18,7,.42],[2.56,8,.36],[VB+.95,4,.26],[VB+1.4,3,.24],[VB+1.85,0,.28]].forEach(([q,i,v])=>{if(d(q))snd('note',v,.5,undefined,0,i)});
    if(d(2.0)&&A.p.idle>1.5)sfx('crp',.25,1.3);if(d(VB+1.18)&&A.p.idle>1.5)sfx('stR',.4,1);
    // the air down here is full of fine dust, and it goes with his breath: toward his nose, and away from it
    if(Math.random()<dt*13){const w=SW/u/G.z/2;MOT.push({x:G.cx+rand(-w,w),y:-rand(.1,1)*rand(.3,5.5),vx:0,vy:0,r:rand(.007,.019),p:rand(0,6),t:0,T:rand(2.6,5),w:1})}
    const B=gBr(),nx=11.9+gLag();if(B.o>.02||B.i>.02)for(const q of MOT){const x=q.x-nx,y=q.y+2.5,r=1/(1+(x*x+y*y)*.09);q.vx+=((x>0?1:.55)*B.o*5.2*(x<0?-1:1)*(Math.abs(x)<.3?.3:1)-B.i*1.7*Math.sign(x))*r*dt;q.vy+=(B.o*.9*Math.sin(q.p+G.T*2))*r*dt}};
