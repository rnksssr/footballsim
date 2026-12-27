"""รวมตัวละครขยับได้เป็นไฟล์เดียว : ผิว ชุด ผม + ท่าจากคนจริง"""
from anim import *; from styles import hairA
def hairN(h,S,head,rng):
    V,T,s,I,N=crop(h,S,head,rng,n=3600,ns=6200,w=.0100,front=0); a=rng.random(I.max()+1)[I]; return [('hair',V,T,N,.35*a+.65*s,False,s)]
EX='expression/units/%s/'
def expr(B,L):
    d=np.zeros_like(B.v)
    for k,w in L.items():
        for rc,rw in(('caucasian',.55),('asian',.45)):
            t=tgt(EX%rc+k)
            if t and len(t[0]): d[t[0]]+=t[1]*w*rw
    return d
BASE={'mouth-corner-puller':.16,'eyebrows-left-down':.55,'eyebrows-right-down':.55,'eye-left-slit':.22,'eye-right-slit':.22}
MORPH=dict(blink={'eye-left-closure':1.0,'eye-right-closure':1.0},smile={'mouth-corner-puller':1.0,'eye-left-slit':.18,'eye-right-slit':.18},brow={'eyebrows-left-up':1.,'eyebrows-right-up':1.})
def make(name,tags,skinopt,out,hair=hairN,quick=False,KS=dict(shirt=14,collar=5,shorts=7),brow=dict(n=330,thick=.62,w=.0021,ln=.10,dy=-.034,arch=.8),lash=dict(ln=.6,w=.0034),seed=5):
    T0=time.time(); B,v=prep(); base=expr(B,BASE); v0=v.copy(); v=v+base; r=Rig(v0); H=r.head; r.ank=H['foot.L'][1]; m=masks(B); h=skin.Head(r,m['lips'],v); g=B.G=='body'; F=B.F[g]; FT=B.FT[g]; bt=quads(F); Nr=normals(v,bt)
    for s in 'LR': relax_hand(r,s,*CLIPS[tags[0]].get('hand',()))
    r.R['jaw']=Rv((1,0,0),-1.6); SIM={t:pickle.load(open(f'out/sim_{t}.pkl','rb')) for t in tags}; c=Clip(r,*CLIPS[tags[0]]['src'],**CLIPS[tags[0]]['kw']); fr=int(c.n*.75); c.pose(r,fr); R,T=rmats(r); 
    # ตำแหน่งจริงของคลิปแรกใช้คิดเงา
    Vp=r.skin(v); Np=normals(Vp,bt); G4=r.G; loc=lambda W,P,N: (lambda a:(a[0],nz(np.einsum('vji,vj->vi',a[1],N))))(ilbs(W[:,:len(RB)],R,T,P)); M=[]
    def put(nm,P,t,N=None,uv=None,W=None,aux=None,aux2=None,occ=True,morph=None,L=None,LN=None):
        N=normals(P,t) if N is None else N
        if L is None: L,LN=loc(W,P,N)
        M.append(dict(name=nm,pos=P,nrm=N,idx=t,uv=uv,W=W,L=L,LN=LN,aux=np.zeros(len(P)) if aux is None else aux,a2=np.zeros(len(P)) if aux2 is None else aux2,occ=occ,morph=morph))
    one=lambda i,n: np.eye(len(RB)+2)[np.full(n,i)]; pad=lambda W: np.c_[W,np.zeros((len(W),2))]; RW=redW(r,r.W)
    # ผ้า : ค่าเฉลี่ย + องค์ประกอบหลัก
    PCA={}
    for k in('shirt','collar','shorts'):
        X=np.concatenate([np.stack([f[k][0] for f in SIM[t]['rec']]) for t in tags]); NX=np.concatenate([np.stack([f[k][1] for f in SIM[t]['rec']]) for t in tags]); f,n=X.shape[:2]; mu=X.mean(0); D_=(X-mu).reshape(f,-1); w,U=np.linalg.eigh(D_@D_.T); K=KS[k]; U=(U[:,::-1][:,:K]*np.sqrt(np.maximum(w[::-1][:K],0))).copy(); o_=0
        from scipy.ndimage import gaussian_filter1d as g1
        for t in tags: n_=len(SIM[t]['rec']); U[o_:o_+n_]=g1(U[o_:o_+n_],1.3,axis=0,mode='wrap'); o_+=n_
        q=np.abs(U).max(0)+1e-9; C=U/q; Bs=np.linalg.lstsq(C,D_,rcond=None)[0]; er=np.linalg.norm((D_-C@Bs).reshape(f,n,3),axis=2); nm=NX.mean(0); Bn=np.linalg.lstsq(C,(NX-nm).reshape(f,-1),rcond=None)[0]
        PCA[k]=dict(mu=mu,nm=nz(nm),nmr=nm,B=Bs.reshape(K,n,3),N=Bn.reshape(K,n,3),C=C); print(k,'จุด',n,'คลาดเฉลี่ย %.1f มม. สูงสุด %.1f มม.'%(er.mean()*100,np.percentile(er,99.9)*100)); t,UV,W=SIM[tags[0]]['top'][k]; i0=fr; L=mu+(C[i0]@Bs).reshape(n,3); LN=nz(nm+(C[i0]@Bn).reshape(n,3)); Mx=np.einsum('vb,bij->vij',W,R); P=lbs(W,R,T,L); put(k,P,t,nz(np.einsum('vij,vj->vi',Mx,LN)),UV,pad(W),occ=True,L=mu,LN=nm)
    for s in 'LR':
        t,A=sock(B,r,s,.13); x=r.skin(A['q'],A['W']); N=normals(x,t); W=redW(r,A['W']); put('sock',x,t,N,A['uv'],W); l=max(loops(edges(t)[2]),key=lambda l:A['p'][l,1].mean()); V,q,i=inner(x,N,t,l,.03,.10); put('sock',V,q,uv=A['uv'][i],W=W[i],occ=False); b=boot(B,r,s)
        for nm,key in(('boot','up'),('sole','so')):
            t,A=b[key]; x=r.skin(A['q'],A['W']); N=normals(x,t); W=redW(r,A['W']); put(nm,x,t,N,np.stack([A['zz'],np.clip(A['yy'],0,1)],1),W)
            if key=='up': l=max(loops(edges(t)[2]),key=lambda l:A['q'][l,1].mean()); V,q,i=inner(x,N,t,l,.05,.12); put('boot',V,q,uv=np.tile([.02,.97],(len(i),1)),W=W[i],occ=False)
        Wf=np.zeros((1,len(r.names))); Wf[0,b['foot']]=1; V,t=b['st']; put('sole',r.skin(V,np.tile(Wf,(len(V),1))),t,uv=np.tile([.5,0],(len(V),1)),W=redW(r,np.tile(Wf,(len(V),1)))); V,t,w=b['la']; put('lace',r.skin(V,w),t,W=redW(r,w),occ=False)
    for d in M:
        if d['W'].shape[1]==len(RB): d['W']=pad(d['W'])
    nb_=H['neck01']; fn=(nb_[1]+.02-.42*(v[:,2]-nb_[2]))-v[:,1]; isH=((fn-.75*ss(.55,1.0,v[:,2])*ss(.75,.45,abs(v[:,0])))[F].max(1)<.36)&(abs(v[F][:,:,0]).max(1)<1.6)&(v[F][:,:,1].min(1)>nb_[1]-1.7); aw=wsum(r,r.W,[f'{b}.{s}' for s in 'LR' for b in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]+[n for n in r.names if n.startswith(('finger','metacarpal'))]); keep=np.zeros(len(v),bool)
    for s,kk in(('L',1),('R',-1)):
        sd=v[:,0]*kk>0; a=armt(v,r,s)[0]; keep|=sd&(aw>.3)&(a>.66-.30); lt=legt(v,r,s)[0]; lh=H['lowerleg01.'+s]; ld=H['foot.'+s]-lh; lk=(v-lh)@ld/(ld@ld); keep|=sd&(aw<.2)&(lt>.70-.30)&(lk<.13+.09)
    kb=keep[F].all(1)&~isH; f2,vi,uvb=weld(F[kb],FT[kb],B.vt); Wb=pad(RW[vi]); put('skin',Vp[vi],tris(f2),Np[vi],uvb,Wb); body=(tris(f2),vi,uvb)
    t=quads(F[isH]); uu,i=np.unique(t,return_inverse=True); t=i.reshape(-1,3); P=v[uu]; huv=headuv(P,h); s=huv[t][:,:,0]; bad=(s.max(1)-s.min(1))>.5; ex=[]; t2=t.copy()
    for q in np.where(bad)[0]:
        for j in range(3):
            if huv[t[q,j],0]<.5: ex.append(t[q,j]); t2[q,j]=len(P)+len(ex)-1
    ex=np.array(ex,int); src=np.concatenate([uu,uu[ex]]); huv=np.concatenate([huv,huv[ex]+[1,0]])
    # สีหน้า
    DV={k:expr(B,x) for k,x in MORPH.items()}; MD={}
    for k,d in DV.items(): nd=normals(v+d,bt)-Nr; MD[k]=(d,nd)
    hide=np.clip(fn[src]*.28,0,.075)[:,None]; put('head',Vp[src]-Np[src]*hide,t2,Np[src],huv*[.5,1],pad(RW[src]),morph=[(MD[k][0][src],MD[k][1][src]) for k in MORPH])
    if not quick:
        S=2048; o=np.argsort(np.hypot(v[src][t2].mean(1)[:,0],v[src][t2].mean(1)[:,2]-h.c[2])); K4=('lips','lid','ear','nail'); at=lambda O:dict(lips=O[:,6],lid=O[:,7],ear=O[:,8],nail=O[:,9]); val=np.concatenate([v[src],Nr[src]]+[m[a][src][:,None] for a in K4],1); O,Mk=skin.raster(huv,t2[o],val,S,S); O=skin.dilate(O,Mk).reshape(-1,10); C=skin.paint(O[:,:3],O[:,3:6],at(O),h,**skinopt); Image.fromarray((C.reshape(S,S,3)*255).round().astype(np.uint8)).save(f'{out}/{name}_head.webp',quality=88,method=6)
        S2=1024; val=np.concatenate([v[body[1]],Nr[body[1]]]+[m[a][body[1]][:,None] for a in K4],1); O,Mk=skin.raster(body[2],body[0],val,S2,S2); O=skin.dilate(O,Mk).reshape(-1,10); C=skin.paint(O[:,:3],O[:,3:6],at(O),h,**{**skinopt,'hairmask':False}); Image.fromarray((C.reshape(S2,S2,3)*255).round().astype(np.uint8)).save(f'{out}/{name}_body.webp',quality=86,method=6)
    # หัว : ลูกตา คิ้ว ขนตา ผม
    gh=r.G['head']; Hs=lambda x: x@gh[0].T+gh[1]; HI=RI['head']; ep,evt,eF,eFT,_,_=mhclo(EYE+'.mhclo',EYE+'.obj',v0); cor=(evt[eFT].mean(1)[:,0]>.86)&(evt[eFT].mean(1)[:,1]<.14); eF2,ei,euv=weld(eF,eFT,evt)
    for nm,ff in(('eye',eF2[~cor]),('cornea',eF2[cor])):
        t,A,_=compact(tris(ff),dict(p=ep[ei],uv=euv)); sd=np.where(A['p'][:,0]>0,len(RB),len(RB)+1); W=np.eye(len(RB)+2)[sd]; put(nm,Hs(A['p']),t,uv=A['uv'],W=W,occ=nm=='eye',L=A['p'],LN=normals(A['p'],t))
    SF=surf(h,(v,bt,Nr)); bu=np.unique(F); bu=bu[(v[bu][:,2]>h.eL[2]-.5)&(abs(v[bu][:,1]-h.y)<.8)]; kt=cKDTree(v[bu]); br=brows(h,SF,np.random.default_rng(seed),**brow); d_,ii=kt.query(br[0],k=5); w=1/(d_+1e-3); w/=w.sum(1,keepdims=True); mb=[((DV[k][bu][ii]*w[:,:,None]).sum(1),np.zeros((len(br[0]),3))) for k in MORPH]; put('brow',Hs(br[0]),br[1],W=one(HI,len(br[0])),occ=False,morph=mb)
    l0=lashes(B,v,h,np.random.default_rng(seed),**lash); ml=[]
    for k in MORPH: q=lashes(B,v+DV[k],h,np.random.default_rng(seed),**lash); ml.append((q[0]-l0[0] if len(q[0])==len(l0[0]) else np.zeros_like(l0[0]),np.zeros_like(l0[0])))
    put('lash',Hs(l0[0]),l0[1],W=one(HI,len(l0[0])),occ=False,morph=ml)
    for nm,V,t,N,ax,occ,tip in hair(h,SF,(P,i.reshape(-1,3),Nr[uu]),np.random.default_rng(seed)): put(nm,Hs(V),t,N@gh[0].T if N is not None else None,W=one(HI,len(V)),aux=ax,aux2=tip,occ=occ)
    vv=[];tt=[];n=0
    for d in M:
        if d['occ']: vv.append(d['pos']);tt.append(d['idx']+n);n+=len(d['pos'])
    vv.append(np.array([[-30,0,-30],[30,0,-30],[30,0,30],[-30,0,30.]]));tt.append(np.array([[0,2,1],[0,3,2]])+n); vv=np.concatenate(vv);tt=np.concatenate(tt)
    for d in M: d['ao']=geo.ao(vv,tt,d['pos'],nz(d['nrm']),32 if quick else 128,2.4,.025)
    for d in M:
        if d['name'] in('shirt','shorts','collar'): d['ao']=np.maximum(d['ao'],.45)
    print('ประกอบเสร็จ',round(time.time()-T0)); buf=bytearray(); HD=[]
    def add(x):
        while len(buf)%4: buf.append(0)
        o=[x.dtype.name,len(buf),x.size]; buf.extend(np.ascontiguousarray(x).tobytes()); return o
    SC=float(int(32500/max(abs(d['L']).max() for d in M))); names=list(dict.fromkeys(d['name'] for d in M))
    for nm in names:
        D_=[d for d in M if d['name']==nm]; n=0; idx=[]
        for d in D_: idx.append(d['idx']+n); n+=len(d['pos'])
        idx=np.concatenate(idx); cat=lambda k:np.concatenate([d[k] for d in D_]); L=cat('L'); N=nz(cat('LN')); W=cat('W'); j,w=top4(W); a=np.clip(np.round(np.stack([cat('ao'),cat('aux'),cat('a2'),np.zeros(n)],1)*255),0,255).astype(np.uint8)
        e=dict(name=nm,n=n,a=dict(pos=add(np.round(np.c_[L,np.zeros(n)]*SC).astype(np.int16)),nrm=add(np.round(np.c_[N,np.zeros(n)]*127).astype(np.int8)),ao=add(a),jnt=add(j),wgt=add(w)))
        if D_[0]['uv'] is not None: e['a']['uv']=add(np.clip(np.round(cat('uv')*65535),0,65535).astype(np.uint16))
        e['a']['idx']=add(idx.ravel().astype(np.uint16 if n<65536 else np.uint32)); MM=[]
        if nm in PCA: MM=[(PCA[nm]['B'][k],PCA[nm]['N'][k]) for k in range(KS[nm])]; e['pca']=1
        elif D_[0]['morph']: MM=D_[0]['morph']; e['face']=1
        if MM:
            e['m']=[]
            for a_,b_ in MM: x=[]
            for a_,b_ in MM:
                sa=max(abs(a_).max(),1e-6)/127; sb=max(abs(b_).max(),1e-6)/127; e['m'].append([float(sa),add(np.round(a_/sa).astype(np.int8)),float(sb),add(np.round(b_/sb).astype(np.int8))])
        HD.append(e)
    clips={}; k0=0
    for t in tags:
        S_=SIM[t]; n=S_['n']; Q=np.zeros((n,len(RB),4)); PP=np.zeros((n,len(RB),3)); hd=np.array([H[b] for b in RB])
        for f in range(n): R_,T_=S_['tr'][f]; Q[f]=RT.from_matrix(R_).as_quat(); PP[f]=np.einsum('bij,bj->bi',R_,hd)+T_
        clips[t]=dict(n=n,fps=float(S_['fps']),q=add(np.round(Q*32000).astype(np.int16)),p=add(np.round(PP*1500).astype(np.int16)),c={k:add(np.round(PCA[k]['C'][k0:k0+n]*32000).astype(np.int16)) for k in PCA}); k0+=n
    top=max(d['pos'][:,1].max() for d in M); json.dump(dict(s=SC,bones=RB,head=[[round(float(x),4) for x in H[b]] for b in RB],eyes=[[round(float(x),4) for x in e] for e in(h.eL,h.eR)],top=float(top),eye=[round(float(x),3) for x in Hs(((h.eL+h.eR)/2)[None])[0]],k=float(h.k),m=HD,clips=clips,K=KS),open(f'{out}/{name}.json','w')); open(f'{out}/{name}.bin','wb').write(buf); import base64; open(f'{out}/{name}.txt','w').write(base64.b64encode(bytes(buf)).decode()); print(name,len(buf)//1024,'KB',sum(e['n'] for e in HD),{e['name']:e['n'] for e in HD})
if __name__=='__main__':
    os.makedirs('web2/m',exist_ok=True); make('h',sys.argv[1].split(','),dict(tone='#b98766',stub=.5),'web2/m',quick='q' in sys.argv[2:])
