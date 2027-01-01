/* ---- the moment of danger ---- The cook has pushed a post out of its way all day, and then defended its wall, and all that time nobody has stirred the soup. It climbs onto the rim of its kettle: the soup burns, the white steam turns black. That goes up the giant's nose. He stops snoring.
   In the village on his back they know what that means: one after another they put their lights out, so that nothing disturbs him. And then he opens one eye, and it finds the miner, and stays on him wherever he goes.
   There is nothing one could do wrong here, and nothing says what to do: he wants to get away, and there hangs the rope of the lift (7_lift.js).
   The cook wants its ladle back, and with that eye on him he would gladly give it. But every time the two reach for each other the smoke tickles the giant: the first time he only catches his breath (wkAh), and both are gone with fright. The second time the cage takes the miner up past the rim, he pushes the ladle out handle first, the cook has the end between its teeth - and is lifted off its feet, for the cage doesn't stop; it hangs over its own boiling soup, and he can't let go of it now. And the giant sneezes. That tears them apart, and the mine comes down.
   Then the cook has only its pan to stir with. The smoke gets thinner, the eye heavy, but it doesn't shut.
   WKQ: the moments, counted like GA.vt (from the first breath on): cl the cook comes up over the rim, bk the soup begins to burn, sn he smells it, dk the lights go out, ey the eye opens, me it finds him.
   WKU: the same on the way up, counted from the moment the cage leaves: ld he holds out the ladle, ah the giant draws his breath, bt the cook bites, sg the sneeze, pn the pan, pl the smoke is thinner, sh the eye grows heavy, en the picture goes dark ---- */
