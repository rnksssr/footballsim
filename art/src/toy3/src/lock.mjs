/* เครื่องมือจัดแต่งทรงผม: ช่อผม (lock) เป็นแผ่นโค้งปลายเรียว ไล่ไปตามหนังหัวตามทิศที่หวี ซ้อนกันเป็นชั้นเหมือนผมจริง
   แต่ละจุดมีพิกัดเส้นผม U=[ข้ามช่อ, ตามยาว] และทิศเส้นผม G ไว้ให้ตัวแรเงาวาดเส้นผมและแถบเงาวาว */
import {smin,smax,ss,mix,clamp,crv,rnd,nrm,add,mul,sub,len,dot,cross,mixv,sup,rbox} from './lib.mjs';
export const HA=43,BU=42,BD=39,CF=36.5,CB=39.5,EX=2.35,D=Math.PI/180;
export const H=p=>sup(p,[0,0,0],[HA,p[1]>0?BU:BD,p[2]>0?CF:CB],EX);
export const gH=p=>{const e=.15;return nrm([H([p[0]+e,p[1],p[2]])-H([p[0]-e,p[1],p[2]]),H([p[0],p[1]+e,p[2]])-H([p[0],p[1]-e,p[2]]),H([p[0],p[1],p[2]+e])-H([p[0],p[1],p[2]-e])])};
export const onH=(d,off)=>{let a=16,b=110;for(let i=0;i<26;i++){const m=(a+b)/2;H(mul(d,m))<off?a=m:b=m}return mul(d,a)};
export const az=p=>Math.atan2(p[0],p[2])/D;
/* ทิศจากมุมรอบหัว a (0 หน้า, 90 ขวาของภาพ) กับความสูง y บนผิว */
export const at=(a,y,off=0)=>{const s=Math.sin(a*D),c=Math.cos(a*D),yy=clamp(y,-37,41.6),k=Math.max(0,1-Math.abs(yy/(yy>0?BU:BD))**EX),q=(Math.abs(s)/HA)**EX+(Math.abs(c)/(c>0?CF:CB))**EX,r=(k/q)**(1/EX);const p=[s*r,yy,c*r];return off?add(p,mul(gH(p),off)):p};
export const line=K=>a=>{const d=Math.min(180,Math.abs(a));for(let i=0;i<K.length-1;i++)if(d<=K[i+1][0])return mix(K[i][1],K[i+1][1],ss(K[i][0],K[i+1][0],d));return K[K.length-1][1]};
/* ไหล่และลำตัวในพิกัดหัว ผมยาวจะวางทับ ไม่ทะลุ */
export const body=p=>rbox(p,[0,-72,0],[41.5,45,27],15);
/* ---------- ช่อผม ---------- */
export const PRF=(x,k=.62)=>Math.pow(Math.max(0,1-x*x),k);
export function lock(C,{w=7,h=3,W=t=>ss(-.35,.3,t)*(1-Math.pow(ss(.3,1.02,t),1.35)),Z=t=>ss(-.1,.35,t)*(1-.78*ss(.35,1,t)),nu=8,nv=12,nb=2,fl=.35,sag=1,seed=0,gv=.14,gn=1.5,tw=0,tilt=0,up=null,sh=0,rel=null,bump=0}={}){
 const c=crv(C,nv*4),A=[0];for(let i=1;i<c.length;i++)A.push(A[i-1]+len(sub(c[i],c[i-1])));const Lt=A[A.length-1]||1,pt=t=>{const s=t*Lt;let k=0;while(k<A.length-2&&A[k+1]<s)k++;return mixv(c[k],c[k+1],clamp((s-A[k])/(A[k+1]-A[k]||1)))};
 const P=[],U=[],G=[],R=[];let B=null;const M=nu+1+nb;
 for(let j=0;j<=nv;j++){const t=j/nv,p=pt(t),T=nrm(sub(pt(Math.min(1,t+.03)),pt(Math.max(0,t-.03)))),g=up?up(p,t):gH(p);let b=cross(T,g);const l=len(b);if(B){let q=sub(B,mul(T,dot(B,T)));q=nrm(q);b=l<.05?q:nrm(add(mul(mul(b,1/l),ss(.12,.5,l)),mul(q,1-ss(.12,.5,l)+.15)))}else b=l<.05?nrm(cross(T,[1,0,.2])):mul(b,1/l);B=b;let o=nrm(cross(b,T));const an=(typeof tilt==='function'?tilt(t):tilt)*D+tw*D*t;if(an){const ca=Math.cos(an),sa=Math.sin(an),b2=add(mul(b,ca),mul(o,sa));o=add(mul(o,ca),mul(b,-sa));b=b2}
  const bm=1+bump*Math.sin(t*Lt*1.3+seed),ww=w*Math.max(.012,W(t))*bm,hh=h*Math.max(.02,Z(t))*bm;
  const put=(x,z)=>{const y=x*ww,q=add(add(p,mul(b,y)),mul(o,z-y*y/82*sag));P.push(q);U.push([(x*w+seed*37%64+sh*t*Lt)/80,(t*Lt+seed*13%40)/200]);G.push(T)};
  for(let i=0;i<=nu;i++){const x=Math.sin((i/nu-.5)*Math.PI);put(x,hh*(rel?rel(x,t,Lt):1)*(PRF(x)-gv*(.5-.5*Math.cos((x+.13*Math.sin(seed))*gn*Math.PI*2))*(1-x*x)))}
  for(let i=1;i<=nb;i++){const x=Math.cos(i/(nb+1)*Math.PI);put(x,-fl*hh*(rel?rel(x,t,Lt):1)*Math.sqrt(1-x*x))}}
 const T=[],id=(j,i)=>j*M+(i+M)%M;for(let j=0;j<nv;j++)for(let i=0;i<M;i++){const a=id(j,i),b=id(j,i+1),d=id(j+1,i),e=id(j+1,i+1);T.push([a,b,d],[b,e,d])}
 /* เวกเตอร์ผิวจากจุดข้างเคียง */
 const N=P.map((p,k)=>{const j=Math.floor(k/M),i=k%M,j2=Math.min(j,nv-1),du=sub(P[id(j2,i+1)],P[id(j2,i-1)]),dv=sub(P[id(Math.min(nv,j2+1),i)],P[id(Math.max(0,j2-1),i)]);return nrm(cross(du,dv))});
 /* ขอบคมสองข้างของช่อ: เฉลี่ยให้หันออกข้าง */
 for(const t of T.slice(0,2))0;return{P,N,U,G,T}}
