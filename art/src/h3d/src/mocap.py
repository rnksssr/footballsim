import numpy as np
from rig import Rv,between
from scipy.spatial.transform import Rotation as RT
class BVH:
    def __init__(s,path,step=4):
        L=open(path).read().split('\n'); s.J=[];st=[];i=0
        while 'MOTION' not in L[i]:
            w=L[i].split()
            if w and w[0] in('ROOT','JOINT'): s.J.append(dict(n=w[1],p=st[-1] if st else -1,o=None,c=[])); st.append(len(s.J)-1)
            elif w and w[0]=='End': st.append(-2)
            elif w and w[0]=='OFFSET' and st and st[-1]>=0: s.J[st[-1]]['o']=np.array([float(x) for x in w[1:4]])
            elif w and w[0]=='OFFSET' and st and st[-1]==-2: s.J[st[-2]]['e']=np.array([float(x) for x in w[1:4]])
            elif w and w[0]=='CHANNELS': s.J[st[-1]]['c']=w[2:]
            elif w and w[0]=='}': st.pop()
            i+=1
        n=int(L[i+1].split()[1]); s.dt=float(L[i+2].split()[2])*step; D=np.array([[float(x) for x in l.split()] for l in L[i+3:i+3+n:step] if l.strip()]); s.n=len(D); k=0; s.R={};s.P={}; s.ix={j['n']:q for q,j in enumerate(s.J)}
        for j in s.J:
            R=np.tile(np.eye(3),(s.n,1,1)); t=np.tile(j['o'],(s.n,1)).astype(float)
            for c in j['c']:
                v=D[:,k];k+=1
                if c.endswith('position'): t[:,'XYZ'.index(c[0])]=v+(0 if j['p']<0 else j['o']['XYZ'.index(c[0])])
                else: R=R@RT.from_rotvec(np.radians(v)[:,None]*np.eye(3)['XYZ'.index(c[0])]).as_matrix()
            if j['p']<0: j['R']=R;j['P']=t
            else: q=s.J[j['p']]; j['R']=q['R']@R; j['P']=q['P']+np.einsum('nij,j->ni',q['R'],j['o']) if len(j['c'])==3 else q['P']+np.einsum('nij,nj->ni',q['R'],t)
            s.R[j['n']]=j['R'];s.P[j['n']]=j['P']
        s.off={j['n']:j['o'] for j in s.J}
    def child(s,n): 
        for j in s.J:
            if j['p']==s.ix[n]: return j['o']
        return s.J[s.ix[n]].get('e')
MAP={'root':'Hips','spine05':'LowerBack','spine04':'LowerBack','spine03':'Spine','spine02':'Spine','spine01':'Spine1','neck01':'Neck','neck02':'Neck','neck03':'Neck1','head':'Head'}
for a,b in(('L','Left'),('R','Right')):
    MAP.update({f'clavicle.{a}':b+'Shoulder',f'upperarm01.{a}':b+'Arm',f'lowerarm01.{a}':b+'ForeArm',f'wrist.{a}':b+'Hand',f'upperleg01.{a}':b+'UpLeg',f'lowerleg01.{a}':b+'Leg',f'foot.{a}':b+'Foot'})
CH={'upperarm01':'lowerarm01','lowerarm01':'wrist','upperleg01':'lowerleg01','lowerleg01':'foot'}
def align(r,m):
    """หมุนท่าพักของหุ่นให้ตรงกับท่ากางแขนของข้อมูลจริง"""
    A={}
    for b,j in MAP.items():
        c=CH.get(b[:-2]); 
        if c and '.' in b: A[b]=between(r.head[c+b[-2:]]-r.head[b],m.child(j))
        else: A[b]=np.eye(3)
    for s in 'LR':
        A['wrist.'+s]=A['lowerarm01.'+s]
    return A
def slerp(A,B,t): d=RT.from_matrix(A.T@B).as_rotvec(); return A@RT.from_rotvec(d*t).as_matrix()
def facing(m,f): # หันหน้าให้ตรงกล้อง
    x=(m.P['LeftUpLeg']-m.P['RightUpLeg'])[f].mean(0) if not np.isscalar(f) else (m.P['LeftUpLeg']-m.P['RightUpLeg'])[f]; a=np.arctan2(x[2],x[0]); return Rv((0,1,0),np.degrees(a))
def apply(r,m,f,A,Y,opt={}):
    """ใส่ท่าเฟรม f ให้หุ่น r"""
    g={b:Y@m.R[j][f]@A[b] for b,j in MAP.items()}
    for s,k in(('L',1),('R',-1)):
        u=g['upperarm01.'+s]; c=g['clavicle.'+s]; g['shoulder01.'+s]=slerp(c,u,opt.get('sh',.30)); w=g['wrist.'+s]; g['lowerarm02.'+s]=slerp(g['lowerarm01.'+s],w,.5)
    r.gl.update(g); return g
