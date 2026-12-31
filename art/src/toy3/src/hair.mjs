/* ทรงผมทั้งหมด: ช่อผมเรียงเป็นชั้นตามทิศหวี  ไรผมและรอยเฟดเป็นสีไล่บนหนังหัว (cap) ไม่ใช่ขอบหมวก
   แต่ละทรงคืน {L: ช่อผม[], l: แนวไรผม, cap: ความเข้มไรผม(จุด) 0-1, x: ยางรัดหรือผ้าคาด (ระยะผิว), sk: ชิ้นสีผิว} */
import {H,gH,onH,az,at,line,body,lock,shell,block,coil,plait,trace,tuft,bun,via,F,fib,D,rnd,ss,mix,smin,smax,nrm,add,mul,sub,len,dot,cross,crv,clamp,mixv,HA,BU,CF,CB} from './lock.mjs';
import {cap as rod} from './lib.mjs';
/* ---------- ไรผม ---------- */
export const LN={man:line([[0,26.5],[22,26.8],[40,25.5],[52,18],[60,8],[67,-1],[73,-6.5],[79,-6],[84,5],[90,13.5],[102,12.5],[112,0],[122,-11],[145,-20],[180,-22]]),
 lady:line([[0,28],[20,27.5],[40,23],[54,14],[63,4],[72,-4],[79,-4],[84,5],[90,13.5],[102,12.5],[112,0],[122,-12],[145,-23],[180,-25]]),
 /* แนวไรผมของทรงที่คลุมหู */over:line([[0,28],[20,27.5],[40,23],[54,14],[63,4],[72,-6],[90,-11],[112,-13],[145,-23],[180,-25]])};
/* ระยะจากไรผมบนผิว (บวก = ในผม) */
export const inL=(l,p)=>{const a=az(p),e=1.5,s=(l(a+e)-l(a-e))/(2*e*43*D);return(p[1]-l(a))/Math.hypot(1,s)};
const solid=(l,w=1.7)=>p=>ss(-w,w,inL(l,p));
/* เฟด: ด้านข้างและหลังไล่จากผิวขึ้นไปเข้ม y0 เริ่มเห็นผม y1 เข้มเต็ม */
const fade=(l,y0,y1,lo=.0,top=1)=>p=>{const a=Math.abs(az(p)),s=ss(42,60,a),q=mix(1,mix(lo,1,Math.pow(ss(y0,y1,p[1]+(a>100?ss(100,150,a)*9:0)),1.2)),s);return ss(-1.5,1.7,inL(l,p))*q*top};
const sd=(l,n,m,r,y0)=>fib(n,y0).filter(d=>{const p=onH(d,0);return inL(l,p)>m&&(!r||r(p,d))});
const jit=(R,f,k)=>{const j=[(R()-.5)*k,(R()-.5)*k,(R()-.5)*k];return(p,t)=>add(nrm(f(p,t)),j)};
const FR=(p,a=14,b=-6)=>ss(b,a,p[2]);/* 1 หน้า 0 หลัง */
export const GR={};
/* รูปปลายช่อ: แหลม มน ห้อยยาว */
const PT=t=>ss(-.09,.26,t)*(1-Math.pow(ss(.46,1.02,t),1.5)),LG=t=>ss(-.07,.2,t)*(1-Math.pow(ss(.6,1.02,t),1.7)),BL=t=>ss(-.12,.22,t)*(1-Math.pow(ss(.72,1.03,t),2)),ZP=t=>ss(-.1,.25,t)*(1-.7*ss(.45,1,t)),ZL=t=>ss(-.1,.16,t)*(1-.55*ss(.6,1,t));
/* ชุดเครื่องมือย่อ: หวีจากรากไปตามทิศ แล้วทำเป็นช่อ */
const kit=seed=>{const R=rnd(seed),L=[];return{R,L,j:(a,b)=>a+R()*(b-a),c:(root,Ln,f,V,w,h=2.8,o={})=>{const n=o.n||Math.max(7,Math.round(Ln/4)),P=trace(root,{L:Ln,f:o.j===0?f:jit(R,f,o.j??.1),V,n,k:o.k||(t=>ss(-.05,.25,t)),fall:o.fall||0,fy:o.fy??4,gap:o.gap??2.2});L.push(lock(P,{w,h,seed:R()*99,nv:o.nv||Math.max(8,Math.min(22,Math.round(Ln/4))),nu:o.nu||7,W:o.W||PT,Z:o.Z||ZP,...(o.x||{})}))},p:(P,w,h,o={})=>L.push(lock(P,{w,h,seed:R()*99,nv:12,nu:7,W:PT,Z:ZP,...o})),s:o=>L.push(shell(o))}};
/* ความหนาที่บางลงเข้าหาไรผม ผมจึงงอกจากผิว ไม่ใช่ขอบหมวก */
const tp=(l,V,e=11,q=.0)=>(p,t)=>V(p,t)*Math.sqrt(ss(-1,e,inL(l,p)))+q;
const KR=t=>ss(-.03,.1,t)*(1-.5*ss(.72,1,t)),KS=t=>ss(-.05,.3,t);
/* ช่อที่โผล่จากผืนผม: โคนกว้างจมอยู่ใต้ผิวผม แล้วค่อยลอยขึ้น ไม่เห็นโคนเป็นกลีบ */
const EW=t=>ss(-.7,.12,t)*(1-Math.pow(ss(.34,1.02,t),1.35)),em=(V,dp=3.4)=>(p,t)=>V(p,t)-dp*(1-ss(0,.5,t)),EK={k:()=>1,W:EW,Z:t=>.55+.45*ss(0,.4,t)-.75*ss(.45,1,t)};
const mix3=mixv,CR=[0,.86,-.5];/* กระหม่อม */
/* แสกกลางหรือเยื้อง px: ข้างหน้าแยกสองฝั่ง ข้างหลังทิ้งลงตรง */
const part=(px=0,w=1)=>q=>{const s=q[0]>=px?1:-1,bk=ss(2,-20,q[2]);return add(mul([s*q[1],-Math.abs(q[0]-px),0],(1-bk*.8)/40),mix3([0,-.1,-.1*w],[0,-1,-.45*ss(0,30,q[1])],bk))};
/* ลงจากกระหม่อมรอบหัว */
const dn=(W=CR,g=.5)=>p=>add(nrm(F.from(W)(p)),[0,-g*ss(20,-6,p[1]),0]);
/* ผมข้างและหลังลงจากกระหม่อม เป็นชั้น  rows: [มุมห่างจากกระหม่อม, จำนวน, ยาว] เฉพาะ |มุมรอบหัว| > a0 */
const back=(K,rows,{V,a0=70,w=7.4,h=2.8,f=dn(),lj=5,o={}}={})=>{rows.forEach(([th,n,Ln,a1,dv=0,ww],r)=>{for(let i=0;i<n;i++){const lo=a1??a0,a=lo+(i+.5)/n*(360-2*lo)+K.j(-3,3),d=Math.sin(th*D),y=Math.cos(th*D),b=nrm([Math.sin(a*D)*d,y,Math.cos(a*D)*d-.45*y]);K.c(b,Ln+(K.R()-.5)*lj,f,p=>V(p)+dv,(ww||w)*K.j(.9,1.15),h,{j:.1,k:r?t=>ss(-.02,.42,t):KS,...o})}})};
/* ---------- สั้น ---------- */
/* 7 สกินเฮด */GR[7]=()=>({l:LN.man,cap:p=>solid(LN.man,1.2)(p)*.94});
/* 35 ลายเส้น */GR[35]=()=>{const l=LN.man,k=[];for(const s of[-1,1])for(const[y,a0,a1]of[[25,50,122],[18.5,55,116]]){const P=[];for(let i=0;i<=12;i++){const t=i/12,a=mix(a0,a1,t);P.push(at(s*a,y-3+7*t-3*t*t,.55))}k.push(lock(P,{w:1.05,h:.42,nu:4,nv:22,nb:1,sag:0,gv:0,W:t=>Math.min(1,ss(-.02,.1,t)*ss(1.02,.86,t)),Z:()=>1}))}return{l,cap:p=>fade(l,-8,16,.1)(p)*.95,sk:k}};
/* 1 ตั้งสั้น: ผมบนตั้งเป็นช่อเล็ก ข้างเฟด */
GR[1]=()=>{const K=kit(11),l=LN.man,V0=p=>1.4+4.6*ss(20,37,p[1]);K.s({l:a=>Math.max(l(a),mix(0,22,ss(42,60,Math.abs(a)))),V:V0,f:F.fwd,S:p=>p[0],rg:[.9,5.5]});const f=F.from([0,.95,-.3]);
 for(const d of sd(l,190,.6,p=>p[1]>24.5)){const p=onH(d,0),fr=FR(p,30,6),e=ss(22,34,p[1]);K.c(d,K.j(15,20),fr>.3?q=>[q[0]*.3,30,-13]:f,em((q,t)=>V0(q)+.8+(3+8.5*fr)*e*Math.pow(t,1.25),4),K.j(4.6,6),3.8,{j:.42,...EK,nv:9,n:9,nu:6,x:{fl:.6,nb:1}})}
 return{L:K.L,l,cap:fade(l,-4,21)}};
/* 36 ครอปหน้าม้า: บนซอยไปข้างหน้า หน้าม้าสั้น ข้างเฟด */
GR[36]=()=>{const K=kit(14),l=LN.man,V=p=>1.2+4.8*ss(18,37,p[1]),f=F.mix([F.fwd,1],[F.from([0,.9,-.5]),.35]),e=a=>Math.max(l(a),Math.abs(a)<40?0:mix(l(a),21,ss(40,62,Math.abs(a))));K.s({l:e,V,f,S:p=>p[0],rg:[.8,6]});
 for(const d of sd(l,170,1,p=>p[1]>25&&p[2]<20)){const x=K.R();K.c(d,K.j(20,28),f,em(p=>V(p)+1+x*1.8,3.6),K.j(4.8,6.4),3.2,{j:.34,...EK,nv:10,nu:6,x:{nb:1}})}
 for(let r=0;r<2;r++)for(let i=0;i<13-r;i++){const u=(i+r*.5)/12*2-1,a=u*47;K.c([Math.sin(a*D)*.62,1.05,.42-Math.abs(u)*.1],K.j(28,33)-Math.abs(u)*3-r*3,p=>[u*10+4,-p[2],p[1]],p=>V(p)*.8+1.6+r*1.1,K.j(5,6.2),2.8,{j:.18,nv:11,nu:6})}
 return{L:K.L,l,cap:fade(l,-4,22)}};
