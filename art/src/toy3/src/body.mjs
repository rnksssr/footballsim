/* ลำตัว แขน ขา ชุด และของสวมใส่  หน่วยเดียวกับตัวการ์ตูนเดิม เท้าอยู่ที่ y=0 */
import {sup,ell,sph,cap,rbox,smin,smax,ss,mix,clamp,crv,rnd,net,grid,nrm,add,mul,sub,len,rx,ry,rz,mirror,join,poly,xf} from './lib.mjs';
import {H,zf,surf} from './head.mjs';
const PI=Math.PI,D=PI/180;
/* ---------- เสื้อ: แนวข้าง [กว้างครึ่ง, หนาครึ่ง, สูง] ---------- */
export const PR=crv([[0.01,0.01,129.6],[11,8.5,129.3],[21,14.6,127.8],[29,18.6,124.2],[34.2,21.2,118.4],[36.9,22.8,109.5],[37.3,23.6,99],[36.7,24.1,87],[36.4,24.4,75],[36.6,24.7,67.5],[35.7,23.9,64.2],[32.6,21,63.6],[27,16,67]],96);
const E2=2.5,LA=[0];for(let i=1;i<PR.length;i++)LA.push(LA[i-1]+Math.hypot(PR[i][1]-PR[i-1][1],PR[i][2]-PR[i-1][2]));
const pa=v=>{const t=v*(PR.length-1),k=Math.min(PR.length-2,Math.floor(t)),f=t-k;return[mix(PR[k][0],PR[k+1][0],f),mix(PR[k][1],PR[k+1][1],f),mix(PR[k][2],PR[k+1][2],f),mix(LA[k],LA[k+1],f)]};
/* มุมที่ทำให้ความยาวรอบวงเท่ากันทุกช่วง (u=0 ขอบซ้ายของภาพ .25 หน้า .5 ขวา .75 หลัง) */
const ARC=(()=>{const n=720,w=37,d=23.5,P=a=>{const c=-Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.abs(c)**(2/E2)*w,Math.sign(s)*Math.abs(s)**(2/E2)*d]},L=[0];for(let i=1;i<=n;i++){const a=P((i-1)/n*2*PI),b=P(i/n*2*PI);L.push(L[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]))}return{L,n,T:L[n]}})();
const angOf=u=>{u=((u%1)+1)%1;const t=u*ARC.T;let a=0,b=ARC.n;while(b-a>1){const m=a+b>>1;ARC.L[m]<=t?a=m:b=m}return(a+(t-ARC.L[a])/(ARC.L[b]-ARC.L[a]||1))/ARC.n*2*PI};
export const PERI=ARC.T;
const ring=(w,d,a)=>{const c=-Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.abs(c)**(2/E2)*w,Math.sign(s)*Math.abs(s)**(2/E2)*d]};
const torS=(u,v)=>{const[w,d,y]=pa(v),q=ring(w,d,angOf(u));return[q[0],y,q[1]]};
export const torso=()=>grid(torS,72,44,{uv:(u,v)=>[u,pa(v)[3]/88]});
/* ตารางความสูง -> ระยะบนลาย ใช้ตอนวาดลายเสื้อ */
export const VT=[];for(let y=128;y>=64;y-=2){let k=0;while(k<PR.length-1&&PR[k+1][2]>y)k++;const f=(PR[k][2]-y)/(PR[k][2]-PR[k+1][2]||1);VT.push([y,+mix(LA[k],LA[k+1],f).toFixed(2),+mix(PR[k][0],PR[k+1][0],f).toFixed(2),+mix(PR[k][1],PR[k+1][1],f).toFixed(2)])}
const wd=y=>{let k=0;const N=PR.length;if(y>=129.5)return[.01,.01];while(k<N-14&&PR[k+1][2]>y)k++;const f=clamp((PR[k][2]-y)/(PR[k][2]-PR[k+1][2]||1));return[mix(PR[k][0],PR[k+1][0],f),mix(PR[k][1],PR[k+1][1],f)]};
export const zt=(x,y)=>{const[w,d]=wd(y);return d*Math.max(0,1-Math.abs(x/w)**E2)**(1/E2)};
export const torF=p=>{const[w,d]=wd(Math.max(64,p[1])),e=sup([p[0],0,p[2]],[0,0,0],[w,1e5,d],E2);return p[1]>118?Math.max(e*.55,-1e3):e};
/* ---------- แขน: ชี้ลงจากหัวไหล่ (0,0,0) ---------- */
const lathe=(K,n,u=40,sx=1,sz=1)=>{const c=crv(K,n),L=[0];for(let i=1;i<c.length;i++)L.push(L[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]));const at=v=>{const t=v*n,k=Math.min(n-1,Math.floor(t)),f=t-k;return[mix(c[k][0],c[k+1][0],f),mix(c[k][1],c[k+1][1],f),mix(L[k],L[k+1],f)]};return{m:(uv)=>grid((a,v)=>{const[r,y]=at(v),t=a*2*PI;return[-Math.cos(t)*r*sx,y,Math.sin(t)*r*sz]},u,n,{uv:uv?(a,v)=>uv(a,at(v)[2],at(v)):undefined}),L:L[L.length-1],at}};
export const SLV=lathe([[.01,11],[5.5,9.9],[9.6,5.6],[10.9,0],[11.2,-7],[11.5,-13],[11.7,-17],[11.2,-18.9],[9.8,-18.9],[8.6,-15]],40,40);
export const sleeve=()=>{const m=SLV.m();delete m.U;return m};
export const CUF=lathe([[11.2,-13.2],[12.2,-13.4],[12.7,-14.6],[12.8,-17.4],[12.3,-19.2],[10.8,-19.8],[9.4,-18.6],[8.8,-15]],24,40);
export const cuff=()=>{const m=CUF.m();delete m.U;return m};
export const LSL=lathe([[.01,11],[5.5,9.9],[9.6,5.6],[11,0],[11.2,-8],[10.9,-16],[10.6,-22],[10.7,-24.4],[9.9,-26],[8,-25],[7.4,-21]],44,40);
export const lsleeve=()=>{const m=LSL.m();delete m.U;return m};
/* แขนท่อนล่างเรียวลงหาข้อมือ */
export const armS=()=>{const m=lathe([[7.4,-4],[8.1,-9],[8.4,-14],[7.9,-18.5],[6.95,-22.6],[6.2,-25.2],[5.72,-27],[5.45,-28.2],[5,-29.6],[3.4,-30.8]],34,36).m();delete m.U;return m};
/* ---------- มือ ----------
   จุดหมุนคือข้อมือ (0,0,0) นิ้วชี้ลง หลังมือหันไป +z นิ้วโป้งอยู่ฝั่ง -x
   นิ้วละสามข้อ งอจากโคนไปปลายไม่เท่ากันแบบมือคนจริง: นิ้วก้อยงอมากสุด นิ้วชี้เหยียดสุด */
