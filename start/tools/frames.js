// Every single picture of the opening (Daniel, 30 December 2026: "ואתה תעבור על כל ממש פריים, לראות שהכל נראה שם הגיוני").
//   node start/tools/frames.js <out folder> <garden|fall|gallery> <WxH> <dpr> "<presses>" <from s> <to s>
// 60 pictures a second, 000123.jpg = moment 123/60; log.txt says for each picture what is going on, err.txt what went wrong. In the garden somebody plays by himself.
// Presses: S/s the big blow goes down/is let go, L/l and R/r the arrows, O/o the roll. The usual way through the gallery, with the bell at the end:
//   "5.5:S 5.55:s 5.9:S 5.95:s 6.3:S 6.35:s 6.7:S 6.75:s 7.1:S 7.15:s 7.5:S 7.55:s 7.9:S 7.95:s 25.4:R 27.3:r" (0 to 44 s; the garden 0 to 46, the fall 0 to 16)
// Then: python3 start/tools/frames.py sheet|jump|light|near <folder> …  Nothing else may run beside a film.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=process.env.ROOT||path.join(__dirname,'../..'),MT={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2'};
(async()=>{const srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MT[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);await new Promise(r=>srv.on('listening',r));
const [out,what,wh,dpr,ev,t0,t1]=process.argv.slice(2),[w,h]=wh.split('x').map(Number);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch(),c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+dpr}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,500)));
await p.addInitScript(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}});
await p.goto(`http://127.0.0.1:${srv.address().port}/start/?film${what==='garden'?'':'&go='+what}`);await p.waitForFunction(()=>window.__op,null,{timeout:20000});await p.evaluate(()=>{window.__freeze=1;window.__lockDpr=1;window.__log=[]});
if(what==='garden')await p.evaluate(async()=>{const v=__op;for(let i=0;i<400;i++){v.tick(0);if(['sky_','land_'].every(k=>v.PICT[k+v.V.nm+'_1']?.ok)&&v.PICT.tree_1?.ok&&v.PICT.pick_1?.ok)break;await new Promise(r=>setTimeout(r,25))}for(let k=0;k<5;k++){v.S.day=k;v.want();for(let i=0;i<200;i++){v.want();if(['sky_','land_'].every(q=>v.PICT[q+v.V.nm+'_'+(k+1)]?.ok)&&(k<4||['earth_'+v.V.nm,'shaft_d','shaft_l'].every(q=>v.PICT[q]?.ok||v.KEEP[q])))break;await new Promise(r=>setTimeout(r,25))}}v.reset();v.S.T=0});
else await p.evaluate(async()=>{const v=__op;for(let i=0;i<400;i++){v.want();if(v.X('galOk()&&(S.st!=="fall"||titleOk())'))break;await new Promise(r=>setTimeout(r,25))}v.X('if(S.st==="gal"){galNew();galGo(0);S.film=0}S.T=0')});
await p.evaluate(()=>{const st=document.createElement('style');st.textContent='#fui>*{animation:none!important}';document.head.appendChild(st);
  const KD={L:'L',R:'R',S:'strike',O:'roll'};let held=0,wait=0;window.__fr=0;
  // one tick; in the garden a player who holds his blows back and lets go, as most people do
  window.__one=(E,auto)=>{const v=__op,t=window.__fr/60;while(E.length&&E[0][0]<=t){const k=E.shift()[1],u=k.toUpperCase();v.X(`${k===u?'aPress':'aRel'}("${KD[u]}")`)}
    if(auto){const s=v.X('[S.st,S.idle||0,BL?1:0,S.n]');if(held){held-=1/60;if(held<=0){held=0;v.lift(1);wait=.35}}else if((wait-=1/60)<=0){if((s[0]==='drive'&&s[1]>.55||s[0]==='tower'&&v.X('S.t')>1.2)&&!s[2]){v.down(1);held=s[0]==='tower'?1.35:s[3]%2?.95:.5}else if(s[0]==='knock'&&v.X('S.t')>.5){v.down(1);held=.07;wait=.3}}}
    v.tick(1/60);window.__fr++}});
const E=(ev||'').split(/\s+/).filter(Boolean).map(s=>{const i=s.indexOf(':');return[+s.slice(0,i),s.slice(i+1)]}).sort((a,b)=>a[0]-b[0]),auto=what==='garden',A=Math.round(t0*60),B=Math.round(t1*60),log=[];
await p.evaluate(({E,auto,A})=>{window.__E=E;for(let i=0;i<A;i++){window.__nodraw=i%10?1:0;__one(__E,auto)}window.__nodraw=0},{E,auto,A});
const cd=await c.newCDPSession(p);
for(let i=A;i<B;i++){const s=await p.evaluate(auto=>{__one(__E,auto);return __op.X('S.st==="gal"?["gal",GA.ph,GA.lp||"","x"+(A?A.p.x:0).toFixed(2),"cx"+(GA.cx||0).toFixed(3),"z"+(GA.z||0).toFixed(3),"LF"+(typeof LF!=="undefined"&&LF?LF.ph:"")].join(" "):S.st==="fall"?["fall",TT.ph,TT.t.toFixed(2),"x"+ME.x.toFixed(3),"y"+ME.y.toFixed(3),"r"+(ME.rot||0).toFixed(2)].join(" "):[S.st,S.way,S.t.toFixed(2),"n"+S.n,"h"+PO.h.toFixed(2),"x"+ME.x.toFixed(3),"y"+ME.y.toFixed(3)].join(" ")')},auto);
  const r=await cd.send('Page.captureScreenshot',{format:'jpeg',quality:82,optimizeForSpeed:true});fs.writeFileSync(`${out}/${String(i).padStart(6,'0')}.jpg`,Buffer.from(r.data,'base64'));log.push(i+' '+s);if(auto&&/^(fall|gal)/.test(s)&&i>A+30)break}
fs.writeFileSync(out+'/log.txt',log.join('\n'));fs.writeFileSync(out+'/err.txt',errs.join('\n'));console.log(what,A,'..',log.length,'pictures, errors',errs.length);await b.close();srv.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