/* 21 กะลา: หน้าม้าตรงโค้งรอบหัว ท้ายทอยเฟด */
GR[21]=()=>{const K=kit(6),l=LN.man,e=line([[0,16],[50,14.5],[80,9.5],[120,3],[180,-3]]),V=p=>5.4+1.6*ss(-5,12,p[1]);K.s({l:a=>e(a)+4,V:p=>V(p)-1.2,f:dn(),S:p=>az(p)*.75,edge:5,rg:[.7,7]});for(let i=0;i<30;i++){const a=i/30*360-180+K.j(-3,3),d=nrm([Math.sin(a*D)*.4,.86+.05*K.R(),Math.cos(a*D)*.4-.34]),y=e(a),b=onH(d,0),t=at(a,y,0),Ln=len(sub(t,b))*1.12;K.c(d,Ln+K.j(-1,1),p=>sub(t,p),V,8.2,2.8,{j:.03,W:BL,n:11,nv:12})}return{L:K.L,l,cap:fade(l,-12,8,.0)}};
/* 6 ล้านกลาง: เหลือผมข้างกับท้ายทอยแบบสั้น */
GR[6]=()=>{const l=LN.man,top=line([[0,-60],[62,-10],[70,8],[84,18],[110,21],[150,18],[180,17]]),u=p=>top(az(p))-p[1],f=p=>[0,-.8,-Math.sign(p[2]+22)*.8];return{L:[],l,cap:p=>solid(l,1.3)(p)*ss(-3,8,u(p))*ss(58,72,Math.abs(az(p))),co:{off:.9}}};
/* ---------- เซ็ตทรง ---------- */
/* 9 เสยหลัง */
GR[9]=()=>{const K=kit(3),l=LN.man,V=tp(l,p=>1.4+6*ss(0,36,p[1])),f=p=>[p[0]*-.25*ss(10,-30,p[2]),p[2]+2,-p[1]-7];K.s({l,V:p=>1.4+6*ss(0,36,p[1]),f,S:p=>p[0]*1.1,rg:[1,8],edge:11});for(let r=0;r<2;r++)for(let i=0;i<13-r;i++){const u=(i+r*.5)/12*2-1,a=u*62;K.c(nrm(at(a,l(a)+.5+r*9)),(r?64:96)-Math.abs(u)*18+K.j(-5,5),f,p=>V(p)+.9+r*.7,8.2-r,2.8,{j:.05,W:LG,nv:20,k:KR,o:0})}for(const s of[-1,1])for(let i=0;i<4;i++)K.c(nrm(at(s*(62+i*3.4),[13,7,1.5,-3][i])),58-i*6,p=>[0,p[1]>12?3:-3.5-i,-26],p=>V(p)+1.3,6.6,2.2,{j:.05,W:LG,k:KR});return{L:K.L,l,cap:solid(l)}};
/* 3 ปัดข้าง แสกซ้าย */
GR[3]=()=>{const K=kit(9),l=LN.man,px=-19,V0=p=>1.6+8*ss(8,38,p[1])*ss(px-6,px+10,p[0])+1.6*ss(18,38,p[1]),Vr=tp(l,V0),bk=p=>ss(4,-24,p[2]);const f=p=>mix3(p[0]>px?nrm([p[1]+6,-p[0]-10*ss(18,-6,p[1]),-8]):nrm([-p[1]*.7,-24,-10]),nrm(add(nrm(F.from(CR)(p)),[0,-.8,0])),bk(p)*.85);
 K.s({l,V:p=>V0(p)*.92,f,S:p=>p[2]>-6?p[2]*1.05:-6+p[0]*.9,rg:[.8,8]});back(K,[[10,13,70,62,.9],[32,12,54,88,.4],[54,12,34,92,0]],{V:Vr,w:7.8});
 for(let i=0;i<11;i++){const z=-24+i*5.4;K.c(nrm([px+K.j(-1,2),40,z]),60+K.j(-3,5)-(i>8?(i-8)*5:0),f,p=>Vr(p)+1.3,8.4,3.6,{j:.05,nv:18,k:KR,W:LG,x:{fl:.7}});if(i<9)K.c(nrm([px-3,39.5,z]),36+K.j(-2,4),f,p=>Vr(p)+1.1,6.8,2.3,{j:.06,k:KR})}
 return{L:K.L,l,cap:solid(l)}};
/* 25 อันเดอร์คัต: ข้างเฟดสั้น ผมบนยาวพาดข้างไปหลัง */
GR[25]=()=>{const K=kit(12),l=LN.man,V=p=>1.6+7*ss(20,38,p[1]),f=p=>nrm([p[1]*.95+4,-p[0]*.95-3,-p[1]*.42]);const e25=a=>Math.max(l(a),mix(0,25,ss(38,56,Math.abs(a))));K.s({l:e25,V:p=>V(p)*.9,f,S:p=>p[2]+p[0]*.35,rg:[1,8]});for(let i=0;i<12;i++){const z=25-i*4.9,x=-25+Math.abs(i-4)*.6;K.c(nrm([x,34,z]),58-i*.8+K.j(-2,4),f,p=>V(p)+.6+(i<3?1.2:0),8.2,3.2,{j:.05,nv:16})}for(let i=0;i<5;i++)K.c(nrm([-24+i*8,31,31]),50+K.j(0,6),p=>nrm([p[1]*.9+5,p[2]*.35-p[0]*.6,-p[1]*.5]),p=>V(p)+2.4,7.6,3.2,{j:.05,nv:15});return{L:K.L,l,cap:fade(l,-6,22,.18)}};
/* 24 ปอมปาดัวร์ */
GR[24]=()=>{const K=kit(4),l=LN.man;const q=u=>1-u*u*.3;K.s({l:a=>Math.max(l(a),mix(0,20,ss(44,60,Math.abs(a)))),V:p=>1.5+4*ss(16,36,p[1]),f:F.back,S:p=>p[0],rg:[1,8]});for(let r=0;r<2;r++)for(let i=0;i<(r?8:9);i++){const n=r?7:8,u=i/n*2-1,x=u*26,k=q(u),j=K.j(-1,1);K.p([[x*.84,27-r*2,29.6*(1-u*u*.17)],[x*.98,35*k+2,43*(1-u*u*.17)-r*3],[x*1.05+j,53*k+3-r*2.4,38*(1-u*u*.2)-r*3],[x*1.07+j,58*k+2-r*2,20],[x*1.06,54*k+2,-2],[x*1.02,43*k+1,-24],[x*.92,20,-39*(1-u*u*.12)]],8.2,3.6,{nv:24,W:LG,Z:ZL,sag:.4,up:p=>nrm([p[0]*.7,p[1]-24,p[2]*1.1-2])})}for(const s of[-1,1])for(let i=0;i<5;i++)K.c(nrm(at(s*(58+i*5),25-i*.8)),46,p=>[0,1.5+p[1]*.0,-30],p=>3.6,6.6,2.4,{j:.05});return{L:K.L,l,cap:fade(l,-5,20,.1)}};
/* 34 ควิฟ: หน้าผากยกขึ้นแล้วปัดเฉียง */
GR[34]=()=>{const K=kit(5),l=LN.man;K.s({l:a=>Math.max(l(a),mix(0,21,ss(44,60,Math.abs(a)))),V:p=>1.5+3.6*ss(18,36,p[1])+11*ss(2,24,p[2])*ss(27,37,p[1])*ss(30,14,Math.abs(p[0])),f:F.back,S:p=>p[0],rg:[.9,7]});for(let i=0;i<9;i++){const u=i/8*2-1,q=u*u,x=u*25,h=(1-q*.36),t=K.j(-1.5,1.5);K.p([[x*.9,27,29.6*(1-q*.18)],[x+1,36,39.5*(1-q*.18)],[x+4+t,27+27*h,36*(1-q*.18)],[x+8+t,26+33*h,24],[x+12+t,25+31*h,9]],7.4,3.6,{nv:15,sag:.3,up:p=>nrm([p[0]*.5,p[1]-26,p[2]-4])})}for(const d of sd(l,120,1,p=>p[1]>26&&p[2]<20)){const x=K.R();K.c(d,K.j(24,32),p=>[p[1]*.35,p[2],-p[1]],em(p=>2.4+5.4*ss(18,37,p[1])+x*1.8,4),K.j(5.4,7),3.4,{j:.2,...EK,nv:11,nu:6,x:{nb:1}})}for(const s of[-1,1])for(let i=0;i<5;i++)K.c(nrm(at(s*(56+i*8),25-i*.5)),30,p=>[0,-.1,-1],p=>3.2,6,2.2,{j:.1});return{L:K.L,l,cap:fade(l,-5,20,.08)}};
/* 23 คอมม่า: แสกข้าง หน้าม้าโค้งเข้าเหมือนลูกน้ำ */
const mop=(K,V,{a0=62,L1=60,L2=36}={})=>back(K,[[8,15,L1,30,1.1],[30,13,L1-16,a0-8,.5],[52,14,L2-6,a0,.1]],{V,w:7.8});
GR[23]=()=>{const K=kit(23),l=LN.man,V0=p=>2+5.4*ss(-4,34,p[1]),V=tp(l,V0,9);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[.8,8]});mop(K,V,{L1:66,L2:34});
 const fr=[[-13,42,20],[-10,43.5,14],[-5,44.5,8]];fr.forEach(([x,y,z],i)=>{for(let k=0;k<3;k++){const q=k*2.6;K.p([[x+q,y-1,z-q],[x+9+q,47.5-i*.4,31-i*3-q],[x+25+q*.8,39-i-k,39-i*2-q*.6],[23+i*5+q*.9,25-i-k*1.5,38.5-i*2.6-q*.8],[19+i*6+q*1.5,14.5+i-k*.6,39-i*3-q]],7,3,{nv:18,W:LG})}});
 for(let i=0;i<7;i++){const a=-(24+i*9),y=17-i*2.2;K.p([[-14,42-i*.2,19-i*3],...via([a*.8,36,6],[a,27,6.4],[a*1.04,y,4.6])],6.4,2.8,{nv:12})}
 for(let i=0;i<5;i++){const a=52+i*9;K.p([[-4,45,8-i*3],...via([a*.6,38,7],[a,25,6.6],[a+3,10-i,4.2])],7,2.8,{nv:13})}
 return{L:K.L,l,cap:solid(l)}};
/* 22 แสกกลาง */
GR[22]=()=>{const K=kit(22),l=LN.man,V0=p=>2+5*ss(-4,34,p[1]),V=tp(l,V0,9);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[.8,8]});mop(K,V,{L1:66,L2:34,a0:70});
 for(const s of[-1,1]){for(let i=0;i<8;i++){const z=24-i*4.6,a=30+i*8,y=[7,5,4,4,5,6,7,8][i]+K.j(-1.5,1.5);K.p([[s*1.2,41+i*.3,z-1],[s*(10+i),48-i*.3,z+5-i*.7],...via([s*(a*.86),34,9],[s*(a+2),20,8.6],[s*(a+7),y,6.4])],K.j(6.6,7.8),3,{nv:18,W:LG})}for(let i=0;i<4;i++){const a=60+i*8;K.p([[s*2,44,8-i*5],...via([s*a*.8,38,7],[s*a,22,7],[s*(a+3),3+i*3,4.4])],7,2.8,{nv:14})}}
 return{L:K.L,l,cap:solid(l)}};
/* 16 ทูบล็อก: ผมบนยาวคลุมหน้าผาก ข้างไถสั้น */
GR[16]=()=>{const K=kit(16),l=LN.man,V0=p=>2+6*ss(4,34,p[1]);K.s({l:a=>Math.max(l(a),mix(0,17,ss(46,64,Math.abs(a)))),V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[.8,8]});for(let r=0;r<3;r++)for(let i=0;i<[22,18,12][r];i++){const n=[22,18,12][r],a=(i+r*.4)/n*360-180,q=Math.abs(a),y=(q<50?16.5:q<110?12:8)+r*4+K.j(-2,2),b=nrm([Math.sin(a*D)*(.5-r*.16),.86,Math.cos(a*D)*(.5-r*.16)-.3]),t=at(a+K.j(-4,8),y),Ln=len(sub(t,onH(b,0)))*1.14;K.c(b,Ln,p=>sub(t,p),p=>V0(p)+.4+r*1.1,K.j(6.4,7.8),2.9,{j:.08,nv:13,k:r===2?KS:t=>ss(-.02,.45,t)})}return{L:K.L,l,cap:fade(l,-8,14,.25)}};
/* 41 ยุ่งเซอร์ */
GR[41]=()=>{const K=kit(41),l=LN.man,V0=p=>2.4+5.4*ss(-4,34,p[1]),V=tp(l,V0,7),W1=[.1,.86,-.5];K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[1,7]});for(const d of sd(l,175,2,p=>p[1]<39)){const x=K.R(),sw=K.R()<.5?1:-1,wv=K.j(4,7),f=(q,t)=>{const o=nrm(F.from(W1)(q));return add(add(o,[0,-.2,0]),mul(nrm(cross(gH(q),o)),sw*.75*Math.sin(t*wv)))};K.c(d,K.j(24,36),f,em((q,t)=>V(q)+.8+x*2.6+4.4*t*t*x,3.8),K.j(4.6,6.2),3.2,{j:.2,...EK,nv:12,n:12,nu:6,x:{nb:1}})}back(K,[[6,11,36,20,3],[20,13,34,30,2.2]],{V,w:5.6,o:{j:.25}});for(let i=0;i<11;i++){const u=i/10*2-1;K.c([u*.55,1.0,.5],K.j(33,41)-Math.abs(u)*4,(p,t)=>[u*8+10*Math.sin(t*4+i*2.1),-p[2],p[1]],p=>V0(p)+1.9,K.j(4.8,6),3,{j:.12,nv:13})}return{L:K.L,l,cap:solid(l)}};
/* 33 ผมชี้: ช่อใหญ่ปลายแหลมพุ่งออกรอบหัว */
GR[33]=()=>{const K=kit(33),l=LN.man,V0=p=>3+4.5*ss(0,34,p[1]);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[1,8]});const W0=[0,.72,.42],f=q=>add(nrm(F.from(W0)(q)),[0,.1,-.25]);
 /* ช่อแหลมไล่จากหน้าไปหลัง ปลายยกออกจากหัว ชั้นล่างลู่ลง */const Q=[];for(const[y,n,a0,Ln,up]of[[-12,7,118,23,7],[0,9,98,27,11],[14,11,74,30,14],[26,11,58,31,16],[36,8,30,30,18]])for(let i=0;i<n;i++){const a=a0+(i+.5)/n*(360-2*a0);Q.push([a+K.j(-5,5),y+K.j(-2,2),Ln,up])}for(const[a,y,Ln,up]of[[-20,37,27,19],[22,37,27,19],[0,39,28,20],[180,40,28,18],[90,40,28,18],[-90,40,28,18]])Q.push([a,y,Ln,up]);
 for(const[a,y,Ln,up]of Q){const d=nrm(at(a,y));K.c(d,Ln*K.j(.92,1.12),f,(q,t)=>3+up*Math.pow(t,1.6),K.j(8,9.6),5.4,{j:.16,k:t=>t<.01?-.4:1,n:9,nv:11,W:t=>ss(-.35,.2,t)*(1-Math.pow(ss(.16,1.02,t),1.15)),Z:t=>ss(-.3,.2,t)*(1-Math.pow(ss(.2,1.02,t),1.2)),x:{fl:.8,nb:2}})}
 for(const[x0,a,y,w]of[[-22,-50,12,7],[-14,-31,13.5,7.6],[-5,-13,15,8],[5,6,12.5,7.4],[14,24,15,8],[22,42,12,7.4]])K.p([[x0*.7,42,12],[x0,44-Math.abs(x0)*.1,26-Math.abs(x0)*.16],...via([a,28,7.6],[a*1.04,y,4])],w,3.6,{nv:13});
 for(const s of[-1,1])K.p(via([s*60,32,4],[s*66,16,7],[s*72,-4,3.6]),6.6,3,{});return{L:K.L,l,cap:solid(l)}};
