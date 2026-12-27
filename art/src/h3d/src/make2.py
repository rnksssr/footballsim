"""ส่งออกตัวละครเป็นไฟล์ย่อย : ตัว ผม ชุด บีบอัดให้เล็กสำหรับมือถือ"""
from wear2 import *; import gzip,struct
NB=len(RB); OUT='/home/claude/h3d/cast/'
MOR=dict(blink={'eye-left-closure':1.0,'eye-right-closure':1.0},smile={'mouth-retraction':1.0,'mouth-corner-puller':.22,'eye-left-slit':.16,'eye-right-slit':.16},grin={'mouth-upward-retraction':.92,'mouth-retraction':.95,'mouth-parling':.10,'eye-left-slit':.26,'eye-right-slit':.26,'eyebrows-left-extern-up':.12,'eyebrows-right-extern-up':.12},brow={'eyebrows-left-up':1.,'eyebrows-right-up':1.},sad={'mouth-depression':.55,'mouth-elevation':.25,'eyebrows-left-inner-up':1.,'eyebrows-right-inner-up':1.,'eye-left-slit':.25,'eye-right-slit':.25})
# ---------- บีบอัด ----------
class Pack:
    def __init__(s,**h): s.b=bytearray(); s.h=h
    def raw(s,x): o=len(s.b); s.b+=x; return o
    def d16(s,a):
        a=np.round(np.asarray(a,float)).astype(np.int32).reshape(len(a),-1); assert abs(a).max(initial=0)<32768; d=np.diff(a,axis=0,prepend=0).T.ravel(); d=((d+32768)%65536)-32768; z=np.where(d<0,-2*d-1,2*d).astype(np.uint16); o=s.raw((z&255).astype(np.uint8).tobytes()); s.raw((z>>8).astype(np.uint8).tobytes()); return ['s',o,len(a),a.shape[1]]
    def d8(s,a): a=np.round(np.asarray(a,float)).astype(np.int32).reshape(len(a),-1); d=(np.diff(a,axis=0,prepend=0).T.ravel()&255).astype(np.uint8); return ['b',s.raw(d.tobytes()),len(a),a.shape[1]]
    def idx(s,t):
        f=t.ravel().astype(np.int64); d=np.diff(f,prepend=0); z=np.where(d<0,-2*d-1,2*d); o=s.raw((z&255).astype(np.uint8).tobytes()); s.raw((z>>8&255).astype(np.uint8).tobytes()); s.raw((z>>16).astype(np.uint8).tobytes()); return ['i',o,len(f),1]
    def save(s,name):
        j=json.dumps(s.h,separators=(',',':')).encode(); d=struct.pack('<I',len(j))+j+bytes(s.b); z=gzip.compress(d,9,mtime=0); open(OUT+name+'.bin','wb').write(z); print(name,len(d)//1024,'->',len(z)//1024,'KB',flush=True); return len(z)
SCL=1700.
def order(t,n):
    """เรียงจุดตามลำดับที่ใช้"""
    f=t.ravel(); u,i=np.unique(f,return_index=True); o=u[np.argsort(i)]; m=np.full(n,-1); m[o]=np.arange(len(o)); return m[t],o
def putmesh(K,e):
    """e: name L N t uv W ao aux(2) mor{name:(dL,dN)}"""
    t,o=order(e['t'],len(e['L'])); e['ord']=e['src'][o] if 'src' in e else o; g=lambda k: np.asarray(e[k])[o]; n=len(o); W=g('W'); j,w=top4(W); s_=np.argsort(np.where(w>0,j,255),1,kind='stable'); j=np.take_along_axis(j,s_,1); w=np.take_along_axis(w,s_,1); j=np.where(w>0,j,0); h=dict(n=e['name'],p=K.d16(g('L')*SCL),r=K.d8(nz(g('N'))*127),a=K.d8(np.clip(g('ao'),0,1)*255),j=K.d8(j),w=K.d8(w),i=K.idx(t))
    if e.get('uv') is not None: h['u']=K.d16(np.clip(g('uv'),-.99,.99)*32767 if e.get('suv') else np.clip(g('uv'),0,1)*32767)
    if e.get('aux') is not None: h['x']=K.d8(np.clip(g('aux'),0,1)*255)
    if e.get('mor'):
        h['m']={}
        for k,(a,b) in e['mor'].items():
            a=np.asarray(a)[o]; b=np.asarray(b)[o]; sa=max(abs(a).max(),1e-5)/32000; big=abs(a).max()>.12; sa=max(abs(a).max(),1e-5)/(2000 if big else 127); sb=max(abs(b).max(),1e-5)/127; h['m'][k]=[float(sa),(K.d16 if big else K.d8)(a/sa),float(sb),K.d8(b/sb)]
    return h
import ctypes as C_; SL=C_.CDLL('/home/claude/h3d/src/libsimp.so')
FACES=dict(shirt=13000,shorts=5600,trouser=8600,jacket=15500,long=13500,romper=9000,gown=9000,boot=5200,shoe=5200,sole=4200,ssole=3000,sock=3000,lapel=2200,bib=1800)
def thin(e,target):
    """ลดสามเหลี่ยม โดยดูความต่างของทุกท่า"""
    t=e['t']; n=len(e['L']); mor=e.get('mor') or {}
    if len(t)<=target: return e
    S=np.stack([e['L']]+[e['L']+m[0] for m in mor.values()]).astype(np.float32); k=np.round(e['L']*2000).astype(np.int64); _,inv,cnt=np.unique(k,axis=0,return_inverse=True,return_counts=True); lock=(cnt[inv.reshape(-1)]>1); _,_,bd=edges(t); lock[np.unique(bd)]=True; T_=np.ascontiguousarray(t,np.int32).copy(); m=SL.simp(S.ctypes.data_as(C_.c_void_p),len(S),n,T_.ctypes.data_as(C_.c_void_p),len(t),lock.astype(np.int8).ctypes.data_as(C_.c_void_p),int(target)); T_=T_[:m]; u,i=np.unique(T_,return_inverse=True); f=dict(e); f['t']=i.reshape(-1,3)
    for q in('L','N','P','PN','W','uv','ao','aux'):
        if f.get(q) is not None: f[q]=np.asarray(f[q])[u]
    if mor: f['mor']={a:(b[0][u],b[1][u]) for a,b in mor.items()}
    f['src']=u; print('  ย่อ',e['name'],len(t),'->',m,'จุด',n,'->',len(u),'ล็อก',int(lock.sum())); return f
def tob(W,R,T,P,N): l,M=ilbs(W,R,T,P); return l,nz(np.linalg.solve(M,N[:,:,None])[:,:,0])
def top4(W):
    i=np.argsort(-W,1,kind='stable')[:,:4]; w=np.take_along_axis(W,i,1); w=w/w.sum(1,keepdims=True); q=np.round(w*255).astype(int); q[:,0]+=255-q.sum(1); return i.astype(np.int32),q.astype(np.int32)
# ---------- ตกแต่งผ้าหลังจำลอง ----------
CREW=[(-.085,.006),(-.080,.034),(-.01,.038),(.035,.026),(.050,.002),(.03,-.012),(-.06,-.02)]
STAND=[(-.085,.010),(-.078,.044),(.04,.060),(.20,.052),(.30,.030),(.315,.004),(.29,-.016),(.10,-.022),(-.06,-.02)]
def f_top(c,cl,x,rec,col):
    """เสื้อคอกลม/คอตั้ง"""
    ct=cl.t; G,d=rec['G'],rec['d']; cx=smooth(x,ct,.4,2)
    if not hasattr(cl,'lps'): L=[l for l in loops(edges(ct)[2]) if len(l)>12]; cl.neck=max(L,key=lambda l:cl.A['p'][l,1].mean()); cl.lps=[l for l in L if l is not cl.neck]
    nk=np.array(cl.neck); nq=resample(cx[nk],110)
    for _ in range(14): nq=(np.roll(nq,1,0)+nq*2+np.roll(nq,-1,0))/4
    cx[nk]=nq[cKDTree(nq).query(cx[nk])[1]]; near=cKDTree(nq).query(cx)[0]; fx=np.ones(len(cx),bool); fx[near<.45]=0; fx[nk]=1; cx=smooth(cx,ct,.5,12,fix=fx); D0,G0=geo.sample(G,d,cx); m0=(near<.6)&(D0<.03); cx[m0]+=G0[m0]*(.03-D0[m0])[:,None]; cn=normals(cx,ct); nt,vi,uv,pn=cl.tri; O={}
    P=[cx[vi]];N=[cn[vi]];T=[nt];U=[uv];W=[cl.W[vi]];n=len(vi); uvv=np.zeros((len(cx),2)); uvv[vi]=uv
    for l in cl.lps: V,t,i=inner(cx,cn,ct,l); P.append(V);N.append(hemn(V,t,cn[i]));T.append(t+n);U.append(uvv[i]);W.append(cl.W[i]);n+=len(V)
    O[cl.n]=[np.concatenate(q) for q in(P,N,T,U,W)]
    n=110; q2=resample(cx[nk],n)
    for _ in range(4): q2=(np.roll(q2,1,0)+q2*2+np.roll(q2,-1,0))/4
    ii=cKDTree(cx[nk]).query(q2)[1]; Nn=cn[nk][ii]
    for _ in range(10): Nn=(np.roll(Nn,1,0)+Nn+np.roll(Nn,-1,0))/3
    Nn=nz(Nn); tg=nz(np.roll(q2,-1,0)-np.roll(q2,1,0)); up=np.cross(tg,Nn); up*=np.sign(up[:,1].mean()); up=nz(up+[0,.25 if col is CREW else .9,0]); D,Gd=geo.sample(G,d,q2); q2=q2+Gd*np.clip(.05-D,0,.1)[:,None]; m=len(col); V,t=ring(np.array([q2+up*a+Nn*b for a,b in col]))
    if (normals(V,t)[2*n:3*n]*Nn).sum()<0: t=t[:,::-1]
    if not hasattr(cl,'cs'): a=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q2,axis=0),axis=1))]; cl.cs=(np.stack([np.tile(a,m),np.repeat(np.linspace(0,1,m),n)],1)/6,np.tile(cl.W[nk][ii],(m,1)))
    O['collar']=[V,normals(V,t),t,*cl.cs]; return O