export const joinL=L=>{const o={P:[],N:[],U:[],G:[],T:[]};for(const m of L){const k=o.P.length;for(const n of['P','N','U','G'])for(const v of m[n])o[n].push(v);for(const t of m.T)o.T.push([t[0]+k,t[1]+k,t[2]+k])}return o};
/* ---------- หวีผม ----------
   root ทิศจากกลางหัว  f(p,t) ทิศที่หวี  V(p,t) ความหนาเหนือหนังหัว  fall = ผมยาวทิ้งตัวตามน้ำหนัก */
export function trace(root,{L=30,f,V,n=12,k=t=>ss(-.05,.9,t),r0=-1.6,fall=0,fy=2,mom=.55,gap=2.2}){let p=onH(nrm(root),r0),q=null;const P=[p],ds=L/n;for(let i=1;i<=n;i++){const t=i/n,g=gH(p);let d=f(p,t);
  if(fall&&p[1]<fy){const s=ss(fy,fy-16,p[1])*fall,h=nrm(sub(d,mul(g,dot(d,g))));d=nrm(add(mul(h,1-s),mul([g[0]*.05,-1,g[2]*.05],s)));if(q)d=nrm(add(mul(q,mom),mul(d,1-mom)));let x=add(p,mul(d,ds));const o=V(x,t)*k(t);for(let z=0;z<3;z++){const e=H(x)-o;if(e<0)x=add(x,mul(gH(x),-e));const b=body(x)-gap;if(b<0){const e2=.3,G=nrm([body([x[0]+e2,x[1],x[2]])-body([x[0]-e2,x[1],x[2]]),body([x[0],x[1]+e2,x[2]])-body([x[0],x[1]-e2,x[2]]),body([x[0],x[1],x[2]+e2])-body([x[0],x[1],x[2]-e2])]);x=add(x,mul(G,-b))}}q=d;p=x;P.push(p);continue}
  d=nrm(sub(d,mul(g,dot(d,g))));if(q){const m=nrm(sub(q,mul(g,dot(q,g))));d=nrm(add(mul(m,mom),mul(d,1-mom)))}q=d;const x=add(p,mul(d,ds));p=onH(nrm(x),V(x,t)*k(t));P.push(p)}return P}
