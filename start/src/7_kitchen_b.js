/* ---- supper in the giant's kitchen (docs/ON_PAPER.md, C7 and C8). The giant sleeps and it smells of soup. KK.s is the one clock of it, from the moment they come down; KK.p: e it goes by itself · u he sits in the crate and the player lets him drink, a gulp with every press · z he nods off
   the mole  slides down the ladder, holds its bowl under the cook's ladle, and puts it before the miner: the same bowl it once showed him because it was empty. Then it pulls out the post he couldn't move
   the rat   comes head first, has its bowl filled, sees the cook's eyes fall shut, leaves the bowl and takes the ladle out of its teeth: whoever eats of that soup sleeps, so one of them always stirs first
   the cook  yawns and is asleep: for the first time somebody else is stirring
   the other hangs on the ladder, for there is no room on the scaffold, and hops over to the full bowl as soon as that stands there by itself
   KW holds the moments, all of them on that clock; WZ the ones after he has nodded off (KK.zt) ---- */
const KW={ms:.05,ml:1.35,mt:1.85,mw:2.4, a1:2.3,put:3.95,mb:5.05, rs:1.5,rl:3.05,rp:3.35,rb:3.65, r2:1.0,hp:9.95, a2:4.4, nd:6.4,hop:7.35,tk:7.8,gv:8.15,ct:8.6, cy:8.8,cs:9.9,
    x0:.55,x1:1.95,say:2.05,p1:2.7,p2:3.2,p3:3.65,slip:4.2,up:4.85,rt:5.2,at:5.65,got:6.0,j0:6.2,j1:6.55,u:6.8, go:10.1,mp:12.0,gr:12.4,pl:13.2,bk:13.7,wt:14.2},
  /* he yawns (ya to ye), sleeps (sl); the mole comes up to him (up), takes the bowl out of his hands (tk), lays the post in (in0 to in1), puts the bowl down (bd), licks it clean (lp to le), yawns (yw), goes to the ladder (go), takes the end of the rope between its teeth (tr), climbs with it (cl to ct); the rope tightens (ta), three pulls (PZ), and it gets dark (dk) */WZ={ya:.25,ye:1.5,sl:2.15,up:2.2,tk:2.8,in0:2.95,in1:3.6,hug:3.85,bd:3.95,lp:4.35,le:5.5,yw:5.6,go:6.35,tr:7.5,cl:8.2,ct:10.0,ta:10.05,dk:12.6,end:13.5},PZ=[[10.45,.42,.5,0],[11.1,.42,.38,.16],[11.7,.42,.02,.5],[12.3,.42,0,.55],[12.9,.42,0,.55]],
  KPT=[KHX+.25,GLY-.18,1.38],KTX=12.86,KPM=13.4,KBG=13.95,KBR=14.78,KSX=KCX+.05,KPH=-1.79,// where the post sticks in the rubble (its foot, and how far it leans over: it lies almost flat, and only its head looks out), where he pulls, where the mole puts the bowl, where the rat's bowl stands on the scaffold, where he sits, how high the scaffold is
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
    // it sets the ladle upright in the soup between the two of them, and lets go: the handle tips over to the other side
    if(s>Q.hop+.3){const k=E(Q.hop+.34,Q.tk+.06);R.px*=1-k;R.tn=lerp(R.tn,-.04,k);R.la=lerp(R.la,1.22,k);R.in=1;if(s>Q.gv-.08){const b=E(Q.gv,Q.gv+.35);R.gp=.5*E(Q.gv-.08,Q.gv)*(1-E(Q.gv+.2,Q.gv+.4));R.tn=lerp(-.04+.12*E(Q.gv-.05,Q.gv+.1),-.02,b);R.hd=.35*b*(1-E(Q.cs,Q.cs+.3))}}
    // it looks after it, yawns, lies down where it is, and is asleep
    if(s>Q.cy){const y=E(Q.cy,Q.cy+.35)*(1-E(Q.cy+.75,Q.cy+1.0)),l=E(Q.cs,Q.cs+.45);R.gp=.9*y;R.hd=lerp(R.hd,1,y);R.tn=lerp(R.tn-.22*y,.1,l);R.sq=.2*l+.012*l*Math.sin(KK.T*2.4);R.fd=y>.4||s>Q.cy+.85?1:0;R.oa=.24*E(Q.cs+.2,Q.cs+.6);R.oy=.03*E(Q.cs+.2,Q.cs+.6);R.hd*=1-l;R.sl=l}
    return R},
