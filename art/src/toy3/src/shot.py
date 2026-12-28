import sys,json,urllib.parse
from playwright.sync_api import sync_playwright
def shot(url,out,w,h,dpr=1,wait='window.ok',ms=120000,tr=False):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=dpr); g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:print('C',m.text[:400]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
        g.goto('http://localhost:8791/'+url); g.wait_for_function(wait,timeout=ms); g.wait_for_timeout(200); g.screenshot(path=out,omit_background=tr); b.close()
def heads(L,out,cols,w=320,h=330,f='t1.bin'):
    shot('v1.html?f='+f+'&n='+str(cols)+'&o='+urllib.parse.quote(json.dumps(L)),out,w*cols,h*-(-len(L)//cols))
