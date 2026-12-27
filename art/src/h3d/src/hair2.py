"""ทรงผมชุดที่สอง : สกินเฮด เสย โมฮอว์ก แอฟโฟร ยาว มัดจุก เดรดล็อก ถักแนบหัว และหนวดเครา"""
import hair as HR; from hair import *
def st_(*a,**k): return HR.strand(*a,**k)   # ผ่านตัวบันทึกเส้นของ make3 เสมอ
def roots(h,head,rng,n,dens): p,t,N=head; i,b=scatter(p,t,n,rng,dens); return (p[t[i]]*b[:,:,None]).sum(1),nz((N[t[i]]*b[:,:,None]).sum(1))
def regs(h,head): p=head[0]; return h.hair(p),(p[:,1]-h.y)/h.k,abs(h.theta(p)),(p[:,2]-h.c[2])/h.k
def field(h,body,res=.075):
    k=h.k; bp,bt,bn=body; lo=np.array([-2.6*k,h.y-3.4*k,h.c[2]-2.6*k]); hi=np.array([2.6*k,h.y+1.6*k,h.c[2]+2.2*k]); m=((bp[bt]>lo).all(2)&(bp[bt]<hi).all(2)).any(1); g=geo.grid(lo,hi,res*k); return g,geo.sdf(g,bp,bn,bt[m],.6*k,1)
def path(h,S,q,Nn,L,seg,dirf,tgtf,rng,jit=0.,noise_=.0,hold=.35,face=False):
    """เดินเส้นไปตามผิวหัว : dirf ทิศที่อยากไป tgtf ระยะลอยจากผิว"""
    g,D_=S; k=h.k; n=len(q); st=(L/seg)[:,None]; P=q-Nn*.01*k; O=[]; d=None; sg=np.where(q[:,0]>0,1.,-1.)
    for j in range(seg):
        S0,G=geo.sample(g,D_,P); on=ss(.30*k,.12*k,S0)*(S0<9); G=np.where((on>0)[:,None],G,0); a=dirf(P,j); a=a-G*((a*G).sum(1)*on*.92)[:,None]; a=nz(a)+jit+(rng.normal(0,noise_,(n,3)) if noise_ else 0); d=nz(a) if d is None else nz(d*hold+nz(a)*(1-hold)); X=P+d*st; tg=tgtf(P,j)
        for _ in range(4): D,G2=geo.sample(g,D_,X); X=X+G2*np.maximum(tg-D,0)[:,None]*(D<9)[:,None]
        if face: w_=.80*k; f=(X[:,2]>h.eL[2]-.28*k)&(X[:,1]<h.y+.62*k)&(X[:,1]>h.y-1.6*k); X[:,0]=np.where(f&(abs(X[:,0])<w_),sg*w_,X[:,0]); X[:,2]=np.where(f,np.minimum(X[:,2],h.eL[2]-.05*k),X[:,2])
        d=nz(X-P); X=P+d*st; O.append(d); P=X
    return np.stack(O,1)
def gnorm(S,x,dflt): g,D_=S; _,G=geo.sample(g,D_,x); return np.where(np.linalg.norm(G,axis=1,keepdims=True)>.5,G,dflt)
def fadeS(h,head,rng,ns=5200,full=0,slen=1.,w=.0060,up=.55):
    """ข้างไล่เฟด"""
    H,y,th,z=regs(h,head); k=h.k; tp=ss(up-.05,up+.19,y)*ss(-.005,.05,H); reg=ss(.03,.12,H)*(1-tp*.85)*np.interp(y,[-.3,-.05,.15,.35,.5],[.0,.10,.55,1,1] if not full else [.15,.7,1,1,1])*ss(30,52,th); q,Nn=roots(h,head,rng,ns,reg); yy=(q[:,1]-h.y)/k; L=np.interp(yy,[-.3,-.05,.2,.42,.6,.8],[.03,.04,.07,.12,.17,.22] if not full else [.10,.13,.17,.21,.25,.28])*slen*k*rng.uniform(.75,1.2,ns); d=np.tile([0,-.62,-.62],(ns,1))+rng.normal(0,.12,(ns,3)); d=nz(d-Nn*(d*Nn).sum(1)[:,None]); return st_(q-Nn*.003*k,nz(d+Nn*np.interp(yy,[.2,.6],[.16,.30])[:,None])[:,None],L,np.full(ns,w*k)*rng.uniform(.7,1.2,ns),Nn,1,np.cross(d,Nn))