/* ---- the rat that comes to supper. X, Y: its feet, in the world ---- */
  kkRatB=()=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu;if(s<Q.rs)return null;const R={x:KBR+.72,y:KPH,f:-1,run:0,tn:0,hd:0,sn:0,gp:0,mt:0,on:0,so:0,px:0,s:1,hk:1,bw:1,fill:0};
    if(s<Q.rl){const h=lerp(KLH+.7,2.45,Math.pow(U(Q.rs,Q.rl),.9)),k=KLS(h);R.x=KLX-(.4*k+.02);R.y=KFY-h;R.ro=1.5;R.s=k;R.run=4.6;R.wk=-h*stepsPer({k:'rat',sc:1},3);return R}
    if(s<Q.rp){const k=U(Q.rl,Q.rp),x0=KLX-(.4*KLS(2.45)+.02);R.x=lerp(x0,KBR+.72,k);R.y=lerp(KFY-2.45,KPH,k*k)-.16*Math.sin(Math.PI*k);R.ro=1.5*(1-ease(k));R.s=lerp(KLS(2.45),1,k);return R}
    R.hk=1-E(Q.rb+.1,Q.rb+.34);R.sn=E(Q.rb-.05,Q.rb+.12)*(1-E(Q.rb+.4,Q.rb+.6));R.bw=s<Q.rb+.36?1:0;R.hd=.55*E(Q.rb+.45,Q.rb+.7)*(1-E(Q.a2+1.45,Q.a2+1.6));
    // it has its nose over the full bowl already when it hears the cook's head go down, and looks up: whoever has eaten of that can't stay awake, so first somebody has to stir
    const l=E(Q.a2+1.45,Q.a2+1.65)*(1-E(Q.nd+.3,Q.nd+.45));if(l>0)R.sn=.6*l;R.hd=Math.max(R.hd,.35*E(Q.nd+.6,Q.nd+.75)*(1-E(Q.hop-.1,Q.hop)));
    const k=U(Q.hop,Q.hop+.3),X1=14.5;if(k>0){R.x=lerp(KBR+.72,X1,k);R.y=lerp(KPH,KRM[2]+.06+krY(X1-KK.pl)+.02,k)-.26*Math.sin(Math.PI*k);R.tn=.3*Math.cos(Math.PI*k)*(k<1?-1:0)}
    if(s>Q.hop+.3){R.sq=.16*Math.exp(-(s-Q.hop-.3)*9);R.hd=.3*E(Q.tk,Q.tk+.2)*(1-E(Q.ct,Q.ct+.2));
      // it waits for the handle with its mouth open, has it between its teeth, and stirs as the cook did
      R.gp=.55*E(Q.gv-.2,Q.gv+.05)*(1-ozE(s,Q.ct-.03,Q.ct+.02));R.tn=-.06*E(Q.tk,Q.tk+.2)*(1-E(Q.ct,Q.ct+.2));if(s>=Q.ct){const d=E(Q.ct,Q.ct+.25);R.mt='ladle';const ph=KK.T*3.6;R.x=lerp(X1,X1-.1,d)+.075*d*Math.sin(ph);R.px=2*d*Math.sin(ph);kkLad_(R,kkDip(-9,0),lerp(1.22,.62,d),.1*d);R.tn+=.06*d*Math.cos(ph);R.hd=.14*d*Math.sin(ph+.6)}}
    return R},
  // the other one: there is no room for two on that scaffold, so it hangs on the ladder beside it and looks on. It has forgotten its bowl; but there one stands, and nobody eats from it
  kkRatC=()=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu,t0=Q.rs+Q.r2,tl=Q.rl+Q.r2;if(s<t0)return null;const R={x:KBR+.72,y:KPH,f:-1,run:0,tn:0,hd:0,sn:0,gp:0,mt:0,px:0,s:1,hk:1,bw:0,fill:0,m:KF[2]},k0=KLS(3.1);
    if(s<Q.hp){const h=lerp(KLH+.7,3.1,Math.pow(U(t0,tl),.9)),k=KLS(h);R.x=KLX-(.4*k+.02);R.y=KFY-h;R.ro=1.5;R.s=k;if(s<tl){R.run=4.6;R.wk=-h*stepsPer({k:'rat',sc:1},3)}else{/* its nose goes after every ladle, and it draws itself in before it leaps */{const w=E(tl+.1,tl+.5),d=E(Q.a2+.5,Q.a2+.8)*(1-E(Q.a2+1.6,Q.a2+1.9));R.sn=.35*Math.max(d,Math.max(0,Math.sin(s*1.9+1))**3)*(.5+.5*Math.sin(s*12))*w;R.hd=w*(.12+.26*Math.sin(s*2.7)+.2*d);R.y+=.05*w*Math.sin(s*2.7+.8);R.wk=.35*w*Math.sin(s*2.7)}R.sq=.2*E(Q.hp-.22,Q.hp-.04);R.tn=-.08*Math.sin(s*2.7+.4)}return R}
    const k=U(Q.hp,Q.hp+.32);if(k<1){const x0=KLX-(.4*k0+.02);R.x=lerp(x0,KBR+.72,k);R.y=lerp(KFY-3.1,KPH,k*k)-.18*Math.sin(Math.PI*k);R.ro=1.5*(1-ease(k));R.s=lerp(k0,1,k);return R}
    // a look at the one that stirs, and it laps
    const l=E(Q.hp+.75,Q.hp+1.0);R.sn=l*(.9+.1*Math.sin(s*24));R.hd=.5*E(Q.hp+.4,Q.hp+.52)*(1-E(Q.hp+.7,Q.hp+.85));R.chew=l;return R},
  kkBowl2=R=>{const z=RZ*.86*(R.s||1),la=(R.la||.1)+.16*(R.px||0),px=MTH[0]+.66*Math.cos(la)+.03*Math.sin(la),py=MTH[1]+.05+.66*Math.sin(la)-.03*Math.cos(la),C=Math.cos(R.tn),N=Math.sin(R.tn),x=-.12+(px+.12)*C-py*N,y=(px+.12)*N+py*C,a=R.tn+la;return[R.x+(R.w?0:KK.pl)+z*R.f*x,(R.w?R.y:KRM[2]+.06+krY(R.x)-R.y)+z*y,R.f>0?a:Math.PI-a]},
  // a rat of the kitchen with a bowl or the ladle between its teeth, painted in its own small picture like the cook
  kkRatD=(R,id)=>{const m=R.m||KF[1],z=RZ*.86*R.s,x=R.x,y=R.y,T=GA.T,wk=R.wk!==undefined?R.wk:R.x*R.f*stepsPer({k:'rat',sc:z},2.6);m.hk=R.hk;m.bwh=R.bw;m.fill=0;m.bz=R.s;m.gx=KBR;m.gy=KPH+.02;
    const L=tone(HXf('#b08a80'),0,()=>onto(id,x-1.8,y-1.9,x+1.7,y+1.9,()=>{KK.M=g.getTransform();const body=()=>tf(x,y,z,()=>{g.scale(R.f,1);if(R.ro){g.translate(0,-.26);g.rotate(R.ro);g.translate(0,.26)}if(R.tn){g.translate(-.12,0);g.rotate(R.tn);g.translate(.12,0)}const h=supMouth;supMouth=kkMth;NOSHD=1;try{ratArt({fur:RATS[1][0],walk:R.run?wk:0,t:T,br:T*3+m.seed,seed:m.seed,wind:0,lunge:0,sq:R.sq||0,hd:R.hd,sn:R.sn,ang:0,mild:1,stun:0,gape:R.gp,chew:R.chew||0,hold:R.bw?{m}:null,gt:gaitOf({k:'rat',sc:z},x,R.run?wk:0,T,z,.125)})}finally{supMouth=h;NOSHD=0}}),
      held=()=>tf(x,y,z,()=>{g.scale(R.f,1);if(R.tn){g.translate(-.12,0);g.rotate(R.tn);g.translate(.12,0)}g.translate(MTH[0],MTH[1]+.05);g.rotate((R.la||.1)+.16*(R.px||0));g.translate(-.3,-.03);ladR();if(R.full)fl(EL(.96,-.05,.145,.028),'#d99a50')});
      if(R.mt==='ladle'){if(R.in){g.translate(KK.pl,0);kkIn_(()=>{g.translate(-KK.pl,0);held()});g.translate(-KK.pl,0)}else held()}body()}));put(L);sides_(L,[[-.5,.7,.03,'!#ffb45e',.6]])},
