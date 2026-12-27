"""ตัวละครขยับจากข้อมูลคนจริง + ผ้าจำลองทุกเฟรม"""
from build import *; from mocap import *; import pickle,os
from scipy.spatial import cKDTree
RB=['root','spine05','spine03','spine01','neck02','head']+[f'{b}.{s}' for s in 'LR' for b in('clavicle','shoulder01','upperarm01','lowerarm01','lowerarm02','wrist','upperleg01','lowerleg01','foot')]
RI={b:i for i,b in enumerate(RB)}
def rbone(n):
    if n in RI: return RI[n]
    s=n[-2:]; b=n[:-2] if s in('.L','.R') else n
    if b=='pelvis': return RI['root']
    if b=='spine04': return RI['spine05']
    if b=='spine02': return RI['spine03']
    if b=='breast': return RI['spine01']
    if b.startswith('neck'): return RI['neck02']
    if b.startswith('upperarm'): return RI['upperarm01'+s]
    if b.startswith(('metacarpal','finger')): return RI['wrist'+s]
    if b.startswith('upperleg'): return RI['upperleg01'+s]
    if b.startswith('lowerleg'): return RI['lowerleg01'+s]
    if b.startswith('toe'): return RI['foot'+s]
    return RI['head']
def relax_hand(r,s,c=(8,15,9),tn=40,th=2,fan=-1.5):
    """มือผ่อนคลาย นิ้วงอนิด ๆ นิ้วโป้งแนบข้าง"""
    m=r.head; a=nz(m[f'finger2-1.{s}']-m[f'finger5-1.{s}']); f=nz(m[f'finger3-2.{s}']-m[f'finger3-1.{s}']); nn=nz(np.cross(a,f)); k=1 if s=='L' else -1
    for i in range(2,6):
        q=1+.22*(i-2)
        for j in range(3): r.R[f'finger{i}-{j+1}.{s}']=Rv(a*k,-c[j]*q)@(Rv(nn,(3.4-i)*fan) if j==0 else np.eye(3))
    r.R[f'finger1-1.{s}']=Rv(nn,tn)@Rv(f*k,th); r.R[f'finger1-2.{s}']=Rv(nn,8)@Rv(a*k,-6); r.R[f'finger1-3.{s}']=Rv(nn,8)@Rv(a*k,-8)
def hemn(V,t,o):
    """แสงที่ขอบชายผ้า: ขอบนอกรับแสงเหมือนผ้าด้านหน้า ไม่เป็นเส้นดำ"""
    N=normals(V,t); n=len(V)//4; w=np.repeat([.05,.3,.8,1.],n)[:,None]; return nz(N*w+nz(o)*(1-w))