def f_leg(c,cl,x,rec):
    st=cl.t; sx=smooth(x,st,.4,2); sn=normals(sx,st); p=cl.A['p']; lt=cl.A['lt']; long=cl.n=='trouser'; su=np.stack([.25+p[:,0]/11,.83-np.clip(lt,-.2,2)/(1.2 if not long else 2.7)],1); su[:,0]=np.where(p[:,2]<.15,1-su[:,0],su[:,0]); P=[sx];N=[sn];T=[st];U=[su];W=[cl.W];n=len(sx)
    if not hasattr(cl,'lps'): cl.lps=[l for l in loops(edges(st)[2]) if len(l)>12 and p[l,1].mean()<c.H['upperleg01.L'][1]-.3]
    for l in cl.lps: V,t,i=inner(sx,sn,st,l); P.append(V);N.append(hemn(V,t,sn[i]));T.append(t+n);U.append(su[i]);W.append(cl.W[i]);n+=len(V)
    return {cl.n:[np.concatenate(q) for q in(P,N,T,U,W)]}
def onsurf(tr,q,N,P,up,k=8):
    for _ in range(3): d,i=tr.query(P,k=k); w=1/(d+.02)**2; w/=w.sum(1,keepdims=True); c=(q[i]*w[:,:,None]).sum(1); nn=nz((N[i]*w[:,:,None]).sum(1)); P=P-nn*((P-c)*nn).sum(1)[:,None]
    return P+nn*np.reshape(up,(-1,1)),nn,i[:,0]
