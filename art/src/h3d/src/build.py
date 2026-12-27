import sys,time,json; sys.path.insert(0,'/home/claude/h3d/src')
from body import *; from pose import POSES; from rig import *; from garment import *; from boots import *; from hair import *; import skin
EYE=D+'eyes/high-poly/high-poly'
BN=['root','spine','chest','neck','head','uaL','faL','haL','uaR','faR','haR']; BP=[-1,0,1,2,3,2,5,6,2,8,9]
def bone(n):
    s=0 if n[-1:]=='L' else 3; b=n[:-2] if n[-2:] in('.L','.R') else n
    if b in('root','pelvis') or b.startswith(('upperleg','lowerleg','foot','toe')): return 0
    if b in('spine05','spine04','spine03'): return 1
    if b in('spine02','spine01','breast','clavicle','shoulder01'): return 2
    if b.startswith('neck'): return 3
    if b.startswith('upperarm'): return 5+s
    if b.startswith('lowerarm'): return 6+s
    if b.startswith(('wrist','metacarpal','finger')): return 7+s
    return 4
def top4(W):
    i=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,i,1); w=w/w.sum(1,keepdims=True); q=np.round(w*255).astype(int); q[:,0]+=255-q.sum(1); return i.astype(np.uint8),q.astype(np.uint8)
def warp(v,r,head=1,hand=1,foot=1,legs=1,thin=1,neck=1):
    v=v.copy(); W=r.W; H=r.head
    def grp(f): return W[:,[i for i,n in enumerate(r.names) if f(n)]].sum(1)
    if legs!=1:
        w=grp(lambda n:n.startswith(('upperleg','lowerleg','foot','toe'))); y=H['upperleg01.L'][1]; v[:,1]=np.where(v[:,1]<y,v[:,1]*(1-w)+(y+(v[:,1]-y)*legs)*w,v[:,1])
    r2=Rig(v); H=r2.head
    if foot!=1:
        for s in 'LR': w=grp(lambda n:n[-1]==s and n.startswith(('foot','toe'))); c=H['foot.'+s]; v+=(v-c)*((foot-1)*w)[:,None]
    if hand!=1:
        for s in 'LR': w=grp(lambda n:n[-1]==s and n.startswith(('wrist','metacarpal','finger'))); c=H['wrist.'+s]; v+=(v-c)*((hand-1)*w)[:,None]
    if head!=1:
        w=grp(lambda n:bone(n)==4)+.5*W[:,r.i['neck03']]; w=np.clip(w,0,1); c=H['head']+[0,-.15,-.05]; v+=(v-c)*((head-1)*w)[:,None]
    return v
