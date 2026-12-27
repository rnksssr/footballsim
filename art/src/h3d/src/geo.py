import numpy as np, ctypes as C, os
L=C.CDLL(os.path.join(os.path.dirname(__file__),'libgeo.dylib')); f=np.float32
def P(a): return a.ctypes.data_as(C.c_void_p)
def F(a): return np.ascontiguousarray(a,f)
def I(a): return np.ascontiguousarray(a,np.int32)
class Grid: pass
def grid(lo,hi,h): g=Grid(); g.h=h; g.o=F(np.array(lo)-h*3); g.N=I(np.ceil((np.array(hi)-np.array(lo))/h).astype(int)+7); return g
def sdf(g,v,n,t,band=.6,closed=1):
    out=np.zeros(int(np.prod(g.N.astype(np.int64))),f); L.sdf(P(F(v)),P(F(n)),P(I(t)),len(t),P(g.o),C.c_float(g.h),P(g.N),C.c_float(band),P(out),closed); return out
def sample(g,d,p):
    o=np.zeros(len(p),f); q=np.zeros((len(p),3),f); L.sample(P(d),P(g.o),C.c_float(g.h),P(g.N),P(F(p)),len(p),P(o),P(q)); return o,q
def cloth(x,im,E,Ln,K,g,d,thick=.035,fric=.5,grav=98,steps=60,sub=8,damp=2.,maxv=40):
    x=F(x).copy(); L.cloth(P(x),len(x),P(F(im)),P(I(E)),P(F(Ln)),P(F(K)),len(E),P(d),P(g.o),C.c_float(g.h),P(g.N),C.c_float(thick),C.c_float(fric),C.c_float(grav),steps,sub,C.c_float(damp),C.c_float(maxv)); return x.astype(float)
def ao(v,t,p,n,rays=96,mx=3.,bias=.02):
    o=np.zeros(len(p),f); L.ao(P(F(v)),P(I(t)),len(t),P(F(p)),P(F(n)),len(p),rays,C.c_float(mx),C.c_float(bias),P(o)); return o
