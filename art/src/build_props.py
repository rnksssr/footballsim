import subprocess,json,math,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
mod=sys.argv[1]; out=sys.argv[2]; S=float(sys.argv[3]); q=int(sys.argv[4]) if len(sys.argv)>4 else 86
r=subprocess.run(['node','-e',f'const m=require("{mod}");console.log(JSON.stringify([m.A,m.DEFS]))'],capture_output=True,text=True); assert r.returncode==0,r.stderr
A,D=json.loads(r.stdout); os.makedirs(out,exist_ok=True); tot=0; dims={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':620,'height':420},device_scale_factor=S)
    pg.set_content('<!doctype html><meta charset=utf-8><style>body{margin:0;background:transparent;font-family:Mitr}svg{display:block}</style>'+D+'<div id=s></div>'); pg.evaluate("document.fonts.load('600 19px Mitr')")
    ims=[]
    for k,(w,h,s) in A.items():
        pg.evaluate("([w,h,s])=>{document.getElementById('s').innerHTML=`<svg viewBox=\"0 0 ${w} ${h}\" width=${w} height=${h} style='overflow:hidden'>${s}</svg>`}",[w,h,s])
        f=f'/tmp/w/p{os.getpid()}.png'; pg.screenshot(path=f,omit_background=True,clip={'x':0,'y':0,'width':w,'height':h}); i=Image.open(f).convert('RGBA'); i.save(f'{out}/{k}.webp',quality=q,method=6,alpha_quality=90); tot+=os.path.getsize(f'{out}/{k}.webp'); dims[k]=[w,h]; ims.append((k,i))
    b.close()
json.dump(dims,open(out+'.json','w')); print(len(ims),'files',tot)
cw=max(i.size[0] for _,i in ims); ch=max(i.size[1] for _,i in ims); T=.5 if cw>300 else 1
cw=int(cw*T)+8; ch=int(ch*T)+8; n=max(1,1600//cw); H=math.ceil(len(ims)/n)*ch
c=Image.new('RGBA',(n*cw,H),(226,244,232,255))
for j,(k,i) in enumerate(ims):
    i=i.resize((int(i.size[0]*T),int(i.size[1]*T)),Image.LANCZOS); c.alpha_composite(i,((j%n)*cw+4,(j//n)*ch+ch-4-i.size[1]))
c.convert('RGB').save('/tmp/w/'+os.path.basename(out)+'.png'); print(c.size)
