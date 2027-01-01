/* ---- out of the dark of the shaft and into the game. Whatever the opening has changed in the engine goes back to what it was, its pictures are given back to the phone, and in the same dark a brand-new game begins in the lift house, with the cage coming up.
   The page stays the same one, so the sound that his first touch has woken lives on ---- */
const OFF=[],HID=[],UPS={on:0,q:0,sb:null},
  on_=(t,e,f,o)=>{t.addEventListener(e,f,o);OFF.push(()=>t.removeEventListener(e,f,o))},
  // the game's own sounds come while he stands before the wall, and are unpacked a few at a time
  upSnd=()=>{if(KC||UPS.q||!window.OPS)return;UPS.q=1;const s=document.createElement('script');s.async=true;s.src=window.OPS;s.onload=()=>{const D=window.SFXD,q=[],o=UPS.sb={};window.SFXD=null;if(!D)return;for(const k in D)D[k].forEach((b,i)=>q.push([k,b]));
      const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;let dc;try{dc=OC?new OC(1,64,44100):ac}catch(e){dc=ac}if(!dc)return;
      const nx=()=>{const j=q.shift();if(!j)return;const bin=atob(j[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
        try{const p=dc.decodeAudioData(a.buffer,b=>{const c=b.getChannelData(0);let i=0;while(i<c.length&&Math.abs(c[i])<.012)i++;(o[j[0]]=o[j[0]]||[]).push({b,o:Math.max(0,i-60)/b.sampleRate});setTimeout(nx,30)},nx);if(p&&p.catch)p.catch(()=>{})}catch(e){nx()}};nx();nx();nx()};
    s.onerror=()=>{UPS.q=0};document.head.appendChild(s)},
  /* the talk in the lift house: k the lift man, m the miner. He comes up with the cook's ladle in his hand (7_wake.js), knows by now what it is for, and hears why he can't simply ride down again: what one nod of the giant has done to the shaft.
     This is what the whole game is about, so it says three things and no more: what he wants, why, and how */
  UPW=[['k',"The bell from the very bottom! They closed that mine years ago. Everybody kept nodding off down there."],['k',"What's that in your hand?"],['m',"The ladle of a giant's cook! He only sleeps while he can smell his soup. One sneeze, and half the mine fell in!"],['k',"So THAT was it! A whole cloud of soup came up my shaft, and the street fell asleep on its feet. Not me: I've had this cold for thirty years."],['m',"Where I stood it only smelled burnt. That wakes anybody! Giants too."],['k',"Then our street is next! That cook needs its ladle."],['m',"All it has now is its little pan. That won't do for long!"],['k','Dig the way free, and my lift comes down after you, with turnips for the pot.']],
  // everything the opening has changed goes back to what it was
  giveBack=()=>{UPS.on=1;for(const f of OFF)f();galPads(0);A=null;LO=Object.assign({},ENL);
    [warhammer,pickaxe,ratHead,aHits,playerLook,shadowE,blowPose]=ENG;for(const f of TNO)f();for(const k in SV)delete SV[k];Object.assign(SV,ENV);if(UPS.sb)SB=UPS.sb;
    for(const O of[KEEP,POOL])for(const k in O){O[k].width=O[k].height=1;delete O[k]}for(const k in PICT)letGo(k);if(WRK.w)WRK.w.terminate();WRK.w=null;if(GH.c)GH.c.width=1;for(const k of['edge','vs','fkeep'])if(GA[k]){GA[k].width=1;GA[k]=null}
    for(const[e,c,q]of HID){e.style.cssText=c;if(q===undefined)delete e.dataset.dc;else e.dataset.dc=q}$('mv')._t=null;window.OPENING=0;g=cx0;K=ENK;if(low_dpr)dprCap=Math.min(dprCap,2)},
  upGo=()=>{if(UPS.on)return;giveBack();
    start({});if(window.V3GAME)try{localStorage.removeItem('deepshift-world-opening')}catch(e){}goUp(1);room.hi='';room.say='';M.ldl=1;room.tk={L:UPW,i:-1,u:0,w:0,me:'',mt:0,D:[]};room.hen=.001;setTimeout(prebuild,900);
    // it is dark up to the first picture of the game, and what stands at the top comes in with the light
    g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#180e08';g.fillRect(0,0,cv.width,cv.height);g.restore();for(const h of[$('hud'),$('back')]){const c=h.style.cssText;h.style.transition='none';h.style.opacity=0;setTimeout(()=>{h.style.transition='opacity .35s';h.style.opacity=1;setTimeout(()=>{h.style.cssText=c},450)},180)}
    // the first thing he says down there is what he is after
    const jv=setInterval(()=>{if(scene!=='mine'||!F||TRP||SAY||TSAY||paused())return;clearInterval(jv);setTimeout(()=>{if(scene==='mine'&&!SAY&&!paused())mSay('Floor by floor, then. The cook needs this ladle before the giant wakes up!',5)},900)},200)};