def buzz(h,head,rng,n=9000): H,y,th,z=regs(h,head); return HR.sides(h,head,rng,n,(.050,.085),ss(.0,.06,H)*np.interp(y,[-.4,-.1,.2],[.25,.7,1]),w=.0080,seg=1,d0=(.1,-.1,.5),lift=.45,jit=.30)
def slick(h,body,head,rng,n=4300,seg=6):
    """เสยเรียบไปด้านหลัง"""
    k=h.k; S=field(h,body); H,y,th,z=regs(h,head); q,Nn=roots(h,head,rng,n,ss(.40,.56,y)*ss(-.005,.04,H)); nc=150; c=np.linalg.norm(q[:,None]-q[rng.choice(n,nc,replace=False)][None],axis=2).argmin(1); jt=rng.normal(0,.045,(nc,3))[c]*[1,.3,.3]; lay=rng.random(n); fz=ss(.0,.95,(q[:,2]-h.c[2])/k); L=(.62+.50*fz)*k*rng.uniform(.9,1.08,n)
    def dirf(P,j): zz=(P[:,2]-h.c[2])/k; f=ss(.25,.95,zz); b=ss(-.35,-.85,zz); return np.stack([.10*P[:,0]/k,1.25*f-1.1*b-.08,-1+.7*b],1)
    D_=path(h,S,q,Nn,L,seg,dirf,lambda P,j:(.035+.075*lay+.085*fz*np.interp(j,[0,1,2,4],[.4,1,1,.35]))*k,rng,jt,.02); m=gnorm(S,q+(D_[:,:3]*(L/seg)[:,None,None]).sum(1),Nn); st_(q-Nn*.01*k,D_,L,np.full(n,.0115*k)*rng.uniform(.7,1.25,n),nz(Nn*.4+m),seg,nz(np.cross(D_[:,2],m))+rng.normal(0,.10,(n,3))); fadeS(h,head,rng,5000,full=1,slen=.62)
def hawk(h,head,rng,n=3600,seg=4):
    """ตั้งสันกลางหัว ข้างเฟด"""
    k=h.k; H,y,th,z=regs(h,head); x=abs(head[0][:,0])/k; q,Nn=roots(h,head,rng,n,ss(.46,.62,y)*ss(-.005,.05,H)*ss(.52,.36,x)); nc=130; c=np.linalg.norm(q[:,None]-q[rng.choice(n,nc,replace=False)][None],axis=2).argmin(1); xx=q[:,0]/k; zz=(q[:,2]-h.c[2])/k; f=ss(-.3,.9,zz); L=(.27+.20*f)*(1-.85*abs(xx))*k*rng.uniform(.8,1.1,n)*rng.uniform(.85,1.15,nc)[c]*(.45+.55*ss(0,.14,h.hair(q))); d=np.stack([-.45*xx,.95+.0*xx,.55*f-.60*(1-f)],1)+rng.normal(0,.13,(nc,3))[c]+rng.normal(0,.06,(n,3)); D_=np.stack([nz(d*(.55+.5*j/(seg-1))+Nn*(.55-.45*j/(seg-1))+np.array([0,-.10,-.20])*(j/(seg-1))**2) for j in range(seg)],1); st_(q-Nn*.01*k,D_,L,np.full(n,.0105*k)*rng.uniform(.7,1.25,n),nz(Nn+.4*D_[:,1]),seg,nz(np.cross(D_[:,1],Nn))+rng.normal(0,.35,(n,3))); fadeS(h,head,rng,5200,full=0,slen=.8,up=.62)
def afro(h,head,rng,n=7200,L0=.50,seg=5):
    k=h.k; H,y,th,z=regs(h,head); q,Nn=roots(h,head,rng,n,ss(.0,.07,H)*(.55+.45*ss(-.2,.5,y))); yy=(q[:,1]-h.y)/k; hh=h.hair(q); C=np.array([0,h.y+.30*k,h.c[2]-.05*k]); R=nz(q-C); out=nz(R*.8+Nn*.4); L=L0*k*rng.uniform(.72,1.08,n)*(.42+.58*ss(-.35,.35,yy))*(.35+.65*ss(0,.20,hh)); e1=nz(np.cross(out,[.2,.3,1.])); e2=np.cross(out,e1); nc=700; ci=np.linalg.norm(q[:,None]-q[rng.choice(n,nc,replace=False)][None],axis=2).argmin(1); ph=rng.uniform(0,6.28,nc)[ci]+rng.normal(0,.45,n); sp=rng.uniform(1.7,2.5,nc)[ci]; D_=np.stack([nz(out*(1.05-.05*j)+1.05*(np.cos(ph+j*sp)[:,None]*e1+np.sin(ph+j*sp)[:,None]*e2)+rng.normal(0,.14,(n,3))) for j in range(seg)],1); st_(q-Nn*.01*k,D_,L*1.45,np.full(n,.0175*k)*rng.uniform(.8,1.3,n),out,seg,nz(np.cross(D_[:,1],out))+rng.normal(0,.5,(n,3)))
