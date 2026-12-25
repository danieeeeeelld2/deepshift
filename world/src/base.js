// the studio's base, evaluated in the game's own scope: W1.pic(name,{w,h,u,olw},paint) registers a picture w x h units, u css px to a unit; everything is painted at dpr 2
(()=>{const W=window.W1={pics:{},D:2};
W.pic=(n,o,fn)=>{W.pics[n]={o,fn}};
// a layer of its own: fn paints on a canvas of the picture's size with the same view, and the canvas comes back
W.view=null;
W.layer=(fn)=>{const v=W.view,c=document.createElement('canvas');c.width=v.W;c.height=v.H;const x=c.getContext('2d'),sg=g,sk=K;g=x;K=v.u;x.setTransform(v.u*W.D,0,0,v.u*W.D,0,0);try{fn()}finally{g=sg;K=sk}return c};
// lay a kept layer over the picture: op, alpha, blur in css px, offset in units
W.put=(c,o)=>{o=o||{};const v=W.view;g.save();g.setTransform(1,0,0,1,(o.x||0)*v.u*W.D,(o.y||0)*v.u*W.D);if(o.a!==undefined)g.globalAlpha=o.a;if(o.op)g.globalCompositeOperation=o.op;if(o.blur)g.filter=`blur(${o.blur*W.D}px)`;g.drawImage(c,0,0);g.restore()};
W.render=async n=>{const {o,fn}=W.pics[n],u=o.u,so=OLW,sp=PAINT,sg=g,sk=K,sU=U,sc=camX,sG=GY,sd=dpr,sW=SW,sH=SH;
  const c=document.createElement('canvas');c.width=Math.round(o.w*u*W.D);c.height=Math.round(o.h*u*W.D);const x=c.getContext('2d');
  W.view={u,w:o.w,h:o.h,W:c.width,H:c.height};
  try{dpr=W.D;U=u;camX=0;GY=0;SW=o.w*u;SH=o.h*u;OLW=o.olw||clamp(u*.022,1.1,2.5);PAINT=true;g=x;K=u;x.setTransform(u*W.D,0,0,u*W.D,0,0);await fn(o)}finally{OLW=so;PAINT=sp;g=sg;K=sk;U=sU;camX=sc;GY=sG;dpr=sd;SW=sW;SH=sH}
  return [c.toDataURL('image/png').split(',')[1],c.width,c.height]};
// figures standing with their feet at (x,y), s = size (1: as in the game, the miner 1.7 units)
W.me=(x,y,s,o)=>{const k=K;g.save();g.translate(x,y);g.scale(1/k,1/k);K=1;try{drawDwarf(0,0,s*k,Object.assign({face:1,fr:0,mv:0,seed:1,tool:'pick'},o))}finally{g.restore();K=k}};
W.beast=(fn,x,y,s,face,P)=>tf(x,y,s,()=>{g.save();g.scale(face,1);fn(Object.assign({t:1.2,br:.6,wind:0,lunge:0,hurt:0,walk:0,dead:0,sn:0,arm:0,seed:3,over:0,ang:0,hd:0,no:4,ring:0,gt:null,step:0},P));g.restore()});
// a creature exactly as the game draws it: k its kind, o as for drawFoe, f extra fields of the creature
W.foe=(k,x,y,face,o,f)=>{const q=aMkFoe(k,x,face,0,1,Object.assign({st:'idle',seed:3.3},f));const s0=K;g.save();g.scale(1/W.view.u,1/W.view.u);g.translate(0,y*W.view.u);K=1;try{for(let i=0;i<3;i++){if(i<2){g.save();g.globalAlpha=0}drawFoe(q,x,face,Object.assign({walk:0},o));if(i<2)g.restore()}}finally{g.restore();K=s0}};
W.pic('t_figs',{w:19,h:9.4,u:50},()=>{fl(rectP(0,0,19,9.4),'#8a6a50');let Y=4.2;W.me(1.2,Y,1.2,{});W.me(3,Y,1.2,{mv:1,fr:1.2,lampA:1});W.beast(ratArt,5,Y,1,-1,{});W.beast(bruteArt,7,Y,1,-1,{});tf(9.6,Y,1.6,()=>kingNap(.6,null));W.beast(bruteArt,14,Y,1.9,-1,{king:1});W.me(17.4,Y,1.2,{tool:null});
  Y=8.6;W.foe('pack',1.6,Y,1);W.foe('cheese',4,Y,1);tf(5.6,Y-.4,1,()=>cheeseWheel(.3,[],0));W.foe('tub',7.6,Y,1);W.foe('shiver',10.4,Y,1);lantern(12,Y-1,1.4,true);W.foe('rat',14.4,Y,1,{walk:1.4});W.foe('brute',16.6,Y,-1)});
})();1
