import subprocess,json,math
from playwright.sync_api import sync_playwright
from PIL import Image
r=subprocess.run(['node','-e','const m=require("/home/claude/fls3/icons.js");console.log(JSON.stringify({k:Object.keys(m.I),I:m.I,D:m.DEFS}))'],capture_output=True,text=True); 
assert r.returncode==0,r.stderr
m=json.loads(r.stdout); ks=m['k']; n=len(ks); cols=10; rows=math.ceil(n/cols); C=56
html='<!doctype html><meta charset=utf-8><style>body{margin:0;background:transparent;font-family:Mitr}#s{display:grid;grid-template-columns:repeat(%d,%dpx)}#s>svg{display:block}</style>%s<div id=s>'%(cols,C,m['D'])+''.join(f'<svg viewBox="-4 -4 56 56" width="{C}" height="{C}">{m["I"][k]}</svg>' for k in ks)+'</div>'
open('/home/claude/fls3/build/icons.html','w').write(html)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':cols*C,'height':rows*C},device_scale_factor=2.5)
    pg.goto('file:///home/claude/fls3/build/icons.html'); pg.evaluate("document.fonts.load('600 19px Mitr')"); pg.wait_for_timeout(600)
    pg.screenshot(path='/tmp/w/icons.png',omit_background=True)
    b.close()
i=Image.open('/tmp/w/icons.png'); print(n,rows,i.size)
i.save('/home/claude/fls3/out/ui.webp',quality=88,method=6,alpha_quality=92)
import os; print(os.path.getsize('/home/claude/fls3/out/ui.webp'))
json.dump({'k':ks,'cols':cols,'rows':rows},open('/home/claude/fls3/out/ui.json','w'))
bg=Image.new('RGBA',i.size,(236,232,255,255)); bg.alpha_composite(i); bg.convert('RGB').save('/tmp/w/icons_v.png')