/* สนามทิศทาง */
export const F={back:p=>[0,p[2],-p[1]],fwd:p=>[0,-p[2],p[1]],right:p=>[p[1],-p[0],0],left:p=>[-p[1],p[0],0],down:()=>[0,-1,0],from:W=>p=>{const a=dot(W,p),b=dot(p,p);return sub(mul(p,a),mul(W,b))},to:W=>p=>{const a=dot(W,p),b=dot(p,p);return sub(mul(W,b),mul(p,a))},mix:(...L)=>p=>{let o=[0,0,0];for(const[f,k]of L){const w=typeof k==='function'?k(p):k;if(w)o=add(o,mul(nrm(f(p)),w))}return o}};
export const fib=(n,y0=-.75)=>{const o=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i+.5)/n*(1-y0),r=Math.sqrt(1-y*y),a=i*g+.4;o.push([Math.sin(a)*r,y,Math.cos(a)*r])}return o};
export {rnd,ss,mix,smin,smax,nrm,add,mul,sub,len,dot,cross,crv,clamp,mixv};

/* ผืนผมเรียบชั้นใน: หนา V ไล่จากศูนย์ที่ไรผม เส้นผมวิ่งตาม f  S(p) = พิกัดข้ามเส้นผม  rg = [ความสูงร่อง, ความยาวคลื่น] */
export function shell({l,V,f,S,rg=[.8,7.5],n=132,m=34,seed=1,inset=0,edge=9,cut,wv}){const P=[],U=[],G=[],T=[],R=rnd(seed+3),ph=[R()*9,R()*9,R()*9];const el=a=>{const p=at(a,l(a)+inset);return Math.atan2(p[1],Math.hypot(p[0],p[2]))};
 const rip=s=>wv?Math.sin(s*2*Math.PI/rg[1]):(Math.sin(s*2*Math.PI/rg[1]+ph[0])*.55+Math.sin(s*2*Math.PI/rg[1]*1.73+ph[1])*.3+Math.sin(s*2*Math.PI/rg[1]*.47+ph[2])*.4);
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=(i/n*2-1)*180,b0=el(a),v=Math.pow(j/m,1.35),b=mix(b0,Math.PI/2,v),d=[Math.sin(a*D)*Math.cos(b),Math.sin(b),Math.cos(a*D)*Math.cos(b)],p0=onH(d,0),e=(b-b0)*42,g=ss(0,edge,e),t=V(p0)*Math.sqrt(g),s=S(p0),p=onH(d,mix(-.5,t,g)+rip(s)*rg[0]*g*Math.min(1,t/3));P.push(p);U.push([s/80,(p[1]+p[2])/200]);G.push(dirS(S,p0,gH(p0)))}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;if(cut&&cut(P[a]))continue;T.push([a,b,c],[b,d,c])}
 const id=(j,i)=>j*(n+1)+((i%n)+n)%n,N=P.map((p,k)=>{const j=Math.floor(k/(n+1)),i=k%(n+1),jj=Math.min(j,m-1);const du=sub(P[id(jj,i+1)],P[id(jj,i-1)]),dv=sub(P[id(jj+1,i)],P[id(Math.max(0,jj-1),i)]);return nrm(cross(du,dv))});for(let i=0;i<=n;i++)N[m*(n+1)+i]=[0,1,0];
 return{P,N,U,G,T}}