const KN=[[-5.0,-10.1,.25],[-1.65,-10.9,.55],[1.75,-10.5,.45],[4.85,-9.3,0]],SG=[[4.5,3.1,2.5],[5,3.5,2.7],[4.7,3.3,2.6],[3.7,2.5,2.1]],RD=[[2.06,1.92,1.8,1.6],[2.1,1.96,1.84,1.62],[2.02,1.88,1.77,1.56],[1.8,1.66,1.55,1.36]];
/* [งอโคน, งอกลาง, งอปลาย, กางข้าง] */
const FP={rest:[[13,25,14,-3],[17,28,16,-1],[21,31,18,2.5],[25,33,20,7.5]],open:[[3,8,5,-12],[1,8,5,-3.5],[3,9,6,5],[6,11,7,15]],grip:[[58,78,44,-1],[62,80,46,0],[66,82,46,1],[70,82,46,3]]};
const TP={rest:{b:[-4.2,-3.4,-.9],d:[[-.60,-.75,-.28],[-.16,-.95,-.26],[.08,-.96,-.26]],l:[5.1,4,3.2]},open:{b:[-4.3,-3.5,-.4],d:[[-.84,-.52,-.10],[-.74,-.66,-.06],[-.62,-.78,-.04]],l:[5.4,4.4,3.5]},grip:{b:[-4.1,-3.4,-1.2],d:[[-.40,-.62,-.68],[.30,-.70,-.64],[.72,-.62,-.32]],l:[5.2,4.2,3.4]}};
const WRT=6.55,WRB=5.0;
export const handF=k=>{const F=FP[k].map((q,i)=>{const s=Math.sin(q[3]*D),c=Math.cos(q[3]*D),P=[[...KN[i],RD[i][0]]];let a=0,p=KN[i];for(let j=0;j<3;j++){a+=q[j]*D;p=add(p,mul([s*Math.cos(a),-c*Math.cos(a),-Math.sin(a)],SG[i][j]));P.push([...p,RD[i][j+1]])}return P}),H0=TP[k],T=[[...H0.b,2.9]];let p=H0.b;H0.d.forEach((d,j)=>{p=add(p,mul(nrm(d),H0.l[j]));T.push([...p,[2.45,2.28,1.86][j]])});
 const seg=(p,c,kk)=>{let d=1e3;for(let i=0;i<c.length-1;i++)d=smin(d,cap(p,c[i],c[i+1],c[i][3],c[i+1][3]),kk);return d},gr=k==='grip';
 return p=>{/* ฝ่ามือ: แคบที่ข้อมือ กว้างที่โคนนิ้ว โค้งเป็นอุ้งเล็กน้อย */const t=clamp((-p[1])/10),w=mix(4.3,6.95,ss(.05,.95,t)),h=mix(4.1,3.0,ss(.1,.9,t)),z=p[2]+.018*p[0]*p[0]-.2;let d=smax(sup([p[0],0,z],[0,0,0],[w,1e5,h],2.5),Math.max(-11.6-p[1],p[1]+.5),3.2);d=smin(d,cap(p,[0,6,0],[0,-2.2,0],WRT,WRB),2.6);/* โคนนิ้วโป้งกับสันมือ */d=smin(d,ell(p,[-3.5,-5.2,-1.7],[3.4,4.9,2.7]),2.4);d=smin(d,ell(p,[4.3,-5.6,-1.4],[2.5,4.8,2.2]),2.2);
  let f=1e3;F.forEach((c,i)=>{f=smin(f,seg(p,c,.5),gr?.3:.5)});/* นิ้วโป้งเชื่อมกับฝ่ามือ แต่ไม่หลอมติดนิ้วชี้ */return smin(smin(d,f,gr?1.2:1.9),smin(d,seg(p,T,.7),gr?1:1.7),.4)}};
