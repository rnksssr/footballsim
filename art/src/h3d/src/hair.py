from headgeo import *
def surf(h,body):
    """ตาราง SDF ของหัว เพื่อฉายจุดลงผิว"""
    p,t,n=body; lo=np.array([-1.3,h.y-1.4,-1.2])*[h.k,1,h.k]; hi=np.array([1.3,h.y+1.5,2.2])*[h.k,1,h.k]; m=((p[t]>lo).all(2)&(p[t]<hi).all(2)).any(1); g=geo.grid(lo,hi,.045*h.k); return g,geo.sdf(g,p,n,t[m],.5*h.k,1)
def proj(S,q,off=0,it=3):
    g,d=S
    for _ in range(it): D,G=geo.sample(g,d,q); q=q-G*(np.clip(D,-.5,.5)-off)[:,None]
    return q,geo.sample(g,d,q)[1]
def front(S,q,off=0):
    """ยิงจากด้านหน้าเข้าหาผิวหน้า"""
    g,d=S; q=q.copy(); 
    for _ in range(80): D,_g=geo.sample(g,d,q); q[:,2]-=np.clip(D-off,-.02,.08)*.9
    return q,geo.sample(g,d,q)[1]
def brows(h,S,rng,n=420,thick=1.,w=.0062,ln=.135,big=1.,dy=0.,arch=1.):
    k=h.k; out=[]
    for s in(1,-1):
        t=rng.random(n)**.9; X=np.array([.115,.24,.38,.50,.60])*big; Y=np.array([.160,.190,.215,.208,.150]); W=np.array([.050,.052,.044,.030,.010])*thick; x=np.interp(t,np.linspace(0,1,5),X); yc=np.interp(t,np.linspace(0,1,5),.17+(Y-.17)*arch+dy); wd=np.interp(t,np.linspace(0,1,5),W); a=rng.uniform(-1,1,n)
        q=np.stack([s*x*k,h.y+(yc+a*wd)*k,np.full(n,h.eL[2]+.75*k)],1); q,N=front(S,q,.004*k)
        ang=np.radians(np.interp(t,[0,.12,.45,1],[78,52,20,-22])-a*22+rng.normal(0,7,n)); d0=np.stack([s*np.cos(ang),np.sin(ang),np.zeros(n)],1); d0=nz(d0-N*(d0*N).sum(1)[:,None]); seg=3; D_=np.stack([nz(d0+N*c+np.array([s*.12*i,-.10*i,0])) for i,c in enumerate((.25,.05,-.10))],1); L=ln*k*rng.uniform(.6,1.1,n)*np.interp(t,[0,.15,.8,1],[.7,1,1,.75])
        out.append(strand(q,D_,L,np.full(n,w*k)*rng.uniform(.8,1.2,n),N,seg,np.cross(N,d0)))
    return join(out)
def join(L):
    P=[];T=[];s=[];i=[];n=0;m=0
    for p,t,a,b in L: P.append(p);T.append(t+n);s.append(a);i.append(b+m);n+=len(p);m+=b.max()+1
    return np.concatenate(P),np.concatenate(T),np.concatenate(s),np.concatenate(i)
def lashes(B,v,h,rng,n=90,ln=1.,w=.0055):
    out=[]; k=h.k
    for sd,s in(('l',1),('r',-1)):
        for G,up in((1,1),(2,0)):
            F=B.F[B.G==f'helper-{sd}-eyelashes-{G}']; u=np.unique(F); p=v[u]; c=np.array([s*h.eL[0],h.y,h.eL[2]-.02]); r_=np.linalg.norm((p-c)*[1,1,1],axis=1); upm=p[:,1].mean()>h.y
            # แยกแถวโคนกับแถวปลายตามระยะจากลูกตา
            x=p[:,0]*s; o=np.argsort(x); bins=np.linspace(x.min(),x.max(),18); R=[];Tp=[]
            for a,b in zip(bins[:-1],bins[1:]):
                m=(x>=a-1e-6)&(x<=b+1e-6)
                if m.sum()<2: continue
                q=p[m]; e=r_[m]; R.append(q[np.argmin(e)]); Tp.append(q[np.argmax(e)])
            if len(R)<3: continue
            R=np.array(R);Tp=np.array(Tp); m=n if upm else n//2; t=np.sort(rng.random(m))*(len(R)-1); i=np.minimum(t.astype(int),len(R)-2); f=(t-i)[:,None]; a=R[i]*(1-f)+R[i+1]*f; b=Tp[i]*(1-f)+Tp[i+1]*f; d=b-a; L=np.linalg.norm(d,axis=1)*ln*(1. if upm else .6)*rng.uniform(.75,1.1,m); d=nz(d+rng.normal(0,.04,(m,3))*k); up_=np.array([0,1. if upm else -1.,0]); D_=np.stack([nz(d-up_*.35),nz(d),nz(d+up_*.55)],1); out.append(strand(a,D_,L,np.full(m,w*k),None,3,np.tile([1.,0,0],(m,1))))
    return join(out)