/* ไรผมจางบนหนังหัว: แถวของตารางเริ่มพอดีแนวไรผม ขอบจึงเรียบไม่เป็นขั้น */
/* ทิศเส้นผมจากพิกัดข้ามเส้น: ตั้งฉากกับความชันบนผิว */
export const dirS=(S,p0,g)=>{const e=.4;for(const k of[0,1.5,-1.5,4]){const p=[p0[0]+k,p0[1],p0[2]+k*.3],q=[S([p[0]+e,p[1],p[2]])-S([p[0]-e,p[1],p[2]]),S([p[0],p[1]+e,p[2]])-S([p[0],p[1]-e,p[2]]),S([p[0],p[1],p[2]+e])-S([p[0],p[1],p[2]-e])],c=cross(g,q),l=len(c);if(l>.12&&l<30)return mul(c,1/l)}return nrm(cross(g,[1,.01,0]))};
/* ขนสั้นข้างหัว: ลู่ลงและไปหลัง บรรจบกันกลางท้ายทอย */
export const SIDE=p=>{const a=Math.abs(az(p));return a*.72+p[1]*.42*ss(182,120,a)*ss(20,60,a)};
export function capG(l,A,{n=150,m=30,off=.42,w=2.6,S=SIDE}={}){const P=[],N=[],T=[],X=[],U=[],G=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=(i/n*2-1)*180,p0=at(a,l(a)-w),b0=Math.atan2(p0[1],Math.hypot(p0[0],p0[2])),b=mix(b0,Math.PI/2,j<5?j/5*.13:mix(.13,1,(j-5)/(m-5))),d=[Math.sin(a*D)*Math.cos(b),Math.sin(b),Math.cos(a*D)*Math.cos(b)],p=onH(d,off);const g=gH(p);P.push(p);N.push(g);X.push(clamp(A(p)));U.push([S(p)/80,(p[1]+p[2])/200]);G.push(dirS(S,p,g))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;if([a,b,c,d].some(i=>X[i]>.01))T.push([a,b,c],[b,d,c])}return{P,N,T,X,U,G}}
/* ลอนผม: ช่อที่ม้วนรอบเส้นแกน */
export function coil(C,{r=3.6,turns=2,w=2.6,h=1.5,seed=0,ph=0,dir=1,rk=t=>1-.25*t,nu=4,per=9,W=t=>ss(-.2,.12,t)*(1-.75*ss(.72,1.02,t)),up0=null}={}){const n=Math.max(8,Math.round(turns*14)),c=crv(C,n),Q=[],O=[];let B=null;for(let i=0;i<=n;i++){const t=i/n,T=nrm(sub(c[Math.min(n,i+1)],c[Math.max(0,i-1)])),g=up0||gH(c[i]);let b=cross(T,g);const L=len(b);if(L<.15){b=B?B:cross(T,[1,0,.3])}b=nrm(b);if(B&&dot(b,B)<0&&L<.5)b=mul(b,-1);B=b;const o=nrm(cross(b,T)),a=ph+dir*t*turns*2*Math.PI,q=add(mul(o,Math.cos(a)),mul(b,Math.sin(a)));Q.push(add(c[i],mul(q,r*rk(t))));O.push(q)}
 return lock(Q,{w,h,W,Z:W,nu,nb:1,nv:Math.round(turns*per),fl:.5,sag:0,seed,gv:.1,gn:1,up:(p,t)=>{const x=t*n,k=Math.min(n-1,Math.floor(x));return nrm(mixv(O[k],O[k+1],x-k))}})}
/* เปียสามช่อ ตามเส้น C  w ครึ่งความกว้าง h ความหนา  pitch ระยะต่อหนึ่งข้อ */
export function plait(C,{w=4.4,h=2.2,pitch=9,sz=t=>1,seed=0,up=null,per=9,nu=4}={}){const c0=crv(C,80);let Lt=0;for(let i=1;i<c0.length;i++)Lt+=len(sub(c0[i],c0[i-1]));const turns=Lt/pitch/1.5,n=Math.round(turns*12)+4,c=crv(C,n),out=[],Bs=[],Os=[];let B=null;for(let i=0;i<=n;i++){const T=nrm(sub(c[Math.min(n,i+1)],c[Math.max(0,i-1)])),g=up?up(c[i],i/n):gH(c[i]);let b=cross(T,g);const l=len(b);b=l<.2&&B?nrm(sub(B,mul(T,dot(B,T)))):nrm(b);if(B&&dot(b,B)<0)b=mul(b,-1);B=b;Bs.push(b);Os.push(nrm(cross(b,T)))}
 for(let k=0;k<3;k++){const Q=[],O=[];for(let i=0;i<=n;i++){const t=i/n,a=t*turns*2*Math.PI+k*2*Math.PI/3,s=sz(t),x=Math.sin(a)*w*.62*s,z=Math.sin(2*a)*h*.5*s;Q.push(add(add(c[i],mul(Bs[i],x)),mul(Os[i],z)));O.push(nrm(add(Os[i],mul(Bs[i],Math.sin(a)*.55))))}out.push(lock(Q,{w:w*.62,h:h*.95,W:t=>sz(t),Z:t=>sz(t),nu,nb:1,nv:Math.round(turns*per),fl:.7,sag:0,seed:seed+k*7,gv:.08,gn:1,up:(p,t)=>{const x=t*n,q=Math.min(n-1,Math.floor(x));return nrm(mixv(O[q],O[q+1],x-q))}}))}return out}

