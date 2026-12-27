from build import *
RACE=dict(asian=.45,caucasian=.45,african=.1)
def hairA(h,S,head,rng):
    V,T,s,I,N=crop(h,S,head,rng); a=rng.random(I.max()+1)[I]; return [('hair',V,T,N,.35*a+.65*s,False,s)]
def hairB(h,S,head,rng):
    V,T,s,I=locks(h,S,head,rng,n=95,m=0,w=.135,top=1.05); a=rng.random(I.max()+1)[I]; return [('hair',V,T,None,.35*a+.65*s,True,s)]
def hairC(h,S,head,rng):
    V,T,s,I=locks(h,S,head,rng,n=78,m=0,w=.17,top=1.30,spike=.22,part=.38); a=rng.random(I.max()+1)[I]; return [('hair',V,T,None,.35*a+.65*s,True,s)]
def hairD(h,S,head,rng):
    V,T,s,I=locks(h,S,head,rng,n=80,m=0,w=.17,top=1.05,part=.5); a=rng.random(I.max()+1)[I]; return [('hair',V,T,None,.35*a+.65*s,True,s)]
def bulge(v,c,s,sig,ax=(1,1,1)):
    d=v-np.asarray(c); w=np.exp(-((d/np.asarray(sig))**2).sum(1)); return v+d*np.asarray(ax)*(s*w)[:,None]
def faceB(eye=.34,nose=-.22,mouth=0.,chin=0.):
    def f(v,r,m):
        h=skin.Head(r,m['lips'],v); k=h.k
        for e in(h.eL,h.eR): v=bulge(v,e,eye,(.36*k,.32*k,.5*k),(1,1.12,.5))
        M=h.mouth; v=bulge(v,(0,M[1]+.36*k,M[2]+.10*k),nose,(.26*k,.26*k,.4*k),(1,.8,.9)); 
        if mouth: v=bulge(v,M,mouth,(.34*k,.2*k,.4*k),(1,.8,.3))
        if chin: v=bulge(v,(0,M[1]-.45*k,.8*k),chin,(.8*k,.45*k,.9*k),(1,.6,.5))
        return v
    return f
FB={**{a:b for a,b in FACE.items() if not a.startswith(('chin/chin-bones','head/','cheek'))},'mouth/mouth-angles-up':1.1,'mouth/mouth-scale-horiz-incr':.45,'nose/nose-scale-vert-decr':.3,'chin/chin-width-decr':.3,'head/head-round':.25,'nose/nose-point-up':.3}
for s_ in 'lr': FB.update({f'cheek/{s_}-cheek-volume-incr':.30,f'cheek/{s_}-cheek-bones-incr':.2,f'eyes/{s_}-eye-height2-incr':.5})
FD={**FB,'mouth/mouth-angles-up':1.5,'mouth/mouth-scale-horiz-incr':.7}
FC={**FACE,'chin/chin-triangle':.4,'chin/chin-jaw-drop-decr':.1,'nose/nose-scale-vert-decr':.1}
SPEC=dict(a=dict(h=dict(age=24,male=1,muscle=.74,weight=.42,height=.62,prop=1,race=RACE,detail=FACE),pose='stand',fit=.82,drop=.82,skin=dict(tone='#b98766',stub=.5),hair=hairA,brow=dict(n=210,thick=.60,w=.0027,ln=.095),lash=dict(ln=.6,w=.0036)),
 b=dict(h=dict(age=21,male=1,muscle=.60,weight=.44,height=.55,prop=.9,race=RACE,detail=FB),warp=dict(head=1.42,hand=1.16,foot=1.16,legs=.88),fn=faceB(.50,-.26,.10,-.04),pose='ballfoot',stages=5,fit=.95,drop=.74,skin=dict(tone='#c68c66',stub=0,clean=.85,solid=1,scalp='#2b1a12'),hair=hairB,sbrow=dict(big=1.10,thick=1.12,dy=.065,arch=.96),lash=dict(ln=.42,w=.007,n=80),tex=1024),
 c=dict(h=dict(age=23,male=1,muscle=.80,weight=.40,height=.7,prop=1,race=RACE,detail=FC),warp=dict(head=1.14,hand=1.06,foot=1.08,legs=1.07),fn=faceB(.30,-.10),pose='power',fit=.85,drop=.78,skin=dict(tone='#d8a27c',stub=0,clean=1,solid=1,scalp='#17131c'),hair=hairC,sbrow=dict(big=1.05,thick=.82,dy=.03,flat=.2),lash=dict(ln=.6,w=.007,n=70),tex=1024),
 d=dict(h=dict(age=18,male=1,muscle=.55,weight=.52,height=.5,prop=.7,race=RACE,detail=FD),warp=dict(head=1.95,hand=1.42,foot=1.45,legs=.66),fn=faceB(.56,-.34,.0,.05),pose='kick',stages=7,bend=.2,fit=1.0,drop=.66,sock=.20,short=.66,skin=dict(tone='#dba67f',stub=0,clean=1,solid=1,scalp='#2b1a12'),hair=hairD,sbrow=dict(big=1.16,thick=1.3,dy=.11),lash=dict(ln=.5,w=.008,n=60),tex=1024))
if __name__=='__main__':
    import os; os.makedirs('web/m',exist_ok=True)
    for n in sys.argv[1].split(','): build(n,SPEC[n],'q' in sys.argv[2:])
