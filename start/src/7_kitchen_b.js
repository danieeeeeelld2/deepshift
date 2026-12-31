/* ---- supper in the giant's kitchen (docs/ON_PAPER.md, C7 and C8). The giant sleeps and it smells of soup. KK.s is the one clock of it, from the moment they come down; KK.p: e it goes by itself · u he sits in the crate and the player lets him drink, a gulp with every press · z he nods off
   the mole  slides down the ladder, holds its bowl under the cook's ladle, and puts it before the miner: the same bowl it once showed him because it was empty. Then it pulls out the post he couldn't move
   the rat   comes head first, has its bowl filled, sees the cook's eyes fall shut and takes the ladle out of its teeth
   the cook  yawns and is asleep: for the first time somebody else is stirring. (The second rat stays up at the hole with the light)
   KW holds the moments, all of them on that clock; WZ the ones after he has nodded off (KK.zt) ---- */
const KW={ms:.05,ml:1.35,mt:1.85,mw:2.4, a1:2.3,put:3.95,mb:5.05, rs:.95,rl:2.5,rp:2.8,rb:3.1, a2:3.8, nd:5.8,hop:6.75,tk:7.2,gv:7.55,ct:8.0, cy:8.2,cs:9.3,
    x0:.55,x1:1.95,say:2.05,p1:2.7,p2:3.2,p3:3.65,slip:4.2,up:4.85,rt:5.2,at:5.65,got:6.0,j0:6.2,j1:6.55,u:6.8, go:9.5,mp:11.4,gr:11.8,pl:12.6,bk:13.1,wt:13.6},
  WZ={ya:.25,ye:1.5,sl:2.15,bo:2.35,in0:2.7,in1:3.35,hug:3.6,pk:3.95,a3:3.7,pd:5.35,wk:5.9,sh:6.55,p1:6.85,p2:7.75,end:7.9},
  KPT=[KHX+.25,GLY-.18,1.38],KTX=12.86,KPM=12.86,KBG=13.95,KBR=14.78,KSX=KCX+.05,KPH=-1.79,// where the post sticks in the rubble (its foot, and how far it leans over: it lies almost flat, and only its head looks out), where he pulls, where the mole puts the bowl, where the rat's bowl stands on the scaffold, where he sits, how high the scaffold is
  KF=[{k:'brute',i:0,seed:3.7,x:0,face:-1,sc:1},{k:'rat',i:1,seed:9},{k:'rat',i:2,seed:14.3}],
  kkWi=(a,b)=>ozE(KK.s,a,b),kkWu=(a,b)=>ozU(KK.s,a,b),kkZ=(a,b)=>KK.p==='z'?ozE(KK.zt,a,b):0,
  // one helping: the ladle dips, comes up full, reaches out over the rim and tips. pr: how strong it runs just now, gone: how much of it is in the bowl
  kkDip=(t,a)=>{const E=(p,q)=>ozE(t,a+p,a+q),dp=E(0,.22)*(1-E(.24,.42)),up=E(.24,.62)*(1-E(1.4,1.65)),ti=E(.72,.9)*(1-E(1.34,1.5));return{dp,up,ti,pr:ozE(t,a+.86,a+.96)*(1-ozE(t,a+1.24,a+1.38)),gone:ozU(t,a+1.05,a+1.45),on:t>a&&t<a+1.65}},
  kkLad_=(R,D,la,tn)=>{R.la=lerp(lerp(la,.9,D.dp),-.06+.5*D.ti,D.up);R.tn=lerp(tn+.06*D.dp,-.14,D.up);R.px=(R.px||0)*(1-Math.max(D.dp,D.up));R.in=D.up<.35?1:0;R.full=D.up>.2&&D.ti<.7?1:0},
/* ---- the cook ---- */
  kkRatS=(R,A0)=>{const s=KK.s,Q=KW,E=kkWi,X0=A0+.12;R.x=X0+.48*E(Q.a2+.3,Q.a2+.6)*(1-E(Q.a2+1.4,Q.a2+1.7));R.on=1;R.f=1;R.run=R.x>X0+.01&&(s<Q.a2+.62||s>Q.a2+1.4)?1.5:0;R.mt=s<Q.gv?'ladle':0;R.px=Math.sin(KK.T*5);
    const D=s<Q.a2?kkDip(s,Q.a1):kkDip(s,Q.a2);kkLad_(R,D,.62,.1);
    // its eyes fall shut, its head sinks into the steam, and it starts up again; and once more
    const n1=E(Q.nd,Q.nd+.5)*(1-ozE(s,Q.nd+.52,Q.nd+.64)),n2=E(Q.nd+.75,Q.nd+1.15)*(1-ozE(s,Q.hop+.3,Q.hop+.45)),n=Math.max(n1,n2);if(n>0){R.tn+=.3*n;R.la-=.12*n;R.px*=1-n;R.fd=n>.35?1:0}
    // it holds the ladle out to the rat, and lets go
    if(s>Q.hop+.3){const k=E(Q.hop+.3,Q.tk-.05);R.px*=1-k;R.tn=lerp(R.tn,-.1,k);R.la=lerp(R.la,.08,k);R.in=k<.4?1:0;if(s>Q.gv){const b=E(Q.gv,Q.gv+.3);R.tn=lerp(-.1,-.02,b);R.hd=.5*b*(1-E(Q.cs,Q.cs+.3))}}
    // it looks after it, yawns, lies down where it is, and is asleep
    if(s>Q.cy){const y=E(Q.cy,Q.cy+.35)*(1-E(Q.cy+.75,Q.cy+1.0)),l=E(Q.cs,Q.cs+.45);R.gp=.9*y;R.hd=lerp(R.hd,1,y);R.tn=lerp(R.tn-.22*y,.1,l);R.sq=.2*l+.012*l*Math.sin(KK.T*2.4);R.fd=y>.4||s>Q.cy+.85?1:0;R.oa=.24*E(Q.cs+.2,Q.cs+.6);R.oy=.03*E(Q.cs+.2,Q.cs+.6);R.hd*=1-l;R.sl=l}
    return R},
