import base64,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image; import io
L='stadium train park garden memorial nursery home office ward press school party show beach'.split(); o='/home/claude/h3d/web3/bg'; os.makedirs(o,exist_ok=True); T=0
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.goto('file:///home/claude/h3d/bg/paint.html'); S=Image.new('RGB',(14*180,480))
    for i,n in enumerate(L):
        for k in(0,1):
            d=g.evaluate("([n,k])=>{paint(n,k);return document.getElementById('c').toDataURL('image/png')}",[n,k]); im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB'); f=f'{o}/{n}{"n" if k else ""}.webp'; im.save(f,quality=74,method=6); T+=os.path.getsize(f); S.paste(im.resize((180,240)),(i*180,k*240))
    S.save('/home/claude/h3d/out/bg.png'); print(T//1024,'KB'); b.close()
