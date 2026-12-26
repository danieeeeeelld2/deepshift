/* ---- the gallery: a stretch of the old mine whose roof came down one night, years ago, and the place he lands in. Behind the heap of stones there is light, and in the light is whoever has been knocking back all the time:
   it wears a saucepan on its head, slips through the heap before he can look, and from then on does whatever he does, on the other side of the wall. Whatever he knocks out shows a piece of what lies behind; when the wall has had enough it all comes down.
   Counted in the units of the fights (he is .98 of them): y 0 the ground, x 2.5 the shaft he comes out of. The stones come from 0_heap.js, the pictures from v3/paint/fallen.js and view.js.
   GA.ph: l he comes down, p the wall stands, c it falls, v one sees what was behind it ---- */
Object.assign(BOX,{gal_w:[-1.6,-10.1,5.6,.1],gal_g:[-1.6,-.75,17.6,.95],gal_f:[-1.6,-9.8,17.6,4.8],view_far:[-1.2,-12.4,17.8,.8],view_mid:[0,-12.4,15,.8],view_lit:[0,-12.4,15,.8],view_pot:[11.6,-3.8,16,.8]});
const GPS=['gal_w','gal_g','gal_f','heap_a','heap_b','view_mid','view_lit','view_far','view_pot'],galOk=()=>GPS.every(ready),GSC=.98,GLX=2.5,GLY=.2,GA={ph:'',T:0},GF_=new Map(),
  galW=()=>SW/SH>.78,galU=()=>galW()?Math.max(clamp(SW/13,48,132),SW/18.4):clamp(SW/5.55,54,112),galTop=()=>SH*(galW()?.682:.69),
  // everything the fights need to know about the picture
  galFit=()=>{u=U=galU();GY=0;camX=0;VW=SW/u;OLW=clamp(u*.022,1.25,2.5);V.top=galTop()/u},
  inGal=fn=>{const s=[u,U,GY,camX,OLW];galFit();try{return fn()}finally{u=s[0];U=s[1];GY=s[2];camX=s[3];OLW=s[4]}},
  // the heap of earth under the shaft: he walks over it
  mh=x=>x<1.25||x>3.75?0:.27*Math.sin(Math.PI*clamp((x-1.25)/2.5,0,1))**.8;
/* ---- the stones. st: 0 it lies there, 1 it is split and light comes through it, 2 it is gone ---- */
const GC=(()=>{const f=low=>{const L=HEAP.S.map((o,i)=>{const b=bbOf(o.p);return{i,b,w:b[2]-b[0]+.2,h:b[3]-b[1]+.2,l:o.c[1]>-3.2}}).filter(c=>c.l===low).sort((a,b)=>b.h-a.h||a.i-b.i),o={};let x=0,y=0,r=0;L.forEach(c=>{if(x+c.w>10){x=0;y+=r;r=0}o[c.i]=[x,y,c.w,c.h,c.b[0]-.1,c.b[1]-.1];x+=c.w;r=Math.max(r,c.h)});return o};return{heap_a:f(true),heap_b:f(false)}})(),
  HB=[3.1,-10.05,16.95,.5],GH={st:[],ck:[],v:[],c:null,k:0,n:0},
  galLit=y=>{const q=clamp(-y/6,0,1);return q<.3?mix('#ffd58a','#f3b45e',q/.3):q<.62?mix('#f3b45e','#a8a866',(q-.3)/.32):mix('#a8a866','#4f7f66',(q-.62)/.38)},
  hAt=i=>{const n=GC.heap_a[i]?'heap_a':'heap_b',[x,y,w,h,a,b]=GC[n][i],im=PICT[n].im,q=im.naturalWidth/10;return[im,x*q,y*q,w*q,h*q,a,b,w,h]},
  // light that comes round its edge out of the holes that weren't there before
  hRim=(i,V)=>{const P=HEAP.S[i].p,N=V.filter(v=>{for(let k=0;k<P.length;k+=2)if(Math.hypot(P[k]-v[0],P[k+1]-v[1])<v[2]+.42)return 1;return 0});if(!N.length)return;const p=SP(P,.72);g.save();g.clip(p);g.globalCompositeOperation='screen';g.lineJoin='round';
    [[.17,.1],[.1,.2],[.055,.36],[.026,.75]].forEach(([w,a])=>N.forEach(v=>{const q=g.createRadialGradient(v[0],v[1],v[2]*.6,v[0],v[1],v[2]+.62),c=galLit(v[1]);q.addColorStop(0,rgba(hi(c,.12),a));q.addColorStop(.6,rgba(c,a*.6));q.addColorStop(1,rgba(c,0));g.strokeStyle=q;g.lineWidth=w*2;g.stroke(p)}));g.restore();ink(p,1.05)},
  hOne=(i,k)=>{const q=hAt(i);g.save();g.globalCompositeOperation='source-atop';g.shadowColor='rgba(18,9,14,.8)';g.shadowBlur=.07*k;g.shadowOffsetX=4000+.03*k;g.shadowOffsetY=.06*k;g.drawImage(q[0],q[1],q[2],q[3],q[4],q[5]-4000/k,q[6],q[7],q[8]);g.restore();g.drawImage(...q);if(GH.v.length)hRim(i,GH.v);const c=GH.ck[i];if(c&&GH.st[i]===1){
      // split right through: one sees the light behind it
      const p=SP(HEAP.S[i].p,.72);g.save();g.clip(p);g.save();g.globalCompositeOperation='screen';g.lineJoin='round';[[.3,.1],[.19,.16],[.1,.3]].forEach(([w,a])=>{g.lineWidth=w;g.strokeStyle=rgba(galLit(c.y),a);g.stroke(c.l)});g.restore();g.globalCompositeOperation='destination-out';g.fill(c.p);g.globalCompositeOperation='source-over';stk(c.p,.8);g.restore()}},
  hOn=fn=>{const c=GH.c,x=c.getContext('2d'),sg=g,sk=K,k=GH.k;g=x;K=galU();x.save();x.setTransform(k,0,0,k,-HB[0]*k,-HB[1]*k);try{fn(k)}finally{x.restore();g=sg;K=sk}},
  // the heap as it lies there now, kept in one picture; painted a few stones at a time while he is still falling
  hBuild=n=>{if(!galOk())return false;const k=Math.min(galU()*dpr,170);if(!GH.c||Math.abs(GH.k-k)>.01){GH.c=GH.c||document.createElement('canvas');GH.c.width=Math.ceil((HB[2]-HB[0])*k);GH.c.height=Math.ceil((HB[3]-HB[1])*k);GH.k=k;GH.n=0}if(GH.n>=HEAP.S.length)return true;hOn(k=>{for(let m=0;m<n&&GH.n<HEAP.S.length;m++,GH.n++)if(GH.st[GH.n]!==2)hOne(GH.n,k)});if(GH.n>=HEAP.S.length&&FR.length)fBake();return GH.n>=HEAP.S.length},
  hPatch=(a,b,c,d)=>hOn(k=>{const X=v=>v-HB[0],Y=v=>v-HB[1];a=Math.floor(X(a)*k)/k+HB[0];b=Math.floor(Y(b)*k)/k+HB[1];c=Math.ceil(X(c)*k)/k+HB[0];d=Math.ceil(Y(d)*k)/k+HB[1];g.beginPath();g.rect(a,b,c-a,d-b);g.clip();g.clearRect(a,b,c-a,d-b);HEAP.S.forEach((o,i)=>{if(GH.st[i]===2)return;const q=bbOf(o.p);if(q[2]+.2>a&&q[0]-.2<c&&q[3]+.2>b&&q[1]-.2<d)hOne(i,k)})}),
  hAll=()=>{GH.n=0;GH.k=0},
  // how far a point is from a stone, 0 inside it
  hDist=(i,X,Y)=>{const P=HEAP.S[i].p,n=P.length/2;let in_=0,d=9;for(let a=0,b=n-1;a<n;b=a++){const x1=P[a*2],y1=P[a*2+1],x2=P[b*2],y2=P[b*2+1];if((y1>Y)!==(y2>Y)&&X<(x2-x1)*(Y-y1)/(y2-y1)+x1)in_=!in_;const l=(x2-x1)**2+(y2-y1)**2,t=clamp(((X-x1)*(x2-x1)+(Y-y1)*(y2-y1))/(l||1),0,1);d=Math.min(d,Math.hypot(X-x1-t*(x2-x1),Y-y1-t*(y2-y1)))}return in_?0:d},
  // the split: it runs from edge to edge through the place where he struck, in corners, with a smaller one going off from it; and the two halves it makes
  hSplit=(i,X,Y,seg)=>{const o=HEAP.S[i],P=o.p,n=P.length/2,R=mulb(i*13+5),x0=lerp(X,o.c[0],.35),y0=lerp(Y,o.c[1],.35),a=-Math.PI/2+(R()-.5)*1.1,cx=Math.cos(a),cy=Math.sin(a),E=[null,null];
    for(let j=0;j<n;j++){const x1=P[j*2]-x0,y1=P[j*2+1]-y0,m=(j+1)%n,x2=P[m*2]-x0,y2=P[m*2+1]-y0,s1=x1*cy-y1*cx,s2=x2*cy-y2*cx;if(s1*s2>0||s1===s2)continue;const t=s1/(s1-s2),x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,d=x*cx+y*cy,k=d>0?1:0;if(!E[k]||Math.abs(d)>Math.abs(E[k][0]))E[k]=[d,x+x0,y+y0,j]}
    if(!E[0]||!E[1])return null;const L=[],m=Math.max(seg?3:4,Math.round((E[1][0]-E[0][0])/(seg||.17)));for(let j=0;j<=m;j++){const d=lerp(E[0][0],E[1][0],j/m+(j%m?(R()-.5)*.1:0)),v=j%m?(j%2?1:-1)*(.02+R()*.045)*(o.s+.4):0;L.push([x0+cx*d-cy*v,y0+cy*d+cx*v])}
    const w=j=>.012+.023*Math.sin(Math.PI*clamp(j/m,.04,.96)),A=[],B=[];L.forEach(([x,y],j)=>{const b=L[Math.max(0,j-1)],c=L[Math.min(m,j+1)],dx=c[0]-b[0],dy=c[1]-b[1],l=Math.hypot(dx,dy)||1;A.push([x-dy/l*w(j),y+dx/l*w(j)]);B.unshift([x+dy/l*w(j),y-dx/l*w(j)])});
    const p=PL([...A,...B].flat(),1);p.closePath();{const j=Math.max(1,Math.round(m*(.35+.3*R()))),s=R()<.5?1:-1,[x,y]=L[j],l=o.s*(.24+.14*R()),X1=x-cy*s*l*.55+cx*l*.24,Y1=y+cx*s*l*.55+cy*l*.24,X2=x-cy*s*l+cx*l*.2,Y2=y+cx*s*l+cy*l*.2;p.moveTo(x-cx*.022,y-cy*.022);p.lineTo(X1-cx*.013,Y1-cy*.013);p.lineTo(X2,Y2);p.lineTo(X1+cx*.013,Y1+cy*.013);p.lineTo(x+cx*.022,y+cy*.022);p.closePath()}
    const half=(a,b,M)=>{const q=M.slice();for(let j=(a[3]+1)%n,c=0;c<n;c++,j=(j+1)%n){q.push([P[j*2],P[j*2+1]]);if(j===b[3])break}const h=PL(q.flat(),1);h.closePath();let x=0,y=0;q.forEach(v=>{x+=v[0];y+=v[1]});return{p:h,x:x/q.length,y:y/q.length}};
    return{p,l:PL(L.flat(),1),y:y0,h:[half(E[1],E[0],L),half(E[0],E[1],L.slice().reverse())]}};