/* ---- the bowl between somebody's teeth: like supMouth in the mine, but counted in this cave. hk 1 it hangs from the teeth, 0 it stands on its ground (gx, gy) ---- */
  kkMth=(H,x,y,b=0)=>{const m=H.m,T=g.getTransform(),MI=KK.M,p=MI.inverse().multiply(T).transformPoint(new DOMPoint(x,y)),z=Math.hypot(MI.a,MI.b);m.mx=p.x;m.my=p.y;if(!m.bwh)return;const s=T.a*T.d-T.b*T.c<0?-1:1,th=Math.atan2(T.b,T.a*s),k=m.hk,q=1/Math.hypot(T.a,T.b),[r,h]=BWL[m.i],f=T.a*s<0?-1:1,
      ox=(m.gx-f*0-p.x)*(1-k)*z,oy=(m.gy-p.y)*(1-k)*z,c=Math.cos(th),n=Math.sin(th);tf(x+(ox*s*c+oy*n)*q,y+(-ox*s*n+oy*c)*q,z*q*(m.bz||1),()=>{g.globalAlpha*=m.ba===undefined?1:m.ba;g.translate(k*lerp(r*.95,0,b),k*lerp(h,-.25,b));kkBwl(m.i,m.fill)},lerp(-th+(m.ga||0),lerp(.3*(m.fill>.1?.2:1),.05,b),k))},
  kkBwl=(i,f)=>{bowlArt(i,0);if(f>.02){const[r,h]=BWL[i],e=new Path2D(),d=.105*(1-f)*(h/.2),s=new Path2D();e.ellipse(0,-h+.004,r*.86,r*.26*.86,0,0,TAU);s.ellipse(0,-h+.004+d,r*(.85-.2*(1-f)),r*(.215-.05*(1-f)),0,0,TAU);g.save();g.clip(e);fl(s,'#cf8f4a');fl(EL(-r*.12,-h+d+.02,r*.6,r*.1),'#e6b266');for(const[a,b]of[[-.34,.02],[.3,.03],[.02,-.03]])cel(EL(r*a,-h+d+b*r*2,r*.13,r*.07),'#efe2d0',{sd:.005,lw:.5});g.restore();stk(e,.7)}},
  // steam over a bowl: three thin wisps that rise, sway and thin out
  kkWisp=(x,y,k)=>{if(k<.05)return;g.save();for(let i=0;i<2;i++){const q=(KK.T*.4+i/2)%1,X=x+(i-.5)*.16,Y=y-.02-.2*q,A=[];for(let j=0;j<=5;j++)A.push(X+(.012+.022*j/5)*Math.sin(j*1.25-KK.T*3+i*2),Y-.034*j);g.globalAlpha=k*.55*Math.sin(Math.PI*q);stk(SO(A),2.6,'#f3e2c4')}g.restore()},
  // soup that runs from the lip of the ladle into a bowl: it falls in a bow, thinner and thinner, and splashes
  kkPour=(R,D,y1)=>{if(D.pr<.03)return;const[bx,by]=kkBowl2(R),f=R.f,z=RZ*.86,x0=bx+f*.1*z,y0=by+.05,w=.052*D.pr,T=KK.T,L=[],Q=[],X=t=>x0+f*.13*Math.sqrt(t),x1=X(1);for(let i=0;i<=9;i++){const t=i/9,r=w*(1-.55*t)*(1+.22*Math.sin(t*9-T*24)*t),x=X(t)+.012*Math.sin(t*7-T*17)*t;L.push([x-r,lerp(y0,y1,t)]);Q.unshift([x+r,lerp(y0,y1,t)])}cel(SP([...L,...Q].flat(),.9),'#d99a50',{sd:.012,lw:.8});
    for(let i=0;i<4;i++){const q=(T*2.6+i*.27)%1,d=[-1,.7,-.45,1][i],r=.021*(1-.5*q)*Math.min(1,D.pr*1.4);cel(CIR(x1+d*(.05+.13*q),y1-.02-.34*q*(1-q)*(1+.3*(i%2)),r),'#e6b266',{sd:0,lw:.6})}},
