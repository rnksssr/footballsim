"""นักแสดงทุกวัย : รูปร่าง ท่า และชุดของแต่ละคน"""
from anim import *
RC=dict(asian=.45,caucasian=.45,african=.1)
def det(**k):
    d=dict(FACE); 
    for a,b in k.pop('sc',{}).items():
        for q in list(d):
            if q.startswith(a): d[q]=d[q]*b
    d.update({a.replace('__','/').replace('_','-'):b for a,b in k.items()}); return d
def only(*p,**k): return {**{a:b for a,b in FACE.items() if a.startswith(p)},**{a.replace('__','/').replace('_','-'):b for a,b in k.items()}}
KIDF={'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25,'ears/l-ear-wing-decr':.4,'ears/r-ear-wing-decr':.4,'nose/nose-hump-decr':.2,'nose/nose-width2-decr':.15,'mouth/mouth-angles-up':.3,'head/head-fat-decr':.1}
FEMF={'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25,'ears/l-ear-wing-decr':.5,'ears/r-ear-wing-decr':.5,'nose/nose-hump-decr':.25,'nose/nose-width2-decr':.35,'nose/nose-scale-vert-decr':.1,'mouth/mouth-angles-up':.3,'mouth/mouth-lowerlip-volume-incr':.25,'mouth/mouth-upperlip-volume-incr':.2,'chin/chin-width-decr':.2,'cheek/l-cheek-bones-incr':.25,'cheek/r-cheek-bones-incr':.25,'head/head-oval':.35}
BODY=dict(
 m20=HAN,
 m15=dict(age=15.5,male=1,muscle=.62,weight=.36,height=.50,prop=.9,race=RC,detail={**FACE,'chin/chin-prominent-incr':.1,'chin/chin-bones-incr':.1,'chin/chin-jaw-drop-decr':.3,'neck/neck-scale-horiz-incr':.15,'neck/neck-scale-depth-incr':.1,'neck/neck-back-scale-depth-incr':.15,'measure/measure-neck-circ-incr':.1}),
 m9=dict(age=8.5,male=1,muscle=.55,weight=.42,height=.5,prop=.8,race=RC,detail=KIDF),
 m1=dict(age=2.2,male=1,muscle=.5,weight=.5,height=.5,prop=.6,race=RC,detail=KIDF),
 m65=dict(age=66,male=1,muscle=.55,weight=.52,height=.5,prop=.75,race=RC,detail={**FACE,'neck/neck-scale-horiz-incr':.3,'measure/measure-neck-circ-incr':.1}),
 f28=dict(age=26,male=0,muscle=.5,weight=.40,height=.5,prop=1.,race=RC,detail=FEMF),
 f9=dict(age=8.5,male=0,muscle=.5,weight=.42,height=.5,prop=.8,race=RC,detail=KIDF),
 f65=dict(age=66,male=0,muscle=.45,weight=.52,height=.45,prop=.7,race=RC,detail=FEMF))
def body(b,B=None):
    B=B or load(); v=human(B,**BODY[b]); tf=np.unique(B.F[B.G=='helper-tights']); v[:,1]-=v[tf,1].min()-.05-.115; return B,v
if __name__=='__main__':
    B=load(); bt=quads(B.F[B.G=='body']); u,i=np.unique(bt,return_inverse=True); t=i.reshape(-1,3); O=[];Q=[]
    for n,b in enumerate(BODY):
        _,v=body(b,B); r=Rig(v); print(b,'สูง %.1f ซม.'%(v[u,1].max()*10),'หัว',round(r.tail['head'][1]-r.head['head'][1],2),'ขา',np.round(r.head['upperleg01.L'],2))
        O.append((v[u]+[(n-3.5)*8,-9,0],t)); hy=r.head['eye.L'][1]; s=1.2/(r.tail['head'][1]-hy); m=(v[u][t][:,:,1].min(1)>hy-2.4/s); 
        for k,A in enumerate((0,-50)): Q.append(((v[u]-[0,hy,0])@Rv((0,1,0),A).T*s+[(n-3.5)*3.1,2.2-k*4.2,0],t[m]))
    for nm,L in(('mc',O),('md',Q)): save('/home/claude/h3d/out/'+nm,[dict(name='b',pos=np.concatenate([a for a,_ in L]),idx=np.concatenate([b+k*len(u) for k,(_,b) in enumerate(L)]))])
