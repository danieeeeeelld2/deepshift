// Is anything cut off by the edge of its own little picture?   node start/tools/edges.js [part of a name] [--url http://…/start/]
// Whoever moves in V3 is painted into a small canvas of his own (`onto`) before the light goes over it. When an arm, a ladle or a beam reaches further than that canvas, one sees a straight cut.
// This plays V3 on a clock of its own and looks at the outermost points of each of these canvases, picture after picture. Ends with ALL GOOD or the number of BAD lines.
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const ROOT=path.resolve(__dirname,'..','..'),MT={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2'};
const ar=process.argv.slice(2),ui=ar.indexOf('--url'),URL_=ui>=0?ar.splice(ui,2)[1]:null,only=ar[0]||'';let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
// which sides count (in the garden not the ones that lie at the edge of the screen). The shaft and what stands in it are cut on purpose, by the ground or by the edge of the picture
const SIDES={pm:'LRTB',pr:'LRTB',pk:'LRT',act:'LRT',cap:'LRTB',sqz:'LR',cau:'LR',shl:'LR',mou:'LR',fpo:'LR',plo:'LR'};
const KD={L:'L',R:'R',S:'strike',O:'roll'};
const RUNS=[
  ['the garden, first blows','',14,'0.4:t 1.6:t 2.8:t 3.6:d 5.2:u 6.6:t 7:t 7.4:t 8.6:d 10.4:u 11.8:t 12.4:t'],
  ['the garden, nobody touches anything','',26,''],
  ['the fall','go=fall',14.6,''],
  ['the gallery: he walks, the other one with him','go=gallery',15,'2.3:R 4.6:r 5:L 6.6:l 7:R 8:r 8.2:O 9.4:L 9.6:O 10.4:l 11:R 12.4:r 13:O'],
  ['the gallery: quick and held blows','go=gallery',16,'2.3:R 2.7:r 3.2:S 3.25:s 3.6:S 3.65:s 4.2:S 5.4:s 6.6:S 6.65:s 7:S 8.4:s 9:S 9.05:s 9.4:S 9.45:s 11:R 14:r'],
];
(async()=>{let srv=null,base=URL_;if(!base){srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MT[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);await new Promise(r=>srv.on('listening',r));base=`http://127.0.0.1:${srv.address().port}/start/`}
  const b=await chromium.launch();
  for(const [w,h] of [[390,844],[1200,700]])await Promise.all(RUNS.filter(r=>r[0].includes(only)).map(async([name,q,T,ev])=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(String(e.message)));
    await p.addInitScript(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}});await p.goto(`${base}?film&${q}`);await p.waitForFunction(()=>window.__op,null,{timeout:20000});await p.evaluate(()=>{window.__freeze=1;window.__lockDpr=1});
    await p.evaluate(async()=>{const v=__op;for(let i=0;i<400;i++){v.want();if(v.X('S.st==="gal"?galOk():S.st==="fall"?titleOk():has(0)&&has(1)'))break;await new Promise(r=>setTimeout(r,25))}v.X('if(S.st==="gal"){galNew();galGo(0);S.film=0}S.T=0')});
    const R=await p.evaluate(async({ev,T,SIDES,KD})=>{const v=__op,E=ev.split(/\s+/).filter(Boolean).map(s=>{const i=s.indexOf(':');return[+s.slice(0,i),s.slice(i+1)]}),hit={},seen={};let t=0,e=0,n=0;
      // every canvas right after it has been painted, before the light
      const look=(id,c,w,h)=>{const d=c.x;let S=SIDES[id];if(id==='act'){const q=JSON.parse(v.X('JSON.stringify([boxA(),V.cx+S.cx-SW/u/2-.1,V.cx+S.cx+SW/u/2+.1])'));if(q[0][0]<=q[1]+.001)S=S.replace('L','');if(q[0][2]>=q[2]-.001)S=S.replace('R','')}seen[id]=(seen[id]||0)+1;const L=(k,x,y,a,b)=>{const m=d.getImageData(x,y,a,b).data;let z=0;for(let i=3;i<m.length;i+=4)if(m[i]>26)z++;if(z>1){const H=hit[id+k]=hit[id+k]||{n:0,t:t.toFixed(2),max:0};H.n++;if(z>H.max){H.max=z;H.at=t.toFixed(2)}}};
        if(S.includes('L'))L('L',0,0,1,h);if(S.includes('R'))L('R',w-1,0,1,h);if(S.includes('T'))L('T',0,0,w,1);if(S.includes('B'))L('B',0,h-1,w,1)};
      window.__onto=(id,c,w,h)=>{if(SIDES[id])look(id,c,w,h)};
      while(t<T){while(e<E.length&&E[e][0]<=t){const k=E[e++][1];if(k==='t'){v.down(5,innerWidth/2,innerHeight*.5);v.tick(1/60);t+=1/60;v.lift(5)}else if(k==='d')v.down(5,innerWidth/2,innerHeight*.5);else if(k==='u')v.lift(5);else{const u=k.toUpperCase();v.X(`${k===u?'aPress':'aRel'}("${KD[u]}")`)}}
        window.__nodraw=(++n%4)?1:0;v.tick(1/60);t+=1/60;if(n%240===0)await new Promise(r=>setTimeout(r,0))}return{hit,seen}},{ev,T,SIDES,KD});
    const H=Object.entries(R.hit);say(!H.length&&!er.length&&Object.keys(R.seen).length>0,`${w}x${h}`,name,H.map(([k,a])=>`${k}: ${a.n} pictures, from ${a.t}, worst at ${a.at} (${a.max} points)`).join('; '),Object.entries(R.seen).map(([k,a])=>k+' '+a).join(' '),er[0]||'');await c.close()}));
  console.log(bad?bad+' BAD':'ALL GOOD');await b.close();if(srv)srv.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