/* ใกล้ข้อมือให้ผิวหันแบบเดียวกับปลายแขน รอยต่อจึงมองไม่เห็น */
export const wristN=m=>({...m,N:m.P.map((p,i)=>{const k=ss(-4.2,-1,p[1]),r=Math.hypot(p[0],p[2])||1,q=nrm([p[0]/r,-.2,p[2]/r]);return nrm(add(mul(m.N[i],1-k),mul(q,k)))})});
export const hand=()=>net(handF('rest'),[-16,-27,-13],[12,5,8],.62,{cull:p=>p[1]>3.4});
export const handO=()=>net(handF('open'),[-20,-28,-10],[14,5,8],.62,{cull:p=>p[1]>3.4});
export const handG=()=>net(handF('grip'),[-14,-22,-15],[12,5,8],.62,{cull:p=>p[1]>3.4});
/* ---------- ท่อนล่าง ---------- */
const tap=(p,L)=>{/* L: [y, cx, rx, rz] จากล่างขึ้นบน */let k=0;while(k<L.length-2&&p[1]>L[k+1][0])k++;const a=L[k],b=L[k+1],t=clamp((p[1]-a[0])/(b[0]-a[0])),cx=mix(a[1],b[1],t),w=mix(a[2],b[2],t),d=mix(a[3],b[3],t);return smax(sup([p[0]-cx,0,p[2]],[0,0,0],[w,1e5,d],2.35),Math.max(L[0][0]-p[1],p[1]-L[L.length-1][0]),4.5)};
const mx=p=>[Math.abs(p[0]),p[1],p[2]];
export const shorts=()=>net(p=>{const q=mx(p),l=tap(q,[[50.5,17.6,18,22],[61,16.8,16.3,20.6],[82,15.6,14.6,18.6]]),w=tap(p,[[63,0,32.4,20],[82,0,29.6,18.6]]);return smin(l,w,3)},[-40,46,-28],[40,86,28],2.2,{cull:p=>p[1]>80});
export const trouser=()=>net(p=>{const q=mx(p),l=tap(q,[[8.5,17.6,14.4,16],[30,17,14.6,17],[60,16.4,15.8,20],[84,15.4,14.4,18.6]]),w=tap(p,[[60,0,32.2,20],[84,0,29.6,18.6]]);return smin(l,w,4)},[-38,4,-28],[38,88,28],2.4,{cull:p=>p[1]>82});
const LG=lathe([[11.1,58],[10.9,53],[10.6,48],[10.6,43],[10.5,39],[9.8,34]],24,44);
export const legs=()=>{const m=LG.m();delete m.U;const a={...m,P:m.P.map(p=>[p[0]+16.7,p[1],p[2]])};return join(a,mirror(a))};
export const SOK=lathe([[9.4,40.5],[10.4,42.2],[12.2,42],[13,40],[12.9,37.6],[12,36],[11.7,33],[11.9,26],[11.4,18],[10.6,9]],36,40);
export const socks=()=>{const m=SOK.m(),a={...m,P:m.P.map(p=>[p[0]+16.8,p[1],p[2]])};delete a.U;delete m.U;return join(a,{...mirror(m),P:mirror(m).P.map(p=>[p[0]-16.8,p[1],p[2]])})};
const foot=(p,g=0)=>{const q=ry([p[0]-17.4,p[1],p[2]],-10*D),b=smin(ell(q,[0,8,9.5],[12.7+g,10.4+g,14.8+g]),ell(q,[0,9,-5],[12+g,11.4+g,11.6+g]),7);return b};
export const boots=()=>{const m=net(p=>{const q=ry([p[0]-17.4,p[1],p[2]],-10*D);let d=smax(foot(p),1.2-p[1],3.4);/* ปากรองเท้า */const r=Math.hypot(q[0],q[2]+3.2);d=smin(d,Math.hypot(r-11.2,p[1]-16.6)-2.3,3);return d},[0,-2,-22],[36,24,32],2);return join(m,mirror(m))};
export const soles=()=>{const m=net(p=>smax(smax(foot(p,1.1),.1-p[1],2),p[1]-3.4,1.6),[-2,-3,-24],[38,8,34],1.8);return join(m,mirror(m))};
export const shoes=()=>{const m=net(p=>smax(smin(foot(p),cap(p,[17.2,10,-2],[17.2,16,-2],10.5),4),1.2-p[1],3.4),[0,-2,-22],[36,22,32],2.1);return join(m,mirror(m))};
export const cast=()=>net(p=>smin(smax(cap(p,[16.8,52,0],[16.8,14,0],13,13.2),6-p[1],4),smax(foot(p,1.6),.6-p[1],3),6),[0,-2,-22],[36,58,34],2.2);
/* ---------- ชิ้นที่ปะบนอก ---------- */
const shell=(P,t,k=1.2,s=1)=>p=>smax(smax(torF(p)-t,poly(s?Math.abs(p[0]):p[0],p[1],P),k),-p[2],1);
const box=[[-30,60,0],[30,134,32]];
const sh=(P,t,k,s,h=1.35)=>net(shell(P,t,k,s),...box,h,{cull:p=>torF(p)<-1.1});
export const shirtV=()=>sh([[-2,86],[0,86],[14.5,129],[-2,129]],.55,.6);
export const tie=()=>net(p=>smin(shell([[-3,87.5],[0,87.5],[7,97.5],[2.8,120],[-3,120]],1.9,1.8)(p),shell([[-3,117],[3,117],[5,125.5],[-3,125.5]],3.4,2.2)(p),1),...box,1.35,{cull:p=>torF(p)<-1.1});
export const lapel=()=>sh([[.4,88.5],[3.2,83],[25.5,113.5],[19.5,117.5],[23,121.5],[14.6,130],[12.8,128.5]],2.3,1.6);
export const button=()=>net(p=>Math.min(ell(p,[0,79.5,24.6],[2.3,2.3,1.5]),ell(p,[0,71.5,24.4],[2.3,2.3,1.5])),[-5,66,20],[5,84,29],.9);
export const hanky=()=>sh([[14,99],[24.5,100.6],[24,103.4],[21.5,102.8],[19.5,105.4],[17,102.3],[14.4,103.6]],1.1,.7,0,1.1);
export const neckSkin=()=>sh([[-2,108.5],[0,108.5],[9,113],[17.5,121],[19,129.5],[-2,129.5]],.4,.8);
/* คอเสื้อ: ท่อโค้งบนอก (d=ลึกถึงความสูงนี้) */
const loop=(dp,w,r,off,n=7)=>{const F=[];for(const[x,y]of[[0,dp],[w*.42,dp+(126-dp)*.44],[w*.86,dp+(126-dp)*.9]])F.push([x,y,zt(x,y)+off]);const P=[F[0],F[1],F[2],[w*1.1,127.3+off,3],[w*.84,128.6+off,-8.5],[0,129+off,-13.5]];const R=P.concat(P.slice(1,-1).reverse().map(p=>[-p[0],p[1],p[2]]));const c=crv([...R,R[0]],64);c.pop();return p=>{let d=1e3;for(let i=0;i<c.length;i++)d=Math.min(d,cap(p,c[i],c[(i+1)%c.length],r));return d}};
export const collar=()=>net(loop(109.5,15.5,2.5,.9),[-22,102,-20],[22,136,30],1.05,{cull:p=>torF(p)<-2});
/* ผิวใต้คอ: แผ่นเดียวเรียบ ๆ ตามผิวอก */
export const vneck=()=>{const f=(u,v)=>{const y=mix(108.4,127.6,v),x=(u*2-1)*mix(.6,17,Math.pow(v,.94));return[x,y,zt(x,y)+.35]},m=grid(f,36,30);delete m.U;m.N=m.P.map(p=>{const e=.3,g=(a,b)=>zt(a,b),n=[-(g(p[0]+e,p[1])-g(p[0]-e,p[1]))/(2*e),-(g(p[0],p[1]+e)-g(p[0],p[1]-e))/(2*e)*.5,1];return nrm(n)});for(const t of m.T){const a=m.P[t[0]],b=m.P[t[1]],c=m.P[t[2]];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)[t[1],t[2]]=[t[2],t[1]]}return m};
export const hood=()=>{const f=loop(112,17.5,4.6,2.2);return net(p=>{let d=f(p);const q=ell(p,[0,124,-19],[21,10.5,11]);return smin(d,q,6)},[-32,100,-36],[32,142,36],2,{cull:p=>torF(p)<-2})};
export const strings=()=>net(p=>{const x=Math.abs(p[0]);const q=[x,p[1],p[2]];return Math.min(cap(q,[6,115,zt(6,115)+3],[7.4,102.5,zt(7,102.5)+1.6],1.25),ell(q,[7.5,101,zt(7,101)+1.6],[1.8,2.8,1.8]))},[-12,95,16],[12,121,34],.95);
export const pouch=()=>sh([[-2,70],[25,70],[23.5,76],[17,86],[-2,86]],1.7,1.4);
export const hem=()=>net(p=>{const e=sup([p[0],0,p[2]],[0,0,0],[34.6,1e5,23.4],2.5);return Math.hypot(e,p[1]-66.5)-2.7},[-42,60,-30],[42,73,30],2);
export const stand=()=>net(p=>{const f=loop(116,16.5,3.2,1.2);return f(p)},[-24,106,-24],[24,138,34],1.5,{cull:p=>torF(p)<-1.6});
export const zip=()=>sh([[-2,65.5],[1.5,65.5],[1.5,114],[-2,114]],1,.7);
export const steth=()=>net(p=>{const q=[[-13,124,zt(13,124)+2.5],[-17,112,zt(17,112)+2.2],[-14,98,zt(14,98)+1.8],[-7,92,zt(7,92)+1.8]],r=[[13,124,zt(13,124)+2.5],[16,113,zt(16,113)+2.2],[15,104,zt(15,104)+1.8]];let d=1e3;const c=crv(q,14),e=crv(r,8);for(const k of[c,e])for(let i=0;i<k.length-1;i++)d=Math.min(d,cap(p,k[i],k[i+1],1.3));return d},[-24,84,12],[24,132,34],.95);
export const disc=()=>net(p=>ell(p,[-6,90.5,zt(6,90)+2.4],[4.6,4.6,2.2]),[-14,82,16],[2,100,34],1.1);
export const coat=()=>lathe([[33,74],[34.6,70],[36,62],[37.6,52],[38.6,44],[38,41.6],[36,41.8],[34,50]],24,64,1,.69).m();
/* ---------- ชุดแต่งงาน ---------- */
const GW=crv([[31,90],[37.4,83],[41,75],[45.5,64],[51,47],[56,28],[60,10],[60.5,4],[57.5,2.2],[49,7]],64);
export const gown=()=>grid((u,v)=>{const t=v*64,k=Math.min(63,Math.floor(t)),q=t-k,r=mix(GW[k][0],GW[k+1][0],q),y=mix(GW[k][1],GW[k+1][1],q),a=u*2*PI,f=1+.045*Math.sin(a*11)*ss(.1,.6,v);return[-Math.cos(a)*r*f,y,Math.sin(a)*r*f*mix(.665,.84,ss(84,56,y))]},132,40);
export const sash=()=>net(p=>{const e=sup([p[0],0,p[2]],[0,0,0],[36.4,1e5,24.6],2.4);let d=smax(Math.abs(e)-1.6,Math.abs(p[1]-84)-4,1.8);/* โบว์ด้านหลัง */const x=Math.abs(p[0]);d=smin(d,ell([x,p[1],p[2]],[9,86,-27],[9,6,4]),2);d=smin(d,sph(p,[0,85,-27.5],4),1);d=smin(d,cap([x,p[1],p[2]],[3,82,-27],[8,62,-30],3,3.6),2);return d},[-46,54,-40],[46,96,34],1.3);
export const petti=()=>net(p=>tap(p,[[20,0,40,34],[90,0,27,21]]),[-10,10,-10],[10,20,10],6);
/* ---------- เด็กทารกนั่ง ---------- */
export const romper=()=>net(p=>{const q=mx(p);let d=ell(p,[0,33,-2],[34.5,34,27]);d=smin(d,cap(q,[17,15,10],[29,13.4,31],13,12.4),8);return smax(d,.2-p[1],3)},[-52,-3,-34],[52,72,50],2.4,{cull:p=>p[1]>64});
export const toes=()=>net(p=>{const q=mx(p),r=ry(sub(q,[31,14,38]),-30*D);return ell(r,[0,0,0],[10.6,11.4,7])},[-48,-2,24],[48,30,52],1.9);
export const bib=()=>net(p=>smax(ell(p,[0,33,-2],[34.5,34,27])-.9,Math.hypot(p[0]/17,(p[1]-27)/16)*16-16,1.4),[-24,6,8],[24,50,34],1.2,{cull:p=>ell(p,[0,33,-2],[34.5,34,27])<-.9});
/* ---------- ของสวมหัว (พิกัดหัว) ---------- */
export const glasses=()=>net(p=>{const q=mx(p),z=zf(15,-4)+3.4,r=ry(sub(q,[15.4,-3.8,z-.4]),-15*D);let d=Math.hypot(Math.hypot(r[0],r[1])-11.6,r[2])-1.55;d=Math.min(d,cap(p,[-4.4,-2.6,z+1],[4.4,-2.6,z+1],1.4));d=smin(d,cap(q,[26.6,-2,z-4.8],[44.5,1,4],1.35,1.35),1);d=Math.min(d,cap(q,[44.5,1,4],[47,1.5,-3],1.35));return d},[-54,-18,-8],[54,12,46],1.15);
export const lens=()=>{const z=zf(15,-4)+3,g=grid((u,v)=>{const a=u*2*PI,r=v*10.6;return[Math.cos(a)*r,Math.sin(a)*r,(1-v*v)*.9]},28,3),f=p=>{const r=ry(p,-15*D);return[r[0]+15.4,r[1]-3.8,r[2]+z]};const m={...g,P:g.P.map(p=>{const r=ry(p,15*D);return[r[0]+15.4,r[1]-3.8,r[2]+z-.4]}),N:g.N.map(n=>ry(n[2]<0?mul(n,-1):n,15*D))};delete m.U;return join(m,mirror(m))};
export const hat=()=>net(p=>{const d=smax(sup(p,[0,2,-1],[48.5,49,46],2.35),(13-p[1])+(p[2]<0?p[2]*.12:0),2.6);return smin(d,sph(p,[0,51.5,-1],3.4),1.5)},[-54,2,-54],[54,60,50],2.3,{cull:p=>H(p)<1});
export const brim=()=>net(p=>{const q=rx(sub(p,[0,17,36]),-12*D);const b=smax(ell(q,[0,0,4],[34,8,26]),Math.abs(q[1]+q[2]*q[2]*.004+q[0]*q[0]*.0042)-1.9,2);return smax(b,-(q[2]+2),2)},[-42,0,26],[42,26,72],1.8);
export const gcap=()=>net(p=>{const d=smax(smax(sup(p,[0,2,-1],[47.6,50,45],2.35),(20-p[1]),2.4),p[1]-46,2);const q=ry(p,PI/4);const b=rbox(q,[-.7,50,-.7],[36,2.1,36],1.7);return Math.min(d,b)},[-56,14,-56],[56,56,56],2.1,{cull:p=>H(p)<1});
export const tassel=()=>net(p=>{const a=[0,53,0],b=[33,51.6,30],c=[34.5,34,31.5];return Math.min(sph(p,[0,52.6,0],3.4),cap(p,a,b,1.3),cap(p,b,c,1.3),smin(sph(p,[34.6,33,31.6],3),cap(p,[34.6,30,31.6],[34.6,18,31.6],2.6,4.4),1))},[-6,8,-6],[42,60,40],1.2);
export const band=()=>net(p=>{const q=rx(p,-7*D);return smax(smax(H(p)-8.4,Math.abs(q[1]-19)-6.6,2),-(H(p)+3),1)},[-54,2,-54],[54,38,50],2);
export const cross=()=>net(p=>{const q=sub(p,[-13,18,0]),d=Math.max(Math.min(rbox([q[0],q[1],0],[0,0,0],[7.6,2.7,9],1.2),rbox([q[0],q[1],0],[0,0,0],[2.7,7.6,9],1.2)),-p[2]);return smax(H(p)-10.2,d,1.2)},[-24,6,24],[-1,30,50],1.2,{cull:p=>H(p)<7});
export const pacif=()=>net(p=>{const z=zf(0,-21);return Math.min(ell(p,[0,-21.5,z+1.6],[11,8,2.6]))},[-14,-32,26],[14,-12,44],1.2);
export const pacif2=()=>net(p=>{const z=zf(0,-21);return Math.min(ell(p,[0,-21.5,z+4.6],[4.6,4.6,2.6]),Math.hypot(Math.hypot(p[0],p[1]+25)-4.6,p[2]-z-6.4)-1.25)},[-10,-34,32],[10,-12,48],1);
export const crownF=()=>{const L=[];for(let i=0;i<9;i++){const a=(i/8*2-1)*78,q=surf(a,29-Math.abs(a)*.08,6.4);L.push([q,4.6+1.2*Math.cos(i*2.1)])}return net(p=>{let d=1e3;for(const[c,r]of L){const q=sub(p,c),l=len(q),a=Math.atan2(q[1],q[0]);d=Math.min(d,l-r*(1+.08*Math.sin(a*5)))}return d},[-56,10,-20],[56,44,56],1.5,{cull:p=>H(p)<1})};
export const veil=()=>grid((u,v)=>{const a=(100+u*160)*D,y=mix(40,-118,v**1.1),y2=Math.max(y,-24),q=surf(a/D,y2,8.5+Math.max(0,-y)*.16),f=1+.05*Math.sin(u*40)*ss(.15,.6,v);return[q[0]*f,y,q[2]*f]},96,30);
export const locks=null;
