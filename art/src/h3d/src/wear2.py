"""ชุดทุกแบบของทุกคน : จำลองผ้าในท่ายืนหลัก แล้วเก็บส่วนต่างของท่าอื่นเป็นมอร์ฟ"""
from cast import *
TORSO=5.7985; ZMID=None
SURE,HIPS,EASY=CLIPS['sure'],CLIPS['hips'],CLIPS['easy']
import copy
def mod(c,hand=None,stance=None,**i):
    c=copy.deepcopy(c); c['kw']['ideal'].update(i)
    if hand: c['hand']=hand
    if stance: c['kw']['stance']=stance
    return c
RA=EASY['kw']['ideal']['arms']
AW=(RA[0],((.74,-.42,.42),(.26,1,.24),(0,(.10,1,.06),(-1,.05,.05))))
AU=(((.86,.44,.14),(.30,1,.12),(0,(.10,1,.12),(-1,0,.35))),((.88,.40,.16),(.26,1,.16),(0,(.08,1,.14),(-1,0,.35))))
AH=(((.62,.66,.36),(-.22,1,.12),(0,(-.24,1,.02),(.1,0,-1))),((.62,.66,.36),(-.22,1,.12),(0,(-.24,1,.02),(.1,0,-1))))
OPEN=((4,8,6),30,2,-2); FIST=((58,78,52),18,20,3); GRIP=((22,34,24),30,4,1)
def poses(c): return dict(wave=mod(c,OPEN,arms=AW,drop=(c['kw']['ideal'].get('drop',0),-7),ret=(11,6)),up=mod(c,FIST,arms=AU,drop=(-12,-12),ret=(4,4),chin=-7),hold=mod(c,GRIP,arms=AH,drop=(-16,-16),ret=(1,1),chin=-9))
FEM=mod(EASY,((8,17,11),38,3,7),.58,spine=(3,1,-4,-6,-6),drop=3,ret=9,roll=(3.6,-2.8),arms=(((.20,-1,-.06),(.04,-1,.20),(-10,(-.03,-1,.10),(-.30,0,1))),((.22,-1,-.04),(.05,-1,.24),(-10,(-.03,-1,.12),(-.34,0,1)))))
KID=mod(EASY,((12,20,13),38,3,6),.70,spine=(2,0,-3,-4,-4),drop=2,ret=8,roll=(1.6,-1.2),arms=(((.26,-1,-.05),(.10,-1,.22),(-10,(-.02,-1,.10),(-.34,0,1))),((.28,-1,-.04),(.12,-1,.26),(-10,(-.02,-1,.12),(-.38,0,1)))))
TOD=mod(KID,((16,24,16),34,3,6),.72,arms=(((.42,-1,.05),(.22,-1,.34),(-10,(0,-1,.16),(-.4,0,1))),((.44,-1,.05),(.24,-1,.36),(-10,(0,-1,.16),(-.4,0,1)))),spine=(2,1,-1,-2,-2))
OLD=mod(EASY,None,.80,spine=(4,2,0,-1,-1),drop=3,ret=7,chin=-1)
OLDS=mod(SURE,None,.85,spine=(4,1,-2,-4,-4),drop=0,ret=9)
ACT=dict(m20=dict(sure=SURE,hips=HIPS,easy=EASY,**poses(EASY)),m15=dict(sure=mod(SURE,None,.82),hips=HIPS,easy=EASY,**poses(EASY)),m9=dict(easy=KID,**poses(KID)),m1=dict(easy=TOD),m65=dict(sure=OLDS,easy=OLD,**poses(OLD)),f28=dict(easy=FEM,**{k:v for k,v in poses(FEM).items() if k!='hold'}),f9=dict(easy=KID,**{k:v for k,v in poses(KID).items() if k!='hold'}),f65=dict(easy=mod(FEM,None,.62,spine=(4,2,0,-1,-1),drop=4,ret=6)))
LOOP=('sure','hips','easy')
class Pose: pass
def snap(r,c,i=20):
    c.pose(r,i); p=Pose(); p.gl={b:x.copy() for b,x in r.gl.items()}; p.ik={s:(np.array(a[0],float),np.array(a[1],float)) for s,a in r.ik.items()}; p.off=np.array(r.off,float); p.legs={b+d:r.G[b+d][0].copy() for d in 'LR' for b in('upperleg01.','lowerleg01.')}; return p
