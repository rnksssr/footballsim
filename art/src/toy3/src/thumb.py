# ภาพย่อทรงผม 13 ทรง และหนวดเครา 5 แบบ สำหรับหน้าแต่งทรงผม -> art/p/hair.webp
import sys,json,urllib.parse; sys.path.insert(0,'/home/claude/toy3/src')
from shot import shot
from PIL import Image
B={'skin':'#EFC198','hair':'#33211a','c1':'#ffffff','c2':'#cfe6da','nc':'#1A3F2C','bg':'none','y':-20,'sp':113,'cy':156,'e':7}
L=[{**B,'hs':k,**({'cy':161,'sp':124} if k==13 else {'cy':158,'sp':122} if k in(11,14) else {'cy':153,'sp':122} if k==12 else {})} for k in(7,8,1,10,9,3,16,2,11,14,15,13,12)]+[{**B,'hs':7,'bt':t,'bl':4,'y':-14,'cy':150,'sp':100} for t in(0,1,2,4,3)]
shot('v2.html?n=6&o='+urllib.parse.quote(json.dumps(L)),'/tmp/w/hair.png',1200,600,2,tr=True)
im=Image.open('/tmp/w/hair.png').resize((1200,600),Image.LANCZOS); im.save('/home/claude/footballsim/art/p/hair.webp',quality=88,method=6)
bg=Image.new('RGB',(1200,600),(226,241,233)); bg.paste(im,(0,0),im); bg.save('/tmp/w/hairp.png')
