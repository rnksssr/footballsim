# ภาพย่อทรงผมและหนวดเคราในร้านตัดผม
import sys,json,urllib.parse,base64,io; sys.path.insert(0,'/home/claude/h3d/src')
from playwright.sync_api import sync_playwright
from PIL import Image
B={'c1':'#e9eeeb','c2':'#e9eeeb','sh':'#ffffff','so':'#ffffff','hair':'#33211a','st':1,'fc':11,'dress':'casual','bg':'none'}
H=[7,8,1,10,9,3,16,2,11,14,15,13,12]
L=[{**B,'hs':h,'bt':0,'y':-28,'zz':3.5,'yy':.22} for h in H]+[{**B,'hs':1,'bt':t,'bl':4 if t!=3 else 4,'y':-22,'zz':1.85,'yy':-.72} for t in(0,1,2,4,3)]
C=6;Z=200;R=-(-len(L)//C)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':C*Z*2,'height':R*Z*2})
    pg.goto('http://localhost:8790/web3/t.html?o='+urllib.parse.quote(json.dumps(L))+f'&n={C}&m=room&z=2.4'); pg.wait_for_function('window.ok',timeout=120000); u=pg.evaluate("document.getElementById('c').toDataURL('image/png')"); b.close()
m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((C*Z,R*Z),Image.LANCZOS); m.save('/home/claude/footballsim/art/p/hair.webp',quality=82,method=6); o=Image.new('RGBA',m.size,'#D8EFE0'); o.alpha_composite(m); o.convert('RGB').save('/tmp/w/thumb.png'); import os; print(m.size,os.path.getsize('/home/claude/footballsim/art/p/hair.webp'))
