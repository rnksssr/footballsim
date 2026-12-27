import numpy as np
def sub4(F,A,keep=None):
    """แบ่งสี่เหลี่ยม 1 เป็น 4; A = dict ของข้อมูลต่อจุด"""
    n=len(next(iter(A.values()))); E={};ex=[]
    def mid(a,b):
        k=(a,b) if a<b else (b,a)
        if a==b: return a
        if k not in E: E[k]=n+len(ex); ex.append(k)
        return E[k]
    Q=[];cen=[]
    for f in F: Q.append([mid(f[0],f[1]),mid(f[1],f[2]),mid(f[2],f[3]),mid(f[3],f[0])])
    m=n+len(ex); out=[]
    for i,f in enumerate(F):
        c=m+i; a=Q[i]; cen.append(f)
        for k in range(4): out.append([f[k],a[k],c,a[k-1]])
    ex=np.array(ex); R={}
    for k,v in A.items(): R[k]=np.concatenate([v,(v[ex[:,0]]+v[ex[:,1]])/2,np.stack([v[np.array(F)[:,j]] for j in range(4)]).mean(0)]).astype(v.dtype if v.dtype.kind=='f' else float)
    return np.array(out),R
def tris(F): t=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]); return t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
def compact(t,A):
    u,i=np.unique(t,return_inverse=True); return i.reshape(-1,3),{k:v[u] for k,v in A.items()},u
def clip(t,A,f):
    """ตัดผ้าตรงเส้น f=0 เก็บฝั่ง f>0"""
    n=len(f); E={};ea=[];eb=[];ew=[]
    f=np.where(abs(f)<1e-6,1e-6,f)
    def cut(a,b):
        k=(a,b) if a<b else (b,a)
        if k not in E: E[k]=n+len(ea); w=f[k[0]]/(f[k[0]]-f[k[1]]); ea.append(k[0]);eb.append(k[1]);ew.append(w)
        return E[k]
    P=f[t]>0; s=P.sum(1); out=[t[s==3]]; ex=[]
    for q,p,c in zip(t[(s>0)&(s<3)],P[(s>0)&(s<3)],s[(s>0)&(s<3)]):
        if c==1: i=int(np.argmax(p)); a,b,d=q[i],q[(i+1)%3],q[(i+2)%3]; ex.append([a,cut(a,b),cut(a,d)])
        else: i=int(np.argmin(p)); a,b,d=q[i],q[(i+1)%3],q[(i+2)%3]; x,y=cut(a,b),cut(a,d); ex+=[[x,b,d],[x,d,y]]
    T=np.concatenate([out[0],np.array(ex,int).reshape(-1,3)])
    if ea:
        ea=np.array(ea);eb=np.array(eb);w=np.array(ew)
        A={k:np.concatenate([v,v[ea]*(1-w).reshape((-1,)+(1,)*(v.ndim-1))+v[eb]*w.reshape((-1,)+(1,)*(v.ndim-1))]) for k,v in A.items()}
    T,A,_=compact(T,A); return T,A
def edges(t):
    e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); o=np.concatenate([t[:,2],t[:,0],t[:,1]]); d=e.copy(); e=np.sort(e,1); k=e[:,0].astype(np.int64)*(t.max()+1)+e[:,1]; i=np.argsort(k,kind='stable'); k=k[i]; first=np.r_[True,k[1:]!=k[:-1]]
    U=e[i][first]; same=np.where(k[1:]==k[:-1])[0]; bend=np.stack([o[i][same],o[i][same+1]],1); cnt=np.diff(np.r_[np.where(first)[0],len(k)]); bd=d[i][first][cnt==1]
    return U,bend,bd
def loops(bd):
    nx={a:b for a,b in bd}; L=[]; seen=set()
    for a in list(nx):
        if a in seen: continue
        l=[a]; seen.add(a); b=nx[a]
        while b!=a and b in nx and b not in seen: l.append(b); seen.add(b); b=nx[b]
        L.append(l)
    return sorted(L,key=lambda l:-len(l))
def smooth(p,t,k=.5,it=1,fix=None):
    U,_,_=edges(t); n=len(p); d=np.zeros(n); np.add.at(d,U[:,0],1); np.add.at(d,U[:,1],1); p=p.copy()
    for _ in range(it):
        s=np.zeros_like(p); np.add.at(s,U[:,0],p[U[:,1]]); np.add.at(s,U[:,1],p[U[:,0]]); q=p+(s/np.maximum(d,1)[:,None]-p)*k
        if fix is not None: q[fix]=p[fix]
        p=q
    return p
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)

def split(t,A,f):
    """ผ่าสามเหลี่ยมตามเส้น f=0 แต่ยังต่อกันอยู่"""
    a,X=clip(t,A,f); b,Y=clip(t,A,-f); n=len(X['p']); R={k:np.concatenate([X[k],Y[k]]) for k in X}; T=np.concatenate([a,b+n]); k=np.round(R['p']*2e4).astype(np.int64); u,ix,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); T=inv.reshape(-1)[T]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; return T,{k:v[ix] for k,v in R.items()}
def inner(p,N,t,loop,th=.035,dp=.14,lift=0):
    """พับชายผ้าเข้าด้านในให้ดูหนา"""
    l=np.array(loop); nb={i:[] for i in l}; 
    for a,b,c in t:
        for x,y,z in((a,b,c),(b,c,a),(c,a,b)):
            if x in nb: nb[x]+=[y,z]
    s=set(loop); d=np.array([p[[j for j in nb[i] if j not in s] or [i]].mean(0)-p[i] for i in l]); d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9); P=[p[l]+N[l]*.004,p[l]-d*.018-N[l]*th*.5,p[l]-N[l]*th,p[l]-N[l]*(th+.01)+d*dp]; n=len(l); V=np.concatenate(P); T=[]
    for r in range(3):
        a=np.arange(n)+r*n; b=np.roll(np.arange(n),-1)+r*n; T+=[np.stack([a,a+n,b+n],1),np.stack([a,b+n,b],1)]
    T=np.concatenate(T); return V,T[:,::-1],np.tile(l,4)
def ring(P,close=True):
    """ผิวจากแถวของวง (R,n,3)"""
    R,n=P.shape[:2]; T=[]
    for r in range(R-1): a=np.arange(n)+r*n; b=np.roll(np.arange(n),-1)+r*n; T+=[np.stack([a,b,b+n],1),np.stack([a,b+n,a+n],1)]
    return P.reshape(-1,3),np.concatenate(T)
def resample(q,n):
    q=np.concatenate([q,q[:1]]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]; x=np.linspace(0,s[-1],n,endpoint=False); return np.stack([np.interp(x,s,q[:,i]) for i in range(3)],1)