/* ---- the rat that comes to supper. X, Y: its feet, in the world ---- */
  kkRatB=()=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu;if(s<Q.rs)return null;const R={x:KBR+.72,y:KPH,f:-1,run:0,tn:0,hd:0,sn:0,gp:0,mt:0,on:0,so:0,px:0,s:1,hk:1,bw:1,fill:0};
    if(s<Q.rl){const h=lerp(KLH+.7,2.45,Math.pow(U(Q.rs,Q.rl),.9)),k=KLS(h);R.x=KLX-(.4*k+.02);R.y=KFY-h;R.ro=1.5;R.s=k;R.run=4.6;R.wk=-h*stepsPer({k:'rat',sc:1},3);return R}
    if(s<Q.rp){const k=U(Q.rl,Q.rp),x0=KLX-(.4*KLS(2.45)+.02);R.x=lerp(x0,KBR+.72,k);R.y=lerp(KFY-2.45,KPH,k*k)-.16*Math.sin(Math.PI*k);R.ro=1.5*(1-ease(k));R.s=lerp(KLS(2.45),1,k);return R}
    R.hk=1-E(Q.rb+.1,Q.rb+.34);R.sn=E(Q.rb-.05,Q.rb+.12)*(1-E(Q.rb+.4,Q.rb+.6));R.bw=s<Q.rb+.36?1:0;R.hd=.55*E(Q.rb+.45,Q.rb+.7)*(1-E(Q.a2+1.35,Q.a2+1.55));
    // it laps, and looks up when the cook nods
    const l=E(Q.a2+1.4,Q.a2+1.6)*(1-E(Q.nd+.55,Q.nd+.7));if(l>0){R.sn=l*(.9+.1*Math.sin(s*24));R.chew=l}R.hd=Math.max(R.hd,.35*E(Q.nd+.6,Q.nd+.75)*(1-E(Q.hop-.1,Q.hop)));
    const k=U(Q.hop,Q.hop+.3),X1=14.5;if(k>0){R.x=lerp(KBR+.72,X1,k);R.y=lerp(KPH,KRM[2]+.06+krY(X1-KK.pl)+.02,k)-.26*Math.sin(Math.PI*k);R.tn=.3*Math.cos(Math.PI*k)*(k<1?-1:0)}
    if(s>Q.hop+.3){R.gp=.75*E(Q.tk-.3,Q.tk-.1)*(1-ozE(s,Q.tk-.04,Q.tk));const t=s-Q.tk;if(t>0&&s<Q.gv){R.x=X1+.03*Math.sin(t*22)*(1-t/(Q.gv-Q.tk));R.gp=.16}
      // off it comes, up in the air, and it has it by the end of the handle; and it stirs as the cook did
      const up=E(Q.gv,Q.gv+.16)*(1-E(Q.gv+.2,Q.ct-.05));R.tn=-.42*up;R.gp=Math.max(R.gp,.6*E(Q.gv+.06,Q.gv+.16)*(1-ozE(s,Q.ct-.05,Q.ct)));if(s>=Q.ct){const d=E(Q.ct,Q.ct+.25);R.mt='ladle';R.x=lerp(X1,X1-.1,d);R.px=d*Math.sin(KK.T*5);kkLad_(R,KK.p==='z'?kkDip(KK.zt,WZ.a3):kkDip(-9,0),lerp(.05,.62,d),.1*d);if(d<.5)R.in=0;R.hd=.3*(1-d)}}
    return R},
  // the third one comes when there is room on the scaffold, and the bowl that has been left standing there is still full
  kkRatC=()=>{const t0=7.4,s=KK.s-t0,Q=KW,E=(a,b)=>ozE(s,a,b),U=(a,b)=>ozU(s,a,b);if(s<Q.rs)return null;const R={x:KBR+.72,y:KPH,f:-1,run:0,tn:0,hd:0,sn:0,gp:0,mt:0,px:0,s:1,hk:1,bw:0,fill:0,m:KF[2]};
    if(s<Q.rl){const h=lerp(KLH+.7,2.45,Math.pow(U(Q.rs,Q.rl),.9)),k=KLS(h);R.x=KLX-(.4*k+.02);R.y=KFY-h;R.ro=1.5;R.s=k;R.run=4.6;R.wk=-h*stepsPer({k:'rat',sc:1},3);return R}
    if(s<Q.rp){const k=U(Q.rl,Q.rp),x0=KLX-(.4*KLS(2.45)+.02);R.x=lerp(x0,KBR+.72,k);R.y=lerp(KFY-2.45,KPH,k*k)-.16*Math.sin(Math.PI*k);R.ro=1.5*(1-ease(k));R.s=lerp(KLS(2.45),1,k);return R}
    // a sniff at it, a look at the two on the rim, and it laps
    const l=E(Q.rp+.55,Q.rp+.8);R.sn=E(Q.rp,Q.rp+.15)*(1-E(Q.rp+.3,Q.rp+.5))+l*(.9+.1*Math.sin(s*24));R.hd=.5*E(Q.rp+.2,Q.rp+.35)*(1-E(Q.rp+.5,Q.rp+.7));R.chew=l;return R},
  kkBowl2=R=>{const z=RZ*.86*(R.s||1),la=(R.la||.1)+.16*(R.px||0),px=MTH[0]+.66*Math.cos(la)+.03*Math.sin(la),py=MTH[1]+.05+.66*Math.sin(la)-.03*Math.cos(la),C=Math.cos(R.tn),N=Math.sin(R.tn),x=-.12+(px+.12)*C-py*N,y=(px+.12)*N+py*C,a=R.tn+la;return[R.x+(R.w?0:KK.pl)+z*R.f*x,(R.w?R.y:KRM[2]+.06+krY(R.x)-R.y)+z*y,R.f>0?a:Math.PI-a]},
  // a rat of the kitchen with a bowl or the ladle between its teeth, painted in its own small picture like the cook
  kkRatD=(R,id)=>{const m=R.m||KF[1],z=RZ*.86*R.s,x=R.x,y=R.y,T=GA.T,wk=R.wk!==undefined?R.wk:R.x*R.f*stepsPer({k:'rat',sc:z},2.6);m.hk=R.hk;m.bwh=R.bw;m.fill=0;m.bz=R.s;m.gx=KBR;m.gy=KPH+.02;
    const L=tone(HXf('#b08a80'),0,()=>onto(id,x-1.8,y-1.9,x+1.7,y+1.9,()=>{KK.M=g.getTransform();const body=()=>tf(x,y,z,()=>{g.scale(R.f,1);if(R.ro){g.translate(0,-.26);g.rotate(R.ro);g.translate(0,.26)}if(R.tn){g.translate(-.12,0);g.rotate(R.tn);g.translate(.12,0)}const h=supMouth;supMouth=kkMth;NOSHD=1;try{ratArt({fur:RATS[1][0],walk:R.run?wk:0,t:T,br:T*3+m.seed,seed:m.seed,wind:0,lunge:0,sq:R.sq||0,hd:R.hd,sn:R.sn,ang:0,mild:1,stun:0,gape:R.gp,chew:R.chew||0,hold:R.bw?{m}:null,gt:gaitOf({k:'rat',sc:z},x,R.run?wk:0,T,z,.125)})}finally{supMouth=h;NOSHD=0}}),
      held=()=>tf(x,y,z,()=>{g.scale(R.f,1);if(R.tn){g.translate(-.12,0);g.rotate(R.tn);g.translate(.12,0)}g.translate(MTH[0],MTH[1]+.05);g.rotate((R.la||.1)+.16*(R.px||0));g.translate(-.3,-.03);ladR();if(R.full)fl(EL(.96,-.05,.145,.028),'#d99a50')});
      if(R.mt==='ladle'){if(R.in){g.translate(KK.pl,0);kkIn_(()=>{g.translate(-KK.pl,0);held()});g.translate(-KK.pl,0)}else held()}body()}));put(L);sides_(L,[[-.5,.7,.03,'!#ffb45e',.6]])},
