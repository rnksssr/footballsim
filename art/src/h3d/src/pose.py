from rig import *
def fingers(r,s,c=(18,28,22),th=12,fan=0):
    m=r.head; a=m[f'finger2-1.{s}']-m[f'finger5-1.{s}']; f=m[f'finger3-2.{s}']-m[f'finger3-1.{s}']; nn=np.cross(a,f); k=1 if s=='L' else -1
    for i in range(2,6):
        for j in range(3): r.R[f'finger{i}-{j+1}.{s}']=Rv(a*k,-c[j]*(1+.12*(i-2)))@(Rv(nn,(3.5-i)*fan*k) if j==0 and fan else np.eye(3))
    r.R[f'finger1-1.{s}']=Rv(f,k*-th*.6); r.R[f'finger1-2.{s}']=Rv(a*k+f*k*.6,-th); r.R[f'finger1-3.{s}']=Rv(a*k+f*k*.6,-th)
def arms(r,d):
    for s,k in(('L',1),('R',-1)):
        u,f,tw=d[s][:3]; r.R[f'clavicle.{s}']=Rv((0,0,1),(-5 if len(d[s])<4 else d[s][3])*k); r.ab[f'upperarm01.{s}']=('lowerarm01.'+s,(u[0]*k,u[1],u[2])); r.ab[f'lowerarm01.{s}']=('wrist.'+s,(f[0]*k,f[1],f[2]),tw*k)
def leg(r,s,x,z,yaw,pole=(0,0,1),h=None,pitch=0,tw=0):
    k=1 if s=='L' else -1; a=getattr(r,'a',1.) if h is not None else 1.; h=r.ank if h is None else h; x=1.0+(x-1.0)*a; z=z*a; h=r.ank+(h-r.ank)*a; pitch*=a; r.ik[s]=((x*k,h,z),(pole[0]*k,pole[1],pole[2]),tw*k); r.gl['foot.'+s]=Rv((0,1,0),yaw*k)@Rv((1,0,0),pitch)
def stand(r):
    r.off=(-.10,-.04,.02); r.R['root']=Rv((0,1,0),-4); r.R['spine03']=Rv((0,0,1),1.5)@Rv((0,1,0),4); r.R['spine01']=Rv((1,0,0),-3); r.R['neck02']=Rv((1,0,0),2); r.R['head']=Rv((0,1,0),-3)@Rv((1,0,0),-1); r.R['jaw']=Rv((1,0,0),-2.2)
    arms(r,dict(L=((.205,-1,-.07),(.07,-1,.26),-14),R=((.215,-1,-.04),(.08,-1,.20),-14)))
    fingers(r,'L',(30,40,30),16); fingers(r,'R',(36,46,34),18)
    leg(r,'R',1.02,-.10,10,(.08,0,1)); leg(r,'L',1.34,.42,24,(.25,0,1))
def ballfoot(r):
    r.off=(-.18,-.03,-.05); r.R['root']=Rv((0,1,0),-6); r.R['spine03']=Rv((0,0,1),3)@Rv((0,1,0),6); r.R['spine01']=Rv((1,0,0),-3); r.R['neck02']=Rv((0,0,1),-3); r.R['head']=Rv((0,0,1),-3)@Rv((0,1,0),-2); r.R['jaw']=Rv((1,0,0),-1.5)
    arms(r,dict(L=((.34,-1,-.10),(.20,-1,.22),0),R=((.86,-.62,-.34),(-.66,-.66,.36),-40,2)))
    fingers(r,'L',(20,30,24),10,2); fingers(r,'R',(66,80,56),36)
    leg(r,'R',.95,-.15,12,(.10,0,1)); leg(r,'L',1.02,1.55,10,(.22,.1,1),h=r.ank+2.12,pitch=6)
def power(r):
    r.off=(0,-.62,0); r.R['root']=Rv((0,1,0),16); r.R['spine03']=Rv((0,1,0),2)@Rv((1,0,0),5); r.R['spine01']=Rv((0,1,0),4)@Rv((1,0,0),-5); r.R['neck02']=Rv((0,1,0),-9); r.R['head']=Rv((0,1,0),-11)@Rv((1,0,0),5); r.R['jaw']=Rv((1,0,0),-2.4)
    arms(r,dict(L=((.80,-1,-.42),(.30,-.92,.52),-20,4),R=((.62,-.82,.30),(.22,.86,.44),105,6)))
    fingers(r,'L',(68,84,58),38); fingers(r,'R',(68,84,58),38)
    leg(r,'R',1.75,-1.15,34,(.40,0,1)); leg(r,'L',1.65,1.15,20,(.34,0,1))
def kick(r):
    r.off=(.05,.22,-.15); r.R['root']=Rv((0,1,0),18)@Rv((1,0,0),-10)@Rv((0,0,1),-5); r.R['spine03']=Rv((0,1,0),-9)@Rv((1,0,0),8); r.R['spine01']=Rv((0,1,0),-8)@Rv((1,0,0),6); r.R['neck02']=Rv((1,0,0),4); r.R['head']=Rv((0,1,0),8)@Rv((1,0,0),2); r.R['jaw']=Rv((1,0,0),-1.5)
    arms(r,dict(L=((1,-.10,.18),(.86,.10,.45),0,10),R=((.95,-.42,-.45),(.72,-.45,.10),0,6)))
    fingers(r,'L',(10,16,12),6,5); fingers(r,'R',(14,20,14),6,5)
    leg(r,'L',.42,-.25,8,(.10,0,1),pitch=0); leg(r,'R',.85,3.2,4,(.15,.6,.6),h=r.ank+2.7,pitch=22)
POSES=dict(stand=stand,ballfoot=ballfoot,power=power,kick=kick)
