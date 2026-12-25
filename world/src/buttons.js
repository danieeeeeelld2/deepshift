// the buttons of the new mine on nothing at all: the game's own ones, with the jump beside them. 390 x 844, three device pixels
const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:3})).newPage();p.on('pageerror',e=>console.log('PAGE',e.message));
  await p.goto('file://'+require('path').resolve(__dirname,'../../v2/index.html')+'?go=fight&vs=rats&sp=fire,slam&test');await p.waitForTimeout(2600);
  const r=await p.evaluate(()=>{const X=__t.X;window.__frz=1;
    // the jump: a boot that has just left the ground
    window.jumpArt=()=>X(`(()=>{const c0='#f0e2be',rib=(a,w)=>{const n=26,A=[],B=[];const q=t=>{const u=1-t;return [u*u*a[0]+2*u*t*a[2]+t*t*a[4],u*u*a[1]+2*u*t*a[3]+t*t*a[5]]};for(let i=0;i<=n;i++){const t=i/n,[x,y]=q(t),[x2,y2]=q(Math.min(1,t+.01)),[x1,y1]=q(Math.max(0,t-.01)),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,h=w*Math.pow(Math.sin(Math.PI*Math.min(1,.06+t*.94)),.8);A.push([x-dy/l*h,y+dx/l*h]);B.unshift([x+dy/l*h,y-dx/l*h])}const P=[...A,...B].flat(),o=PL(P,1);o.closePath();o._bb=bbOf(P);fl(o,c0)};
      rib([-.30,.24,-.37,.02,-.27,-.2],.022);rib([-.13,.27,-.17,.17,-.13,.07],.018);rib([.24,.27,.29,.2,.27,.1],.016);
      const E=[EL(-.24,.335,.085,.075),EL(-.06,.365,.115,.09),EL(.135,.36,.1,.082),EL(.29,.335,.065,.058)];g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=OLW/K*1.42;E.forEach(e=>g.stroke(e));E.forEach(e=>fl(e,'#cdbb98'));g.save();const q=new Path2D();E.forEach(e=>q.addPath(e));g.clip(q);[[-.24,.41,.1,.05],[-.05,.45,.14,.055],[.15,.435,.11,.05],[.3,.395,.07,.035]].forEach(a=>fl(EL(...a),'#a48f6c'));[[-.27,.3,.045,.026],[-.09,.315,.065,.032],[.11,.318,.055,.028]].forEach(a=>fl(EL(...a),'#e9dcc0'));g.restore();
      tf(-.035,.098,1.64,()=>{const l=SP([-.108,-.29,-.09,-.322,.04,-.328,.062,-.295,.07,-.2,-.112,-.2]);cel(l,'#8a4c3c',{sd:.03,dx:-.6,lw:1});dwBoot(0,0,'#6b4a36',0);
        const cf=SP([-.128,-.232,-.12,-.268,-.03,-.285,.07,-.262,.082,-.226,.066,-.198,-.03,-.208,-.118,-.19]);cel(cf,'#8f6a4c',{sd:.02,dx:-.4,lw:1})},.3)})()`);
    const ids=['fst','fgd','mvL','mvR','sp0','sp1','fpk','fp','snd'];const S=112,Gd=90,sw=70,dk=66,m=14;
    const jb=document.getElementById('fgd').cloneNode(true);jb.id='jmp';jb.querySelectorAll(':scope > :not(canvas)').forEach(e=>e.remove());let cn=jb.querySelector('canvas');if(!cn){cn=document.createElement('canvas');jb.appendChild(cn)}document.getElementById('fgd').parentNode.appendChild(jb);
    window.__j=jb;const Jd=86;const pos=(e,l,b,w)=>{e.style.width=e.style.height=w+'px';e.style.left=l+'px';e.style.right='auto';e.style.top='auto';e.style.bottom=b+'px'};
    X(`(()=>{const jb=window.__j;round(jb,${Jd},'gold');paintIcon(jb.querySelector('canvas'),()=>window.jumpArt&&jumpArt(),icoPx(${Jd}))})()`);
    pos(jb,390-m-S/2-Jd/2,m+S+10,Jd);
    pos(document.getElementById('sp1'),390-m-S/2-Jd/2-10-sw,m+S+10+8,sw);pos(document.getElementById('sp0'),390-m-S/2-Jd/2-20-2*sw,m+S+10+8,sw);
    const fp=document.getElementById('fp');Object.assign(fp.style,{left:m+'px',top:'18px',bottom:'auto',width:'236px'});
    const st=document.createElement('style');st.textContent='html,body{background:transparent!important}canvas#game,#hud,#desc,#back,#panel,#hint,#toast,#banner,#kttry,#abld,#wbgo{display:none!important}*{animation:none!important;transition:none!important}.spl.rdy::after,.rdy{box-shadow:none}';document.head.appendChild(st);
    const sn=document.getElementById('snd');document.body.appendChild(sn);Object.assign(sn.style,{position:'fixed',right:'14px',left:'auto',top:'24px'});
    return [...document.querySelectorAll('.fsk,.mvb,#fpk,#fp')].map(e=>[e.id,e.className,getComputedStyle(e).zIndex])});
  console.log(JSON.stringify(r));await p.waitForTimeout(500);
  await p.screenshot({path:(process.env.OUT||'/tmp/world')+'/btn.png',omitBackground:true});await br.close()})();