def sheet(P,close=False):
    """แผ่นตาราง (R,n,3) -> สามเหลี่ยม"""
    R,n=P.shape[:2]; a=(np.arange(R-1)[:,None]*n+np.arange(n-1)[None]).ravel(); T=np.concatenate([np.stack([a,a+1,a+n+1],1),np.stack([a,a+n+1,a+n],1)]); return P.reshape(-1,3),T
def f_jacket(c,cl,x,rec):
    ct=cl.t; cx=smooth(x,ct,.4,3); A=cl.A; p=A['p']; nk=cl.nk
    if not hasattr(cl,'lps'): cl.lps=[l for l in loops(edges(ct)[2]) if len(l)>12 and set(l)!=set(nk)]
    # เส้นคอวี: เริ่มที่กระดุม ไล่ขึ้นซ้าย อ้อมคอ ลงขวา
    i0=int(np.argmin(p[nk,1]+5*(p[nk,2]<c.zc))); lo=np.roll(nk,-i0); 
    if p[lo[len(lo)//5],0]<0: lo=np.r_[lo[:1],lo[1:][::-1]]
    m=161; q=np.concatenate([cx[lo],cx[lo[:1]]]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.concatenate([p[lo],p[lo[:1]]]),axis=0),axis=1))]; s/=s[-1]; u=np.linspace(0,1,m); u=.5+.5*np.sign(u-.5)*(abs(2*u-1))**1.; E=np.stack([np.interp(u,s,q[:,k]) for k in range(3)],1); k5=E.copy()
    for _ in range(10): k5[1:-1]=(k5[:-2]+2*k5[1:-1]+k5[2:])/4
    E=k5; near=cKDTree(E); d,i=near.query(cx[lo]); cx[lo]=E[i]; dd=near.query(cx)[0]; fx=np.ones(len(cx),bool); fx[dd<.30]=0; fx[lo]=1; cx=smooth(cx,ct,.5,8,fix=fx); cn=normals(cx,ct); tr=cKDTree(cx)
    nt,vi,uv,pn=cl.tri; P=[cx[vi]];N=[cn[vi]];T=[nt];U=[uv];W=[cl.W[vi]];n=len(vi); uvv=np.zeros((len(cx),2)); uvv[vi]=uv
    for l in cl.lps: V,t,i=inner(cx,cn,ct,l,.05,.2); P.append(V);N.append(hemn(V,t,cn[i]));T.append(t+n);U.append(uvv[i]);W.append(cl.W[i]);n+=len(V)
    # ปกเสื้อ
    v=np.minimum(u,1-u)*2; Q=np.stack([np.interp(u,s,np.r_[p[lo,k],p[lo[0],k]]) for k in range(3)],1); fr=.5; f=c.b[0]=='f'; w=np.interp(v,[0,.03,.22,.42,.45,.462,.50,.62,1],np.array([.0,.12,.50,.84,.78,.40,.47,.47,.42])*(.92 if not f else .72)); tg=nz(np.gradient(E,axis=0)); _,nn,_=onsurf(tr,cx,cn,E,0); out=np.cross(tg,nn); out*=np.where((out*(E-np.array([0,0,0])-[0,E[:,1].mean(),E[:,2].mean()])).sum(1)>0,1,1)[:,None]; sgn=np.sign((out[10:40]*np.array([1,0,0])).sum()); out=nz(out*sgn+np.array([0,.0,0])); 
    for _ in range(6): out[1:-1]=nz(out[:-2]+2*out[1:-1]+out[2:])
    up=np.interp(v,[.38,.46,.5,1],[0,-.35,-.6,-.4]); L=9; G_=[]; G_.append(E-nn*.05); G_.append(E+nn*.045+out*-.02)
    a=np.linspace(0,1,L)[1:]
    for a_ in a: pt=E+out*(w*a_)[:,None]+np.array([0,1.,0])*(w*a_*np.interp(v,[0,.36,.44,.5,.7,1],[.0,.06,.10,-.10,-.20,-.25]))[:,None]; pt,n2,_=onsurf(tr,cx,cn,pt,.050+.045*np.interp(v,[0,.4,.6,1],[.2,.6,1,1])*(1-a_)**.7); G_.append(pt)
    pt,n2,_=onsurf(tr,cx,cn,G_[-1],.012); G_.append(pt+out*.012); GV=np.array(G_); V,t=sheet(GV); nv=normals(V,t); 
    if (nv.reshape(GV.shape)[5]*nn).sum()<0: t=t[:,::-1]; nv=-nv
    if not hasattr(cl,'lw'): cl.lw=cl.W[cKDTree(p).query(np.tile(Q,(len(GV),1))*.6+.4*p[tr.query(V)[1]])[1]]
    O={cl.n:[np.concatenate(q) for q in(P,N,T,U,W)],'lapel':[V,nv,t,np.stack([np.tile(u,len(GV))*4%1,np.repeat(np.linspace(0,1,len(GV)),m)],1),cl.lw]}
    # กระดุม
    B=[];BT=[];bw=[];n=0
    for k_,dy in enumerate((-.10,-.92)):
        y=p[lo[0],1]+dy; pt=np.array([[.05,y,0]]); j=np.argmin(np.hypot(p[:,0]-.05,p[:,1]-y)+9*(p[:,2]<c.zc)); pt,n1,_=onsurf(tr,cx,cn,cx[j:j+1],.018); a=np.linspace(0,2*np.pi,15)[:-1]; e1=nz(np.cross([0,1,0],n1)); e2=np.cross(n1,e1); R=[]
        for rr,h in((.072,0),(.070,.022),(.054,.030),(.001,.022)): R.append(pt+rr*(np.cos(a)[:,None]*e1+np.sin(a)[:,None]*e2)+n1*h)
        V,t=ring(np.array(R)); t=t if (normals(V,t)*n1).sum()>0 else t[:,::-1]; B.append(V);BT.append(t+n);bw.append(np.tile(cl.W[j],(len(V),1)));n+=len(V)
    V=np.concatenate(B);t=np.concatenate(BT); O['button']=[V,normals(V,t),t,None,np.concatenate(bw)]; return O