def bun(h,body,head,rng,n=4300,seg=7):
    """รวบมัดจุกด้านหลัง"""
    k=h.k; S=field(h,body); H,y,th,z=regs(h,head); q,Nn=roots(h,head,rng,n,ss(.0,.05,H)*(.7+.3*ss(.0,.6,y))); K0=np.array([[0,h.y+1.35*k,h.c[2]-.52*k]]); g,D0=S
    for _ in range(4): D,G=geo.sample(g,D0,K0); K0=K0-G*np.clip(D-.05*k,-.3*k,.3*k)[:,None]*(D<9)[:,None]
    K0=K0[0]; nk=nz(K0-np.array([0,h.y+.25*k,h.c[2]])); L=np.linalg.norm(q-K0,axis=1)*1.10; lay=rng.random(n); nc=170; c=np.linalg.norm(q[:,None]-q[rng.choice(n,nc,replace=False)][None],axis=2).argmin(1); jt=rng.normal(0,.03,(nc,3))[c]
    def dirf(P,j): d=nz(K0-P); up=ss(.35,.95,(P[:,2]-h.c[2])/k); return d+np.stack([0*up,.9*up,0*up],1)
    D_=path(h,S,q,Nn,L,seg,dirf,lambda P,j:(.022+.045*lay)*k,rng,jt,.012,hold=.25); m=gnorm(S,q+(D_[:,:3]*(L/seg)[:,None,None]).sum(1),Nn); st_(q-Nn*.01*k,D_,L,np.full(n,.0115*k)*rng.uniform(.7,1.2,n),nz(Nn*.3+m),seg,nz(np.cross(D_[:,3],m))+rng.normal(0,.08,(n,3)))
    C=K0+nk*.21*k; r=.26*k; m_=1500; u=nz(rng.normal(0,1,(m_,3))); ax=nz(nk+[0,.25,0]); t=nz(np.cross(ax,u)); rr=r*rng.uniform(.80,1.03,m_)[:,None]; q2=C+u*rr*[1.08,.92,1.]; dd=[]; uu=u
    for j in range(5): tt=nz(np.cross(ax,uu)+.35*np.sin(3*uu[:,:1]*4)*ax); dd.append(tt); uu=nz(uu+tt*.30)
    st_(q2,np.stack(dd,1),np.full(m_,r*1.5)*rng.uniform(.8,1.2,m_),np.full(m_,.014*k)*rng.uniform(.8,1.2,m_),u,5,np.cross(dd[1],u)+rng.normal(0,.08,(m_,3)))
def dread(h,body,head,rng,n=185,m=11,seg=8,L0=.98):
    k=h.k; S=field(h,body); H,y,th,z=regs(h,head); q,Nn=roots(h,head,rng,4200,ss(.02,.09,H)*(.55+.9*ss(.3,1.0,y))); f=fps(q,n,rng); q=q[f];Nn=Nn[f]; yy=(q[:,1]-h.y)/k; L=L0*k*rng.uniform(.82,1.08,n)*(.62+.38*ss(.0,.7,yy)); cr=np.array([0,h.y+1.3*k,h.c[2]-.10*k]); dr=q-cr; dr[:,1]=0; dr=nz(dr); front=ss(.35,.9,dr[:,2]); sg=np.where(q[:,0]+rng.normal(0,.05*k,n)>0,1.,-1.); dr=nz(dr+np.stack([sg*1.3*front,0*front,-.5*front],1)); lay=rng.random(n)
    def dirf(P,j): _,G=geo.sample(*S,P); tn=np.clip(G[:,1],0,1); return dr*(1.45*tn)[:,None]+np.array([0,-1,0])+Nn*np.interp(j,[0,1.5],[.8,0])
    D_=path(h,S,q,Nn,L,seg,dirf,lambda P,j:(.05+.10*lay)*k*min(1,.4+.4*j),rng,rng.normal(0,.05,(n,3)),.02,face=True); stp=(L/seg)[:,None]; C=[q]; [C.append(C[-1]+D_[:,j]*stp) for j in range(seg)]; C=np.stack(C,1); T=nz(np.gradient(C,axis=1)); e1=nz(np.cross(T,np.array([.31,.2,.93]))); e2=np.cross(T,e1); R=np.interp(np.linspace(0,1,seg+1),[0,.12,.8,1],[.62,1,.92,.55])*.050*k; Q=[];DD=[];LL=[];NN=[];SD=[]
    for a in range(m): ph=2*np.pi*a/m+np.linspace(0,2.6,seg+1); O=C+R[None,:,None]*(np.cos(ph)[None,:,None]*e1+np.sin(ph)[None,:,None]*e2); d=np.diff(O,axis=1); ln=np.linalg.norm(d,axis=2).sum(1); nn=nz(O[:,2]-C[:,2]); Q.append(O[:,0]);DD.append(nz(d));LL.append(ln*1.02);NN.append(nn);SD.append(np.cross(nz(d[:,3]),nn))
    N_=n*m; st_(np.concatenate(Q),np.concatenate(DD),np.concatenate(LL),np.full(N_,.0205*k)*rng.uniform(.9,1.15,N_),np.concatenate(NN),seg,np.concatenate(SD))
