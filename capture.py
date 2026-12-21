#!/usr/bin/env python3
"""Standard capture harness for Deepshift art candidates.

Usage:  python3 tools/capture.py <candidate index.html> <output dir> [--quick]

Writes PNG screenshots plus metrics.json (movement tests, fps, page errors) into <output dir>.
--quick only takes the phone portrait shots (faster, for iteration).
"""
import sys, os, json, asyncio, traceback
from playwright.async_api import async_playwright

SRC = os.path.abspath(sys.argv[1])
OUT = os.path.abspath(sys.argv[2])
QUICK = '--quick' in sys.argv
os.makedirs(OUT, exist_ok=True)
URL = 'file://' + SRC + '?test'
FPS_JS = """()=>new Promise(res=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<3000)requestAnimationFrame(f);else res(Math.round(n/((performance.now()-t0)/1000)*10)/10)}requestAnimationFrame(f)})"""
M = {'errors': [], 'movement': {}, 'fps': {}, 'shots': []}

async def shot(pg, name, **kw):
    path = os.path.join(OUT, name)
    await pg.screenshot(path=path, **kw)
    M['shots'].append(name)

async def setx(pg, x, wait=500):
    await pg.evaluate(f"()=>{{const t=window.__t;if(t.room)t.leaveRoom();t.P.x={x};t.P.target=null;t.P.goal=null;t.snapCam()}}")
    await pg.wait_for_timeout(wait)

async def mine_setup(pg):
    await pg.evaluate("()=>window.__t.startRun(1)")
    await pg.wait_for_timeout(2800)

async def mine_rigs(pg):
    await pg.evaluate("""()=>{const F=window.__t.F,P=window.__t.P;const v=F.veins;
      if(v[0])v[0].lv=1; if(v[1]){v[1].lv=12;v[1].rich=true} if(v[2])v[2].t=1; if(v[3])v[3].t=2; if(v[4])v[4].t=3; if(v[3])v[3].lv=30;
      P.x=v[2].x-0.8;P.target=null;P.goal=null;window.__t.snapCam()}""")
    await pg.wait_for_timeout(1300)

