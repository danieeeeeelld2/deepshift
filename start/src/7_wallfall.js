/* ---- how the wall comes down. The last blow takes away what carried the rest. First the stones right over the hole drop. Then the whole wall sinks by a hand's breadth and hangs there, jammed, for a moment; dust shoots out of its joints.
   And then it goes: its foot is pushed out into the light and the rest comes after it as one mass. They all fall with the one gravity, knock against each other, each one lands; the big ones split and shake the ground; and they go to pieces there.
   What stays is a heap of blocks and a low bank of rubble along the edge, higher towards both ends. When it is quiet again, something comes flying out of the dust.
   FB: the stones as bodies of their own (x, y the middle; bk 1: behind the edge of the ground), FR: what has come to rest ---- */
const FG=12,FSL=6.4,FT=[.4,.95,1.3],FB=[],FR=[],FSA=[],FKEEP=[75,66,69,76,67,65],
  // the heap that stays: stones from further up, where no blow ever takes one away. [its place in the end, how it is turned, how much later than the rest it lets go]
  FHP={39:[6.02,-.4,-.2,.0],51:[7.42,-.42,.26,.05],41:[8.66,-.24,-.5,.1],32:[6.78,-1.13,.2,.07],22:[5.66,-.3,-.16,.12],47:[15.42,-.42,.16,.06],42:[14.62,-.3,-.35,.02]},
  fBody=(i,p)=>{const o=HEAP.S[i],b=bbOf(o.p),hw=(b[2]-b[0])/2,hh=(b[3]-b[1])/2,x=(b[0]+b[2])/2,y=(b[1]+b[3])/2,tg=FHP[i],st=!!tg||FKEEP.includes(i);return{tg,i,q:hAt(i),p:null,cx:x,cy:y,x,y,a:0,vx:0,vy:0,va:0,hw,hh,r:Math.sqrt(hw*hh)*.93,m:hw*hh,s:1,st,bk:st?0:1,on:0,rel:0,n:0,off:0,gone:0,fl:st?clamp(b[3],.2,.42):.16}},
  fHalf=b=>Math.hypot(b.hw*Math.sin(b.a),b.hh*Math.cos(b.a))*.95*b.s,
  fDraw=b=>{g.save();g.translate(b.x,b.y);g.rotate(b.a);if(b.s!==1)g.scale(b.s,b.s);g.translate(-b.cx,-b.cy);if(b.p){g.save();g.clip(b.p);g.drawImage(...b.q);g.restore();stk(b.p,1)}else g.drawImage(...b.q);g.restore()},
  // sand that trickles out of a joint: grain after grain, each a little longer the faster it falls
  fSand=()=>{const p=new Path2D();let n=0;for(const q of FSA)for(const c of q.g){p.moveTo(c.x+c.r,c.y);p.ellipse(c.x,c.y,c.r,c.r+c.v*.0045,0,0,TAU);n++}if(n)fl(p,GA.fl>.1?'#a87a4c':'#8f6c50')},
  fSandStep=dt=>{for(let i=FSA.length-1;i>=0;i--){const q=FSA[i];q.t+=dt;if(q.t>0&&q.t<q.T){q.e=(q.e||0)+dt*150;while(q.e>1){q.e--;q.g.push({x:q.x+rand(-1,1)*q.w,y:q.y+rand(0,.05),v:rand(.05,.75),r:rand(.005,.014),k:rand(-.16,.16)})}}for(let j=q.g.length-1;j>=0;j--){const c=q.g[j];c.v+=9*dt;c.y+=c.v*dt;c.x+=c.k*dt;if(c.y>.22)q.g.splice(j,1)}if(q.t>q.T&&!q.g.length)FSA.splice(i,1)}},
  // one that stays: the light is behind it, so its foot is dark, whatever edges were lit while it still sat in the wall
  fRest=b=>{const H=fHalf(b),x=b.x,y=b.y,F=Math.min(.46,y+H*.9);gShade(x,F,b.hw*1.2,.6);fDraw(b);g.save();g.translate(x,y);g.rotate(b.a);g.translate(-b.cx,-b.cy);g.clip(SP(HEAP.S[b.i].p,.72));g.translate(b.cx,b.cy);g.rotate(-b.a);const q=g.createLinearGradient(0,-H*.55,0,H*.9);q.addColorStop(0,'rgba(36,20,24,0)');q.addColorStop(.6,'rgba(36,20,24,.72)');q.addColorStop(1,'rgba(30,16,20,.95)');g.fillStyle=q;g.fillRect(-3,-3,6,6);g.restore();g.save();g.translate(x,y);g.rotate(b.a);g.translate(-b.cx,-b.cy);ink(SP(HEAP.S[b.i].p,.72),1.05);g.restore()},
  fSee=x=>Math.abs(x-GA.cx)<SW/u/GA.z/2+1.6,
  // a sound of the fall: never more than one in a twentieth of a second, and only of what is near enough
  fSnd=(k,v,r)=>{if(GA.T-(GA.fS||-9)<.05)return;GA.fS=GA.T;sfx(k,v,r)},
  // one of them has come down: the heavier it is, the more the ground shakes and the higher the dust stands
  fLand=(b,v)=>{const w=clamp(b.m/1.5,.1,1.1)*clamp(v/8,.15,1.15),see=fSee(b.x);GA.bang=Math.max(GA.bang||0,w);GA.ql=w>.2?0:GA.ql;if(see){shake(.012+.06*w*w);if(GA.ldb&&w>.3)GA.ldb.v=-(.7+1.2*w);if(!(GA.hp>.02))GA.hv=Math.max(GA.hv||0,1.6*w)}
    if(see&&w>.42)fSnd('stomp',Math.min(1,.4+.6*w),lerp(.82,.5,Math.min(1,w)));else if(see)fSnd(b.m>.35?'thud':'rubble',.28+.4*w,rand(.8,1.05));
    const n=1+Math.round(3*w);for(const s of[-1,1])for(let j=0;j<n;j++){puff(b.x+s*b.hw*(.5+.3*j),rand(-.02,.14),s*rand(.9,2.1)*(.5+w),-rand(.2,1.1)*(.4+w),(.16+.26*w)*rand(.8,1.15),rand(3,3.6),j*.03);DUS[DUS.length-1].c=3}
    if(w>.34)for(let j=0,m=1+Math.round(3*w);j<m;j++){puff(b.x+rand(-.5,.5)*b.hw,-.1-.12*j,rand(-.8,.8),-rand(1.2,2.2)*(.5+w)*(1+.14*j),(.17+.25*w)*rand(.75,1.2)*(1-.1*j),rand(3,3.6),j*.035);DUS[DUS.length-1].c=3}
    if(see)for(let j=0;j<2+3*w;j++)GCH.push({i:(Math.random()*5)|0,x:b.x+rand(-1,1)*b.hw,y:-.05,vx:rand(-1.6,1.6),vy:-rand(1.2,3.4)*(.5+w*.6),a:rand(0,6),va:rand(-9,9),r:rand(.035,.075)+(Math.random()<.22?.06:0),fl:rand(.03,.4)**1.0,t:0,T:Math.random()<.3?99:rand(.8,1.3),k:1});
    // the big ones break
    if(!b.p&&!b.st&&b.m>1.1&&v>4.5){const s=hSplit(b.i,HEAP.S[b.i].c[0],HEAP.S[b.i].c[1],.5);if(s){b.gone=1;fSnd('crack',.5,.8);s.h.forEach((h,j)=>{const d=Math.sign(h.x-b.cx)||(j?1:-1),c=Math.cos(b.a),n=Math.sin(b.a),dx=h.x-b.cx,dy=h.y-b.cy;FB.push(Object.assign({},b,{gone:0,p:h.p,cx:h.x,cy:h.y,x:b.x+dx*c-dy*n,y:b.y+dx*n+dy*c,vx:b.vx+d*rand(.9,1.7),vy:-rand(.7,1.4),va:d*rand(.9,1.9),hw:b.hw*.56,hh:b.hh*.92,r:b.r*.66,m:b.m*.5,n:1,off:.001}))})}}},
  /* it is quiet. And then the very last one comes down after all the others, right on the end of the ladle's handle, and sends it up, end over end; it comes down before his feet.
     FLZ: which stone that is, how far behind the end of the handle its middle comes down, how high it lies then, how it is turned; TLS: when it strikes */
  FLZ=[34,.6,-.5,.2],TLS=3.02,FLH=-12.4,
  fLast=(t,d)=>{const G=GA,q=G.ldb,[i,o,Y,a]=FLZ,T=(Math.sqrt(.09+2*FG*(Y-FLH))-.3)/FG,t0=TLS+.055-T;
    if(q&&d(t0)){const b=fBody(i),X=q.x-q.f*(.79+o);Object.assign(b,{tg:[X,Y,-q.f*a,0],st:1,bk:0,on:1,tt:0,oy:FLH,cx0:X+q.f*.18,late:1,p:null});b.fl=.3;FB.push(b);for(let k=0;k<3;k++)FSA.push({x:X+rand(-.4,.4),y:-8.2,t:-.05*k,T:.3,w:.05,g:[]})}
    if(q&&d(TLS))fFlick()},
  fFlick=()=>{const G=GA,q=G.ldb,w=SW/u/G.z/2,f=A.p.face,X=clamp(A.p.x+f*.98,G.cx-w+.6,G.cx+w-.6),T=1.3;G.ldb=null;G.lad={x:q.x,y:q.y,vx:(X-q.x)/T,vy:6.5*T-q.y/T,a:0,va:-q.f*TAU*2/T,d:q.f,n:0,s:0};sfx('dpot',.75,1.7);sfx('swL',.45,1.3);sfx('pop',.4,1.3)},
  // the others break to pieces where they come down: lumps that hop once, lie down behind the edge of the ground, and stay there, one on top of the other
  fLump=q=>{g.save();g.translate(q.x,q.y);g.rotate(q.a);g.scale(q.r,q.r);putOwn(gChip(q.i,1));g.restore()},
  fBurst=(b,v)=>{const s=Math.sqrt(b.m),n=clamp(Math.round(1.6+b.m*2.2),2,5),P=GA.pl;if(fSee(b.x)&&b.m>.25)fSnd('rubble',.3,rand(.85,1.15));for(let j=0;j<n;j++){const r=clamp(s*.55,.2,.6)*rand(.72,1.12),x=b.x+b.hw*(((j+.5)/n-.5)*1.7+rand(-.12,.12)),vx=(x-b.x)*1.5+rand(-.35,.35),c=Math.round((x+vx*.22)/.42),kt=c>21&&c<38?1:0,l=Math.min(kt?0:3,P[c]||0);if(kt&&((P[c]||0)>0||c%3===0))continue;P[c]=(P[c]||0)+1;GCH.push({i:(Math.random()*5)|0,b:2,k:1,x,y:b.y+b.hh*rand(-.45,.25),vx,vy:-rand(.5,1.7),a:rand(0,6),va:rand(-5,5),r:kt?clamp(r*.6,.17,.27):r,fl:-.02-(kt?.12:.26)*r-.13*l,t:0,T:99})}},
  // some of them don't go all the way down the far side: they come to rest just behind the edge, and one still sees them from here. RGX: where
  RGX=[[4.75,-.62],[5.5,-.46],[8.35,-.66],[9.35,-.4],[14.9,-.6],[16.1,-.5]],FRZ=[],
  gRidge=()=>{if(!FRZ.length)return;putOwn(own('ridge',[3.6,-1.4,17.4,.5],()=>FRZ.sort((a,b)=>(a.k?1:0)-(b.k?1:0)||a.y-b.y).forEach(b=>b.k?fLump(b):fRest(b))))},
  fGo=(b,dt)=>{const[X,Y,A]=b.tg,w=Math.sign(A)*.17,y0=b.oy,T=(Math.sqrt(.09+2*FG*(Y-y0))-.3)/FG,H=.2;b.tt+=dt;const t=b.tt;if(t<T){const k=t/T;b.x=lerp(b.late?b.cx0:b.cx,X-.05*Math.sign(X-b.cx),k);b.y=y0+.3*t+FG*t*t/2;b.a=(A+w)*k**1.25;return}
      const v=.3+FG*T,q=t-T;if(!b.ln){b.ln=1;fLand(b,v)}if(q<H){const k=q/H;b.y=Y-.115*Math.sin(Math.PI*k);b.x=X-.05*Math.sign(X-b.cx)*(1-k);b.a=A+w*Math.cos(Math.PI*k*.9)}else{if(b.ln===1){b.ln=2;fLand(b,2)}b.x=X;b.y=Y;b.a=A-w*.95*Math.exp(-(q-H)*11)*Math.cos((q-H)*21)}},
  fStep=dt=>{for(const b of FB)if(b.tg&&b.on)fGo(b,dt);const h=dt/2;for(let z=0;z<2;z++){const N=FB.length;
      for(let i=0;i<N;i++){const b=FB[i];if(!b.on||b.gone||b.tg||b.rs)continue;b.vy+=FG*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.va*h;if(b.off){b.off+=h;if(!b.rg)b.s=Math.max(.8,b.s-h*.16)}
        // once it has landed on the far side it goes on down the slope there
        const H=fHalf(b);let F=b.fl+(b.off?FSL*b.off*b.off:0),fv=b.off?2*FSL*b.off:0;if(b.rg&&b.off){const f=b.rg[1]+2*H;if(F>f){F=f;fv=0;b.vx+=(clamp((b.rg[0]-b.x)*4,-2,2)-b.vx)*Math.min(1,h*9);b.va*=Math.exp(-h*5);b.va-=Math.sin(2*b.a)*9*h;if(b.off>1.15){b.rs=1;b.y=F-H;b.vx=b.vy=b.va=0;continue}}}if(b.y+H>F){const v=b.vy-fv;b.y=F-H;if(v>0){if(v>1.6)fLand(b,v);if(b.gone)continue;if(!b.st&&!b.rg){b.gone=1;fBurst(b,v);continue}b.vy=fv-(v>1.6?v*(b.st?.2:.24):0);b.vx=b.vx*.8+(b.st?0:rand(-.25,.25)*Math.min(3,v));b.va=b.va*.7+(v>1.6?rand(-.5,.5)*Math.min(3,v)/b.r*.6:0)+(b.st?0:b.vx/b.r*.25);if(!b.st&&!b.off)b.off=.001;b.n++}
          // whatever stays lies down on its broad side
          if(b.st){b.vx*=Math.exp(-h*5);b.va*=Math.exp(-h*4);b.va-=Math.sin(2*b.a)*(b.hw/b.hh>1.12?14:3)*h}}
        if(b.off&&!b.rg&&b.y-H>.12)b.gone=1}
      // they knock against each other; but the heap falls outward, so whatever comes later lands further off and not on top of what is there already
      for(let i=0;i<N;i++){const a=FB[i];if(!a.on||a.gone||a.tg||a.rg&&a.off)continue;for(let j=i+1;j<N;j++){const b=FB[j];if(!b.on||b.gone||b.tg||b.rg&&b.off||a.bk!==b.bk)continue;const R=(a.r+b.r)*.86,dx=b.x-a.x,dy=b.y-a.y;if(dx>R||dx<-R||dy>R||dy<-R)continue;const d=Math.hypot(dx,dy)||1e-6;if(d>=R)continue;
          const nx=dx/d,ny=dy/d,ma=1/a.m,mb=1/b.m,S=ma+mb,vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny,st=a.st&&b.st;if(st){const c=Math.min(.02,(R-d)*.2)/S;a.x-=nx*c*ma;a.y-=ny*c*ma;b.x+=nx*c*mb;b.y+=ny*c*mb}
          if(vn<-.5&&(st||GA.t>(a.kt||0)&&GA.t>(b.kt||0))){a.kt=b.kt=GA.t+.16;const J=-1.2*vn/S*(st?1:.55),t=((b.vx-a.vx)*-ny+(b.vy-a.vy)*nx)*.3;a.vx-=J*nx*ma;a.vy-=J*ny*ma;b.vx+=J*nx*mb;b.vy+=J*ny*mb;const k=Math.min(1,-vn*.16);a.va+=(t-nx*1.1)/a.r*k;b.va+=(t+nx*1.1)/b.r*k;if(-vn>2.6&&fSee(a.x)){fSnd(Math.random()<.5?'knk':'rubble',.22,rand(.6,.85));gChips(a.x+nx*a.r,a.y+ny*a.r,1,.8)}}}}}
    for(let i=FB.length-1;i>=0;i--)if(FB[i].gone)FB.splice(i,1)},
  // it begins: X, Y where the last blow went in
  galFall=(X,Y)=>{const G=GA;G.ph='c';G.t=0;G.hX=X;G.hY=Y;G.go2=0;FSA.length=0;G.hop=G.stm=G.ql=0;G.dz=1;G.bang=0;FB.length=FR.length=0;G.pu=0;VTU.length=0;
    HEAP.S.forEach((o,i)=>{if(GH.st[i]===2||galStay(i))return;const b=fBody(i),dx=Math.abs(b.x-X),up=Y-b.y;b.rel=!b.st&&dx<1.05&&up>.15&&up<2.5?FT[0]+up*.03+dx*.05:b.tg?FT[2]+dx*.035+b.tg[3]:FT[2]+dx*.045+Math.max(0,-b.y-1)*.034+rand(0,.1)+(b.i===26?.3:0);b.ar=b.rel<FT[1];FB.push(b)});G.pl={};FRZ.length=0;delete KEEP.bit_ridge;G.br=99;G.bT=2.4;
    RGX.forEach(([x,h])=>{let b=null,m=2.6;for(const q of FB){if(!q.bk||q.rg||q.m<.4||q.m>1.2||q.y<-7)continue;const d=Math.abs(q.x-x)+1.4*Math.abs(q.m-(.45-h*.55));if(d<m){m=d;b=q}}if(b)b.rg=[x,h]});
    sfx('crk',.8,.8);sfx('rubble',.45,.9);shake(.03)},
  fallStp=dt=>{const G=GA,t=G.t,d=x=>t>=x&&t-dt<x,w=SW/u/G.z/2;
    // sand runs out of the joints over the hole, a few crumbs come first
    if(t<FT[1]&&Math.random()<dt*14)gChips(G.hX+rand(-1.1,1.1),rand(-3,-1.2),1,.45);[.04,.13,.22,.31].forEach((x,i)=>{if(d(x))FSA.push({x:G.hX+[-.5,.35,.8,-.15][i],y:G.hY-[.75,1.05,.7,1.3][i],t:0,T:.55-.1*i,w:.035,g:[]})});fSandStep(dt);if(d(.16))sfx('tock',.2,1.2);if(d(.27)){sfx('tock',.24,1.05);sfx('crk',.35,1.2)}G.hsh=Math.max(G.hsh,t<FT[1]?.22:0);
    if(t<FT[2]){for(const b of FB)if(b.ar&&!b.on&&t>=b.rel){b.on=1;b.vx=rand(-.1,.1);b.va=rand(-.5,.5);GH.st[b.i]=2;hPatch(...hBox(b.i,.3))}}
    // it sinks, and holds once more
    if(d(FT[1])){sfx('fal',.8,.7);sfx('crk',.9,.7);sfx('stomp',.55,.6);shake(.055);G.hsh=1.6;G.hv=1.2;for(let i=0;i<11;i++)FSA.push({x:Math.max(4.4+.3*i,G.cx+w*((i+.5)/5.5-1)+rand(-.2,.2)),y:-rand(1.2,5.8),t:-rand(0,.1),T:rand(.2,.42),w:rand(.02,.06),g:[]});for(let i=0;i<8;i++)gChips(G.cx+rand(-w,w),-rand(1,5),1,.6)}
    G.sag=t<FT[1]?0:.013*(1-Math.exp(-(t-FT[1])*30)*Math.cos((t-FT[1])*38));
    if(!G.go2&&t>=FT[2]){G.go2=1;for(const b of FB){GH.st[b.i]=2;if(!b.on)b.y=.2+(b.y-.2)*(1-G.sag)}hAll();hBuild(99);sfx('fal',1,.8);sfx('rubble',.9,.7);shake(.05);
      for(let x=G.cx-w-.6;x<G.cx+w+.6;x+=rand(.5,1.2)){puff(x,rand(-.1,.1),rand(-.6,.6),-rand(.2,.9),rand(.2,.46),rand(3.2,3.8),Math.abs(x-G.hX)*.05);DUS[DUS.length-1].c=3}}
    if(G.go2){G.sag=0;for(const b of FB)if(!b.on&&t>=b.rel){b.on=1;b.tt=0;b.oy=b.y;const k=clamp((b.y+2.6)/2.6,0,1),s=Math.sign(b.x-G.hX)||1;b.vx=s*rand(.2,1.5)*k+rand(-.25,.25);b.vy=.3;b.va=(Math.random()<.5?-1:1)*rand(.25,1.15)*(1+k);if(b.rg&&b.y>-1.7)b.off=.12}
      if(t<2.4&&Math.random()<dt*13){const a=G.cx+rand(-w-.6,w+.6);puff(a,rand(-.2,.2),rand(-.6,.6),-rand(1,2.6),rand(.24,.5),rand(3,3.6));DUS[DUS.length-1].c=3}}
    G.ql+=dt;gSettle(dt);fStep(dt);G.fl=ease(clamp((t-FT[2]-.05)/1.15,0,1));
    // the ladle, without whoever it belongs to
    if(G.ldb){const q=G.ldb;q.v+=12*dt;q.y=Math.max(0,q.y-q.v*dt);if(!q.y){if(!q.n){q.n=1;sfx('dpot',.25,2)}q.v=0}}fLast(t,d);
    if(G.lad&&(G.lt2=(G.lt2||0)+dt)>1.2&&!FB.some(b=>!b.st&&!b.rs)){G.ph='v';G.t=0;G.lt2=0;FB.forEach(b=>{b.va=b.vx=b.vy=0;(b.rs?FRZ:FR).push(b)});FB.length=0;for(let i=GCH.length-1;i>=0;i--)if(GCH[i].k){if(GCH[i].T>9)(GCH[i].b===2?FRZ:FR).push(GCH[i]);GCH.splice(i,1)}hBuild(99);fBake()}},
  // what lies there from now on goes into the kept picture of the heap; on a phone that is turned it is painted there again
  fBake=()=>hOn(()=>{FR.slice().sort((a,b)=>(a.k?1:0)-(b.k?1:0)||(a.late||0)-(b.late||0)||a.y-b.y).forEach(b=>{b.k?fLump(b):fRest(b)})}),
  // he, as long as nobody tells him to do anything: he looks up, hops back from what comes down before him, ducks, and is lifted off his feet by every big one
  fMe=dt=>{const G=GA,p=A.p,t=G.t,idle=p.idle>.12&&!p.sw&&!p.ch&&!p.roll;G.hv=(G.hv||0);if(G.hv>0||G.hp>0){G.hp=Math.max(0,(G.hp||0)+G.hv*dt);G.hv-=15*dt;if(G.hp<=0&&G.hv<0){G.hp=0;G.hv=0}}
    if(G.ph!=='c')return null;const f=p.face,step=(o,T,D)=>{const k0=eo(clamp(o.t/T,0,1));o.t=Math.min(T,o.t+dt);const k=eo(o.t/T);p.x+=o.d*D*(k-k0);aClampP();G.hp=Math.max(G.hp||0,.13*Math.sin(Math.PI*o.t/T))};
    // back from what comes down before him, but never into the post
    if(t>=FT[0]+.02&&!G.hop&&idle){const d=-(Math.sign(G.hX-p.x)||f);G.hop={t:0,d,D:d<0?clamp(p.x-4.86,0,.62):.62};if(G.hop.D>.1)sfx('stR',.4,1.1)}if(G.hop&&G.hop.t<.24&&G.hop.D>.1&&idle)step(G.hop,.24,G.hop.D);
    // it is quiet all at once, and there is nothing left to lean on
    if(t>=2.3&&!G.stm){G.stm={t:0,d:f};if(idle)sfx('stR',.45,1)}if(G.stm&&G.stm.t<.26&&idle)step(G.stm,.26,.34);
    if(!idle)return null;const up=ease(clamp((t-FT[2]-.02)/.16,0,1))*(1-ease(clamp((t-2.24)/.2,0,1))),tr=G.stm?Math.sin(Math.PI*clamp((t-2.3)/.42,0,1)):0,w=Math.sin(G.T*31)*.5+Math.sin(G.T*19)*.5;
    return{st:t<FT[2]?'wide':up>.5?'squint':'wide',lk:G.lad?[.7,clamp(.5-G.lad.y*.45,-.9,.5)]:t>TLS-.42?[.6,lerp(-.9,-.1,clamp((t-TLS+.42)/.42,0,1))]:up>.5?[1,0]:[.5,-.9],hd:lerp(-.13,.08,up)+.12*tr,lean:lerp(-.04,.3+.02*w,up)+.2*tr,duck:.45*up,bu:.95*up,bw:w*.8*up,cp:[-.03*up,-.02*up+.012*w*up,-.13*up+.035*w*up]}};
{const h0=blowPose;blowPose=(o,W)=>{const P=h0(o,W);if(!(o.duck>.01))return P;const Q=P.slice(),d=o.duck;Q[1]+=.1*d;Q[6]+=.1*d;Q[7]-=.13*d;Q[11]+=.06*d;return Q}}
