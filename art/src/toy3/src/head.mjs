/* หัว หู ไรหนวด และฐานเครา  หน่วยเดียวกับตัวการ์ตูนเดิม จุดกลางหัวอยู่ที่ 0,0,0 หน้าหันไป +z  (ทรงผมอยู่ใน hair.mjs) */
import {sup,ell,sph,cap,smin,smax,ss,mix,clamp,crv,rnd,net,grid,nrm,add,mul,sub,len,rx,ry,rz,rbox,mirror,join,poly} from './lib.mjs';
export const HA=43,BU=42,BD=39,CF=36.5,CB=39.5,EX=2.35;
export const H=p=>sup(p,[0,0,0],[HA,p[1]>0?BU:BD,p[2]>0?CF:CB],EX);
export const headF=p=>{const x=Math.abs(p[0]),q=[x,p[1],p[2]];let d=H(p);const e=smax(ell(q,[43,1.5,-1],[7.2,9,6.6]),-ell(q,[49.5,1.8,2.2],[3.6,5,3.6]),2.2);return smin(d,e,2.6)};
/* จุดบนผิวหัวตามมุมรอบหัว (0 = หน้า, 90 = ขวาของภาพ) และความสูง */
const D=Math.PI/180;export const surf=(deg,y,off=0)=>{const s=Math.sin(deg*D),c=Math.cos(deg*D),yy=clamp(y,-30,41),k=Math.max(0,1-Math.abs(yy/(yy>0?BU:BD))**EX),q=(Math.abs(s)/HA)**EX+(Math.abs(c)/(c>0?CF:CB))**EX,r=(k/q)**(1/EX)+off;return[s*r,y,c*r]};
export const zf=(x,y)=>CF*Math.max(0,1-Math.abs(x/HA)**EX-Math.abs(y/(y>0?BU:BD))**EX)**(1/EX);
/* แนวไรผมตามมุมรอบหัว */
const line=K=>{return deg=>{const d=Math.min(180,Math.abs(deg));for(let i=0;i<K.length-1;i++)if(d<=K[i+1][0])return mix(K[i][1],K[i+1][1],ss(K[i][0],K[i+1][0],d));return K[K.length-1][1]}};
const az=p=>Math.atan2(p[0],p[2])/D;
const HL=line([[0,21],[34,20],[52,13],[64,3],[74,-5],[80,-4],[90,12],[104,9],[116,-8],[140,-17],[180,-19]]);
const HL2=line([[0,24],[30,24],[50,17],[63,5],[74,-5],[80,-4],[90,12],[104,9],[116,-8],[140,-17],[180,-19]]);
/* หมวกผมบาง ๆ หนา t ตัดตามแนวไรผม */
const capF=(p,t,hl,k=4)=>smax(H(p)-t,(hl(az(p))-p[1])*.82,k);
const fib=(n,y0,f)=>{const o=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i+.5)/n*(1-y0),r=Math.sqrt(1-y*y),a=i*g;f([Math.sin(a)*r,y,Math.cos(a)*r],i,o)}return o};
const onH=(d,off)=>{let a=20,b=80;for(let i=0;i<30;i++){const m=(a+b)/2;H(mul(d,m))<off?a=m:b=m}return mul(d,a)};
/* เส้นผมเป็นท่อเรียว: จุดผ่าน และรัศมี */
const tube=(P,R,n=9)=>{const c=crv(P,n);return c.map((p,i)=>{const t=i/n*(R.length-1),k=Math.min(R.length-2,Math.floor(t));return[...p,mix(R[k],R[k+1],t-k)]})};
const tubes=L=>{/* กล่องล้อมแต่ละเส้น ข้ามเส้นที่อยู่ไกล */const B=L.map(t=>{const c=[0,1,2].map(k=>(Math.min(...t.map(q=>q[k]))+Math.max(...t.map(q=>q[k])))/2),r=Math.max(...t.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1],q[2]-c[2])+q[3]));return[c,r]});return(p,k)=>{let d=1e3;L.forEach((t,j)=>{const b=B[j];if(Math.hypot(p[0]-b[0][0],p[1]-b[0][1],p[2]-b[0][2])-b[1]>12)return;let e=1e3;for(let i=0;i<t.length-1;i++)e=Math.min(e,cap(p,t[i],t[i+1],t[i][3],t[i+1][3]));d=smin(d,e,k)});return d}};
/* ---------- หนวดเครา ---------- */
/* ขอบเขตบนผิวหัว (ลบ = ในหนวด) */
const MO=[0,-21.5];
export const REG={
 m:p=>{const x=Math.abs(p[0]),y=p[1];return Math.max(poly(x,y,[[-3,-10.6],[4,-10.2],[11,-12.6],[16.5,-18.6],[14.4,-20.4],[8,-17.4],[0,-16.4],[-3,-16.4]]),-p[2]*.5)},
 g:p=>{const x=Math.abs(p[0]),y=p[1];return Math.max(poly(x,y,[[-4,-28.8],[5,-28.6],[11.8,-23.6],[13.2,-17.4],[17.4,-18.8],[17,-27],[14,-60],[-4,-60]]),-p[2]*.5)},
 f:p=>{const a=Math.abs(az(p)),y=p[1],u=line([[0,-29],[14,-28],[24,-21],[34,-17],[50,-9],[60,2],[70,8],[84,8],[92,-6],[100,-30],[180,-60]])(a);return Math.max((y-u)*.85,(a-88)*.55)}};
