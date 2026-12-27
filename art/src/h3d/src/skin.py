import numpy as np
from PIL import Image
from scipy import ndimage as ND
from mesh import ss
rng=np.random.default_rng(3); LAT=rng.random((64,64,64)).astype(np.float32); LAT=ND.gaussian_filter(LAT,.6,mode='wrap'); LAT=(LAT-LAT.mean())/LAT.std()/2.2
def noise(P,f,o=1,s=0):
    r=0;a=1;t=0
    for k in range(o): r=r+a*ND.map_coordinates(LAT,(P*f*2**k+s*7.3+k*11).T%64,order=1,mode='grid-wrap'); t+=a; a*=.5
    return r/t
def raster(uv,t,val,W,H):
    """วาดค่าต่อจุดลงแผ่น UV -> (H,W,k) กับหน้ากาก"""
    k=val.shape[1]; O=np.zeros((H,W,k),np.float32); M=np.zeros((H,W),bool); q=np.stack([uv[:,0]*W-.5,(1-uv[:,1])*H-.5],1)
    for a,b,c in t:
        p=q[[a,b,c]]; x0,y0=np.floor(p.min(0)).astype(int); x1,y1=np.ceil(p.max(0)).astype(int); x0=max(x0,0);y0=max(y0,0);x1=min(x1,W-1);y1=min(y1,H-1)
        if x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
        if abs(d)<1e-9: continue
        u=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d; v=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d; w=1-u-v; m=(u>=-.02)&(v>=-.02)&(w>=-.02)
        if m.any(): O[Y[m],X[m]]=u[m][:,None]*val[a]+v[m][:,None]*val[b]+w[m][:,None]*val[c]; M[Y[m],X[m]]=1
    return O,M
def dilate(O,M):
    i=ND.distance_transform_edt(~M,return_distances=False,return_indices=True); return O[i[0],i[1]]
def lin(h): c=np.array([int(h[i:i+2],16) for i in(1,3,5)])/255; return c
class Head:
    """จุดอ้างอิงบนหัว (ท่าพัก)"""
    def __init__(s,r,lip,v):
        s.eL=r.head['eye.L'].copy(); s.eR=r.head['eye.R'].copy(); s.y=s.eL[1]; s.top=r.tail['head'][1]; s.k=(s.top-s.y)/1.2; s.c=np.array([0,s.y+.35*s.k,.38*s.k+ (s.eL[2]-1.33*s.k)]); m=lip>.5; s.mouth=v[m].mean(0); s.mw=abs(v[m][:,0]).max(); s.v=v
    TH=np.array([0,18,34,46,56,66,74,80,88,93,100,108,115,124,138,158,180.]); LN=np.array([.70,.71,.70,.60,.50,.36,.12,-.18,-.24,-.04,.06,.02,-.20,-.38,-.50,-.60,-.62])
    def theta(s,P): return np.degrees(np.arctan2(P[...,0],P[...,2]-s.c[2]+.02))
    def hair(s,P):
        t=abs(s.theta(P)); return (P[...,1]-s.y)/s.k-np.interp(t,s.TH,s.LN)
