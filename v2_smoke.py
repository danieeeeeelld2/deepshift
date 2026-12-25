"""Smoke test for Deepshift v2 (v2/index.html).

Usage: python3 v2_smoke.py [v2/index.html] [/tmp/v2smoke]
Prints JSON; "errors" must be [].

It plays a short path through Slice A in portrait and in landscape:
a fresh save under its own key, a rig, the scripted first fight on floor 2,
the test menu's builds, the Burrow King, floor 6, the Forge, the Museum hall,
a town ask, and a reload that must keep the progress.
"""
import sys, json, os
from playwright.sync_api import sync_playwright

SRC = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'v2/index.html')
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/v2smoke'
os.makedirs(OUT, exist_ok=True)
R = {}
ALL = []


def check(r, name, ok):
    r.setdefault('checks', {})[name] = bool(ok)
    if not ok:
        ALL.append(f"{r['view']}: check failed: {name}")


with sync_playwright() as p:
    b = p.chromium.launch()
    for view, (w, h) in [('portrait', (390, 844)), ('landscape', (844, 390))]:
        ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        url = 'file://' + SRC + '?test'
        pg.goto(url)
        pg.evaluate("()=>localStorage.clear()")
        pg.goto(url)
        pg.wait_for_timeout(900)
        X = lambda c: pg.evaluate("c=>__t.X(c)", c)
        wait = pg.wait_for_timeout
        r = {'view': view}

        # a fresh save, under its own key only
        r['fresh'] = X("({coins:M.coins,deep:M.deep,gems:M.gems,scene})")
        X("save()")
        keys = pg.evaluate("()=>Object.keys(localStorage)")
        check(r, 'save key is deepshift-next only', keys == ['deepshift-next'])

        # floor 1: build a rig on the first vein
        X("startRun(1)"); wait(500)
        check(r, 'comes down in the cage', X("TRP&&TRP.lift") == 2)
        for _ in range(40):
            if not X("!!TRP"): break
            wait(100)
        check(r, 'steps out and trots to his vein', X("!TRP&&!!P.run&&P.goal===0"))
        X("P.x=F.veins[0].x-1.2;P.target=null"); pg.evaluate("()=>__t.snapCam()"); wait(300)
        X("M.coins=1e4;act('build')"); wait(200)
        check(r, 'rig built', X("M.fl[1][0][2]") >= 1)
        pg.screenshot(path=f'{OUT}/{view}_floor1.png')

        # floor 2 and the scripted first fight
        X("M.coins=1e7;nextFloor()"); wait(900)
        check(r, 'bought floor 2', X("M.deep") >= 2 and X("F.D") == 2)
        # the first creature is there when he climbs down, and comes for him by itself even if he only stands there
        for i in range(90):
            if X("!TRP&&!!curW()"): break
            wait(100)
        check(r, 'somebody lives on floor 2', X("!!curW()&&curW().tut===1"))
        for i in range(220):
            if X("!!FT"): break
            wait(100)
        check(r, 'first fight starts by itself', X("!!FT")); wait(1600)
        box = pg.evaluate("()=>{const b=document.getElementById('fst').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}")
        for i in range(6):
            pg.touchscreen.tap(box[0], box[1]); wait(260)
        pg.screenshot(path=f'{OUT}/{view}_fight.png')
        for i in range(4):
            X("FT&&!FT.end&&FT.foes.forEach(f=>{f.sh=0;if(!f.dead)aDmg(f,1e9,{big:1})})"); wait(1200)
        wait(3500)
        r['fight'] = X("({ft:!!FT,tut:M.tutF,wins:M.wins})")
        check(r, 'first fight won', not r['fight']['ft'] and r['fight']['tut'] == 1 and r['fight']['wins'] >= 1)

        # the test menu: a build, then the Burrow King
        pg.click('#tst')
        pg.click("#tmenu .btn:text-is('Kit 1')"); wait(300)
        r['kit'] = X("({w:M.wpn,pe:M.pe,bt:M.bt,belt:carried().map(r=>r.k)})")
        check(r, 'a ready kit applied', r['kit'] == {'w': 'dagger', 'pe': ['cloud', 'det'], 'bt': 'tonic', 'belt': ['toad', 'tally', 'puff']})
        pg.click('#tst')
        pg.click("#tmenu .btn:text-is('Burrow King')"); wait(1500)
        check(r, 'on floor 5', X("F&&F.D") == 5)
        X("wakeGd()"); wait(900)
        check(r, 'guardian fight starts', X("!!(FT&&FT.w.g)"))
        pg.screenshot(path=f'{OUT}/{view}_king.png')
        for i in range(10):
            if not X("!!FT"):
                break
            X("FT&&!FT.end&&FT.foes.forEach(f=>{f.sh=0;if(!f.dead)aDmg(f,1e9,{big:1})})"); wait(1500)
        wait(3000)
        r['king'] = X("({ft:!!FT,gd:M.gd,det:M.sk.includes('det')})")
        check(r, 'Burrow King beaten', not r['king']['ft'] and (r['king']['gd'] or {}).get('5', 0) >= 1)
        check(r, 'Detonate learned', r['king']['det'])
        X("M.coins=1e12;nextFloor()"); wait(900)
        check(r, 'floor 6 opens', X("F&&F.D") == 6)

        # the Forge: harder steel at the anvil
        X("goUp()"); wait(500); X("leaveRoom()"); wait(300)
        X("M.gems=Math.max(M.gems,100);enterRoom('forge')"); wait(400)
        pk = X("M.forge.steel"); X("steelBuy()"); wait(1900)
        check(r, 'Forge steel', X("M.forge.steel") == pk + 1)
        pg.screenshot(path=f'{OUT}/{view}_forge.png')
        X("leaveRoom()"); wait(300)

        # the choosing screen in the lift house: another weapon by a tap, the practice and the way back, and everything is kept
        X("enterRoom('lift')"); wait(500); X("ktKit()"); wait(700)
        check(r, 'choosing screen opens', X("!!KT.on&&KT.home!==null"))
        X("ktGive('w','hammer');ktTry()"); wait(900)
        check(r, 'practice runs', X("!!(KT.tr&&A&&A.pr&&A.foes.length===2)"))
        pg.click('#abld'); wait(500); pg.click('#wbgo'); wait(500)
        check(r, 'back in the lift house', X("!KT.home&&!KT.on&&room&&room.k==='lift'&&scene==='town'&&M.wpn==='hammer'"))
        X("leaveRoom()"); wait(300)

        # the Museum hall, full
        X("hallFill();enterHall()"); wait(900)
        check(r, 'Museum hall opens', X("scene") == 'hall')
        pg.screenshot(path=f'{OUT}/{view}_hall.png')
        X("leaveHall()"); wait(500)

        # a reload keeps everything
        before = X("({deep:M.deep,wins:M.wins,gd5:(M.gd||{})[5]||0,inv:M.inv.length,steel:M.forge.steel})")
        X("save()"); pg.reload(); wait(1200)
        after = X("({deep:M.deep,wins:M.wins,gd5:(M.gd||{})[5]||0,inv:M.inv.length,steel:M.forge.steel})")
        r['reload'] = after
        check(r, 'reload keeps progress', before == after)
        pg.screenshot(path=f'{OUT}/{view}_town.png')

        r['errors'] = errs
        ALL += [f'{view}: {e}' for e in errs]
        R[view] = r
        ctx.close()
    b.close()

R['errors'] = ALL
print(json.dumps(R, indent=1))