async def phone(b):
    ctx = await b.new_context(viewport={'width': 390, 'height': 780}, device_scale_factor=2, is_mobile=True, has_touch=True)
    await ctx.add_init_script('window.__lockDpr=true')
    pg = await ctx.new_page()
    pg.on('pageerror', lambda e: M['errors'].append('phone: ' + str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(1500)
    await shot(pg, 'phone_town_spawn.png')
    cdp = await ctx.new_cdp_session(pg)
    async def te(t, x=0, y=0):
        await cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [] if t == 'touchEnd' else [{'x': x, 'y': y}]})
    px = lambda: pg.evaluate("()=>window.__t.P.x")
    mv = M['movement']
    try:
        gy = await pg.evaluate("()=>window.__t.GY"); u = await pg.evaluate("()=>window.__t.U")
        x0 = await px()
        box = await pg.evaluate("()=>{const e=document.getElementById('mvR');if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null}")
        if box:
            await te('touchStart', box['x'], box['y']); await pg.wait_for_timeout(1000); await te('touchEnd'); await pg.wait_for_timeout(200)
            x1 = await px(); mv['hold_right_button'] = {'from': round(x0, 2), 'to': round(x1, 2), 'pass': x1 - x0 > 1.5}
        else:
            x1 = x0; mv['hold_right_button'] = {'pass': False, 'note': 'no visible #mvR button'}
        await te('touchStart', 40, gy + 2.2 * u); await pg.wait_for_timeout(60); await te('touchEnd'); await pg.wait_for_timeout(1500)
        x2 = await px(); mv['tap_to_walk_left'] = {'from': round(x1, 2), 'to': round(x2, 2), 'pass': x2 < x1 - 1.2}
        await te('touchStart', 200, gy + 1.3 * u)
        for i in range(1, 8):
            await te('touchMove', 200 - i * 10, gy + 1.3 * u); await pg.wait_for_timeout(30)
        await pg.wait_for_timeout(1000); x3 = await px(); await te('touchEnd'); await pg.wait_for_timeout(300)
        mv['drag_left'] = {'from': round(x2, 2), 'to': round(x3, 2), 'pass': x3 < x2 - 1}
        mv['room_opened_by_accident'] = await pg.evaluate("()=>!!window.__t.room")
    except Exception as e:
        M['errors'].append('movement test crashed: ' + repr(e))
    await setx(pg, 9.4); await shot(pg, 'phone_town_forge.png')
    await setx(pg, 14.4); await shot(pg, 'phone_town_lift.png')
    # character close-up around the player
    try:
        cx = await pg.evaluate("()=>(window.__t.P.x-window.__t.camX)*window.__t.U")
        gy = await pg.evaluate("()=>window.__t.GY"); u = await pg.evaluate("()=>window.__t.U")
        await shot(pg, 'phone_char_closeup.png', clip={'x': max(0, cx - 1.3 * u), 'y': max(0, gy - 2.1 * u), 'width': 2.6 * u, 'height': 2.5 * u})
    except Exception as e:
        M['errors'].append('closeup failed: ' + repr(e))
    await setx(pg, 20.4); await shot(pg, 'phone_town_train.png')
    await setx(pg, 29.2); await shot(pg, 'phone_town_east.png')
    await setx(pg, 3.0); await shot(pg, 'phone_town_west.png')
    await setx(pg, 13.2, 300)
    M['fps']['phone_town'] = await pg.evaluate(FPS_JS)
    await mine_setup(pg); await shot(pg, 'phone_mine_spawn.png')
    await mine_rigs(pg); await shot(pg, 'phone_mine_rigs.png')
    M['fps']['phone_mine'] = await pg.evaluate(FPS_JS)
    try:
        await pg.evaluate("()=>{const F=window.__t.F,P=window.__t.P;P.x=F.veins[Math.min(4,F.veins.length-1)].x-0.8;window.__t.snapCam()}")
        await pg.wait_for_timeout(900); await shot(pg, 'phone_mine_far.png')
    except Exception as e:
        M['errors'].append('mine_far failed: ' + repr(e))
    if not QUICK:
        for k in ['forge','train','lift']:
            await pg.evaluate(f"()=>{{const t=window.__t;if(t.scene==='mine')t.goUp();if(t.room)t.leaveRoom();t.M.gems=60;t.enterRoom('{k}')}}")
            await pg.wait_for_timeout(700); await shot(pg, f'phone_room_{k}.png')
        for k in ['str','agi','app','end']:
            await pg.evaluate(f"()=>{{const t=window.__t;if(t.room)t.leaveRoom();t.M.unl.{k}=1;t.openMini('{k}')}}")
            await pg.wait_for_timeout(2600); await shot(pg, f'phone_mini_{k}.png')
            await pg.evaluate("()=>window.__t.exitMini()"); await pg.wait_for_timeout(300)
    await ctx.close()

async def other(b, name, vw, vh, touch):
    ctx = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2 if touch else 1, is_mobile=touch, has_touch=touch)
    await ctx.add_init_script('window.__lockDpr=true')
    pg = await ctx.new_page()
    pg.on('pageerror', lambda e: M['errors'].append(name + ': ' + str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(1400)
    await setx(pg, 11.5); await shot(pg, f'{name}_town.png')
    if name == 'desk':
        M['fps']['desk_town'] = await pg.evaluate(FPS_JS)
    await mine_setup(pg); await mine_rigs(pg); await shot(pg, f'{name}_mine.png')
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        try:
            await phone(b)
            if not QUICK:
                await other(b, 'land', 844, 390, True)
                await other(b, 'desk', 1280, 800, False)
        except Exception:
            M['errors'].append('harness crash: ' + traceback.format_exc()[-600:])
        await b.close()
    with open(os.path.join(OUT, 'metrics.json'), 'w') as f:
        json.dump(M, f, indent=1)
    mv = M['movement']
    print(json.dumps({'movement_pass': {k: v.get('pass') for k, v in mv.items() if isinstance(v, dict)},
                      'room_opened_by_accident': mv.get('room_opened_by_accident'), 'fps': M['fps'],
                      'errors': M['errors'][:5], 'shots': len(M['shots']), 'out': OUT}))

asyncio.run(main())