/* 10 โมฮอว์กเฟด: ข้างเฟด ผมสองฝั่งปัดขึ้นมาบรรจบเป็นสันกลาง */
GR[10]=()=>{const K=kit(10),l=LN.man;const R0=p=>Math.abs(p[0]);K.s({l:a=>Math.max(l(a),mix(0,24,ss(34,52,Math.abs(a)))),V:p=>1.4+15*ss(21,3,R0(p))*ss(24,37,p[1]),f:F.back,S:p=>p[2],rg:[.8,6]});for(let r=0;r<10;r++){const z=28-r*6.2,k=1-r*.045;for(const s of[-1,1])for(let q=0;q<2;q++){const x0=q?9:21,b=onH(nrm([s*x0,36,z]),-1);K.p([b,[s*(x0-4),46+(q?4:0),z+(q?3:1)],[s*(q?4:9),52+(q?4:0)*k,z+2],[s*K.j(-1,2),(q?62:57)*k+(1-k)*42+K.j(-1,1.5),z+K.j(1,5)]],K.j(5.6,6.8),3.2,{nv:11,W:PT,up:p=>nrm([s*1,.55,.12])})}}for(let i=0;i<5;i++){const u=i/4*2-1;K.p([[u*13,29,33],[u*13,41,38-Math.abs(u)*2],[u*9,53,34],[u*4+1,61-Math.abs(u)*3,27]],6.4,3.4,{nv:11,up:p=>nrm([u*.4,.2,1])})}return{L:K.L,l,cap:fade(l,-2,25,.05)}};
/* 32 โมฮอว์ก: ข้างไถเกลี้ยง แผงกลางตั้งสูงจากหน้าผากถึงท้ายทอย */
GR[32]=()=>{const K=kit(32),l=LN.man,n=17;for(let i=0;i<n;i++){const t=i/(n-1),a=mix(47,205,t)*D,b=onH([0,Math.sin(a),Math.cos(a)],-1),g=nrm([0,Math.sin(a),Math.cos(a)]),T=[0,Math.cos(a),-Math.sin(a)],Ln=mix(t<.1?20:28,15,ss(.25,1,t));for(const s of i%2?[0]:[-1,1]){const x=s*5.4,q=[x,b[1],b[2]];K.L.push(lock([q,add(q,add(mul(g,Ln*.45),mul(T,-1.5))),add(add(q,add(mul(g,Ln*.85),mul(T,.5))),[-x*.35,0,0]),add(add(q,add(mul(g,Ln*(s?1.02:1.16)),mul(T,4))),[-x*.7,0,0])],{w:K.j(6.4,7.6),h:4.6,nu:6,nb:3,fl:s?.7:1,nv:10,sag:0,gv:.16,seed:K.R()*99,W:t=>(1-Math.pow(ss(.35,1.02,t),1.3)),Z:t=>(1-Math.pow(ss(.2,1.02,t),1.1)),up:()=>[s||.6,.02,.05]}))}}return{L:K.L,l,cap:p=>fade(l,-10,30,0)(p)*mix(.62,1,ss(17,9,Math.abs(p[0])))*ss(0,1,1)}};
/* 17 แฟลตท็อป */
GR[17]=()=>{const K=kit(17),l=LN.man;K.L.push(block({ring:y=>{const t=clamp((y-18)/32);return[mix(40.4,37.6,t),mix(35.9,34.4,t),-1.4]},y0:11,y1:50.5,r:6,cut:(x,z)=>z<0?11:11+ss(6,20,z)*8+ss(20,33,z)*ss(31,19,Math.abs(x))*6.6}));for(let i=0;i<60;i++){const a=i*2.4,r=Math.sqrt((i+.5)/60),x=Math.sin(a)*r*35,z=Math.cos(a)*r*32-1.6;K.L.push(tuft([x,49.4,z],nrm([x*.004+K.j(-.12,.12),1,K.j(-.1,.16)]),K.j(3.2,5),4.6,3.6,[0,0,0],{nu:5,nv:5,nb:2,up:()=>nrm([K.R()-.5,0,K.R()-.5+.01])}))}return{L:K.L,l,cap:fade(l,-4,20)}};
const sup2=(p,c,r,e)=>{const x=Math.abs(p[0]-c[0])/r[0],z=Math.abs(p[2]-c[2])/r[1];return((x**e+z**e)**(1/e)-1)*Math.min(...r)};
/* 4 บ๊อบประบ่าของตัวละครหญิงในเรื่อง */
GR[4]=()=>{const K=kit(44),l=LN.over,V0=p=>2.4+4.6*ss(-12,34,p[1]),V=tp(l,V0,9);const f=part(-7);K.s({l,V:V0,f,S:p=>Math.abs(az(p))*.72,rg:[.9,8]});const o={fall:1,fy:10,W:BL,Z:ZL,nv:20,k:t=>ss(-.04,.14,t)};
 for(const s of[-1,1])for(let i=0;i<10;i++){const z=25-i*6;K.c(nrm([-7+s*1.4,41,z]),(s>0?82:68)+K.j(-2,3)-(i>7?(i-7)*5:0),f,p=>V(p)+.8+K.R()*.5,K.j(7.4,9),3,{j:.04,...o})}for(let i=0;i<14;i++){const a=100+i/13*160;K.c(nrm(at(a,24)),56+K.j(-1,2),()=>[0,-1,0],p=>V(p)-.9,8.4,2.6,{j:.04,...o,nv:13,k:t=>ss(-.02,.4,t)})}for(let i=0;i<9;i++){const a=122+i/8*116;K.c(nrm([Math.sin(a*D)*.12-.07,.9,Math.cos(a*D)*.12-.5]),76+K.j(-1,2),f,p=>V(p)+.7+(i%2)*.6,8.4,3,{j:.04,...o})}
 for(const[a,y,x]of[[-30,17,-12],[-14,18,-9],[2,17,-6],[18,16,-2]])K.p([[-8,42,16],[x*1.0,45,27],...via([a*.9,30,6],[a*1.3+4,y,4.4])],7.6,2.8,{nv:13});return{L:K.L,l,ne:1,cap:solid(l)}};
