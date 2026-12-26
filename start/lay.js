// The opening laid into the newest v2, right where the game would begin. Two pages begin with it and both use this one function: start/index.html (every time it is opened) and v3/index.html (only the first time).
// s: the text of v2/index.html; o.name the page's name, o.dir its folder beside v2/, o.head the lines that stand first in the page, o.op the text of start/opening.js (absent: the game begins at once).
// It looks for a few exact lines of v2 and throws 'missing: …' when one of them is gone.
window.dsPage=function(s,o){
  var put=function(x,b){var i=typeof x==='string'?s.indexOf(x):s.search(x);if(i<0)throw 'missing: '+x;s=s.replace(x,typeof b==='string'?function(){return b}:b)};
  put('<head>','<head><base href="../v2/"><script>'+o.head+'<\/script>');
  put('<title>Deepshift v2</title>','<title>'+o.name+'</title>');
  put('href="manifest.webmanifest"','href="../'+o.dir+'/manifest.webmanifest"');
  put('content="Deepshift v2"','content="'+o.name+'"');
  if(!o.op)return s;
  // the opening has sounds of its own; the game's come while he is down there (OPS: the game's file, see 8_up.js)
  put(/s\.src='(sfx\.js\?v=\d+)'/,function(m,f){return "window.OPS='"+f+"';s.src='../start/sfx.js?v=6'"});
  put("addEventListener('resize',resize);\n","addEventListener('resize',()=>{if(!window.OPENING)resize()});\n");
  put("setTimeout(prebuild,700);addEventListener('resize',()=>setTimeout(prebuild,400));","addEventListener('resize',()=>{if(!window.OPENING)setTimeout(prebuild,400)});");
  put('window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});',o.op);
  return s};
