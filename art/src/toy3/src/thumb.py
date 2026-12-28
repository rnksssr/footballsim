# ภาพย่อทรงผม 40 ทรงและหนวดเครา 5 แบบ สำหรับหน้าแต่งทรงผม -> art/p/hair.webp (9 คอลัมน์ 5 แถว ลำดับตาม HCAT ใน salon.js)
import sys,json,re,urllib.parse; sys.path.insert(0,'/home/claude/toy3/src')
from shot import shot
from PIL import Image
s=open('/home/claude/fls3/salon.js').read(); s=s[s.index('const HCAT='):s.index('const HSN=')]
K=[int(k) for k in re.findall(r"\[(\d+),'",s)]; print(len(K),K)
B={'skin':'#EFC198','hair':'#33211a','c1':'#ffffff','c2':'#cfe6da','nc':'#1A3F2C','bg':'none','y':-20,'sp':113,'cy':156,'e':7}
F={**{k:{'cy':161,'sp':126} for k in(13,27,31,33,42)},**{k:{'cy':163,'sp':130} for k in(18,32)},17:{'cy':159,'sp':120},24:{'cy':159,'sp':120},**{k:{'cy':158,'sp':122} for k in(11,14,34)},**{k:{'cy':152,'sp':126} for k in(12,20,37,40)},**{k:{'cy':146,'sp':140} for k in(29,)},28:{'cy':146,'sp':142,'y':-38},19:{'cy':149,'sp':132,'y':-58},26:{'cy':150,'sp':138,'y':-64},39:{'cy':153,'sp':124,'y':-64}}
L=[{**B,'hs':k,**F.get(k,{})} for k in K]+[{**B,'hs':7,'bt':t,'bl':4,'y':-14,'cy':150,'sp':100} for t in(0,1,2,4,3)]
shot('v2.html?n=9&o='+urllib.parse.quote(json.dumps(L)),'/tmp/w/hair.png',1800,1000,2,ms=400000,tr=True)
im=Image.open('/tmp/w/hair.png').resize((1800,1000),Image.LANCZOS); im.save('/home/claude/footballsim/art/p/hair.webp',quality=86,method=6)
bg=Image.new('RGB',(1800,1000),(226,241,233)); bg.paste(im,(0,0),im); bg.save('/tmp/w/hairp.png')