def build(name,spec,quick=False):
    T0=time.time(); B=load(); v=human(B,**spec['h']); r=Rig(v); m=masks(B)
    if spec.get('warp'): v=warp(v,r,**spec['warp']); 
    if spec.get('fn'): v=spec['fn'](v,Rig(v),m)
    tf=np.unique(B.F[B.G=='helper-tights']); v[:,1]-=v[tf,1].min()-.05-.115; r=Rig(v); H=r.head; r.ank=H['foot.L'][1]; h=skin.Head(r,m['lips'],v); k=h.k
    st_=spec.get('stages',1); r.a=1. if st_==1 else 0.; POSES[spec['pose']](r); r.solve(r.off); Vp=r.skin(v); W11=np.zeros((len(v),11)); 
    RW=np.array([bone(n) for n in r.names]); red=lambda W: np.stack([W[:,RW==i].sum(1) for i in range(11)],1)
    J=[r.pos(b) for b in('root','spine05','spine02','neck01','head','upperarm01.L','lowerarm01.L','wrist.L','upperarm01.R','lowerarm01.R','wrist.R')]
    M=[]; OC=[]
    def put(nm,p,t,n=None,uv=None,W=None,aux=None,aux2=None,occ=True,bone_=None,**x):
        n=normals(p,t) if n is None else n; d=dict(name=nm,pos=p,idx=t,nrm=n); d['uv']=uv; w=np.eye(11)[np.full(len(p),bone_)] if bone_ is not None else red(W); d['W']=w; d['aux']=np.zeros(len(p)) if aux is None else aux; d['a2']=np.zeros(len(p)) if aux2 is None else aux2; d['x']=x; d['occ']=occ; M.append(d)
    g=B.G=='body'; F=B.F[g]; FT=B.FT[g]; bt=quads(F); Nr=normals(v,bt); Np=normals(Vp,bt)
    # ผ้า
    sl=spec.get('sleeve',.72); se=spec.get('short',.70); sk=spec.get('sock',.13); fit=spec.get('fit',1.)
    u=np.unique(bt); st,sA=shorts(r,B,se,fit); ct,cA,pan=tops(r,B,sl,fit=fit*.8,drop=spec.get('drop',.95)); yr=cA.pop('yr'); cx=None
    for i_ in range(st_): # ค่อย ๆ ขยับเข้าท่า ผ้าจะได้ไม่พันขา
        if st_>1: r.setrest(v); r.a=i_/(st_-1); POSES[spec['pose']](r); r.solve(r.off); Vp=r.skin(v); Np=normals(Vp,bt)
        lo,hi=Vp[u].min(0),Vp[u].max(0); G=geo.grid(lo,hi,.08); d=geo.sdf(G,Vp,Np,bt); sx=drape(r,st,sA,G,d,pin=sA['p'][:,1]>H['upperleg01.L'][1],steps=60); sx=smooth(sx,st,.4,2); sn=normals(sx,st); d2=np.minimum(d,geo.sdf(G,sx,sn,st,closed=0)); cx=drape(r,ct,cA,G,d2,steps=80 if i_==st_-1 else 40,bend=spec.get('bend',.12),x0=cx)
    H=r.head; J=[r.pos(b) for b in('root','spine05','spine02','neck01','head','upperarm01.L','lowerarm01.L','wrist.L','upperarm01.R','lowerarm01.R','wrist.R')]; cx=smooth(cx,ct,.4,2); cA['yr']=yr; bl=[l for l in loops(edges(ct)[2]) if len(l)>12]; nk=np.array(bl[int(np.argmax([cA['p'][l,1].mean() for l in bl]))]); nq=resample(cx[nk],110)
    for _ in range(14): nq=(np.roll(nq,1,0)+nq*2+np.roll(nq,-1,0))/4
    from scipy.spatial import cKDTree; cx[nk]=nq[cKDTree(nq).query(cx[nk])[1]]; near=cKDTree(nq).query(cx)[0]; fx=np.ones(len(cx),bool); fx[(near<.45)]=0; fx[nk]=1; cx=smooth(cx,ct,.5,12,fix=fx); D0,G0=geo.sample(G,d,cx); m0=(near<.6)&(D0<.03); cx[m0]+=G0[m0]*(.03-D0[m0])[:,None]; cn=normals(cx,ct)
    print(name,'ผ้า',round(time.time()-T0,1),len(cx),len(sx))
    nt,vi,uv,pn=tuv(cA,ct,pan,r); put('shirt',cx[vi],nt,cn[vi],uv,cA['W'][vi])
    _,_,bd=edges(ct); L=[l for l in loops(bd) if len(l)>12]; yl=[cA['p'][l,1].mean() for l in L]; neck=L[int(np.argmax(yl))]
    uvv=np.zeros((len(cx),2)); uvv[vi]=uv
    for l in L:
        if l is neck: continue
        V,T,i=inner(cx,cn,ct,l); put('shirt',V,T,uv=uvv[i],W=cA['W'][i],occ=False)
    # คอเสื้อ
    q=cx[neck]; WN=cA['W'][neck]; from scipy.spatial import cKDTree; n=110; q2=resample(q,n); 
    for _ in range(4): q2=(np.roll(q2,1,0)+q2*2+np.roll(q2,-1,0))/4
    kt=cKDTree(q); ii=kt.query(q2)[1]; Nn=cn[neck][ii]; 
    for _ in range(10): Nn=(np.roll(Nn,1,0)+Nn+np.roll(Nn,-1,0))/3
    Nn=nz(Nn); tg=nz(np.roll(q2,-1,0)-np.roll(q2,1,0)); up=np.cross(tg,Nn); up*=np.sign((up*[0,1,0]).sum(1).mean()); up=nz(up+[0,.25,0]); D,Gd=geo.sample(G,d,q2); q2=q2+Gd*np.clip(.05-D,0,.1)[:,None]
    pr=np.array([q2-up*.085+Nn*.006,q2-up*.080+Nn*.034,q2-up*.01+Nn*.038,q2+up*.035+Nn*.026,q2+up*.050+Nn*.002,q2+up*.03-Nn*.012,q2-up*.06-Nn*.02]); V,T=ring(pr); 
    if (normals(V,T)[2*n:3*n]*Nn).sum()<0: T=T[:,::-1]
    s_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q2,axis=0),axis=1))]; put('collar',V,T,uv=np.stack([np.tile(s_,7),np.repeat(np.linspace(0,1,7),n)],1)/6,W=np.tile(WN[ii],(7,1)))
    au=np.arctan2(sA['p'][:,0]-np.sign(sA['p'][:,0])*0,sA['p'][:,2]-.2); su=np.stack([.25+sA['p'][:,0]/11,.83-np.clip(sA['lt'],-.2,1)/1.2],1); su[:,0]=np.where(sA['p'][:,2]<.15,1-su[:,0],su[:,0]); put('shorts',sx,st,sn,su,sA['W']*0+np.eye(len(r.names))[0])
    for l in [l for l in loops(edges(st)[2]) if len(l)>12]:
        if sA['p'][l,1].mean()>H['upperleg01.L'][1]-.3: continue
        V,T,i=inner(sx,sn,st,l); put('shorts',V,T,uv=su[i],W=np.tile(np.eye(len(r.names))[0],(len(i),1)),occ=False)
    for s in 'LR':
        t,A=sock(B,r,s,sk); x=r.skin(A['q'],A['W']); N=normals(x,t); R0=np.eye(len(r.names))[0]; put('sock',x,t,N,A['uv'],np.tile(R0,(len(x),1)))
        l=max((l for l in loops(edges(t)[2])),key=lambda l:A['p'][l,1].mean()); V,T,i=inner(x,N,t,l,.03,.10); put('sock',V,T,uv=A['uv'][i],W=np.tile(R0,(len(i),1)),occ=False)
        b=boot(B,r,s); fj=np.zeros((1,len(r.names))); 
        for nm,key in(('boot','up'),('sole','so')):
            t,A=b[key]; x=r.skin(A['q'],A['W']); N=normals(x,t); put(nm,x,t,N,np.stack([A['zz'],np.clip(A['yy'],0,1)],1),np.tile(R0,(len(x),1)))
            if key=='up':
                l=max(loops(edges(t)[2]),key=lambda l:A['q'][l,1].mean()); V,T,i=inner(x,N,t,l,.05,.12); put('boot',V,T,uv=np.tile([.02,.97],(len(i),1)),W=np.tile(R0,(len(i),1)),occ=False)
        Wf=np.zeros((1,len(r.names))); Wf[0,b['foot']]=1
        V,T=b['st']; put('sole',r.skin(V,np.tile(Wf,(len(V),1))),T,uv=np.tile([.5,0],(len(V),1)),W=np.tile(R0,(len(V),1)))
        V,T,w=b['la']; put('lace',r.skin(V,w),T,W=np.tile(R0,(len(V),1)),occ=False)
    # ผิวตัว : เอาเฉพาะที่โผล่พ้นผ้า
    c=v[F].mean(1); isH=(v[F][:,:,1].min(1)>H['neck01'][1]-.62*1)&(abs(v[F][:,:,0]).max(1)<1.45)
    aw=wsum(r,r.W,[f'{b}.{s}' for s in 'LR' for b in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]+[n for n in r.names if n.startswith(('finger','metacarpal'))]); keep=np.zeros(len(v),bool)
    for s,kk in(('L',1),('R',-1)):
        sd=v[:,0]*kk>0; a=armt(v,r,s)[0]; keep|=sd&(aw>.3)&(a>sl-.26); lt=legt(v,r,s)[0]; lh=H['lowerleg01.'+s]; ld=H['foot.'+s]-lh; lk=(v-lh)@ld/(ld@ld); keep|=sd&(aw<.2)&(lt>se-.26)&(lk<sk+.09)
    kb=keep[F].all(1)&~isH; f2,vi,uvb=weld(F[kb],FT[kb],B.vt); put('skin',Vp[vi],tris(f2),Np[vi],uvb,r.W[vi]); bodyT=(tris(f2),vi,uvb)
    # หัว
    t=quads(F[isH]); uu,i=np.unique(t,return_inverse=True); t=i.reshape(-1,3); P=v[uu]; huv=headuv(P,h); s=huv[t][:,:,0]; bad=(s.max(1)-s.min(1))>.5; ex=[]; t2=t.copy()
    for q in np.where(bad)[0]:
        for j in range(3):
            if huv[t[q,j],0]<.5: ex.append(t[q,j]); t2[q,j]=len(P)+len(ex)-1
    ex=np.array(ex,int); src=np.concatenate([uu,uu[ex]]); huv=np.concatenate([huv,huv[ex]+[1,0]]); put('head',Vp[src],t2,Np[src],huv*[.5,1]+[.0,0],r.W[src])
    if not quick:
        S=spec.get('tex',2048); o=np.argsort(np.hypot(v[src][t2].mean(1)[:,0],v[src][t2].mean(1)[:,2]-h.c[2])); val=np.concatenate([v[src],Nr[src]]+[m[a][src][:,None] for a in('lips','lid','ear','nail')],1); at=lambda O:dict(lips=O[:,6],lid=O[:,7],ear=O[:,8],nail=O[:,9])
        O,Mk=skin.raster(huv,t2[o],val,S,S); O=skin.dilate(O,Mk).reshape(-1,10); C=skin.paint(O[:,:3],O[:,3:6],at(O),h,**spec['skin']); im=Image.fromarray((C.reshape(S,S,3)*255).round().astype(np.uint8)); im.save(f'web/m/{name}_head.webp',quality=88,method=6)
        S2=S//2; val=np.concatenate([v[bodyT[1]],Nr[bodyT[1]]]+[m[a][bodyT[1]][:,None] for a in('lips','lid','ear','nail')],1); O,Mk=skin.raster(bodyT[2],bodyT[0],val,S2,S2); O=skin.dilate(O,Mk).reshape(-1,10); C=skin.paint(O[:,:3],O[:,3:6],at(O),h,**{**spec['skin'],'hairmask':False}); Image.fromarray((C.reshape(S2,S2,3)*255).round().astype(np.uint8)).save(f'web/m/{name}_body.webp',quality=86,method=6)
    # ตา คิ้ว ขนตา ผม (ติดกระดูกหัว)
    Hs=lambda x: x@r.G['head'][0].T+r.G['head'][1]; rng=np.random.default_rng(spec.get('seed',5)); D2=EYE; ep,evt,eF,eFT,_,_=mhclo(D2+'.mhclo',D2+'.obj',v); cor=(evt[eFT].mean(1)[:,0]>.86)&(evt[eFT].mean(1)[:,1]<.14); eF2,ei,euv=weld(eF,eFT,evt)
    if spec.get('eye'): ep=spec['eye'](ep,h)
    if spec.get('iris'):
        for c_ in((.706,.703),(.29,.29)): m_=np.hypot(*(euv-c_).T)<.30; euv=np.where(m_[:,None],np.array(c_)+(euv-c_)*spec['iris'],euv)
    for nm,ff in(('eye',eF2[~cor]),('cornea',eF2[cor])): t,A,_=compact(tris(ff),dict(p=Hs(ep[ei]),uv=euv)); put(nm,A['p'],t,uv=A['uv'],bone_=4,occ=nm=='eye')
    SF=surf(h,(v,bt,Nr)); br=browsolid(h,SF,**spec['sbrow']) if 'sbrow' in spec else brows(h,SF,rng,**spec.get('brow',{})); put('brow',Hs(br[0]),br[1],bone_=4,aux=rng.random(br[3].max()+1)[br[3]],occ=False)
    if spec.get('lash',1): la=lashes(B,v,h,rng,**(spec['lash'] if isinstance(spec.get('lash'),dict) else {})); put('lash',Hs(la[0]),la[1],bone_=4,occ=False)
    for nm,V,T,N,ax,occ,tip in spec['hair'](h,SF,(P,i.reshape(-1,3),Nr[uu]),rng): put(nm,Hs(V),T,N@r.G['head'][0].T if N is not None else None,aux=ax,aux2=tip,bone_=4,occ=occ)
    # AO
    vv=[];tt=[];n=0
    for d_ in M:
        if d_['occ']: vv.append(d_['pos']);tt.append(d_['idx']+n);n+=len(d_['pos'])
    vv.append(np.array([[-30,0,-30],[30,0,-30],[30,0,30],[-30,0,30.]]));tt.append(np.array([[0,2,1],[0,3,2]])+n); vv=np.concatenate(vv);tt=np.concatenate(tt)
    for d_ in M: d_['ao']=geo.ao(vv,tt,d_['pos'],nz(d_['nrm']),32 if quick else 128,2.6,.025)
    print(name,'AO',round(time.time()-T0,1)); export(name,M,J,r,h); return M,r,h