/* 5 ปอยผมเด็กทารก */
GR[5]=()=>{const K=kit(5);for(const[P,w]of[[[[0,40,6],[-1,49,9],[5,54,11],[10,50,14],[8,45.5,16]],5.2],[[[-4,40,4],[-9,47,6],[-15,47,8],[-17,43,9]],4],[[[4,41,1],[7,48,0],[12,51,-1],[16,48,0]],4],[[[0,41,0],[0,48,-5],[2,51,-10]],4]])K.p(P,w,2.8,{fl:.8,up:p=>nrm([p[0]*.3,1,.2])});return{L:K.L,l:LN.man,cap:p=>.4*ss(22,41,p[1])*solid(LN.man,5)(p)}};
/* ---------- หยิก ---------- */
/* ลอนกระจาย: แกนลอนพุ่งออกแล้วปลิวตามทิศ f */
const curls=(K,ds,{f,out=7,go=8,r=3.3,tn=1.7,w=2.5,h=1.7,V=()=>3,per=9,dr=0})=>{for(const d of ds){const p=onH(d,V(onH(d,0))-1.5),g=gH(p),k=K.j(.85,1.2);let t=f(p);t=nrm(add(nrm(sub(t,mul(g,dot(t,g)))),[K.j(-.5,.5),K.j(-.3,.3),K.j(-.5,.5)]));K.L.push(coil([p,add(p,add(mul(g,out*.6*k),mul(t,go*.25*k))),add(p,add(mul(g,out*k),mul(t,go*k)))  ,add(p,add(add(mul(g,out*.72*k),mul(t,go*1.65*k)),[0,-dr,0]))],{r:r*K.j(.85,1.15),turns:tn*K.j(.9,1.15),w:w*K.j(.9,1.12),h,seed:K.R()*99,ph:K.R()*6.3,dir:K.R()<.5?1:-1,per}))}};
/* 2 หยิกสั้น ข้างเฟด */
GR[2]=()=>{const K=kit(2),l=LN.man,V0=p=>1.5+4*ss(20,36,p[1]),W=F.from([0,.95,-.3]);K.s({l:a=>Math.max(l(a),mix(0,21,ss(42,60,Math.abs(a)))),V:V0,f:F.fwd,S:p=>p[0],rg:[.6,6]});curls(K,sd(l,330,1,p=>p[1]>23),{f:p=>add(nrm(W(p)),[0,0,FR(p,30,10)*.5]),V:V0,out:5.6,go:4.6,r:3.7,tn:1.35,w:3.1,h:2,per:8});return{L:K.L,l,cap:fade(l,-6,20)}};
/* 38 หยิกฟูปานกลาง */
GR[38]=()=>{const K=kit(38),l=LN.man,V0=p=>3+6*ss(-6,34,p[1]);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[1,7]});curls(K,sd(l,215,1.5),{f:p=>add(nrm(F.from([0,.9,-.4])(p)),[0,-.35,FR(p,30,10)*.3]),V:V0,out:6.4,go:6.4,r:4.5,tn:1.4,w:3.8,h:2.4,per:8});for(const[x,y]of[[-22,24],[-13,25],[-4,24],[6,25.5],[15,24.5],[23,23]]){const q=[x,y+3,at(Math.atan2(x,34)/D,y)[2]+5];K.L.push(coil([add(q,[0,8,-5]),add(q,[0,3,1]),add(q,[1.5,-4,2]),add(q,[2,-9,.5])],{r:3.6,turns:1.8,w:2.8,h:1.9,seed:K.R()*99,ph:K.R()*6,dir:K.R()<.5?1:-1}))}return{L:K.L,l,cap:solid(l)}};
/* 11 แอฟโฟร: ก้อนฟูผิวขดเล็ก */
const lump=(p,a,f)=>a*(Math.sin(p[0]*f+1.3)*Math.sin(p[1]*f*1.1+.4)*Math.sin(p[2]*f*.93+2.1)+.5*Math.sin(p[0]*f*2.1+2)*Math.sin(p[1]*f*1.9)*Math.sin(p[2]*f*2.3+1));
const el=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=Math.hypot(x,y,z);return(k-1)*Math.min(...r)*(k>.3?1:1)};
const fuzz=(K,pf,n,test,r=2.7)=>{for(const d of fib(n,-.8)){let a=20,b=95;const o=[0,14,-4];for(let i=0;i<24;i++){const m=(a+b)/2;pf(add(o,mul(d,m)))<0?a=m:b=m}const p=add(o,mul(d,a-1));if(!test(p,d))continue;const g=nrm([0,1,2].map(k=>{const e=[0,0,0];e[k]=.5;return pf(add(p,e))-pf(sub(p,e))})),t=nrm(cross(g,nrm([K.j(-1,1),K.j(-1,1),K.j(-1,1)])));K.L.push(coil([p,add(p,add(mul(g,1.6),mul(t,1.8))),add(p,add(mul(g,2.6),mul(t,4))),add(p,add(mul(g,1.2),mul(t,6.6)))],{r:r*K.j(.85,1.15),turns:1.25,w:3,h:1.9,seed:K.R()*99,ph:K.R()*6,dir:K.R()<.5?1:-1,per:7,up0:g}))}};
GR[11]=()=>{const K=kit(11),l=line([[0,25],[34,23],[54,15],[72,6],[96,6],[112,-9],[150,-20],[180,-21]]),pf=p=>smax(el(p,[0,15.5,-5],[54,48,50])-lump(p,.9,.2),(l(az(p))-p[1])*.86+Math.max(0,H(p)-2)*.26,10);fuzz(K,pf,430,(p,d)=>H(p)>4,3.1);return{L:K.L,l:LN.man,pf,lo:[-66,-34,-66],hi:[66,76,58],cap:solid(LN.man)}};
/* 18 ไฮท็อป */
GR[18]=()=>{const K=kit(18),l=LN.man,pf=p=>{const t=clamp((p[1]-20)/40),d=smax(sup2(p,[0,0,-2],[mix(38,39,t),mix(35,36,t)],2.4),Math.abs(p[1]-38.5)-23+.002*(p[0]*p[0]+p[2]*p[2]),12);return smax(d,(19.5+ss(20,-20,p[2])*1.5-p[1]+ss(20,34,p[2])*ss(30,18,Math.abs(p[0]))*5)*.9,1.6)};fuzz(K,pf,470,p=>p[1]>21&&H(p)>2,3);return{L:K.L,l,pf,lo:[-50,14,-50],hi:[50,72,46],cap:fade(l,-4,20)}};
/* 30 ทวิสต์สั้น: เกลียวสองเส้น */
const twist=(K,C,r,w,pt)=>{let Ln=0;const c=crv(C,12);for(let i=1;i<c.length;i++)Ln+=len(sub(c[i],c[i-1]));const ph=K.R()*6.3,tn=Ln/pt;for(const q of[0,Math.PI])K.L.push(coil(C,{r,turns:tn,w,h:w*.8,ph:ph+q,seed:K.R()*99,per:5,nu:3,rk:t=>1-.45*ss(.7,1,t),W:t=>ss(-.3,.1,t)*(1-.6*ss(.8,1.02,t))}))};
GR[30]=()=>{const K=kit(30),l=LN.man,V0=p=>1+1.4*ss(10,34,p[1]);for(const d of sd(l,250,2,p=>p[1]>15)){const p=onH(d,0),g=gH(p),f=nrm(add(nrm(F.from([0,.9,-.35])(p)),[K.j(-.4,.4),-.1,K.j(-.4,.4)+FR(p,34,4)*1.3])),k=K.j(.85,1.25)*mix(.7,1,ss(12,32,p[1]));twist(K,[sub(p,mul(g,1)),add(p,mul(g,6*k)),add(p,add(mul(g,8.5*k),mul(f,6*k))),add(p,add(mul(g,6*k),mul(f,11.5*k)))],1.35,1.75,6)}return{L:K.L,l,cap:fade(l,-8,16,.25)}};
/* 37 หยิกยาว */
GR[37]=()=>{const K=kit(37),l=LN.over,V0=p=>3+5*ss(-10,34,p[1]);const f=part();K.s({l,V:V0,f,S:p=>Math.abs(az(p))*.72,rg:[1.2,8]});const go=(d,Ln,dv,r)=>{const P=trace(d,{L:Ln,f:jit(K.R,f,.08),V:p=>V0(p)+dv,n:12,fall:1,fy:8,k:t=>ss(-.1,.14,t),gap:4});K.L.push(coil(P,{r:r||3.8,turns:Ln/15,w:3,h:1.9,seed:K.R()*99,ph:K.R()*6,dir:K.R()<.5?1:-1,per:8,rk:t=>.7+.45*ss(0,.3,t)}))};
 for(const s of[-1,1])for(let i=0;i<11;i++)go(nrm([s*1.6,40,28-i*5.4]),76+K.j(-6,8),2.5+(i%2)*2);for(const s of[-1,1])for(let i=0;i<5;i++)go(nrm(at(s*(12+i*10),l(12+i*10)+2)),50+K.j(-4,6),2.4);for(let i=0;i<17;i++){const a=78+i/16*204;go(nrm(at(a,22+K.j(-4,4))),54+K.j(-6,6),2)}for(let i=0;i<8;i++){const a=120+i/7*120;go(nrm(at(a,38)),66+K.j(-4,6),5)}return{L:K.L,l,ne:1,cap:solid(l)}};
/* ---------- ถักและเดรด ---------- */
const DR={W:t=>ss(-.2,.06,t)*(1-.5*ss(.93,1.02,t)),Z:t=>ss(-.2,.06,t)*(1-.5*ss(.93,1.02,t)),fl:1,nb:3,nu:4,sag:0,gv:0,sh:.75,bump:.07};
/* 14 เดรดล็อก */
GR[14]=()=>{const K=kit(14),l=LN.over,V0=p=>1.6+2.4*ss(0,34,p[1]);const f=part(0,2);K.s({l,V:p=>V0(p)*.7,f,S:p=>Math.abs(az(p))*.72,rg:[1,7]});const go=(d,Ln,dv,o={})=>{const P=trace(d,{L:Ln,f:o.f||jit(K.R,f,.12),V:p=>V0(p)+dv,n:12,fall:1,fy:8,k:t=>ss(-.12,.12,t),gap:3.4});K.L.push(lock(P,{w:3.1*K.j(.9,1.12),h:3*K.j(.9,1.1),seed:K.R()*99,nv:15,...DR}))};
 for(let i=0;i<17;i++){const a=80+i/16*200;go(nrm(at(a,17+K.j(-3,3))),44+K.j(-4,4),1.2)}for(let i=0;i<19;i++){const a=66+i/18*228;go(nrm(at(a,30+K.j(-2,2))),56+K.j(-5,5),4)}for(const s of[-1,1])for(let i=0;i<9;i++)go(nrm([s*3,41,24-i*5.6]),64+K.j(-5,6),6.6+(i%2)*1.6);
 for(let i=0;i<6;i++){const u=i/5*2-1;go(nrm([u*9,41,18]),35+K.j(-2,4)-Math.abs(u)*2,7,{f:p=>[u*16+K.j(0,0),-p[2]-4,p[1]]})}return{L:K.L,l,ne:1,cap:solid(l)}};
/* 15 ถักแนบหัว */
GR[15]=()=>{const K=kit(15),l=LN.man;for(let i=0;i<9;i++){const u=(i-4)/4,s=Math.sign(u),q=Math.abs(u),a=s*[0,17,34,49,64][Math.abs(i-4)],b=at(a,l(a)+1.6),P=trace(nrm(b),{L:122-q*q*44,f:p=>[p[0]*-.2*ss(16,-36,p[2]),p[2]*mix(1,.55,q)+2,-p[1]*mix(1,.8,q)-8],V:()=>1.2,n:22,r0:.4,k:()=>1,mom:.3});K.L.push(...plait(P,{w:4.1,h:2.5,pitch:7.4,seed:K.R()*99,per:7,nu:3,sz:t=>ss(-.06,.06,t)*(1-.55*ss(.9,1,t))}))}for(const s of[-1,1])for(let i=0;i<2;i++){const P=trace(nrm(at(s*(72+i*2),[6,-2.5][i])),{L:46-i*4,f:p=>[0,p[2]>4&&!i?9:-2.5-i*3,-24],V:()=>1.2,n:12,r0:.4,k:()=>1,mom:.3});if(i)continue;K.L.push(...plait(P,{w:3.6,h:2.3,pitch:7,seed:K.R()*99,per:7,nu:3,sz:t=>ss(-.06,.1,t)*(1-.5*ss(.9,1,t))}))}return{L:K.L,l,cap:p=>solid(l,1.4)(p)*.62}};
/* 28 เปียสองข้าง */
GR[28]=()=>{const K=kit(28),l=LN.lady,V0=p=>1.6+2.6*ss(-10,30,p[1]);const E=s=>[s*41,-15,-19];const f=q=>{const s=q[0]>=0?1:-1;return sub(E(s),q)};K.s({l,V:V0,f,S:p=>{const s=p[0]>=0?1:-1,e=E(s),d=sub(p,e);return Math.atan2(d[1],d[2]+.01)*22},rg:[.7,6]});
 for(const s of[-1,1]){for(let i=0;i<13;i++){const t=i/12,b=t<.72?nrm([s*-.7,mix(33,41.5,ss(0,.2,t)),mix(33,-32,t/.72)]):nrm(at(s*(180-1.5),mix(20,-14,(t-.72)/.28)));const P=trace(b,{L:len(sub(onH(b,0),E(s)))*1.17,f:q=>add(sub(E(s),q),[0,0,0]),V:p=>V0(p)+.5+(i%2)*.4,n:13,k:t=>ss(-.07,.07,t)});K.L.push(lock(P,{w:6.8,h:2.6,seed:K.R()*99,nv:14,nu:6,W:t=>ss(-.3,.1,t)*(1-.5*ss(.6,1,t)),Z:t=>ss(-.2,.12,t)*(1-.5*ss(.5,1,t))}))}for(let i=0;i<4;i++){const b=nrm(at(s*(40+i*9),l(40+i*9)+1));K.c(b,len(sub(onH(b,0),E(s)))*1.12,f,p=>V0(p)+.6,6,2.4,{j:.04,k:t=>ss(-.04,.2,t)})}
 K.L.push(...plait([[s*39,-12,-18],[s*45,-21,-16],[s*45.5,-34,-6],[s*42,-46,8],[s*38,-58,21],[s*34,-72,28],[s*31,-85,29]],{w:8.2,h:5.4,pitch:14,seed:s*7+20,per:10,nu:5,up:(p,t)=>nrm([s*mix(1,.35,t),.35,mix(-.2,1,t)]),sz:t=>mix(1,.66,t)}));for(let k=0;k<5;k++){const a=k/5*6.28;K.p([[s*31,-85,29],[s*31+Math.cos(a)*3.4,-91,29.5+Math.sin(a)*2.6],[s*30.6+Math.cos(a)*2.4,-99-K.R()*3,29.5+Math.sin(a)*2]],3.6,2.4,{nv:7,nu:5,sag:0,up:()=>nrm([Math.cos(a),0,Math.sin(a)+.01])})}}
 return{L:K.L,l,cap:solid(l),x:p=>{const q=[Math.abs(p[0])-31,p[1]+84.6,p[2]-29];return Math.hypot(Math.hypot(q[0],q[2])-4.2,q[1])-1.7},xb:[[-40,-92,20],[40,-78,38]]}};