/* ---- the bowl between somebody's teeth: like supMouth in the mine, but counted in this cave. hk 1 it hangs from the teeth, 0 it stands on its ground (gx, gy) ---- */
  kkMth=(H,x,y,b=0)=>{const m=H.m,T=g.getTransform(),MI=KK.M,p=MI.inverse().multiply(T).transformPoint(new DOMPoint(x,y)),z=Math.hypot(MI.a,MI.b);m.mx=p.x;m.my=p.y;if(!m.bwh)return;const s=T.a*T.d-T.b*T.c<0?-1:1,th=Math.atan2(T.b,T.a*s),k=m.hk,q=1/Math.hypot(T.a,T.b),[r,h]=BWL[m.i],f=T.a*s<0?-1:1,
      ox=(m.gx-f*0-p.x)*(1-k)*z,oy=(m.gy-p.y)*(1-k)*z,c=Math.cos(th),n=Math.sin(th);tf(x+(ox*s*c+oy*n)*q,y+(-ox*s*n+oy*c)*q,z*q*(m.bz||1),()=>{g.translate(k*lerp(r*.95,0,b),k*lerp(h,-.25,b));kkBwl(m.i,m.fill)},lerp(-th,lerp(.3*(m.fill>.1?.2:1),.05,b),k))},
  kkBwl=(i,f)=>{bowlArt(i,0);if(f>.02){const[r,h]=BWL[i],e=new Path2D(),d=.05*(1-f),s=new Path2D();e.ellipse(0,-h+.004,r*.86,r*.26*.86,0,0,TAU);s.ellipse(0,-h+.004+d,r*.85,r*.215,0,0,TAU);g.save();g.clip(e);fl(s,'#cf8f4a');fl(EL(-r*.12,-h+d+.02,r*.6,r*.1),'#e6b266');for(const[a,b]of[[-.34,.02],[.3,.03],[.02,-.03]])cel(EL(r*a,-h+d+b*r*2,r*.13,r*.07),'#efe2d0',{sd:.005,lw:.5});g.restore();stk(e,.7)}},
  // steam over a bowl: three thin wisps that rise, sway and thin out
  kkWisp=(x,y,k)=>{if(k<.05)return;g.save();for(let i=0;i<2;i++){const q=(KK.T*.4+i/2)%1,X=x+(i-.5)*.16,Y=y-.02-.2*q,A=[];for(let j=0;j<=5;j++)A.push(X+(.012+.022*j/5)*Math.sin(j*1.25-KK.T*3+i*2),Y-.034*j);g.globalAlpha=k*.55*Math.sin(Math.PI*q);stk(SO(A),2.6,'#f3e2c4')}g.restore()},
  // soup that runs from the lip of the ladle into a bowl
  kkPour=(R,D,y1)=>{if(D.pr<.03)return;const[bx,by,a]=kkBowl2(R),f=R.f,z=RZ*.86,x0=bx+f*.12*z,y0=by+.05,w=.045*D.pr,t0=KK.T*20,L=[],Q=[];for(let i=0;i<=6;i++){const t=i/6,X=x0+f*.05*Math.sqrt(t),Y=lerp(y0,y1,t),r=w*(1-.3*t)+.006*Math.sin(t*13-t0);L.push([X-r,Y]);Q.unshift([X+r,Y])}cel(SP([...L,...Q].flat(),.8),'#d99a50',{sd:.012,lw:.85})},
