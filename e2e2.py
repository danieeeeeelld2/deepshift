import sys, json, os
from playwright.sync_api import sync_playwright
SRC=os.path.abspath(sys.argv[1]); OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/e2e2'; os.makedirs(OUT,exist_ok=True)
R={}
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True)
    pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    url='file://'+SRC+'?test'; pg.goto(url); pg.evaluate("()=>localStorage.clear()"); pg.goto(url); pg.wait_for_timeout(900)
    ev=pg.evaluate
    R['fresh']=ev("()=>({coins:__t.M.coins,deep:__t.M.deep,scene:__t.scene})")
    ev("()=>__t.startRun(1)"); pg.wait_for_timeout(1200)
    ev("()=>{const F=__t.F;__t.P.x=F.veins[0].x-.8;__t.snapCam()}"); pg.wait_for_timeout(900)
    c0=ev("()=>__t.M.coins"); ev("()=>__t.act('build')"); pg.wait_for_timeout(200)
    R['build']={'lv':ev("()=>__t.M.fl[1][0][2]"),'spent':round(c0-ev("()=>__t.M.coins"),1)}
    pg.screenshot(path=OUT+'/mine1.png')
    r=ev("()=>__t.allRate"); c1=ev("()=>__t.M.coins"); pg.wait_for_timeout(2000); R['idle_mine']={'rate':r,'gain2s':round(ev("()=>__t.M.coins")-c1,2)}
    ev("()=>__t.goUp()"); pg.wait_for_timeout(300); c2=ev("()=>__t.M.coins"); pg.wait_for_timeout(1500)
    R['idle_town']={'scene':ev("()=>__t.scene"),'gain':round(ev("()=>__t.M.coins")-c2,2)}
    ev("()=>{__t.M.coins=1e6;__t.startRun(1)}"); pg.wait_for_timeout(600); g0=ev("()=>__t.M.gems")
    R['buy2']={'ok':ev("()=>__t.nextFloor()"),'deep':ev("()=>__t.M.deep"),'floor':ev("()=>__t.F.D"),'gems_gained':ev("()=>__t.M.gems")-g0}
    ev("()=>{__t.M.deep=4;__t.M.coins=1e12;__t.goUp();__t.startRun(4)}"); pg.wait_for_timeout(600)
    R['gate5_blocked']=not ev("()=>__t.nextFloor()")
    ev("()=>{__t.M.mx.lv=3;__t.M.st.str.lv=2}"); R['gate5_open']=ev("()=>__t.nextFloor()") and ev("()=>__t.F.D")==5
    ev("()=>{__t.M.deep=9;__t.goUp();__t.startRun(9);__t.M.mx.lv=6;__t.M.st.agi.lv=2;__t.M.gems=0}"); pg.wait_for_timeout(500)
    R['gate10']={'req':ev("()=>__t.floorGate(10)"),'blocked_no_gems':not ev("()=>__t.nextFloor()")}
    ev("()=>{__t.M.gems=500}"); g1=500; ok=ev("()=>__t.nextFloor()"); R['gate10']['open_with_gems']=ok; R['gate10']['gems_after']=ev("()=>__t.M.gems")
    # walk right to the shaft on an owned floor -> descend; walk to lift -> up
    ev("()=>{__t.goUp();__t.startRun(3)}"); pg.wait_for_timeout(500)
    ev("()=>{const F=__t.F;__t.P.x=F.gate.x-2;__t.snapCam()}"); pg.wait_for_timeout(300)
    gx=ev("()=>(__t.F.gate.x-__t.camX)*__t.U"); gy=ev("()=>__t.GY-1.0*__t.U"); pg.screenshot(path=OUT+'/gate.png')
    pg.touchscreen.tap(gx,gy); pg.wait_for_timeout(2500); R['tap_shaft_descends']=ev("()=>__t.F&&__t.F.D")
    ev("()=>{__t.P.x=3;__t.snapCam()}"); pg.wait_for_timeout(300)
    lx=ev("()=>(__t.F.lift.x-__t.camX)*__t.U"); pg.touchscreen.tap(max(5,lx),ev("()=>__t.GY-1.5*__t.U")); pg.wait_for_timeout(2500)
    R['tap_lift_goes_up']=ev("()=>__t.scene")
    ev("()=>__t.enterRoom('lift')"); pg.wait_for_timeout(400); pg.screenshot(path=OUT+'/liftroom.png'); pg.keyboard.press('3'); pg.wait_for_timeout(1600)
    R['liftroom_deepest']=ev("()=>__t.F&&__t.F.D")
    ev("()=>{__t.goUp();__t.enterRoom('train')}"); pg.wait_for_timeout(400); pg.keyboard.press('1'); pg.wait_for_timeout(300)
    R['mini_open']=ev("()=>!!__t.mg"); pg.touchscreen.tap(195,450); pg.wait_for_timeout(300)
    x0=ev("()=>__t.M.st.str.xp+__t.M.st.str.lv*1000")
    for i in range(30): pg.keyboard.press(' '); pg.wait_for_timeout(110)
    pg.screenshot(path=OUT+'/mini.png')
    R['mini_xp_live']=ev("()=>__t.M.st.str.xp+__t.M.st.str.lv*1000")!=x0
    pg.wait_for_timeout(1000); R['mini_still_running_after_long']=ev("()=>!!__t.mg")
    pg.click('#mgx'); pg.wait_for_timeout(300); R['mini_exit']={'mg':ev("()=>!!__t.mg"),'room':ev("()=>__t.room&&__t.room.k")}
    ev("()=>{__t.leaveRoom();__t.M.lastT=Date.now()-3600e3;localStorage.setItem('deepshift-v3',JSON.stringify({M:__t.M,scene:'town',fD:0,px:13}))}")
    cb=ev("()=>__t.M.coins"); pg.goto(url); pg.wait_for_timeout(1200)
    R['reload']={'deep':ev("()=>__t.M.deep"),'offline_gain':ev("()=>__t.M.coins")>cb,'toast':ev("()=>document.getElementById('toast').textContent")}
    pg.screenshot(path=OUT+'/town.png')
    R['errors']=errs; b.close()
print(json.dumps(R))
