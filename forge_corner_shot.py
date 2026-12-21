from playwright.sync_api import sync_playwright
import sys
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
    ctx.add_init_script('window.__lockDpr=1;window.__hideP=1')
    pg=ctx.new_page();pg.goto('file://'+sys.argv[1]+'?test');pg.wait_for_timeout(900)
    pg.evaluate("()=>{window.__camX=6.4-innerWidth/__t.U/2;__t.P.x=20}");pg.wait_for_timeout(400)
    gy,U=pg.evaluate("()=>[__t.GY,__t.U]");pg.screenshot(path='/tmp/fc.png')
    Image.open('/tmp/fc.png').convert('RGB').crop((0,int((gy-4.2*U)*3),1170,int((gy+.4*U)*3))).save(sys.argv[2])
    b.close()