class Clip:
    def __init__(s,r,name,t0,t1,nb=8,step=8,pitch=-1.5,yaw=0,arm=0.,drop=14,sh=.45,chest=0.,lean=.22,back=0.,ideal=None,stance=1.):
        m=BVH(f'/home/claude/h3d/bvh/{name}.bvh',step); s.fps=1/m.dt; i0,i1=int(round(t0/m.dt)),int(round(t1/m.dt)); nb=min(nb,i0); A=align(r,m); Y=Rv((0,1,0),yaw)@facing(m,slice(i0,i1)); H=r.head
        F=range(i0-nb,i1); L=lambda b,c: np.linalg.norm(H[b]-H[c]); mm=lambda a,b: np.linalg.norm((m.P[a]-m.P[b])[i0:i1],axis=1).mean(); sc=(L('upperleg01.L','lowerleg01.L')+L('lowerleg01.L','foot.L'))/(mm('LeftUpLeg','LeftLeg')+mm('LeftLeg','LeftFoot'))
        G=[]; hp=[]; an=[]
        for f in F: G.append({b:Y@m.R[j][f]@A[b] for b,j in MAP.items()}); hp.append(Y@((m.P['LeftUpLeg'][f]+m.P['RightUpLeg'][f])/2)*sc); an.append([Y@m.P['LeftFoot'][f]*sc,Y@m.P['RightFoot'][f]*sc])
        hp=np.array(hp); an=np.array(an); n=len(G)
        for b in MAP: # ลดสั่น
            q=RT.from_matrix(np.array([g[b] for g in G])).as_quat(); 
            for i in range(1,n): 
                if q[i]@q[i-1]<0: q[i]*=-1
            q=ndi(q,1.0); q/=np.linalg.norm(q,axis=1,keepdims=True); M=RT.from_quat(q).as_matrix()
            for i in range(n): G[i][b]=M[i]
        hp=ndi(hp,1.0)
        # เท้า : วางราบและไม่ไหล
        for k,sd in enumerate('LR'):
            p=an[:,k]; sp=np.linalg.norm(np.gradient(p,axis=0),axis=1)*s.fps; lo=p[:,1].min(); pl=(sp<1.2)&(p[:,1]<lo+.35); 
            if pl.sum()<5: pl=sp<=np.percentile(sp,40)
            C=between((np.array([G[i]['foot.'+sd]@[0,1,0] for i in np.where(pl)[0]])).mean(0),np.array([0,1.,0])); yb=p[pl,1].mean()
            for i in range(n): G[i]['foot.'+sd]=C@G[i]['foot.'+sd]
            q=p.copy(); q[:,1]=r.ank+np.maximum(p[:,1]-yb,0)*ss(.02,.12,p[:,1]-yb); 
            # ล็อกตำแหน่งช่วงที่เท้านิ่ง
            i=0
            while i<n:
                if pl[i]:
                    j=i
                    while j<n and pl[j]: j+=1
                    q[i:j]=q[i:j]*.12+q[i:j].mean(0)*.88; f_=np.array([RT.from_matrix(G[x]['foot.'+sd]).as_rotvec() for x in range(i,j)]); M=RT.from_rotvec(f_*.2+f_.mean(0)*.8).as_matrix()
                    for x in range(i,j): G[x]['foot.'+sd]=M[x-i]
                    i=j
                else: i+=1
            an[:,k]=ndi(q,1.0)
        hipY=hp[:,1]-(an[:,:,1]*0).mean(1); yf=np.array([m.P[a][i0:i1,1] for a in('LeftFoot','RightFoot')]).min()*sc; hp[:,1]=hp[:,1]-yf+r.ank
        # หัว : ระดับสายตาตรง
        fw=np.array([g['head']@[0,0,1] for g in G]); up=np.array([g['head']@[0,1,0] for g in G]); pt=np.degrees(np.arcsin(fw[:,1])).mean(); rl=np.degrees(np.arctan2(up[:,0],up[:,1])).mean(); yw=np.degrees(np.arctan2(fw[:,0],fw[:,2])).mean()
        for g in G:
            f=g['head']@[0,0,1]; ax=np.cross([0,1,0],f); R=Rv(ax,(pt-pitch))@Rv((0,0,1),rl*.8)@Rv((0,1,0),-yw*.6); h0=g['head']; g['head']=R@h0; g['neck03']=slerp(np.eye(3),R,.6)@g['neck03']; g['neck02']=slerp(np.eye(3),R,.35)@g['neck02']; g['neck01']=slerp(np.eye(3),R,.15)@g['neck01']
        dz=hp[:,2].mean()-an[:,:,2].mean(); print(name,'สะโพกล้ำหน้าข้อเท้า',round(dz,2)); hp[:,2]+=lean-dz; c0=an[:,:,0].mean(); an_=an.copy(); an[:,:,0]=c0+(an[:,:,0]-c0)*stance; Ln=L('upperleg01.L','lowerleg01.L')+L('lowerleg01.L','foot.L'); wj=[r.head['upperleg01.'+q]-(r.head['upperleg01.L']+r.head['upperleg01.R'])/2 for q in 'LR']; ext=lambda dy: np.percentile(np.max([np.linalg.norm(hp+[0,dy,0]+np.array([g['root']@wj[k_] for g in G])-an[:,k_],axis=1) for k_ in(0,1)],0),45); dy=0
        for _ in range(12): dy+=(.9975*Ln-ext(dy))
        hp[:,1]+=dy
        c=hp[:,[0,2]].mean(0); hp[:,[0,2]]-=c; an[:,:,0]-=c[0]; an[:,:,2]-=c[1]
        if ideal is not None: s.posture(r,G,ideal)
        # ต่อหัวท้ายให้วนเนียน
        N=n-nb; s.G=[];s.h=[];s.a=[]
        for i in range(N):
            g=G[i+nb]; h_=hp[i+nb]; a_=an[i+nb]; k=i-(N-nb)
            if k>=0: w=ss(0,1,(k+1)/(nb+1)); g2=G[k]; g={b:slerp(g[b],g2[b],w) for b in g}; h_=h_*(1-w)+hp[k]*w; a_=a_*(1-w)+an[k]*w
            s.G.append(g); s.h.append(h_); s.a.append(a_)
        s.n=N; s.drop=drop; s.sh=sh; s.arm=arm; s.chest=chest; s.back=back
    def posture(s,r,G,o):
        """ตั้งบุคลิกใหม่ : แนวลำตัว ไหล่ แขน ตามแบบ แล้วซ้อนเฉพาะการขยับจากคนจริง"""
        H=r.head; mean=lambda b: RT.from_matrix(np.array([g[b] for g in G])).mean().as_matrix(); X=(1,0,0);Yv=(0,1,0);Z=(0,0,1); M={b:mean(b) for b in G[0]}; m=o.get('move',.75); hold=o.get('arms') is None
        yw=np.degrees(np.arctan2(M['spine01'][0,2],M['spine01'][2,2])); yr=np.degrees(np.arctan2(M['root'][0,2],M['root'][2,2])); I={}
        T=o.get('spine',(2,0,-2,-4,-5)); tw=o.get('twist',.6); rl=o.get('roll',(1.5,-1.2)); YW=np.interp([0,1,2,3,4],[0,4],[yr*tw,yw*tw])
        for b,p,y,q in zip(('root','spine05','spine04','spine03','spine02','spine01'),(T[0],T[1],T[1],T[2],T[3],T[4]),(YW[0],YW[1],YW[1],YW[2],YW[3],YW[4]),np.linspace(rl[0],rl[1],6)): I[b]=Rv(Yv,y)@Rv(Z,q)@Rv(X,p)
        C=I['spine01']; nk=o.get('neck',(-1,-3,-2)); 
        for b,p in zip(('neck01','neck02','neck03'),nk): I[b]=Rv(Yv,YW[4]*.5)@Rv(X,p)
        I['head']=Rv(Yv,o.get('yaw',0))@Rv(X,o.get('chin',-1))
        for k_,(sd,k) in enumerate((('L',1),('R',-1))):
            I['clavicle.'+sd]=C@Rv(Z,-np.broadcast_to(o.get('drop',3),2)[k_]*k)@Rv(Yv,np.broadcast_to(o.get('ret',10),2)[k_]*k)
            if hold: Q=C@M['spine01'].T; [I.__setitem__(b+sd,Rv(Z,o.get('out',0)*k)@Q@M[b+sd]) for b in('upperarm01.','lowerarm01.','wrist.')]
            else:
                u,f,t=o['arms'][k_]; u=C@np.array([u[0]*k,u[1],u[2]]); f=C@np.array([f[0]*k,f[1],f[2]]); A=between(H['lowerarm01.'+sd]-H['upperarm01.'+sd],u); I['upperarm01.'+sd]=A; d=A@(H['wrist.'+sd]-H['lowerarm01.'+sd]); B_=between(d,f)@A; f=f/np.linalg.norm(f); I['lowerarm01.'+sd]=Rv(f,t[0]*k)@B_; hw=lambda: None; f0=H['finger3-1.'+sd]-H['wrist.'+sd]; a0=H['finger2-1.'+sd]-H['finger5-1.'+sd]; fr=lambda x,y: (lambda e1,e2: np.stack([e1,e2,np.cross(e1,e2)],1))(x/np.linalg.norm(x),nz(y-x*(x@y)/(x@x))); I['wrist.'+sd]=fr(C@np.array([t[1][0]*k,t[1][1],t[1][2]]),C@np.array([t[2][0]*k,t[2][1],t[2][2]]))@fr(f0,a0).T; I['lowerarm01.'+sd]=slerp(I['lowerarm01.'+sd],Rv(f,0)@I['lowerarm01.'+sd],1.)
        for g in G:
            for b in I: D=RT.from_matrix(g[b]@M[b].T).as_rotvec()*(m if 'arm' in b or 'wrist' in b else m*.9); g[b]=RT.from_rotvec(D).as_matrix()@I[b]
    def pose(s,r,i,w=1.):
        """ตั้งท่าเฟรม i ; w<1 = กึ่งทางจากท่าพัก"""
        g={b:x.copy() for b,x in s.G[i%s.n].items()}
        for sd,k in(('L',1),('R',-1)):
            u=g['upperarm01.'+sd]; d=u@(r.head['lowerarm01.'+sd]-r.head['upperarm01.'+sd]); d/=np.linalg.norm(d); fwd=g['spine01']@np.array([0,0,1.])
            q=Rv(fwd,s.arm*k)@Rv(g['spine01']@np.array([1.,0,0]),s.back)
            for b in('upperarm01.','lowerarm01.','wrist.'): g[b+sd]=q@g[b+sd]
            if s.drop: g['clavicle.'+sd]=Rv(fwd,-s.drop*k*ss(-.1,.92,-d[1]))@g['clavicle.'+sd]
            g['shoulder01.'+sd]=slerp(g['clavicle.'+sd],g['upperarm01.'+sd],s.sh); g['lowerarm02.'+sd]=slerp(g['lowerarm01.'+sd],g['wrist.'+sd],.5)
        if s.chest:
            X=g['spine01']@np.array([1.,0,0])
            for b,a in(('spine03',.4),('spine02',.5),('spine01',1.)): g[b]=Rv(X,-s.chest*a)@g[b]
        if w<1: g={b:slerp(np.eye(3),x,w) for b,x in g.items()}
        r.gl={}; r.ik={}; r.ab={}; hr=(r.head['upperleg01.L']+r.head['upperleg01.R'])/2; Rr=g['root']; off=s.h[i%s.n]*w+hr*(1-w)-(Rr@(hr-r.head['root'])+r.head['root'])
        for k_,sd in enumerate('LR'):
            kn=g['upperleg01.'+sd]@np.array([0,0,1.])+g['lowerleg01.'+sd]@np.array([0,0,.4]); a=s.a[i%s.n][k_]*w+r.head['foot.'+sd]*(1-w); r.ik[sd]=(a,kn,0); r.gl['foot.'+sd]=g['foot.'+sd]
            for b in('upperleg01.','lowerleg01.'): g.pop(b+sd)
        r.gl.update(g); r.off=off; r.solve(off); return r