/* ---- what flies about: pieces of stone (they go out into the light and are gone), chips and dust ---- */
const GPI=[],GCH=[],GCK=[[-.5,-.1,-.1,-.42,.42,-.2,.5,.2,0,.4,-.42,.24],[-.46,.05,-.12,-.38,.3,-.34,.48,.05,.1,.36,-.3,.32],[-.5,-.06,.05,-.3,.5,.0,.14,.3,-.36,.22],[-.4,-.24,.2,-.42,.5,.1,.06,.42,-.4,.2],[-.5,.1,-.2,-.24,.36,-.28,.42,.22,-.1,.3]],
  gChip=(i,k)=>own('gch'+i+(k?'k':''),[-.62,-.62,.62,.62],()=>{const p=PL(GCK[i],1);p.closePath();p._bb=[-.5,-.45,.5,.45];cel(p,(k?['#54444a','#4a3c42','#5c4a4e','#4e4045','#574648']:['#7d6a5e','#6e5d56','#8a7566','#75645c','#806c5c'])[i],{sd:.22,lw:1.5,sc:k?'#35292f':'#4b3b3c'})}),
  gChips=(x,y,n,k,d)=>{for(let i=0;i<n;i++)GCH.push({i:(Math.random()*5)|0,x:x+rand(-.08,.08),y:y+rand(-.1,.1),vx:(d||0)*-rand(.2,1.6)*k+rand(-1,1)*k,vy:-rand(.6,2.6)*k,a:rand(0,6),va:rand(-12,12),r:rand(.035,.085)*Math.min(1.3,k),fl:GLY+rand(-.05,.22),t:0,T:rand(1.3,2.2)})},
  gDust=(x,y,n,k,c)=>{for(let i=0;i<n;i++){puff(x+rand(-.1,.1)*k,y+rand(-.08,.08)*k,rand(-.9,.9)*k,-rand(.1,.7)*k,rand(.06,.12)*k,rand(.5,.9),i*.02);DUS[DUS.length-1].c=c===undefined?2:c}},
  gFly=dt=>{for(let i=GPI.length-1;i>=0;i--){const q=GPI[i];q.t+=dt;q.vy+=(q.g||11)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;q.s=1-q.b*ease(clamp(q.t/.5,0,1));if(q.y>3.2+q.y0||q.t>3)GPI.splice(i,1)}
    for(let i=GCH.length-1;i>=0;i--){const q=GCH[i];q.t+=dt;if(q.y<q.fl||q.vy<0){q.vy+=9.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y>=q.fl&&q.vy>0){q.y=q.fl;if(q.vy>1.1){q.vy*=-.3;q.vx*=.5;q.va*=.4}else{q.vy=0;q.vx=0;q.va=0;/* what rolled behind a stone is not seen any more */if(q.k&&FB.some(b=>b.st&&!b.bk&&Math.abs(b.x-q.x)<b.hw&&q.fl<b.y+fHalf(b)*.95))q.T=q.k=0}}}if(q.t>q.T&&!q.k)GCH.splice(i,1)}dusStep(dt)};
/* ---- whoever it is behind the wall ---- */
const RZ=1.2,PRW=1.95,// (PRW: half the width of its picture; its ladle reaches a long way out in front)
  // its saucepan, upside down; its handle sticks out behind and has a hole at its end to hang it up by. It is counted from the crown of the head
  potR=()=>{const hd=cornerP([-.2,-.035,'c',-.5,-.075,-.66,-.1,-.74,-.1,'c',-.79,-.09,-.79,-.03,-.74,-.022,'c',-.64,-.02,-.45,.0,-.2,.022,'c']);cel(hd,'#5c636c',{sd:.02,lw:.95});fl(EL(-.735,-.06,.022,.016),OUT);
    const p=cornerP([-.205,.0,'c',-.2,-.12,-.17,-.215,'c',-.06,-.235,.07,-.235,.18,-.215,'c',.21,-.12,.215,.0,'c',.08,.02,-.08,.02,-.205,.0,'c']);p._bb=[-.21,-.24,.22,.02];cel(p,'#6f7781',{sd:.055,dx:.6,dy:.3,sc:'#4b515a',lw:1});g.save();g.clip(p);stk(SO([-.12,-.19,-.135,-.11,-.13,-.03]),.7,'#a4adb5');fl(SP([.04,-.13,.09,-.15,.13,-.11,.1,-.07,.05,-.08],.8),rgba('#8a5a3c',.6));g.restore();
    const r=cornerP([-.245,-.028,'c',-.1,-.012,.1,-.012,.255,-.028,'c',.262,-.005,.255,.022,'c',.1,.042,-.1,.042,-.245,.022,'c',-.252,.0,-.245,-.028,'c']);cel(r,'#838b94',{sd:.02,lw:.95})},
  // the ladle it knocks with: the end of its handle between the teeth
  ladR=()=>{const h=SO([.3,.085,.5,.075,.72,.03,.82,-.02]);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.036+OLW*1.7/K;g.stroke(h);g.strokeStyle='#8f979f';g.lineWidth=.036;g.stroke(h);
    const b=SP([.79,-.045,.98,-.05,1.13,-.03,1.12,.06,1.05,.135,.95,.155,.85,.125,.79,.04],.9);b._bb=[.78,-.05,1.14,.16];cel(b,'#858e98',{sd:.04,dx:.3,sc:'#59606a',lw:.95});const o=EL(.96,-.04,.17,.032);cel(o,'#4e545d',{sd:0,lw:.85})};
{const h0=ratHead;ratHead=(P,o)=>{if(!P.pot)return h0(P,o);if(P.pot.l)ladR();h0(P,o);const q=P.pot;if(q.on!==0){g.save();g.translate(.1+(q.x||0),-.16+(q.y||0));g.rotate(-.1+(q.a||0));if(q.f)g.scale(-1,1);potR();g.restore()}}}
const ratP=R=>{const P={fur:'#8d7563',walk:R.walk,t:GA.T,br:GA.T*3,seed:3,wind:R.wd,lunge:R.lu,sq:R.sq,hd:R.hd,sn:R.sn,ang:0,mild:1,stun:R.bl||0,gape:R.gp||0,pot:{l:1,x:R.px,y:R.py,a:R.pa,f:R.pf,on:R.po?0:1},gt:gaitOf(R,R.x,R.walk,GA.T,RZ,.125)};if(R.h>0)P.air=[R.h/RZ,R.tn||0];return P},
  ratY=()=>{const R=GA.R;return GLY+.02-.27*(R.in>1?1:R.in?ease(clamp((R.x-4.5)/.7,0,1)):0)},
  ratG=()=>{const R=GA.R,Y=ratY();tf(R.x,Y,RZ,()=>{g.scale(R.f*(R.fw||1),1);if(R.rl>=0){// a ball of fur: it does that too
      const k=R.rl;g.translate(0,-.24-.12*Math.sin(Math.PI*k));g.rotate(TAU*eo(k));g.scale(.86,.86);g.translate(.05,.27);ratArt(Object.assign(ratP(R),{sq:.16,curl:1,sn:.9,pot:{l:0,on:0}}))}else ratArt(ratP(R))});
    if(R.po)tf(R.po.x,Y-R.po.y,RZ,()=>{g.rotate(R.po.a);g.translate(0,.1);potR()})};
