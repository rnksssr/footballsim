import math,sys
from playwright.sync_api import sync_playwright
from PIL import Image
phi=(1+5**.5)/2
V=[(0,s,t*phi) for s in(1,-1) for t in(1,-1)]+[(s,t*phi,0) for s in(1,-1) for t in(1,-1)]+[(t*phi,0,s) for s in(1,-1) for t in(1,-1)]
nm=lambda v:tuple(c/math.sqrt(sum(x*x for x in v)) for c in v)
dot=lambda a,b:sum(x*y for x,y in zip(a,b)); V=[nm(v) for v in V]
# หมุนให้ห้าเหลี่ยมหนึ่งหันเข้าหากล้อง
def rot(ax,a,p):
    c,s=math.cos(a),math.sin(a);x,y,z=p
    return {'x':(x,c*y-s*z,s*y+c*z),'y':(c*x+s*z,y,-s*x+c*z),'z':(c*x-s*y,s*x+c*y,z)}[ax]
v0=V[0]; a=math.atan2(v0[1],v0[2]); V=[rot('x',a,v) for v in V]; v0=V[0]; b=-math.atan2(v0[0],v0[2]); V=[rot('y',b,v) for v in V]
E=[(i,j) for i in range(12) for j in range(i+1,12) if dot(V[i],V[j])>.4]
near=[j for i,j in E if i==0]+[i for i,j in E if j==0]
q=V[near[0]]; V=[rot('z',math.pi/2-math.atan2(q[1],q[0]),v) for v in V]
V=[rot('x',.10,rot('y',-.07,rot('z',.04,v))) for v in V]
lerp=lambda a,b,t:tuple(x+(y-x)*t for x,y in zip(a,b))
CX,CY,R=530,506,212
P=lambda p:f'{CX+p[0]*R:.1f} {CY-p[1]*R:.1f}'
pent=[];seam=[]
for i in range(12):
    nb=[(j if k==i else k) for k,j in E if i in(k,j)]
    u=V[i]; ref=nm(tuple(V[nb[0]][k]-dot(V[nb[0]],u)*u[k] for k in range(3))); w=(u[1]*ref[2]-u[2]*ref[1],u[2]*ref[0]-u[0]*ref[2],u[0]*ref[1]-u[1]*ref[0])
    nb.sort(key=lambda j:math.atan2(dot(V[j],w),dot(V[j],ref)))
    pts=[nm(lerp(V[i],V[j],1/3)) for j in nb]; poly=[]
    for k in range(5):
        for t in range(8): poly.append(nm(lerp(pts[k],pts[(k+1)%5],t/8)))
    if max(p[2] for p in poly)<=.02: continue
    # ตัดส่วนหลังลูกออก แล้วเลาะตามขอบวงกลม
    vis=[p if p[2]>=0 else (lambda n:(p[0]/n,p[1]/n,0))(math.hypot(p[0],p[1])) for p in poly]
    pent.append('M'+'L'.join(P(p) for p in vis)+'Z')
for i,j in E:
    s=[nm(lerp(V[i],V[j],1/3+t/24)) for t in range(9)]; s=[p for p in s if p[2]>=-.02]
    if len(s)>1: seam.append('M'+'L'.join(P(p) for p in s))
def flt(i,s,dx,dy,d,hl): return f'<filter id="{i}" filterUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="{s}" result="b"/><feOffset in="b" dx="{-dx}" dy="{-dy}" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="i1"/><feFlood flood-color="#2a1466" flood-opacity="{d}" result="f1"/><feComposite in="f1" in2="i1" operator="in" result="sh"/><feOffset in="b" dx="{dx}" dy="{dy}" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="i2"/><feFlood flood-color="#fff" flood-opacity="{hl}" result="f2"/><feComposite in="f2" in2="i2" operator="in" result="hl"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hl"/></feMerge></filter>'
def drop(i,s,dy,o,c='#2a0f86'): return f'<filter id="{i}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1224" height="1324"><feGaussianBlur in="SourceAlpha" stdDeviation="{s}"/><feOffset dy="{dy}" result="b"/><feFlood flood-color="{c}" flood-opacity="{o}"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
RR=352;W=70
arc=f'M512 {512-RR}A{RR} {RR} 0 1 1 {512-RR} 512'
def svg(scale=1,bg=True):
    k=f'translate({512*(1-scale)} {512*(1-scale)}) scale({scale})'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" style="display:block"><defs>{flt('c1',11,10,16,.40,.72)}{flt('c2',7,6,10,.40,.72)}{flt('c3',3,2.5,4.5,.42,.35)}{flt('cb',26,26,40,.30,.0)}{drop('d1',20,24,.45)}{drop('d2',10,13,.45)}