const WKQ={cl:6.0,bk:6.7,sn:8.75,dk:9.7,ey:11.9,me:13.1},WKU={ld:.3,bt:1.25,ah:1.15,sg:2.6,pn:3.75,pl:4.0,sh:3.9,en:6.8},
  KRM=[12.42,14.36,-1.9],// the rim of the kettle: from where to where, and how high (it goes along with pLag)
  wkU=()=>LF.ph==='u'?LF.t:0,wkIn=(t,a,b)=>ease(clamp((t-a)/(b-a),0,1)),
  // how black the smoke is; how still he holds his breath; how far the eye is open, and how heavy its lid
  wkB=()=>{if(KK.on)return KK.bk;const w=wkU();return wkIn(GA.vt,WKQ.bk,WKQ.bk+1.7)*(1-.5*(wkIn(w,WKU.sg,WKU.sg+.15)-wkIn(w,WKU.sg+.6,WKU.sg+1.0)))*(1-.7*wkIn(w,WKU.pl,WKU.pl+1.7))},
  // how much he is about to sneeze (0 to 1): once for nothing, while he below holds the ladle up to the cook, and once in earnest
  AHM=1.95,wkAh=()=>{if(KK.on)return 0;const w=wkU(),m=GA.mb||0;return w>0?(w<WKU.sg?.45*wkIn(w,WKU.ah,WKU.ah+.25)+.55*wkIn(w,WKU.ah+.65,WKU.ah+.95):0):m>AHM&&m<AHM+.95?.8*wkIn(m,AHM,AHM+.16)*(1-wkIn(m,AHM+.55,AHM+.95)):0},
  wkS=()=>KK.on?KK.hs:wkIn(GA.vt,WKQ.sn+.25,WKQ.sn+.6)*(1-wkIn(wkU(),WKU.sg-.05,WKU.sg)),
  wkE=()=>{if(KK.on)return KK.ey*KK.wi;const t=GA.vt,q=WKQ.ey,w=wkU();if(t<q)return 0;const o=t<q+.5?.24*wkIn(t,q,q+.22):lerp(.24,1,wkIn(t,q+.72,q+1.0)),b=t>q+4?(t-q-4)%6.3:9,bl=b<.42?1-.92*Math.sin(Math.PI*b/.42)**.6:1,a=wkAh();if(!(w>0))return o*Math.min(bl,1-.75*a);return w<WKU.sg+.55?1-wkIn(a,.3,.95)-(w>=WKU.sg?1:0):(.46-.26*wkIn(w,WKU.sh,WKU.sh+1.5)-.09*Math.sin((w-WKU.sh)*2.2)*wkIn(w,WKU.sh,WKU.sh+.5))*wkIn(w,WKU.sg+.55,WKU.sg+.85)},
  // when a window goes dark: from the houses beside his face up the hill, and last of all the castle. Now and then one flares up again
  WKL=(()=>{const H=LN.filter(o=>o.t<2).sort((a,b)=>(a.cr-b.cr)||Math.hypot(a.x-10.2,a.y+2)-Math.hypot(b.x-10.2,b.y+2));H.forEach((o,i)=>o.off=2.0*i/H.length+.12*(i*7%5)/5);return 1})(),
  wkL=o=>{if(KK.on)return kkL(o);if(o.off===undefined)return 1-.55*wkIn(GA.vt,WKQ.dk+.4,WKQ.dk+2);const t=GA.vt-WKQ.dk-o.off;return t<0?1:t<.1?.35:t<.17&&o.n%5===0?.8:0},
  wkN=()=>KK.on?KK.dk:wkIn(GA.vt,WKQ.dk+.2,WKQ.ey-.1),
  // the shudder of his nose as the smoke goes in; the sigh lifts all of him and lets him down again
  // how far he has lifted his head (HDU: as far as that goes at the snout; his neck stays where it is). It rises with the opening eye, higher with every breath he catches, and with the sneeze it comes down on the ground, all of its weight
  HDU=.3,wkUpH=()=>{if(KK.on)return KK.up;const t=GA.vt-WKQ.ey,w=wkU(),k=ease(clamp((t-.55)/1.0,0,1)),a=wkAh(),z=w-WKU.sg;if(w>0&&z>=0)return z<.1?lerp(3.1,-.5,(z/.1)**1.6):-.5*Math.exp(-z*4)*Math.cos(z*15);return k*(1+(w>0?2.1:1.25)*a+.05*a*Math.sin(GA.T*34))},
  wkHd=x=>GA.vt>WKQ.ey+.5?-HDU*wkUpH()*ease(clamp((x-5.2)/4.6,0,1)):0,
  wkNose=x=>{if(KK.on)return kkNs(x);const t=GA.vt-WKQ.sn,a=wkAh();let y=0;if(t>0&&t<.95)y=-.055*Math.max(0,Math.sin(t*TAU*2.1))*(1-t*.5);if(a>0)y-=.07*a+.03*a*Math.sin(GA.T*41);return y*clamp((x-10.7)/.8,0,1)},
  // the smoke: dark tufts that rise from the soup, and as long as he breathes in they go up his nose
  SMO=[],
  wkSmoke=dt=>{const k=wkB(),B=gBr();GA.smT=(GA.smT||0)+dt*(k>.05?4+9*k:0);while(GA.smT>1){GA.smT--;SMO.push({x:lerp(KRM[0]+.25,KRM[1]-.25,Math.random()),y:KRM[2]+.12,vx:rand(-.1,.1),vy:-rand(.45,.8),r:rand(.13,.24)*(.6+.4*k),t:0,T:rand(2.1,3.2),a:rand(0,6),k})}
    const nx=11.98+gLag()-pLag(),ah=wkAh();for(let i=SMO.length-1;i>=0;i--){const q=SMO[i],dx=nx-q.x,dy=-2.62+wkHd(11.9)-q.y,d=Math.hypot(dx,dy)||1,s=Math.max(B.i*(1-wkS()),2.1*ah);q.t+=dt;q.vx+=(s*3.4*dx/d-B.o*4.2*dx/d/(1+d*d*.3)-q.vx*.8)*dt;q.vy+=(s*3.4*dy/d-.32-q.vy*.55)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=dt*.5;if(q.t>q.T||d<.16&&s>.1)SMO.splice(i,1)}},
  // what he sneezes: a gust out of both nostrils that sweeps away whatever hangs in the air there
  GUS=[],wkGust=dt=>{const w=wkU()-WKU.sg,X=11.95+gLag();if(w>0&&w<.3)for(let i=0;i<Math.round(dt*230);i++){const a=rand(-.34,.42),v=rand(5,15);GUS.push({x:X,y:-2.45+rand(-.07,.07),vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rand(.07,.2),t:0,T:rand(.35,.8)})}for(let i=GUS.length-1;i>=0;i--){const q=GUS[i];q.t+=dt;q.vx*=Math.exp(-dt*4.2);q.vy=q.vy*Math.exp(-dt*4.2)-.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t>q.T)GUS.splice(i,1)}},
  // long streaks that fly along their way and grow thin, with a little cloud at the head of some
  wkGusts=()=>{if(!GUS.length)return;for(const n of[0,1]){const p=new Path2D();GUS.forEach((q,i)=>{const u=q.t/q.T,v=Math.hypot(q.vx,q.vy),l=Math.min(.12+.13*v*Math.min(1,q.t*9),Math.max(.05,q.x-11.95-gLag())),r=q.r*(.42+.9*eo(u))*Math.min(1,(1-u)*2.2)*(n?.5:1);if(r<.012)return;const a=Math.atan2(q.vy,q.vx),c=Math.cos(a),s=Math.sin(a),X=q.x-(n?.03:0),Y=q.y-(n?.25*r:0);p.moveTo(X-c*l,Y-s*l);p.quadraticCurveTo(X-c*l*.3-s*r,Y-s*l*.3+c*r,X+c*r*.9-s*r*.8,Y+s*r*.9+c*r*.8);p.arc(X+c*r*.5,Y+s*r*.5,r*.95,a+Math.PI/2,a-Math.PI/2,true);p.quadraticCurveTo(X-c*l*.3+s*r,Y-s*l*.3-c*r,X-c*l,Y-s*l);p.closePath()});g.fillStyle=n?'!rgba(255,236,212,.4)':'!rgba(226,184,150,.42)';g.fill(p)}},
  wkSmokes=()=>{if(!SMO.length)return;const nx=11.98+gLag()-pLag();for(const n of[0,1]){const p=new Path2D();for(const q of SMO){const u=q.t/q.T,near=clamp((Math.hypot(nx-q.x,-2.62-q.y)-.1)/.7,.25,1)*(KK.on?clamp(1-(nx-.06-q.x)/.3,0,1):1)/* (in the kitchen: what has reached the nose goes in, it doesn't lie on it like a stain) */,r=q.r*(.55+1.3*eo(Math.min(1,u*1.4)))*near*Math.min(1,(1-u)*3.2);if(r<.02)continue;const w=n?.66:1;for(let j=0;j<4;j++){const a=q.a+j*1.57,m=j?.62*r:0,s=(j?.62:.82)*r*w,X=q.x+Math.cos(a)*m+(n?-.12*r:0),Y=q.y+Math.sin(a)*m*.8-(n?.16*r:0);p.moveTo(X+s,Y);p.arc(X,Y,s,0,TAU)}}g.fillStyle=n?'!rgba(94,74,72,.5)':'!rgba(48,36,40,.72)';g.fill(p)}},
  /* the cook on the rim. w: the clock of GA.vt; it runs behind the kettle (vRt), comes up over the far side of the rim, looks into the soup and is horrified. Then to and fro: into the soup, up to the giant, and across at whoever stands there with its ladle; it shouts at him.
     On the way up: the pan comes off its head, and it hangs over the rim and stirs, up to its shoulders */
  wkRat=()=>{const t=GA.vt,Q=WKQ;if(!(t>=Q.cl)||!A)return null;const w=wkU(),A0=KRM[0]+.32,A1=KRM[1]-.55,me=A.p.x-pLag();const o={x:A0+.5,y:0,f:1,run:0,wk:0,hd:0,sn:0,gp:0,on:1,tn:0,st:0,pn:0,px:0};
    if(t<Q.cl+.5){const k=(t-Q.cl)/.5;o.x=A0+.5;o.y=lerp(-1.0,0,k)+.62*Math.sin(Math.PI*k);o.hd=.3;o.bk=k<.55?1:0;return o}
    // the way up of the cage: it runs to that side of its rim, bites on to the handle, is lifted off its feet; the sneeze throws it back, and its pan into the soup; it shakes itself, sees the pan, and stirs with that
    if(w>0){const U=WKU,s=lfSd(),f=-s,xs=s<0?A0+.16:A1+.02,z=RZ*.86,S={x:xs,y:0,f,tn:.13};o.f=f;o.pv=S;
      const run=wkIn(w,.0,.42),x0=GA.rx===undefined?A0+.3:GA.rx;if(w<U.sg){const E=wkEnd(),k=wkIn(w,U.bt-.3,U.bt),h=wkIn(w,U.bt+.05,U.sg-.12);o.tn=lerp(lerp(0,-.1,k),-1.12+.1*Math.sin((w-U.bt)*13)*h,h);const m=wkMth(o.tn),X=E[0]-pLag()-f*z*m[0],Y=E[1]-z*m[1],b=lerp(xs,X,k);o.x=run<1?lerp(x0,xs,run):b;o.y=k>0?lerp(0,KRM[2]+.06-Y+krY(b)-0,k):0;if(run<1){o.f=Math.sign(xs-x0)||f;o.run=2.6}o.gp=k>0&&k<1?.7:0;o.hd=.25*(1-k);o.hg=k;o.wk=(o.x-A0)*1;GA.rh=[o.x,o.y,o.tn];return o}
      const v=w-U.sg,H=GA.rh||[xs,.6,-1.1],k=clamp(v/.5,0,1);o.x=lerp(H[0],xs,eo(k));o.y=k<1?lerp(H[1],0,k)+.55*Math.sin(Math.PI*k):0;o.tn=k<1?lerp(H[2],-TAU,k):0;o.gp=k<1?.9:0;o.on=0;
      // the pan: off its head, over, and into the soup, handle up
      {const q=clamp(v/.85,0,1),p0=[H[0]-xs-f*1.3,-(H[1]+.85)];o.pf=[lerp(p0[0],0,q),lerp(p0[1],0,q)-1.35*Math.sin(Math.PI*q),(1-q)*7*f]}
      if(k<1)return o;const j=wkIn(w,U.pn-.12,U.pn+.1),q=w-U.pn,sn=Math.sin(q*8.6);if(q<-.12){o.hd=.25*Math.sin(v*26)*(1-wkIn(v,.75,.95));o.sn=.3*wkIn(v,.85,1.0);return o}
      o.tn=.13*j+.1*sn*j;o.sn=.35*j;o.y=.045*Math.abs(sn)*j;o.px=j*sn;if(j>=1){o.pn=1;o.pf=null}return o}
    if(t<Q.bk+.55){const k=wkIn(t,Q.bk-.1,Q.bk+.2);o.sn=k;o.tn=.12*k;return o}
    if(t<Q.bk+1.0){const k=(t-Q.bk-.55)/.45;o.y=.26*Math.sin(Math.PI*k);o.hd=.7;o.gp=.8;return o}
    // it wants its ladle: it hangs down from the rim over whoever has it, and squeaks
    {const m=GA.mb||0;if(m>0){const near=me<KRM[0]+1.1,X=clamp(near?me+1.0:me-1.0,A0-.3,A1+.38),x0=GA.rx===undefined?A0+.3:GA.rx,k=wkIn(m,0,.32),e=wkIn(m,.26,.5)*(1-wkIn(m,AHM+.06,AHM+.2)),s=(m-.42)%.62,h=m>.42&&m<1.4&&s<.38?Math.sin(Math.PI*s/.38):0;if(m>AHM+.2&&m<4.2){o.x=X;o.f=Math.sign(10.5+gLag()-pLag()-X)||-1;o.y=.2*Math.sin(Math.PI*clamp((m-AHM-.2)/.26,0,1))-.0;o.hd=.5;o.gp=m<AHM+.55?.6:0;GA.rx=X;return o}if(m>=4.2){}else o.x=lerp(x0,X,k);o.run=k<1?2.6:0;o.f=k<1?Math.sign(X-x0)||1:near?-1:1;o.tn=e*(.66+.2*h+.2*wkIn(m,1.3,1.7));o.gp=m>1.5?.5*wkIn(m,1.5,1.7):.8*h;o.hd=-.1*e;o.wk=o.x-A0;return o}}
    // three seconds and a half: there, a look into the soup, back, and it shouts at him across
    const s=(t-Q.bk-1)%3.7,c=(a,b)=>clamp((s-a)/(b-a),0,1),face=Math.sign(me-(A0+.3))||-1;
    if(s<.62){o.x=lerp(A0+.5,A1,c(0,.62));o.run=2.6;o.f=1}else if(s<1.25){o.x=A1;o.f=-1;o.sn=Math.sin(Math.PI*c(.62,1.25))}else if(s<1.87){o.x=lerp(A1,A0,c(1.25,1.87));o.run=2.6;o.f=-1}
    else if(t<Q.me+.6){o.x=lerp(A0,A0+.5,c(3.5,3.7));o.f=1;o.sn=Math.sin(Math.PI*c(1.95,3.3));o.tn=.1*o.sn}else{o.x=lerp(A0,A0+.5,c(3.5,3.7));o.f=face;const n=c(1.95,3.3)*3,h=n%1;if(s>1.95&&s<3.3){o.y=.12*Math.sin(Math.PI*Math.min(1,h*1.6));o.gp=h<.6?.75:0;o.hd=.35+.2*Math.sin(Math.PI*h)}}
    o.wk=(o.x-A0)*1;GA.rx=o.x;return o},
  WPN=[.66,-.1,.3],
  // the front edge of the rim: that is what it runs on, so that nobody thinks it is being cooked
  krY=x=>.12*Math.sqrt(Math.max(0,1-(((x-(KRM[0]+KRM[1])/2)/((KRM[1]-KRM[0])/2+.04))**2))),
  // how the two tug at it, once the bowl sticks
  wkTug=()=>{const w=wkU(),U=WKU;return w>U.bt+.1&&w<U.sg?.055*Math.sin((w-U.bt)*15)*wkIn(w,U.bt+.1,U.bt+.3):0},
  // on which side of the cage the kettle stands; where the end of the handle is that he holds out of it; where the cook's teeth are when it is turned by a (all in the cook's own measure)
  lfSd=()=>Math.sign(13.4+pLag()-lfX())||-1,LDU=-.42,
  wkEnd=()=>{const H=wkHand().k,s=lfSd(),hx=lerp(.41,.7,H),hy=lerp(-.24,-.5,H);return[lfX()+LF.x+s*GSC*(hx+.42*Math.cos(LDU)+wkTug()),GLY-LF.h-CGF+GSC*(hy+.42*Math.sin(LDU))]},
  MTH=[.53,-.5],wkMth=a=>{const x=MTH[0]+.12,y=MTH[1],c=Math.cos(a),n=Math.sin(a);return[-.12+x*c-y*n,x*n+y*c]},
  wkCook=(x0,x1,back)=>{if(KK.on)return kkCook(x0,x1,back);const R=wkRat();if(!R||!!R.bk!==!!back)return;const z=RZ*.86,x=R.x+pLag(),y=KRM[2]+.06+(R.bk?0:krY(R.x))-R.y,T=GA.T;if(x<x0-1.5||x>x1+1.5)return;const wk=R.run?R.x*R.f*stepsPer({k:'rat',sc:z},2.6):0,
      turn=a=>{if(a){g.translate(-.12,0);g.rotate(a);g.translate(.12,0)}},
      // the pan, the end of its handle between the teeth, its bowl half in the soup: what is under that is not seen
      soup=fn=>{const X=(KRM[0]+KRM[1])/2+pLag(),W=(KRM[1]-KRM[0])/2-.05,Y=KRM[2]+.1,c=new Path2D();c.moveTo(X-4,Y-4);c.lineTo(X+4,Y-4);c.lineTo(X+4,Y);c.lineTo(X+W,Y);c.ellipse(X,Y,W,.13,0,0,Math.PI);c.lineTo(X-4,Y);c.closePath();g.save();g.clip(c);fn();g.restore()},
      L=tone(HXf(mix('#bb9486','#b08a80',Math.round(wkN()*6)/6)),0,()=>onto('pk',x-1.6,y-1.85,x+1.6,y+1.25,()=>{
        if(R.pf){const S=R.pv,[dx,dy,ra]=R.pf,D=()=>tf(S.x+pLag()+dx,KRM[2]+.06+krY(S.x)+dy,z,()=>{g.scale(S.f,1);turn(S.tn);g.translate(WPN[0],WPN[1]);g.rotate(WPN[2]);g.translate(.74,.06);g.rotate(ra*S.f);potR()});if(dy>-.12)soup(D);else D()}
        tf(x,y,z,()=>{g.scale(R.f,1);turn(R.tn);
        ratArt({fur:'#8d7563',walk:wk,t:T,br:T*4,seed:3,wind:0,lunge:0,sq:0,hd:R.hd,sn:R.sn,ang:0,mild:1,stun:0,gape:R.gp,pot:{l:0,x:0,y:0,a:0,f:0,on:R.on},gt:gaitOf({k:'rat',sc:z},x,wk,T,z,.125),air:R.hg>.5||R.pf&&R.y>.05?[.3,0]:undefined})});
        if(R.pn)soup(()=>tf(x,y,z,()=>{g.scale(R.f,1);g.translate(WPN[0],WPN[1]-.03*R.px);g.rotate(WPN[2]+.13*R.px);g.translate(.74,.06);potR()}))}));put(L);sides_(L,[[.5,.7,.035,'!#ffb45e',.7]])},
  /* the eye. It lies right on the line of the shut lid that is painted (its middle WEY, half its width .37): the lid goes up from it, never down. Wet and dark, a ring of amber, and what it looks at is where the black is. s: how far open; gx, gy: where it looks (-1 to 1) */
  WEY=[9.5,-2.85],
  wkGaze=()=>{if(KK.on)return KK.gz;const t=GA.vt,Q=WKQ,w=wkU(),X=WEY[0]+gLag(),tx=w>0?lfX():A.p.x,ty=w>0?-LF.h-.9:-.7,dx=tx-X,dy=ty-WEY[1],k=wkIn(t,Q.me,Q.me+.28),s=t<Q.me?[.55*wkIn(t,Q.ey+.8,Q.ey+.9)-.0,-.1]:[lerp(.55,clamp(dx/3.1,-1,1),k),lerp(-.1,clamp(dy/3.0,-.8,1),k)];return s},
  wkEye=()=>{const e=wkE();if(e<.02)return;const s=gLag(),B=gBr(),[x,y]=WEY,[gx,gy]=wkGaze(),h=.47*e,Y=vUp(x,y,B.b);g.save();g.translate(x+s,Y);g.rotate(.1);
    const L=[-.38,-.045,-.2,.045,.02,.075,.22,.05,.39,-.04],top=new Path2D();top.moveTo(L[0],L[1]);top.bezierCurveTo(-.26,-.05-h*1.05,.2,-.07-h*1.2,L[8],L[9]);top.bezierCurveTo(.2,.1,-.18,.12,L[0],L[1]);top.closePath();
    // the light of the fire in it: something that big is wet, and shines
    g.save();g.clip(top);g.fillStyle='!#2a1613';g.fillRect(-.5,-.7,1,1);const ix=.13*gx,iy=-.15*e-.02+.07*gy,R=.275;
    const q=g.createRadialGradient(ix,iy+.05,R*.2,ix,iy,R);[[0,'!#6b3310'],[.45,'!#b8641c'],[.78,'!#f2ab3c'],[.93,'!#c87722'],[1,'!#4a2412']].forEach(([p,c])=>q.addColorStop(p,c));g.fillStyle=q;g.fill(CIR(ix,iy,R));
    for(let i=0;i<15;i++){const a=i*TAU/15+.2,r0=.15,r1=R*(.86+.08*(i%3));g.strokeStyle='!rgba(96,44,14,.5)';g.lineWidth=.012;g.beginPath();g.moveTo(ix+Math.cos(a)*r0,iy+Math.sin(a)*r0);g.lineTo(ix+Math.cos(a)*r1,iy+Math.sin(a)*r1);g.stroke()}
    const pu=lerp(.19,.13,wkIn(GA.vt,WKQ.ey+.8,WKQ.ey+1.3));fl(CIR(ix+.03*gx,iy+.02*gy,pu),'!#120807');fl(CIR(ix+.1,iy-.1,.048),'!#fff4d8');fl(CIR(ix+.13,iy+.055,.022),'!#ffc073');
    // the lid throws its shade on it
    {const v=g.createLinearGradient(0,-.06-h,0,.02-h*.35);v.addColorStop(0,'!rgba(18,8,12,.8)');v.addColorStop(1,'!rgba(18,8,12,0)');g.fillStyle=v;g.fillRect(-.5,-.8,1,1)}g.restore();
    // the upper lid is a fold of his fur; the lower one is the line that is painted
    {const p=new Path2D();p.moveTo(-.43,-.03);p.bezierCurveTo(-.3,-.1-h*1.12,.2,-.11-h*1.28,.43,-.035);p.bezierCurveTo(.24,-.045-h*1.16,-.26,-.03-h*1.0,-.43,-.03);p.closePath();fl(p,OUT)}
    stk(SO([-.4,-.045,-.2,.05,.02,.08,.22,.055,.41,-.045]),1.2);stk(SO([-.3,-.2-h*.9,-.02,-.27-h*1.02,.27,-.2-h*.9]),.8,'#241a26');g.restore();
    vGlow(x+s+.1,Y-.15*e,.62,.8,.2*e*wkN(),'255,176,84')},
  // it grows dark without the lights, but for the fire: one veil over everything that lies further back than he does
  wkDark=(x0,x1)=>{const k=wkN();if(k<.004)return;const X=13.4+pLag(),q=g.createRadialGradient(X,-.7,.6,X,-1.6,9.5),c=(r,v,b)=>`rgb(${r},${v},${b})`;q.addColorStop(0,c(255,240,226));q.addColorStop(.22,c(214,184,184));q.addColorStop(.5,c(136,122,150));q.addColorStop(1,c(82,82,118));g.save();g.globalAlpha=k;g.globalCompositeOperation='multiply';g.fillStyle=q;g.fillRect(x0-1,-13,x1-x0+2,14);g.restore()},
  // the soup has gone brown, and it boils over the turnips that swim in it
  wkSoup=()=>{const k=wkB();if(k<.02)return;g.save();g.globalCompositeOperation='multiply';g.globalAlpha=k*.8;fl(EL((KRM[0]+KRM[1])/2,KRM[2]+.075,(KRM[1]-KRM[0])/2-.06,.135),'!#6e4434');g.restore();for(let i=0;i<5;i++){const s=(GA.T*(.9+.13*i)+i*.37)%1,r=.075*Math.sin(Math.PI*s)*k;if(r>.012){const b=CIR(KRM[0]+.35+i*.3+.07*Math.sin(i*9),KRM[2]+.1+.05*(i%2),r);fl(b,'!#7a4a34');stk(b,.6)}}},
  /* whoever lives nearest has smelt it, and comes out onto the giant's paw with a lantern to see what is burning. Then the giant stops snoring. Whoever stands there turns round and looks up at him, blows the lantern out, and is gone; and after that all the others do the same, house by house */
  // (drawn like the small people that are painted on his back, only nearer to us)
  wkMole=()=>own('wkm',[-.45,-.66,.42,.08],()=>{const h=.5,f='#8d6f60',q='#b4553f',N='#dccfb4',P=a=>a.map(v=>v*h);for(const x of[-.14,.22])cel(EL(x*h,.0,.15*h,.06*h),'#d99482',{sd:0,lw:.7});
    const b=SP(P([-.36,.01,-.42,-.34,-.32,-.68,-.06,-.84,.2,-.76,.36,-.62,.58,-.54,.44,-.42,.4,-.2,.36,.01]));cel(b,f,{sd:.03,lw:.95});g.save();g.clip(b);{const n=SP(P([-.6,.1,-.6,-.4,-.3,-.46,.02,-.4,.22,-.26,.42,-.2,.6,.1]));fl(n,N);g.save();g.clip(n);fl(EL(-.36*h,-.12*h,.2*h,.4*h),sh(N,.12));g.restore();stk(SO(P([-.6,-.4,-.3,-.46,.02,-.4,.22,-.26,.42,-.2])),.7)}g.restore();ink(b,.95);cel(CIR(.58*h,-.54*h,.1*h),'#e29384',{sd:.012,lw:.7});fl(CIR(.2*h,-.6*h,.045*h),EYEC);stk(SO(P([.27,-.41,.36,-.385,.45,-.42])),.6);
    const c=SP(P([.18,-.72,-.02,-1.0,-.26,-1.12,-.52,-1.0,-.66,-.74,-.54,-.78,-.4,-.86,-.32,-.62,-.06,-.72]),.7);cel(c,q,{sd:.025,lw:.9});cel(CIR(-.66*h,-.7*h,.09*h),'#e8dcc0',{sd:.01,lw:.7})}),
  HPS=1.5,wkHelp=()=>{if(KK.on)return;const v=GA.vt,Q=WKQ,t=v-Q.bk-.25;if(!(t>0)||v>Q.dk+1.1)return;/* he climbs up from behind the giant's paw, runs along it to the kettle, and when it goes dark he runs back and down again the same way */const cl=ease(clamp(t/.32,0,1))*(1-ease(clamp((v-Q.dk-.6)/.3,0,1))),run=clamp((t-.24)/.6,0,1),fw=clamp((v-Q.dk-.12)/.58,0,1),up=wkIn(v,Q.sn+.35,Q.sn+.55),k=run<1?ease(run):1-Math.pow(fw,1.4),X=lerp(10.62,11.36-.24*clamp((gLag()-pLag())*1.6,0,1),k)+gLag(),go=run<1||fw>0,st=go?.07*Math.abs(Math.sin(t*17)):.012*Math.sin(t*5),Y=lerp(-1.42,-1.14,clamp(k,0,1))+wkHd(9)-st*cl+1.15*(1-cl),f=fw>0||up>.5?-1:1,lit=v<Q.dk-.12?1:0,bl=v>Q.dk-.42&&v<Q.dk-.05?1:0,m=HPS,ll=clamp(1-Math.abs(up-.5)*2,0,1);
    const lx=lerp(.3,.2,bl),ly=lerp(-.3,-.2,Math.max(up*.6,bl))-.03*Math.sin(t*3)*(1-up);
    if(lit)vGlow(X+lx*f*m,Y+(ly+.12)*m,.8,.8,.6*cl,'255,190,110');
    g.save();if(cl<1){const s=gLag(),c=new Path2D();[[7,-9],[7,-1.1],[9.4,-1.34],[10,-1.37],[10.5,-1.42],[10.9,-1.46],[11.2,-1.41],[11.34,-1.24],[13,-1.0],[13,-9]].forEach(([x,y],i)=>i?c.lineTo(x+s,y+wkHd(9)):c.moveTo(x+s,y));c.closePath();g.clip(c)}put(tone(HXf(lerp(1,0,wkN())>.5?'#d2aa92':'#a88478'),0,()=>onto('hp',X-1,Y-1.15,X+1,Y+.4,()=>tf(X,Y,m,()=>{g.scale(f*(1-.75*ll),1);g.rotate(go?.12:-.24*up*(1-bl)+.1*bl+(up<.5?.05*Math.sin(t*4):0));
      limb([-.15,-.21,-.17,-.16,-.1,-.12],.06,'#7c6154',sh('#7c6154',.12));putOwn(wkMole());lantern(lx,ly+.075,.42,lit);
      limb([.05,-.2,.14,-.18,lx-.01,ly+.02],.065,'#8d6f60',sh('#8d6f60',.12));if(bl)fl(CIR(.235,-.205,.016),'#3a2016')}))));g.restore()},
  /* what comes down when he sneezes: stones out of the ceiling on both sides of the cage, onto the ledge
     [which one of the heap it is drawn like, where it lands beside the cage, how high its middle lies then, how it is turned, how large, when it lands (counted from the sneeze)] */
  /* (the first one comes down between the cage and the sleeper's nose, clear of both; the last and heaviest breaks out of the shaft below the cage, once that has gone, and lies where it stood) */WKF=[[55,-.8,-.16,.3,.54,1.2],[36,1.5,-.3,-.5,.8,1.45],[46,2.35,-.26,.6,.9,1.75],[45,1.3,-.62,.2,.75,2.3],[35,-.22,-.33,2.8,.8,3.12]],
  wkFall=()=>{const w=wkU()-WKU.sg;if(!(w>0))return;for(const q of WKF){const[i,D,Y,a,s,T]=q,/* (on a wide screen one sees the cage for longer: there it falls past beside it) */dx=T>3&&galW()?.95:D,h=Y-lfTop()+1.4,F=Math.sqrt(2*h/FG),v=w-T;if(v<-F)continue;const d=i%2?1:-1,p=v<0?[lfX()+dx,Y-h+.5*FG*(v+F)*(v+F),a+d*v*1.5]:[lfX()+dx,Y-.07*Math.abs(Math.sin(v*17))*Math.exp(-v*9),a+.08*Math.sin(v*23)*Math.exp(-v*8)];if(v>=0)gShade(p[0],GLY+.1,.6*s,.4);shOne(q,p)}},
  gulpS=()=>{for(let i=0;i<5;i++){const S=wkRat();S&&S.pv&&SMO.push({x:S.pv.x+S.pv.f*1.0,y:KRM[2]+.05,vx:rand(-.7,.7),vy:-rand(.8,1.6),r:rand(.06,.1),t:0,T:rand(.4,.6),a:rand(0,6),k:1})}},
  wkStep=dt=>{const G=GA,t=G.vt,t0=t-dt,Q=WKQ,w=wkU(),w0=w-dt,d=x=>t0<x&&t>=x,u=x=>w>0&&w0<x&&w>=x,v2=(k,v,r,dl)=>{if(!SB)return;if(!SB[k]&&UPS.sb&&UPS.sb[k])SB[k]=UPS.sb[k];snd(k,v,r||1,undefined,dl||0)};wkSmoke(dt);
    if(d(Q.cl+.45))sfx('dpot',.25,1.5);if(d(Q.bk))v2('sizz',.5,.8);if(d(Q.bk+.6))sfx('ratD',.3,1.35);if(d(Q.bk+1.2))v2('bubble',.5,.7);
    {const m=G.mb||0,m0=m-dt,x=q=>m0<q&&m>=q;if(m>0&&m<4.4){for(const q of[.44,1.06])if(x(q))sfx('ratD',.2,1.5+.06*(q>1));if(x(1.12))sfx('swL',.3,1.5);if(x(AHM))v2('ahh',.6,.55);if(x(AHM+.12)){G.hv=1.3;sfx('stR',.4,1.2);sfx('ratD',.22,1.7)}if(x(3.7))sfx('dbkt',.2,1.6)}}
    if(t>Q.me+.6&&!(w>0)&&!(G.mb>0)){const s=(t-Q.bk-1)%3.7,s0=s-dt;for(const q of[1.95,2.4,2.85])if(s0<q&&s>=q)sfx('ratD',.16,1.55)}
    if(d(Q.sn)){v2('snz',.5,.55);sfx('kinS',.2,1.1)}if(d(Q.sn+.5))v2('snz',.4,.62);
    for(let i=0;i<9;i++)if(d(Q.dk+.05+i*.23))sfx('knk',.12-.006*i,1.5+.05*(i*3%4));
    if(d(Q.ey))sfx('brk',.35,.55);if(d(Q.ey+.74)){sfx('stomp',.35,.5);shake(.012)}if(d(Q.ey+.8))[0,1].forEach(i=>snd('note',.3,.35+.02*i,undefined,i*.05,i));
    if(d(Q.me+.1)&&A.p.idle>.1){G.hv=1.5;sfx('stR',.4,1.2)}
    const U=WKU;wkGust(dt);if(u(U.ld))sfx('swL',.3,1.5);if(u(U.ah))v2('ahh',.8,.55);if(u(U.ah+.65))v2('ahh',.95,.62);if(u(U.bt))sfx('knk',.3,1.5);for(const q of[.25,.67,1.09])if(u(U.bt+q)){sfx('dpot',.22,1.9);LF.vx+=.1*lfSd()}if(u(U.bt+.4))sfx('ratD',.18,1.3);
    if(u(U.sg)){G.bT=0;G.br=7.4;v2('snz',1,.5);sfx('swH',.6,.6);sfx('stomp',.9,.45);sfx('rubble',.9,.55,.12);sfx('ratD',.35,1.6,.05);LF.va+=4.5;LF.vx+=1.35;LF.bv+=7;for(const q of SMO){q.vx+=rand(4.5,9);q.vy=q.vy*.3-rand(0,.8);q.T=Math.min(q.T,q.t+rand(.5,.9))}for(const q of GST){q.vx+=rand(4,7);q.T=Math.min(q.T,q.t+.5)}}
    if(u(U.sg+.85)){sfx('dpot',.4,1.4);gulpS()}if(u(U.pn))sfx('dpot',.3,1.7);for(const q of[.5,1.2,1.9,2.6])if(u(U.pn+q))sfx('dpot',.16,1.1);
    if(u(U.sg+.5))sfx('crack',.7,.6);if(u(U.sg+.9)){sfx('stomp',.8,.55);LF.va-=2.2}if(u(U.sg+1.4))sfx('rubble',.9,.5);if(u(U.sg+1.8))sfx('stomp',.9,.5);if(u(U.sh+.8))sfx('kinS',.4,.5);
    if(u(U.sg))for(const[x,q,W]of[[-2.7,.05,.09],[.8,.35,.12]])FSA.push({x:lfX()+x,y:lfTop()-.2,t:-q,T:3,w:W,g:[]});
    if(w>U.sg){shake(.13*Math.exp(-(w-U.sg)*4)+.018+.01*Math.sin(w*9));LF.vx+=Math.sin(w*13)*dt*2;for(const q of WKF)if(u(U.sg+q[5])){shake(.05);sfx('stomp',.5,.75);gChips(lfX()+q[1],-.05,5,1.1)}}
    // for as long as he holds his breath nothing goes on with it
    if(wkS()>.5){G.br+=dt;G.bT-=dt}},
  // when the ladle is out of his belt and in his hand, held out over the kettle; and back it goes to his chest when the giant sneezes
  wkHand=()=>{const w=wkU(),U=WKU,k=wkIn(w,U.ld,U.ld+.35)*(1-wkIn(w,U.sg+.02,U.sg+.16)),n=wkIn(w,U.ld-.25,U.ld);return{k,n}},
  /* his face, while the eye is on him: with his back to us he sees it, and turns round to it with a start */
  wkMe=()=>{const G=GA,t=G.vt,Q=WKQ,p=A.p;if(LF.ph==='b'||lfGone()||t<Q.sn||t>Q.me+2.4||!(p.idle>.1)||p.sw||p.ch||p.roll||p.mv)return null;const X=WEY[0]+gLag(),f=Math.sign(X-p.x)||1;if(t>Q.me-.3&&t<Q.me+2.2)p.face=f;const s=wkIn(t,Q.me+.08,Q.me+.2)*(1-wkIn(t,Q.me+1.5,Q.me+2.3));if(t<Q.me)return null;return{st:'wide',lk:[1,-.8],hd:-.16*s,lean:-.2*s,cp:[-.02*s,-.16*s*Math.max(0,Math.sin(Math.PI*clamp((t-Q.me-.08)/.3,0,1))),-.12*s]}},
  /* the rope is pulled, the cage is on its way, and over his head somebody wants its ladle back. He looks up, sees the eye behind it, and doesn't have to be asked twice: out of the belt with it, and up. On his toes, the cook stretches down, a hand's breadth is still missing. So he bends his knees to throw it up... and the giant catches his breath. The cook is gone, he hugs the ladle and makes himself small, and nothing happens. And there comes the cage. Until it is down he looks from the eye to the lamp and back */
  ldGive=(x,y,a)=>tf(x,y,1.2,()=>{g.translate(-.4,0);ladleArt(.46)},a+Math.PI),
  wkMine=()=>{const G=GA,m=G.mb||0,p=A.p;if(!(m>.18)||lfGone()||!(p.idle>.1)||p.sw||p.ch||p.roll||p.mv||!G.ldl)return null;const I=(a,b)=>wkIn(m,a,b),rx=(G.rx0===undefined||m<.3?G.rx0=(p.x-pLag()<KRM[0]+1.1?1:-1):G.rx0),ey=Math.sign(WEY[0]+gLag()-p.x)||-1;
    if(m>4.2){const q=(m-4.2)%3.4,z=q<1.7;p.face=z?ey:Math.sign(lfX()-p.x)||1;const tr=.008*Math.sin(m*44);return{st:'wide',lk:z?[1,-.85]:[.7,-1],hd:z?-.1:-.2,lean:-.07+tr,duck:.14}}
    if(m<AHM+.1){p.face=rx;const o=I(1.0,1.25),h=m>1.2&&m<1.5?Math.sin((m-1.2)/.3*Math.PI):0,z=I(1.55,1.85);G.hp=Math.max(G.hp||0,.1*h);
      return{ldl:o>.05?1:0,st:'open',lk:[lerp(.35,.8,o),-1],hd:-.24*I(.2,.42),lean:-.05*I(.2,.42)+.1*o-.12*z,duck:.55*z,nh:[lerp(lerp(.2,.58,o),.5,z),lerp(lerp(-.3,-.8,o),-.3,z),I(.9,1.05)],hh:m>1.0?(x,y)=>ldGive(x,y,lerp(lerp(-.2,-1.42,o),-1.05,z)):undefined}}
    p.face=ey;const s=I(AHM+.1,AHM+.2),b=I(3.4,3.8),ho=Math.sin(Math.PI*clamp((m-AHM-.1)/.3,0,1)),tr=.012*Math.sin(m*46)*s;
    return{ldl:m>3.82?1:0,nh:[lerp(.5,.02,b)+tr,lerp(-.34,-.4,b),1],hh:m<3.84?(x,y)=>tf(x,y,1.2,()=>ladleArt(.46),lerp(-1.02,-2.5,b)):undefined,st:'wide',lk:[1,-.85],hd:-.2*s,lean:-.18*s,duck:.32*s-.16*b,cp:[-.02*s,-.15*ho,-.1*s]}},
  /* what happens at the kettle he watches from the side, so that one sees his face. A hand over his eyes: who is running about there? Then the smell gets to him, he fans it away. Then it is still, and he looks up; and as the lights go out over him he makes himself smaller and smaller */
  wkPeer=()=>{const G=GA,t=G.vt,Q=WKQ,p=A.p;if(LF.ph!=='w'||t<Q.cl+.15||t>Q.me+.02||!(p.idle>.1)||p.sw||p.ch||p.roll||p.mv)return null;const I=(a,b)=>wkIn(t,a,b);p.face=Math.sign(13+pLag()-p.x)||1;
    const a=I(Q.cl+.25,Q.cl+.5)*(1-I(Q.bk+.75,Q.bk+.95)),b=I(Q.bk+.95,Q.bk+1.15)*(1-I(Q.sn-.15,Q.sn+.05)),c=I(Q.sn+.1,Q.sn+.25),d=I(Q.dk+.1,Q.dk+1.9),n=Math.sin(t*15);
    return{st:c>.3?'wide':b>.4?'squint':'open',lk:[lerp(1,.35,d),lerp(lerp(-.4,-.15,b),-1,c)],lean:.13*a-.1*b-.08*c-.05*d,hd:.05*a-.12*b+.05*n*b-.24*c,duck:.1*a+.2*c*d,cp:[0,-.1*Math.sin(Math.PI*clamp((t-Q.sn-.1)/.28,0,1)),0],...(a+b>.02?{nh:[lerp(.6,.62+.05*n,b),lerp(-.97,-.6+.11*n,b),Math.min(1,a+b)]}:{})}},
  wkBack=()=>{const t=GA.vt,m=GA.mb||0;return t>WKQ.cl+.1&&t<WKQ.me+2.4||m>.12};