/* ---- the mole ---- */
  kkMole=()=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu,m=KF[0],z=KK.p==='z',Z=KK.zt||0,o={sn:0,hd:0,bw:1,hk:1,fill:0,s:1,h:0,x:15.55,f:-1,run:0,rr:0,gp:null,gw:0,ln:0,sq:0};
    if(s<Q.ml){const k=U(Q.ms,Q.ml);o.h=lerp(KLH+.9,0,slideK(k));o.x=KLX;o.s=KLS(o.h);o.rr=1;o.gw=1;const j=.02*Math.sin(s*37)*slideV(k);o.gp=[[.43,-1.5+j,-1.6],[-.43,-1.42-j,-1.55]];return o}
    if(s<Q.mt){const k=U(Q.ml,Q.mt),e=ease(clamp(k*1.25-.15,0,1));o.x=lerp(KLX,15.55,e);o.rr=1-e;o.gw=1-ease(clamp(k*2,0,1));o.gp=[[.43,-1.5,-1.6],[-.43,-1.42,-1.55]];o.sq=.3*Math.exp(-(s-Q.ml)*9);return o}
    o.x=lerp(15.55,15.1,U(Q.mt,Q.mw));o.run=s<Q.mw?.8:0;o.hd=.55*E(Q.mw,Q.mw+.3)*(1-E(Q.put-.1,Q.put+.1));o.fill=kkDip(s,Q.a1).gone;
    // it puts it down before him, looks at him, and makes room
    const p=E(Q.put,Q.put+.2),b=E(Q.put+.46,Q.put+.7);o.sn=p*(1-b);o.x-=.3*p*(1-E(Q.mb,Q.mb+.6))-.5*E(Q.mb,Q.mb+.6);if(s>Q.mb&&s<Q.mb+.6)o.run=-.8;{const k=E(Q.j0-.3,Q.j1-.04);o.x+=.24*k;if(k>0&&k<1)o.run=-.8}/* he wants to sit down right before its nose: it takes a step back */o.hk=1-E(Q.put+.1,Q.put+.36);if(s>Q.put+.4)o.bw=0;o.hd=Math.max(o.hd,.35*b*(1-E(Q.go-.5,Q.go)));if(s<Q.go)return o;
    // the post: it goes over there, noses at it, takes hold of it with both paws, and out it comes
    const X=12.66,w=U(Q.go,Q.mp);o.x=lerp(15.84,X,ease(w)*.3+w*.7);if(w<1){o.run=1.5;return o}o.sn=.55*E(Q.mp,Q.mp+.15)*(1-E(Q.gr-.15,Q.gr));o.gw=E(Q.gr-.1,Q.gr+.2);o.post=1;const hv=E(Q.gr+.25,Q.pl),out=ozU(s,Q.pl,Q.pl+.16);o.ln=-.75*hv*(1-E(Q.pl,Q.pl+.25))+.12*(1-hv)*o.gw;o.sq=.12*E(Q.gr+.2,Q.gr+.4)*(1-out);
    const oe=ease(out),al=.1*hv*hv;let P=[KPT[0]+al*Math.sin(KPT[2]),KPT[1]-al*Math.cos(KPT[2]),KPT[2]+.012*Math.sin(s*60)*hv*(1-out)];P=P.map((v,i)=>lerp(v,[11.42,GLY-.42,1.0][i],oe));o.x+=.44*oe;if(out>0&&out<1)o.run=-1.4;
    // it holds it steep before its chest, turns round and carries it over
    const c=E(Q.pl+.16,Q.bk),tf_=s>=Q.bk?1:-1,cy=GLY-.3,C=(x,f)=>[x+f*.52,cy,f*-.1];{const q=C(X+.44,-1);P=P.map((v,i)=>lerp(v,q[i],c))}
    if(s>=Q.bk){o.f=1;const k=U(Q.bk+.2,Q.wt),x=lerp(X+.44,13.12,k),fl_=E(Q.bk,Q.bk+.3);o.x=x;o.run=k>0&&k<1?1.1:0;const q=C(x,lerp(-1,1,fl_));P=q}
    if(z){const a=WZ,k=ozU(Z,a.in0,a.in1),n1=ease(clamp(k/.4,0,1)),n2=ease(clamp((k-.3)/.4,0,1)),n3=ease(clamp((k-.65)/.35,0,1)),hg=ozE(Z,a.in1,a.hug);o.x+=.36*n2;P=[lerp(P[0],KK.c.x-.33,n2),lerp(P[1],GLY-.78,n1)+lerp(0,.7,n3),lerp(P[2],-.1,n2)-.08*hg+.03*Math.exp(-Math.max(0,Z-a.in1)*6)*Math.sin((Z-a.in1)*30)*(Z>a.in1?1:0)];o.gw=1-ozE(Z,a.in1,a.in1+.2);o.post=Z<a.in1?1:2;
      // and then it is hungry itself
      const pk=ozE(Z,a.pk-.15,a.pk+.05),ta=ozE(Z,a.pk+.05,a.pk+.25),ba=ozU(Z,a.pk+.3,a.pk+.95);if(pk>0){const bx=KK.bx||13.75;o.x=lerp(lerp(o.x,bx-.84,pk),12.36,ease(ba));o.run=ba>0&&ba<1?-1.1:pk<1?.8:0;o.sn=pk*(1-ozE(Z,a.pk+.25,a.pk+.45));o.bw=ta>0?1:0;o.hk=ta;o.gx=bx;o.hd=.6*ozE(Z,a.pk+.7,a.pk+1);o.fill=lerp(.12,1,kkDip(Z,a.a3).gone);/* it is hot: it puts it down to cool, and meanwhile it can take the crate up. It lays its shoulder and both paws against it */const d_=ozE(Z,a.pd,a.pd+.2),r_=ozE(Z,a.pd+.4,a.pd+.6);if(d_>0){o.gx=KPM;o.hd*=1-d_;o.sn=d_*(1-r_);o.hk=1-ozE(Z,a.pd+.06,a.pd+.3);if(Z>a.pd+.34)o.bw=0;const w_=ozU(Z,a.wk,a.sh),X1=KK.c.x-1.12;o.x=lerp(12.36,X1,ease(w_)*.4+w_*.6);if(w_>0)o.run=w_<1?1.3:0;const g_=ozE(Z,a.sh-.12,a.sh+.1);o.gw=g_;o.pc=g_;const v=KK.cv||0;o.ln=.5*g_*(.55+.45*v);if(w_>=1&&v>.05)o.run=1}}}
    o.P=P;if(o.pc)o.gp=[[.79,-.26,-.35],[.77,-.44,-.2]];else if(o.gw>0){const n=[Math.sin(P[2]),-Math.cos(P[2])],hx=(d,i)=>{const x=P[0]+n[0]*d,y=P[1]+n[1]*d;return[(x-o.x)*o.f,y-GLY,o.f>0?-.5:-.5]},d0=s<Q.pl?1.56:lerp(lerp(1.56,1.12,oe),.62,c);o.gp=[hx(d0,0),hx(d0+.26,1)]}
    return o},
  kkMoleD=()=>{const R=KK.mo;if(!R)return;const m=KF[0];if(R.gp&&m._fc!==undefined&&(m._fc!==R.f||KK.T-m._ft<.58*.36))R.gp=R.gp.map(([x,y,a])=>[-x,y,a]);/* (half way round it is still painted the way it came: what it holds stays where it is) */Object.assign(m,{x:R.x,face:R.f,sc:R.s,bwh:R.bw,hk:R.hk,fill:R.fill,rr:R.rr,rt:0,rf:null,gp:R.gp||[[.4,-.4,0],[.4,-.4,0]],gw:R.gw,ln:R.ln,bz:R.s,gx:R.gx||KBG,gy:GLY+.06,dy:0,hzT:KK.T,hzO:0});const v=R.run,wk=(R.x)*R.f*stepsPer({k:'brute',sc:1},1.2);KK.M=g.getTransform();if(R.h<.5&&R.h<=0)gShade(R.x,GLY+.05,.62,.42);
    const h=supMouth;supMouth=kkMth;NOSHD=1;g.save();g.translate(0,GLY-.06-R.h);try{kkFoe(m,{hold:{m},walk:v?wk:0,sn:R.sn,hd:R.hd,sq:R.sq,wind:0})}finally{supMouth=h;NOSHD=0;g.restore()}},