/* ---- the mole ---- */
  kkMole=()=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu,m=KF[0],z=KK.p==='z',Z=KK.zt||0,o={sn:0,hd:0,bw:1,hk:1,fill:0,s:1,h:0,x:15.55,f:-1,run:0,rr:0,gp:null,gw:0,ln:0,sq:0};
    if(s<Q.ml){const k=U(Q.ms,Q.ml);o.h=lerp(KLH+.9,0,slideK(k));o.x=KLX;o.s=KLS(o.h);o.rr=1;o.gw=1;const j=.02*Math.sin(s*37)*slideV(k);o.gp=[[.43,-1.5+j,-1.6],[-.43,-1.42-j,-1.55]];return o}
    if(s<Q.mt){const k=U(Q.ml,Q.mt),e=ease(clamp(k*1.25-.15,0,1));o.x=lerp(KLX,15.55,e);o.rr=1-e;o.gw=1-ease(clamp(k*2,0,1));o.gp=[[.43,-1.5,-1.6],[-.43,-1.42,-1.55]];o.sq=.3*Math.exp(-(s-Q.ml)*9);return o}
    o.x=lerp(15.55,15.1,U(Q.mt,Q.mw));o.run=s<Q.mw?.8:0;o.hd=.55*E(Q.mw,Q.mw+.3)*(1-E(Q.put-.1,Q.put+.1));o.fill=kkDip(s,Q.a1).gone;
    // it puts it down before him, looks at him, and makes room
    const p=E(Q.put,Q.put+.2),b=E(Q.put+.46,Q.put+.7);o.sn=p*(1-b);o.x-=.3*p*(1-E(Q.mb,Q.mb+.6))-.5*E(Q.mb,Q.mb+.6);if(s>Q.mb&&s<Q.mb+.6)o.run=-.8;{const k=E(Q.j0-.3,Q.j1-.04);o.x+=.24*k;if(k>0&&k<1)o.run=-.8}/* he wants to sit down right before its nose: it takes a step back */o.hk=1-E(Q.put+.1,Q.put+.36);if(s>Q.put+.4)o.bw=0;o.gw=E(Q.put-.2,Q.put)*(1-E(Q.put+.6,Q.put+.9));if(o.gw>0)o.gp=[[.2,-.1,.35],[.3,-.08,.35]];o.hd=Math.max(o.hd,.35*b*(1-E(Q.go-.5,Q.go)));if(s<Q.go)return o;
    // the post: it goes over there, noses at it, takes hold of it with both paws, and out it comes
    const X=12.66,w=U(Q.go,Q.mp);o.x=lerp(15.84,X,ease(w)*.3+w*.7);if(w<1){o.run=1.5;return o}o.sn=.55*E(Q.mp,Q.mp+.15)*(1-E(Q.gr-.15,Q.gr));o.gw=E(Q.gr-.1,Q.gr+.2);o.post=1;const hv=E(Q.gr+.25,Q.pl),out=ozU(s,Q.pl,Q.pl+.16);o.ln=-.75*hv*(1-E(Q.pl,Q.pl+.25))+.12*(1-hv)*o.gw;o.sq=.12*E(Q.gr+.2,Q.gr+.4)*(1-out);
    const oe=ease(out),al=.1*hv*hv;let P=[KPT[0]+al*Math.sin(KPT[2]),KPT[1]-al*Math.cos(KPT[2]),KPT[2]+.012*Math.sin(s*60)*hv*(1-out)];P=P.map((v,i)=>lerp(v,[11.42,GLY-.42,1.0][i],oe));o.x+=.44*oe;if(out>0&&out<1)o.run=-1.4;
    // it holds it steep before its chest, turns round and carries it over
    const c=E(Q.pl+.16,Q.bk),tf_=s>=Q.bk?1:-1,cy=GLY-.3,C=(x,f)=>[x+f*.52,cy,f*-.1];{const q=C(X+.44,-1);P=P.map((v,i)=>lerp(v,q[i],c))}
    if(s>=Q.bk){o.f=1;const k=U(Q.bk+.2,Q.wt),x=lerp(X+.44,12.7,k),fl_=E(Q.bk,Q.bk+.3);o.x=x;o.run=k>0&&k<1?1.1:0;const q=C(x,lerp(-1,1,fl_));P=q}
    if(z&&Z>=WZ.up){const a=WZ,cx=KK.c.x,up=ozU(Z,a.up,a.tk-.1),B=KK.bh_||{x:13.85,y:-.1},tk=ozE(Z,a.tk+.1,a.tk+.32),k=ozU(Z,a.in0,a.in1),n1=ease(clamp(k/.4,0,1)),n2=ease(clamp((k-.22)/.45,0,1)),n3=ease(clamp((k-.6)/.4,0,1)),hg=ozE(Z,a.in1,a.hug);
      // a step up to him, its nose down to the bowl in his lap; it takes that between its teeth, and into his arms, where the bowl has been, goes the post: its foot first, over the edge of the crate, and then it is set upright
      o.x=lerp(12.7,13.02,ease(up))+.2*n2;if(up>0&&up<1)o.run=.7;const C=[o.x+.52,GLY-.3,-.1];P=[lerp(C[0],cx-.33,n2),C[1]-.24*n1+lerp(0,.46,n3)-(KK.c.h||0),lerp(lerp(-.1,-.36,Math.max(n1*.8,n2)),-.1,n3)-.08*hg+.03*Math.exp(-Math.max(0,Z-a.in1)*6)*Math.sin((Z-a.in1)*30)*(Z>a.in1?1:0)];o.gw=1-ozE(Z,a.in1,a.in1+.2);o.post=Z<a.in1?1:2;
      o.sn=.62*ozE(Z,a.up+.25,a.tk-.05)*(1-ozE(Z,a.tk+.1,a.in0+.15));o.bw=Z>a.tk?1:0;o.hk=tk;o.gx=B.x;o.gy=B.y;o.ga=KK.bha||0;o.ba=ozU(Z,a.tk,a.tk+.14);/* (it is taken from right where he holds it, and his glove slips out behind it) */o.fill=KK.bf===undefined?.4:KK.bf;
      // down with it, and at last it has its own supper: it licks the bowl clean
      const bk=ozE(Z,a.in1+.05,a.bd);o.x=lerp(o.x,12.56,bk);if(bk>0&&bk<1)o.run=-.8;const bd=ozE(Z,a.bd,a.bd+.2),pw=ozE(Z,a.bd-.12,a.bd+.03)*(1-ozE(Z,a.le+.02,a.le+.28));if(pw>0){o.gw=pw;o.gp=[[.2,-.1,.35],[.3,-.08,.35]];o.gd=1}if(bd>0){o.ga=0;o.gx=KPM;o.gy=GLY+.06;o.sn=bd;o.hk=1-ozE(Z,a.bd+.08,a.bd+.32);if(Z>a.bd+.36)o.bw=0;const l=ozE(Z,a.lp,a.lp+.12)*(1-ozE(Z,a.le,a.le+.12));o.sn=bd*(1-ozE(Z,a.le,a.le+.15))*(l>0?.92+.08*Math.sin(Z*21):1);o.ln=.12*l}
      // that soup does with it what it does with everybody
      o.yw=ozE(Z,a.yw,a.yw+.28)*(1-ozE(Z,a.go-.12,a.go+.12));o.fd=ozE(Z,a.yw,a.yw+.2);o.hd=.5*o.yw;
      // to the ladder, behind him, turns its back on us, and up, one paw after the other
      const w=ozU(Z,a.go,a.tr-.22);if(w>0){const X1=15.42,tk_=ozE(Z,a.tr-.3,a.tr-.02)*(1-ozE(Z,a.tr+.08,a.tr+.34));o.rp=Z>=a.tr;o.sn=tk_;if(tk_>0){o.gd=1}const e=ozE(Z,a.cl-.3,a.cl+.05);o.x=lerp(lerp(12.56,X1,ease(w)*.4+w*.6),KLX,e);o.run=w<1?1.5:0;o.rr=e;const h=(KLH+1.1)*Math.pow(ozU(Z,a.cl,a.ct),1.25),c=Math.sin(h*5.6);o.h=h;o.s=KLS(h);o.gw=ozE(Z,a.cl-.25,a.cl-.02);o.post=2;o.lad=1;o.x+=.035*c*(h>0?1:0);o.gp=[[.43,-1.45-.2*c,-1.6],[-.43,-1.45+.2*c,-1.55]];if(h>KLH+.9)o.off=1}}
    o.P=P;if(o.gw>0&&!o.lad&&!o.gd&&s>Q.gr-.2){const n=[Math.sin(P[2]),-Math.cos(P[2])],hx=(d,i)=>{const x=P[0]+n[0]*d,y=P[1]+n[1]*d;return[(x-o.x)*o.f,y-GLY,o.f>0?-.5:-.5]},d0=s<Q.pl?1.56:lerp(lerp(1.56,1.12,oe),.62,c);o.gp=[hx(d0,0),hx(d0+.26,1)]}
    return o},
  kkMoleD=()=>{const R=KK.mo;if(!R)return;const m=KF[0];if(R.gp&&m._fc!==undefined&&(m._fc!==R.f||KK.T-m._ft<.58*.36))R.gp=R.gp.map(([x,y,a])=>[-x,y,a]);/* (half way round it is still painted the way it came: what it holds stays where it is) */Object.assign(m,{x:R.x,face:R.f,sc:R.s,bwh:R.bw,hk:R.hk,fill:R.fill,rr:R.rr,rt:0,rf:null,gp:R.gp||[[.4,-.4,0],[.4,-.4,0]],gw:R.gw,ln:R.ln,bz:R.s,ga:R.ga||0,ba:R.ba===undefined?1:R.ba,gx:R.gx||KBG,gy:R.gy===undefined?GLY+.06:R.gy,dy:0,hzT:KK.T,hzO:0});const v=R.run,wk=(R.x)*R.f*stepsPer({k:'brute',sc:1},1.2);KK.M=g.getTransform();if(R.h<.5&&R.h<=0)gShade(R.x,GLY+.05,.62,.42);
    const h=supMouth;supMouth=kkMth;NOSHD=1;g.save();g.translate(0,GLY-.06-R.h);try{kkFoe(m,{hold:{m},walk:v?wk:0,sn:R.sn,hd:R.hd,sq:R.sq,wind:0,yawn:R.yw||0,fond:R.fd>.5})}finally{supMouth=h;NOSHD=0;g.restore()}},