/* 29 บ็อกซ์เบรด */
GR[29]=()=>{const K=kit(29),l=LN.over,V0=p=>1.6+1.8*ss(0,34,p[1]);const f=part(0,2);K.s({l,V:p=>V0(p)*.7,f,S:p=>Math.abs(az(p))*.72,rg:[1,6]});const go=(d,Ln,dv)=>{const P=trace(d,{L:Ln,f:jit(K.R,f,.06),V:p=>V0(p)+dv,n:14,fall:1,fy:8,k:t=>ss(-.1,.1,t),gap:2.8}),pt=6.4;K.L.push(lock(P,{w:2.75,h:2.5,seed:K.R()*99,nv:Math.round(Ln/pt*3.2),nu:6,nb:2,fl:.9,sag:0,gv:0,W:t=>ss(-.2,.05,t)*(1-.35*ss(.8,1.01,t)),Z:t=>ss(-.2,.05,t)*(1-.35*ss(.8,1.01,t)),rel:(x,t,L)=>.72+.42*Math.abs(Math.sin((t*L/pt+Math.abs(x)*.38+(x>0?.5:0))*Math.PI)),sh:.4}))};
 for(let i=0;i<15;i++){const a=84+i/14*192;go(nrm(at(a,16)),70+K.j(-3,3),1)}for(let i=0;i<16;i++){const a=70+i/15*220;go(nrm(at(a,30)),84+K.j(-3,3),3.4)}for(const s of[-1,1])for(let i=0;i<9;i++)go(nrm([s*2,41,25-i*5.6]),96+K.j(-3,4),5.6+(i%2)*1.4);return{L:K.L,l,ne:1,cap:solid(l)}};
/* 31 เดรดมัดจุก */
GR[31]=()=>{const K=kit(31),l=LN.man,C=[0,48,-12],f=q=>sub(C,q),V0=()=>1.8;for(let i=0;i<24;i++){const a=i/24*360-180,b=nrm(at(a,Math.max(l(a)+1,-14)));const P=trace(b,{L:len(sub(onH(b,0),[0,41,-12]))*1.1,f:q=>sub([0,43,-12],q),V:()=>2.2,n:12,r0:.6,k:t=>ss(-.3,.1,t),mom:.2});K.L.push(lock(P,{w:3.7,h:3,seed:K.R()*99,nv:16,...DR,fl:.7}))}
 for(let i=0;i<20;i++){const a=i/20*6.283+K.R()*.2,o=i%2,r=o?17:12,y=o?55:63;const d=[Math.sin(a),0,Math.cos(a)];K.L.push(lock([add(C,mul(d,4)),add(C,add(mul(d,r*.62),[0,y-46,0])),add(C,add(mul(d,r),[0,y-49,0])),add(C,add(mul(d,r+3),[0,y-59-K.R()*5,0]))],{w:3,h:2.9,seed:K.R()*99,nv:12,...DR,up:()=>d}))}for(let i=0;i<5;i++){const a=i*1.257;K.L.push(lock([[0,50,-12],[Math.sin(a)*3,64,-12+Math.cos(a)*3],[Math.sin(a)*8,68,-12+Math.cos(a)*8],[Math.sin(a)*13,64,-12+Math.cos(a)*13]],{w:3,h:2.9,seed:K.R()*99,nv:10,...DR,up:()=>nrm([Math.sin(a),.5,Math.cos(a)])}))}
 return{L:K.L,l,cap:p=>solid(l)(p)*.85,x:p=>{const q=sub(p,[0,48,-12]);return Math.hypot(Math.hypot(q[0],q[2])-7.6,q[1])-2.4}}};
/* ---------- ยาว ---------- */
/* 12 ยาวประบ่า แสกกลาง */
GR[12]=()=>{const K=kit(5),l=LN.over,V0=p=>1.8+4.8*ss(-8,34,p[1]),f=part();K.s({l,V:V0,f,S:p=>Math.abs(az(p))*.72,rg:[.9,8]});const o={fall:1,fy:10,W:t=>ss(-.12,.1,t)*(1-Math.pow(ss(.66,1.02,t),1.7)),Z:ZL,nv:22,n:26,k:t=>ss(-.05,.09,t)};
 for(const s of[-1,1])for(let i=0;i<11;i++)K.c(nrm([s*1,40.5,28-i*5.4]),100+K.j(-4,5)-(i>7?(i-7)*3:0),f,p=>V0(p)+.8+(i%2)*.7,K.j(7.6,9.2),3.1,{j:.035,...o});for(let i=0;i<11;i++){const a=112+i/10*136;K.c(nrm([Math.sin(a*D)*.2,.88,Math.cos(a*D)*.2-.42]),86-Math.abs(i-5)*1.5+K.j(-3,3),f,p=>V0(p)+.5+(i%2)*.7,8.6,3,{j:.03,...o})}
 for(let i=0;i<13;i++){const a=98+i/12*164;K.c(nrm(at(a,14)),56+K.j(-3,4),()=>[0,-1,0],p=>V0(p)-.8,8,2.6,{j:.04,...o,nv:14,n:16,k:t=>ss(-.02,.4,t)})}return{L:K.L,l,ne:1,cap:solid(l)}};
/* 20 วูล์ฟคัต: ซอยเป็นชั้น หน้าม้าบาง ปลายสะบัด ท้ายยาว */
const flick=(K,a,y0,y1,V,w,o={})=>{const s=o.s??(a>0?1:-1),oo=o.out??7,P=via([a*.94,41,V+1],[a,Math.min(34,y0+10),V+2.4],[a,mix(y0,y1,.25),V+2],[a+s*1,mix(y0,y1,.6),V+1.4]);const e=at(a+s*3,Math.max(y1,-26),V+oo);P.push([e[0],y1,e[2]]);K.p(P,w,3,{nv:15,W:LG})};
GR[20]=()=>{const K=kit(20),l=LN.over,V0=p=>2.4+5*ss(-10,34,p[1]),V=tp(l,V0,9);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[1,7.5]});
 back(K,[[7,14,50,24,1.5],[24,15,52,46,.9],[42,16,52,60,.5]],{V,w:6.6,o:{j:.12,fall:1,fy:-6}});for(let i=0;i<15;i++){const a=108+i/14*144;K.c(nrm(at(a,8)),50+K.j(-4,6)-Math.abs(i-7)*1.1,()=>[0,-1,0],p=>V0(p)+1.2,K.j(5.6,7),2.8,{j:.1,fall:1,fy:0,W:LG,Z:ZL,nv:13,k:t=>ss(-.02,.4,t)})}
 for(const s of[-1,1])for(const[a,y0,y1,w,o]of[[60,26,-2,6.4,6],[72,28,-12,6.8,7],[84,30,-8,6.6,8.5],[97,30,-16,6.6,8.5],[110,30,-24,6.8,9]])flick(K,s*a,y0,y1,V0([0,y0-6,0])-1.6,w,{out:o});
 for(let i=0;i<9;i++){const u=i/8*2-1,a=u*50;K.p([[u*8,42.5,4],[u*24,44-Math.abs(u)*4,23-Math.abs(u)*6],...via([a,31,7],[a*1.03,20,6],[a*1.06+3,(i%2?8:12)-Math.abs(u)*4,4.4])],i%2?5.6:6.8,2.8,{nv:14})}return{L:K.L,l,ne:1,cap:solid(l)}};
/* 19 มัลเล็ต: หน้าข้างสั้น ท้ายยาว */
GR[19]=()=>{const K=kit(19),l=LN.man,V0=p=>1.4+4.4*ss(12,36,p[1])+3*ss(6,-24,p[2]),V=tp(l,V0,8),f=F.mix([F.fwd,p=>ss(-8,16,p[2])*1.2],[F.from([0,.9,-.4]),1]);K.s({l,V:V0,f,S:p=>Math.abs(az(p))*.72,rg:[.9,7]});for(const d of sd(l,150,1,p=>p[1]>22&&p[2]>-14)){const x=K.R();K.c(d,K.j(21,29)*(onH(d,0)[2]>8?.7:1),f,em(p=>V(p)+1+x*1.8,3.6),K.j(4.8,6.4),3.2,{j:.3,...EK,nv:10,nu:6,x:{nb:1}})}
 back(K,[[8,13,70,92,1.3],[28,13,70,96,.9],[48,13,64,102,.5]],{V,w:6.8,o:{fall:1,fy:-4,W:LG,Z:ZL,j:.08}});for(let i=0;i<15;i++){const a=112+i/14*136;K.c(nrm(at(a,4)),54+K.j(-4,5)-Math.abs(i-7)*1.2,()=>[0,-1,0],p=>V0(p)+1,K.j(6,7.4),2.8,{j:.08,fall:1,fy:0,W:LG,Z:ZL,nv:14,k:t=>ss(-.02,.35,t)})}
 for(let i=0;i<10;i++){const u=i/9*2-1,a=u*46;K.c([Math.sin(a*D)*.62,1.05,.42-Math.abs(u)*.1],K.j(29,34)-Math.abs(u)*3,p=>[u*10+4,-p[2],p[1]],p=>V0(p)+1.6,K.j(5.2,6.4),2.8,{j:.18,nv:11,nu:6})}
 return{L:K.L,l,cap:p=>{const a=Math.abs(az(p));return solid(l)(p)*mix(1,mix(.35,1,ss(0,20,p[1])),ss(50,62,a)*ss(118,104,a))}}};
/* เส้นผมรวบไปหาจุดมัด */
const pull=(K,l,E,n,{V=2.4,w=6.2,h=2.5,skip,y0=1,rg,ey=14.5}={})=>{const v0=p=>V*(1-.35*ss(30,8,len(sub(p,E)))),f=q=>sub(E,q),X=nrm(E),A=nrm(cross(X,[1,0,.01])),B=cross(X,A);K.s({l,V:p=>v0(p)*.9,f,S:p=>{const q=nrm(p);return Math.abs(Math.atan2(dot(q,B),dot(q,A)))*24},rg:rg||[.5,5]});for(let i=0;i<n;i++){const a=i/n*360-180;if(skip&&skip(a))continue;const b=at(a,Math.max(l(a)+y0+K.j(0,1.6),Math.abs(a)>61&&Math.abs(a)<116?ey:-37)),Ln=len(sub(b,E));if(Ln<14)continue;const P=trace(nrm(b),{L:Ln*1.16,f,V:p=>v0(p)+.55+(i%2)*.35,n:15,k:t=>ss(-.05,.16,t),mom:.25});K.L.push(lock(P,{w:w*K.j(.92,1.1),h,seed:K.R()*99,nv:15,nu:6,W:t=>ss(-.12,.2,t)*(1-.55*ss(.55,1,t)),Z:t=>ss(-.1,.2,t)*(1-.4*ss(.6,1,t))}))}};
const tie=(c,ax,R,r)=>{const X=nrm(ax);return p=>{const q=sub(p,c),h=dot(q,X),d=Math.sqrt(Math.max(0,dot(q,q)-h*h));return Math.hypot(d-R,h)-r}};
/* 40 ยาวคาดผม: เสยหลังด้วยผ้าคาด ผมยาวประบ่า */
GR[40]=()=>{const K=kit(40),l=LN.over,by=p=>p[1]*.974+p[2]*-.228,V0=p=>(1.8+3.8*ss(-10,34,p[1]))*(1-.84*Math.exp(-(((by(p)-21.5)/6.5)**2))),V=tp(l,V0,9),f=p=>nrm(add(mul([p[0]*.012,p[2],-p[1]],ss(-30,4,p[2])/38),[0,-1*ss(6,-26,p[2])-.25*ss(20,0,p[1]),-.15]));K.s({l,V:V0,f,S:p=>p[0]*1.05,rg:[1,7.5]});const o={fall:1,fy:2,W:LG,Z:ZL};
 for(let i=0;i<13;i++){const u=i/12*2-1,a=u*58;K.c(nrm(at(a,l(a)+1)),128-Math.abs(u)*20+K.j(-4,4),f,p=>V(p)+1,7.8,2.8,{j:.04,nv:24,n:28,k:KR,...o})}for(const s of[-1,1])for(let i=0;i<4;i++)K.c(nrm(at(s*(62+i*4),[15,10,4,-1][i])),74-i*4+K.j(-3,3),p=>p[2]>-8?[0,1.5-i,-20]:[0,-1,-.3],p=>V0(p)+1.6,6.8,2.5,{j:.05,nv:16,n:20,...o});for(let i=0;i<15;i++){const a=104+i/14*152;K.c(nrm(at(a,10)),54+K.j(-4,5),()=>[0,-1,0],p=>V0(p)+.6,K.j(6.8,8),2.7,{j:.06,nv:14,...o,k:t=>ss(-.02,.35,t)})}
 return{L:K.L,l,ne:1,cap:solid(l),x:p=>smax(Math.abs(H(p)-5)-1.2,Math.abs(by(p)-21.5)-4.4,2),xb:[[-52,-4,-50],[52,46,48]]}};