const // behind the wall it does what he does. It walks along with him, a little ahead, and stops a moment too late; it rolls when he rolls; what he knocks it knocks back, and once more
  potCopy=dt=>{const R=GA.R,p=A.p,T=GA.T;if(GA.ph!=='p'&&!R.out){R.go=(R.go||0)+dt;R.hd=Math.min(1,R.go*9);R.kn=null;R.pend=0;R.v=0;if(R.go>.34){R.out=1;R.rl=-1;sfx('ratD',.3,1.4)}}R.H.push([T,p.x,p.face,p.roll?1:0]);while(R.H.length>2&&R.H[1][0]<T-.22)R.H.shift();const h=R.H[0],gone=GA.ph!=='p',t0=clamp(h[1]+h[2]*2.02,4.9,14.1);R.sl=Math.abs(h[1]-(R.hx0===undefined?h[1]:R.hx0))>.004||R.rl>=0?0:(R.sl||0)+dt;R.hx0=h[1];if(R.sl<.12)R.to=null;else if(R.to===null||R.nv!==GH.v.length){let b=null,bd=2.1;R.nv=GH.v.length;for(const v of HEAP.v.concat(GH.v)){if(v[1]<-1.2||v[2]<.29)continue;const e=Math.sign(v[0]-p.x)||1,x=v[0]+e*.46,d=Math.abs(v[0]-t0)+(Math.abs(v[0]-p.x)<.95?1.6:0)-v[2]*.5;if(d<bd&&x>4.7&&x<14.3){bd=d;b=x}}R.to=b}const tx=R.to===null||R.to===undefined?t0:R.to;
    const kn=R.kn,busy=kn||R.rl>=0;let w=clamp((tx-R.x)*6.5,-5,5);if(Math.abs(tx-R.x)<.1)w=0;if(busy)w=0;if(R.vw&&!w&&!busy){R.pv=(R.pv||0)+5*R.f;sfx('dpot',.16,1.35)}R.vw=w;if(!R.out){R.v+=(w-R.v)*Math.min(1,dt*11);const s=R.v*dt;R.x+=s;R.walk+=Math.abs(s)*stepsPer({k:'rat',sc:RZ},Math.abs(R.v))}
    if(Math.abs(R.v)>.5)R.want=Math.sign(R.v);else if(!busy)R.want=Math.sign(p.x-R.x)||1;if(R.want!==R.f&&R.fw>-1){R.fw-=dt*16;if(R.fw<=0){R.f=R.want;R.fw=.02;R.tu=1}}else R.fw=Math.min(1,R.fw+dt*16);
    // a roll: the saucepan goes its own way, and it puts it on again the wrong way round
    if(h[3]&&!R.hr&&R.rl<0){R.rl=0;R.rd=h[2];R.f=h[2];R.fw=1;R.po={x:R.x,y:.62,vx:h[2]*1.6,vy:1.6,a:0,va:h[2]*-13,n:0}}R.hr=h[3];
    if(R.rl>=0){R.rl+=dt/.46;R.x+=R.rd*3.6*dt*(1-R.rl*.6);if(R.rl>=1){R.rl=-1;R.sq=.14}}
    if(R.po){const q=R.po;q.vy-=13*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y<0){q.y=0;q.n++;sfx('dpot',.34/q.n,1.25+.1*q.n);q.vy=Math.abs(q.vy)*.42;q.vx*=.6;q.va*=.45}if(q.n>2&&R.rl<0){R.po=null;R.pf=1-R.pf;R.pv=-8;sfx('tock',.24,1.3)}}
    // its answer: it counts what he does, waits until he has done, and knocks as often and once more. When he goes on and on it simply joins in
    if(R.pend&&!kn&&R.rl<0&&(T-R.tp>.44||R.pend>3&&T-R.tp<.05)){const jn=T-R.tp<.05;R.kn={n:jn?1:Math.min(R.pend+1,5),t:-(Math.abs(p.x-R.x)>3?.2:0),i:0,x:R.hx};if(!jn)R.pend=0}
    if(kn){const D=.2;kn.t+=dt;const k=clamp(kn.t/D,0,1);R.f=Math.sign(kn.x-R.x)||R.f;R.fw=1;R.hd=k<.42?ease(k/.42):0;R.sn=k<.42?0:k<.62?ease((k-.42)/.2):1-ease((k-.62)/.38);R.lu=k<.42?0:.35*Math.sin(Math.PI*clamp((k-.42)/.58,0,1));if(k>=.6&&!kn.h){kn.h=1;potHit(kn.x,kn.i)}if(k>=1){kn.t=0;kn.h=0;if(++kn.i>=kn.n){R.kn=null;R.sn=R.hd=R.lu=0}}}
    else{const c=p.ch&&p.ch.t>.12;R.wd+=((c?1:0)-R.wd)*Math.min(1,dt*9);// it draws back when he draws back
      const still=Math.abs(R.v)<.2;R.idle=still&&p.idle>1.2&&!p.sw?R.idle+dt:0;const n=R.idle;R.sn=n>8.6?.75*ease(clamp((n-8.6)/1.2,0,1))+.04*Math.sin(T*2):0;R.hd=n>2.6&&n<8?.18+.12*Math.sin(T*1.7):.12;
      // when nothing happens it drums on its saucepan, and in the end it nods off
      if(n>3&&n<8){const q=(n-3)%2.1;[0,.16,.32,.62].forEach((z,j)=>{if(q>=z&&q-dt<z){R.pv=(j%2?-1:1)*2.6;sfx('dpot',.13,1.5+.12*(j%2))}})}if(n>9.6&&n-dt<=9.6){R.pf=0;R.pv=5}}
    R.pv=(R.pv||0)+(-190*R.pa-9*(R.pv||0))*dt;R.pa=clamp(R.pa+R.pv*dt,-.9,.6);R.sq*=Math.exp(-dt*9);
    if(gone&&R.out){R.f=1;R.fw=1;R.hd=.1;R.sn=0;R.wd=0;R.lu=0;R.x+=5.6*dt;R.walk+=5.6*dt*stepsPer({k:'rat',sc:RZ},5.6)}},
  // its knock on the other side of the wall: chips jump off on this side, and now and then a stone splits
  potHit=(x,i)=>{sfx('kn',.5,1.25+.05*(i%3));sfx('dpot',.1,1.7);GA.hsh=Math.max(GA.hsh,.4);const y=-.42;gChips(x,y,2,.7);gDust(x,y,1,.6);GA.R.ans++;if(GA.nh>1&&GA.R.ans%2===0){const j=galStone(x,y,1);if(j)gCrack(j.i,j.x,j.y)}};
/* ---- the wall ---- */
const galCan=i=>{const c=HEAP.S[i].c;return c[1]>-1.95&&c[0]>3.95&&c[0]<14.7&&GH.st[i]!==2},
  // the stone he means: the one under the iron or the nearest to it; one that is split already goes first. w: only whole ones
  galStone=(X,Y,w,f)=>{let b=-1,bd=.62,at=null;const A_=[[0,0,0],[.02,.26,.06],[-.05,-.42,.12],[-.2,-.85,.26],[-.42,-1.15,.42]];HEAP.S.forEach((o,i)=>{if(!galCan(i)||w&&GH.st[i])return;for(const[dx,dy,c]of f?A_:A_.slice(0,1)){const x=X+dx*(f||1),y=Y+dy,d=hDist(i,x,y)+c-(GH.st[i]===1?.3:0);if(d<bd){bd=d;b=i;at=[x,y]}}});return b<0?null:{i:b,x:at[0],y:at[1]}},
  // there is only a hole where the iron comes down: it goes in, and takes the edge of the next stone with it. No blow at the wall is ever for nothing
  galNext=(X,Y)=>{let b=-1,bd=1.9;HEAP.S.forEach((o,i)=>{if(!galCan(i))return;const d=hDist(i,X,Y)-(GH.st[i]===1?.3:0);if(d<bd){bd=d;b=i}});if(b<0)return null;const c=HEAP.S[b].c;let t=0;while(t<.96&&hDist(b,lerp(X,c[0],t),lerp(Y,c[1],t))>.03)t+=.08;return{i:b,x:lerp(X,c[0],t),y:lerp(Y,c[1],t)}},
  hBox=(i,m)=>{const b=bbOf(HEAP.S[i].p);return[b[0]-m,b[1]-m,b[2]+m,b[3]+m]},
  gCrack=(i,X,Y)=>{const s=hSplit(i,X,Y);if(!s)return gOut(i,X,Y);GH.ck[i]=s;GH.st[i]=1;hPatch(...hBox(i,.12));sfx('crack',.5,rand(.95,1.1))},
  // it gives way: its halves go out backwards into the light and are gone; here one has only the crumbs
  gOut=(i,X,Y)=>{const o=HEAP.S[i],c=GH.ck[i],q=hAt(i);GH.st[i]=2;GA.out++;GH.v.push([o.c[0],o.c[1],o.s*.42]);(c?c.h:[{p:SP(o.p,.72),x:o.c[0],y:o.c[1]}]).forEach((h,j)=>GPI.push({q,p:h.p,cx:h.x,cy:h.y,x:0,y:0,y0:-h.y,vx:(h.x-o.c[0])*2.4+rand(-.2,.2),vy:-1.5-rand(0,.5),a:0,va:(h.x-o.c[0]||.3)*4+rand(-1,1),s:1,b:.3,t:0}));hPatch(...hBox(i,.34));
    sfx('rubble',.55,rand(.95,1.1));sfx('brk',.3,1.4);gChips(o.c[0],o.c[1],6,1);gDust(o.c[0],o.c[1],4,1.1);GA.fl_=GA.T},
  // the stones of the frame and the old rock beside it: they give chips and a knock, and stay where they are
  galHit=(s,W)=>{const p=A.p,hv=!!W.heavy,f=p.face,X=p.x+f*(hv?1.0:.93),Y=-.4,R=GA.R;if(GA.ph==='c')return;const q=GA.ph==='p'?galStone(X,Y,0,f)||(X>3.9&&X<14.8?galNext(X,Y):null):null,any=q||X<3.4||X>14.8||HEAP.S.some((o,i)=>GH.st[i]!==2&&hDist(i,X,Y)<.4);if(!any)return;GA.nh++;
    const x=q?q.x:X,y=q?q.y:Y;if(GA.ph==='p'){R.pend++;R.tp=GA.T;R.hx=X}A.stop=hv?.09:W.big?.065:.045;shake(hv?.05:W.big?.03:.018);sfx(hv||W.big?'pickP':'pick',1,hv?.9:1);if(hv)sfx('stomp',.35,1.2);gChips(x,y,hv?7:W.big?5:3,hv?1.3:1,f);gDust(x,y,hv?3:1,hv?1:.7);
    if(!q)return;GA.hsh=Math.max(GA.hsh,hv?1:.6);
    // it has had enough: what carried the rest is gone
    if(GA.out>2||GA.out>1&&hv)return galFall(x,y);
    if(GH.st[q.i]===1||hv)gOut(q.i,x,y);else gCrack(q.i,x,y);
    // a held blow goes further: a stone beside it splits as well
    if(hv){const j=galStone(x+f*.5,y,1);if(j)gCrack(j.i,j.x,j.y)}
    // one hears it before it comes: with each stone that is missing the rest settles, and dust runs out of it
    if(GA.out>1&&GH.st[q.i]===2)GA.set=.001};