def ndi(x,s):
    from scipy.ndimage import gaussian_filter1d; return gaussian_filter1d(x,s,axis=0,mode='nearest')
def rmats(r): return np.array([r.G[b][0] for b in RB]),np.array([r.G[b][1] for b in RB])
def lbs(W,R,T,v): return np.einsum('vb,bij,vj->vi',W,R,v)+W@T
def ilbs(W,R,T,x):
    M=np.einsum('vb,bij->vij',W,R); return np.linalg.solve(M,(x-W@T)[:,:,None])[:,:,0],M

# ---------- ประกอบชุดต่อเฟรม ----------
class Wear:
    def __init__(s,B,r,spec):
        s.r=r; s.se=spec.get('short',.70); s.sl=spec.get('sleeve',.66); s.sk=spec.get('sock',.13); fit=spec.get('fit',.82); s.st,s.sA=shorts(r,B,s.se,fit); s.ct,s.cA,s.pan=tops(r,B,s.sl,fit=fit*.8,drop=spec.get('drop',.72),slv=spec.get('slv',.55),taper=spec.get('taper',.10)); s.yr=s.cA.pop('yr'); H=r.head
        s.pin=s.sA['p'][:,1]>H['upperleg01.L'][1]; s.con=[s.cons(s.st,s.sA['q'],.12),s.cons(s.ct,s.cA['q'],spec.get('bend',.14))]; s.sW=redW(r,s.sA['W']); s.cW=redW(r,s.cA['W'])
        s.cA['yr']=s.yr; s.tri=tuv(s.cA,s.ct,s.pan,r); s.cl=[l for l in loops(edges(s.ct)[2]) if len(l)>12]; s.neck=max(s.cl,key=lambda l:s.cA['p'][l,1].mean()); s.sl_=[l for l in loops(edges(s.st)[2]) if len(l)>12 and s.sA['p'][l,1].mean()<H['upperleg01.L'][1]-.3]
        u=np.unique(B.F[B.G=='body']); y0=H['lowerleg01.L'][1]-.3; bt=quads(B.F[B.G=='body']); s.bt=bt; m=(r.v0[bt][:,:,1].min(1)>y0)&(r.v0[bt][:,:,1].max(1)<H['head'][1]+.2); s.ct2=bt[m]; s.cu=np.unique(s.ct2)
    @staticmethod
    def cons(t,q,bend):
        U,Bn,bd=edges(t); E=np.concatenate([U,Bn]); Ln=np.linalg.norm(q[E[:,0]]-q[E[:,1]],axis=1); K=np.r_[np.full(len(U),1.),np.full(len(Bn),bend)]; i=np.random.default_rng(0).permutation(len(E)); return E[i],Ln[i],K[i]
    def step(s,Vp,sx,cx,steps,sub=24):
        u=s.cu; Np=normals(Vp,s.bt); G=geo.grid(Vp[u].min(0)-.15,Vp[u].max(0)+.15,.095); d=geo.sdf(G,Vp,Np,s.ct2,.5,1); s.G,s.d=G,d
        im=np.ones(len(sx)); im[s.pin]=0; E,L_,K=s.con[0]; sx=geo.cloth(sx,im,E,L_,K,G,d,.035,.45,45,steps,sub); sn=normals(sx,s.st); d2=np.minimum(d,geo.sdf(G,sx,sn,s.st,.4,closed=0)); E,L_,K=s.con[1]; cx=geo.cloth(cx,np.ones(len(cx)),E,L_,K,G,d2,.035,.45,45,steps,sub); s.d2=d2; return sx,cx
    def build(s,sx,cx):
        """คืนตำแหน่ง+เวกเตอร์ผิวของเสื้อ คอ กางเกง (จำนวนจุดคงที่)"""
        r=s.r; ct,st=s.ct,s.st; G,d=s.G,s.d; sx=smooth(sx,st,.4,2); sn=normals(sx,st); cx=smooth(cx,ct,.4,2); nk=np.array(s.neck); nq=resample(cx[nk],110)
        for _ in range(14): nq=(np.roll(nq,1,0)+nq*2+np.roll(nq,-1,0))/4
        cx[nk]=nq[cKDTree(nq).query(cx[nk])[1]]; near=cKDTree(nq).query(cx)[0]; fx=np.ones(len(cx),bool); fx[near<.45]=0; fx[nk]=1; cx=smooth(cx,ct,.5,12,fix=fx); D0,G0=geo.sample(G,d,cx); m0=(near<.6)&(D0<.03); cx[m0]+=G0[m0]*(.03-D0[m0])[:,None]; cn=normals(cx,ct); nt,vi,uv,pn=s.tri; O={}
        P=[cx[vi]];N=[cn[vi]];T=[nt];U=[uv];W=[s.cW[vi]];n=len(vi); uvv=np.zeros((len(cx),2)); uvv[vi]=uv
        for l in s.cl:
            if l is s.neck: continue
            V,t,i=inner(cx,cn,ct,l); P.append(V);N.append(hemn(V,t,cn[i]));T.append(t+n);U.append(uvv[i]);W.append(s.cW[i]);n+=len(V)
        O['shirt']=(np.concatenate(P),np.concatenate(N),np.concatenate(T),np.concatenate(U),np.concatenate(W))
        n=110; q2=resample(cx[nk],n)
        for _ in range(4): q2=(np.roll(q2,1,0)+q2*2+np.roll(q2,-1,0))/4
        ii=cKDTree(cx[nk]).query(q2)[1]; Nn=cn[nk][ii]
        for _ in range(10): Nn=(np.roll(Nn,1,0)+Nn+np.roll(Nn,-1,0))/3
        Nn=nz(Nn); tg=nz(np.roll(q2,-1,0)-np.roll(q2,1,0)); up=np.cross(tg,Nn); up*=np.sign(up[:,1].mean()); up=nz(up+[0,.25,0]); D,Gd=geo.sample(G,d,q2); q2=q2+Gd*np.clip(.05-D,0,.1)[:,None]
        pr=np.array([q2-up*.085+Nn*.006,q2-up*.080+Nn*.034,q2-up*.01+Nn*.038,q2+up*.035+Nn*.026,q2+up*.050+Nn*.002,q2+up*.03-Nn*.012,q2-up*.06-Nn*.02]); V,t=ring(pr)
        if (normals(V,t)[2*n:3*n]*Nn).sum()<0: t=t[:,::-1]
        if not hasattr(s,'cs'): a=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q2,axis=0),axis=1))]; s.cs=(np.stack([np.tile(a,7),np.repeat(np.linspace(0,1,7),n)],1)/6,np.tile(s.cW[nk][ii],(7,1)))
        O['collar']=(V,normals(V,t),t,*s.cs)
        p=s.sA['p']; su=np.stack([.25+p[:,0]/11,.83-np.clip(s.sA['lt'],-.2,1)/1.2],1); su[:,0]=np.where(p[:,2]<.15,1-su[:,0],su[:,0]); P=[sx];N=[sn];T=[st];U=[su];W=[s.sW];n=len(sx)
        for l in s.sl_: V,t,i=inner(sx,sn,st,l); P.append(V);N.append(hemn(V,t,sn[i]));T.append(t+n);U.append(su[i]);W.append(s.sW[i]);n+=len(V)
        O['shorts']=(np.concatenate(P),np.concatenate(N),np.concatenate(T),np.concatenate(U),np.concatenate(W)); return O