def rows(h,body,head,rng,nr=11,step=.052):
    """ถักแนบหัว (คอร์นโรว์)"""
    k=h.k; S=field(h,body,.05); g,D0=S; q_=[];d_=[];n_=[];s_=[]; 
    for i in range(nr):
        a=(i/(nr-1)-.5)*2; th=a*74; P=None
        for y in np.linspace(1.15,-.4,160):   # หาแนวไรผมด้านหน้า
            c=np.array([[np.sin(np.radians(th))*1.2*k,h.y+y*k,h.c[2]+np.cos(np.radians(th))*1.3*k]])
            for _ in range(8): D,G=geo.sample(g,D0,c); c=c-G*np.clip(D,-.3*k,.3*k)[:,None]*(D<9)[:,None]
            if h.hair(c)[0]<.03: break
            P=c
        if P is None: continue
        d=np.array([[0,.6,-1.]])
        for j in range(60):
            D,G=geo.sample(g,D0,P); zz=(P[0,2]-h.c[2])/k; yy=(P[0,1]-h.y)/k
            if j>4 and (h.hair(P)[0]<.02 or yy<-.30): break
            des=np.array([[a*(.30 if zz>-.2 else -.10),.9*ss(.3,.9,np.array([zz]))[0]-1.2*ss(-.25,-.9,np.array([zz]))[0],-1+.8*ss(-.5,-1.1,np.array([zz]))[0]]]); des=nz(des-G*(des*G).sum(1)[:,None]); d=nz(d*.5+des*.5); d=nz(d-G*(d*G).sum(1)[:,None]); sd=np.cross(d,G)
            for s in(1,-1):
                m=7; o=np.linspace(-.5,.5,m)[:,None]; base=P+sd*s*.052*k*(1+.0*o)+d*o*step*k+G*.018*k; dirs=np.stack([nz(d*.75-sd*s*.95+G*.95),nz(d*.95-sd*s*.55+G*.05),nz(d-sd*s*.05-G*.9)],1); q_.append(base+rng.normal(0,.002*k,(m,3)));d_.append(np.repeat(dirs,m,0));n_.append(np.repeat(nz(G+sd*s*.35),m,0));s_.append(np.repeat(nz(np.cross(dirs[:,1],G)),m,0))
            P=P+d*step*k; D,G=geo.sample(g,D0,P); P=P-G*D[:,None]
    q=np.concatenate(q_); N_=len(q); st_(q,np.concatenate(d_),np.full(N_,.125*k)*rng.uniform(.9,1.1,N_),np.full(N_,.0125*k),np.concatenate(n_),3,np.concatenate(s_))
def beardm(h,P,lips):
    """แยกหนวด เคราคาง และเคราแก้ม"""
    k=h.k; m=h.mouth; ax=abs(P[:,0])/k; q=(P[:,1]-m[1])/k; zf=(P[:,2]-h.eL[2])/k; lp=np.clip(lips*1.5-.25,0,1); mo=ss(-.04,.01,q)*ss(.46,.38,ax); ch=(1-mo)*ss(.38,.31,ax)*ss(.10,.0,q); return mo,ch,np.clip(1-mo-ch,0,1)
def beard(h,head,rng,part,lips):
    P=head[0]; k=h.k; mth=h.mouth; ax=abs(P[:,0])/k; q=(P[:,1]-mth[1])/k; zf=(P[:,2]-h.eL[2])/k; lp=np.clip(lips*1.5-.25,0,1); line=np.interp(ax,[0,.12,.27,.42,.62,.75],[.24,.22,.08,-.02,.22,.5]); bd=ss(.03,-.06,q-line)*ss(-.70,-.48,q)*ss(-1.0,-.7,zf)*(1-lp)*(1-ss(.70,.80,ax)); M=dict(zip('mgf',beardm(h,P,lips)))[part]
    if part=='m': return HR.sides(h,head,rng,1900,(.055,.095),bd*M*ss(.30,.24,q),w=.0052,seg=2,d0=(0,-1,.12),lift=.34,jit=.22)
    return HR.sides(h,head,rng,2300 if part=='g' else 4600,(.05,.10),bd*M,w=.0052,seg=2,d0=(0,-1,.1),lift=.32,jit=.24)