// no blow goes into empty air: while he winds up he takes the step that is missing to the next stone. And the whole man strikes, not only his arms: his back goes with the wind-up and then into the blow (what he leans is added to the fight's own pose; its times are the fight's)
const galStride=dt=>{const p=A.p,s=p.sw;if(!s||GA.ph!=='p')return;const W=s.W,T=W.wu+W.act*AQ.hitAt;if(s.gs===undefined){s.gs=s.gk=0;const f=p.face,X=p.x+f*(W.heavy?1:.93),on=(d,e)=>HEAP.S.some((o,i)=>galCan(i)&&hDist(i,X+f*d,-.4)<e);if(!on(0,.1))for(let d=.1;d<.86;d+=.05)if(on(d,.03)){s.gs=d;break}}
    if(s.gs&&s.gk<1){const k=Math.min(1,(s.t+dt)/T),e=1-(1-k)*(1-k),d=s.gs*(e-s.gk);p.x+=p.face*d;p.fr+=d*2.8;p.mw=Math.max(p.mw,.7);s.gk=e}},
  galBack=()=>{const s=A.p.sw;if(!s)return 0;const W=s.W,T=W.wu+W.act*AQ.hitAt,E=W.wu+W.act+W.rec,b=W.heavy?.05:W.big?.13:.1,f=W.heavy?.17:W.big?.16:.12,t=s.t;return t<T*.55?-b*ease(t/(T*.55)):t<T?lerp(-b,f,ease((t-T*.55)/(T*.45))):f*(1-ease(clamp((t-T-.05)/(E-T-.05),0,1)))};
{const h0=aHits;aHits=(s,W)=>{h0(s,W);if(S.st==='gal'&&!s.gw){s.gw=1;galHit(s,W)}}}
const galStay=i=>{const c=HEAP.S[i].c;return c[0]<4.3&&c[1]>-2.4||c[0]>15.5&&c[1]>-2};
/* ---- how he comes down: standing on his pickaxe, whose handle rams itself into the earth that fell before him; it quivers, tips over like a felled tree with him on it, and he rolls off it onto his feet ---- */
const GKF=GSC/1.47,GG=11.4,GHL=1.047,GY1=-.3-GHL,GRM=.19,GPV=-.12,GX1=5.0,GLT={r:1.25,o:1.61,b:2.05},GTH=54*Math.PI/180,
  gInR=(x,y0,L)=>{const y=y0+.22,r=L,c=Math.cos(r),n=Math.sin(r);return[x*c+y*n,-x*n+y*c-.14]},
  // crouching, with both hands on the iron (as in the fall), and standing up on it stiff with fright
  gCr=d=>{const L=.42,a=gInR(.3/1.47,-.0136-d,L),b=gInR(.5/1.47,-.0136-d,L);return sqt(Q(0,L,.02,a,b,L2,R2,0,0,.5,-.04),d)},
  gUp=d=>sqt(Q(0,-.05,-.12,[-.47,-.62],[.55,-.6],L2,R2,0,0,.1,0),d),
  galGo=from=>{const W=galW(),uT=u,up=from&&titleOk(),p0=from&&TT.qv?TT.qv:null,r0=from?ME.rot:0,a8=from?TT.a8:0,yT=standAt(),uf=from?u*TT.z:W?clamp(SH/6.6,46,200):Math.min(SW/3.6,SH/6.9),f=from?{x:SW/2+ME.x*uf,y:SH/2+(standAt()-TT.cy)*uf,v:TT.vo*uf}:{x:SW/2-.03*uf,y:SH*.5,v:8.4*uf};
    go('gal');BITS.length=DUS.length=LUM.length=GPI.length=GCH.length=0;GF_.clear();aPtr.clear();for(const k in KEEP)if(/^(land|sky|tree|pick|earth|shaft|day_|bit)/.test(k)){KEEP[k].width=1;delete KEEP[k]}galFit();artCheck();hBuild(99);
    const z=1.47*uf/(GSC*u),y=up?GSM+(yT-21.6)/1.5:GY1-5.15,v=f.v/(u*z),h=GY1-y,tm=q=>(Math.sqrt(v*v+2*GG*q)-v)/GG;GBD.length=0;Object.assign(GA,{ph:'l',up,ut:uT,p0,r0,a8,rb:up?0:1,rt:-9,skp:0,tb:up?tm(h)-tm(GSM-.35-y):0,T:0,t:0,z,z0:z,y,y0:y,v,ti:(Math.sqrt(v*v+2*GG*h)-v)/GG,cx:GLX-(f.x-SW/2)/(u*z),cy:y-(f.y-SH/2)/(u*z),a:0,lp:'f',lt:0,out:0,nh:0,hsh:0,fl:0,fl_:-9,br:4.2,bT:3.2,bl:1,bk:0,near:0,lkk:0,wk:0,vt:0,hp:0,hv:0,hop:0,sag:0,go2:0,lad:null,lt2:0,struck:0,fin:0,lm:null,lk:null,uf:1.47*uf/GSC,D:null,walk:0});GA.cx0=GA.cx;GA.cy0=GA.cy;if(!up){const D=1.08+(GA.tb=GA.ti);GBD.push({i:0,x:GLX+.32,y:GSM,vx:0,vy:0,a:0,va:7,n:0,s:1,fl:GLY,l:1,v0:(-.86-GSM-.5*GG*D*D)/D})}potIn();A=null;
    Object.assign(ME,{x:GLX,y,vy:0,face:1,fly:0,kick:0,bu:.5,nc:0,cy:0,cv:0,kl:0,dig:0,ko:0,dang:0,tool:0,ball:-1,rot:0,sq:0,st:'wide',lk:[.3,1],hd:0,ln:0,trn:null,shk:0,pose:null,top:0,brc:0,wr:0,blk:0});S.sh=0;S.zm=1;S.film=from?0:1},
  // the stones of a new visit all lie in their places again
  galNew=()=>{GH.st.length=GH.ck.length=GH.v.length=FB.length=FR.length=0;hAll()},
  // painted ahead, a little at a time, while he stands on the pickaxe above: the heap, and he himself in his new size
  galPrep=()=>{if(!galOk())return;if(!GH.c||GH.n<HEAP.S.length||Math.abs(GH.k-Math.min(galU()*dpr,170))>.01)return void hBuild(3);if(GA.pr>3)return;GA.pr=(GA.pr||0)+1;inGal(()=>{onto('prep',-1.5,-2,1.5,.5,()=>{const n=GA.pr;inPx(()=>n===1?drawDwarf(0,0,GSC*u,{tool:'pick',q:QR,lamp0:1,nsh:1}):n===2?rollFig(0,0,GSC*u,{k:.3,D:0,X:0,v:0},{face:1,tool:'pick',lamp0:1,nsh:1}):n===3?rollFig(0,0,GSC*u,{k:.8,D:0,X:0,v:0},{face:1,tool:'pick',lamp0:1,nsh:1}):0);if(n===4){potIn();ratArt(ratP(GA.R))}})})},
  landStep=dt=>{const L=GA;L.lt+=dt;const t=L.lt,d=x=>t>=x&&t-dt<x;if(L.lp==='f'){L.v+=GG*dt;L.y+=L.v*dt;const q=ease(clamp(L.T/.22,0,1));ME.st=L.rb&&L.up&&L.rt<-L.tb+.16?'squint':'wide';ME.lk=[.4,1];setQ(L.p0&&q<1?mixP(L.p0,gCr(.12),q):gCr(.12));ME.y=L.y+.12*GSC-.033;ME.rot=L.r0*(1-q);L.a8*=Math.exp(-dt*7);if(!L.rb&&L.y>=GSM-.35){gBreak();GBD[0].v0=(-.86-GSM-.5*GG*(1.08+L.tb)**2)/(1.08+L.tb)}
      if(L.y>=GY1){L.lp='r';L.lt=0;L.y=GY1;ME.sq=.2;sfx('stomp',.8,.95);sfx('thud',.7,.9);sfx('fal',.5,1.2);sfx('crp',.6,.8);shake(.1);gDust(GLX,-.1,7,1.7);for(let i=0;i<16;i++)crumbs(GLX+rand(-.25,.25),-.15,1,1.1);for(const s of[-1,1])for(let i=0;i<5;i++){puff(GLX+s*(.2+.2*i),GLY-.02,s*rand(1.5,3.2)*(1+.25*i),-rand(.1,.5),.2-.022*i,rand(.9,1.5),i*.02);DUS[DUS.length-1].c=2}}
      if(S.film>0)S.film=Math.max(0,S.film-dt/.3)}
    else if(L.lp==='r'){const k=Math.min(1,t/.06);L.y=GY1+GRM*eo(k);L.a=.055*Math.sin(t*62)*Math.exp(-t*10);const e=ease(clamp((t-.06)/.16,0,1));setQ(mixP(gCr(.2),gUp(.0),e));ME.sq=.18*Math.exp(-t*13);ME.st=t<.1?'squint':t>.66&&t<.75?'blink':'wide';ME.lk=[.8,.4+.5*ease(clamp((t-.3)/.14,0,1))];ME.y=L.y+lerp(.2,0,e)*GSC-.033;if(d(.15))sfx('crp',.5,.7);if(d(1.02))sfx('crp',.45,.6);L.a+=.05*ease(clamp((t-1.02)/(GLT.r-1.02),0,1));if(L.skp&&t<.94)L.lt=.94;if(t>=GLT.r){L.lp='o'}}
    else if(L.lp==='o'){const q=(t-GLT.r)/(GLT.o-GLT.r);L.a=.05+(GTH-.05)*Math.pow(clamp(q,0,1),2.3);ME.sq=0;const w=Math.sin(t*30)*.05;setQ(gUp(0));ME.pose.hands=[[-.47+w,-.62-w],[.55-w,-.6-w]];ME.bu=0;ME.y=L.y-.033;ME.lk=[1,.5];if(d(GLT.r+.03))sfx('swM',.35,.8);if(t>=GLT.o){L.lp='b';L.pk={x:0,a:0,t:0};sfx('roll',.9,1);sfx('hurt',.4,1);const r=GPV-(L.y-.52);L.bx=GLX+r*Math.sin(GTH);L.by=GPV-r*Math.cos(GTH);L.bv=6.4;ME.pose=null;ME.ball=.13;ME.x=L.x_=L.bx;ME.y=L.by+.32}}
    else if(L.lp==='b'){const k=clamp((t-GLT.o)/(GLT.b-GLT.o),0,1);ME.pose=null;ME.ball=lerp(.13,1,k);L.bv+=20*dt;const y0=L.by;L.by=Math.min(-.42,L.by+L.bv*dt);if(y0<-.42&&L.by>=-.42){sfx('thud',.5,1.1);shake(.03);gDust(L.x_||4,GLY,3,1)}ME.x=L.x_=lerp(L.bx,GX1,eo(k));ME.y=L.by+.42-.1;if(k>=1){L.ph='p';L.t=0;ME.ball=-1;
        A=aNew({phase:'fight',foes:[],lo:.55,hi:14.9,p:{x:GX1,face:1}});A.t=1;A.p.swEnd=-9;sfx('stR',.5);galPads(1)}}},
