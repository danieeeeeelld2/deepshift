(()=>{const W=window.W1,X=W.PX;
/* the paw, in units of its own: it points to the left, its toes stand on the line y = 0 */
const TOP=[6.6,-3.1,5.6,-2.8,4.8,-2.52,4.1,-2.26,3.5,-2.02,3.0,-1.82,2.55,-1.7,2.1,-1.68,1.65,-1.7,1.2,-1.64,.78,-1.48,.4,-1.22,.13,-.92],
 TOE=[[.13,-.92,-.07,-.72,-.13,-.46,-.05,-.24,.13,-.13,.3,-.14],[.3,-.14,.34,.02,.52,.12,.8,.14,1.05,.07,1.17,-.1],[1.17,-.1,1.25,.06,1.46,.13,1.72,.11,1.93,.02,2.03,-.16],[2.03,-.16,2.15,-.07,2.35,-.06,2.57,-.17,2.7,-.4,2.68,-.66]],
 UND=[2.68,-.66,2.78,-.75,2.95,-.74,3.2,-.76,3.6,-.86,4.3,-1.08,5.4,-1.42,6.6,-1.8],
 CLE=[[.3,-.14,.25,-.36,.3,-.6,.45,-.82,.68,-.93],[1.17,-.1,1.12,-.32,1.14,-.57,1.23,-.8],[2.03,-.16,2.07,-.38,2.03,-.6,1.9,-.79]],
 BALL=[[.14,-.52,.36,.44],[.74,-.4,.5,.56],[1.6,-.42,.48,.56],[2.34,-.42,.36,.42]];
W.paw=(o)=>{const R=mulb(5),blur=(q,fn)=>{g.save();g.filter=`blur(${q*K*W.D}px)`;fn();g.restore()},
  top=X.furry(X.line(TOP),[[.2,.2,.1,1.25,2,1],[.36,.18,.1,1.2,3,2],[.515,.17,.09,1.15,2,3],[.77,.13,.055,1.1,2,4]]),und=X.furry(X.line(UND),[[.075,.11,.17,-.55,4,5],[.27,.14,.13,-1,3,6],[.5,.15,.12,-1,2,7]]),
  P=[...top,...TOE.flatMap(q=>X.line(q).slice(1)),...und.slice(1)],S=X.path(P);
  // claws
  [[.62,.06,.15,-.15],[1.5,.07,.13,.05]].forEach(([x,y,l,a])=>tf(x,y,1,()=>{cel(SP([-.05,-.08,.05,-.08,.055,.02,.02,l*.7,-.05,l+.03,-.03,l*.55,-.045,.02]),'#e9dcc0',{sd:.02,lw:.8})},a));
  const base='#66647a',lt='#aaa4bc',dk='#34304a',dp='#171326';
  inkSil(S,1);fl(S,W.lg(0,-1.9,0,.2,[[0,'#7c7892'],[.4,base],[1,'#4c485e']]));g.save();g.clip(S);
  // the leg is round: its lower half lies in the dark
  blur(.16,()=>{fl(X.path([...X.line([2.6,-.95,3.0,-1.1,3.6,-1.3,4.6,-1.66,6.8,-2.4]),[6.8,-1],[2.6,-.4]]),rgba(dk,.0));fl(PL([2.7,-.9,3.6,-1.28,5,-1.75,6.8,-2.3,6.8,-1,2.7,-.3],1),'!rgba(28,24,46,.75)')});
  // the toes: four balls of fur
  const reg=i=>{const L=i?X.line(CLE[i-1]):null,Q=i<3?X.line(CLE[i]):null,p=new Path2D(),a=i?L.slice().reverse():[[-.5,-1.3]],b=Q||[[3.1,-.1],[3.0,-1.3]],up=.5;const A=[...(i?[[a[0][0]+(i===3?-.25:.25),a[0][1]-up]]:[]),...a,...(i?[]:[[-.5,.4]]),...(i<3?[[Q[0][0],.4]]:[[3.1,.4]]),...b,...(i<3?[[Q[Q.length-1][0]+(i===2?-.25:.25),Q[Q.length-1][1]-up]]:[])];return X.path(A)};
  BALL.forEach(([x,y,rx,ry],i)=>{g.save();g.clip(reg(i));
    const G=(cx,cy,ax,ay,st)=>{g.save();g.translate(cx,cy);g.scale(ax,ay);const q=g.createRadialGradient(0,0,0,0,0,1);st.forEach(z=>q.addColorStop(...z));g.fillStyle=q;g.fillRect(-3,-3,6,6);g.restore()};
    G(x-.02,y+.02,rx*1.08,ry*1.1,[[0,rgba(dp,0)],[.62,rgba(dp,0)],[.86,'!rgba(23,19,38,.34)'],[1,'!rgba(23,19,38,.0)']]);
    blur(.05,()=>{const q=CLE[i];if(q)fl(X.path([...X.line(q),[q[8]!==undefined?q[8]-.02:q[6]-.05,-.95],[q[0]-.26,-.5],[q[0]-.2,.3],[q[0],.3]]),'!rgba(23,19,38,.42)')});
    G(x-rx*.18,y-ry*.3,rx*.82,ry*.8,[[0,rgba(lt,.95)],[.45,rgba(lt,.5)],[1,rgba(lt,0)]]);
    g.restore()});
  blur(.05,()=>CLE.forEach(c=>X.brush(c,.13,'!rgba(18,13,30,.7)',1,.2)));
  g.globalAlpha*=.4;g.fillStyle=brushPat();g.fillRect(-1,-4,9,5);g.restore();
  // hair
  const dir=(x,y)=>{const d=clamp((x-2.7)/.8,0,1),f=[-4.0+(-x)*.15,1.4+x*.55+clamp((y+1)/1,0,1)*2.6*(x>.2?1:.4)],h=[-1,.36],n=Math.hypot(...f);return[lerp(f[0]/n,h[0],d),lerp(f[1]/n,h[1],d)]},
   hair=(x,y,l,w,c,j)=>{const v=dir(x,y),a=Math.atan2(v[1],v[0])+(j||0),b=(R()-.5)*.5,x1=x+Math.cos(a)*l*.5,y1=y+Math.sin(a)*l*.5,x2=x1+Math.cos(a+b)*l*.5,y2=y1+Math.sin(a+b)*l*.5;X.brush([x,y,x1,y1,x2,y2],w,c,.15,0)};
  g.save();g.clip(S);
  for(let i=0;i<230;i++){const x=R()*5.5,y=-1.9-x*.12+R()*1.9;hair(x,y,.12+R()*.16,.018+R()*.02,R()<.5?rgba(lt,.3+R()*.3):rgba(dk,.35+R()*.35),(R()-.5)*.5)}
  // along the clefts it stands closer
  CLE.forEach((c,i)=>{const q=X.line(c),L=X.len(q),N=L[L.length-1];for(let k=0;k<13;k++){const u=k/12,p=X.at(q,L,u*N*1.12),sd=k%2?1:-1;hair(p[0]+sd*(.03+R()*.05),p[1]-.05,.12+R()*.08,.02+R()*.012,rgba(dp,.5+.3*R()),sd*-.25)}});
  g.restore();
  CLE.forEach(c=>X.brush(c,OLW/K*1.05,OUT,1,0));
  // little tufts look out between the toes
  [[1.17,-.09,1],[2.03,-.15,-1],[.3,-.13,1]].forEach(([x,y,d],i)=>{const h=.12+.03*(i%2);[[-.05,.5],[.0,1],[.05,.65]].forEach(([a,k])=>{const p=X.path([[x+a-.028,y-.03],[x+a*1.5-.02*d,y+h*k],[x+a+.03,y-.03]]);fl(p,'#8f8aa4');stk(PL([x+a-.028,y-.03,x+a*1.5-.02*d,y+h*k,x+a+.03,y-.03],1),.6)})});
  ink(S,1);return {S,top}};
const VARS={eyes:{x:7.43,y:12.02,s:.83,a:-.3}};
W.names=Object.keys(VARS);W.noFar=1;
W.rightSide=({fall,amb,lampAt,rk,wd,fy,px,rim})=>{const o=VARS[W.VAR],pv=[8.72,13.0],A=-.3,
  // from the block's own place into the picture: it turns about the edge of its neck
  T=fn=>{g.save();g.translate(pv[0],pv[1]);g.rotate(A);g.translate(-pv[0],-pv[1]);fn();g.restore()};
  W.glow(8.4,10.7,2.7,'!#40357a',.3,.8);
  // the neck it stood on
  const N=W.layer(()=>{const p=PL(W.rough([8.68,13.03,9.0,12.98,9.3,13.12,9.75,12.98,10.1,13.1,10.5,13.0,10.5,16,8.95,16,9.1,15.2,8.86,14.6,9.02,14.0,8.74,13.5],.045,31,.8));p._bb=[8.6,12.9,10.5,16];W.rock(p,rk,71,{f:.85,stones:.06})});
  W.lit(N,amb,[[lampAt[0],lampAt[1]+1,6.4,'#e8b884',.9],[5,fy-3,7,'#8a6a5a',.2]]);W.tint(N,[[0,'!#0a0616'],[1,'!#06030e']],.3);W.put(N);W.put(rim(N,-1,-.7,'#ffc88a',.035,{L:[px,fy,5.6]}),{a:.45});
  const L=W.layer(()=>T(()=>{const q=[7.2,11.74,7.9,11.7,8.6,11.77,9.4,11.72,10.2,11.75,10.32,12.1,10.05,12.4,10.12,12.95,9.5,13.05,9.1,12.94,8.74,13.02,8.5,12.8,8.14,12.76,8.05,12.5,7.62,12.42,7.55,12.14,7.16,12.02],p=PL(W.rough(q,.04,57,.8));p._bb=[7.1,11.7,10.3,13.1];W.torn(8.3,11.74,6.72,11.7,.17,wd,9);W.rock(p,rk,171,{f:.85,stones:0,top:.08});
    [[7.95,11.75,8.0,12.05,7.86,12.3,7.98,12.52],[8.9,11.8,8.8,12.2,8.98,12.5]].forEach((a,i)=>stk(SO(a,.4),i?.8:1.05))}));
  W.lit(L,amb,[[lampAt[0],lampAt[1]+1,5.6,'#e8b884',1.05],[5,fy-3,7,'#8a6a5a',.3]]);W.tint(L,'!#0a0616',.08);W.put(L);W.put(rim(L,-1,-.5,'#ffc88a',.04,{L:[px,fy-1,5.2]}),{a:.7});
  // its shadow on the rock
  const sh_=W.layer(()=>tf(o.x,o.y,o.s,()=>{const P=[...X.line([-.2,-.5,-.1,.1,.3,.12,.8,.4,1.17,.2,1.6,.4,2.0,.18,2.4,.2,2.8,.0,3.4,-.2]),[3.4,-1],[-.2,-1]];fl(X.path(P),'!rgba(8,4,14,.85)')},o.a));
  {const x=sh_.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(L,0,0);x.restore()}
  g.save();W.put(sh_,{blur:3,a:.8});g.restore();
  const P=W.layer(()=>tf(o.x,o.y,o.s,()=>W.paw(o),o.a));
  W.lit(P,'#2b2856',[[lampAt[0]+.4,lampAt[1]+1.4,5.2,'#f0c890',1.15],[7.3,4.6,7.5,'#a87a30',.2]]);
  {const x=P.getContext('2d'),k=W.view.u*W.D;x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';const q=x.createLinearGradient(8.8*k,11*k,10.5*k,10.0*k);q.addColorStop(0,'rgba(14,9,30,0)');q.addColorStop(1,'rgba(14,9,30,.9)');x.fillStyle=q;x.fillRect(0,0,P.width,P.height);x.restore()}
  W.put(P);W.put(rim(P,.15,-1,'!#7d74d0',.045),{a:.6,blur:.3});W.put(rim(P,-1,-.1,'!#ffc48c',.045,{L:[px,fy-.6,4.2]}),{a:.8})};
})();1