def bib(c):
    """เสื้อเชิ้ตด้านใน ปกเชิ้ต และเนกไท (ท่าพัก)"""
    r=c.r; H=c.H; t,A=helper(c.B,r); p=A['p']; nb=H['neck01']; f=c.b[0]=='f'; ny,ns=(.13,.36) if not f else (-.02,.42); fn=(nb[1]+ny-ns*(p[:,2]-nb[2]))-p[:,1]; arm=wsum(r,A['W'],[f'{b}.{q}' for q in 'LR' for b in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]); yb=H['spine02'][1]-.45
    tn,An=clip(t,{k:v.copy() for k,v in A.items()},np.minimum(fn,p[:,1]-(nb[1]-1.6))); lp=max((l for l in loops(edges(tn)[2]) if len(l)>12),key=lambda l:An['p'][l,1].mean()); lp=np.array(lp)
    vb=H['spine02'][1]+c.vee[0]; hv=np.interp(p[:,1],[vb-.5,vb,vb+.5*(nb[1]-vb),nb[1]+.3],[0,.0,c.vee[1]*.52,c.vee[1]]); m_=(p[:,2]>c.zc-.35); t,A=clip(t,A,np.minimum(np.minimum(fn,p[:,1]-(vb-.35)),np.minimum(np.where(p[:,1]>nb[1]-.55,9,hv+.34-abs(p[:,0])),np.where(m_|(p[:,1]>nb[1]-.55),1.,-1.)))); yb=vb-.35; N=normals(A['p'],t); hq=np.interp(A['p'][:,1],[vb-.5,vb,vb+.5*(nb[1]-vb),nb[1]+.3],[0,.0,c.vee[1]*.52,c.vee[1]]); q=smooth(A['p'],t,.5,3)+N*np.interp(abs(A['p'][:,0])-hq,[-.05,.30],[.045,.0])[:,None]; N=normals(q,t); W=redW(r,A['W']); O=dict(bib=[q,N,t,np.stack([.5+q[:,0]/4,np.clip((q[:,1]-yb)/6,0,1)],1),W]); fr=q[:,2]>c.zc; from scipy.interpolate import LinearNDInterpolator as LI,NearestNDInterpolator as NI; zf=LI(q[fr][:,:2],q[fr][:,2]); zn=NI(q[fr][:,:2],q[fr][:,2]); z=lambda x,y: np.where(np.isnan(zf(x,y)),zn(x,y),zf(x,y))
    # ปกเชิ้ต
    n=90; L=An['p'][lp]; i0=int(np.argmax(L[:,2])); L=np.roll(L,-i0,0); L=L if L[len(L)//8,0]>0 else np.r_[L[:1],L[1:][::-1]]; lc=np.concatenate([L,L[:1]]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(lc,axis=0),axis=1))]; s/=s[-1]; gap=.012; u=np.linspace(gap,1-gap,n); b=np.stack([np.interp(u,s,lc[:,k]) for k in range(3)],1)
    for _ in range(12): b[1:-1]=(b[:-2]+2*b[1:-1]+b[2:])/4
    ce=b.mean(0); o=b-ce; o[:,1]=0; o=nz(o); v=np.minimum(u,1-u)*2; h=np.interp(v,[0,.3,1],[.12,.24,.34]); fl=np.interp(v,[0,.05,.16,.35,1],[.58,.66,.50,.44,.46]); U=np.array([0,1.,0]); fw=np.interp(v,[0,.12,.3],[1,.6,0])[:,None]*np.array([0,0,1.]); sd=np.interp(v,[0,.05,.2],[.30,.22,0])*np.where(u<.5,1,-1); R=[b+o*.03-U*.06,b+U*(h*.9)[:,None]+o*.035,b+U*h[:,None]+o*.065]
    for a_ in(.25,.5,.75,1.): R.append(b+U*(h-fl*a_)[:,None]+o*(.075+.10*a_)+fw*.10*a_+np.array([1.,0,0])*(sd*a_)[:,None])
    if f: return O
    R=np.array(R); 
    for j in range(3,len(R)): zz=z(R[j][:,0],R[j][:,1])+.05; m=(v<.30)&(R[j][:,1]<b[:,1]+.05); R[j][m,2]=np.maximum(R[j][m,2],zz[m])
    V,t=sheet(R); nv=normals(V,t); 
    if (nv.reshape(R.shape)[4]*o).sum()<0: t=t[:,::-1]; nv=-nv
    wi=redW(r,An['W'])[lp][cKDTree(An['p'][lp]).query(b)[1]]; O['scol']=[V,nv,t,None,np.tile(wi,(len(R),1))]
    if not f: # เนกไท
        y0=b[0,1]+.10; y1=yb+.52; ys=np.r_[np.linspace(y0,y0-.36,7),np.linspace(y0-.40,y1,22)]; hw=np.interp(ys,[y1,y1+1.,y0-.40,y0-.36,y0-.18,y0],[.34,.30,.135,.13,.19,.17]); up=np.interp(ys,[y1,y0-.6,y0-.40,y0-.36,y0-.2,y0],[.06,.06,.07,.14,.17,.13]); xs=np.linspace(-1,1,9); X=hw[:,None]*xs[None]; Y=np.tile(ys[:,None],(1,9)); Z=z(X*0,Y)+up[:,None]-.35*np.abs(X)**1.6-.02*(abs(xs)>.95); V,t=sheet(np.stack([X,Y,Z],2)); nv=normals(V,t)
        if nv[:,2].mean()<0: t=t[:,::-1]; nv=-nv
        O['tie']=[V,nv,t,np.stack([.5+X.ravel()*1.2,np.clip((Y.ravel()-y1)/4,0,1)],1),W[cKDTree(q).query(V)[1]]]
    return O
def f_gown(c):
    r=c.r; H=c.H; t,A,wy=c.bod; q=A['q']; N=A['N']; W=redW(r,A['W']); O={}; u=np.linspace(0,1,.5.__int__() or 1)
    tr=cKDTree(q); n=180; th=np.linspace(0,2*np.pi,n,endpoint=False); y0=wy-.30; m=abs(q[:,1]-y0)<.12; cx,cz=0,q[m,2].mean(); an=np.arctan2(q[m,0]-cx,q[m,2]-cz); rad=np.hypot(q[m,0],q[m,2]-cz); o=np.argsort(an); r0=np.interp(th,(an[o])%(2*np.pi) if 0 else np.sort(an%(2*np.pi)),rad[np.argsort(an%(2*np.pi))],period=2*np.pi)
    for _ in range(8): r0=(np.roll(r0,1)+2*r0+np.roll(r0,-1))/4
    rows=46; ys=np.linspace(y0+.10,.06,rows); f=(ys[0]-ys)/(ys[0]-ys[-1]); rng=np.random.default_rng(4); ph=rng.uniform(0,6.28,6); fold=sum(a*np.sin(k*th+p_+.6*np.sin(2*th+p_)) for a,k,p_ in((.45,11,ph[0]),(.35,17,ph[1]),(.25,23,ph[2]),(.2,7,ph[3]))); R=[]
    for y,g in zip(ys,f): rr=r0*(1.03+.22*ss(0,.16,g))+3.1*g**1.35*(1+.10*np.cos(th-np.pi))+fold*.30*ss(.05,.8,g); R.append(np.stack([cx+rr*np.sin(th),np.full(n,y),cz+rr*np.cos(th)*(1+.18*g*(np.cos(th)<0))],1))
    V,tt=ring(np.array(R)); nv=normals(V,tt); 
    if (nv*(V-[0,0,cz])*[1,0,1]).sum()<0: tt=tt[:,::-1]; nv=-nv
    w=np.zeros((len(V),NB)); g=np.repeat(f,n); w[:,RI['root']]=ss(0,.12,g)*.9+.1; w[:,RI['spine05']]=1-w[:,RI['root']]; O['gown']=[np.concatenate([q,V]),np.concatenate([N,nv]),np.concatenate([t,tt+len(q)]),np.concatenate([np.stack([.5+q[:,0]/5,np.full(len(q),.9)],1),np.stack([np.tile(th/6.2832,rows),1-np.repeat(f,n)],1)]),np.concatenate([W,w])]; return O
def feet(c,shoe=0):
    """ถุงเท้า รองเท้า"""
    B,r=c.B,c.r; O={}
    def ad(nm,V,N,t,uv,W):
        N=normals(V,t) if N is None else N; o=O.setdefault(nm,[[],[],[],[],[],0]); o[0].append(V);o[1].append(N);o[2].append(t+o[5]);o[3].append(uv if uv is not None else np.zeros((len(V),2)));o[4].append(W);o[5]+=len(V)
    for s in 'LR':
        if not shoe: t,A=sock(B,r,s,.13); x=A['q']; N=normals(x,t); W=redW(r,A['W']); ad('sock',x,N,t,A['uv'],W); l=max(loops(edges(t)[2]),key=lambda l:A['p'][l,1].mean()); V,q,i=inner(x,N,t,l,.03,.10); ad('sock',V,None,q,A['uv'][i],W[i])
        b=boot(B,r,s,.12 if shoe else .30,shoe)
        for nm,key in((('shoe','up'),('ssole','so')) if shoe else (('boot','up'),('sole','so'))):
            t,A=b[key]; x=A['q']; N=normals(x,t); W=redW(r,A['W']); ad(nm,x,N,t,np.stack([A['zz'],np.clip(A['yy'],0,1)],1),W)
            if key=='up': l=max(loops(edges(t)[2]),key=lambda l:A['q'][l,1].mean()); V,q,i=inner(x,N,t,l,.05,.12); ad(nm,V,None,q,np.tile([.02,.97],(len(i),1)),W[i])
        if not shoe: Wf=np.zeros((1,len(r.names))); Wf[0,b['foot']]=1; V,t=b['st']; ad('sole',V,None,t,np.tile([.5,0],(len(V),1)),redW(r,np.tile(Wf,(len(V),1))))
        V,t,w=b['la']; ad('slace' if shoe else 'lace',V,None,t,None,redW(r,w))
    return {k:[np.concatenate(x) for x in v[:5]] for k,v in O.items()}