def setp(r,p,q=None,w=0.):
    r.ab={}
    if q is None: r.gl=dict(p.gl); r.ik={s:(a[0],a[1],0) for s,a in p.ik.items()}; r.solve(p.off); return
    if not q.ik: a={**p.gl,**p.legs}; r.gl={b:slerp(a[b],q.gl[b],w) for b in a if b in q.gl}; r.ik={}; r.solve(p.off*(1-w)+q.off*w); return
    r.gl={b:slerp(p.gl[b],q.gl[b],w) for b in p.gl}; r.ik={s:(p.ik[s][0]*(1-w)+q.ik[s][0]*w,p.ik[s][1]*(1-w)+q.ik[s][1]*w,0) for s in p.ik}; r.solve(p.off*(1-w)+q.off*w)
def restp(r,p):
    q=Pose(); q.gl={b:np.eye(3) for b in p.gl}; q.ik={s:(r.head['foot.'+s].copy(),np.array([0,0,1.4])) for s in p.ik}; q.off=np.zeros(3); return q
class Cl:
    """ผ้าหนึ่งชิ้นที่ต้องจำลอง"""
    def __init__(s,n,r,t,A,pin=None,bend=.14,stretch=1.,thick=.035,under=(),grav=45):
        s.n=n; s.r=r; s.t=t; s.A=A; s.q=A['q']; s.W=redW(r,A['W']); s.pin=np.zeros(len(s.q),bool) if pin is None else pin; s.im=np.ones(len(s.q)); s.im[s.pin]=0; s.con=Wear.cons(t,s.q,bend); s.thick=thick; s.under=under; s.grav=grav; s.x=r.skin(s.q,A['W'])