def paint(P,N,A,h,tone='#c48f6d',scalp='#2a1f1b',fade=1.,stub=.55,hairmask=True,clean=0.,seed=0,solid=0.,lip=1.,blush=1.):
    """ระบายสีผิวจากตำแหน่ง 3 มิติ; A = lips,eyelid,ear,nail"""
    base=lin(tone); L=base.mean(); C=np.tile(base,(len(P),1)); k=h.k
    def mix(c,w): C[:]=C*(1-w[:,None])+np.asarray(c)*w[:,None]
    red=base*np.array([1.06,.80,.76]); dk=base*np.array([.80,.70,.66]); yel=base*np.array([1.05,1.02,.92])
    n1=noise(P,2.2,3,1); n2=noise(P,7,3,2); n3=noise(P,26,2,3); q=1-clean
    C*=1+(.035*n1+.03*n2+.028*n3)[:,None]*q; mix(red,np.clip(.10+.16*n2+.1*n1,0,1)*q*.8)
    e=lambda c,r: np.exp(-(((P-np.asarray(c))/np.asarray(r))**2).sum(1))
    y=h.y; m=h.mouth; ez=h.eL[2]; nose=np.array([0,m[1]+.33*k,m[2]+.22*k])
    mix(red,.42*e(nose,(.16*k,.14*k,.3*k)))
    for s in(1,-1):
        mix(red,.34*e((s*.45*k,y-.36*k,ez-.02),(.24*k,.20*k,.5*k))); mix(dk,.34*e((s*h.eL[0],y-.12*k,ez+.05),(.20*k,.07*k,.4*k))); mix(dk,.36*e((s*(h.eL[0]-.16*k),y+.03*k,ez+.05),(.08*k,.13*k,.4*k))); mix(dk*np.array([.95,.9,.92]),.30*e((s*h.eL[0],y+.07*k,ez+.06),(.24*k,.08*k,.35*k)))
    mix(yel,.18*e((0,y+.5*k,ez),(.6*k,.25*k,.6*k)))
    mix(red,.45*A['ear'])
    # ริมฝีปาก
    lp=np.clip(A['lips']*1.5-.25,0,1); lc=base*np.array([.90,.62,.60]); mix(lc,lp*.72*lip); C*=1-(.16*ss(.03*k,.0,abs(P[:,1]-m[1]))*ss(.3*k,.24*k,abs(P[:,0]))*ss(m[2]-.25*k,m[2]-.1*k,P[:,2]))[:,None]; C*=1+(lp*.05*noise(P*np.array([1,.25,.25]),42,1,5))[:,None]
    mix(base*np.array([.62,.50,.47]),np.clip(A['lid']*1.3-.5,0,1)*.55)
    # ตอหนวดเครา
    ax=abs(P[:,0])/k; yy=(P[:,1]-m[1])/k; zf=(P[:,2]-ez)/k
    line=np.interp(ax,[0,.12,.27,.42,.62,.75],[.24,.22,.08,-.02,.22,.5]); b=ss(.03,-.06,yy-line)*ss(-.98,-.72,yy)*ss(-1.35,-1.0,zf)*(1-lp)*(1-ss(.0,.05,yy)*ss(.32,.24,ax)*0); b*=1-.55*e((0,m[1]-.16*k,m[2]),(.10*k,.06*k,.3*k)); b*=(1-ss(.70,.80,ax))
    if stub>0:
        b*=.72+.28*np.clip(noise(P,9,2,12)*1.5+.5,0,1); g=noise(P,190,1,9)+.5*noise(P,120,1,4); mix(base*np.array([.62,.60,.64]),b*.46*stub); mix(lin('#1c1512'),b*np.clip((g-.25)*1.3,0,1)*.5*stub)
    # หนังหัวใต้ผม : ไล่เฟด
    hr=h.hair(P); hh=(P[:,1]-h.y)/k; th=abs(h.theta(P)); w=ss(-.015,.05,hr+.018*noise(P,30,2,6)); 
    if hairmask:
        side=np.interp(hh,[-.6,-.25,.02,.28,.50],[.22,.40,.66,.93,.99]) if fade else np.ones(len(P)); dots=np.clip(.60+.7*noise(P,260,1,8)+.35*noise(P,120,1,18),0,1); a=w*side; mix(lin(scalp),np.clip(np.maximum(np.maximum(a*(.55+.6*dots),a*ss(.42,.58,hh)*.92),solid*ss(.0,.012,hr)),0,1)*.97)
    # ข้อนิ้ว ข้อศอก เข่า เล็บ
    mix(base*np.array([1.05,.86,.82]),A['nail']*.6)
    return np.clip(C,0,1)

def hmask(P,A,h,stub,b):
    """หน้ากาก : แดง=ผมเฟด/ข้าง เขียว=ผมเต็ม น้ำเงิน=ตอหนวด"""
    k=h.k; hr=h.hair(P); hh=(P[:,1]-h.y)/k; th=abs(h.theta(P)); w=ss(-.015,.05,hr+.018*noise(P,30,2,6)); dots=np.clip(.60+.7*noise(P,260,1,8)+.35*noise(P,120,1,18),0,1)
    if b=='m65': side=ss(.52,.34,hh)*ss(46,62,th)*.92
    else: side=np.interp(hh,[-.6,-.25,.02,.28,.50],[.22,.40,.66,.93,.99])
    a=w*side; R=np.clip(np.maximum(a*(.55+.6*dots),a*ss(.42,.58,hh)*.92),0,1)*.97; f=w*np.interp(hh,[-.6,-.2,.1,.4],[.55,.80,.93,1.]); G=np.clip(f*(.62+.5*dots),0,1)*.97*(1. if b!='m1' else .62)
    m=h.mouth; ez=h.eL[2]; ax=abs(P[:,0])/k; yy=(P[:,1]-m[1])/k; zf=(P[:,2]-ez)/k; lp=np.clip(A['lips']*1.5-.25,0,1); line=np.interp(ax,[0,.12,.27,.42,.62,.75],[.24,.22,.08,-.02,.22,.5]); e=np.exp(-(((P-np.array([0,m[1]-.16*k,m[2]]))/np.array([.10*k,.06*k,.3*k]))**2).sum(1)); B=ss(.03,-.06,yy-line)*ss(-.98,-.72,yy)*ss(-1.35,-1.0,zf)*(1-lp)*(1-.55*e)*(1-ss(.70,.80,ax)); g=noise(P,190,1,9)+.5*noise(P,120,1,4); B=np.clip(B*(.62+.45*np.clip((g+.35)*.9,0,1)),0,1)
    return np.stack([R,G,B],1)
