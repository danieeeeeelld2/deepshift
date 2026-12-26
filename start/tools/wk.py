#!/usr/bin/python3
"""Deepshift Start in WebKit, the engine of iPhone Safari:  python3 start/tools/wk.py [folder for the pictures] [--url http://.../start/]

There is no iPhone here, but its browser draws the way this engine does. Something that every other browser forgives can be missing there: the garden once had no ground, because a piece cut out of a bitmap
reached a thousandth of a point beyond its edge. This opens the garden, the fall, the gallery and the great view, lets each run for some seconds, looks whether every picture that is kept has something in it,
and saves what is on the screen. LOOK AT THE PICTURES: the numbers only say that nothing is empty.
Needs: apt-get install gir1.2-webkit2-4.1 xvfb ffmpeg (it looks by itself for the python they belong to). Less than a minute. Ends with ALL GOOD or the number of BAD lines."""
import sys, os, subprocess, json, time, tempfile
W, H, D = 390, 664, 2
PLACES = [('garden', '?t', 4200, '__op.down(1);setTimeout(()=>__op.lift(1),900)', 1900), ('fall', '?go=fall', 6500, '1', 200), ('gallery', '?go=gallery', 9500, '1', 200), ('view', '?go=lift', 24000, '1', 200)]
LOOK = r"""__op.X(`(()=>{const has=c=>{const t=document.createElement('canvas');t.width=t.height=8;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,8,8);return x.getImageData(0,0,8,8).data.some((v,i)=>i%4===3&&v)},E=[],L=[];
for(const k in KEEP)if(KEEP[k].pic&&KEEP[k].width>1){L.push(k);if(!has(KEEP[k]))E.push(k)}for(const k in PICT)if(PICT[k].ok){L.push(k);if(!has(PICT[k].im))E.push(k)}
if(S.st==='gal')for(const[k,c]of[['the heap',GH.c],['the frame of rock',GA.fkeep&&(GA.fkeep.c||GA.fkeep)],['the view behind the wall',GA.vs&&(GA.vs.c||GA.vs)]])if(c&&c.width>1){L.push(k);if(!has(c))E.push(k)}
return JSON.stringify({n:L.length,empty:E,worker:!!WRK.w&&!!WRK.ok,where:S.st+(S.st==='gal'?' '+GA.ph:''),dpr})})()`)"""


def inside(url, out, wait, js, after):
    import gi
    gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
    from gi.repository import Gtk, WebKit2, GLib
    win = Gtk.Window(); win.set_decorated(False); win.set_default_size(W, H)
    um = WebKit2.UserContentManager()
    um.add_script(WebKit2.UserScript.new("window.__er=[];addEventListener('error',e=>__er.push(e.message));addEventListener('unhandledrejection',e=>__er.push(String(e.reason)))", WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
    v = WebKit2.WebView(web_context=WebKit2.WebContext.new_ephemeral(), user_content_manager=um)
    v.get_settings().set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1')
    win.add(v); win.show_all(); win.move(0, 0); v.load_uri(url)

    def ev(code, then):
        def done(w, r):
            try: x = v.evaluate_javascript_finish(r).to_string()
            except Exception as e: x = json.dumps({'broken': str(e)[:300]})
            then(x)
        v.evaluate_javascript(code, -1, None, None, None, done)

    def shot(_):
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'x11grab', '-video_size', f'{W*D}x{H*D}', '-i', os.environ['DISPLAY'], '-frames:v', '1', out])
        ev(LOOK, lambda a: ev('JSON.stringify(window.__er)', lambda b: (print(a + '\t' + b, flush=True), Gtk.main_quit())))
    GLib.timeout_add(wait, lambda: (ev(js + ';1', lambda _: GLib.timeout_add(after, lambda: (shot(0), False)[1])), False)[1])
    GLib.timeout_add_seconds(55, Gtk.main_quit); Gtk.main()


if len(sys.argv) > 1 and sys.argv[1] == '--inside':
    inside(sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5], int(sys.argv[6])); sys.exit()
a = sys.argv[1:]; url = None
if '--url' in a: i = a.index('--url'); url = a[i + 1]; del a[i:i + 2]
folder = os.path.abspath(a[0] if a else tempfile.mkdtemp(prefix='start_wk_')); os.makedirs(folder, exist_ok=True); srv = None
if not url:
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8898', '--bind', '127.0.0.1', '-d', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8); url = 'http://127.0.0.1:8898/start/'
PY = next((p for p in (sys.executable, '/usr/bin/python3.12', '/usr/bin/python3', '/usr/bin/python3.13', '/usr/bin/python3.11') if os.path.exists(p) and not subprocess.run([p, '-c', 'import gi'], stderr=subprocess.DEVNULL).returncode), None)
if not PY: sys.exit('no python with gi: apt-get install gir1.2-webkit2-4.1 python3-gi')
run = []; bad = 0
for i, (name, q, wait, js, after) in enumerate(PLACES):
    d = ':%d' % (600 + os.getpid() % 300 + i); x = subprocess.Popen(['Xvfb', d, '-screen', '0', f'{W*D}x{H*D}x24', '-nolisten', 'tcp'], stderr=subprocess.DEVNULL); time.sleep(.6)
    env = dict(os.environ, DISPLAY=d, GDK_SCALE=str(D), GDK_BACKEND='x11', LIBGL_ALWAYS_SOFTWARE='1', WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1', WEBKIT_DISABLE_DMABUF_RENDERER='1', NO_AT_BRIDGE='1')
    run.append((name, x, subprocess.Popen([PY, os.path.abspath(__file__), '--inside', url + q, os.path.join(folder, name + '.png'), str(wait), js, str(after)], env=env, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)))
for name, x, p in run:
    o = p.communicate()[0].strip(); x.terminate()
    try: r, e = [json.loads(v) for v in o.split('\n')[-1].split('\t')]
    except Exception: r, e = {'broken': 'no answer'}, []
    ok = not e and not r.get('broken') and not r.get('empty') and r.get('n', 0) > 0; bad += not ok
    print('ok ' if ok else 'BAD', name.ljust(8), r.get('broken') or f"{r['where']}: {r['n']} pictures, empty: {', '.join(r['empty']) or 'none'}, unpacked by the worker: {'yes' if r['worker'] else 'no'}, sharpness {r['dpr']}", 'errors: ' + '; '.join(e)[:300] if e else '')
if srv: srv.terminate()
print('pictures in', folder); print(f'{bad} BAD' if bad else 'ALL GOOD'); sys.exit(1 if bad else 0)