def redW(r,W):
    g=np.array([rbone(n) for n in r.names]); R=np.stack([W[:,g==i].sum(1) for i in range(len(RB))],1); i=np.argsort(-R,1)[:,:4]; w=np.take_along_axis(R,i,1); w=np.round(w/w.sum(1,keepdims=True)*255); w[:,0]+=255-w.sum(1); O=np.zeros_like(R); np.put_along_axis(O,i,w/255,1); return O
def simulate(tag,spec,clipargs,B,v):
    """จำลองผ้าหนึ่งคลิป แล้วเก็บเป็นพิกัดท่าพัก"""
    r=Rig(v); r.ank=r.head['foot.L'][1]; 
    for s in 'LR': relax_hand(r,s,*clipargs.get('hand',()))
    c=Clip(r,*clipargs['src'],**clipargs.get('kw',{})); w=Wear(B,r,spec); T0=time.time()
    def body(i,a=1.): c.pose(r,i,a); return r.skin(v)
    r.gl={};r.ik={};r.ab={}; r.solve(); R0,T_0=rmats(r); sx=s_=w.sA['q'].copy(); cx=w.cA['q'].copy(); sx=r.skin(sx,w.sA['W']); cx=r.skin(cx,w.cA['W']); rec=[]; tr=[]
    WU=14; EX=14; seq=[(0,ss(0,1,(k+1)/WU),4) for k in range(WU)]+[(0,1.,6)]*3+[(i,1.,3) for i in range(c.n)]+[(i,1.,3) for i in range(EX)]
    for q,(i,a,stp) in enumerate(seq):
        Vp=body(i,a); R,T=rmats(r); 
        for nm in(0,1):
            W=(w.sW,w.cW)[nm]; X=(sx,cx)[nm]; loc,_=ilbs(W,R0,T_0,X); X=lbs(W,R,T,loc)
            if nm==0: sx=X; sx[w.pin]=lbs(w.sW,R,T,w.sA['q'])[w.pin]
            else: cx=X
        sx,cx=w.step(Vp,sx,cx,stp); R0,T_0=R,T
        if q>=WU+3:
            O=w.build(sx,cx); L={}
            for k,(P,N,t,U,Wt) in O.items(): l,M=ilbs(Wt,R,T,P); L[k]=(l.astype(np.float32),nz(np.einsum('vji,vj->vi',M,N)).astype(np.float32)); 
            rec.append(L); tr.append((R,T)); top={k:(x[2],x[3],x[4]) for k,x in O.items()}
        if q%25==0: print(tag,q,len(seq),round(time.time()-T0),flush=True)
    N=c.n
    for i in range(EX): # ต่อรอบให้เนียน
        a=ss(0,1,(i+.5)/EX)
        for k in rec[i]: rec[i][k]=tuple(rec[N+i][k][j]*(1-a)+rec[i][k][j]*a for j in(0,1))
    pickle.dump(dict(n=N,fps=c.fps,rec=rec[:N],tr=tr[:N],top=top),open(f'/home/claude/h3d/out/sim_{tag}.pkl','wb'),protocol=4); print(tag,'เสร็จ',round(time.time()-T0))