def crop(h,S,head,rng,n=4200,ns=9000,top=1.,w=.0095,seg=4,lift=1.,part=.55,clump=.55,nc=230,rough=.07,front=1,slen=1.,full=0,flat=0.,back=0.):
    """ทรงนักบอลสมัยใหม่ : ข้างไล่เฟด บนยาวเซ็ตปัดขึ้นเฉียงข้าง"""
    p,t,N=head; k=h.k; H=h.hair(p); y=(p[:,1]-h.y)/k; tp=ss(.50,.74,y)*ss(-.005,.05,H); out=[];NN=[]
    i,b=scatter(p,t,n,rng,tp); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); ci=rng.choice(n,nc,replace=False); c=np.linalg.norm(q[:,None]-q[ci][None],axis=2).argmin(1); cl=rng.normal(0,.16,(nc,3))[c]+rng.normal(0,rough,(n,3)); x=q[:,0]/k; z=(q[:,2]-h.c[2])/k; fr=ss(-.1,.85,z); d=nz(np.stack([part+.25*x,.30+.75*fr,.50*fr-.80*(1-fr)-back],1)+cl); yy=(q[:,1]-h.y)/k; hh=h.hair(q); L=(.22+.20*fr)*top*k*rng.uniform(.82,1.08,n)*rng.uniform(.85,1.15,nc)[c]*(.30+.70*ss(.52,.84,yy))*(.45+.55*ss(.0,.16,hh)); D_=[]
    for j in range(seg): a=j/(seg-1); D_.append(nz(d*(.30+.75*a)+Nn*(.95-.72*a)*lift+np.array([.22,-.42,.10])*a*a))
    D_=np.stack(D_,1); g=q[ci][c]-q; pull=nz(g+1e-6)*np.minimum(np.linalg.norm(g,axis=1),.10*k)[:,None]/(L[:,None]+1e-6)*clump; D_=nz(D_+pull[:,None]*np.linspace(0,1.3,seg)[None,:,None]); sd=nz(np.cross(D_[:,1],Nn))+rng.normal(0,.30,(n,3)); V,T,s_,I=strand(q-Nn*.01*k,D_,L,np.full(n,w*k)*rng.uniform(.7,1.25,n),Nn,seg,sd); out.append((V,T,s_,I)); NN.append(np.repeat(nz(Nn+.55*D_[:,1]),seg*2+1,0))
    if ns:
        sidew=ss(.03,.12,H)*(1-tp*.85)*np.interp(y,[-.3,-.05,.15,.35,.5],[.0,.10,.55,1,1] if not full else [.15,.7,1,1,1])*(1 if front else ss(34,58,abs(h.theta(p)))); i,b=scatter(p,t,ns,rng,sidew); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); yy=(q[:,1]-h.y)/k; L=np.interp(yy,[-.3,-.05,.2,.42,.6,.8],[.03,.04,.07,.12,.17,.22] if not full else [.10,.13,.17,.21,.25,.28])*slen*k*rng.uniform(.75,1.2,ns); d=np.tile([0,-.62,-.62],(ns,1))+rng.normal(0,.12,(ns,3)); d=nz(d-Nn*(d*Nn).sum(1)[:,None]); up_=np.interp(yy,[.2,.6],[.16,.34])[:,None]; D_=nz(d+Nn*up_)[:,None]; sd=np.cross(d,Nn); V,T,s_,I=strand(q-Nn*.003*k,D_,L,np.full(ns,w*.62*k)*rng.uniform(.7,1.2,ns),Nn,1,sd); out.append((V,T,s_,I)); NN.append(np.repeat(nz(Nn+.2*d),3,0))
    V,T,s_,I=join(out); return V,T,s_,I,np.concatenate(NN)
def fps(q,n,rng):
    i=[int(rng.integers(len(q)))]; d=np.linalg.norm(q-q[i[0]],axis=1)
    for _ in range(n-1): j=int(d.argmax()); i.append(j); d=np.minimum(d,np.linalg.norm(q-q[j],axis=1))
    return np.array(i)
