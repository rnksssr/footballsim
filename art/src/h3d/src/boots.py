from garment import *
def foot(B,r,s,cache={}):
    t,A=helper(B,r); p=A['p']; k=1 if s=='L' else -1; m=p[:,0]*k>0; f=np.where(m,r.head['foot.'+s][1]+1.2-p[:,1],-1); return clip(t,A,f)
def boot(B,r,s,col=.30,shoe=0):
    """รองเท้าสตั๊ด: ผิวเท้าเรียบ + พื้น + ปุ่ม + เชือก"""
    k=1 if s=='L' else -1; t,A=foot(B,r,s); H=r.head['foot.'+s]; p=A['p']; y0=p[:,1].min(); ho=H[1]-y0; z0,z1=p[:,2].min(),p[:,2].max(); L=z1-z0
    sm=smooth(p,t,.6,26); w=ss(.55,.80,(p[:,2]-z0)/L)[:,None]; q=p*(1-w)+sm*w; q=smooth(q,t,.5,4); N=normals(q,t); q=q+N*.065; zz=(q[:,2]-z0)/L
    # หัวรองเท้าเรียวมน
    c=np.array([np.interp(z,[0,1],[0,0]) for z in zz]); q[:,2]+=.10*ss(.75,1.,zz)
    bot=y0-.05+.045*ss(.35,.48,zz)*ss(.62,.50,zz)+.10*ss(.86,1.05,zz)**2; q[:,1]=np.maximum(q[:,1],bot); A['q']=q; A['zz']=zz; A['yy']=(q[:,1]-y0)/ho
    top=.98+.10*ss(.12,.0,zz)-.30*ss(.10,.26,zz)*ss(.50,.34,zz)*0; f=(H[1]+col*.30*1.0+.10*ss(.35,.05,zz)-.16*ss(.18,.30,zz)*0)-q[:,1]; ut,U=clip(t,A,f)
    f2=U['q'][:,1]-(y0+(.13 if shoe else .02)+.05*ss(.8,1,U['zz'])+.05*ss(.15,0,U['zz'])); up,Up=clip(ut,U,f2); so,So=clip(ut,U,-(f2-.035)); Ns=normals(So['q'],so); So['q']=So['q']+Ns*np.array([.028,.012,.028]); 
    if shoe: So['q'][:,1]-=.115*ss(y0+.16,y0+.02,So['q'][:,1])
    # ปุ่มสตั๊ด
    sq=So['q']; P=[];T=[];n=0; ax=np.median(sq[:,0]); 
    for fz,fx in [(.84,-.30),(.86,.18),(.72,-.40),(.72,.42),(.60,-.36),(.60,.40),(.72,0.02),(.24,-.30),(.24,.28),(.09,-.24),(.09,.24)]:
        z=z0+fz*L; m=abs(sq[:,2]-z)<.09; mid=(sq[m,0].max()+sq[m,0].min())/2; hw=(sq[m,0].max()-sq[m,0].min())/2; x=mid+fx*k*hw*1.55; yb=sq[m,1].min()+.02; a=np.linspace(0,2*np.pi,11)[:-1]; R=[]
        for rr,dy in((.095,0),(.080,-.05),(.056,-.145),(.050,-.155),(.001,-.157)): R.append(np.stack([x+rr*np.cos(a),np.full(10,yb+dy),z+rr*np.sin(a)],1))
        V,F=ring(np.array(R)); P.append(V);T.append(F+n);n+=len(V)
    sp=np.concatenate(P);st=np.concatenate(T)
    # เชือกผูก : หลอดเล็กพาดหลังเท้า
    uq=Up['q']; Nu=normals(uq,up); from scipy.spatial import cKDTree; tr=cKDTree(uq); LP=[];LT=[];n=0
    def tube(c,nn,rd):
        nonlocal n
        d=np.gradient(c,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); b=np.cross(d,nn); b/=np.linalg.norm(b,axis=1,keepdims=True); a=np.linspace(0,2*np.pi,7)[:-1]; V=(c[:,None]+rd*(np.cos(a)[None,:,None]*b[:,None]*1.7+np.sin(a)[None,:,None]*nn[:,None])); V,F=ring(V); LP.append(V);LT.append(F+n);n+=len(V)
    def onsurf(P_,up_):
        for _ in range(3):
            d,i=tr.query(P_,k=6); w=1/(d+1e-3); w/=w.sum(1,keepdims=True); c=(uq[i]*w[:,:,None]).sum(1); nn=(Nu[i]*w[:,:,None]).sum(1); nn/=np.linalg.norm(nn,axis=1,keepdims=True); P_=P_-nn*((P_-c)*nn).sum(1)[:,None]
        return P_+nn*up_,nn
    def ridge(z):
        m=(abs(uq[:,2]-z)<.10); j=np.where(m)[0]; j=j[np.argmax(uq[j,1])]; m2=m&(uq[:,1]>uq[j,1]-.12); return np.array([uq[m2,0].mean(),uq[j,1]+.05,z])
    zs=[z0+L*f_ for f_ in(.36,.43,.50,.57,.64)]; R=[ridge(z) for z in zs]
    for i,c in enumerate(R):
        x=np.linspace(-1,1,13); wd=.20-.012*i; pts=c+np.stack([x*wd,-.10*x*x,np.full(13,0.)+.02*np.sin(i)],1); a,nn=onsurf(pts,.022); tube(a,nn,.017)
        if i<len(R)-1:
            for sg in(1,-1): d=R[i+1]; pts=np.linspace(c+[sg*wd*.95,-.06,0],d+[-sg*wd*.95,-.06,0],11); a,nn=onsurf(pts,.034); tube(a,nn,.015)
    lp=np.concatenate(LP);lt=np.concatenate(LT); _,ii=tr.query(lp); 
    return dict(up=(up,Up),so=(so,So),st=(sp,st),la=(lp,lt,Up['W'][ii]),foot=r.i['foot.'+s],top=H[1]+col*.3)
def sock(B,r,s,a=.13,th=.045,pad=1.):
    t,A=helper(B,r,1); p=A['p']; k=1 if s=='L' else -1; h=r.head['lowerleg01.'+s]; f_=r.head['foot.'+s]; d=f_-h; LL=d@d; tt=(p-h)@d/LL; w=wsum(r,A['W'],[x+'.'+s for x in('lowerleg01','lowerleg02','foot','upperleg02')]); f=np.where((p[:,0]*k>0)&(w>.3),np.minimum(tt-a,1.10-tt+ .0),-1); t,A=clip(t,A,f); p=A['p']; tt=(p-h)@d/LL; N=normals(p,t); c=h+np.outer(tt,d); an=np.arctan2((p-c)[:,0]*k,(p-c)[:,2]); q=p+N*(th+.022*ss(a+.085,a+.075,tt)+pad*.055*ss(1.0,.5,abs(an))*ss(a+.14,a+.24,tt)*ss(.78,.66,tt)+.012*np.sin(tt*150)*ss(.80,.9,tt))[:,None]; A['q']=q; A['uv']=np.stack([abs(an)/np.pi,1-(tt-a)/(1.1-a)],1); return t,A
