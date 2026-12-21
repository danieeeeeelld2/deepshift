# usage: minez.py html out.png [js-before-shot] [wait_ms]
from playwright.sync_api import sync_playwright
import sys
src,out=sys.argv[1],sys.argv[2];js=sys.argv[3] if len(sys.argv)>3 else '';wt=int(sys.argv[4]) if len(sys.argv)>4 else 300
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
    ctx.add_init_script('window.__lockDpr=1')
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('file://'+src+'?test');pg.wait_for_timeout(900)
    pg.evaluate("()=>{__t.startRun(1);__t.P.x=__t.F.lift.x+2.2;__t.snapCam()}");pg.wait_for_timeout(500)
    if js:pg.evaluate(js)
    pg.wait_for_timeout(wt)
    gy,U=pg.evaluate("()=>[__t.GY,__t.U]");pg.screenshot(path=out+'.raw.png')
    from PIL import Image
    Image.open(out+'.raw.png').convert('RGB').crop((0,int((gy-5*U)*3),1170,int((gy+.5*U)*3))).save(out)
    print('errs',errs)
    b.close()
