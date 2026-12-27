# หุ่นคนฐานจาก MakeHuman (ข้อมูล CC0) : ปรับอายุ รูปร่าง หน้า
import numpy as np, os, re, json, glob
D='/home/claude/makehumancommunity/makehuman/makehuman/data/'
class Base: pass
def load():
    B=Base(); v=[];vt=[];F=[];FT=[];G=[];g=''
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '): v.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '): vt.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '): g=l.split()[1]
        elif l.startswith('f '):
            a=[x.split('/') for x in l.split()[1:]]
            F.append([int(x[0])-1 for x in a]);FT.append([int(x[1])-1 for x in a]);G.append(g)
    B.v=np.array(v);B.vt=np.array(vt);B.F=np.array(F);B.FT=np.array(FT);B.G=np.array(G);return B
_c={}
def tgt(p):
    if p not in _c:
        f=D+'targets/'+p+'.target'
        if not os.path.exists(f): _c[p]=None
        else:
            r=[l.split() for l in open(f) if l.strip() and l[0]!='#']
            _c[p]=(np.array([int(x[0]) for x in r],int),np.array([[float(y) for y in x[1:4]] for x in r]).reshape(-1,3))
    return _c[p]
def add(v,p,w):
    if abs(w)<1e-6: return True
    t=tgt(p)
    if t is None: return False
    if len(t[0]): v[t[0]]+=t[1]*w
    return True
def ages(a):   # a เป็นปี
    x=(a-1)/(25-1)*.5 if a<25 else .5+(a-25)/(90-25)*.5
    x=max(0,min(1,x)); r=dict(baby=0,child=0,young=0,old=0)
    if x<.1875: r['child']=x/.1875; r['baby']=1-r['child']
    elif x<.5: r['young']=(x-.1875)/(.5-.1875); r['child']=1-r['young']
    else: r['old']=(x-.5)/.5; r['young']=1-r['old']
    return r
def tri(m,a,b,c): return {a:max(0,1-m*2),c:max(0,m*2-1),b:1-abs(m*2-1)}
def human(B,age=24,male=1,muscle=.7,weight=.45,height=.6,prop=.8,race=dict(caucasian=.4,asian=.3,african=.3),detail={}):
    v=B.v.copy(); A=ages(age); GD=dict(male=male,female=1-male)
    M=tri(muscle,'minmuscle','averagemuscle','maxmuscle'); W=tri(weight,'minweight','averageweight','maxweight')
    miss=[]
    for a,wa in A.items():
        for g,wg in GD.items():
            for r,wr in race.items():
                if wa*wg*wr: add(v,f'macrodetails/{r}-{g}-{a}',wa*wg*wr) or miss.append((r,g,a))
            for m,wm in M.items():
                for w,ww in W.items():
                    k=wa*wg*wm*ww
                    if not k: continue
                    add(v,f'macrodetails/universal-{g}-{a}-{m}-{w}',k) or miss.append((g,a,m,w))
                    add(v,f'macrodetails/height/{g}-{a}-{m}-{w}-minheight',k*max(0,1-height*2)); add(v,f'macrodetails/height/{g}-{a}-{m}-{w}-maxheight',k*max(0,height*2-1))
                    add(v,f'macrodetails/proportions/{g}-{a}-{m}-{w}-uncommonproportions',k*max(0,1-prop*2)); add(v,f'macrodetails/proportions/{g}-{a}-{m}-{w}-idealproportions',k*max(0,prop*2-1))
    for p,w in detail.items():
        if not add(v,p,w): miss.append(p)
    if miss: print('ไม่มีไฟล์',miss[:6])
    return v
def skel():
    j=json.load(open(D+'rigs/default.mhskel')); w=json.load(open(D+'rigs/default_weights.mhw')); return j,w['weights']
