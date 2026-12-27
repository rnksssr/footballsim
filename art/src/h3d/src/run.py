import sys; sys.path.insert(0,'/home/claude/h3d/src')
from make3 import *
PLAN=dict(m20=['trouser','shirt','long','jacket'],m15=['trouser','shirt','jacket'],m9=[],m1=['romper'],m65=['trouser','shirt','jacket'],f28=['trouser','shirt','jacket','gown'],f9=[],f65=['trouser','shirt'])
def cast(b,parts,tag):
    f=f'/home/claude/h3d/out/c_{b}_{tag}.pkl'
    if os.path.exists(f) and '-s' not in sys.argv: return pickle.load(open(f,'rb'))
    c=Cast(b,parts).run(); pickle.dump(c,open(f,'wb'),protocol=4); return c
KIT=('m20','m15','m9','f9')
def go(b,what=('kit','body','hair','out')):
    T=time.time(); n=0
    if b in KIT:
        c=cast(b,['shorts','shirt'],'kit'); x=Ex(c); k=x.sim('shirt',lambda cl,q,rec:f_top(c,cl,q,rec,CREW)); k.update(x.sim('shorts',lambda cl,q,rec:f_leg(c,cl,q,rec))); k.update(x.stat(feet(c))); L=list(k.values())
        if 'kit' in what: outfit(x,'kit',L)
        if 'body' in what: x.body(L)
        else: x.occ([],0,L)
        if 'hair' in what: x.hairs()
    if PLAN[b] and 'out' in what:
        c=cast(b,PLAN[b],'out'); x=Ex(c)
        if b=='m1':
            k=x.sim('romper',lambda cl,q,rec:f_romper(c,cl,q,rec)); L=list(k.values()); outfit(x,'romper',L); x.body(L); x.hairs(); return
        leg=x.sim('trouser',lambda cl,q,rec:f_leg(c,cl,q,rec)); leg.update(x.stat(feet(c,1))); lg=list(leg.values()); tee=x.sim('shirt',lambda cl,q,rec:f_top(c,cl,q,rec,CREW)); K_=list(tee.values()); x.occ(K_+lg,.45); 
        def sv(nm,L): K=Pack(b=b,S=SCL); K.h['m']=[putmesh(K,e) for e in L]; K.save(f'o_{b}_{nm}')
        sv('tee',K_); sv('leg',lg)
        if b not in KIT: x.body(K_+lg); x.hairs()
        if 'long' in PLAN[b]: L=list(x.sim('long',lambda cl,q,rec:f_top(c,cl,q,rec,STAND)).values()); x.occ(L,.45,lg); sv('trk',L)
        if 'jacket' in PLAN[b]: L=list(x.sim('jacket',lambda cl,q,rec:f_jacket(c,cl,q,rec)).values())+list(x.stat(bib(c)).values()); x.occ(L,.30,lg); sv('jkt',L)
        if 'gown' in PLAN[b]: L=list(x.stat(dict(**f_gown(c))).values()); x.occ(L,.40); sv('gown',L)
    print(b,'รวม',round(time.time()-T),'วินาที',flush=True)
def f_romper(c,cl,x,rec):
    t=cl.t; x=smooth(x,t,.4,2); n=normals(x,t); p=cl.A['p']; P=[x];N=[n];T=[t];U=[np.stack([.5+p[:,0]/12,np.clip(p[:,1]/18,0,1)],1)];W=[cl.W];k=len(x)
    if not hasattr(cl,'lps'): cl.lps=[l for l in loops(edges(t)[2]) if len(l)>12]
    for l in cl.lps:
        for _ in range(12): x[l]=(x[np.roll(l,1)]+2*x[l]+x[np.roll(l,-1)])/4
    fx=np.zeros(len(x),bool); fx[np.concatenate(cl.lps)]=True; x=smooth(x,t,.4,3,fix=fx); n=normals(x,t); P=[x];N=[n]
    for l in cl.lps: V,q,i=inner(x,n,t,l,.05,.12); P.append(V);N.append(hemn(V,q,n[i]));T.append(q+k);U.append(U[0][i]);W.append(cl.W[i]);k+=len(V)
    return {'romper':[np.concatenate(q) for q in(P,N,T,U,W)]}
if __name__=='__main__': go(sys.argv[1],sys.argv[2].split(',') if len(sys.argv)>2 else ('kit','body','hair','out'))