/* ---- what goes on ---- */
  kkSup=(t,on,dt,sniff)=>{const Q=KW,P=KK.p,s0=KK.s||0;if(P==='u'&&KK.s<Q.wt+2||P==='e'||P==='z')KK.s=s0+dt;else KK.s=s0+dt;const s=KK.s,at=q=>s0<q&&s>=q;KK.st=1;KK.sc=1;KK.wl=1;KK.up=-.12;KK.ey=0;KK.yw=0;kkLit(dt);KK.lm+=dt;
    kkTo('sx',0,2,dt);if(at(Q.ms))kkS('roll',.4,.7);if(at(Q.ml)){kkS('stomp',.6,.75);shake(.06);gDust(KLX,GLY,7,1.1)}for(let i=0;i<2;i++)if(at(Q.mt+.1+.3*i))kkS('stB',.6);if(at(Q.rs)||at(Q.rs+7.4))kkS('ratC',.25,1.2);for(let i=0;i<5;i++)if(at(Q.rs+7.4+.25*i))kkS('ladr',.1,1.4);if(at(Q.rp+7.4)){kkS('stB',.25,1.4);kkS('tock',.16,1.2)}for(let i=0;i<5;i++)if(at(Q.rs+.25*i))kkS('ladr',.12,1.4);if(at(Q.rp)){kkS('stB',.3,1.4);kkS('tock',.2,1.2)}if(at(Q.rb+.3))kkS('tic',.3,.7);
    for(const a of[Q.a1,Q.a2]){if(at(a+.15))kkS('bubble',.3,.8);if(at(a+.9))kkS('splat',.16,1.5);if(at(a+1.05))kkS('bubble',.35,1.25)}if(at(Q.put+.36))kkS('tic',.4,.5);
    // he and the post
    if(at(Q.say)){KK.say={s:'My fence post!',t:0,T:1.5};kkS('eff',.6)}for(const q of[Q.p1,Q.p2,Q.p3])if(at(q)){kkS('eff',.8,.95);kkS('creak',.35,.8);if(q>Q.p1)gDust(KHX+.9,GLY-.1,2,.4)}if(at(Q.slip)){kkS('slip',.5);kkS('dlog',.35,1.2)}if(at(Q.slip+.2)){kkS('land',.8,.8);shake(.03);gDust(KTX+.4,GLY,5,.8)}
    for(const q of[Q.up-.32,Q.up-.12])if(at(q))kkS('snz',.22,1.25);if(at(Q.got-.12))kkS('tic',.35,.6);if(at(Q.j0))kkS('swL',.3,1);if(at(Q.j1)){kkS('dsack',.5,.8);kkS('creak',.35,1.1);KK.c.b=0;KK.cq=s}
    // the ladle changes its master
    if(at(Q.nd+.52)||at(Q.hop+.3))kkS('ratD',.12,1.4);if(at(Q.hop))kkS('stB',.2,1.5);if(at(Q.tk))kkS('tic',.4,1.2);if(at(Q.gv))kkS('swM',.3,1.3);if(at(Q.ct))kkS('tic',.45,1);if(at(Q.ct+.25))kkS('bubble',.35,.9);if(at(Q.cy+.1))kkS('ahh',.28,1.5);
    // the mole at the post
    for(let q=Q.go;q<Q.mp;q+=.36)if(at(q))kkS('stB',.4,.9);if(at(Q.mp+.1))kkS('snz',.2,1.1);if(at(Q.gr+.3)){kkS('bruH',.3,.9);kkS('creak',.4,.7)}if(at(Q.pl)){KK.up_=1;kkS('pop',.7,.7);kkS('rubble',.45,1.1);shake(.05);gDust(11.2,GLY-.2,8,1);for(let i=0;i<6;i++)fLump&&KK.lp.push({x:11.15+rand(-.1,.3),y:GLY-.3-rand(0,.35),vx:rand(-1.4,1.8),vy:-rand(1.2,2.8),a:rand(0,6),w:rand(-8,8),r:[.1,.055,.08,.045,.065,.05][i],i})}
    for(let q=Q.bk+.2;q<Q.wt;q+=.4)if(at(q))kkS('stB',.4,.85);
    for(const l of KK.lp){if(l.r_)continue;l.vy+=9.5*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=l.w*dt;if(l.y>GLY+.02){l.y=GLY+.02;if(l.vy>1){l.vy*=-.32;l.vx*=.6;l.w*=.5}else l.r_=1}}
    if(P==='e'){if(s>=Q.u)kkGo('u')}
    else if(P==='u'){if(KK.su!==undefined)KK.su+=dt;else KK.su=9;if(KK.q&&KK.su>.8&&KK.sp<3){KK.q=0;KK.sp++;KK.su=0}KK.q=KK.su<.5?0:KK.q;const f=(a)=>KK.su-dt<a&&KK.su>=a;if(KK.sp>0){if(f(.34))kkS('gulp',.7,1);if(f(.5))KK.bf=1-.29*KK.sp;if(f(.85)&&KK.sp<3)kkS('ahh',.2,1.35)}if(KK.sp>=3&&KK.su>1){KK.zt=0;kkGo('z')}}
    else if(P==='z'){const z0=KK.zt,Z=WZ;if(!(z0>=Z.in0-.02&&z0<Z.in0&&s<Q.wt+.05))KK.zt+=dt;const zt=KK.zt,a=q=>z0<q&&zt>=q;if(a(Z.ya+.1))kkS('ahh',.45,.78);if(a(Z.sl+.2)||a(Z.sl+2.6))kkS('kinS',.16,1.9);if(a(Z.bo))kkS('slip',.12,1.4);if(a(Z.bo+.26))kkS('tic',.45,.5);if(a(Z.bo+.42))kkS('tic',.25,.55);if(a(Z.in1)){kkS('tock',.5,.8)}if(a(Z.pk+.2))kkS('tic',.3,.5);if(a(Z.a3+.9))kkS('splat',.16,1.5);if(a(Z.a3+1.05))kkS('bubble',.35,1.25);if(a(Z.pd+.28))kkS('tic',.35,.5);for(let i=0;i<2;i++)if(a(Z.wk+.1+.3*i))kkS('stB',.4,.9);
      // two heaves, each with a groan of the wood
      {const v0=KK.c.x,h=(p,q)=>ease(clamp((zt-p)/q,0,1));KK.c.x=KCX+.42*h(Z.p1,.62)+.5*h(Z.p2,.7);KK.cv=dt>0?clamp((KK.c.x-v0)/dt/1.2,0,1):0;for(const q of[Z.p1,Z.p2])if(a(q+.04)){kkS('bruH',.25,1);kkS('rubble',.25,.8);kkS('creak',.25,.8);gDust(KK.c.x-.3,GLY,2,.5)}}
      KK.bx=lerp(14.02,13.72,ozE(zt,Z.bo,Z.bo+.45));if(zt>Z.end){S.film=Math.min(1,S.film+dt/.8+dt/.55);if(S.film>=1&&!KK.fin){KK.fin=1;kkEnd()}}}
    KK.mo=kkMole();KK.rb=kkRatB();KK.rc=kkRatC()},