/* ---- what goes on ---- */
  kkSup=(t,on,dt,sniff)=>{const Q=KW,P=KK.p,s0=KK.s||0;if(P==='u'&&KK.s<Q.wt+2||P==='e'||P==='z')KK.s=s0+dt;else KK.s=s0+dt;const s=KK.s,at=q=>s0<q&&s>=q;KK.st=1;KK.sc=1;KK.wl=1;KK.up=-.12;KK.ey=0;KK.yw=0;kkLit(dt);KK.lm+=dt;
    kkTo('sx',0,2,dt);if(at(Q.ms))kkS('roll',.4,.7);if(at(Q.ml)){kkS('stomp',.6,.75);shake(.06);kkDu(KLX,.74,10,1.35)}for(let i=0;i<2;i++)if(at(Q.mt+.1+.3*i))kkS('stB',.6);if(at(Q.rs)||at(Q.hp-.1))kkS('ratC',.25,1.2);for(let i=0;i<5;i++)if(at(Q.rs+Q.r2+.25*i))kkS('ladr',.1,1.4);if(at(Q.hp+.32)){kkS('stB',.25,1.4);kkS('tock',.16,1.2)}for(let i=0;i<4;i++)if(at(Q.hp+1+.8*i))kkS('bubble',.12,1.6);for(let i=0;i<5;i++)if(at(Q.rs+.25*i))kkS('ladr',.12,1.4);if(at(Q.rp)){kkS('stB',.3,1.4);kkS('tock',.2,1.2)}if(at(Q.rb+.3))kkS('tic',.3,.7);
    for(const a of[Q.a1,Q.a2]){if(at(a+.15))kkS('bubble',.3,.8);if(at(a+.9))kkS('splat',.16,1.5);if(at(a+1.05))kkS('bubble',.35,1.25)}if(at(Q.put+.36))kkS('tic',.4,.5);
    // he and the post
    if(at(Q.say)){KK.say={s:'My fence post!',t:0,T:1.5,l:1};kkS('eff',.6)}for(const q of[Q.p1,Q.p2,Q.p3])if(at(q)){kkS('eff',.8,.95);kkS('creak',.35,.8);if(q>Q.p1)kkDu(KHX+.9,.3,4,.6)}if(at(Q.slip)){kkS('slip',.5);kkS('dlog',.35,1.2)}if(at(Q.slip+.2)){kkS('land',.8,.8);shake(.03);kkDu(KTX+.4,.6,8,1.1)}
    for(const q of[Q.up-.32,Q.up-.12])if(at(q))kkS('snz',.22,1.25);if(at(Q.got-.12))kkS('tic',.35,.6);if(at(Q.j0))kkS('swL',.3,1);if(at(Q.j1)){kkS('dsack',.5,.8);kkS('creak',.35,1.1);KK.c.b=0;KK.cq=s}
    // the ladle changes its master
    if(at(Q.nd+.52)||at(Q.hop+.3))kkS('ratD',.12,1.4);if(at(Q.hop))kkS('stB',.2,1.5);if(at(Q.gv+.05))kkS('bubble',.25,1.1);if(at(Q.ct))kkS('tic',.45,1);if(at(Q.ct+.25))kkS('bubble',.35,.9);if(at(Q.cy+.1))kkS('ahh',.28,1.5);
    // the mole at the post
    for(let q=Q.go;q<Q.mp;q+=.36)if(at(q))kkS('stB',.4,.9);if(at(Q.mp+.1))kkS('snz',.2,1.1);if(at(Q.gr+.3)){kkS('bruH',.3,.9);kkS('creak',.4,.7)}if(at(Q.pl)){KK.up_=1;kkS('pop',.7,.7);kkS('rubble',.45,1.1);shake(.05);kkDu(11.2,.6,9,1.25);for(let i=0;i<6;i++)fLump&&KK.lp.push({x:11.15+rand(-.1,.3),y:GLY-.3-rand(0,.35),vx:rand(-1.4,1.8),vy:-rand(1.2,2.8),a:rand(0,6),w:rand(-8,8),r:[.1,.055,.08,.045,.065,.05][i],i})}
    for(let q=Q.bk+.2;q<Q.wt;q+=.4)if(at(q))kkS('stB',.4,.85);
    for(const l of KK.lp){if(l.r_)continue;l.vy+=9.5*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=l.w*dt;if(l.y>GLY+.02){l.y=GLY+.02;if(l.vy>1){l.vy*=-.32;l.vx*=.6;l.w*=.5}else l.r_=1}}
    if(P==='e'){if(s>=Q.u)kkGo('u')}
    else if(P==='u'){if(KK.su!==undefined)KK.su+=dt;else KK.su=9;if(KK.q&&KK.su>.8&&KK.sp<3){KK.q=0;KK.sp++;KK.su=0}KK.q=KK.su<.5?0:KK.q;const f=(a)=>KK.su-dt<a&&KK.su>=a;if(KK.sp>0){if(f(.34))kkS('gulp',.7,1);if(f(.5))KK.bf=1-.2*KK.sp;if(f(.85)&&KK.sp<3)kkS('ahh',.2,1.35)}if(KK.sp>=3&&KK.su>1){KK.zt=0;kkGo('z')}}
    else if(P==='z'){const z0=KK.zt,Z=WZ,c=KK.c;KK.zt=z0<Z.up&&s<Q.wt+.05?Math.min(Z.up-.001,z0+dt):z0+dt;const zt=KK.zt,a=q=>z0<q&&zt>=q;if(a(Z.ya+.1))kkS('ahh',.45,.78);if(a(Z.sl+.2)||a(Z.sl+2.8)||a(Z.sl+5.4)||a(Z.sl+8))kkS('kinS',.16,1.9);if(a(Z.up+.1)||a(Z.up+.4))kkS('stB',.3,.95);if(a(Z.tk))kkS('tic',.3,.55);if(a(Z.in1)){kkS('tock',.5,.8)}if(a(Z.bd+.3))kkS('tic',.35,.5);for(let i=0;i<4;i++)if(a(Z.lp+.05+.28*i))kkS('bubble',.16,1.3+.06*(i%2));if(a(Z.yw+.1))kkS('ahh',.3,.6);for(let q=Z.go;q<Z.tr-.25;q+=.3)if(a(q))kkS('stB',.35,.9);if(a(Z.tr))kkS('rustle',.3,.8);for(let i=0;i<7;i++)if(a(Z.cl+.05+.25*i))kkS('ladr',.28-.03*i,.85);
      // the rope: first what lies about of it is hauled in, then three pulls, and with every one the wood groans
      KK.pz=ozE(zt,Z.ta,Z.ta+.36);let x=KCX,h=0,v=0;for(const[t0,T,dx,dh]of PZ){const q=ease(clamp((zt-t0)/T,0,1));x+=dx*q;h+=dh*q;if(q>0&&q<1)v=1;if(a(t0+.03)){kkS('creak',.35,.8);if(dx>.2){kkS('rubble',.22,.8);kkDu(c.x-.34,.2,5,.75)}}}if(a(Z.ta+.2))kkS('creak',.2,1.2);
      c.x=x+(h>.05?.03*Math.sin(zt*3.1):0);c.h=h;c.a=0;KK.cv=v;if(zt>Z.dk){S.film=Math.min(1,S.film+dt/.8+dt/.55);if(S.film>=1&&!KK.fin){KK.fin=1;kkEnd()}}}
    if(s>Q.ct+.4&&Math.floor(KK.T*3.6/TAU)!==Math.floor((KK.T-dt)*3.6/TAU)){const X=KPX+KK.pl+rand(-.3,.2);for(let j=0;j<4;j++)GST.push({x:X-KK.pl+rand(-.2,.2),y:-1.6+VK,vx:rand(-.3,.0),vy:-rand(.6,1.0),t:0,T:rand(1.4,2.2),r:rand(.16,.26)});if((KK.rn=(KK.rn||0)+1)%2)kkS('bubble',.12,.85)}
    KK.mo=kkMole();KK.rb=kkRatB();KK.rc=kkRatC()},