class Cast:
    def __init__(s,b,parts):
        global ZMID
        s.b=b; B=s.B=load(); v=human(B,**BODY[b]); r=Rig(v); s.k=TORSO/(r.head['neck01'][1]-r.head['upperleg01.L'][1]); s.k=1. if b=='m20' else s.k; v=v*s.k; tf=np.unique(B.F[B.G=='helper-tights']); v[:,1]-=v[tf,1].min()-.05-.115
        s.v0=v; s.v=v+expr(B,BASEF.get(b,BASE_)); r=s.r=Rig(v); r.solve(); H=s.H=r.head; r.ank=H['foot.L'][1]; s.bt=quads(B.F[B.G=='body']); s.u=np.unique(s.bt)
        m=(abs(v[s.u][:,1]-H['spine02'][1]-1.)<.25)&(abs(v[s.u][:,0])<.8); z=v[s.u][m,2]; s.zc=.28 if b=='m20' else (z.max()+z.min())/2+.28-ZM; s.zm=(z.max()+z.min())/2
        s.cl={}; s.R=[]; s.parts=parts; s.vee=(.05,.92) if b[0]!='f' else (.25,.80)
        for p in parts: getattr(s,'g_'+p)()
    # ---------- แพตเทิร์น ----------
    def g_shorts(s,**k):
        t,A=shorts(s.r,s.B,.70,.82); s.cl['shorts']=Cl('shorts',s.r,t,A,A['p'][:,1]>s.H['upperleg01.L'][1],bend=.12)
    def g_trouser(s):
        f=s.b[0]=='f'; leg=([0,.3,.75,1.,1.5,1.9],[.05,.13,.17,.24,.36,.46] if not f else [.04,.08,.10,.14,.26,.40]); t,A=shorts(s.r,s.B,1.90,1.,leg=leg); s.cl['trouser']=Cl('trouser',s.r,t,A,A['p'][:,1]>s.H['upperleg01.L'][1],bend=.22)
    def g_shirt(s):
        f=s.b[0]=='f'; under=[x for x in('shorts','trouser') if x in s.cl]; t,A,pan=tops(s.r,s.B,.66 if not f else .50,fit=.82*.8,drop=(.72 if 'shorts' in s.parts else .40) if not f else .34,slv=.55 if not f else .40,taper=.10 if not f else .16,zc=s.zc); yr=A.pop('yr'); c=s.cl['shirt']=Cl('shirt',s.r,t,A,under=under); A['yr']=yr; c.pan=pan; c.tri=tuv(A,t,pan,s.r,zc=s.zc)
    def g_long(s):
        under=[x for x in('trouser',) if x in s.cl]; t,A,pan=tops(s.r,s.B,2.0,fit=.80,drop=.55,slv=.75,taper=.08,cuff=.22,off=.06,flare=.01,zc=s.zc,neck=(.14,.40)); yr=A.pop('yr'); c=s.cl['long']=Cl('long',s.r,t,A,pin=A['at']>1.82,under=under,bend=.20); A['yr']=yr; c.pan=pan; c.tri=tuv(A,t,pan,s.r,1,s.zc)
    def g_jacket(s):
        f=s.b[0]=='f'; under=[x for x in('trouser',) if x in s.cl]; t,A,pan=tops(s.r,s.B,1.98,fit=.72 if not f else .5,drop=.95 if not f else .70,slv=.55,taper=.12 if not f else .18,cuff=.17,off=.085,flare=.05,zc=s.zc,neck=(-.02,.30),vee=s.vee); yr=A.pop('yr'); p=A['p']; ed=np.unique(edges(t)[2]); lp=[l for l in loops(edges(t)[2]) if len(l)>12]; nk=max(lp,key=lambda l:p[l,1].mean()); d=cKDTree(p[nk]).query(p)[0]; c=s.cl['jacket']=Cl('jacket',s.r,t,A,pin=(d<.09)|(A['at']>1.82),under=under,bend=.42,thick=.075); A['yr']=yr; c.pan=pan; c.tri=tuv(A,t,pan,s.r,1,s.zc); c.nk=np.array(nk)
    def g_romper(s):
        t,A=helper(s.B,s.r); p=A['p']; H=s.H; nb=H['neck01']; N=normals(p,t); at=np.full(len(p),-9.); lt=np.full(len(p),-9.)
        for q in 'LR':
            w=wsum(s.r,A['W'],[f'{b}.{q}' for b in('upperarm02','lowerarm01','lowerarm02','wrist')]); a,_=armt2(p,s.r,q); at=np.where(w>.04,a,at)
        f=np.minimum(np.where(at>-5,1.86-at,9),(nb[1]+.10-.42*(p[:,2]-nb[2]))-p[:,1]); t,A=clip(t,A,f); p=A['p']; q=smooth(p,t,.5,10); N=normals(q,t); A['q']=q+N*.13; s.cl['romper']=Cl('romper',s.r,t,A,bend=.3)
    def g_gown(s):
        t,A=helper(s.B,s.r); p=A['p']; H=s.H; wy=H['spine04'][1]+.15; bust=H['spine01'][1]-.05; arm=wsum(s.r,A['W'],[f'{b}.{q}' for q in 'LR' for b in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]); f=np.minimum(np.minimum(p[:,1]-(wy-.5),bust+.20*np.cos(np.clip(abs(p[:,0])-.55,-1,1)*3.2)*(p[:,2]>s.zc)-.25*(p[:,2]<=s.zc)-p[:,1]),.35-arm); t,A=clip(t,A,f); N=normals(A['p'],t); A['q']=smooth(A['p'],t,.5,6)+N*.045; A['N']=normals(A['q'],t); s.bod=(t,A,wy)
    # ---------- จำลอง ----------
    def body(s): return s.r.skin(s.v)
    def move(s,R0,T0,steps):
        Vp=s.body(); R,T=rmats(s.r); u=s.u; Np=normals(Vp,s.bt); G=geo.grid(Vp[u].min(0)-.15,Vp[u].max(0)+.15,.095); d=geo.sdf(G,Vp,Np,s.bt,.5,1); D={}
        for n,c in s.cl.items():
            loc,_=ilbs(c.W,R0,T0,c.x); c.x=lbs(c.W,R,T,loc)
            if c.pin.any(): c.x[c.pin]=lbs(c.W[c.pin],R,T,c.q[c.pin])
            dd=d
            for z in c.under: dd=np.minimum(dd,D[z])
            E,L,K=c.con; c.x=geo.cloth(c.x,c.im,E,L,K,G,dd,c.thick,.45,c.grav,steps,24)
            if any(n in e.under for e in s.cl.values()): D[n]=geo.sdf(G,c.x,normals(c.x,c.t),c.t,.4,closed=0)
        s.G,s.d=G,d; s.Vp=Vp; return R,T
    def run(s):
        r=s.r; A=ACT[s.b]; T0=time.time(); s.cp={}; s.ps={}
        for sd in 'LR': relax_hand(r,sd,*list(A.values())[0].get('hand',()))
        for k,c in A.items(): s.cp[k]=Clip(r,*c['src'],**c['kw']); s.ps[k]=snap(r,s.cp[k])
        if s.b=='m1': s.ps['sit']=sit(r,s)
        ks=list(s.ps); base=s.ps[ks[0]]; rp=restp(r,base); setp(r,rp); R,T=rmats(r); s.rec={}
        def go(a,b,n,st):
            nonlocal R,T
            for i in range(n): setp(r,a,b,ss(0,1,(i+1)/n)); R,T=s.move(R,T,st)
        go(rp,base,14,4); 
        for _ in range(6): R,T=s.move(R,T,8)
        s.R0=(R,T); s.note(ks[0],R,T); keep={n:c.x.copy() for n,c in s.cl.items()}; print(s.b,'ท่าหลัก',round(time.time()-T0),flush=True)
        for k in ks[1:]:
            for n,c in s.cl.items(): c.x=keep[n].copy()
            R,T=s.R0; go(base,s.ps[k],12,4)
            for _ in range(4): R,T=s.move(R,T,8)
            s.note(k,R,T); print(s.b,k,round(time.time()-T0),flush=True)
        for n,c in s.cl.items(): c.x=keep[n]
        setp(r,base); s.Vp=s.body(); return s
    def note(s,k,R,T): s.rec[k]=dict(R=R,T=T,x={n:c.x.copy() for n,c in s.cl.items()},G=s.G,d=s.d,V=s.Vp)
