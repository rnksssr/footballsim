import numpy as np, json
def normals(p,t):
    n=np.zeros_like(p); a=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]])
    for i in range(3): np.add.at(n,t[:,i],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def quads(F): return np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]][:2]) if F.shape[1]==4 else F
def save(path,meshes):
    H=[];buf=b''
    for m in meshes:
        h={'name':m['name'],'a':{}}
        for k in m:
            if k in('name','x'): continue
            a=np.asarray(m[k])
            if k=='idx': a=a.astype(np.uint32).ravel(); T='u32';n=1
            elif k in('jnt',): a=a.astype(np.uint8);T='u8';n=a.shape[1]
            elif k in('col','wgt'): a=np.clip(np.round(a*255),0,255).astype(np.uint8);T='u8';n=a.shape[1]
            else: a=a.astype(np.float32);T='f32';n=a.shape[1]
            while len(buf)%4: buf+=b'\0'
            h['a'][k]=[T,n,len(buf),a.size]; buf+=a.tobytes()
        if 'x' in m: h.update(m['x'])
        H.append(h)
    json.dump(H,open(path+'.json','w')); open(path+'.bin','wb').write(buf); print(path,len(buf)//1024,'KB',[(m['name'],len(m['pos']),len(m['idx'])) for m in meshes])
