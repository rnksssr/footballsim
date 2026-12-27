from mh import *; from mesh import *; from pack import normals; from PIL import Image; import skin, geo
M2='/home/claude/h3d/mpfb/'
def masks(B):
    """ค่าต่อจุดจากแผ่นหน้ากาก"""
    g=B.G=='body'; o={}
    for k,f in dict(lips='lips',lid='eyelids',ear='ears',nail='fingernails').items():
        im=np.asarray(Image.open(M2+f+'.jpg').convert('L'),float)/255; a=np.zeros(len(B.v)); uv=B.vt[B.FT[g].ravel()]; H,W=im.shape; a[B.F[g].ravel()]=im[np.clip(((1-uv[:,1])*H).astype(int),0,H-1),np.clip((uv[:,0]*W).astype(int),0,W-1)]; o[k]=a
    return o
def mhclo(path,obj,v):
    vt=[];F=[];FT=[];sc={}
    for l in open(obj):
        if l.startswith('vt '): vt.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('f '): a=[x.split('/') for x in l.split()[1:]]; a=a+[a[0]]*(4-len(a)); F.append([int(x[0])-1 for x in a]); FT.append([int(x[1])-1 for x in a])
    P=[];on=0
    for l in open(path):
        p=l.split()
        if not p or l[0]=='#': continue
        if p[0].endswith('_scale'): sc[p[0][0]]=(int(p[1]),int(p[2]),float(p[3]))
        elif p[0]=='verts': on=1
        elif on:
            if not p[0].isdigit(): break
            P.append([float(x) for x in p] if len(p)>1 else [float(p[0])]*3+[1,0,0,0,0,0])
    P=np.array(P); s=np.array([abs(v[sc[a][0],i]-v[sc[a][1],i])/sc[a][2] for i,a in enumerate('xyz')]); I=P[:,:3].astype(int); w=P[:,3:6]; ref=I
    return (v[I]*w[:,:,None]).sum(1)+P[:,6:9]*s,np.array(vt),np.array(F),np.array(FT),I,w
def weld(F,FT,vt):
    """จุด+UV -> จุดเดียว"""
    k=np.stack([F.ravel(),FT.ravel()],1); u,i=np.unique(k,axis=0,return_inverse=True); return i.reshape(F.shape),u[:,0],vt[u[:,1]]
def headuv(P,h):
    th=np.radians(h.theta(P)); a=np.abs(th)/np.pi; y0=h.y-2.35*h.k; y1=h.y+1.32*h.k; return np.stack([.5+np.sign(th)*.5*a**.72,(P[:,1]-y0)/(y1-y0)],1)
def strand(root,dirs,ln,w,n,seg,face,taper=1.):
    """เส้นผมแบบแผ่นเรียว : dirs (N,seg,3) ทิศแต่ละปล้อง, face (N,3) ทิศกว้าง"""
    N=len(root); p=[root]
    for i in range(seg): p.append(p[-1]+dirs[:,i]*(ln/seg)[:,None])
    p=np.stack(p,1); side=face/np.maximum(np.linalg.norm(face,axis=1,keepdims=True),1e-9); W=w[:,None]*(1-(np.linspace(0,1,seg+1)**1.6)*taper)[None]; V=np.empty((N,seg*2+1,3)); 
    V[:,0:seg*2:2]=p[:,:seg]-side[:,None]*W[:,:seg,None]; V[:,1:seg*2:2]=p[:,:seg]+side[:,None]*W[:,:seg,None]; V[:,-1]=p[:,-1]; T=[]
    for i in range(seg-1): a=i*2; T+=[[a,a+1,a+3],[a,a+3,a+2]]
    a=(seg-1)*2; T.append([a,a+1,a+2]); T=np.array(T); o=np.arange(N)[:,None,None]*(seg*2+1); t=(T[None]+o).reshape(-1,3); s=np.empty((N,seg*2+1)); s[:,0:seg*2:2]=s[:,1:seg*2:2]=np.linspace(0,1,seg+1)[:seg]; s[:,-1]=1
    return V.reshape(-1,3),t,s.ravel(),np.repeat(np.arange(N),seg*2+1)
def scatter(p,t,n,rng,dens=None):
    a=np.linalg.norm(np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]),axis=1); 
    if dens is not None: a=a*dens[t].mean(1)
    i=rng.choice(len(t),n,p=a/a.sum()); u=rng.random((n,2)); m=u.sum(1)>1; u[m]=1-u[m]; b=np.stack([1-u.sum(1),u[:,0],u[:,1]],1); return i,b
def nz(v): return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
