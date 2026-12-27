# โลโก้ผู้ผลิตชุดจากไฟล์ที่ผู้เล่นส่งมา: เหลือเฉพาะส่วนที่ใช้บนอกเสื้อแข่งจริง ตัดขอบ แล้วเก็บเป็นเงาสีดำพื้นใส
from PIL import Image
import numpy as np, shutil
from scipy import ndimage as nd
U='/mnt/user-data/uploads/'; O='/home/claude/footballsim/logos/brands/'
F={'adidas':'2e778d6a-image.png','nike':'f1184c1d-image.png','puma':'a5b41ada-image.webp','hummel':'bc97a9b5-image.png','joma':'d2043e15-image.png','macron':'79c13ead-image.png','new-balance':'aca71b3f-image.png','umbro':'db90595b-image.png','kappa':'1d72e440-image.png','mizuno':'f2cc4c8c-image.png','castore':'321f44ed-image.png','jako':'986a13ee-image.png','ea7':'27f73614-image.png','eye-sport':'99b162af-image.png','kelme':'c5c3db6f-image.png','warrix':'cd450766-image.png'}
out={}
for k,f in F.items():
    A=np.array(Image.open(U+f).convert('RGBA')).astype(np.float32); ink=(255-A[...,:3].mean(2))*A[...,3]/255; H,W=ink.shape
    lab,n=nd.label(ink>60,structure=np.ones((3,3))); box=nd.find_objects(lab); keep=np.ones_like(ink,bool)
    def drop(cond):
        for i,b in enumerate(box):
            y0,y1,x0,x1=b[0].start,b[0].stop,b[1].start,b[1].stop
            if cond(y0/H,y1/H,x0/W,x1/W): keep[nd.binary_dilation(lab==i+1,iterations=3)]=False
    if k=='adidas': keep[637:]=False                                   # แถบสามแถบ ไม่มีชื่อ
    if k=='hummel': drop(lambda a,b,c,d:c>.83 and b<.62 and d-c<.06)      # เก็บชื่อ ตัดแค่ ®
    if k=='umbro': drop(lambda a,b,c,d:c>.86 and a>.72 and d-c<.06)
    if k=='macron': drop(lambda a,b,c,d:c>.27)                         # สัญลักษณ์อย่างเดียว
    if k=='new-balance': drop(lambda a,b,c,d:a>.6 or c>.78)             # NB อย่างเดียว
    if k=='mizuno': drop(lambda a,b,c,d:a>.6)                          # นกวิ่งอย่างเดียว
    if k=='castore': keep[640:]=False                                  # ปีกอย่างเดียว
    if k=='jako': drop(lambda a,b,c,d:d<.33)                           # บนอกจริงมีแค่คำว่า JAKO
    if k=='ea7': keep[200:]=False                                      # EA7 อย่างเดียว ไม่มี Emporio Armani
    if k=='warrix': keep[300:]=False                                   # สัญลักษณ์อย่างเดียว
    ink=np.where(keep,ink,0)
    if k=='kappa':                                                     # บนเสื้อเป็นรูปคนสีทึบ ไฟล์เป็นแบบเส้นขอบ ใช้พื้นที่ด้านในแทน
        ink=ink[:315]; m=ink>100; inn=nd.binary_fill_holes(m)&~m; l2,c2=nd.label(inn); sz=nd.sum(inn,l2,range(1,c2+1)); print('kappa ด้านใน',[int(s) for s in sz])
        big=np.isin(l2,[i+1 for i,s in enumerate(sz) if s>3000]); ink=nd.gaussian_filter(big.astype(np.float32),.7)*255
    ink=ink*255/np.percentile(ink[ink>60],90)
    ys,xs=np.where(ink>60); p=2; a=ink[max(0,ys.min()-p):ys.max()+1+p,max(0,xs.min()-p):xs.max()+1+p]
    im=Image.fromarray(a.clip(0,255).astype(np.uint8)); s=240/max(im.size)
    if s<1: im=im.resize((max(1,round(im.size[0]*s)),max(1,round(im.size[1]*s))),Image.LANCZOS)
    o=Image.new('RGBA',im.size,(0,0,0,0)); o.putalpha(im); o.save(O+k+'.png',optimize=True); out[k]=im; shutil.copy(U+f,'/home/claude/fls3/brands-src/'+k+f[f.rindex('.'):])
sh=Image.new('RGB',(4*260,4*200),'#ffffff')
for i,(k,m) in enumerate(out.items()):
    sh.paste(Image.new('RGB',m.size,'#0B3B8C'),(i%4*260+10+(240-m.size[0])//2,i//4*200+10+(180-min(180,m.size[1]))//2),m); print(k,m.size)
sh.save('/tmp/w/brands.png')
