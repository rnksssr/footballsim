from mesh import *; from pack import normals; import geo
def helper(B,r,n=2):
    F=B.F[B.G=='helper-tights']; F,A=sub4(F,dict(p=r.v0,W=r.W)); 
    for _ in range(n-1): F,A=sub4(F,A)
    t=tris(F); t,A,_=compact(t,A); A['p']=smooth(A['p'],t,.5,2*n); return t,A
def armt(p,r,s):
    a=r.head['upperarm01.'+s]; b=r.head['lowerarm01.'+s]; d=b-a; L=d@d; t=(p-a)@d/L; return t,a+np.outer(t,d)
def armt2(p,r,s):
    t,c=armt(p,r,s); a=r.head['lowerarm01.'+s]; b=r.head['wrist.'+s]; d=b-a; q=(p-a)@d/(d@d); m=t>1; t=t.copy(); c=c.copy(); w=ss(.92,1.08,t)[:,None]; c2=a+np.outer(np.maximum(q,0),d); t=np.where(m,1+np.maximum(q,0),t); return t,c*(1-w)+c2*w
def legt2(p,r,s):
    t,c=legt(p,r,s); a=r.head['lowerleg01.'+s]; b=r.head['foot.'+s]; d=b-a; q=(p-a)@d/(d@d); m=t>1; w=ss(.92,1.08,t)[:,None]; c2=a+np.outer(np.maximum(q,0),d); t=np.where(m,1+np.maximum(q,0),t); return t,c*(1-w)+c2*w
def legt(p,r,s):
    a=r.head['upperleg01.'+s]; b=r.head['lowerleg01.'+s]; d=b-a; t=(p-a)@d/(d@d); return t,a+np.outer(t,d)