def tubes(root,D_,L,w,Nn,seg,flat=.5,ns=8,prof=None):
    """ช่อผมปั้น : หลอดแบนเรียวปลาย"""
    N=len(root); p=[root]; 
    for i in range(seg): p.append(p[-1]+D_[:,i]*(L/seg)[:,None])
    p=np.stack(p,1); tg=np.gradient(p,axis=1); tg=nz(tg); sd=nz(np.cross(tg,Nn[:,None])); up=nz(np.cross(sd,tg)); u=np.linspace(0,1,seg+1); pf=(np.interp(u,[0,.18,.45,.75,1],[.72,.95,1,.62,.0]) if prof is None else np.interp(u,*prof)); a=np.linspace(0,2*np.pi,ns,endpoint=False); ca=np.sign(np.cos(a))*abs(np.cos(a))**.8; W=(w[:,None]*pf[None])[:,:,None,None]; V=p[:,:,None]+W*(ca[None,None,:,None]*sd[:,:,None]+flat*np.sin(a)[None,None,:,None]*up[:,:,None]); T=[]
    for r in range(seg): x=np.arange(ns)+r*ns; y=np.roll(np.arange(ns),-1)+r*ns; T+=[np.stack([x,y,y+ns],1),np.stack([x,y+ns,x+ns],1)]
    T=np.concatenate(T); M=(seg+1)*ns; t=(T[None]+np.arange(N)[:,None,None]*M).reshape(-1,3); s=np.tile(np.repeat(u,ns),N); return V.reshape(-1,3),t,s,np.repeat(np.arange(N),M)
def locks(h,S,head,rng,n=120,m=150,w=.115,top=1.,part=.55,spike=0.,side=1.,seg=6,flat=.5,dep=.085):
    p,t,N=head; k=h.k; H=h.hair(p); y=(p[:,1]-h.y)/k; tp=ss(.44,.56,y)*ss(.01,.05,H); out=[]
    i,b=scatter(p,t,5000,rng,tp); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); f=fps(q,n,rng); q=q[f];Nn=Nn[f]; x=q[:,0]/k; z=(q[:,2]-h.c[2])/k; fr=ss(-.2,.85,z); d=nz(np.stack([part+.30*x,.30+.85*fr+spike,.55*fr-.85*(1-fr)],1)+rng.normal(0,.13,(n,3))); yy=(q[:,1]-h.y)/k; L=(.36+.26*fr)*top*k*rng.uniform(.8,1.15,n)*(.45+.55*ss(.5,.8,yy)); D_=[]
    for j in range(seg): a=j/(seg-1); D_.append(nz(d*(.45+.7*a)+Nn*(.80-.62*a)+np.array([.25,-.55+.5*spike,.10])*a*a))
    out.append(tubes(q-Nn*dep*k,np.stack(D_,1),L+dep*.6*k,w*k*rng.uniform(.8,1.2,n),Nn,seg,flat))
    if m:
        sw=ss(.015,.05,H)*(1-tp)*ss(-.42*side,-.30*side,y); i,b=scatter(p,t,5000,rng,sw); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); f=fps(q,m,rng); q=q[f];Nn=Nn[f]; yy=(q[:,1]-h.y)/k; L=np.interp(yy,[-.4,.1,.5],[.15,.22,.30])*k*rng.uniform(.85,1.15,m); d=np.tile([0,-.55,-.75],(m,1))+rng.normal(0,.10,(m,3)); d=nz(d-Nn*(d*Nn).sum(1)[:,None]); D_=np.stack([nz(d+Nn*a) for a in(.10,.02,-.08,-.16)],1); out.append(tubes(q-Nn*.008*k,D_,L,w*.62*k*rng.uniform(.85,1.15,m)*np.interp(yy,[-.4,.4],[.75,1]),Nn,4,.30))
    V,T,s_,I=join(out); return V,T,s_,I

