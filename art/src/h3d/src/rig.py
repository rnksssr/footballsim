import numpy as np
from mh import skel
def Rv(ax,deg):
    ax=np.array(ax,float); ax/=np.linalg.norm(ax); a=np.radians(deg); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def between(a,b):
    a=a/np.linalg.norm(a); b=np.array(b,float)/np.linalg.norm(b); c=np.cross(a,b); s=np.linalg.norm(c)
    return np.eye(3) if s<1e-8 else Rv(c,np.degrees(np.arctan2(s,a@b)))
def quat(R):
    t=np.trace(R)
    if t>0: s=np.sqrt(t+1)*2; q=[.25*s,(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s]
    else:
        i=int(np.argmax(np.diag(R))); j,k=(i+1)%3,(i+2)%3; s=np.sqrt(1+R[i,i]-R[j,j]-R[k,k])*2; q=[0]*4; q[0]=(R[k,j]-R[j,k])/s; q[i+1]=.25*s; q[j+1]=(R[j,i]+R[i,j])/s; q[k+1]=(R[k,i]+R[i,k])/s
    q=np.array(q); return q/np.linalg.norm(q)
def qm(a,b):
    w,x,y,z=np.moveaxis(a,-1,0); W,X,Y,Z=np.moveaxis(b,-1,0); return np.stack([w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W],-1)
class Rig:
    def __init__(s,v,nv=19158):
        j,w=skel(); s.J=j['joints']; s.B=j['bones']; s.names=[]
        def go(b):
            if b in s.names: return
            p=s.B[b]['parent']
            if p: go(p)
            s.names.append(b)
        for b in s.B: go(b)
        s.i={b:k for k,b in enumerate(s.names)}; s.W=np.zeros((nv,len(s.names)),np.float32)
        for b,l in w.items():
            if b in s.i and l: a=np.array(l); s.W[a[:,0].astype(int),s.i[b]]=a[:,1]
        z=s.W.sum(1); s.W[z==0,s.i['root']]=1; s.W/=s.W.sum(1,keepdims=True); s.setrest(v)
    def pt(s,n): return s.v0[s.J[n]].mean(0)
    def setrest(s,v): s.v0=v; s.head={b:s.pt(s.B[b]['head']) for b in s.names}; s.tail={b:s.pt(s.B[b]['tail']) for b in s.names}; s.R={}; s.ab={}; s.ik={}; s.gl={}
    def solve(s,off=(0,0,0)):
        G={}
        for b in s.names:
            p=s.B[b]['parent']; Rp,tp=G[p] if p else (np.eye(3),np.array(off,float)); h=s.head[b]; hw=Rp@h+tp
            side=b[-1]
            if b.startswith('upperleg01') and side in s.ik: # ขาแบบกำหนดข้อเท้า
                tg,pole=s.ik[side][:2]; a=hw; k0=s.head['lowerleg01.'+side]; f0=s.head['foot.'+side]; l1=np.linalg.norm(k0-h); l2=np.linalg.norm(f0-k0); d=np.array(tg,float)-a; D=min(np.linalg.norm(d),(l1+l2)*.9995); d/=np.linalg.norm(d); c=(l1*l1+D*D-l2*l2)/(2*l1*D); e=np.array(pole,float); e-=d*(e@d); e/=np.linalg.norm(e); kn=a+d*l1*c+e*l1*np.sqrt(max(0,1-c*c)); tw=s.ik[side][2] if len(s.ik[side])>2 else 0
                s.ab[b]=('lowerleg01.'+side,kn-a,tw); s.ab['lowerleg01.'+side]=('foot.'+side,a+d*D-kn,tw*.3)
            if b in s.gl: R=s.gl[b]
            elif b in s.ab: # เล็งกระดูกไปทิศที่ต้องการ
                ch,d=s.ab[b][:2]; d0=Rp@((s.head[ch] if ch in s.head else s.tail[b])-h); R=between(d0,d)@Rp
                if len(s.ab[b])>2: R=Rv(d,s.ab[b][2])@R
            else: R=Rp@s.R[b] if b in s.R else Rp
            G[b]=(R,hw-R@h)
        s.G=G; return G
    def skin(s,v,W=None):
        W=s.W if W is None else W; q=np.array([quat(s.G[b][0]) for b in s.names]); t=np.array([s.G[b][1] for b in s.names]); d=.5*qm(np.concatenate([np.zeros((len(t),1)),t],1),q)
        k=np.argmax(W,1); sg=np.sign(np.einsum('ij,kj->ik',q,q)); sg[sg==0]=1; WW=W*sg[k]; Q=WW@q; D=WW@d; n=np.linalg.norm(Q,axis=1,keepdims=True); Q/=n; D/=n
        w,u=Q[:,:1],Q[:,1:]; c=np.cross(u,np.cross(u,v)+w*v)*2+v; T=2*(w*D[:,1:]-D[:,:1]*u+np.cross(u,D[:,1:])); return c+T
    def pos(s,b,tail=0): R,t=s.G[b]; return R@(s.tail[b] if tail else s.head[b])+t
