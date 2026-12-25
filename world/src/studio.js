// node studio.js <out prefix> <paint file or name=picture.png …> -- names… : as studio.js, but pictures can be loaded (W1.img.name) and what was painted stays in W1.kept, so that a bigger picture can be put together from it
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const A=process.argv.slice(2),out=A.shift(),i=A.indexOf('--'),files=i<0?A:A.slice(0,i),names=i<0?[]:A.slice(i+1);
  const br=await chromium.launch(),p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
  p.on('pageerror',e=>console.log('PAGE',e.message));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('W1'))console.log(m.text())});
  await p.goto('file://'+require('path').resolve(__dirname,'../../v2/index.html')+'?test');await p.waitForFunction(()=>window.__t&&document.fonts.status==='loaded');await p.waitForTimeout(400);
  await p.evaluate(()=>{window.__freeze=1;window.__calm=1;window.__lockDpr=1});
  for(const f of files){if(f.includes('=')){const [n,q]=f.split('=');await p.evaluate(async([n,b])=>{const m=new Image();m.src='data:image/png;base64,'+b;await m.decode();(W1.img=W1.img||{})[n]=m},[n,fs.readFileSync(q).toString('base64')])}else await p.evaluate(c=>{__t.X(c);return 1},fs.readFileSync(f,'utf8'))}
  const list=await p.evaluate(()=>Object.keys(W1.pics)),todo=names.length?names.flatMap(q=>q.endsWith('*')?list.filter(n=>n.startsWith(q.slice(0,-1))):[q]):list;
  for(const n of todo){const t=Date.now();try{const [b,w,h]=await p.evaluate(async n=>W1.render(n),n);fs.writeFileSync(out+n+'.png',Buffer.from(b,'base64'));console.log(n,w+'x'+h,((Date.now()-t)/1000).toFixed(1)+'s')}catch(e){console.log('BAD',n,e.message.split('\n').slice(0,4).join(' | '))}}
  await br.close()})();
