from make2 import *; import hair as HR, hair2 as H2
REC=[]; _st=HR.strand
def _rec(root,dirs,ln,w,n,seg,face,taper=1.): REC.append((np.asarray(root),np.asarray(dirs)[:,:seg],np.asarray(ln),np.asarray(w),n,seg,np.asarray(face))); return _st(root,dirs,ln,w,n,seg,face,taper)
HR.strand=_rec
SKIN=dict(m20=dict(tone='#b98766',stub=.5),m15=dict(tone='#b98766',stub=.12),m9=dict(tone='#bd8c6c',stub=0,clean=.45,blush=1.),m1=dict(tone='#c39374',stub=0,clean=.7),m65=dict(tone='#b58464',stub=.42,clean=-.35),f28=dict(tone='#bb8a69',stub=0,clean=.5,lip=1.6),f9=dict(tone='#bd8c6c',stub=0,clean=.5,lip=1.15),f65=dict(tone='#b98867',stub=0,clean=-.1,lip=1.3))
NEW=(7,9,10,11,12,13,14,15,16); BRD=('bm','bg','bf')
HS=dict(m20=(1,2,3)+NEW+BRD,m15=(1,2,3)+NEW+BRD,m9=(1,2,3),m1=(5,3),m65=(1,2,3,6)+NEW+BRD,f28=(4,),f9=(4,),f65=(4,))
def teeth(B,v,h):
    """ฟันบนทีละซี่ เรียงตามแนวโค้งของฟันในหุ่นฐาน พร้อมเหงือก"""
    u=np.unique(B.F[B.G=='helper-upper-teeth']); p=v[u]; a=np.arctan2(p[:,0],p[:,2]-p[:,2].min()+.05); zf=p[:,2].max()-.022*h.k; hw=abs(p[:,0]).max(); y0,y1=p[:,1].min(),p[:,1].max(); q=p[(abs(p[:,0])>.9*hw)]; dp=zf-q[:,2].max(); k=hw/.36; my=h.mouth[1]; ed=lambda x: my+h.k*np.minimum(-.060+1.9*(x/h.k)**2,.10)
    c=lambda t: np.stack([(hw+.004)*np.sin(t),0*t,zf+.004-dp*1.05*(1-np.cos(t))],-1); tt=np.linspace(0,1.55,400); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c(tt),axis=0),axis=1))]; at=lambda x: np.sign(x)*np.interp(abs(x),s,tt)
    P=[];N=[];T=[];A=[];U=[];n=0; W_=np.array([.086,.068,.074,.066,.066,.095])*k; H_=np.array([.108,.098,.108,.092,.088,.080])*k; X=np.r_[0,np.cumsum(W_)]; g=np.linspace(-1,1,7); m=7
    def put(x,y,o,ao,au):
        nonlocal n
        t=at(x.ravel()); q=c(t); nn=nz(np.stack([np.sin(t)/(hw+.004),0*t,np.cos(t)/(dp*1.05)],-1)*[1,0,1]); V=q+nn*o.ravel()[:,None]; V[:,1]=y.ravel(); _,tr=sheet(V.reshape(*x.shape,3)); nv=normals(V,tr)
        if (nv*nn).sum()<0: tr=tr[:,::-1]; nv=-nv
        P.append(V);N.append(nz(nv+.35*nn));T.append(tr+n);A.append(ao.ravel());U.append(au.ravel()); n+=len(V)
    for sg in(1,-1):
        for i in range(6):
            G,Q=np.meshgrid(g,g); yb=ed(X[i]+W_[i]/2)+(0 if i!=1 else .007)*k; r=1-.05*np.clip(-Q,0,1)**6; x=sg*(X[i]+W_[i]*(.5+.499*G*(1-.05*(Q>0)*Q)*r)); y=yb+H_[i]*(.5+.5*Q)+.010*k*np.clip(abs(G)-.55,0,1)**2*4*(Q<-.5); o=.020*k*(1-abs(G)**5)*(1-.6*abs(Q)**6)-.012*k; f=1-.62*(X[i]/X[-1])**1.2; put(x,y,o,f*(.80+.20*(1-abs(G)**6))*(.86+.14*(Q<.3)),np.ones_like(G))
    G,Q=np.meshgrid(np.linspace(-1,1,33),np.linspace(0,1,4)); y=ed(abs(G)*X[-1])+(.086+.14*Q)*k; put(G*X[-1],y,-.012*k+.022*k*np.sin(Q*2.2),.55*(1-.6*abs(G)**1.5),np.zeros_like(G))
    return[np.concatenate(z) for z in(P,N,T,A,U)]
