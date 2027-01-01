// One thing of the game and nothing else. Daniel, 26 December 2026: a link for something new holds only that; v2 once more doesn't help him.
// Nothing of the game stands here. A page under new/ calls only({...}); this fetches the newest v2, starts it with window.ONLY set (a throwaway game: nothing is read, nothing is saved),
// hides the whole interface, stops the music and whatever else goes on, and hands over to the page's own stage. So such a page always shows the thing as it is in the game today.
//   title  what stands over it (Hebrew)      line  one short line under the title
//   html, css  the page's own buttons        stage(S)  runs in the page as soon as the game stands (it is written into the new page as text: it sees nothing of the page that called it)
// S.X('js') runs in the game's own scope · S.view((w,h)=>({u,gy})) how many px a unit has and where the ground is · S.cam('js') where the picture begins, asked every frame · S.$ one element of the page
// S.walk() he walks and rolls here: the game's own two arrows and its roll button show, and its keys work
// S.mini('end',fn) one training game fills the page, with its own Done and its own card; it waits until the page says S.play(), and fn is called when he has pressed Done
// S.fight('js') a fight fills the page, with its own buttons: the js begins one (startFight({...})), and whenever it is over, won or lost, the next one begins (after window.__gap() ms, if the page sets it)
// S.scene() a whole scene fills the page: its own fingers, its own keys, the fight's buttons
// S.room() inside a house the game has its own fingers again (touches and dragging); out in the street nothing changes
// S.tap(fn) a press anywhere on the picture, instead of whatever it does in the game · S.slide(el,from,to,step,value,fn) a slider for a finger
// It needs a web server (GitHub Pages, python3 -m http.server); it does not open from file://
function only(o){
  var msg=document.getElementById('msg'),F='../world/fonts/',U='U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F',
  face=function(n,f,w){return '@font-face{font-family:'+n+';font-weight:'+w+';font-display:swap;src:url('+F+f+'-latin-'+w+'-normal.woff2) format("woff2")}@font-face{font-family:'+n+';font-weight:'+w+';font-display:swap;src:url('+F+f+'-hebrew-'+w+'-normal.woff2) format("woff2");unicode-range:'+U+'}'},
  css=face('Kar','karantina',700)+face('Rub','rubik',500)+
    'body>*:not(#game):not(#only):not(style):not(script){visibility:hidden!important;pointer-events:none!important}#game{right:auto!important;margin:0 auto;touch-action:none}'+
    '#only{position:fixed;inset:0;z-index:20;pointer-events:none;direction:rtl;text-align:center;color:#2b1c14;font:500 17px/1.3 Rub,sans-serif}'+
    '#only .top{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 14px)}#only h1{margin:0;font:700 46px/1 Kar,sans-serif}#only p{margin:2px 0 0}'+
    '#only .bot{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 18px)}#only .dark{color:#f0e2c2}'+
    '#only button{pointer-events:auto;touch-action:none}#only .sl{position:relative;width:min(330px,calc(100% - 44px));height:64px;margin:0 auto;pointer-events:auto;touch-action:none;direction:ltr;cursor:pointer}'+
    '#only .sl i{position:absolute;left:0;right:0;top:28px;height:8px;border-radius:4px;background:#1c1009;border:1.5px solid #6e5236}#only .sl b{position:absolute;top:13px;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:linear-gradient(#ffdf86,#e5a136);border:2.5px solid #1c120b}'+
    '#only .sl u{position:absolute;top:20px;width:2px;height:24px;margin-left:-1px;background:#c9ae7c}#only .sl s{position:absolute;top:56px;width:80px;margin-left:-40px;text-align:center;text-decoration:none;font-size:14px;color:#d9c39a}@media(max-height:520px){#only .top{top:8px}#only h1{font-size:34px}#only .bot{bottom:calc(env(safe-area-inset-bottom) + 6px)}}'+(o.css||''),
  kit=function(stage){
    var G=window.__t,cv=document.getElementById('game'),X=function(c){return G.X(c)},$=function(q){return document.querySelector('#only '+q)},taps=null,free=false,rooms=false,own=false;
    X('window.__calm=1;M.askNx=M.rushNext=1e18;M.rush=null;TKT=1e18;TSAY=null;SAY=null;mSay=()=>{};VOL.m=0;BATS.length=0;1');
    // the game's own fingers and keys rest: only what this page asks for happens
    ['pointerdown','pointermove','pointerup','pointercancel','click'].forEach(function(n){addEventListener(n,function(e){if(own)return;if(e.target===cv&&!(rooms&&X('!!room'))){e.stopImmediatePropagation();if(n==='pointerdown'&&taps)taps(e.clientX,e.clientY)}},true)});
    ['keydown','keyup'].forEach(function(n){addEventListener(n,function(e){if((!free||rooms&&X('!!room'))&&(!e.target.closest||!e.target.closest('#only')))e.stopImmediatePropagation()},true)});
    var S={X:X,$:$,G:G,tap:function(f){taps=f},room:function(){rooms=true},
      scene:function(){free=own=true;var l=document.createElement('style');l.textContent='body>#fui#fui#fui,#fui *,body>#mv#mv#mv,#mv *{visibility:visible!important}#mv .btn,#fui .btn{pointer-events:auto!important}';document.head.appendChild(l);X('touchUI=true;1')},
      walk:function(){free=true;X('touchUI=true;1');var m=document.getElementById('mv'),l=document.createElement('style');l.textContent='body>#mv#mv#mv,#mv *{visibility:visible!important}#mv .btn{pointer-events:auto!important}';document.head.appendChild(l);
        var at=function(){var x=cv.getBoundingClientRect();m.style.left=x.left+'px';m.style.right=innerWidth-x.right+'px'};at();addEventListener('resize',function(){setTimeout(at,0)})},
      mini:function(k,f){free=true;var l=document.createElement('style');l.textContent='body>#mg#mg#mg,#mg *{visibility:visible!important}body>#mg#mg#mg,#mg #mgc,#mg button{pointer-events:auto!important}#mg *.hide{display:none!important}';document.head.appendChild(l);window.__k=k;window.__done=f;
        X('exitMini=()=>{mg=null;$("mgres").classList.add("hide");__open();__done()};1');window.__open=function(){X('openMini(__k);mg.phase="wait";mg.tagA=0;$("mgx").style.display="none";1')};window.__open()},
      play:function(){X('mg.phase="count";mg.tagA=1;$("mgx").style.display="";1')},
      fight:function(js){free=true;var l=document.createElement('style');l.textContent='body>#fui#fui#fui,#fui *,body>#mv#mv#mv,#mv *{visibility:visible!important}#mv .btn{pointer-events:auto!important}';document.head.appendChild(l);
        X('touchUI=true;endFight=()=>{fightOff();FADE=0;CR=null;setTimeout(__next,window.__gap?window.__gap():350)};1');window.__next=function(){if(!X('!!FT'))X(js)};window.__next()},
      view:function(f){window.__view=f;X('window.__r0=resize;resize=()=>{__r0();const W=Math.min(innerWidth,Math.round(innerHeight*(innerHeight<520?1.75:.72))),v=__view(W,innerHeight);SW=W;cv.width=Math.round(SW*dpr);cv.style.width=W+"px";cv.style.left=Math.round((innerWidth-W)/2)+"px";U=v.u;GY=Math.round(v.gy);VW=SW/U;npat=null;artResize();OLW=Math.min(3.4,U*.022)};resize();1');
        addEventListener('resize',function(){X('resize();1')})},
      cam:function(c){window.__cam=c;var t=function(){window.__camX=X(window.__cam);requestAnimationFrame(t)};t()},
      slide:function(el,a,b,st,v,f){var k=el.querySelector('b'),W=function(){return el.getBoundingClientRect()},put=function(n){v=Math.max(a,Math.min(b,Math.round(n/st)*st));k.style.left=(v-a)/(b-a)*100+'%';f(v)},on=null,at=function(e){var r=W();put(a+(b-a)*(e.clientX-r.left)/r.width)};
        el.addEventListener('pointerdown',function(e){on=e.pointerId;at(e)});addEventListener('pointermove',function(e){if(e.pointerId===on)at(e)});['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(e){if(e.pointerId===on)on=null})});put(v);return put}};
    stage(S)};
  function load(){msg.textContent='';
    fetch('../../v2/index.html',{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(s){
      var put=function(a,b){if(s.indexOf(a)<0)throw 'missing: '+a;s=s.replace(a,function(){return b})},sc=function(t){return '<script>'+t+'<\/script>'};
      put('<head>','<head><base href="../../v2/">'+sc('window.ONLY=1'));
      put('<title>Deepshift v2</title>','<title>'+o.title+'</title>');
      put('<link rel="manifest" href="manifest.webmanifest">','');
      var i=s.lastIndexOf('</body>');
      s=s.slice(0,i)+'<style>'+css+'</style><div id="only"><div class="top"><h1>'+o.title+'</h1><p>'+(o.line||'')+'</p></div>'+(o.html||'')+'</div>'+sc('('+kit+')('+o.stage+')')+s.slice(i);
      document.open();document.write(s);document.close();
    }).catch(function(e){console.error(e);msg.textContent='לא נטען. לחץ כדי לנסות שוב.';document.onclick=function(){document.onclick=null;load()}});
  }
  load();
}