/* ---------- มัดผม ---------- */
/* 13 มัดจุก ข้างเฟด */
GR[13]=()=>{const K=kit(13),l=LN.man,E=[0,43,-16],e=a=>Math.max(l(a),mix(0,17,ss(46,64,Math.abs(a))));pull(K,e,E,26,{V:2.6,w:5.6});const c=[0,54,-19];K.L.push(...bun(c,11.4,[0,.92,-.3],{n:7,seed:3}));for(let i=0;i<5;i++){const a=i*1.3+.4;K.p([add(c,[Math.sin(a)*4,7,Math.cos(a)*4]),add(c,[Math.sin(a)*8,11,Math.cos(a)*8]),add(c,[Math.sin(a)*13,9.5,Math.cos(a)*13])],2.6,1.8,{nv:7,nu:4,sag:0,up:()=>[0,1,.01]})}return{L:K.L,l,cap:fade(l,-8,16,.3),x:tie([0,45.4,-16.6],[0,.95,-.3],7.4,1.9)}};
/* 27 มัดครึ่งหัว: จุกบน ผมล่างปล่อยยาว */
GR[27]=()=>{const K=kit(27),l=LN.over,E=[0,42.5,-18],e=a=>Math.max(l(a),mix(0,15,ss(40,66,Math.abs(a))));K.s({l,V:p=>2.6,f:()=>[0,-1,0],S:p=>Math.abs(az(p))*.72,rg:[.8,7.5]});for(let r=0;r<2;r++)for(let i=0;i<17-r;i++){const a=70+(i+r*.5)/16*220;K.c(nrm(at(a,r?18:8)),(r?64:52)+K.j(-4,5),()=>[0,-1,0],p=>2.6+r*1.4,K.j(6.6,8),2.8,{j:.06,fall:1,fy:4,W:LG,Z:ZL,nv:16,k:t=>ss(-.02,.3,t)})}pull(K,e,E,28,{V:4.4,w:5.8});const c=[0,53.5,-22];K.L.push(...bun(c,12,[0,.9,-.36],{n:7,seed:5}));for(const s of[-1,1])K.p(via([s*52,18,2.5],[s*60,8,5.4],[s*63,-8,5],[s*62,-22,3.4]),4.4,2.2,{nv:12,W:LG});return{L:K.L,l,ne:1,cap:solid(l),x:tie([0,45,-19],[0,.93,-.33],7.6,1.9)}};
/* 26 หางม้า */
GR[26]=()=>{const K=kit(26),l=LN.lady,E=[0,24,-41];pull(K,l,E,30,{V:3,w:6});for(let i=0;i<19;i++){const a=i/19*6.283*3,c=Math.cos(a),s=Math.sin(a),k=i<10?1:i<16?.6:.2;K.p([[c*3,25+s*3,-41],[c*7*k,25.5+s*6*k,-51],[c*10.5*k,14+s*6*k,-59-s*5*k],[c*10.5*k,-8,-60-s*7*k],[c*8.5*k,-30,-56-s*6*k],[c*3.6*k+K.j(-1,1),-49-K.j(0,8),-51-s*3*k]],7,3.6,{nv:18,W:t=>ss(-.5,.15,t)*(1-Math.pow(ss(.6,1.02,t),1.6)),Z:ZL,sag:0,up:(p,t)=>nrm([c,s*mix(1,.15,ss(.1,.45,t))+.02,-s*mix(.1,1,ss(.1,.45,t))-.02])})}return{L:K.L,l,cap:solid(l),x:tie([0,25,-46],[0,.1,-1],6.6,2.5),xb:[[-14,10,-56],[14,40,-36]]}};
/* 39 มัดต่ำ */
GR[39]=()=>{const K=kit(39),l=LN.over,E=[0,-2,-41];pull(K,l,E,32,{V:3.4,w:6.2,ey:-37});K.L.push(...bun([0,-1,-50],12.6,[0,.05,-1],{n:7,seed:8}));for(const s of[-1,1])K.p(via([s*46,22,2.4],[s*56,12,5],[s*62,-2,5.2],[s*63,-15,3.6]),3.6,2,{nv:12,W:LG});return{L:K.L,l,ne:1,cap:solid(l),x:tie([0,-1.4,-41.6],[0,.05,-1],8.4,2),xb:[[-16,-16,-50],[16,14,-34]]}};
/* 42 จุกคู่ */
GR[42]=()=>{const K=kit(42),l=LN.lady;const f=q=>sub([q[0]>=0?27:-27,33,-8],q);K.s({l,V:()=>2.4,f,S:p=>{const s=p[0]>=0?1:-1,q=sub(p,[s*27,33,-8]);return Math.atan2(q[2],q[1]*.7+s*q[0]*.7)*20},rg:[.5,5]});for(const s of[-1,1]){const E=[s*27,33,-8];for(let i=0;i<20;i++){const t=i/20;let b;if(t<.5){const u=t/.5;b=u<.62?[s*.9,mix(34,41.5,ss(0,.3,u)),mix(33,-32,u/.62)]:at(s*178.5,mix(22,-20,(u-.62)/.38))}else{const a=mix(8,168,(t-.5)/.5);b=at(s*a,l(a)+1.2)}const Ln=len(sub(b,E));if(Ln<11)continue;const P=trace(nrm(b),{L:Ln*1.14,f:q=>sub(E,q),V:p=>2.7+(i%2)*.4,n:13,k:t=>ss(-.06,.1,t),mom:.2});K.L.push(lock(P,{w:6,h:2.4,seed:K.R()*99,nv:13,nu:6,W:t=>ss(-.25,.14,t)*(1-.55*ss(.55,1,t)),Z:t=>ss(-.2,.14,t)*(1-.4*ss(.6,1,t))}))}K.L.push(...bun([s*33,46,-9],13,[s*.62,.78,-.06],{n:7,seed:11+s}))}for(const s of[-1,1])K.p(via([s*44,22,2.2],[s*54,12,4.8],[s*60,-1,5],[s*61,-13,3.4]),3.6,2,{nv:12,W:LG});return{L:K.L,l,cap:solid(l),x:p=>{const s=p[0]>=0?1:-1;return tie([s*27.6,36.6,-8.4],[s*.62,.78,-.06],8.4,2)(p)}}};
/* ---------- สั้น ชุดที่สอง ---------- */
/* แปรงผมสั้นตั้งบนหัว: ทิศ up ยาว Ln(p) ทุกจุดในเขต r */
const brush=(K,l,n,r,up,Ln,w=3,o={})=>{for(const d of sd(l,n,.5,r)){const p=onH(d,0),g=gH(p),u=up(p);K.L.push(tuft(p,nrm(add(g,add(u,[K.j(-.2,.2),K.j(-.1,.1),K.j(-.2,.2)]))),Ln(p)*K.j(.85,1.15),w*K.j(.88,1.14),w*.78,mul(u,Ln(p)*.35),{nv:6,nu:5,nb:2,...o}))}};
const top=(l,y,a0=42,a1=60,y0=0)=>a=>Math.max(l(a),mix(y0,y,ss(a0,a1,Math.abs(a))));
/* ช่อหลังกระหม่อม ปิดรอยต่อของผมบนที่ปัดไปทางเดียว  yE ขอบล่าง v ความหนา */
const crown=(K,yE,v,a0=96,a1=264,n=12)=>{for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){const a=mix(a0,a1,(i+r*.5)/(n-1)),q=1-r*.12;K.p(via([a*.98,40.8,v*q],[a,36,v*q],[a,(yE+36)/2,v*.9*q],[a,yE+(r?5:0)+K.j(-1,1),1.1+r]),7.4,2.6,{nv:12,W:t=>ss(-.35,.2,t)*(1-Math.pow(ss(.62,1.04,t),1.9))})}};
/* 43 ขาวสามด้าน: ข้างและหลังขาวเกลี้ยง บนเกรียน */
GR[43]=()=>{const K=kit(43),l=LN.man;K.s({l:top(l,29,36,54),V:p=>.7+2.6*ss(28,38,p[1]),f:F.fwd,S:p=>p[0],rg:[.3,4],edge:12});brush(K,l,1500,p=>p[1]>28.6-ss(42,20,Math.abs(az(p)))*2,p=>[0,.3,.5*ss(-10,30,p[2])],p=>(2.6+2.4*FR(p,32,8))*mix(.55,1,ss(28,35,p[1])),2.5,{nv:4,nu:4,nb:1});return{L:K.L,l,cap:fade(l,14,30,0)}};
/* 44 ครูว์คัต: สั้นตั้งไล่ระดับ หน้ายาวกว่าหลัง ข้างซอยสั้น */
GR[44]=()=>{const K=kit(45),l=LN.man;K.s({l:top(l,20,44,62),V:p=>1+4*ss(20,38,p[1]),f:F.fwd,S:p=>p[0],rg:[.6,5],edge:14});brush(K,l,900,p=>p[1]>19.5,p=>[.2,.45*ss(20,34,p[1]),.7*ss(-20,26,p[2])],p=>(4.4+5.4*FR(p,32,2)*ss(24,32,p[1])+1.4*ss(24,36,p[1]))*mix(.5,1,ss(19,29,p[1])),3.5,{nv:6,nu:5,nb:1,W:t=>ss(-.7,.1,t)*(1-Math.pow(ss(.4,1.03,t),1.5))});return{L:K.L,l,cap:fade(l,-12,16,.42)}};
/* 45 ซีซาร์: หวีไปข้างหน้าทั้งหัว หน้าม้าสั้นตัดตรง */
GR[45]=()=>{const K=kit(47),l=LN.man,V0=p=>1.2+3.2*ss(-4,34,p[1]),V=tp(l,V0,8),f=p=>nrm(add(mul(nrm([0,-p[2]-6,p[1]]),1),[0,-.35*ss(24,0,p[1]),0]));K.s({l:top(l,10,46,66),V:p=>V0(p)*.9,f,S:p=>p[0]*.8+p[1]*.25*Math.sign(p[0]),rg:[.6,6],edge:14});
 for(const d of sd(l,560,1.5,p=>p[1]>17&&p[2]<24)){const x=K.R();K.c(d,K.j(13,18),f,em(p=>(V(p)+.5+x*.9)*mix(.7,1,ss(16,28,p[1])),2.8),K.j(3.2,4.4),1.8,{j:.2,...EK,nv:7,nu:4,x:{nb:1}})}
 for(let r=0;r<2;r++)for(let i=0;i<19-r;i++){const u=(i+r*.5)/18*2-1,a=u*49,q=u*u;K.p(via([a*.92,37-q*3,3.2+r*.8],[a*.97,30-q*3,4.6+r*.9],[a,24-q*2,4.8+r*.9],[a*1.01,18.2+r*1.6+K.j(-.5,.5)-q*1.2,3.8+r*.7]),4.7,2.2,{nv:9,nu:5,nb:1,W:t=>ss(-.3,.2,t)*(1-Math.pow(ss(.8,1.05,t),2.2)),Z:t=>1-.3*t})}
 return{L:K.L,l,cap:fade(l,-22,4,.55)}};