HAN=dict(age=24,male=1,muscle=.78,weight=.40,height=.62,prop=1.,race=dict(asian=.45,caucasian=.45,african=.1),detail=FACE)
# บุคลิกแบบโมเดลเกมคอนโซล : หลังตรง อกผาย ไหล่ตั้ง
UP=(3,-1,-5,-7,-8)
CLIPS=dict(
 sure=dict(src=('137_41',4.2,8.2),kw=dict(drop=0,sh=.33,ideal=dict(spine=UP,drop=-4,ret=13,move=.75,roll=(2.4,-1.8),arms=(((.30,-1,-.12),(.12,-1,.30),(-14,(-.02,-1,.16),(-.42,0,1))),((.26,-1,-.08),(.10,-1,.20),(-14,(-.02,-1,.10),(-.38,0,1)))))),hand=((12,24,15),40,3,7)),
 hips=dict(src=('137_28',18.3,22.5),kw=dict(drop=0,sh=.33,ideal=dict(spine=UP,drop=-1,ret=7,move=.75,twist=.7)),hand=((9,14,8),36,2)),
 easy=dict(src=('82_08',.6,7.9),kw=dict(drop=0,sh=.36,ideal=dict(spine=(3,0,-4,-6,-6),drop=-2,ret=11,move=.8,roll=(2.5,-2.0),arms=(((.225,-1,-.07),(.06,-1,.18),(-10,(-.03,-1,.08),(-.34,0,1))),((.24,-1,-.05),(.08,-1,.24),(-10,(-.03,-1,.12),(-.38,0,1)))))),hand=((9,19,12),40,3,7)))
def prep():
    B=load(); v=human(B,**HAN); tf=np.unique(B.F[B.G=='helper-tights']); v[:,1]-=v[tf,1].min()-.05-.115; return B,v
if __name__=='__main__':
    B,v=prep(); simulate(sys.argv[1],{},CLIPS[sys.argv[1]],B,v)