class Ex:
    def __init__(s,c):
        s.c=c; r=s.r=c.r; B=s.B=c.B; s.ks=list(c.rec); s.base=s.ks[0]; R=c.rec[s.base]; s.R,s.T=R['R'],R['T']; s.mk=s.ks[1:]; s.H=c.H; s.v=c.v; s.Nr=normals(c.v,c.bt); s.m=masks(B); s.h=skin.Head(Rig(c.v0),s.m['lips'],c.v)
        A=ACT[c.b]; s.V={}
        for k in [s.base]+s.mk:
            hd=A[k if k in A else s.base].get('hand',()) if k!='sit' else ((18,26,18),30,3,6)
            for sd in 'LR': relax_hand(r,sd,*hd)
            r.R['jaw']=Rv((1,0,0),-1.6); setp(r,c.ps[k]); s.V[k]=r.skin(c.v)
            if k==s.base: s.gh=r.G['head']
        s.Np=normals(s.V[s.base],c.bt); s.RW=redW(r,r.W)
    def fc(s,n): q=FACES.get(n,1e9); return 20000 if s.c.b=='m20' and n=='shirt' and 'shorts' in s.c.cl else q
    def pose0(s,L,W): return lbs(W,s.R,s.T,L)
    def sim(s,nm,fn):
        """ผ้าที่จำลอง : ท่าหลัก + ส่วนต่างแต่ละท่า"""
        cl=s.c.cl[nm]; out={}; res={k:fn(cl,s.c.rec[k]['x'][nm],s.c.rec[k]) for k in [s.base]+s.mk}
        for n in res[s.base]:
            P,N,t,U,W=res[s.base][n]; L0,N0=tob(W,s.R,s.T,P,N); e=dict(name=n,L=L0,N=N0,P=P,PN=N,t=t,uv=U,W=W,mor={})
            for k in s.mk: P2,N2=res[k][n][:2]; L2,NN=tob(W,s.c.rec[k]['R'],s.c.rec[k]['T'],P2,N2); e['mor'][k]=(L2-L0,NN-N0)
            out[n]=thin(e,s.fc(n))
        return out
    def stat(s,D):
        o={}
        for n,(L,N,t,U,W) in D.items(): o[n]=dict(name=n,L=L,N=N,P=s.pose0(L,W),PN=nz(np.einsum('vij,vj->vi',np.einsum('vb,bij->vij',W,s.R),N)),t=t,uv=U,W=W); o[n]=thin(o[n],s.fc(n))
        return o
    def occ(s,L,floor=.45,extra=(),rays=128):
        """เงาในซอก"""
        t0=quads(s.B.F[s.B.G=='body']); V=[s.V[s.base]]; T=[t0]; n=len(V[0])
        for e in list(L)+list(extra): V.append(e['P']);T.append(e['t']+n);n+=len(e['P'])
        V.append(np.array([[-30,0,-30],[30,0,-30],[30,0,30],[-30,0,30.]]));T.append(np.array([[0,2,1],[0,3,2]])+n); V=np.concatenate(V);T=np.concatenate(T); s.oc=(V,T)
        for e in L: a=geo.ao(V,T,e['P'],nz(e['PN']),rays,2.4,.025); e['ao']=np.maximum(a,floor) if floor else a
        return L
    # ---------- ตัว ----------
    def body(s,occ):
        c,B,r,H,v,h=s.c,s.B,s.r,s.H,s.v,s.h; g=B.G=='body'; F=B.F[g]; FT=B.FT[g]; bt=c.bt; Vp=s.V[s.base]; Np=s.Np; Nr=s.Nr; RW=s.RW; nb_=H['neck01']; b=c.b; K=Pack(b=b,k=1/c.k,bones=RB,h=[[round(float(x),4) for x in H[q]] for q in RB],eye=[[round(float(x),4) for x in e] for e in(h.eL,h.eR)],hk=round(float(h.k),4),top=round(float(r.tail['head'][1]),3),S=SCL)
        fn=(nb_[1]+.02-.42*(v[:,2]-nb_[2]))-v[:,1]; fz=v[:,2]-(c.zc-.28); isH=((fn-.75*ss(.55,1.0,fz)*ss(.75,.45,abs(v[:,0])))[F].max(1)<.36)&(abs(v[F][:,:,0]).max(1)<max(1.6,1.45*h.k))&(v[F][:,:,1].min(1)>nb_[1]-1.7); aw=wsum(r,r.W,[f'{q}.{s_}' for s_ in 'LR' for q in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist')]+[n for n in r.names if n.startswith(('finger','metacarpal'))]); at=np.zeros(len(v)); lk=np.full(len(v),-9.); lt=np.full(len(v),-9.)
        for s_,kk in(('L',1),('R',-1)):
            sd=v[:,0]*kk>0; at=np.where(sd,armt2(v,r,s_)[0],at); lt=np.where(sd,legt(v,r,s_)[0],lt); lh=H['lowerleg01.'+s_]; ld=H['foot.'+s_]-lh; lk=np.where(sd,(v-lh)@ld/(ld@ld),lk)
        a0=.36 if b[0]!='f' else .20; ka=(aw>.3)&(at>a0); hand=(at>1.80)&ka; kl=(aw<.2)&(lt>.40)&(lk<.22); E=[]
        def sk(nm,keep):
            f2,vi,uvb=weld(F[keep],FT[keep],B.vt); W=RW[vi]; L,N=tob(W,s.R,s.T,Vp[vi],Np[vi]); e=dict(name=nm,L=L,N=N,P=Vp[vi],PN=Np[vi],t=tris(f2),uv=uvb,W=W,mor={})
            if nm in('arm','hand','bust'):
                for k in s.mk: q=c.rec[k]; N2=normals(s.V[k],bt); a,n2=tob(W,q['R'],q['T'],s.V[k][vi],N2[vi]); e['mor'][k]=(a-L,n2-N)
            E.append(e); return e
        if b!='m1': sk('arm',ka[F].all(1)&~hand[F].all(1)&~isH)
        sk('hand',(hand if b!='m1' else (aw>.3)&(at>1.62))[F].all(1)&~isH)
        if b in('m20','m15','m9','f9'): sk('leg',kl[F].all(1)&~isH)
        if b=='f28': bu=H['spine01'][1]-.55; sk('bust',(((v[:,1]>bu)&(fn>-.06)&(at<.32)|(aw>.25)&(at<.32)))[F].all(1)); body_bust=1
        # หัว
        t=quads(F[isH]); uu,i=np.unique(t,return_inverse=True); t=i.reshape(-1,3); P=v[uu]; huv=headuv(P,h); q=huv[t][:,:,0]; bad=(q.max(1)-q.min(1))>.5; ex=[]; t2=t.copy()
        for q in np.where(bad)[0]:
            for j in range(3):
                if huv[t[q,j],0]<.5: ex.append(t[q,j]); t2[q,j]=len(P)+len(ex)-1
        ex=np.array(ex,int); src=np.concatenate([uu,uu[ex]]); huv=np.concatenate([huv,huv[ex]+[1,0]]); DV={k:expr(B,{**x,'mouth-corner-puller':-.24} if k=='grin' and BASEF.get(b,{}).get('mouth-corner-puller',0)>.25 else x) for k,x in MOR.items()}; hide=np.clip(fn[src]*.28,0,.075)[:,None]; W=RW[src]; hp=Vp[src]-Np[src]*hide; L,N=tob(W,s.R,s.T,hp,Np[src]); mor={}
        for k,d in DV.items(): mor[k]=(d[src],(normals(v+d,bt)-Nr)[src])
        he=dict(name='head',L=L,N=N,P=hp,PN=Np[src],t=t2,uv=huv*[.5,1],W=W,mor=mor); E.append(he)
        gh=s.gh; Hs=lambda x: x@gh[0].T+gh[1]; HI=RI['head']; one=lambda n: np.eye(NB)[np.full(n,HI)]
        ep,evt,eF,eFT,_,_=mhclo(EYE+'.mhclo',EYE+'.obj',c.v0); cor=(evt[eFT].mean(1)[:,0]>.86)&(evt[eFT].mean(1)[:,1]<.14); eF2,ei,euv=weld(eF,eFT,evt); Y=[]
        for nm,ff in(('eye',eF2[~cor]),('cornea',eF2[cor])):
            t,A,_=compact(tris(ff),dict(p=ep[ei],uv=euv)); sd=np.where(A['p'][:,0]>0,NB,NB+1); W=np.eye(NB+2)[sd]; n=normals(A['p'],t); Y.append(dict(name=nm,L=A['p'],N=n,P=Hs(A['p']),PN=n@gh[0].T,t=t,uv=A['uv'],W=W))
        # หน้าต่างกันไปแต่ละคน
        FV=dict(f1={'nose/nose-nostrils-width-incr':.7,'nose/nose-width3-incr':.6,'nose/nose-scale-vert-decr':.15,'mouth/mouth-lowerlip-volume-incr':.6,'mouth/mouth-upperlip-volume-incr':.6,'mouth/mouth-scale-horiz-incr':.2},f2={'nose/nose-scale-vert-incr':.35,'nose/nose-hump-incr':.45,'nose/nose-width3-decr':.35,'chin/chin-prominent-incr':.45,'chin/chin-height-incr':.25,'mouth/mouth-scale-horiz-incr':.15},f3={'cheek/l-cheek-volume-incr':.55,'cheek/r-cheek-volume-incr':.55,'chin/chin-width-incr':.45,'chin/chin-jaw-drop-incr':.25,'nose/nose-volume-incr':.35,'mouth/mouth-scale-horiz-decr':.15}); se=ss(.10,-.25,(v[:,1]-h.y)/h.k)
        for k,L_ in FV.items():
            d=np.zeros_like(v)
            for p_,w_ in L_.items(): add(d,p_,w_) or print('ไม่มี',p_)
            d*=se[:,None]*c.k; he['mor'][k]=(d[src],(normals(v+d,bt)-Nr)[src])
        s.occ(E,0,occ+[Y[0]])
        for e in E:
            if e['name'] in('bust','arm') and b=='f28': s2=s.oc; s.occ([e],0); s.oc=s2
        for e in Y: e['ao']=geo.ao(*s.oc,e['P'],nz(e['PN']),64,2.4,.025)
        # ขนตา
        ls=dict(ln=.6 if b[0]=='m' else .95,w=.0034 if b[0]=='m' else .0042); l0=lashes(B,v,h,np.random.default_rng(5),**ls); ml={}
        for k in MOR: q=lashes(B,v+DV[k],h,np.random.default_rng(5),**ls); ml[k]=((q[0]-l0[0]) if len(q[0])==len(l0[0]) else l0[0]*0,l0[0]*0)
        la=dict(name='lash',L=l0[0],N=normals(l0[0],l0[1]),t=l0[1],W=one(len(l0[0])),ao=np.ones(len(l0[0])),mor=ml)
        tz=[]
        if b!='m1': L,N,t,ao,au=teeth(B,v,h); tz=[dict(name='teeth',L=L,N=N,t=t,W=one(len(L)),ao=ao,aux=au)]
        K.h['m']=[putmesh(K,e) for e in E+Y+[la]+tz]
        # คิ้ว
        s.SF=surf(h,(v,bt,Nr)); bu=np.unique(F); bu=bu[(v[bu][:,2]>h.eL[2]-.5)&(abs(v[bu][:,1]-h.y)<.8)]; kt=cKDTree(v[bu]); BR=dict(m20=dict(n=330,thick=.62,w=.0021,ln=.10,dy=-.034,arch=.8),m15=dict(n=300,thick=.58,w=.0021,ln=.10,dy=-.034,arch=.8),m9=dict(n=230,thick=.50,w=.0018,ln=.085,dy=-.01,arch=.9),m1=dict(n=120,thick=.42,w=.0014,ln=.06,dy=-.0,arch=.9),m65=dict(n=320,thick=.75,w=.0022,ln=.12,dy=-.03,arch=.8),f28=dict(n=260,thick=.40,w=.0019,ln=.085,dy=.0,arch=1.05),f9=dict(n=220,thick=.42,w=.0017,ln=.08,dy=.0,arch=.95),f65=dict(n=220,thick=.42,w=.0019,ln=.085,dy=.0,arch=1.))[b]
        REC.clear(); brows(h,s.SF,np.random.default_rng(5),**BR); S=REC[:]; root=np.concatenate([x[0] for x in S]); d_,ii=kt.query(root,k=5); w=1/(d_+1e-3); w/=w.sum(1,keepdims=True); K.h['brow']=s.strands(K,S,None,.05,{k:(DV[k][bu][ii]*w[:,:,None]).sum(1) for k in MOR})
        # การเคลื่อนไหว
        hd=np.array([H[q] for q in RB]); K.h['clips']={}
        for k,cp in c.cp.items():
            fr=range(cp.n) if k in LOOP else [20]; Q=[];PP=[]
            for f in fr:
                p=snap(r,cp,f); setp(r,p); R_,T_=rmats(r); Q.append(RT.from_matrix(R_).as_quat()); PP.append(np.einsum('bij,bj->bi',R_,hd)+T_)
            s.addclip(K,k,Q,PP,cp.fps)
        if 'sit' in c.ps: setp(r,c.ps['sit']); R_,T_=rmats(r); s.addclip(K,'sit',[RT.from_matrix(R_).as_quat()],[np.einsum('bij,bj->bi',R_,hd)+T_],15)
        K.h['base']=s.base; n=K.save('b_'+b); s.tex(src,huv,t2,F,FT); return n
    def addclip(s,K,k,Q,PP,fps):
        Q=np.array(Q); 
        for i in range(1,len(Q)): sg=np.sign((Q[i]*Q[i-1]).sum(1)); sg[sg==0]=1; Q[i]*=sg[:,None]
        n=len(Q); K.h['clips'][k]=dict(n=n,fps=float(fps),q=K.d16(Q.reshape(n,-1)*32000),p=K.d16(np.array(PP).reshape(n,-1)*1500))
    def strands(s,K,S,occ,nk,mor=None):
        """เก็บเฉพาะข้อมูลเส้น แล้วไปสร้างผิวในเครื่องผู้เล่น"""
        out=[]; o0=0
        for q in S:
            root,D_,ln,w,Nn,seg,sd=q; n=len(root); rng=np.random.default_rng(1); pm=rng.permutation(n); hd=dict(n=n,g=seg,k=nk,p=K.d16(root[pm]*SCL),N=K.d8(nz(Nn[pm])*127),d=K.d8(nz(D_[pm]).reshape(n,-1)*127),l=K.d16(ln[pm]*8000),w=K.d8(np.clip(w[pm]*6000,0,255)),f=K.d8(nz(sd[pm])*127),c=K.d8(rng.random(n)*255))
            if occ:
                gh=s.gh; tip=root+(D_*(ln/seg)[:,None,None]).sum(1); Hp=lambda x:x@gh[0].T+gh[1]; a=[geo.ao(*occ,Hp(x),nz(nn)@gh[0].T,40,1.6,.03)[pm] for x,nn in((root+Nn*.03,Nn),(tip,nz(Nn+.6*D_[:,-1])))]; hd['a']=K.d8(np.stack(a,1)*255)
            if mor: hd['m']={}; [hd['m'].__setitem__(k,(lambda x,sc:[float(sc),K.d8(x/sc)])(m[o0:o0+n][pm],max(abs(m).max(),1e-5)/127)) for k,m in mor.items()]
            o0+=n; out.append(hd)
        return out
    # ---------- ผม ----------
    def hairs(s,which=None):
        c,h,b=s.c,s.h,s.c.b; v,bt,Nr=s.v,c.bt,s.Nr; F=s.B.F[s.B.G=='body']; y=v[:,1]; m=(y[F].min(1)>h.y-1.6*h.k)&(abs(v[F][:,:,0]).max(1)<1.5*h.k); t=quads(F[m]); uu,i=np.unique(t,return_inverse=True); P=v[uu]; head=(P,i.reshape(-1,3),Nr[uu]); SF=surf(h,(v,bt,Nr)); k=h.k; Hh=h.hair(P); yy=(P[:,1]-h.y)/k; th=abs(h.theta(P)); mth=h.mouth
        for st in HS[b]:
            if which and str(st) not in which: continue
            rng=np.random.default_rng(5); REC.clear(); nk=.55
            body=(v,bt,Nr); lp_=s.m['lips'][uu]
            if st==7: H2.buzz(h,head,rng)
            elif st==9: H2.slick(h,body,head,rng); nk=.75
            elif st==10: H2.hawk(h,head,rng)
            elif st==11: H2.afro(h,head,rng)
            elif st==12: HR.long(h,body,head,rng,n=4500,seg=9,L0=1.72,w=.0175,vol=1.15,part=.03,dens0=.9,clear=.04,frame=1)
            elif st==13: H2.bun(h,body,head,rng); nk=.8
            elif st==14: H2.dread(h,body,head,rng); nk=.35
            elif st==15: H2.rows(h,body,head,rng); nk=.6
            elif st==16: HR.long(h,body,head,rng,n=4300,seg=6,L0=.90,w=.0135,part=.30,clear=.05,vol=.95,radial=.62,dens0=.8)
            elif st in BRD: H2.beard(h,head,rng,st[1],lp_)
            elif b=='m9' and st!=2 or b=='m1' and st==3 or b=='m15' and st==3: HR.long(h,(v,bt,Nr),head,rng,n=4200,seg=6,L0={('m9',1):.62,('m9',3):.86,('m1',3):.50,('m15',3):.92}[(b,st)],w=.0135 if b!='m1' else .010,part=.0 if st==1 else .30,clear=.05,vol=.9,radial=1. if st==1 or b=='m1' else .62,dens0=.8)
            elif b=='m65' and st==3: HR.long(h,(v,bt,Nr),head,rng,n=3800,seg=6,L0=.80,w=.0125,part=.42,clear=.03,vol=.45,dens0=.85)
            elif st==1 and b=='m65': crop(h,SF,head,rng,n=3400,ns=5200,w=.0095,top=.62,lift=.7,front=0,full=1,slen=.8,back=.3)
            elif st==1: crop(h,SF,head,rng,n=3600,ns=5200,w=.0100,front=0)
            elif st==2: curl(h,SF,head,rng,L0=.27 if b!='m9' else .24)
            elif st==3: crop(h,SF,head,rng,n=4000,ns=5200,w=.0110,part=1.05,top=1.75 if b!='m1' else .85,lift=.42,clump=.75,nc=150,rough=.05,front=1,full=1,slen=1.15 if b!='m1' else .8,back=.35)
            elif st==4: HR.long(h,(v,bt,Nr),head,rng,n=4600,seg=9,L0=dict(f28=2.35,f9=2.0,f65=1.45)[b],w=.019,vol=1.1 if b!='f65' else 1.6,part=.22,dens0=.9,clear=.035,frame=1)
            elif st==5: HR.sides(h,head,rng,3200,(.10,.20),ss(.0,.10,Hh)*(.35+.65*ss(.2,.7,yy)),w=.0052,seg=2,d0=(.1,-.2,-.8),lift=.35,jit=.3)
            elif st==6: HR.sides(h,head,rng,5200,(.10,.19),ss(.01,.07,Hh)*ss(.46,.30,yy)*ss(48,64,th),w=.0085,seg=2,lift=.26)
            elif st in('b','m'):
                ax=abs(P[:,0])/k; q=(P[:,1]-mth[1])/k; zf=(P[:,2]-h.eL[2])/k; lp=np.clip(s.m['lips'][uu]*1.5-.25,0,1); line=np.interp(ax,[0,.12,.27,.42,.62,.75],[.24,.22,.08,-.02,.22,.5]); bd=ss(.03,-.06,q-line)*ss(-.66,-.46,q)*ss(-1.0,-.7,zf)*(1-lp)*(1-ss(.70,.80,ax)); mu=ss(.27,.20,q)*ss(.03,.09,q)*ss(.40,.28,ax)*(1-lp)*(zf>-.6)
                if st=='b': HR.sides(h,head,rng,6200,(.05,.10),bd,w=.0050,seg=2,d0=(0,-1,.1),lift=.30,jit=.25)
                else: HR.sides(h,head,rng,1500,(.07,.115),mu,w=.0058,seg=2,d0=(0,-1,.15),lift=.42,jit=.25)
            K=Pack(b=b,S=SCL); K.h['h']=s.strands(K,REC[:],s.oc,nk); K.save(f'h_{b}_{st}')
    def tex(s,src,huv,t2,F,FT):
        h=s.h; v,Nr,m=s.v,s.Nr,s.m; b=s.c.b; so=SKIN[b]; S=1024; o=np.argsort(np.hypot(v[src][t2].mean(1)[:,0],v[src][t2].mean(1)[:,2]-h.c[2])); K4=('lips','lid','ear','nail'); at=lambda O:dict(lips=O[:,6],lid=O[:,7],ear=O[:,8],nail=O[:,9]); val=np.concatenate([v[src],Nr[src]]+[m[a][src][:,None] for a in K4],1); O,Mk=skin.raster(huv,t2[o],val,S,S); O=skin.dilate(O,Mk).reshape(-1,10); C=skin.paint(O[:,:3],O[:,3:6],at(O),h,**{**so,'stub':0,'hairmask':False}); Image.fromarray((C.reshape(S,S,3)*255).round().astype(np.uint8)).save(f'{OUT}t_{b}.webp',quality=84,method=6); M=skin.hmask(O[:,:3],at(O),h,so['stub'],b); Image.fromarray((M.reshape(S,S,3)*255).round().astype(np.uint8)).resize((768,768),Image.LANCZOS).save(f'{OUT}k_{b}.webp',quality=80,method=6)
        if b in('m20','m15','m65'): q=M[:,2:3]*np.stack(H2.beardm(h,O[:,:3],O[:,6]),1); Image.fromarray((q.reshape(S,S,3)*255).round().astype(np.uint8)).resize((640,640),Image.LANCZOS).save(f'{OUT}s_{b}.webp',quality=82,method=6)
def outfit(x,name,L,floor=.45):
    x.occ(L,floor); K=Pack(b=x.c.b,S=SCL); K.h['m']=[putmesh(K,e) for e in L]
    if x.c.b=='m20': flow({e['name']:e for e in L})
    K.save(f'o_{x.c.b}_{name}'); return L

def flow(E):
    """ผ้าพลิ้วของชุดแข่งนักเตะผู้ใหญ่ : แยกไฟล์ โหลดตามทีหลัง"""
    from scipy.ndimage import gaussian_filter1d as g1
    K=Pack(S=SCL); K.h['m']=[]; K.h['c']={}; S_={t:pickle.load(open(f'/home/claude/h3d/out/sim_{t}.pkl','rb')) for t in LOOP}; C={}
    for n,k in(('shirt',8),('collar',4),('shorts',5)):
        e=E[n]; L0=e['L'] if 'src' not in e else e['L']; src=e['ord']; inv=np.empty(len(src),int); base=(e['L'])[order(e['t'],len(e['L']))[1]]; D=np.concatenate([np.stack([f[n][0][src] for f in S_[t]['rec']]) for t in LOOP])-base; F=len(D); X=D.reshape(F,-1); w,U=np.linalg.eigh(X@X.T); U=(U[:,::-1][:,:k]*np.sqrt(np.maximum(w[::-1][:k],0))).copy(); o=0
        for t in LOOP: m=len(S_[t]['rec']); U[o:o+m]=g1(U[o:o+m],1.3,axis=0,mode='wrap'); o+=m
        q=np.abs(U).max(0)+1e-9; A=U/q; B=np.linalg.lstsq(A,X,rcond=None)[0]; er=np.linalg.norm((X-A@B).reshape(F,-1,3),axis=2); print(n,'พลิ้ว คลาดเฉลี่ย %.1f มม.'%(er.mean()*100),'ขยับมากสุด %.1f มม.'%(np.linalg.norm(D,axis=2).max()*100)); mm=[]
        for j in range(k): b=B[j].reshape(-1,3); sa=max(abs(b).max(),1e-6)/127; mm.append([float(sa),K.d8(b/sa)])
        K.h['m'].append(dict(n=n,m=mm,r=[1]*k)); C[n]=A
    o=0
    for t in LOOP: m=len(S_[t]['rec']); K.h['c'][t]=dict(n=m,s={n:K.d16(C[n][o:o+m]*32000) for n in C}); o+=m
    K.save('o_m20_sim')