def wsum(r,W,names): return W[:,[r.i[n] for n in names]].sum(1)
def tops(r,B,sleeve=.72,hemy=None,neck=None,fit=1.,drop=1.12,slv=1.,taper=0.,vee=None,off=.05,cuff=0.,flare=.05,zc=.28,wn=.875):
    t,A=helper(B,r); p=A['p']; W=A['W']; lg=[r.i[f'{b}.{s}'] for s in 'LR' for b in('upperleg01','upperleg02','lowerleg01')]; W[:,r.i['root']]+=W[:,lg].sum(1); W[:,lg]=0; crotch=r.head['upperleg01.L'][1]-1.55; H=r.head
    arm=np.zeros(len(p)); at=np.full(len(p),-9.); ax=p.copy()
    for s in 'LR':
        w=wsum(r,A['W'],[f'{b}.{s}' for b in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]); q,c=(armt2 if sleeve>1 else armt)(p,r,s); m=w>.04; arm+=w; at[m]=q[m]; ax[m]=c[m]
    A.update(arm=arm,at=at,ax=ax); hy=crotch+1.02 if hemy is None else hemy; nb=H['neck01']; ny,ns=(neck or (.02,.42))
    f=np.minimum(np.where(arm>.04,sleeve-at,9),np.minimum(p[:,1]-hy,(nb[1]+ny-ns*(p[:,2]-nb[2]))-p[:,1]))
    if vee: yb=H['spine02'][1]+vee[0]; f=np.minimum(f,np.where((p[:,2]>zc)&(p[:,1]>yb-.35),abs(p[:,0])-np.interp(p[:,1],[yb-.35,yb,yb+.5*(nb[1]-yb),nb[1]+.3],[-.35*vee[1]/(nb[1]-yb),0,vee[1]*.52,vee[1]]),9))
    t,A=clip(t,A,f); xs=H['upperarm01.L'][0]*wn; t,A=split(t,A,np.where(A['p'][:,1]>H['spine02'][1]-.5,abs(A['p'][:,0])-xs,-1)); t,A=split(t,A,A['p'][:,2]-zc); p=A['p']; q=p.copy(); N=normals(p,t)
    # แพตเทิร์นหลวมกว่าตัว : ช่วงอกพอดี เอวปล่อย ปลายแขนบาน
    y=p[:,1]; sy=H['spine02'][1]; w0=1-np.clip(A['arm']*2.2,0,1); ys=np.linspace(hy-.1,H['spine01'][1]+.2,26)
    bw=np.array([np.percentile(abs(p[(abs(y-a)<.14)&(A['arm']<.05),0]),98) for a in ys]); zf=np.array([np.percentile(p[(abs(y-a)<.14)&(A['arm']<.05),2],98)-zc for a in ys]); zb=np.array([zc-np.percentile(p[(abs(y-a)<.14)&(A['arm']<.05),2],2) for a in ys])
    ch=bw[(ys>sy+.7)].max(); k=ss(sy+1.9,sy+.5,ys); tw=np.maximum(bw*(1+.07*fit),ch*(.93-taper+.06*fit)*k); sx=np.interp(y,ys,1+(tw/bw-1)*k)
    tf=np.maximum(zf*1.06,zf.max()*(.90-taper+.08*fit)); tb=np.maximum(zb*1.05,zb.max()*(.92-taper*.8+.08*fit)); s1=np.interp(y,ys,1+(tf/zf-1)*k); s2=np.interp(y,ys,1+(tb/zb-1)*k)
    z=q[:,2]-zc; q[:,0]*=1+(sx-1)*w0; q[:,2]=zc+z*(1+(np.where(z>0,s1,s2)-1)*w0)
    m=A['arm']>.04; g=1+(.10+.30*np.clip(A['at'],0,1)-cuff*ss(1.,1.9,A['at']))*fit*slv*np.clip(A['arm'],0,1); q[m]=A['ax'][m]+(q[m]-A['ax'][m])*g[m,None]; q+=N*off
    fx=(y>hy+.75)|(A['arm']>.04); q=np.where((y>hy+.02)[:,None]&(y<hy+.02)[:,None],q,smooth(q,t,.6,60,fix=fx)); q[:,1]=np.where(fx,q[:,1],p[:,1]); A['q']=q
    # ต่อชายเสื้อลงไป
    _,_,bd=edges(t); L=loops(bd); hem=[l for l in L if abs(p[l,1]-hy).max()<.03 and len(l)>20][0]; rows=int(round(drop/.11)); n=len(p); cur=np.array(hem); T=[t]; ext={k:[v] for k,v in A.items()}
    for i in range(rows):
        new=n+np.arange(len(hem)); n+=len(hem); a=cur; b=np.roll(cur,-1); c=np.roll(new,-1); T+=[np.stack([a,new,c],1),np.stack([a,c,b],1)]
        for k,v in A.items():
            e=v[hem].copy()
            if k in('p','q'): e[:,1]-=drop*(i+1)/rows; j=(i+1)/rows; e[:,0]*=1+flare*j; e[:,2]=zc+(e[:,2]-zc)*(1+flare*j)
            ext[k].append(e)
        cur=new
    t=np.concatenate(T); A={k:np.concatenate(v) for k,v in ext.items()}
    # แผ่นผ้า 0 หน้า 1 หลัง 2 แขนซ้าย 3 แขนขวา
    c=A['p'][t].mean(1); sl=(abs(c[:,0])>xs)&(c[:,1]>H['spine02'][1]-.5); pan=np.where(sl,np.where(c[:,0]>0,2,3),np.where(c[:,2]>zc,0,1)); A['yr']=(A['p'][:,1].min(),A['p'][:,1].max()); return t,A,pan
