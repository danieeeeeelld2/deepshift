/* ---- out of the dark of the shaft and into the game. Whatever the opening has changed in the engine goes back to what it was, its pictures are given back to the phone, and in the same dark a brand-new game begins in the lift house, with the cage coming up.
   The page stays the same one, so the sound that his first touch has woken lives on ---- */
const OFF=[],HID=[],UPS={on:0,q:0,sb:null},
  on_=(t,e,f,o)=>{t.addEventListener(e,f,o);OFF.push(()=>t.removeEventListener(e,f,o))},
  // the game's own sounds come while he stands before the wall, and are unpacked a few at a time
  upSnd=()=>{if(UPS.q||!window.OPS)return;UPS.q=1;const s=document.createElement('script');s.async=true;s.src=window.OPS;s.onload=()=>{const D=window.SFXD,q=[],o=UPS.sb={};window.SFXD=null;if(!D)return;for(const k in D)D[k].forEach((b,i)=>q.push([k,b]));
      const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;let dc;try{dc=OC?new OC(1,64,44100):ac}catch(e){dc=ac}if(!dc)return;
      const nx=()=>{const j=q.shift();if(!j)return;const bin=atob(j[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
        try{const p=dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let i=0;while(i<c.length&&Math.abs(c[i])<.012)i++;(o[j[0]]=o[j[0]]||[]).push({b,o:Math.max(0,i-60)/b.sampleRate});setTimeout(nx,30)},nx);if(p&&p.catch)p.catch(()=>{})}catch(e){nx()}};nx();nx();nx()};
    s.onerror=()=>{UPS.q=0};document.head.appendChild(s)},
  // what the lift man has to say to somebody who has come up from the very bottom. His old rope has only just held (M.fry; drawLiftRoom shows it): so the lift can't simply take him down there again, and he has to dig his way
  UPW=['The bell from the very bottom! Nobody has rung it in years.',"And look at my rope! Once it has a knot in it, it won't reach that far again."],
  upGo=()=>{if(UPS.on)return;UPS.on=1;for(const f of OFF)f();galPads(0);A=null;LO=Object.assign({},ENL);
    [warhammer,pickaxe,ratHead,aHits,playerLook,shadowE,blowPose]=ENG;for(const f of TNO)f();for(const k in SV)delete SV[k];Object.assign(SV,ENV);if(UPS.sb)SB=UPS.sb;
    for(const O of[KEEP,POOL])for(const k in O){O[k].width=O[k].height=1;delete O[k]}for(const k in PICT)letGo(k);if(WRK.w)WRK.w.terminate();WRK.w=null;if(GH.c)GH.c.width=1;for(const k of['edge','vs','fkeep'])if(GA[k]){GA[k].width=1;GA[k]=null}
    for(const[e,c,q]of HID){e.style.cssText=c;if(q===undefined)delete e.dataset.dc;else e.dataset.dc=q}$('mv')._t=null;window.OPENING=0;g=cx0;K=ENK;if(low_dpr)dprCap=Math.min(dprCap,2);
    start({});if(window.V3GAME)try{localStorage.removeItem('deepshift-world-opening')}catch(e){}goUp(1);room.hi=UPW[0];M.fry=1;setTimeout(prebuild,900);
    let i=0;const iv=setInterval(()=>{if(!room||room.k!=='lift'||room.drop){clearInterval(iv);return}if(room.hi||room.say!==UPW[i]&&i<UPW.length){if(!room.hi)clearInterval(iv);return}if(room.sayT>(i?5.6:3.4)){i++;if(i<UPW.length)say(UPW[i]);else{say(roomLine('lift'));clearInterval(iv)}}},120);
    // he has seen who lives down there, and nobody has to tell him what he wants now
    const jv=setInterval(()=>{if(scene!=='mine'||!F||TRP||SAY||TSAY||paused())return;clearInterval(jv);setTimeout(()=>{if(scene==='mine'&&!SAY&&!paused())mSay("A whole village, under my garden! I'll dig my way back down there.",5)},900)},200)};