/* ---- he. X where he is, h how high; the rest are poses, one after another ---- */
  kkSupWay=()=>{const s=KK.s,Q=KW,U=kkWu,p=KK.p;KK.f=-1;KK.h=0;KK.mw=0;if(p!=='e'){KK.x=KK.c.x+KSX-KCX;KK.h=.2;return}const w=U(Q.x0,Q.x1);if(s<Q.slip){KK.x=lerp(KMT,KTX,w);KK.mw=w>0&&w<1?Math.min(1,w*8,(1-w)*8):0;KK.fr=(KMT-KK.x)*3.9;return}
    if(s<Q.rt-.18){KK.x=KTX+.34*eo(U(Q.slip,Q.slip+.24));return}const X0=KTX+.34,X1=KBG-.56,g_=U(Q.rt,Q.at);KK.f=1;if(s<Q.j0-.12){KK.x=lerp(X0,X1,g_);KK.mw=g_>0&&g_<1?Math.min(1,g_*6,(1-g_)*6):0;KK.fr=(KK.x-X0)*3.9;return}
    KK.f=s<Q.j0?1:-1;const j=U(Q.j0,Q.j1);KK.x=lerp(X1,KSX,j);KK.h=.2*j+1.75*j*(1-j)},
  kkSupMan=(S)=>{const s=KK.s,Q=KW,E=kkWi,U=kkWu,B0=[-.36,-.195],N0=[.41,-.185],p=KK.p,o=S.o,w=E(.12,.3);S.H=[B0,N0];S.st=KK.T%3.1>2.95?'blink':'open';S.nh=null;
    const grip=[[.5,-.42],[.66,-.45]],bowl=(f,h)=>{S.hh=(x,y)=>{const M=g.getTransform();g.save();g.translate(x-.03,y+.13);g.rotate(-(S.lean||0)*0+(h||0));kkBwl(0,f);g.restore();const I=GA.Mw.inverse().multiply(M);KK.bw_=I.transformPoint(new DOMPoint(x-.03,y-.1));if(!(KK.p==='z'&&KK.zt>=WZ.tk)){KK.bh_=I.transformPoint(new DOMPoint(x-.03,y+.13));KK.bha=Math.atan2(I.a<0?-I.b:I.b,Math.abs(I.a))+(I.a<0?-1:1)*(h||0)}}};
    if(p==='e'){if(s<Q.x1){S.lk=[1,lerp(-.6,.3,w)];S.hd=lerp(-.2,.02,w);S.st=s<.9?'wide':S.st;return}
      if(s<Q.slip){const a=E(Q.x1,Q.p1-.25),pu=q=>ozE(s,q,q+.12)*(1-ozE(s,q+.26,q+.42)),k=Math.max(pu(Q.p1),pu(Q.p2),ozE(s,Q.p3,Q.p3+.16)),j=.012*Math.sin(s*70)*k;S.H=kkTo_([B0,N0],grip,a);S.lean=lerp(.08*a,-.44,k)+j;S.kn=.15*a+.62*k;S.st=k>.4?'squint':s<Q.say+.6?'happy':'open';S.lk=[.9,.1];S.hd=.02-.1*k;S.ft=[[lerp(-.12,-.2,k),0,0],[lerp(.14,.3,k),0,-.2*k]];S.mo=s<Q.say+.9&&s>Q.say?.7*Math.abs(Math.sin((s-Q.say)*8)):0;KK.pw=(.03*Math.sin(s*40)-.06)*k;KK.ps=.1*k;return}
      if(s<Q.rt){const v=s-Q.slip,q=clamp(v/.22,0,1),u=E(Q.up,Q.rt);o.ko=q*q*(1-u);S.H=kkTo_(kkTo_(grip,[[.3,-.62],[.52,-.58]],clamp(v*9,0,1)),[B0,N0],E(Q.slip+.2,Q.slip+.45));S.lean=lerp(-.3,-.08,q)*(1-u);S.kn=.5*u*(1-u)*2;S.cp=[0,.12*Math.sin(Math.PI*clamp(v/.3,0,1)),0];S.st=v<.24?'wide':v<.5?'blink':'open';const sn=E(Q.up-.36,Q.up-.2);S.hd=lerp(.05,-.24-.03*Math.sin(s*26),sn);S.lk=[1,lerp(.3,-.8,sn)];o.wr=.9*E(Q.slip+.22,Q.slip+.34)*(1-sn);KK.pw=.03*Math.exp(-v*5)*Math.sin(v*46);KK.ps=0;return}
      const a=E(Q.at-.08,Q.got-.14),u=E(Q.got,Q.got+.16),j=U(Q.j0,Q.j1);S.H=kkTo_(kkTo_([B0,N0],[[.44,-.2],[.62,-.22]],a),[[.36,-.42],[.5,-.42]],u);S.lean=.34*a*(1-u)-.05*u;S.kn=.7*a*(1-u)+.95*E(Q.j0-.2,Q.j0-.03)*(1-U(Q.j0,Q.j0+.09));S.hd=lerp(-.16,.12,E(Q.at-.2,Q.at))*(1-u);S.lk=[.9,lerp(-.3,.8,E(Q.at-.2,Q.at))*(1-.5*u)];S.st=u>.5?'happy':'wide';if(s>=Q.got-.1)bowl(1,0);
      if(j>0){o.ko=ease(clamp(j*1.3,0,1));o.dang=.55*o.ko;S.cp=[0,-.1*Math.sin(Math.PI*j),0];S.st=j<1?'open':'happy';S.lk=[.8,.3]}return}
    // in the crate
    const v=KK.su===undefined?9:KK.su,sp=KK.sp||0,z=p==='z',Z=KK.zt||0,W=WZ,si=sp?ozE(v,.02,.26)*(1-ozE(v,.52,.8)):0,sw=Math.sin(KK.T*2.1);o.ko=1;o.dang=.55;o.sw=[.03*sw,-.03*sw];o.nsh=1;const yw=z?ozE(Z,W.ya,W.ya+.4)*(1-ozE(Z,W.ye-.35,W.ye)):0,sl=z?ozE(Z,W.sl-.55,W.sl):0,hu=z?ozE(Z,W.in1-.1,W.hug):0,br=.5+.5*Math.sin(KK.T*2.1);
    const L=[[.5,-.3],[.66,-.33]],up=[[.47,-.66],[.6,-.7]];S.H=kkTo_(L,up,si);S.H=S.H.map((q,i)=>[q[0]+[-.02,.02][i]*yw,q[1]+.1*Math.max(yw,sl)]);if(sl>0)S.H=kkTo_(S.H,[[.42,-.2],[.6,-.18]],sl);if(hu>0)S.H=kkTo_(S.H,[[.6,-.32],[.62,-.58]],hu);
    S.lean=-.05-.2*si-.1*yw+.07*sl+.02*br*sl;S.hd=.04-.34*si-.3*yw+.2*sl-.03*br*sl-.12*hu;S.mo=Math.max(.35*si,yw);const hv=sp>1?.5+.5*Math.sin(KK.T*1.7):0;const new_=KK.p==='u'&&KK.t<1.3;S.st=z?(yw>.3||sl>.2?'blink':'squint'):si>.3?'happy':v<1.3||new_?'happy':sp>1&&hv>.55?'squint':S.st;S.lk=[.8,.6];S.cp=[0,-.03*yw+.05*sl,0];
    if(!z||Z<W.tk+.16)bowl(KK.bf===undefined?1:KK.bf,-1.0*si+.1*sl);
    // the post comes down before him, into the crate, between his arms
    if(z&&Z>=W.in0&&KK.mo){S.hug=true;S.hh=()=>{g.save();g.setTransform(GA.Mw);const k=K;K=u;kkPst(...KK.mo.P);K=k;g.restore()}}
    // he has seen it yawn, and lie down; and later he sees the post come out
    if(p==='u'&&s>Q.cy+.15&&s<Q.cs+.9&&si<.1){S.st=s>Q.cs+.1?'happy':'open';S.lk=[.55,-1];S.hd-=.16}
    if(p==='u'&&s>Q.pl-.1&&s<Q.pl+1.6&&si<.1){S.st=s<Q.pl+.6?'wide':'happy';S.lk=[1,-.1];S.hd-=.08;S.cp=[0,-.12*Math.sin(Math.PI*clamp((s-Q.pl)/.28,0,1)),0]}},