export const BT={1:['m'],2:['m','g'],3:['m','g','f'],4:['g','f']};
export const regOf=(t,p,k=3)=>{let d=1e3;for(const q of BT[t])d=smin(d,REG[q](p),k);return d};
/* ตอหนวด: ผิวบางแนบหน้า x = ความเข้มจางตามขอบ */
export function stub(t){const m=grid((u,v)=>{const a=(u*2-1)*106,y=mix(12,-38.6,v);return surf(a,Math.max(y,-38.6),.32)},132,54);
 /* ใช้พิกัดความสูงจริงถึงใต้คาง */m.P=m.P.map(p=>{const q=p.slice();return q});const o=grid((u,v)=>{const a=(u*2-1)*106*D,b=mix(.32,-1.56,v),d=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)];return onH2(d,.34)},150,64);o.X=o.P.map(p=>ss(1.2,-2.6,regOf(t,p)));const keep=o.T.filter(q=>q.some(i=>o.X[i]>.01));return{P:o.P,N:o.N.map((n,i)=>nrm(gradH(o.P[i]))),T:keep,X:o.X}}
const gradH=p=>{const e=.1;return[H([p[0]+e,p[1],p[2]])-H([p[0]-e,p[1],p[2]]),H([p[0],p[1]+e,p[2]])-H([p[0],p[1]-e,p[2]]),H([p[0],p[1],p[2]+e])-H([p[0],p[1],p[2]-e])]};
const onH2=(d,off)=>onH(d,off);
/* เคราปั้นเป็นก้อน ระดับ 3 สั้น 4 หนา 5 ยาว */
export function beardF(t,l,base){const th=base||{3:1.9,4:4.2,5:5}[l],L=[],hasM=BT[t].includes('m'),full=BT[t].includes('f'),gt=BT[t].includes('g');
 if(hasM){const r={3:2.4,4:3.7,5:4.5}[l],e={3:0,4:1,5:3.4}[l];for(const s of[-1,1])L.push(tube([[s*.8,-13.6,zf(1,-13.6)+r*.42],[s*8,-13.6,zf(8,-13.6)+r*.5],[s*(15.6+e),-18.4-e*.55,zf(15,-18.4)+r*.3]],[r*.86,r*1.12,r*.42],8))}
 if(gt&&l>=4){const n=full?7:3,dn=l===5?(full?17:14):4.5;for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,w=full?25:8,x=u*w,q=Math.abs(u);L.push(tube([[x,-31+q*3,zf(x*.9,-26)-1.5],[x*.92,-39+q*3-dn*.35,zf(x*.8,-26)*.94],[x*.55,-41.5+q*7-dn,zf(x*.4,-26)*.86]],[6.6,l===5?7:6,2.8],8))}}
 if(full&&l>=4)for(const s of[-1,1])for(let i=0;i<4;i++){const a=s*(74-i*13),y=[-3,-13,-21,-27][i];L.push(tube([surf(a,y+7,th*.2),surf(a-s*3,y-5,th*.75)],[4.4+(l-4),4.8+(l-4)],4))}
 if(base&&l>3)L.length=0;const T=L.length?tubes(L):null,mo=p=>{/* ช่องปาก */const x=Math.abs(p[0]);return poly(x,p[1],[[-2,-18],[8,-18.4],[11.4,-20],[9,-25.4],[4,-28],[-2,-28]])};
 return p=>{const a=az(p),rip=base?.34*Math.sin(a*D*30+Math.sin(p[1]*.2)*.8)+.2*Math.sin(a*D*47+1):l>3?.7*Math.sin(a*D*16+p[1]*.3):.25*Math.sin(a*D*22);let d=1e3;const q=BT[t].filter(x=>x!=='m');if(q.length){let g=1e3;for(const k of q)g=smin(g,REG[k](p),4);d=smax(H(p)-th-rip,g,l>3?3.4:1.6)}if(T)d=smin(d,T(p,l>3?2:1.4),l>3?2.6:1);if(gt)d=smax(d,-Math.max(mo(p),-p[2]*.5+4),2);return d}}
