"""Usage: python3 bases.py <index.html> <out.png>
Crops the bottom of every town building at phone size (390x844, dpr 3), player hidden, camera centred on each building.
Writes one contact sheet (7 rows) plus individual crops next to it (<out>_<key>.png)."""
from playwright.sync_api import sync_playwright
import sys, os
from PIL import Image
src=os.path.abspath(sys.argv[1]);out=sys.argv[2]
B=[('vault',3.6),('forge',8.6),('lift',14.4),('train',20.4),('museum',25.6),('altar',29.0),('mole',32.3)]
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
    ctx.add_init_script('window.__lockDpr=1;window.__hideP=1')
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('file://'+src+'?test');pg.wait_for_timeout(1000)
    crops=[]
    for k,x in B:
        pg.evaluate(f"()=>{{const VW=innerWidth/__t.U;window.__camX={x}-VW/2;__t.P.x={x}+3}}");pg.wait_for_timeout(350)
        pg.screenshot(path='/tmp/_b.png');gy=pg.evaluate("()=>__t.GY");im=Image.open('/tmp/_b.png').convert('RGB')
        y0=int((gy-170)*3);y1=int((gy+70)*3);c=im.crop((0,y0,1170,y1));c.save(out.replace('.png',f'_{k}.png'));crops.append(c)
    b.close()
w,h=crops[0].size;S=Image.new('RGB',(w,h*len(crops)),'white')
for i,c in enumerate(crops):S.paste(c,(0,i*h))
S.resize((w//2,h*len(crops)//2)).save(out);print('ok',out,errs)