/* ---- the buttons: the fight's own four, all of them at once, as soon as he is on his feet ---- */
  galPads=on=>{if(!on===!GA.pads)return;GA.pads=on?1:0;aPtr.clear();ACTL.forEach(q=>aBtn(q[1],0));const b=document.body.classList,F=$('fui'),M_=$('mv');b.toggle('fgt',!!on);b.toggle('fin',!!on);F.classList.toggle('hide',!on);F.style.display=M_.style.display=on?'':'none';if(on){LO={w:'pick',e:'',sp:[],pk:[],r:[]};insets();actLayout();$('fp').style.display='none';for(const[id,q]of GF_){const c=aHitT(q[0],q[1]);aPtr.set(id,c);if(c)aPress(c)}}},
  galDown=(id,x,y)=>{GF_.set(id,[x,y]);if(GA.ph==='l'&&GA.lp==='r'&&GA.lt>.4)GA.skp=1;if(!GA.pads||GA.fin)return;let c=x===undefined?null:aHitT(x,y);
    // until he has found the button, a touch on the picture strikes as it did up there
    if(!c&&!GA.struck&&x!==undefined&&y<$('fst').getBoundingClientRect().top-30){aPtr.set(id,'*');aPress('strike');return}aPtr.set(id,c);if(c){if(c==='strike')GA.struck=1;aPress(c)}},
  galMove=(id,x,y)=>{if(!GF_.has(id))return;GF_.set(id,[x,y]);if(!GA.pads||!aPtr.has(id))return;const o=aPtr.get(id);if(o==='*')return;const h=aHitT(x,y),c=h==='L'||h==='R'||h==='strike'?h:null;if(c!==o){if(o)aRel(o);aPtr.set(id,c);if(c)aPress(c)}},
  galUp=id=>{GF_.delete(id);const o=aPtr.get(id);aPtr.delete(id);if(o)aRel(o==='*'?'strike':o)},
  galKey=(e,on)=>{const c=AK[e.code];if(!c)return false;if(on&&!e.repeat&&GA.ph==='l'&&GA.lp==='r'&&GA.lt>.4)GA.skp=1;if(GA.pads&&!e.repeat){if(on){if(c==='strike')GA.struck=1;aPress(c)}else aRel(c)}return true},
  galOff=()=>{GF_.clear();aLetGo()};
/* ---- the clock ---- */
{const h0=playerLook;playerLook=()=>S.st==='gal'?Object.assign(h0(),{lamp0:1,lm:(m,x,y)=>{GA.lm=[m,x,y]}},GA.look||{}):h0()}
{const h0=shadowE;shadowE=(...a)=>{if(!GA.nos)h0(...a)}}
const galCam=dt=>{const G=GA;if(G.ph==='l'){const q=clamp((G.y-G.y0)/(GY1-G.y0),0,1),e=ease(clamp(G.T/G.ti,0,1));G.z=Math.exp(Math.log(G.z0)*(1-e));const cy=(SH/2-galTop())/u;if(G.lp==='f'){G.cy=lerp(G.cy0,cy,Math.pow(q,.9))}else G.cy+=(cy-G.cy)*(1-Math.exp(-dt*12))}
    const w=SW/u/G.z/2,lo=Math.max(w-1.5,galW()?w-1.3:2.6),hi=Math.max(lo,Math.min(17.4-w,galW()?99:13.1)),x=G.ph==='l'?G.lp==='b'?ME.x:galW()?ME.x:3.42:A.p.x+(A.p.face*(A.p.mv||A.p.roll?.62:.5)),tx=clamp(x,lo,hi);G.cx+=(tx-G.cx)*(1-Math.exp(-dt*(G.ph==='l'?(G.lp==='f'?3:5.5):4.2)));G.cx=Math.max(G.cx,Math.min(w-1.5,99));
    if(G.ph!=='l'){const on=G.ph==='c'&&G.t>FT[2]||G.ph==='v'&&!(A.p.mv||A.p.roll)&&(G.vt<4.5&&!G.wk||A.p.idle>1.2);if(G.ph==='v'&&(A.p.mv||A.p.roll))G.wk=1;G.lkk=clamp((G.lkk||0)+(on?dt/1.9:-dt/.7),0,1);const e=ease(G.lkk),W=galW(),gf=W?lerp(.682,SH<520?.84:.8,e):lerp(.69,.7,e),zl=Math.max(SH*gf/(u*(W?7.75:9.75)),SW/u/18.9),z1=G.ph==='p'?1:W?1:lerp(1,.9,ease(clamp(G.fl*1.2,0,1)));G.z=lerp(z1,Math.min(z1,zl),e);G.cy=(SH/2-SH*gf)/u/G.z;
      if(G.lkk>0){const w2=SW/u/G.z/2,l2=w2-1.5,h2=Math.max(l2,17.4-w2),f=clamp(10.2,A.p.x-w2+.95,A.p.x+w2-.95);G.cx=lerp(G.cx,clamp(f,l2,h2),(1-Math.exp(-dt*2.4))*e)}}},
  galStep=dt=>{const G=GA;G.T+=dt;G.t+=dt;G.d=dt;if(!G.edge&&G.ph==='p')gEdge();G.hsh*=Math.exp(-dt*9);
    if(G.ph==='l')landStep(dt);
    else{const p=A.p;let q=dt;if(A.stop>0){A.stop-=dt;q=0}else if(A.slow>0){A.slow-=dt;q*=AQ.slowK}if(q){A.t+=q;galStride(q);aPlayer(q);aSoons(q)}actHud();
      G.look=G.ph==='c'?fMe(dt):G.ph==='p'&&!G.nh&&G.t<2.6&&p.idle>=G.t-.1?{st:G.t<.12?'blink':G.t<1.1?'wide':'open',lk:[1,.5]}:p.sw?{lean:galBack()}:null;
      // he stands there and looks: with his back to us, until the player moves on
      const b=G.ph==='v'&&p.idle>1.1&&!p.sw&&!p.ch&&!p.roll&&!(p.hurt>0);G.bk=clamp(G.bk+(b?dt/.34:-dt/.1),0,1);
      if(G.ph==='c')fallStp(dt);if(G.ph==='v'){const t0=G.vt||0;G.vt=t0+dt;[[.15,0,.3],[.62,2,.34],[1.06,4,.38],[1.48,5,.42],[1.88,7,.42],[2.26,8,.36],[3.5,2,.26],[3.74,5,.26],[3.98,7,.28]].forEach(([t,i,v])=>{if(t0<t&&G.vt>=t)snd('note',v,.5,undefined,0,i)})}else G.vt=0;
      {let s=0;for(const v of HEAP.v.concat(GH.v))if(v[1]>-2.3)s+=v[2]*Math.exp(-((v[0]-p.x)**2)/1.1);G.near+=(Math.min(1,s*.75)-G.near)*Math.min(1,dt*6)}
      // whoever holds still for a long time in front of the view has seen what there is so far
      if(G.ph==='v'&&!G.fin&&G.vt>11&&p.idle>7)G.fin=1;if(G.fin){if(p.idle<.1&&S.film<.5)G.fin=0;S.film=clamp(S.film+(G.fin?dt/1.6:-dt/.4),0,1);if(S.film>=1&&G.fin)return galEnd()}}
    if(G.set>0){const t0=G.set;G.set+=dt;if(t0<.24&&G.set>=.24){sfx('crk',.6,.72);G.hsh=Math.max(G.hsh,1.1);shake(.022);for(let i=0;i<5;i++)gDust(G.cx+rand(-1.8,1.8),rand(-3.2,-1.4),1,.7);gChips(G.cx+rand(-1,1),-1.9,3,.7)}if(G.set>.6)G.set=0}
    G.rt=G.ph==='l'?G.lp==='f'?G.T-G.ti:G.lt:G.rt+dt;if(GBD.length)gBoards(dt);G.gw=G.ph!=='l'?Math.max(0,(G.gw||0)-dt/.8):G.lp==='f'?lerp(1,.5,ease(clamp((G.rt+.45)/.45,0,1))):Math.min(G.gw,Math.max(.1,.5-.4*clamp((G.lt-.2)/.9,0,1)));
    if(G.R.ph==='c')potCopy(dt);else potRun(dt);
    // the whole place breathes: every few seconds it blows dust out of the holes, and the light trembles
    G.br-=dt;if(G.br<=0){G.br+=7.4;G.bT=0;sfx('kinS',.22,.62)}G.bT=(G.bT===undefined?3.2:G.bT)+dt;gSteam(dt,gBr());G.bl=1-.16*Math.sin(Math.PI*clamp(G.bT/1.7,0,1))+.05*Math.sin(G.T*31)*Math.sin(Math.PI*clamp(G.bT/1.7,0,1));
    if(G.bT<1.3&&G.ph!=='c'&&Math.random()<dt*11){const V=HEAP.v.concat(GH.v).filter(v=>Math.abs(v[0]-G.cx)<SW/u/G.z/2&&v[1]>-4.5);if(V.length&&G.ph!=='v'){const v=V[Math.random()*V.length|0];puff(v[0],v[1]+.1,rand(-.5,.5),rand(.0,.4),rand(.05,.1),rand(.8,1.4));DUS[DUS.length-1].c=2}}
    if(G.lad){const q=G.lad;q.vy-=13*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y<=0){q.y=0;if(q.vy<-.8){q.n++;sfx('dpot',.3/q.n,2+.2*q.n);q.vy*=-.38;q.vx*=.5}else{q.vy=0;q.vx=0}q.s=1}if(q.s)q.va*=Math.exp(-dt*1.15);if(q.s&&Math.abs(q.va)<1.2){const e=Math.round(q.a/Math.PI)*Math.PI;q.a+=(e-q.a)*Math.min(1,dt*5);q.va=0}}
    gFly(dt);for(let i=BITS.length-1;i>=0;i--){const b=BITS[i];b.t+=dt;if(b.t<0)continue;if(b.y<b.fl||b.vy<0){b.vy+=9.5*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;if(b.y>=b.fl&&b.vy>0){b.y=b.fl;b.vy=b.vy>1?-b.vy*.25:0;b.vx*=.4;b.va*=.3}}if(b.t>b.T)BITS.splice(i,1)}
    galCam(dt)},
  galEnd=()=>{galPads(0);A=null;GA.ph='';galNew();if(/[?&]go=gallery\b/.test(location.search))return galGo(0);reset();size();S.film=1;TT.seen=1;ONLYF()};