/* ---- in which order ---- */
  kkSupMid=()=>{const s=KK.s,Q=KW;if(!(KK.p==='e'||KK.p==='u'||KK.p==='z'))return;const R=KK.rb,m=KK.mo,z=KK.p==='z';if(s>Q.rb+.36){g.save();g.translate(KBR,KPH+.02);kkBwl(1,kkDip(s,Q.a2).gone*(1-.9*kkWu(Q.hp+.9,Q.hp+6)));g.restore();kkWisp(KBR,KPH-.16,.8*kkDip(s,Q.a2).gone)}
    if(KK.rc)kkRatD(KK.rc,'pkc');if(R)kkRatD(R,'pkb');
    if(KK.ck&&KK.ck.mt==='ladle'&&s<Q.gv)KK.la0=kkBowl2(KK.ck)},
  // the ladle between the two: its bowl stays in the soup, and the handle tips from one mouth over to the other. Painted with the cook, before its head
  kkTip=()=>{const s=KK.s,Q=KW,R=KK.rb,A=KK.la0;if(!(KK.p==='e'||KK.p==='u'||KK.p==='z')||!R||!A||s<Q.gv||s>=Q.ct)return;const q=ozU(s,Q.gv,Q.ct),k=q*q*(2.2-1.2*q),B=kkBowl2({...R,w:1,la:1.22,px:0,tn:0,f:-1});g.save();g.translate(KK.pl,0);kkIn_(()=>{g.translate(-KK.pl,0);kkLdl(lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k)-Math.PI,RZ*.86,k<.5?-1:1)});g.restore()},
  kkDu=(x,w,n,k)=>dustUp(KK.du=KK.du||[],x,-GLY+.02,w,n,k),
  kkSupMid2=()=>{const m=KK.mo;if(KK.du&&KK.du.length)inPx(()=>dustDraw(KK.du,'#d9ac7c',['!#cf9f70','!#ecc896']));if(!(KK.p==='e'||KK.p==='u'||KK.p==='z')||!m)return;const fr=KK.p==='z'&&KK.zt>=WZ.up&&KK.zt<WZ.go;/* (from the moment it leans over to him it is on our side, only what it carries stays behind him) */if(fr&&KK.zt>=WZ.in0||KK.p==='e'&&KK.s>=KW.mt&&KK.s<KW.mb+.6||m.off)return;if(m.post===1&&KK.s>=KW.pl){/* (the light of the fire on its edges, as on everything he holds) */const[x,y,a]=m.P,X=x+Math.sin(a)*2.3,Y=y-Math.cos(a)*2.3;const L=onto('pst',Math.min(x,X)-.45,Math.min(y,Y)-.45,Math.max(x,X)+.45,Math.max(y,Y)+.45,()=>kkPst(x,y,a));put(L);sides_(L,gRims(KK.x,1,1))}if(fr)return;kkMoleD();if(m.bw&&m.fill>.3&&KF[0].mx)kkWisp(KF[0].mx+m.f*.27,KF[0].my-.02,.8*m.fill)},
  // before the crate and before him
  kkSupFront=()=>{const s=KK.s,Q=KW,p=KK.p;if(!(p==='e'||p==='u'||p==='z'))return;const z=p==='z',m=KK.mo;if(z&&KK.zt>=WZ.up&&KK.zt<WZ.go||p==='e'&&s>=Q.mt&&s<Q.mb+.6){tone(HXf('#b1968c'),0,kkMoleD);if(m.bw&&m.fill>.3&&KF[0].mx)kkWisp(KF[0].mx+m.f*.27,KF[0].my-.02,.8*m.fill)}for(const l of KK.lp)kkLump(l);
    // his bowl: it stands there for him; later it has slipped out of his hands
    const st=s>Q.put+.4&&s<Q.got-.1,low=(x,f)=>{gShade(x,GLY+.06,.3,.4);g.save();g.translate(x,GLY+.06);tone(HXf('#b1968c'),0,()=>kkBwl(0,f));g.restore()};if(st){low(KBG,1);kkWisp(KBG,GLY-.14,.9)}
    if((p==='u'||z&&KK.zt<WZ.tk||p==='e'&&s>Q.got)&&KK.bw_)kkWisp(KK.bw_.x,KK.bw_.y,.7*(KK.bf===undefined?1:KK.bf));
    if(z&&KK.zt>=WZ.bd+.36)low(KPM,(KK.bf===undefined?.4:KK.bf)*(1-ozU(KK.zt,WZ.lp,WZ.le)))
    // what runs from the ladle
    const C=KK.ck,Rb=KK.rb;if(C&&s<Q.a2)kkPour(C,kkDip(s,Q.a1),KF[0].my!==undefined&&m&&m.bw?KF[0].my+.06:-.8);else if(C&&s<Q.nd)kkPour(C,kkDip(s,Q.a2),KPH-.15);
    },
  // the front of the crate he sits in: it hides what is behind it of him
  kkSeat=()=>{const c=new Path2D(),X=KK.c.x,Y=kkCy(KK.c);c.rect(X-6,Y-8,12,16);const j=kkWu(KW.j0,KW.j1);if(KK.p==='e'&&j<.8)return null;c.moveTo(X-.29,Y+.2);c.lineTo(X+.29,Y+.2);c.lineTo(X+.33,Y-.44);c.lineTo(X-.33,Y-.44);c.closePath();return c},
  // it is over: the morning in the garden (7_morning.js)
  kkEnd=()=>mrBoot();