def sit(r,s):
    """เด็กเล็กนั่งกับพื้น"""
    p=Pose(); X=(1,0,0);Y=(0,1,0);Z=(0,0,1); g={b:np.eye(3) for b in s.ps['easy'].gl}
    for b,a in zip(('root','spine05','spine04','spine03','spine02','spine01'),(-6,2,6,8,8,8)): g[b]=Rv(X,a)
    for b,a in zip(('neck01','neck02','neck03','head'),(6,3,1,-3)): g[b]=Rv(X,a)
    for sd,k in(('L',1),('R',-1)):
        up=nz(np.array([.50*k,-.02,.86])); lo=nz(np.array([.10*k,-.16,.98])); a=between(s.H['lowerleg01.'+sd]-s.H['upperleg01.'+sd],up); g['upperleg01.'+sd]=Rv(up,28*k)@a; d=g['upperleg01.'+sd]@(s.H['foot.'+sd]-s.H['lowerleg01.'+sd]); g['lowerleg01.'+sd]=between(d,lo)@g['upperleg01.'+sd]; g['foot.'+sd]=Rv(lo,0)@g['lowerleg01.'+sd]@Rv(X,-6)
        C=g['spine01']; g['clavicle.'+sd]=C@Rv(Z,(-3 if k>0 else 6)*k); u,f=((.62,-.72,.42),(.10,-.62,.80)) if k>0 else ((.86,-.10,.45),(.35,1,.40)); u=np.array(u)*[k,1,1]; f=np.array(f)*[k,1,1]; A=between(s.H['lowerarm01.'+sd]-s.H['upperarm01.'+sd],u); g['upperarm01.'+sd]=A; g['lowerarm01.'+sd]=between(A@(s.H['wrist.'+sd]-s.H['lowerarm01.'+sd]),f)@A; g['wrist.'+sd]=g['lowerarm01.'+sd]; g['shoulder01.'+sd]=slerp(g['clavicle.'+sd],A,.33); g['lowerarm02.'+sd]=g['lowerarm01.'+sd]
    p.gl=g; p.ik={}; p.off=np.zeros(3); r.gl=dict(g); r.ik={}; r.ab={}; r.solve(p.off); V=r.skin(s.v)[s.u]; hw=s.H['upperleg01.L'][1]; p.off=np.array([0,-V[:,1].min()+.12,-V[:,2].mean()+.2]); return p
ZM=.301
EX='expression/units/%s/'
def expr(B,L):
    d=np.zeros_like(B.v)
    for k,w in L.items():
        for rc,rw in(('caucasian',.55),('asian',.45)):
            t=tgt(EX%rc+k)
            if t and len(t[0]): d[t[0]]+=t[1]*w*rw
    return d
BASE_={'mouth-corner-puller':.16,'eyebrows-left-down':.55,'eyebrows-right-down':.55,'eye-left-slit':.22,'eye-right-slit':.22}
SOFT={'mouth-corner-puller':.30}
BASEF=dict(m9=SOFT,m1=SOFT,f28=SOFT,f9=SOFT,f65={'mouth-corner-puller':.28},m65={'mouth-corner-puller':.22,'eyebrows-left-down':.25,'eyebrows-right-down':.25})