/* ตุ่มผมตั้ง: จากหนังหัวพุ่งตามทิศ d ปลายงอไป e */
export const tuft=(b,d,L,w,h,e=[0,0,0],o={})=>lock([sub(b,mul(d,2.5)),add(b,mul(d,L*.3)),add(add(b,mul(d,L*.68)),mul(e,.35)),add(add(b,mul(d,L)),e)],{w,h,nv:8,nu:6,nb:3,fl:.9,sag:0,gv:.12,W:t=>ss(-.7,.1,t)*(1-Math.pow(ss(.22,1.03,t),1.25)),Z:t=>ss(-.7,.1,t)*(1-Math.pow(ss(.25,1.03,t),1.3)),...o});
/* มวยผม: ช่อพันรอบลูกกลม  c กลาง r รัศมี ax แกนชี้ออก */
export function bun(c,r,ax,{n=7,seed=1,sq=.88,wr=1.15,w}={}){const X=nrm(ax),A=nrm(cross(X,Math.abs(X[1])<.9?[0,1,0]:[1,0,0])),B=cross(X,A),L=[],on=(th,ph,k=1)=>add(c,add(mul(X,Math.cos(th)*r*k*sq),add(mul(A,Math.sin(th)*Math.cos(ph)*r*k),mul(B,Math.sin(th)*Math.sin(ph)*r*k))));for(let i=0;i<n;i++){const P=[],p0=i/n*2*Math.PI;for(let j=0;j<=10;j++){const t=j/10,th=mix(2.75,-.3,t);P.push(on(th,p0+t*wr*2.2,.93+.05*Math.sin(t*3.1)+(i%2)*.02))}L.push(lock(P,{w:w||r*.56,h:r*.27,seed:seed+i*11.3,nv:14,nu:7,nb:1,sag:0,up:p=>nrm(sub(p,c)),W:t=>.45+.65*Math.sin(Math.pow(t,.9)*Math.PI),Z:t=>.5+.6*Math.sin(t*Math.PI),fl:.6,gv:.12}))}return L}
/* ไล่จากจุดผ่านบนผิวหัว: [มุม, ความสูง, ยกจากผิว]  หรือจุดจริง [x,y,z,1] */
export const via=(...P)=>P.map(p=>p.length===4?[p[0],p[1],p[2]]:at(p[0],p[1],p[2]||0));

/* แปรงตั้งตัดเรียบ: ผิวข้างเป็นเส้นผมตั้ง ขอบบนมน  ring(y) = [กว้างครึ่ง, ลึกครึ่ง, เยื้อง z] */
export function block({ring,y0,y1,r=5,E=2.7,n=96,dome=2,cut}){const P=[],U=[],G=[],T=[],N=[],rows=[];const h=y1-y0;for(let j=0;j<=8;j++)rows.push([1,0,y0+(h-r)*j/8]);for(let j=1;j<=6;j++){const a=j/6*Math.PI/2;rows.push([1,r*(1-Math.cos(a)),y1-r+r*Math.sin(a)])}for(const k of[.75,.5,.25,0])rows.push([k,r,y1+dome*(1-k*k)]);
 const m=rows.length-1;rows.forEach(([k,ins,y],j)=>{const[w,d,z]=ring(Math.min(y,y1));for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,s=Math.sin(a),c=Math.cos(a),e2=2/mix(2.35,E,ss(y0+2,y1-r,y)),x=Math.sign(s)*Math.abs(s)**e2*(w-ins)*k,q=Math.sign(c)*Math.abs(c)**e2*(d-ins)*k+z,p=[x,cut?Math.max(y,cut(x,q)):y,q];P.push(p);U.push([(Math.abs((a*38)%239-119.5)+(j>14?Math.sin(i*7.3+j*3.1)*3:0))/80,y/200]);G.push(j>13?[1,0,0]:[0,1,0])}});
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;T.push([a,b,c],[b,d,c])}
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const id=(J,I)=>Math.max(0,Math.min(m,J))*(n+1)+((I%n)+n)%n,du=sub(P[id(j===m?m-1:j,i+1)],P[id(j===m?m-1:j,i-1)]),dv=sub(P[id(j+1,i)],P[id(j-1,i)]);N.push(j===m?[0,1,0]:nrm(cross(du,dv)))}return{P,N,U,G,T}}