/* ---- the picture ---- */
const gRims=(x,o,k)=>{let l=0,r=0;for(const v of HEAP.v.concat(GH.v)){if(v[1]<-2.7)continue;const d=v[0]-x,w=v[2]*(v[1]>-1.6?1:.6)/(1+d*d*.7);if(d>-.25)r+=w*(d<.25?.6:1);if(d<.25)l+=w*(d>-.25?.6:1)}const f=GA.fl>0?ease(GA.fl):0;r=Math.min(.95,Math.max(r*1.05,f*.9))*k;l=Math.min(.95,Math.max(l*1.05,f*.8))*k;return[[.96,-.3,.085*o,'!#ff9d4e',r*.34],[-.96,-.3,.085*o,'!#ff9d4e',l*.34],[.9,-.45,.024*o,'!#ffd08a',r],[-.9,-.45,.024*o,'!#ffd08a',l]]},
  gLay=(n,f)=>{const a=PICT[n].im,b=BOX[n],x=f===undefined?0:(GA.cx-8)*(1-f);g.drawImage(a,b[0]+x,b[1],b[2]-b[0],b[3]-b[1])},
  /* what is behind it all: the hill with the hundred windows, and it breathes. Out: the first 2.4 seconds after G.bT=0, then a pause, then in */
  gBr=()=>{const t=GA.bT===undefined||GA.bT>7.4?7.4:GA.bT;return{b:t<2.4?1-ease(t/2.4):t<3.5?0:ease(clamp((t-3.5)/3.3,0,1)),o:t<2.4?Math.sin(Math.PI*t/2.4):0,i:t>3.5&&t<6.8?Math.sin(Math.PI*(t-3.5)/3.3):0}},
  // his back rises and falls, and with it everything that is built on it; his head hardly moves
  gLag=()=>(GA.cx-10.8)*.39,
  gRise=x=>.03*Math.exp(-(((x-4.9)/2.9)**2))+.012*Math.exp(-(((x-8.9)/1.7)**2)),
  gKing=(n,a,x0,x1,q)=>{const im=PICT[n].im,b=BOX[n],s=gLag(),k=im.naturalWidth/(b[2]-b[0]),h=b[3]-b[1],m=g.getTransform(),A=m.a,l=Math.max(0,Math.floor(A*Math.max(b[0]+s,x0)+m.e)),e=Math.min(cv.width,Math.floor(A*Math.min(b[2]+s,x1)+m.e)),st=Math.max(6,Math.round(.12*A));g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha*=a;
    for(let X=l;X<e;X+=st){const w=Math.min(st,e-X),v=(X-m.e)/A-s,z=1+gRise(v+w/A/2)*q;g.drawImage(im,(v-b[0])*k,0,w/A*k,im.naturalHeight,X,A*(b[3]-h*z)+m.f,w,A*h*z)}g.restore()},
  // the soup: its steam goes up into his nose when he breathes in, and is blown away when he breathes out
  GST=[],gSteam=(dt,B)=>{const G=GA;G.stT=(G.stT||0)-dt;if(G.stT<=0){G.stT=.085;GST.push({x:rand(12.75,14.0),y:-1.5,vx:rand(-.1,.1),vy:-rand(.35,.6),t:0,T:rand(2.4,3.6),r:rand(.1,.17)})}
    for(let i=GST.length-1;i>=0;i--){const q=GST[i];q.t+=dt;const dx=11.98-q.x,dy=-2.62-q.y,d=Math.hypot(dx,dy)||1;q.vx+=(B.i*3.1*dx/d-B.o*3.4*dx/d/(1+d*d*.4)-q.vx*.9-.05)*dt;q.vy+=(B.i*3.1*dy/d-B.o*1.2-.35-q.vy*.55)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.n=clamp((d-.12)/.62,0,1);if(q.x<11.95)q.T=Math.min(q.T,q.t+.4);if(d<.17&&B.i>.05||q.t>q.T)GST.splice(i,1)}},
  gCook=()=>own('cook',[-.3,-.62,.3,.06],()=>{const b=SP([-.1,.02,-.13,-.16,-.09,-.3,.03,-.33,.12,-.24,.11,.02]);b._bb=[-.14,-.34,.13,.03];cel(b,'#8a6e60',{sd:.03,lw:.8});cel(SP([-.12,-.25,-.02,-.36,.1,-.34,.15,-.27,.23,-.24,.14,-.2,.0,-.19]),'#7d6256',{sd:.02,lw:.75});fl(CIR(.23,-.24,.022),'#dd9088');cel(SP([-.1,-.29,.02,-.42,.12,-.36,.1,-.31,.0,-.31],.8),'#a8503f',{sd:.015,lw:.75});cel(SP([-.08,-.33,-.18,-.3,-.22,-.18,-.17,-.17,-.13,-.26,.0,-.36],.7),'#a8503f',{sd:.01,lw:.7});cel(CIR(-.2,-.165,.028),'#e8d8c0',{sd:0,lw:.65})}),
  gView=(x0,x1)=>{const G=GA,B=gBr(),s=gLag();gLay('view_far',.25);gKing('view_mid',1,x0,x1,B.b);
    if(x1-s>10&&x0-s<11.5){const o=B.o*.075,w=(i,f)=>o*(.7+Math.sin(G.T*f+i*2)),z=1+gRise(11)*B.b;g.save();g.translate(s,0);g.scale(1,z);[[11.16,-2.8,10.9,-3.6,10.95,-4.35],[11.1,-2.62,10.55,-3.15,10.35,-3.75],[11.2,-2.42,11.0,-1.85,11.35,-1.62]].forEach((q,i)=>stk(SO([q[0],q[1],q[2]+w(i,15)*.5,q[3],q[4]+w(i,19),q[5]+w(i,13)*.4]),.85));g.restore()}
    // the kettle with its fire, and whoever has to stir
    if(x1-s>11.4){const im=PICT.view_pot.im,b=BOX.view_pot,T=G.T;g.save();g.translate(s,0);{const a=.2+.05*Math.sin(T*9)+.04*Math.sin(T*23.7),q=g.createRadialGradient(13.4,-.1,.1,13.4,-.1,2.7);g.globalCompositeOperation='screen';q.addColorStop(0,`!rgba(255,170,80,${a*2})`);q.addColorStop(.4,`!rgba(255,150,70,${a})`);q.addColorStop(1,'!rgba(255,140,60,0)');g.fillStyle=q;g.fillRect(10.7,-2.8,5.4,3.4);g.globalCompositeOperation='source-over'}
      {const a=Math.sin(T*1.7);g.save();g.translate(14.78,-1.42);g.rotate(-.05-.05*a);putOwn(gCook());g.restore();const X=13.62+.26*Math.cos(T*1.7),Y=-1.42+.05*Math.sin(T*1.7);const o=PL([14.86+.03*a,-1.86,X,Y],1);g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=.045+OLW*1.4/K;g.stroke(o);g.strokeStyle='#a8845a';g.lineWidth=.045;g.stroke(o)}
      g.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1]);
      {const P=[new Path2D(),new Path2D(),new Path2D()];for(let i=0;i<6;i++){const z=T*(5.2+i*.7)+i*2.1;aTongue(P,12.62+i*.31+.03*Math.sin(z),.34,.34+.05*Math.sin(z*1.3),.62+.17*Math.sin(z)+.12*Math.sin(z*2.3),.16*Math.sin(z*.8))}aTongues(P)}
      g.globalCompositeOperation='screen';for(const q of GST){const a=.3*Math.min(1,q.t*3)*Math.min(1,(q.T-q.t)*1.4)*(q.n===undefined?1:q.n),r=q.r*(1+q.t*.75)*(.4+.6*(q.n===undefined?1:q.n));if(a<.02)continue;const c=bit('steam',.5,()=>{const h=g.createRadialGradient(0,0,0,0,0,.5);h.addColorStop(0,'!rgba(255,232,190,.75)');h.addColorStop(.45,'!rgba(255,220,170,.36)');h.addColorStop(1,'!rgba(255,210,150,0)');g.fillStyle=h;g.fillRect(-.5,-.5,1,1)});g.globalAlpha=a;putBit(c,q.x,q.y,0,r*2)}g.restore()}
    // the air between him and the wall: as long as the wall stands, and in the dust of its fall, one sees little more than the lights
    const c=G.ph==='c'?ease(clamp((G.t-FT[2])/.9,0,1)):0,v=G.ph==='v'?1-ease(clamp((G.vt-.1)/2.9,0,1)):0,m=G.ph==='v'?v:Math.max(.46,.46+.48*c);
    if(m>.01){const q=g.createLinearGradient(0,-9.6,0,.3);q.addColorStop(0,`!rgba(92,122,86,${m*.95})`);q.addColorStop(.42,`!rgba(168,160,92,${m})`);q.addColorStop(.7,`!rgba(238,186,104,${m})`);q.addColorStop(1,`!rgba(255,212,138,${m*.98})`);g.fillStyle=q;g.fillRect(x0,-12.4,x1-x0,13.2)}
    gKing('view_lit',(G.ph==='c'?1-c:G.ph==='v'?ease(clamp((G.vt-.2)/1.6,0,1)):1)*G.bl,x0,x1,B.b)},
  // the ladle it lost: it spins on the ground until it lies still
  gLad=()=>{const q=GA.lad;if(!q)return;const c=Math.cos(q.a);gShade(q.x,GLY-.02,.4*Math.max(.35,Math.abs(c)),.4);g.save();g.translate(q.x,GLY-.06-q.y);g.scale(RZ*(Math.abs(c)<.16?.16*(c<0?-1:1):c),RZ);g.rotate(q.s?0:q.a*.4);g.translate(-.66,-.08);ladR();g.restore()},
  // what stands in front of the light: its own colours only faintly, and a bright edge on the sides the light comes from. R: [to the side, up, how wide, colour, how strong]
  litG=(L,am,R,sil)=>{const{c,w,h,k}=L,T=pool('light',w,h),x=T.x,d=c.x,its=(a,b)=>x.drawImage(c,0,0,w,h,a||0,b||0,w,h),all=()=>x.fillRect(0,0,w,h),o=OLW*dpr;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.save();x.beginPath();x.rect(0,0,w,h);x.clip();d.save();d.setTransform(1,0,0,1,0,0);d.globalAlpha=1;
    const over=(m,a)=>{d.globalCompositeOperation=m;d.globalAlpha=a===undefined?1:a;d.drawImage(T,0,0,w,h,0,0,w,h);d.globalAlpha=1};x.globalCompositeOperation='copy';x.fillStyle=am;all();x.globalCompositeOperation='destination-in';for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])its(a,b);over(sil?'source-atop':'multiply',sil);
    for(const[dx,dy,m,co,s]of R){if(s<.02)continue;const q=Math.hypot(dx,dy)||1,X=dx/q,Y=dy/q,A_=o*.95,B=A_+m*k;x.globalCompositeOperation='copy';its(-X*A_,-Y*A_);x.globalCompositeOperation='destination-out';its(-X*B,-Y*B);x.globalCompositeOperation='destination-in';its();x.globalCompositeOperation='source-in';x.fillStyle=co;all();over('screen',Math.min(1,s))}d.restore();x.restore();return L},
  gShade=(x,y,rx,a)=>{const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(20,8,10,${a})`);q.addColorStop(.6,`rgba(20,8,10,${a*.62})`);q.addColorStop(1,'rgba(20,8,10,0)');g.save();g.translate(x,y);g.scale(rx,rx*.2);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()},
  // the light that comes through a hole lies on the ground before it as the shape of that hole, drawn out toward the front; the higher the hole, the further off it begins. Whoever walks past behind the wall takes it away for a moment
  gPatch=()=>{const w=SW/u/GA.z/2+1.2,R=GA.R;g.save();g.beginPath();g.rect(-2,-.06,20,.6);g.clip();g.globalCompositeOperation='screen';for(const v of HEAP.v.concat(GH.v)){const h=-v[1],r=v[2];if(Math.abs(v[0]-GA.cx)>w||h>2.6)continue;let a=clamp(1.05-.4*h,0,1)*Math.min(1,r*2.3)*GA.bl*(1-GA.fl);if(R.in&&h<1)a*=1-.6*Math.exp(-((v[0]-R.x)**2)/.18);if(a<.03)continue;
      const y0=clamp(.13*(h-r-.15),-.04,.45),y1=Math.min(.6,.3+.16*(h+r)),q=g.createLinearGradient(0,y0,0,y1),s=(v[0]-11)*.05;q.addColorStop(0,`!rgba(255,192,108,${.6*a})`);q.addColorStop(.55,`!rgba(255,176,92,${.34*a})`);q.addColorStop(1,'!rgba(255,160,80,0)');g.fillStyle=q;const p=new Path2D(),A=v[0]-r*.86,B=v[0]+r*.86;p.moveTo(A,y0);p.lineTo(B,y0);p.lineTo(B+r*.3+s*(y1-y0)*2.4,y1);p.lineTo(A-r*.3+s*(y1-y0)*2.4,y1);p.closePath();g.fill(p)}g.restore()},
  // when the wall is gone all of it is lit: brightest where the ground ends and the great cave begins, less and less toward the front
  gFlood=lt=>{g.save();g.beginPath();g.rect(1.2,-.03,15.6,.6);g.clip();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,-.03,0,.54);q.addColorStop(0,`!rgba(255,190,110,${.62*lt})`);q.addColorStop(.35,`!rgba(255,172,92,${.36*lt})`);q.addColorStop(1,`!rgba(255,150,80,${.14*lt})`);g.fillStyle=q;const s=x=>(x-11)*.05*.6*2.4;
    g.beginPath();g.moveTo(4.55,-.05);g.lineTo(17,-.05);g.lineTo(17,.6);g.lineTo(4.55+s(4.55),.6);g.closePath();g.fill();
    // what stayed there keeps some of it away
    g.globalCompositeOperation='multiply';for(const b of FR){if(b.k)continue;const w=b.hw*.9,y=Math.min(.4,b.y+fHalf(b)*.72);if(b.x-w<3.9)continue;const c=g.createLinearGradient(0,y,0,.58);c.addColorStop(0,`rgba(92,44,52,${.6*lt})`);c.addColorStop(1,`rgba(120,64,66,${.36*lt})`);g.fillStyle=c;g.beginPath();g.moveTo(b.x-w,y);g.lineTo(b.x+w,y);g.lineTo(b.x+w*1.2+s(b.x)*.7,.6);g.lineTo(b.x-w*1.2+s(b.x)*.7,.6);g.closePath();g.fill()}g.restore()},
  // whoever stands before that light throws a shade toward the front: one plain shape that begins at his feet
  gCast=(x,w,a)=>{if(a<.02)return;g.save();g.beginPath();g.rect(-2,-.1,20,.63);g.clip();g.globalCompositeOperation='multiply';const q=g.createLinearGradient(0,GLY-.04,0,.56),s=(x-11)*.02;q.addColorStop(0,`rgba(92,44,52,${a})`);q.addColorStop(1,`rgba(120,64,66,${a*.55})`);g.fillStyle=q;g.beginPath();g.moveTo(x-w,GLY-.03);g.quadraticCurveTo(x,GLY-.09,x+w,GLY-.03);g.lineTo(x+w*1.35+s,.6);g.lineTo(x-w*1.35+s,.6);g.closePath();g.fill();g.restore()},
  // and a little of it hangs in the air round the hole
  gHaze=()=>{const w=SW/u/GA.z/2+1;g.save();g.globalCompositeOperation='screen';for(const v of HEAP.v.concat(GH.v)){if(Math.abs(v[0]-GA.cx)>w)continue;const a=.2*Math.min(1,v[2]*2.2)*GA.bl*(1-.7*GA.fl),r=v[2]*2.3,c=galLit(v[1]);const q=g.createRadialGradient(v[0],v[1],v[2]*.3,v[0],v[1],r);q.addColorStop(0,'!'+rgba(c,a));q.addColorStop(.5,'!'+rgba(c,a*.36));q.addColorStop(1,'!'+rgba(c,0));g.fillStyle=q;g.fillRect(v[0]-r,v[1]-r,2*r,2*r)}g.restore()},
  gPick=(x,y,a)=>{g.save();g.translate(x,y);g.scale(GKF,GKF);g.translate(0,.54);g.rotate(TIA[8]+a);g.translate(0,PK_.y+.2);putOwn(own('ipick',[-.86,-1.6,.86,.42],()=>{g.rotate(-Math.PI/2);tf(0,0,PK_.s,()=>pickaxe(PK_.h))}));g.restore()},
  // whoever goes through the wall is the lit one on this side and the dark one on the other: from a to b the one becomes the other, so that no seam runs through him
  gInto=(L,a,b)=>{const d=L.c.x,q=d.createLinearGradient((a-L.x0)*L.k,0,(b-L.x0)*L.k,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');d.save();d.setTransform(1,0,0,1,0,0);d.globalAlpha=1;d.globalCompositeOperation='destination-out';d.fillStyle=q;d.fillRect(0,0,L.w,L.h);d.restore()},
  // he, wherever he is just now
  gMan=()=>{GA.Mw=g.getTransform();if(GA.ph==='l'){if(GA.lp==='b')manF();else{g.save();g.translate(GLX,GPV);g.rotate(GA.a);g.translate(-GLX,-GPV);gPick(GLX,GA.y,GA.a8||0);manF();g.restore()}return}
    const p=A.p;g.translate(0,GLY-.1-mh(p.x)-(GA.hp||0));if(GA.bk>.03){const q=(1-ease(GA.bk))*p.face;inPx(()=>drawBack(p.x*u,.1*u,GSC*u,{q,v:.004*Math.sin(GA.T*2.1),free:1,tool:'pick',tm:p.face}));return}inPx(()=>aMinerAt(GA.T))},
  GLIP=(()=>{let p=null;return()=>{if(p)return p;const R=mulb(77),o=[];for(let x=-1.6;x<=17.8;x+=.3+R()*.35)o.push(x,.52+(R()-.5)*.045);return p=SO(o)}})(),GCAV=SO(CAVE),GCLO=(()=>{const p=SO(CAVE);p.lineTo(15.1,.52);p.lineTo(.62,.52);p.closePath();return p})(),
  galDraw=()=>{g=cx0;K=u;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';const G=GA,z=G.z,k=u*z,R=G.R;if(!galOk()||!GH.c){g.fillStyle='#140c0a';g.fillRect(0,0,SW,SH);return}
    // as long as some of the shaft above is in the picture it is painted by the fall itself, seen from where one looks now
    const top=G.ph==='l'&&G.up&&G.cy-SH/k/2<GSM+.5,low=!top||G.cy+SH/k/2>GSM-.6;if(top){const a=u,b=OLW;u=G.ut;OLW=clamp(u*.022,1.25,2.5);TT.z=G.z*a/1.5/u;TT.cy=21.6+(G.cy-GSM)*1.5;TT.cx=TIX(8)+(G.cx-GLX)*1.5;TT.nome=1;if(G.lx!==undefined&&G.T>.03){TT.lx=(G.lx-GLX)*1.5+TIX(8);TT.ly=(G.ly-GSM)*1.5+21.6}try{fallDraw()}finally{TT.nome=0;TT.cx=0;TT.z=1;u=a;OLW=b;K=u;g=cx0}}
    g.save();g.translate(SW/2+S.sx*k*.7,SH/2+S.sy*k*.7);g.scale(k,k);g.translate(-G.cx,-G.cy);const W=SW/k/2+.1,x0=G.cx-W,x1=G.cx+W,cl=fn=>{if(!low)return;if(!top)return fn();g.save();g.beginPath();g.rect(x0-1,GSM,x1-x0+2,40);g.clip();fn();g.restore()};
    const lt=G.fl>0?ease(G.fl):0;cl(()=>{gView(x0,x1);
    const PC=L=>{for(const q of L){g.save();g.translate(q.cx+q.x,q.cy+q.y);g.rotate(q.a);g.scale(q.s,q.s);g.translate(-q.cx,-q.cy);if(q.p)g.clip(q.p);g.drawImage(...q.q);if(q.p)stk(q.p,1);g.restore()}};
    // behind the wall: a dark shape before the light
    if(R.in&&!R.gone&&R.x<x1+1&&R.x>x0-1){const L=onto('pr',R.x-PRW,-1.75,R.x+PRW,.9,()=>{G.nos=1;try{ratG()}finally{G.nos=0}});litG(L,'!#2b1a26',[[.8,-.6,.03,'!#ffcf86',.9],[-.8,-.6,.03,'!#ffcf86',.75]],.86);put(L)}
    PC(GPI);if(G.ph==='c'&&G.go2)for(const b of FB)if(b.on&&b.bk)fDraw(b);if(G.ph==='c'&&!G.go2)for(const b of FB)if(b.on)fDraw(b);if(DUS.length)dusDraw(3);gLay('gal_w');gLay('gal_g');gPatch();if(lt>0)gFlood(lt);
    {const o=G.hsh*.011,z=1-(G.ph==='c'?G.sag||0:0),H=GH.c.height/GH.k;g.drawImage(GH.c,HB[0]+o*Math.sin(G.T*83),.2+(HB[1]-.2)*z+o*Math.sin(G.T*97+1),GH.c.width/GH.k,H*z)}if(G.ph==='c'&&G.go2)for(const b of FB)if(!b.on||!b.bk)fDraw(b);if(FSA.length&&G.ph==='c')fSand();
    gHaze();gGold(G.gw||0)});
    // the lamp on his cap, on whatever is in front of it
    const lamp=()=>{const l=G.ph==='l'?G.lp==='b'?null:TT.lm:G.lm;if(!l||!G.Mw||G.bk>.3)return;const I=G.Mw.inverse().multiply(l[0]),x=I.a*l[1]+I.c*l[2]+I.e,y=I.b*l[1]+I.d*l[2]+I.f,a=Math.atan2(I.b,I.a)+(I.a<0?0:0);G.lx=x;G.ly=y;g.save();g.globalCompositeOperation='screen';g.translate(x,y);const f=I.a<0?-1:1;g.scale(f,1);g.rotate(f>0?a:Math.PI-a);const m=G.ph==='l'&&G.up?lerp(.745,1,clamp(G.T/G.ti,0,1)):1;g.globalAlpha=.42*(1-.6*lt);g.drawImage(beamC(),0,-1.35*m,2.6*m,2.7*m);g.restore()};if(G.ph!=='l')lamp();
    // it stands in front of the heap only until it has got through
    if(R.in<2&&G.ph!=='c'&&G.ph!=='v'){const L=onto('pr',R.x-PRW,-1.75,R.x+PRW,.9,()=>{G.nos=1;try{ratG()}finally{G.nos=0}});litG(L,'!#b7a09a',gRims(R.x,1,1));gShade(R.x-.05,GLY+.05,.62,.5*(1-R.h*2));if(R.in)gInto(L,4.5,5.0);put(L)}
    gLad();if(GBD.length){for(const q of GBD){if(q.n>3)gShade(q.x,q.fl+.02,.42,.4);g.save();g.translate(q.x,q.y);g.rotate(q.a);g.scale(q.s,q.s);putOwn(gBoard(q.i));g.restore()}}if(top)gRoof();
    // he himself
    {const p=A&&A.p,mx=G.ph==='l'?G.lp==='b'?ME.x:GLX+.6:p.x,my=G.ph==='l'?G.lp==='b'?Math.min(0,ME.y):Math.min(0,G.y):0,dn=G.ph==='l'&&G.lp!=='b',ul=dn&&G.lp==='f';if(!dn){gShade(mx,GLY+.03,.62,.5*(1-.4*lt));gCast(mx,.34,.62*lt)}const s=u;
      // (only while the picture is still as near as in the fall his parts are needed that large)
      if(ul){u=G.uf;OLW=1.47*G.uf*GSC/1.47*.0149}const L=onto('pm',mx-(dn?1.6:1.75),my-(dn?2.3:2.35),mx+(ul?.6:dn?2.1:1.75),my+(dn?1.5:.55),()=>{K=u;G.nos=1;try{gMan()}finally{G.nos=0}});
      const n=G.ph==='l'?.3:G.near,b=lt;const uq=G.ph==='l'&&G.up?G.lp==='f'?1-.62*ease(clamp(G.T/G.ti,0,1)):.38*clamp((G.gw||0)*2,0,1):0;litG(L,'!'+mix(mix(mix('#bda69f','#b19691',n),'#a98d8c',b),'#fbf0e6',uq),gRims(mx,ul?G.uf/s:1,1-uq*.6));if(uq>.03)undr(L,my+.4,uq*(TT.ug||1),lerp(.85,.4,clamp(G.T/.4,0,1)));if(ul){u=s;OLW=clamp(u*.022,1.25,2.5)}put(L);if(G.ph==='l')lamp()}
    for(const q of GCH){g.save();g.globalAlpha=clamp((q.T-q.t)/.4,0,1);g.translate(q.x,q.y);g.rotate(q.a);g.scale(q.r,q.r);putOwn(gChip(q.i,q.k));g.restore()}
    for(const q of BITS){if(q.t<0)continue;g.save();g.globalAlpha=clamp((q.T-q.t)/.5,0,1);putBit(bit('c'+q.i,.09,()=>crumb(0,0,CR_[q.i],0,q.i)),q.x,q.y,q.a,.72);g.restore()}
    if(DUS.length){dusDraw(0);dusDraw(2)}
    cl(()=>{gLay('gal_f');stk(top?GCUP:GCAV,1.05);{g.save();g.beginPath();g.rect(.7,.3,14.36,.5);g.clip();stk(GLIP(),1.05);g.restore()}});
    // the light floods in when the wall is gone: the cut rock round the hollow has it along its edge, the ground below a breath of it
    if(lt>0){g.save();const o=new Path2D();o.rect(-3,-14,24,22);o.addPath(GCLO);g.clip(o,'evenodd');g.globalCompositeOperation='screen';g.globalAlpha=lt;g.drawImage(gEdge(),-3,-13,22,16);g.globalAlpha=1;
      g.translate(8.6,.5);g.scale(8.4,1.25);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`!rgba(255,156,88,${.24*lt})`);q.addColorStop(.5,`!rgba(255,146,82,${.11*lt})`);q.addColorStop(1,'!rgba(255,130,70,0)');g.fillStyle=q;g.fillRect(-1,0,2,1);g.restore()}
    g.restore();
    if(S.film>0){g.fillStyle=`rgba(20,11,8,${Math.min(1,S.film)})`;g.fillRect(-1,-1,SW+2,SH+2)}},
  // that light along the edge is painted once, small (it has no sharp line of its own), while he still stands before the wall: a phone would have to blur it anew for every picture
  gEdge=()=>{if(GA.edge)return GA.edge;const k=60,c=document.createElement('canvas'),x=c.getContext('2d');c.width=22*k;c.height=16*k;x.scale(k,k);x.translate(3,13);x.translate(-60,0);x.lineJoin='round';x.strokeStyle='#000';x.shadowOffsetX=60*k;for(const[w,b,a]of[[.16,.5,.34],[.07,.13,.5]]){x.shadowColor=`rgba(255,158,84,${a})`;x.shadowBlur=b*k;x.lineWidth=w;x.stroke(GCAV)}return GA.edge=c};