def browsolid(h,S,big=1.,thick=1.,dy=0.,arch=1.,flat=.35):
    """คิ้วปั้นเป็นชิ้น"""
    k=h.k; P=[];T=[];n0=0; m=18; ns=8
    for s in(1,-1):
        t=np.linspace(0,1,m); X=np.interp(t,[0,.25,.55,.8,1],[.115,.24,.40,.52,.62])*big; Y=np.interp(t,[0,.25,.55,.8,1],[.185,.225,.255,.235,.170])*arch+dy; h_=np.interp(t,[0,.06,.3,.6,.85,1],[.018,.046,.050,.040,.024,.006])*thick; q=np.stack([s*X*k,h.y+Y*k,np.full(m,h.eL[2]+.75*k)],1); q,N=front(S,q,.012*k)
        for _ in range(3): q[1:-1]=(q[:-2]+2*q[1:-1]+q[2:])/4
        N=nz(N); d=nz(np.gradient(q,axis=0)); up=nz(np.cross(N,d)); a=np.linspace(0,2*np.pi,ns,endpoint=False); V=q[:,None]+(h_*k)[:,None,None]*(np.cos(a)[None,:,None]*up[:,None]+flat*np.sin(a)[None,:,None]*N[:,None])
        for r in range(m-1): x=np.arange(ns)+r*ns; y=np.roll(np.arange(ns),-1)+r*ns; T+=[np.stack([x,y,y+ns],1)+n0,np.stack([x,y+ns,x+ns],1)+n0]
        P.append(V.reshape(-1,3)); n0+=m*ns
    P=np.concatenate(P);T=np.concatenate(T); c=P[T].mean(1); nrm=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); q=int(np.argmax(c[:,2])); half=len(T)//2
    for a,b in((0,half),(half,len(T))):
        if nrm[a:b][:,2][np.argsort(-c[a:b][:,2])[:40]].mean()<0: T[a:b]=T[a:b][:,::-1]
    return P,T,np.zeros(len(P)),np.repeat([0,1],m*ns)

def curl(h,S,head,rng,n=5200,ns=4200,w=.0125,L0=.27):
    """ผมหยิกสั้น ข้างไล่เฟด"""
    p,t,N=head; k=h.k; H=h.hair(p); y=(p[:,1]-h.y)/k; tp=ss(.30,.52,y)*ss(-.005,.04,H); out=[]
    i,b=scatter(p,t,n,rng,tp); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); yy=(q[:,1]-h.y)/k; hh=h.hair(q); L=L0*k*rng.uniform(.75,1.15,n)*(.40+.60*ss(.36,.66,yy))*(.5+.5*ss(0,.14,hh)); e1=nz(np.cross(Nn,[0,.2,1.])); e2=np.cross(Nn,e1); c=rng.choice(n,420,replace=False); ci=np.linalg.norm(q[:,None]-q[c][None],axis=2).argmin(1); ph=rng.uniform(0,6.28,420)[ci]+rng.normal(0,.5,n); sp=rng.uniform(1.5,2.3,420)[ci]; D_=np.stack([nz(Nn*(.95-.10*j)+1.05*(np.cos(ph+j*sp)[:,None]*e1+np.sin(ph+j*sp)[:,None]*e2)+rng.normal(0,.12,(n,3))) for j in range(4)],1); V,T,s_,I=strand(q-Nn*.01*k,D_,L*1.5,np.full(n,w*k)*rng.uniform(.8,1.3,n),Nn,4,nz(np.cross(D_[:,1],Nn))+rng.normal(0,.4,(n,3))); out.append((V,T,s_,I))
    sw=ss(.02,.10,H)*(1-tp*.9)*np.interp(y,[-.3,-.05,.15,.35],[0,.1,.6,1]); i,b=scatter(p,t,ns,rng,sw); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); yy=(q[:,1]-h.y)/k; L=np.interp(yy,[-.3,.1,.4],[.03,.06,.12])*k*rng.uniform(.75,1.2,ns); d=nz(Nn*.7+rng.normal(0,.6,(ns,3))); V,T,s_,I=strand(q-Nn*.003*k,d[:,None],L,np.full(ns,w*.62*k),Nn,1,np.cross(d,Nn)+1e-3); out.append((V,T,s_,I)); V,T,s_,I=join(out); return V,T,s_,I