/* 46 ไอวี่ลีก: สั้นแสกข้าง ปัดเรียบ ข้างไล่สั้น */
GR[46]=()=>{const K=kit(46),l=LN.man,px=-20,V0=p=>1.2+5*ss(16,38,p[1])*ss(px-5,px+9,p[0])+1.2*ss(20,38,p[1]),f=p=>p[0]>px?nrm([p[1]+4,-p[0]-4,-5+12*ss(6,30,p[2])*ss(10,-20,p[0])]):nrm([-p[1]*.6,-24,-8]);K.s({l:top(l,17,46,64),V:V0,f,S:p=>p[2]+p[0]*.12,rg:[.6,6],edge:14});crown(K,18.5,4.2,120,243,9);
 for(let r=0;r<2;r++)for(let i=0;i<13;i++){const z=27-i*4.7,x=px+1+r*17+K.j(-1,1);K.c(nrm([x,39,z]),(r?30:40)+K.j(-3,3)-Math.max(0,i-9)*3,f,p=>V0(p)+.8+r*.8+(i<3?1.6:0),6.6,2.8,{j:.07,nv:13,k:r?t=>ss(-.02,.4,t):KR,W:LG})}
 for(let i=0;i<8;i++){const u=i/7,a=mix(-30,42,u);K.p([...via([a,l(a)+.2,.2],[a+3,31.5,3.6]),[43*Math.sin((a+16)*D)*.86+2,42.4-u*4,22-u*3],[43*Math.sin((a+32)*D)*.8+6,45-u*7,9-u*3],[43*Math.sin((a+46)*D)*.8+9,42.4-u*9,0-u*3]],6.4,2.4,{nv:13,W:t=>ss(-.5,.1,t)*(1-Math.pow(ss(.6,1.02,t),1.7)),Z:t=>ss(-.25,.3,t)*(1-.6*ss(.5,1,t))})}
 return{L:K.L,l,cap:fade(l,-12,15,.4)}};
/* 47 เวฟ 360: คลื่นรอบกระหม่อม */
GR[47]=()=>{const K=kit(48),l=LN.man,C0=nrm([0,.84,-.54]),S=p=>Math.acos(clamp(dot(nrm(p),C0),-1,1))*43;K.s({l:top(l,13,40,72),V:p=>.9+1.5*ss(12,28,p[1]),f:F.fwd,S,rg:[2.5,6.4],wv:1,m:130,n:120,edge:13});return{L:K.L,l,cap:fade(l,-6,15,.12)}};
/* 48 ลายสายฟ้า: เกรียนตั้งด้านบน ข้างกันเป็นสายฟ้า */
GR[48]=()=>{const K=kit(49),l=LN.man,k=[];K.s({l:top(l,27,40,58),V:p=>.9+3.2*ss(26,38,p[1]),f:F.fwd,S:p=>p[0],rg:[.4,4.5],edge:13});brush(K,l,1050,p=>p[1]>26.4,p=>[-.1,.4,.6*ss(-10,28,p[2])],p=>(3.8+3.8*FR(p,32,6))*mix(.55,1,ss(26,33,p[1])),3,{nv:5,nu:4,nb:1});
 for(const s of[-1,1]){const Z=[[54,25.5],[84,15.5],[70,14],[112,1]];for(let q=0;q<3;q++){const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push(at(s*mix(Z[q][0],Z[q+1][0],t),mix(Z[q][1],Z[q+1][1],t),.6))}k.push(lock(P,{w:q===1?1.5:2.1,h:.45,nu:4,nv:12,nb:1,sag:0,gv:0,W:t=>q===0?ss(-.05,.5,t)*1.05:q===2?1.05*(1-ss(.35,1.04,t)):1,Z:()=>1}))}}
 return{L:K.L,l,cap:p=>fade(l,-12,8,.3)(p)*.97,sk:k}};
/* 49 หน้าม้าเฉียงสั้น: ผมบนซอยไปข้างหน้า หน้าม้าไล่จากสั้นไปยาว */
GR[49]=()=>{const K=kit(50),l=LN.man,V=p=>1.2+5.4*ss(18,37,p[1]),f=q=>nrm([q[1]*.45+4,-q[0]*.4-q[2]*.8,q[1]*.8]);K.s({l:top(l,21,42,60),V,f,S:p=>p[0]-p[2]*.4,rg:[.8,6]});
 for(const d of sd(l,230,1,p=>p[1]>22&&p[2]<22)){const x=K.R();const bk=ss(4,-20,onH(d,0)[2]);K.c(d,mix(K.j(22,30),K.j(13,17),bk),f,em(p=>(V(p)+1+x*2.2*(1-bk*.6))*mix(1,.62,bk),3.8),K.j(5,6.8)*mix(1,.72,bk),mix(3.4,2.2,bk),{j:.24,...EK,nv:10,nu:6,x:{nb:1}})}
 for(let r=0;r<2;r++)for(let i=0;i<11;i++){const u=i/10,a=mix(-44,47,u),y=mix(23.5,7.5,Math.pow(u,1.15))+r*3+K.j(-1,1);K.p([[Math.sin((a-26)*D)*30-3,42.5+r,14-u*4],[Math.sin((a-15)*D)*38,40+r,27.5-Math.abs(a-6)*.13],...via([a-4,31,5.6+r],[a,Math.max(y+7,22),5.4+r],[a+3,y,3.8+r*.6])],K.j(5.8,7),3,{nv:13})}
 return{L:K.L,l,cap:fade(l,-4,22)}};
/* 50 เบิร์สเฟด: ผมกลางหัวยาวถึงท้ายทอย รอบหูเฟดเป็นวง */
GR[50]=()=>{const K=kit(51),l=LN.man,wd=p=>mix(27,24,ss(10,-30,p[2])),in_=p=>Math.abs(p[0])-wd(p);K.s({l:a=>{const q=Math.abs(a);return q<130?Math.max(l(a),mix(0,26,ss(34,50,q))):Math.max(l(a),mix(26,-22,ss(122,146,q)))},V:p=>1+5*ss(4,-6,in_(p)),f:F.back,S:p=>p[0],rg:[.8,6]});
 for(const d of sd(l,700,1,p=>in_(p)<1)){const p=onH(d,0),g=gH(p),b=ss(20,-28,p[1]);if(p[2]>0&&p[1]<27)continue;const u=nrm([-p[0]*.02+K.j(-.22,.22),mix(.35,-1,b),mix(.75,-.45,ss(30,-22,p[2]))]),Ln=mix(9+3.4*FR(p,30,6),8,b)*K.j(.86,1.14);K.L.push(tuft(p,nrm(add(g,mul(u,mix(.9,1.5,b)))),Ln,5*K.j(.88,1.12),3.8,mul(u,Ln*mix(.75,1,b)),{nv:7,nu:6,nb:1,W:t=>ss(-.7,.1,t)*(1-Math.pow(ss(.5,1.04,t),2.1)),Z:t=>1-.7*ss(.3,1,t)}))}
 const ear=[Math.sin(86*D)*42,3,Math.cos(86*D)*37];return{L:K.L,l,cap:p=>solid(l,1.5)(p)*Math.pow(ss(14,34,len(sub([Math.abs(p[0]),p[1],p[2]],ear))),1.25)}};
/* ---------- เซ็ตทรง ชุดที่สอง ---------- */
/* 51 เสยหลังเฟด */
GR[51]=()=>{const K=kit(52),l=LN.man,V=p=>1.4+6.2*ss(22,37,p[1]),f=p=>[p[0]*-.12,p[2]+3,-p[1]-4];K.s({l:top(l,25,40,58),V,f,S:p=>p[0]*1.1,rg:[1,8]});for(let r=0;r<2;r++)for(let i=0;i<10-r;i++){const u=(i+r*.5)/9*2-1,a=u*46;K.c(nrm(at(a,l(a)+.4+r*8)),(r?66:86)-u*u*16+K.j(-3,3),f,(p,t)=>V(p)+1+r*.9+3.2*ss(0,.12,t)*ss(.42,.14,t)*(1-u*u*.6),8.4-r,3.2,{j:.035,W:LG,nv:21,k:KR})}return{L:K.L,l,cap:fade(l,-2,24,.02)}};
/* 52 แสกเส้นคม: กันเส้นแสกเห็นหนังหัว ปัดข้างมีวอลลุ่ม */
GR[52]=()=>{const K=kit(53),l=LN.man,px=-23,V0=p=>1.6+7*ss(16,38,p[1])*ss(px-1,px+13,p[0]),f=p=>nrm([p[1]+7,-p[0]-6,-9+6*ss(10,30,p[2])]);K.s({l:a=>a<0?Math.max(l(a),mix(0,34,ss(32,44,-a))):top(l,18,46,64)(a),V:V0,f,S:p=>p[2]*1.05-p[0]*.1,rg:[.8,8],edge:13});crown(K,20,5.2,118,243,9);
 for(let i=0;i<12;i++){const z=27.5-i*4.8;K.c(nrm([px+2.4,36.5,z]),56-Math.max(0,i-7)*5+K.j(-2,3),f,(p,t)=>V0(p)+1.2+(i<4?(4-i)*1.1:0)*ss(0,.25,t)*ss(1,.4,t),8.2,3.6,{j:.04,nv:17,k:KR,W:LG,x:{fl:.7}})}
 for(let i=0;i<8;i++){const u=i/7,a=mix(-31,33,u);K.p([...via([a,l(a)+.3,.3],[a+2,31.5,5.4]),[Math.sin((a+18)*D)*36+3,46.4-u*3,28-u*5],[Math.sin((a+36)*D)*36+7,46-u*7,17-u*5],...via([mix(40,74,u),mix(38,27,u),7],[mix(56,84,u),mix(31,19,u),4.6])],7,3,{nv:15,W:LG})}
 const P=[];for(let i=0;i<=14;i++){const z=mix(23,-22,i/14),q=onH(nrm([px-.6,34.6,z]),0);P.push(add(q,mul(gH(q),.6)))}
 return{L:K.L,l,cap:p=>fade(l,-4,24,.05)(p),sk:[lock(P,{w:1.7,h:.5,nu:4,nv:20,nb:1,sag:0,gv:0,W:t=>ss(-.03,.08,t)*ss(1.03,.85,t),Z:()=>1})]}};
/* 53 โบลว์เอาท์: เป่าขึ้นไปข้างหลัง ปลายฟุ้ง */
GR[53]=()=>{const K=kit(54),l=LN.man,V0=p=>1.6+7*ss(16,37,p[1]);K.s({l:top(l,15,46,66),V:V0,f:F.back,S:p=>p[0],rg:[1,8],edge:13});
 /* ชั้นข้าง: หวีขึ้นแนบหัวแล้วสะบัดไปหลัง */
 for(const s of[-1,1])for(let r=0;r<2;r++)for(let i=0;i<7;i++){const a=s*(46+i*15+r*7),y=17+r*7-ss(90,140,Math.abs(a))*2;K.p([...via([a,y,.4],[a+s*3,y+6,3.6],[a+s*7,y+12,7.2])  ,add(at(a+s*13,Math.min(38,y+16)),mul(nrm([s*.8,.5,-.5]),10+r*2+K.j(-1,1.5)))],7.2,3.4,{nv:11,W:t=>ss(-.45,.12,t)*(1-Math.pow(ss(.42,1.03,t),1.5))})}
 /* แผงหน้าและกลาง ปลายแยกเป็นพุ่ม */
 for(let r=0;r<5;r++)for(let i=0;i<[8,8,8,7,6][r];i++){const n=[8,8,8,7,6][r],u=i/(n-1)*2-1,q=u*u,x=u*[25,28,29,27,22][r],b=r<1?at(u*41,l(u*41)+.5):onH(nrm([x,38,[14,2,-12,-25][r-1]]),-1),h=[24,22,19,15,11][r]*(1-q*.3),k=[14,17,18,17,15][r];
  K.p([b,add(b,[u*2.5,h*.45,r<1?6*(1-q*.4):0]),add(b,[u*5+K.j(-1,1),h*.86,r<1?1:-k*.42]),add(b,[u*8+K.j(-2.5,2.5),h*1.04+K.j(-1.5,2.5),-k*(r<1?.75:1)])],K.j(7,8.4),4.4,{nv:12,W:t=>ss(-.4,.12,t)*(1-Math.pow(ss(.38,1.03,t),1.35)),Z:t=>1-.75*ss(.4,1,t),sag:.5,up:p=>nrm([p[0]*.7,p[1]-22,p[2]+(r<1?6:-4)])})}
 return{L:K.L,l,cap:fade(l,-10,17,.3)}};
