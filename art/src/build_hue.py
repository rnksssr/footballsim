# แปลงโทนม่วงทั้งแอปเป็นเขียวมรกตในพื้นที่สี OKLCH: ความสว่างเท่าเดิม ตัวหนังสือจึงอ่านชัดเท่าเดิม
import re,math,sys
def s2l(c): c/=255; return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def l2s(c): return 12.92*c if c<=.0031308 else 1.055*c**(1/2.4)-.055
def lch(r,g,b):
    r,g,b=map(s2l,(r,g,b)); l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3); m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3); s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    L=.2104542553*l+.7936177850*m-.0040720468*s; A=1.9779984951*l-2.4285922050*m+.4505937099*s; B=.0259040371*l+.7827717662*m-.8086757660*s
    return L,math.hypot(A,B),math.degrees(math.atan2(B,A))%360
def rgb(L,C,H):
    while True:
        a,b=C*math.cos(math.radians(H)),C*math.sin(math.radians(H)); l,m,s=(L+.3963377774*a+.2158037573*b)**3,(L-.1055613458*a-.0638541728*b)**3,(L-.0894841775*a-1.2914855480*b)**3
        v=(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s)
        if all(-.0015<=x<=1.0015 for x in v) or C<.001: return tuple(max(0,min(255,round(l2s(max(0,min(1,x)))*255))) for x in v)
        C-=.002
H0=159
def conv(r,g,b,lo=272,hi=324,to=None):
    L,C,H=lch(r,g,b)
    if C<.006 or not lo<=H<=hi: return r,g,b
    k=.55 if L<.46 else .76 if L<.68 and C>.12 else .9
    return rgb(L-(.012 if C>.12 and .45<L<.68 and to is None else 0),C*k,H0 if to is None else to)
def text(s,keep=(),to=None):
    keep={k.lower() for k in keep}
    def hx(m):
        h=m.group(1)
        if ('#'+h).lower() in keep or len(h) not in(3,6): return m.group(0)
        f=h if len(h)==6 else ''.join(c*2 for c in h); o=tuple(int(f[i:i+2],16) for i in(0,2,4)); n=conv(*o,to=to)
        return m.group(0) if n==o else '#%02X%02X%02X'%n
    s=re.sub(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z])',hx,s)
    def ra(m):
        o=tuple(int(x) for x in m.group(2,3,4)); n=conv(*o,to=to); return m.group(0) if n==o else f'{m.group(1)}({n[0]},{n[1]},{n[2]}'
    return re.sub(r'(rgba?)\((\d+), ?(\d+), ?(\d+)',ra,s)
if __name__=='__main__':
    for a in sys.argv[1:]: s=open(a,encoding='utf8').read(); open(a,'w',encoding='utf8').write(text(s)); print(a)