def long(h,body,head,rng,n=2700,seg=8,L0=2.6,w=.021,part=.16,clear=.07,vol=1.,radial=0,grav=1.,crown=(0.,.62),dens0=.55,frame=0):
    """ผมที่ไหลไปตามศีรษะแล้วทิ้งตัว : แสกข้าง หรือไหลออกจากขวัญ (radial)"""
    p,t,N=head; k=h.k; H=h.hair(p); bp,bt,bn=body; lo=np.array([-2.6*k,h.y-3.4*k,h.c[2]-2.6*k]); hi=np.array([2.6*k,h.y+1.5*k,h.c[2]+2.2*k]); m=((bp[bt]>lo).all(2)&(bp[bt]<hi).all(2)).any(1); g=geo.grid(lo,hi,.075*k); d_=geo.sdf(g,bp,bn,bt[m],.6*k,1)
    y=(p[:,1]-h.y)/k; dens=ss(.0,.05,H)*(dens0+(1-dens0)*ss(.2,.7,y)); i,b=scatter(p,t,n,rng,dens); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); nc=170; ci=rng.choice(n,nc,replace=False); c=np.linalg.norm(q[:,None]-q[ci][None],axis=2).argmin(1); jit=rng.normal(0,1,(nc,3))[c]; layer=np.clip(.65*rng.random(n)+.35*rng.random(nc)[c],0,1); x0=(q[:,0]-part*k)/k; z0=(q[:,2]-h.c[2])/k; sg=np.where(x0+rng.normal(0,.045,n)>0,1.,-1.); cr=np.array([crown[0]*k,h.y+1.3*k,h.c[2]-crown[1]*k*.5]); dr=q-cr; dr[:,1]=0; dr=nz(dr)
    L=L0*k*rng.uniform(.90,1.06,n)*(1+.03*jit[:,0]); st=(L/seg)[:,None]; P=q-Nn*.01*k; D_=[]; d=None; cl=(clear+.10*vol*layer)*k
    for j in range(seg):
        S0,G=geo.sample(g,d_,P); on=ss(.30*k,.12*k,S0)*(S0<9); G=np.where((on>0)[:,None],G,0); topn=np.clip(G[:,1],0,1)*on; zz=(P[:,2]-h.c[2])/k; xx=abs(P[:,0])/k
        side=np.stack([sg*(1.5*topn+.10*(xx<.72)*ss(.2,.8,zz)),-np.ones(n),(-.55*ss(.1,.8,z0)*topn-.10*ss(-.2,.6,zz))*(1-frame*.6)],1); rad=dr*1.5*topn[:,None]+np.array([0,-1.*grav,0]); a=side*(1-radial)+rad*radial; a=a-G*((a*G).sum(1)*on*.92)[:,None]; a=nz(a)+.055*jit*np.array([1,.2,1.])+rng.normal(0,.018,(n,3)); d=nz(a) if d is None else nz(d*.35+nz(a)*.65); X=P+d*st; tgt=cl*(.30+.70*min(1,(j+1)/2.5))
        for _ in range(4): D,G2=geo.sample(g,d_,X); X=X+G2*np.maximum(tgt-D,0)[:,None]*(D<9)[:,None]
        if not radial: # ไม่บังหน้า
            f=(X[:,2]>h.eL[2]-.28*k)&(X[:,1]<h.y+.62*k)&(X[:,1]>h.y-1.6*k); w_=.80*k+.10*k*layer; X[:,0]=np.where(f&(abs(X[:,0])<w_),sg*w_,X[:,0]); X[:,2]=np.where(f,np.minimum(X[:,2],h.eL[2]-.05*k),X[:,2])
        d=nz(X-P); X=P+d*st; D_.append(d); P=X
    D_=np.stack(D_,1); mid=q+(D_[:,:3]*st[:,None]).sum(1); _,Gm=geo.sample(g,d_,mid); sd=nz(np.cross(D_[:,2],np.where(np.linalg.norm(Gm,axis=1,keepdims=True)>.5,Gm,np.stack([sg,np.zeros(n),z0*.3],1))))+rng.normal(0,.12,(n,3)); V,T,s_,I=strand(q-Nn*.01*k,D_,L,np.full(n,w*k)*rng.uniform(.7,1.25,n),nz(Nn*.5+np.where(np.linalg.norm(Gm,axis=1,keepdims=True)>.5,Gm,Nn)),seg,sd); return V,T,s_,I
def sides(h,head,rng,n=5200,L=(.10,.20),reg=None,w=.0075,seg=1,d0=(0,-.62,-.62),lift=.22,jit=.14):
    """ผมสั้นแนบผิวเฉพาะบริเวณ"""
    p,t,N=head; k=h.k; i,b=scatter(p,t,n,rng,reg); q=(p[t[i]]*b[:,:,None]).sum(1); Nn=nz((N[t[i]]*b[:,:,None]).sum(1)); d=np.tile(np.array(d0,float),(n,1))+rng.normal(0,jit,(n,3)); d=nz(d-Nn*(d*Nn).sum(1)[:,None]); D_=np.stack([nz(d+Nn*(lift-.12*j)) for j in range(seg)],1); V,T,s_,I=strand(q-Nn*.003*k,D_,rng.uniform(*L,n)*k,np.full(n,w*k)*rng.uniform(.7,1.2,n),Nn,seg,np.cross(d,Nn)); return V,T,s_,I
