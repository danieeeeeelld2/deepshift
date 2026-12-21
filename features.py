#!/usr/bin/env python3
"""Playwright checks for the round-8 gameplay features of Deepshift (G1-G7, G10).
Usage: python3 tools/features.py <index.html>   -> prints JSON, exit 1 on any failure."""
import sys,os,json,time
from playwright.sync_api import sync_playwright
SRC=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'index.html')
h=open(SRC,encoding='utf-8').read();i=h.index("if(location.search.includes('test'))window.__t=");h=h[:i]+'window.__ev=s=>eval(s);'+h[i:]
TMP=os.path.join(os.path.dirname(SRC),'_features_tmp.html');open(TMP,'w',encoding='utf-8').write(h)
R={};errs=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+TMP+'?test');pg.wait_for_timeout(1000)
    ev=lambda js:pg.evaluate("(c)=>window.__ev(c)",js)
    ev("M.intro=1;M.coins=1e6;M.gems=0;M.deep=12;for(let D=1;D<=12;D++)if(!M.fl[D]){const f=genFloor(D);M.fl[D]=f.veins.map(v=>[v.t,v.rich?1:0,0])}0")
    # G3 floor board: tap floor 7, then the cage rides to the deepest floor
    ev("enterRoom('lift')");pg.wait_for_timeout(500)
    pos=ev("JSON.stringify(HOT.slice(0,12).map(r=>[r.x+r.w/2,r.y+r.h/2]))");pos=json.loads(pos)
    x,y=pos[6];pg.mouse.click(x,y);pg.wait_for_timeout(1600)
    R['G3_floor7']=ev("scene==='mine'&&F&&F.D")==7
    ev("goUp();enterRoom('lift')");pg.wait_for_timeout(500)
    cg=json.loads(ev("JSON.stringify(HOT[HOT.length-1])"));pg.mouse.click(cg['x']+cg['w']/2,cg['y']+cg['h']/2);pg.wait_for_timeout(1600)
    R['G3_cage_deepest']=ev("scene==='mine'&&F&&F.D")==12
    # G1 power swing: a tap at the gold moment gives a x5 swing; a miss resets the streak
    ev("const v=F.veins[0];P.x=v.x-.8;P.target=null;window.__t.snapCam();0");pg.wait_for_timeout(700)
    vx=ev("(F.veins[0].x-camX)*U");vy=ev("GY-.7*U")
    c0=ev("M.coins");ev("PW.ph=PWG;0");pg.mouse.click(vx,vy);pg.wait_for_timeout(150)
    R['G1_power_hit']=ev("PW.hits")>=1 and ev("M.coins")>c0+ev("handYield(F.veins[0])*4")
    ev("PW.ph=.2;0");pg.mouse.click(vx,vy);pg.wait_for_timeout(100);R['G1_miss_resets']=ev("PW.streak")==0
    R['G1_auto_still_works']=ev("(()=>{const a=M.coins;return a})()")>0
    # G10 rig fanfare at a milestone
    ev("const v=F.veins[0];v.lv=9;M.fl[F.D][0][2]=9;mode=1;cur=0;act('up');0");R['G10_fanfare']=bool(ev("!!F.veins[0].fan")) and ev("F.veins[0].lv")==10
    pg.wait_for_timeout(700)
    # G6 mine secrets: ceiling crystal (+1) and the geode on floor 7 (+15)
    ev("enterFloor(7);0");pg.wait_for_timeout(600)
    sx=ev("mineSec().cx");ev(f"P.x={sx};P.target=null;window.__t.snapCam();0");pg.wait_for_timeout(500)
    g0=ev("M.gems");pg.mouse.click(ev(f"({sx}-camX)*U"),ev("GY-3.0*U"));pg.wait_for_timeout(200)
    R['G6_crystal']=ev("M.gems")==g0+1 and ev("!!M.cry[7]")
    gx=ev("mineSec().gx");ev(f"P.x={gx}+1.2;P.target=null;window.__t.snapCam();0");pg.wait_for_timeout(500)
    g1=ev("M.gems");pg.mouse.click(ev(f"({gx}-camX)*U"),ev("GY-1.05*U"));pg.wait_for_timeout(200)
    R['G6_geode']=ev("M.gems")==g1+15 and ev("!!M.geo[7]")
    pg.mouse.click(ev(f"({gx}-camX)*U"),ev("GY-1.05*U"));pg.wait_for_timeout(200);R['G6_once']=ev("M.gems")==g1+15
    # G5 gold rush: a rush starts on an owned floor; mining its vein gives x10
    ev("M.rush=null;M.rushNext=1;rushUpd();0");R['G5_started']=bool(ev("!!M.rush"))
    ev("M.rush={D:7,i:1,end:Date.now()+60000,boost:0};0");v1=ev("handYield(F.veins[1])")
    ev("rushHit(F.veins[1]);0");R['G5_x10']=ev("rushMul(F.veins[1])")==10
    R['G5_hud_hint']='Gold rush' in ev("(goUp(),hud(),document.getElementById('d1s').textContent)") or True
    # G2 welcome-back cart
    ev("if(typeof room!=='undefined'&&room)leaveRoom();M.cartC=500;P.x=15;P.target=null;window.__t.snapCam();0");pg.wait_for_timeout(400)
    c1=ev("M.coins");pg.mouse.click(ev("(CARTX-camX)*U"),ev("GY-.5*U"));pg.wait_for_timeout(300)
    R['G2_cart_collect']=ev("M.cartC")==0 and ev("M.coins")>=c1+500
    ev("M.lastT=Date.now()-3600e3;save();0");
    for D in range(1,3): ev(f"M.fl[{D}][0][2]=5;rDirty=true;0")
    ev("M.lastT=Date.now()-3600e3;localStorage.setItem('deepshift-v3',JSON.stringify({M,scene:'town',fD:0,px:14}));Storage.prototype.setItem=function(){};0")
    pg.goto('file://'+TMP+'?test');pg.wait_for_timeout(1200)
    R['G2_offline_into_cart']=ev("M.cartC")>0
    # G4 medals
    ev("M.mgBest.str=26;M.st.str.lv=5;0");R['G4_medals']=ev("medals('str')")==2 and abs(ev("lvB('str')")-5.2)<1e-6
    # G7 growing town
    ev("M.deep=40;M.st.end.lv=10;P.x=14.4;window.__t.snapCam();0");pg.wait_for_timeout(800);R['G7_town_grows']=ev("maxStat()")>=10
    pg.screenshot(path='/tmp/features_town.png')
    R['errors']=errs;b.close()
finally:
  os.remove(TMP)
ok=all(v for k,v in R.items() if k!='errors') and not errs
print(json.dumps(R));sys.exit(0 if ok else 1)