/* 54 เวฟเกาหลี: ลอนใหญ่นุ่ม คลุมหน้าผาก */
GR[54]=()=>{const K=kit(55),l=LN.man,V0=p=>2.4+5.6*ss(-4,34,p[1]),V=tp(l,V0,8);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[1.1,9]});const wave=(P,sd0,w=7.6,r=2.5)=>{let Ln=0;for(let i=1;i<P.length;i++)Ln+=len(sub(P[i],P[i-1]));K.L.push(coil(P,{r,turns:Ln/33,w,h:3.4,seed:K.R()*99,ph:sd0,dir:K.R()<.5?1:-1,per:13,nu:6,rk:t=>.35+.75*ss(.05,.5,t),W:t=>ss(-.2,.15,t)*(1-Math.pow(ss(.7,1.04,t),1.8))}))};
 const go=(d,Ln,dv,f=dn())=>wave(trace(d,{L:Ln,f:jit(K.R,f,.14),V:p=>V(p)+dv,n:11,k:t=>ss(-.05,.3,t)}),K.R()*6.3);
 for(const[th,n,Ln,a0,dv]of[[52,17,30,64,1.2],[34,15,40,54,2.4],[14,12,50,40,3.6]])for(let i=0;i<n;i++){const a=a0+(i+.5)/n*(360-2*a0),d=Math.sin(th*D),y=Math.cos(th*D);go(nrm([Math.sin(a*D)*d,y,Math.cos(a*D)*d-.45*y]),Ln+K.j(-4,4),dv)}
 for(let r=0;r<2;r++)for(let i=0;i<9-r;i++){const u=(i+r*.5)/8*2-1,a=u*50;wave([[u*7,44.5+r*1.6,0],[u*17,46.5+r*1.4-Math.abs(u)*2,18],...via([a*.9,33,7+r],[a,24,6.8+r],[a*1.05+K.j(-3,3),13.5+r*2.5+K.j(-1.5,1.5)-Math.abs(u)*3,5])],K.R()*6.3,7,2.4)}
 return{L:K.L,l,cap:solid(l)}};
/* 55 หน้าม้าซีทรู: ผมนุ่มลงมาปิดหน้าผาก เว้นช่องเห็นผิว */
GR[55]=()=>{const K=kit(56),l=LN.man,V0=p=>2+5.4*ss(-4,34,p[1]),V=tp(l,V0,9);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[.8,8]});mop(K,V,{L1:66,L2:36,a0:58});
 for(let i=0;i<13;i++){const u=i/12*2-1,a=u*46;K.p([[u*6,45.4,2],[u*17,47-Math.abs(u)*2.4,18],...via([a*.92,35,7],[a,28.5,6.4],[a,25+K.j(-1,1),4.4])],6.6,2.8,{nv:12,W:LG})}
 for(let i=0;i<7;i++){const u=i/6*2-1,a=u*33+K.j(-2,2),y=6.5+Math.abs(u)*3+K.j(-1.8,1.8);K.p(via([a*.94,33,6],[a*.98,25,7],[a+u*1.4,16,6.6],[a+u*4+K.j(-2,2),y,4.6]),K.j(1.7,2.4),1.4,{nv:13,nu:5,nb:1})}
 for(const s of[-1,1])for(let i=0;i<4;i++){const a=s*(42+i*6);K.p([[s*9,46,10-i*3],...via([a*.86,35,7.4],[a,21,7],[a+s*4,[4,1,3,6][i],4.6])],6.4,2.8,{nv:14,W:LG})}
 return{L:K.L,l,cap:solid(l)}};
/* 56 หน้าม้าเฉียงยาว: แสกซ้าย หน้าม้ายาวกวาดผ่านคิ้ว */
GR[56]=()=>{const K=kit(57),l=LN.man,V0=p=>2+5.6*ss(-4,34,p[1]),V=tp(l,V0,9);K.s({l,V:V0,f:dn(),S:p=>Math.abs(az(p))*.72,rg:[.8,8]});mop(K,V,{L1:68,L2:38,a0:64});
 for(let r=0;r<2;r++)for(let i=0;i<8;i++){const u=i/7,ae=mix(16,66,u),ye=mix(7,-9,Math.pow(u,.8))+r*2.5+K.j(-1,1);K.p([[-17,41.5+r,22-u*22],[mix(-7,-4,u),47.4+r-u*.6,mix(27,8,u)],...via([mix(-6,30,u),35.5,8+r],[mix(2,47,u),24,8+r],[ae*.86,mix(14,5,u),7.4+r*.6],[ae,ye,4.8])],7.6,3.1,{nv:19,W:LG})}
 for(let i=0;i<7;i++){const u=i/6,a=-mix(26,74,u);K.p([[-18,42,18-u*18],...via([a*.86,36,6.2],[a,24,6.6],[a*1.03,mix(16,1,u),4.4])],6.8,2.8,{nv:13,W:LG})}
 return{L:K.L,l,cap:solid(l)}};
/* 57 โบรโฟลว์: ยาวปานกลางเสยหลัง ทัดหู ปลายสะบัดที่ท้ายทอย */
GR[57]=()=>{const K=kit(58),l=LN.man,V0=p=>1.8+6.4*ss(-10,36,p[1]);K.s({l,V:V0,f:F.back,S:p=>p[2]>-8?p[0]*1.05+p[1]*.15*Math.sign(p[0]):Math.abs(az(p))*.72*Math.sign(p[0]),rg:[1,8],edge:12});
 for(let r=0;r<3;r++)for(let i=0;i<13-r;i++){const n=12-r,u=i/n*2-1,s=Math.sign(u)||1,q=Math.abs(u),a=u*58,ab=s*(180-q*52),lf=r*.9,x=u*mix(29,33,q),E=[at(ab,15,7.4+lf),at(ab,-4,7+lf*.8),at(ab,-19,5.6+lf*.7)],y0=l(a)+.4+r*(q>.75?4:11),e=E[2],d=nrm([e[0],0,e[2]]);
  K.p([at(a,Math.min(38,y0),r?5.6-q*1.4:.5),add(at(a,Math.min(40.5,y0+8)),mul(nrm([u*.4,.55,r?.3:1]),6.4+lf-q*1.6)),add(onH(nrm([x,41-q*9,8]),0),[u*2.4,8.6+lf-q*3,0]),add(onH(nrm([x*1.02,38-q*10,-16]),0),[u*3.4,6.4+lf-q*2.6,-3.6]),...E,add(e,add(mul(d,1.6),[0,-8-r*-1.5,0])),add(e,add(mul(d,8+K.j(-1,1.6)),[0,-13+r*2.2+K.j(-1,1),0]))],8-r*.5,3.2,{nv:28,W:t=>ss(r?-.01:-.06,r?.26:.12,t)*(1-Math.pow(ss(.8,1.02,t),1.7)),Z:ZL})}
 /* ผมข้างทัดหลังหู */
 for(const s of[-1,1])for(let i=0;i<4;i++){const P=via([s*(62+i*2.8),[14,8.5,3.5,-1.5][i],1],[s*84,[22,19,16.6,15.2][i],4.8],[s*106,[14,11,8,5.5][i],5],[s*(120+i*3),[-4,-7,-9,-11][i],5.6],[s*(127+i*4),-19-i,5.2]),e=P[4],d=nrm([e[0],0,e[2]]);P.push(add(e,add(mul(d,2),[0,-7,0])),add(e,add(mul(d,8),[0,-11.5,0])));K.p(P,6.8,2.8,{nv:20,W:t=>ss(-.06,.14,t)*(1-Math.pow(ss(.78,1.02,t),1.7))})}
 return{L:K.L,l,ne:1,cap:solid(l)}};
/* 58 ปอมป์ปัดข้าง: ยกหน้าสูงแล้วม้วนไปด้านข้าง */
GR[58]=()=>{const K=kit(59),l=LN.man,px=-24;K.s({l:a=>a<0?Math.max(l(a),mix(0,30,ss(34,50,-a))):top(l,19,46,62)(a),V:p=>1.6+6*ss(18,37,p[1])*ss(px,px+14,p[0]),f:p=>nrm([p[1],-p[0]-4,-14]),S:p=>p[2]+p[0]*.3,rg:[1,8],edge:13});crown(K,20,6,116,246,9);
 for(let i=0;i<10;i++){const u=i/9,z0=mix(29.5,-14,u),x0=px+mix(0,1.5,u),h=mix(19,10,u),q=K.j(-1,1);const b=u<.12?at(-36,l(-36)+.6):onH(nrm([x0,35,z0]),0);K.p([b,add(b,[2,h*.55,mix(9,1,u)]),[mix(-7,-5,u)+q,46+h*.68,mix(38,-12,u)],[14+q,mix(60,52,u),mix(33,-14,u)],[mix(32,30,u),mix(50,44,u),mix(23,-17,u)],[mix(42,40,u),mix(33,30,u),mix(10,-20,u)],[mix(42.5,41,u),mix(21,20,u),mix(-1,-22,u)]],8.6,4,{nv:22,W:LG,Z:ZL,sag:.4,up:p=>nrm([p[0]*.8+4,p[1]-22,p[2]*.6])})}
 for(let i=0;i<6;i++){const u=i/5,a=mix(-30,34,u);K.p([...via([a,l(a)+.3,.4]),add(at(a,31),[2,2,8.5-u*2]),[Math.sin((a+14)*D)*37+4,54-u*6,39-u*7],[Math.sin((a+30)*D)*38+9,56-u*11,29-u*9],[Math.sin((a+48)*D)*39+11,47-u*13,17-u*9]],8,3.8,{nv:15,W:LG,Z:ZL,up:p=>nrm([p[0]*.5,p[1]-24,p[2]])})}
 return{L:K.L,l,cap:fade(l,-4,22,.06)}};
/* ---------- หนวดเคราแบบช่อ (ระดับ 4 หนา 5 ยาว) ---------- */
export const beardL=(t,l,REG,BT)=>{const K=kit(60+t*3+l),V0=l>4?3.9:3.1;const has=k=>BT[t].includes(k),inR=(k,p)=>-REG[k](p);
 if(has('g')||has('f')){const ds=[];for(const d of fib(1500,-.98)){const p=onH(d,0);if(p[2]<-6&&!has('f'))continue;let m=-9;for(const k of['g','f'])if(has(k))m=Math.max(m,inR(k,p));if(m<.8||p[1]>6)continue;ds.push([d,p,m])}
  const st=has('f')?2.2:1;ds.filter(([d,p,m])=>p[1]<(l>4?-24:-27)&&(has('f')||p[2]>12&&Math.abs(p[0])<12.5)).filter((_,i)=>i%Math.round(st)===0).forEach(([d,p,m])=>{const fr=ss(34,6,Math.abs(p[0])),Ln=(l>4?mix(9,25,fr):mix(6,9.5,fr))*K.j(.82,1.15);
   K.c(d,Ln,q=>[-q[0]*(l>4?.03:.012),-1,.12],(q,u)=>V0*Math.min(1,.5+m*.1)+.5,K.j(2.7,3.6),2.1,{j:.12,fall:1,fy:-20,gap:l>4?1.4:.8,k:u=>ss(-.3,.3,u),nv:l>4?10:7,n:9,nu:5,x:{nb:1}})})}
 if(has('m')){const r=l>4?1.25:1;for(const s of[-1,1])for(let i=0;i<7;i++){const x0=s*(.6+i*1.5),y0=-11.6-i*.18-(i%2)*1.1,x1=s*(9.5+i*1.35+(l>4?1.8:0)),y1=-18.2-(i%3)*.9+i*.25-(l>4?2.2:0)*ss(2,6,i),mx=(x0+x1)/2,my=mix(y0,y1,.36)+.5;const at2=(x,y,o)=>{const p=onH(nrm([x,y,Math.sqrt(Math.max(1,36.5*36.5*(1-(x/43)**2-(y/39)**2)))]),0);return add([x,y,p[2]],mul(gH(p),o))};K.p([at2(x0,y0,.4),at2(mx,my,2.1*r),at2(x1,y1,1.1*r)],3*r,1.9*r,{nv:8,nu:5,nb:1,W:t=>ss(-.3,.25,t)*(1-Math.pow(ss(.4,1.03,t),1.4))})}}
 return K.L};
export const beardUV=m=>({...m,U:m.P.map(p=>[Math.abs(az(p))*.72*(Math.abs(p[0])<17&&p[1]>-21?1:1)/80,p[1]/200]),G:m.P.map((p,i)=>{const g=m.N[i],k=dot(g,[0,-1,0]);return nrm(sub([0,-1,.02],mul(g,k)))})});