/* ---- he. X where he is, h how high; the rest are poses, one after another ---- */
  kkSupWay=()=>{const s=KK.s,Q=KW,U=kkWu,p=KK.p;KK.f=-1;KK.h=0;KK.mw=0;if(p!=='e'){KK.x=KK.c.x+KSX-KCX;KK.h=.2;return}const w=U(Q.x0,Q.x1);if(s<Q.slip){KK.x=lerp(KMT,KTX,w);KK.mw=w>0&&w<1?Math.min(1,w*8,(1-w)*8):0;KK.fr=(KMT-KK.x)*3.9;return}
    if(s<Q.rt-.18){KK.x=KTX+.34*eo(U(Q.slip,Q.slip+.24));return}const X0=KTX+.34,X1=KBG-.56,g_=U(Q.rt,Q.at);KK.f=1;if(s<Q.j0-.12){KK.x=lerp(X0,X1,g_);KK.mw=g_>0&&g_<1?Math.min(1,g_*6,(1-g_)*6):0;KK.fr=(KK.x-X0)*3.9;return}
    KK.f=s<Q.j0?1:-1;const j=U(Q.j0,Q.j1);KK.x=lerp(X1,KSX,j);KK.h=.2*j+1.9*j*(1-j)},
  kkSupMan=(S)=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu,B0=[-.36,-.195],N0=[.41,-.185],p=KK.p,o=S.o,w=E(.12,.3);S.H=[B0,N0];S.st=KK.T%3.1>2.95?'blink':'open';S.nh=null;
    const grip=[[.5,-.42],[.66,-.45]],bowl=(f,h)=>{S.hh=(x,y)=>{const M=g.getTransform();g.save();g.translate(x-.03,y+.13);g.rotate(-(S.lean||0)*0+(h||0));kkBwl(0,f);g.restore();KK.bw_=GA.Mw.inverse().multiply(M).transformPoint(new DOMPoint(x-.03,y-.1))}};
    if(p==='e'){if(s<Q.x1){S.lk=[1,lerp(-.6,.3,w)];S.hd=lerp(-.2,.02,w);S.st=s<.9?'wide':S.st;return}
      if(s<Q.slip){const a=E(Q.x1,Q.p1-.25),pu=q=>ozE(s,q,q+.12)*(1-ozE(s,q+.26,q+.42)),k=Math.max(pu(Q.p1),pu(Q.p2),ozE(s,Q.p3,Q.p3+.16)),j=.012*Math.sin(s*70)*k;S.H=kkTo_([B0,N0],grip,a);S.lean=lerp(.08*a,-.3,k)+j;S.kn=.15*a+.55*k;S.st=k>.4?'squint':s<Q.say+.6?'happy':'open';S.lk=[.9,.1];S.hd=.02-.1*k;S.ft=[[lerp(-.12,-.2,k),0,0],[lerp(.14,.3,k),0,-.2*k]];S.mo=s<Q.say+.9&&s>Q.say?.7*Math.abs(Math.sin((s-Q.say)*8)):0;KK.pw=.012*k*Math.sin(s*40);KK.ps=.05*k;return}
      if(s<Q.rt){const v=s-Q.slip,q=clamp(v/.22,0,1),u=E(Q.up,Q.rt);o.ko=q*q*(1-u);S.H=kkTo_(kkTo_(grip,[[.3,-.62],[.52,-.58]],clamp(v*9,0,1)),[B0,N0],E(Q.slip+.2,Q.slip+.45));S.lean=lerp(-.3,-.08,q)*(1-u);S.kn=.5*u*(1-u)*2;S.cp=[0,.12*Math.sin(Math.PI*clamp(v/.3,0,1)),0];S.st=v<.24?'wide':v<.5?'blink':'open';const sn=E(Q.up-.36,Q.up-.2);S.hd=lerp(.05,-.24-.03*Math.sin(s*26),sn);S.lk=[1,lerp(.3,-.8,sn)];KK.pw=.03*Math.exp(-v*5)*Math.sin(v*46);KK.ps=0;return}
      const a=E(Q.at-.08,Q.got-.14),u=E(Q.got,Q.got+.16),j=U(Q.j0,Q.j1);S.H=kkTo_(kkTo_([B0,N0],[[.44,-.2],[.62,-.22]],a),[[.36,-.42],[.5,-.42]],u);S.lean=.34*a*(1-u)-.05*u;S.kn=.7*a*(1-u)+.4*E(Q.j0-.14,Q.j0-.03)*(1-U(Q.j0,Q.j0+.08));S.hd=lerp(-.16,.12,E(Q.at-.2,Q.at))*(1-u);S.lk=[.9,lerp(-.3,.8,E(Q.at-.2,Q.at))*(1-.5*u)];S.st=u>.5?'happy':'wide';if(s>=Q.got-.1)bowl(1,0);
      if(j>0){o.ko=ease(clamp(j*1.3,0,1));o.dang=.55*o.ko;S.cp=[0,-.1*Math.sin(Math.PI*j),0];S.st=j<1?'open':'happy';S.lk=[.8,.3]}return}
    // in the crate
    const v=KK.su===undefined?9:KK.su,sp=KK.sp||0,z=p==='z',Z=KK.zt||0,W=WZ,si=sp?ozE(v,.02,.26)*(1-ozE(v,.52,.8)):0,sw=Math.sin(KK.T*2.1);o.ko=1;o.dang=.55;o.sw=[.03*sw,-.03*sw];o.nsh=1;const yw=z?ozE(Z,W.ya,W.ya+.4)*(1-ozE(Z,W.ye-.35,W.ye)):0,sl=z?ozE(Z,W.sl-.55,W.sl):0,hu=z?ozE(Z,W.in1-.1,W.hug):0,br=.5+.5*Math.sin(KK.T*2.1);
    const L=[[.5,-.3],[.66,-.33]],up=[[.54,-.5],[.64,-.55]];S.H=kkTo_(L,up,si);S.H=S.H.map((q,i)=>[q[0]+[-.02,.02][i]*yw,q[1]+.1*Math.max(yw,sl)]);if(sl>0)S.H=kkTo_(S.H,[[.42,-.2],[.6,-.18]],sl);if(hu>0)S.H=kkTo_(S.H,[[.6,-.32],[.62,-.58]],hu);
    S.lean=-.05-.1*si-.1*yw+.07*sl+.02*br*sl;S.hd=.04-.26*si-.3*yw+.2*sl-.03*br*sl-.12*hu;S.mo=Math.max(.35*si,yw);const hv=sp>1?.5+.5*Math.sin(KK.T*1.7):0;const new_=KK.p==='u'&&KK.t<1.3;S.st=z?(yw>.3||sl>.2?'blink':'squint'):si>.3?'happy':v<1.3||new_?'happy':sp>1&&hv>.55?'squint':S.st;S.lk=[.8,.6];S.cp=[0,-.03*yw+.05*sl,0];
    if(!z||Z<W.bo)bowl(KK.bf===undefined?1:KK.bf,-.62*si+.1*sl);
    // the post comes down before him, into the crate, between his arms
    if(z&&Z>=W.in0&&KK.mo){S.hug=true;S.hh=()=>{g.save();g.setTransform(GA.Mw);const k=K;K=u;kkPst(...KK.mo.P);K=k;g.restore()}}
    // he has seen it yawn, and lie down; and later he sees the post come out
    if(p==='u'&&s>Q.cy+.15&&s<Q.cs+.9&&si<.1){S.st=s>Q.cs+.1?'happy':'open';S.lk=[.55,-1];S.hd-=.16}
    if(p==='u'&&s>Q.pl-.1&&s<Q.pl+1.6&&si<.1){S.st=s<Q.pl+.6?'wide':'happy';S.lk=[1,-.1];S.hd-=.08;S.cp=[0,-.12*Math.sin(Math.PI*clamp((s-Q.pl)/.28,0,1)),0]}},