<linearGradient id="bg" x1=".12" y1="0" x2=".88" y2="1"><stop offset="0" stop-color="#BCA8FF"/><stop offset=".48" stop-color="#8767FA"/><stop offset="1" stop-color="#5A35DE"/></linearGradient><radialGradient id="hi" cx=".26" cy=".12" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="ye" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#FFE48E"/><stop offset="1" stop-color="#FFB836"/></linearGradient>
<radialGradient id="sp" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#fff"/><stop offset=".52" stop-color="#F3F2FC"/><stop offset="1" stop-color="#B4AEDD"/></radialGradient><radialGradient id="shd" cx=".38" cy=".32" r=".74"><stop offset="0" stop-color="#2a1466" stop-opacity="0"/><stop offset=".62" stop-color="#2a1466" stop-opacity=".03"/><stop offset=".86" stop-color="#2a1466" stop-opacity=".24"/><stop offset="1" stop-color="#2a1466" stop-opacity=".48"/></radialGradient><clipPath id="cc"><circle cx="{CX}" cy="{CY}" r="{R}"/></clipPath>
<filter id="gb" x="-40%" y="-250%" width="180%" height="600%"><feGaussianBlur stdDeviation="14"/></filter><filter id="g2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<rect width="1024" height="1024" fill="url(#bg)"/><rect width="1024" height="1024" fill="url(#hi)"/>
<g transform="{k}">
<circle cx="512" cy="512" r="{RR}" fill="none" stroke="#fff" stroke-opacity=".30" stroke-width="{W+6}" transform="translate(4 6)"/><circle cx="512" cy="512" r="{RR}" fill="none" stroke="#5A38D6" stroke-width="{W+4}"/><circle cx="512" cy="512" r="{RR}" fill="none" stroke="#3E1FAE" stroke-opacity=".55" stroke-width="{W+4}" stroke-dasharray="0"/><circle cx="517" cy="521" r="{RR}" fill="none" stroke="#7452EC" stroke-width="{W-16}" filter="url(#g2)"/>
<g filter="url(#d1)"><g filter="url(#c1)"><path d="{arc}" fill="none" stroke="url(#ye)" stroke-width="{W}" stroke-linecap="round"/></g></g>
<ellipse cx="{CX-6}" cy="752" rx="150" ry="20" fill="#2a0f86" opacity=".42" filter="url(#gb)"/>
<g filter="url(#d2)">{''.join(f'<g filter="url(#c2)"><rect x="{x}" y="{y-19}" width="{w}" height="38" rx="19" fill="#fff"/></g>' for x,y,w in((214,440,82),(176,512,108),(220,584,76)))}</g>
<g filter="url(#d1)"><g filter="url(#cb)"><circle cx="{CX}" cy="{CY}" r="{R}" fill="url(#sp)"/></g></g>
<g clip-path="url(#cc)"><path d="{''.join(seam)}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" transform="translate(2.500 3.500)"/><path d="{''.join(seam)}" fill="none" stroke="#8C84BE" stroke-width="8.500" stroke-linecap="round"/>{''.join(f'<g filter="url(#c3)"><path d="{d}" fill="#3F3478" stroke="#3F3478" stroke-width="13" stroke-linejoin="round"/></g>' for d in pent)}
<circle cx="{CX}" cy="{CY}" r="{R+1}" fill="url(#shd)"/><ellipse cx="{CX-86}" cy="{CY-116}" rx="74" ry="40" fill="#fff" opacity=".62" transform="rotate(-38 {CX-86} {CY-112})" filter="url(#gb)"/></g>
<g filter="url(#d2)"><g filter="url(#c1)"><rect x="{512-39}" y="{512-RR-72}" width="78" height="144" rx="39" fill="#FF7391"/></g></g>
</g></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1024,'height':1024})
    for n,s in(('logo',1),('mask',.86)):
        pg.set_content('<style>body{margin:0}</style>'+svg(s)); pg.screenshot(path=f'/home/claude/fls3/icon/{n}.png')
    b.close()
I=Image.open('/home/claude/fls3/icon/logo.png').convert('RGB'); M=Image.open('/home/claude/fls3/icon/mask.png').convert('RGB')
o='/home/claude/fls3/icon/'
I.save(o+'logo-1024.png'); I.resize((180,180),Image.LANCZOS).save(o+'apple-touch-icon.png'); 
from PIL import ImageDraw
def rnd(im,s,r):
    big=im.resize((s*4,s*4),Image.LANCZOS) if s*4<=1024 else im; m=Image.new('L',big.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,big.size[0]-1,big.size[1]-1],int(big.size[0]*r),fill=255); big=big.convert('RGBA'); big.putalpha(m); return big.resize((s,s),Image.LANCZOS)
rnd(I,512,.225).save(o+'icon-512.png'); rnd(I,192,.225).save(o+'icon-192.png'); rnd(I,32,.2).save(o+'favicon-32.png'); M.resize((512,512),Image.LANCZOS).save(o+'icon-maskable-512.png')
