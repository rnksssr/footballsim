"""ส่งออกเฉพาะตัวและหน้าใหม่ ไม่แตะชุดกับผม: python3 src/heads.py m20 ..."""
import sys; sys.path.insert(0,'/home/claude/h3d/src')
from run import *
for b in [a for a in sys.argv[1:] if a!='-t']:
    kit=b in KIT; c=cast(b,['shorts','shirt'] if kit else PLAN[b],'kit' if kit else 'out'); x=Ex(c)
    if '-t' not in sys.argv: x.tex=lambda *a:None
    if b=='m1': k=x.sim('romper',lambda cl,q,rec:f_romper(c,cl,q,rec)); L=list(k.values())
    elif kit: k=x.sim('shirt',lambda cl,q,rec:f_top(c,cl,q,rec,CREW)); k.update(x.sim('shorts',lambda cl,q,rec:f_leg(c,cl,q,rec))); k.update(x.stat(feet(c))); L=list(k.values())
    else: leg=x.sim('trouser',lambda cl,q,rec:f_leg(c,cl,q,rec)); leg.update(x.stat(feet(c,1))); L=list(x.sim('shirt',lambda cl,q,rec:f_top(c,cl,q,rec,CREW)).values())+list(leg.values())
    x.body(L)