def shorts(r,B,end=.70,fit=1.,top=None,leg=None,off=.05):
    t,A=helper(B,r); p=A['p']; H=r.head; ty=H['upperleg01.L'][1]+.15 if top is None else top; f=ty-p[:,1]; lt=np.zeros(len(p)); ax=p.copy()
    for s,k in(('L',1),('R',-1)):
        m=p[:,0]*k>=0; q,c=(legt2 if end>1 else legt)(p,r,s); lt[m]=q[m]; ax[m]=c[m]
    A.update(lt=lt,ax=ax); arm=wsum(r,A['W'],[b+s for s in('.L','.R') for b in('upperarm02','lowerarm01','lowerarm02','wrist')]); f=np.minimum(f,np.where(p[:,1]<ty+.3,end-lt,-1)); f=np.where(arm>.2,-1,f)
    t,A=clip(t,A,f); p=A['p']; q=p.copy(); N=normals(p,t); g=1+(.05+.27*ss(.12,.75,A['lt']) if leg is None else np.interp(A['lt'],leg[0],leg[1]))*fit; k=ss(.05,.3,A['lt'])[:,None]; rad=A['ax']+(q-A['ax'])*g[:,None]; rad[:,1]=q[:,1]; q=q*(1-k)+rad*k; q+=N*off*np.clip(.3+A['lt'][:,None]*3,.3,1); A['q']=q; return t,A
def tuv(A,t,pan,r,long=0,zc=.28):
    """UV ของเสื้อ : ครึ่งบน หน้า|หลัง  แถบล่าง แขนซ้าย|แขนขวา"""
    p=A['p']; y0,y1=A['yr']; a,b=1.9,1.2; w=np.linspace(0,np.pi/2,200); ds=np.hypot(a*np.cos(w),b*np.sin(w)); S=np.r_[0,np.cumsum((ds[1:]+ds[:-1])/2*(w[1]-w[0]))]; S/=S[-1]; UV=np.zeros((len(t)*3,2)); vi=t.ravel(); pn=np.repeat(pan,3); q=p[vi]; z=q[:,2]-zc
    ph=np.arctan2(q[:,0]/a,np.abs(z)/b); s=np.sign(ph)*np.interp(abs(ph),w,S); f=pn==0; k=pn==1; UV[f,0]=.25+.245*s[f]; UV[k,0]=.75-.245*s[k]; m=f|k; UV[m,1]=.26+.735*(q[m,1]-y0)/(y1-y0)
    for i,sd in((2,'L'),(3,'R')):
        m=pn==i; tt,c=(armt2 if long else armt)(q[m],r,sd); tt=tt*.5 if long else tt; d=r.head['lowerarm01.'+sd]-r.head['upperarm01.'+sd]; d/=np.linalg.norm(d); e=np.array([0,0,1.]); e-=d*(e@d); e/=np.linalg.norm(e); g=np.cross(d,e); o=q[m]-c; an=np.arctan2(o@g*(1 if sd=='L' else -1),o@e); UV[m,0]=(.0 if i==2 else .5)+.25+.24*an/np.pi; UV[m,1]=.245-.24*np.clip(tt+.12,0,1)
    k=np.stack([vi,pn],1); 
    # แขน: รอยต่อมุมรอบแขน
    for i in(2,3):
        T=np.where(pan==i)[0]; u=UV.reshape(-1,3,2)[T][:,:,0]; bad=(u.max(1)-u.min(1))>.25; w_=UV.reshape(-1,3,2); 
        for j in T[bad]: 
            lo=w_[j,:,0]<(.25 if i==2 else .75); w_[j,lo,0]+=.48
        UV=w_.reshape(-1,2)
    key=np.concatenate([k,np.round(UV*4096).astype(int)],1); uq,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); return inv.reshape(-1,3),vi[ix],UV[ix],pn[ix]
def drape(r,t,A,g,d,steps=70,thick=.035,pin=None,bend=.12,stretch=1.,grav=45,fric=.45,seed=0,sub=30,x0=None):
    q=A['q']; x=r.skin(q,A['W']) if x0 is None else x0; U,Bn,bd=edges(t); E=np.concatenate([U,Bn]); Ln=np.linalg.norm(q[E[:,0]]-q[E[:,1]],axis=1); K=np.r_[np.full(len(U),stretch),np.full(len(Bn),bend)]; i=np.random.default_rng(seed).permutation(len(E)); E,Ln,K=E[i],Ln[i],K[i]
    im=np.ones(len(q)); 
    if pin is not None: im[pin]=0
    return geo.cloth(x,im,E,Ln,K,g,d,thick,fric,grav,steps,sub)