/* ---- in which order ---- */
  kkSupMid=()=>{const s=KK.s,Q=KW;if(!(KK.p==='e'||KK.p==='u'||KK.p==='z'))return;const R=KK.rb,m=KK.mo,z=KK.p==='z';if(s>Q.rb+.36){g.save();g.translate(KBR,KPH+.02);kkBwl(1,kkDip(s,Q.a2).gone*(1-.2*kkWi(Q.a2+1.6,Q.nd+.5)-.6*kkWi(11,17)));g.restore();kkWisp(KBR,KPH-.16,.8*kkDip(s,Q.a2).gone)}
    const fk=s>=Q.gv&&s<Q.ct?(s-Q.gv)/(Q.ct-Q.gv):-1,fly=()=>{const k=fk,A=KK.la0,B=kkBowl2({...R,w:1,la:.05,px:0,tn:0});if(A)kkLdl(lerp(A[0],B[0],k),lerp(A[1],B[1],k)-.62*4*k*(1-k),lerp(A[2]+Math.PI,Math.PI-B[2],k),RZ*.86,-Math.cos(Math.PI*k)||.01)};if(fk>=0&&fk<.3)fly();if(KK.rc)kkRatD(KK.rc,'pkc');if(R)kkRatD(R,'pkb');if(fk>=.3)fly();
    // (the ladle flies from one mouth to the other: first behind the rat that has just let go of it)
    if(KK.ck&&KK.ck.mt==='ladle'&&s<Q.gv)KK.la0=kkBowl2(KK.ck)},
  kkSupMid2=()=>{const m=KK.mo;if(!(KK.p==='e'||KK.p==='u'||KK.p==='z')||!m)return;if(KK.p==='z'&&KK.zt>=WZ.in0)return;if(m.post===1&&KK.s>=KW.pl)kkPst(...m.P);kkMoleD();if(m.bw&&m.fill>.3&&KF[0].mx)kkWisp(KF[0].mx+m.f*.27,KF[0].my-.02,.8*m.fill)},
  // before the crate and before him
  kkSupFront=()=>{const s=KK.s,Q=KW,p=KK.p;if(!(p==='e'||p==='u'||p==='z'))return;const z=p==='z',m=KK.mo;if(z&&KK.zt>=WZ.in0){tone(HXf('#b1968c'),0,kkMoleD);if(m.bw&&m.fill>.3&&KF[0].mx)kkWisp(KF[0].mx+m.f*.27,KF[0].my-.02,.8*m.fill)}for(const l of KK.lp)cel(SP([-.5,.1,-.3,-.4,.25,-.42,.55,-.02,.25,.38,-.3,.34].map((v,i)=>{const j=i&~1,q=[[-.5,.1],[-.3,-.4],[.25,-.42],[.55,-.02],[.25,.38],[-.3,.34]][j/2],c=Math.cos(l.a),n=Math.sin(l.a);return i%2?l.y-l.r+2*l.r*(q[0]*n+q[1]*c):l.x+2*l.r*(q[0]*c-q[1]*n)})),'#4b4450',{sd:.03,lw:.85});
    // his bowl: it stands there for him; later it has slipped out of his hands
    const st=s>Q.put+.4&&s<Q.got-.1;if(st){gShade(KBG,GLY+.06,.3,.4);g.save();g.translate(KBG,GLY+.06);kkBwl(0,1);g.restore();kkWisp(KBG,GLY-.14,.9)}
    if(z&&KK.zt>=WZ.bo&&KK.zt<WZ.pd&&m&&!m.bw){const k=clamp((KK.zt-WZ.bo)/.26,0,1),q=clamp((KK.zt-WZ.bo-.26)/.5,0,1),B=KK.bw_||{x:14.05,y:-.35};g.save();g.translate(lerp(B.x,14.02,k)+(KK.bx-14.02)*q,lerp(B.y+.15,GLY+.06,k*k));g.rotate(-.7*Math.sin(Math.PI*k)+.22*Math.exp(-q*5)*Math.sin(q*24)*(q>0?1:0));kkBwl(0,.12);g.restore()}
    if((p==='u'||z&&KK.zt<WZ.bo||p==='e'&&s>Q.got)&&KK.bw_)kkWisp(KK.bw_.x,KK.bw_.y,.7*(KK.bf===undefined?1:KK.bf));
    if(z&&KK.zt>=WZ.pd+.34){gShade(KPM,GLY+.06,.3,.4);g.save();g.translate(KPM,GLY+.06);kkBwl(0,1);g.restore();kkWisp(KPM,GLY-.14,.9)}
    // what runs from the ladle
    const C=KK.ck,Rb=KK.rb;if(C&&s<Q.a2)kkPour(C,kkDip(s,Q.a1),KF[0].my!==undefined&&m&&m.bw?KF[0].my+.06:-.8);else if(C&&s<Q.nd)kkPour(C,kkDip(s,Q.a2),KPH-.15);if(z&&Rb&&m&&m.bw)kkPour({...Rb,w:1},kkDip(KK.zt,WZ.a3),(KF[0].my||-.8)+.06);
    },
  // the front of the crate he sits in: it hides what is behind it of him
  kkSeat=()=>{const c=new Path2D(),X=KK.c.x,Y=GLY+.04;c.rect(X-6,Y-8,12,16);const j=kkWu(KW.j0,KW.j1);if(KK.p==='e'&&j<.8)return null;c.moveTo(X-.29,Y+.2);c.lineTo(X+.29,Y+.2);c.lineTo(X+.33,Y-.44);c.lineTo(X-.33,Y-.44);c.closePath();return c},
  // it is over: the morning in the garden (7_morning.js)
  kkEnd=()=>mrBoot();