def export(name,M,J,r,h):
    SC=float(int(32500/max(abs(d['pos']).max() for d in M))); H=[]; buf=bytearray(); names=[]
    for d in M:
        if d['name'] not in names: names.append(d['name'])
    for nm in names:
        D_=[d for d in M if d['name']==nm]; n=0; idx=[]
        for d in D_: idx.append(d['idx']+n); n+=len(d['pos'])
        idx=np.concatenate(idx); cat=lambda k:np.concatenate([d[k] for d in D_]); p=cat('pos'); N=nz(cat('nrm')); j,w=top4(cat('W')); a=np.stack([cat('ao'),cat('aux'),cat('a2')],1); a=np.clip(np.round(a*255),0,255).astype(np.uint8)
        A=dict(pos=np.round(np.c_[p,np.zeros(n)]*SC).astype(np.int16),nrm=np.round(np.c_[N,np.zeros(n)]*127).astype(np.int8),ao=np.c_[a,np.zeros((n,1),np.uint8)],jnt=j,wgt=w)
        if D_[0]['uv'] is not None: A['uv']=np.clip(np.round(cat('uv')*65535),0,65535).astype(np.uint16)
        A['idx']=idx.ravel().astype(np.uint16 if n<65536 else np.uint32); e=dict(name=nm,n=n,a={})
        for k_,x in A.items():
            while len(buf)%4: buf.append(0)
            e['a'][k_]=[x.dtype.name,len(buf),x.size]; buf+=np.ascontiguousarray(x).tobytes()
        H.append(e)
    top=max(d['pos'][:,1].max() for d in M); json.dump(dict(s=SC,joints=[list(map(lambda q:round(float(q),4),x)) for x in J],parents=BP,top=float(top),eye=[round(float(q),3) for q in (r.G['head'][0]@((h.eL+h.eR)/2)+r.G['head'][1])],k=float(h.k),m=H),open(f'web/m/{name}.json','w')); open(f'web/m/{name}.bin','wb').write(buf); print(name,len(buf)//1024,'KB',sum(e['n'] for e in H),'จุด',sum(e['a']['idx'][2] for e in H)//3,'สามเหลี่ยม',{e['name']:e['n'] for e in H})
