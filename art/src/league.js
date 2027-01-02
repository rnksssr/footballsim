/* ---------- สถิติลีก: รายนักเตะและทีม ----------
   คิดจากผลทุกคู่ของลีกที่เก็บใน S.fx.rl ประตูรวมของทุกทีมจึงตรงกับตารางคะแนนเสมอ
   นัดของผู้เล่น: คนยิง แอสซิสต์ ใบเตือน มาจากบันทึกแมตช์ ครองบอล ยิง เรตติ้ง มาจากแมตช์ 2D เดียวกับหน้ารายละเอียด
   นัดของคู่อื่น: สุ่มจากรหัสประจำนัด เปิดดูกี่ครั้งก็เหมือนเดิม  ไม่มีอะไรเก็บเพิ่มในเซฟ */
const LSW=new WeakMap(),lsH=s=>mix(s+'|'+(S.ws||0)),lsN=r=>r()+r()+r()-1.5,
 lsFin=p=>.8+Math.pow(aHash((p.k||pKey(p))+'fin')%1000/1000,2.4)*1.15,lsCre=p=>.5+Math.pow(aHash((p.k||pKey(p))+'cre')%1000/1000,2)*2.3,lsTmp=p=>.5+aHash((p.k||pKey(p))+'tmp')%1000/1000*1.3,
 lsPos=p=>{if(p.p==='G')return'g';const r=roleOf(p);return p.p==='D'?r==='c'?'cb':'fb':p.p==='F'?r==='s'?'st':'w':r==='l'||r==='r'?'w':'m'};
const LSP=[['all','ทั้งหมด','All'],['st','กองหน้า','Striker'],['w','ปีก','Winger'],['m','กองกลาง','Midfielder'],['fb','แบ็ก','Full-back'],['cb','เซ็นเตอร์แบ็ก','Centre-back'],['g','ผู้รักษาประตู','Goalkeeper']];
const lsT0=t=>({t,n:0,gf:0,ga:0,cs:0,w:0,d:0,l:0,hp:0,hn:0,ap:0,an:0,sk:0,wr:0,wk:0,ub:0,uk:0,yc:0,rc:0,pg:0,fs:0,v:0,po:0,sh:0,ot:0,xg:0,xa:0,bc:0,pa:0,pt:0,co:0,fo:0,tk:0,it:0,cl:0,sv:0,da:0,rs:0,rn:0,sg:0,so:0}),/* สโมสรของทีม t  A.L บอกลีกของแต่ละทีมในถ้วยยุโรป */lsC=(A,t)=>oppC(t,A.L?A.L(t):A.lg);
/* ข้อมูลของฤดูกาล f (S.fx หรือรายการใน S.rlH) นัดใหม่บวกเพิ่มจากของเดิม ไม่คิดใหม่ทั้งหมด */
function lsGet(f,ms){if(!f||!f.tb)return null;const key=f.rl||f.tb;let A=LSW.get(key);
 if(!A||A.id!==S.id){A={rt:[],rv:(ri,t,x,v)=>{if(x&&ri!=null&&v>=6.7)(A.rt[ri]=A.rt[ri]||[]).push({t,p:x.p,v,g:x.z.g,a:x.z.a,mn:x.mn})},px:0,id:S.id,y:f.y,c:f.c,lg:f.lg,M0:f.M0,N:Object.keys(f.tb).sort(),n:0,P:new Map(),T:{},C:{},Q:[],q0:0};A.N.forEach(t=>A.T[t]=lsT0(t));LSW.set(key,A);lsLog(A).forEach(e=>{if(e.m.c!==A.c&&e.m.lg===A.lg)lsMine(A,e,2)});if(f.rl?f.r0:1)lsPre(A,f)}
 /* ใส่ ms: คิดทีละช่วงสั้น ๆ  A.cold = ยังไม่ครบ */const t0=ms?performance.now():0;for(;f.rl&&A.n<f.rl.length;A.n++,A.px=0){const n=(f.r0||0)+A.n+1,g=mpRd(f,n);for(;A.px<g.length;A.px++){if(ms&&performance.now()-t0>ms){A.cold=1;return A}lsPair(A,g[A.px],n)}}A.cold=0;return A}
const lsLog=A=>S.log.filter(e=>e.m&&!e.m.cup&&e.m.ys===A.y&&e.m.sd!=null),lsMe=(A,n)=>S.log.find(e=>e.m&&!e.m.cup&&e.m.ys===A.y&&e.m.c===A.c&&e.m.n===n);
/* รายชื่อ แผน และช่วงที่แต่ละคนพักหรือเจ็บของทีม */
function lsTeam(A,t){let c=A.C[t];if(c)return c;const o=lsC(A,t),q=squadOf(t,A.L?A.L(t):A.lg,A.y),X=xiPick(q,formOf(t)),h=p=>aHash((p.k||pKey(p))+'|'+A.y+'|'+(S.ws||0)),no=new Map([...noMap(q,S.nos&&S.nos.c===t?artNum(S):0,S.nos&&S.nos.c===t?S.nos.m:null)].map(([p,v])=>[pKey(p),v]));
 c=A.C[t]={o,q,X,s:tStr(o),no,off:new Map(q.map(p=>{const v=h(p);return[p,v%100<(p.p==='G'?9:36)?[1+(v>>>7)%Math.max(4,A.M0-2),2+(v>>>15)%9]:null]})),po:(aHash(t+A.y+'po')%100-50)/50*.034,sh:(aHash(t+A.y+'sh')%100-50)/50*1.1,ac:(aHash(t+A.y+'ac')%100-50)/50*.03};
 return c}
const lsZ=()=>({ap:0,mn:0,g:0,pg:0,pm:0,a:0,og:0,y:0,r:0,cs:0,gc:0,sh:0,ot:0,xg:0,kp:0,bc:0,da:0,tk:0,it:0,cl:0,sv:0,pa:0,rs:0,rn:0,mm:0,sm:0});
function lsP(A,t,p){const k=p.me?'me':t+'|'+pKey(p);let q=A.P.get(k);if(!q)A.P.set(k,q=Object.assign(lsZ(),{p,t,me:!!p.me,pos:lsPos(p)}));else if(p.me&&t===A.c)q.t=t;return q}
/* ผลลงตารางของทีม */
function lsRes(T,h,gf,ga){T.n++;T.gf+=gf;T.ga+=ga;if(!ga)T.cs++;if(!gf)T.fs++;const w=gf>ga?3:gf===ga?1:0;w===3?T.w++:w?T.d++:T.l++;if(h!=null){T[h?'hp':'ap']+=w;T[h?'hn':'an']++}T.wk=w===3?T.wk+1:0;T.wr=Math.max(T.wr,T.wk);T.uk=w?T.uk+1:0;T.ub=Math.max(T.ub,T.uk)}
/* คนที่ลงสนามของนัดที่เกมสุ่มเอง: ตัวจริงตามแผน คนที่เจ็บหรือพักมีตัวสำรองแทน แล้วเปลี่ยนตัว 3-5 คน */
function lsXI(A,t,n,r){const c=lsTeam(A,t),out=p=>{const w=c.off.get(p);return w&&n>=w[0]&&n<w[0]+w[1]||p.p!=='G'&&r()<.055},on=new Set(),bn=[],XI=c.X.xi.map(p=>p);
 XI.forEach((p,i)=>{if(out(p)){const s=c.q.filter(x=>x.p===p.p&&!c.X.xi.includes(x)&&!on.has(x)).sort((a,b)=>b.o-a.o)[0];if(s){on.add(s);XI[i]=s;return}}on.add(p)});
 c.q.forEach(p=>{if(!on.has(p)&&p.p!=='G')bn.push(p)});const L=XI.map(p=>({p,mn:90})),k=3+Math.floor(r()*3);
 for(let i=0;i<k&&bn.length;i++){const l=L.filter(x=>x.mn===90&&!x.in&&x.p.p!=='G');if(!l.length)break;const o=pickW(l,x=>({D:.5,M:1.4,F:1.7}[x.p.p]),r),b=pickW(bn,x=>x.p===o.p.p?6:.6,r),m=Math.min(89,56+Math.floor(r()*32));bn.splice(bn.indexOf(b),1);o.mn=m;L.push({p:b,mn:90-m,in:1})}return L}
/* แจกยอด n ให้คนในทีมตามน้ำหนัก */
const lsGive=(L,n,w,k,r)=>{const W=L.map(x=>w(x)*x.mn/90);let T=W.reduce((a,b)=>a+b,0);if(!(T>0))return;for(let i=0;i<n;i++){let v=r()*T,j=0;for(;j<L.length-1;j++){v-=W[j];if(v<=0)break}L[j].z[k]++}};
/* สถิติเชิงลึกรายคน รวมกันเท่ายอดของทีมในนัดนั้น  U = ยอดของทีม */
function lsDeep(L,U,gc,r){const Z=x=>x.z,W=k=>x=>k[lsPos(x.p)]||0;L.forEach(x=>{const z=Z(x);z.sh=z.g;z.ot=z.g;z.kp=z.a});const g=L.reduce((a,x)=>a+x.z.g,0);
 const sw=x=>W({st:4.6,w:3.2,m:1.7,fb:.6,cb:.6})(x)*Math.sqrt(lsFin(x.p));lsGive(L,Math.max(0,U.sh-g),sw,'sh',r);
 /* ยิงเข้ากรอบแจกจากครั้งที่ยิงไปแล้ว */let k=Math.max(0,U.ot-g);const l=[];L.forEach(x=>{for(let i=x.z.ot;i<x.z.sh;i++)l.push(x)});while(k-->0&&l.length)l.splice(Math.floor(r()*l.length),1)[0].z.ot++;
 const q=L.map(x=>x.z.pg*.79+x.z.pm*.79+(x.z.g-x.z.pg)*.3+(x.z.sh-x.z.g-x.z.pm)*.085*(.6+r()*.8)),s=q.reduce((a,b)=>a+b,0)||1,pn=L.reduce((a,x)=>a+x.z.pg+x.z.pm,0)*.79;L.forEach((x,i)=>{x.z.xg=(x.z.pg+x.z.pm)*.79+Math.max(0,U.xg-pn)*(q[i]-(x.z.pg+x.z.pm)*.79)/Math.max(.01,s-pn)});
 const as=L.reduce((a,x)=>a+x.z.a,0);lsGive(L,Math.max(0,Math.round(U.sh*.74)-as),x=>W({st:1.3,w:2.6,m:2.4,fb:1.5,cb:.35})(x)*lsCre(x.p),'kp',r);
 const b0=Math.min(as,U.bc);{const m=L.flatMap(x=>Array(x.z.a).fill(x)).slice(0,b0);m.forEach(x=>x.z.bc++)}lsGive(L,Math.max(0,Math.round(U.bc*.8)-b0),x=>W({st:1.1,w:2.6,m:2.2,fb:1.2,cb:.2})(x)*lsCre(x.p),'bc',r);
 lsGive(L,U.da,x=>W({st:1.4,w:3.4,m:1.5,fb:1.2,cb:.25})(x)*lsCre(x.p),'da',r);lsGive(L,U.tk,x=>W({st:.4,w:.9,m:2.1,fb:2.1,cb:1.6})(x)*lsTmp(x.p),'tk',r);lsGive(L,U.it,x=>W({st:.2,w:.5,m:1.6,fb:1.6,cb:2})(x)*lsTmp(x.p),'it',r);lsGive(L,U.cl,x=>W({g:.7,st:.5,w:.3,m:1,fb:2.2,cb:5.2})(x),'cl',r);
 const gk=L.find(x=>x.p.p==='G');if(gk)gk.z.sv=U.sv;
 const pw=L.map(x=>W({g:.62,st:.52,w:.72,m:1.24,fb:1.05,cb:1.22})(x)*(.85+aHash(pKey(x.p)+'ps')%30/100)*x.mn/90),ps=pw.reduce((a,b)=>a+b,0)||1;L.forEach((x,i)=>x.z.pa=U.pa*pw[i]/ps)}
const lsAdd=(A,t,x)=>{const q=lsP(A,t,x.p),z=x.z;for(const k in z)q[k]+=z[k]},lsTm=(T,U,V,gf,ga)=>{T.v++;for(const k of['po','sh','ot','xg','bc','pa','pt','co','fo','tk','it','cl','sv','da'])T[k]+=U[k];T.xa+=V.xg;T.so+=V.ot;T.sg+=ga};
/* ยอดของทีมในนัดที่เกมสุ่มเอง ช่วงค่าเทียบกับแมตช์ 2D จริงของเกม */
function lsNum(c,d,h,gf,ga,po,r){const N=lsN,i=Math.round,m=Math.max,sh=m(gf+(gf?1:2),i(10+d*.27+h*1.3+gf*.8+c.sh+N(r)*5.6)),ot=Math.min(sh,m(gf,i(3.3+d*.08+gf*.92+(sh-12)*.16+N(r)*2.4))),pt=459+(po-.5)*640+N(r)*46,ac=Math.min(.93,.785+d*.0022+c.ac+N(r)*.05);
 return{po,sh,ot,xg:m(.12+gf*.1,1.12+d*.03+h*.06+gf*.2+(sh-12)*.045+N(r)*.8),bc:m(0,i(1.05+d*.034+gf*.46+N(r)*2.1)),pt,pa:pt*ac,co:m(0,i(5.6+d*.12+(sh-12)*.16+N(r)*3.8)),fo:m(2,i(11.4+N(r)*6)),tk:i(21-d*.02+N(r)*3.6),it:i(13.9+N(r)*2.7),cl:m(8,i(32-d*.33+N(r)*9)),da:m(2,i(11+N(r)*4.6)),sv:0}}
/* เรตติ้งใช้สูตรเดียวกับหน้ารายละเอียดแมตช์ */
function lsRate(L,U,V,gf,ga,r){const df=gf-ga,av=L.reduce((a,x)=>a+(x.p.o||72),0)/L.length,dom=U.sh/((U.sh+V.sh)||1)-.5;L.forEach(x=>{const p=x.p,z=x.z,w=.4+.6*Math.min(1,x.mn/70);let v=(df>0?.38:df<0?-.36:.04)+Math.max(-3,Math.min(3,df))*.07+dom*.7+((p.o||av)-av)*.035+lsN(r)*.48;
 if(p.p==='G')v+=U.sv*.12-ga*.27+(ga?0:.4);else if(p.p==='D')v+=ga?-Math.min(.75,ga*.17):.5;else if(p.p==='M'&&!ga)v+=.12;
 v=6.55+v*w+(z.g-z.pg)*.86+z.pg*.62+z.a*.58-z.og*1.05-z.pm*.7-(z.y?.2:0)-(z.r?1.25:0);x.v=x.mn<8&&!z.g&&!z.a?null:+Math.max(4.1,Math.min(9.8,v)).toFixed(1);if(x.v){z.rs=x.v;z.rn=1}})}
function lsPair(A,g,n){const TH=A.T[g.H],TA=A.T[g.A];if(!TH||!TA)return;lsRes(TH,1,g.x,g.y);lsRes(TA,0,g.y,g.x);
 if(g.H===A.c||g.A===A.c){const e=lsMe(A,n);if(e&&(e.m.h?e.m.us===g.x&&e.m.th===g.y:e.m.us===g.y&&e.m.th===g.x)){lsMine(A,e);A.Q[A.Q.length-1].ri=n-1;return}}
 const r=srng(lsH(g.H+'|'+g.A+'|'+A.y+'|'+n)>>>0||1);r();const c=[lsTeam(A,g.H),lsTeam(A,g.A)],G=[g.x,g.y],L=[lsXI(A,g.H,n,r),lsXI(A,g.A,n,r)],d=c[0].s-c[1].s;
 lsPlay(A,[g.H,g.A],L,G,r);const po=Math.max(.3,Math.min(.72,.5+d*.0029+.006+c[0].po-c[1].po+lsN(r)*.07)),U=[lsNum(c[0],d,1,G[0],G[1],po,r),lsNum(c[1],-d,0,G[1],G[0],1-po,r)];
 lsFull(A,[g.H,g.A],L,U,G,r,n)}
/* คนยิง คนจ่าย ใบเตือน ของทั้งสองทีม */
function lsPlay(A,t,L,G,r){for(const s of[0,1]){const l=L[s],o=L[1-s];if(!l)continue;l.forEach(x=>x.z=x.z||lsZ())}
 for(const s of[0,1]){const l=L[s],o=L[1-s];if(!l)continue;const at=l.filter(x=>x.p.p!=='G'),sc=x=>({st:5.7,w:3.9,m:2.1,fb:.7,cb:.9}[lsPos(x.p)]*Math.pow((x.p.o||70)/80,3)*lsFin(x.p)*x.mn/90),tk=at.filter(x=>!x.in).sort((a,b)=>sc(b)-sc(a))[0];
  for(let i=0;i<G[s];i++){if(o&&r()<.035){const q=o.filter(x=>x.p.p==='D');if(q.length){const x=q[Math.floor(r()*q.length)];x.z.og++;if(l.E)l.E.push({k:'og',x});continue}}if(r()<.095&&tk){tk.z.g++;tk.z.pg++;A.T[t[s]].pg++;if(l.E)l.E.push({k:'pen',x:tk});continue}const w=pickW(at,sc,r),E={k:'goal',x:w};w.z.g++;if(l.E)l.E.push(E);if(r()<.74){/* ในถ้วย คนจ่ายต้องอยู่ในสนามพร้อมคนยิง */const q=at.filter(x=>x!==w&&(!l.W||Math.min(x.e,w.e)-Math.max(x.f,w.f)>0)),a=E.a=pickW(q,x=>({st:1.7,w:3.1,m:2.6,fb:1.6,cb:.4}[lsPos(x.p)]*lsCre(x.p)*Math.pow((x.p.o||70)/80,2)*x.mn/90),r);a.z.a++}}
  if(r()<.03&&tk)tk.z.pm++;
  let y=0;{let q=r();const E=Math.exp(-1.72);let p=E,c=E;while(q>c&&y<7){y++;p*=1.72/y;c+=p}}const cw=x=>({g:.15,st:.7,w:.8,m:1.45,fb:1.4,cb:1.5}[lsPos(x.p)]*lsTmp(x.p)*Math.max(.3,x.mn/90));for(let i=0;i<y;i++){const x=pickW(l,cw,r);if(x.z.r)continue;if(x.z.y){if(r()<.25){x.z.r++;x.z.y++}continue}x.z.y++}if(r()<.042){const x=pickW(l.filter(x=>!x.in&&!x.z.r),cw,r);if(x){x.z.r++;x.mn=Math.min(x.mn,25+Math.floor(r()*62))}}}}
function lsBase(A,t,l,ga){l.forEach(x=>{const z=x.z;z.ap=1;z.mn=x.mn;if(A){A.T[t].yc+=z.y;A.T[t].rc+=z.r}if(x.p.p==='G'){z.gc=ga;if(!ga&&x.mn>=60)z.cs=1}else if(x.p.p==='D'&&!ga&&x.mn>=60)z.cs=1})}
function lsFull(A,t,L,U,G,r,n){lsCore(L,U,G,r);lsPut(A,t,L,U,G);if(A.rv&&n)for(const s of[0,1])L[s].forEach(x=>x.v&&A.rv(n-1,t[s],x,x.v))}
function lsCore(L,U,G,r){U[0].sv=Math.max(0,U[1].ot-G[1]);U[1].sv=Math.max(0,U[0].ot-G[0]);for(const s of[0,1]){lsBase(null,'',L[s],G[1-s]);lsDeep(L[s],U[s],G[1-s],r);lsRate(L[s],U[s],U[1-s],G[s],G[1-s],r)}
 const w=G[0]===G[1]?-1:G[0]>G[1]?0:1,al=[...L[0].map(x=>[x,0]),...L[1].map(x=>[x,1])].filter(q=>q[0].v&&(w<0||q[1]===w)).sort((a,b)=>b[0].v-a[0].v+(a[0].p.p==='G'?.45:0)-(b[0].p.p==='G'?.45:0))[0];if(al)al[0].z.mm=1}
function lsPut(A,t,L,U,G){for(const s of[0,1]){const T=A.T[t[s]];L[s].forEach(x=>{T.yc+=x.z.y;T.rc+=x.z.r;lsAdd(A,t[s],x)});lsTm(T,U[s],U[1-s],G[s],G[1-s]);const v=L[s].filter(x=>x.v);T.rs+=v.reduce((a,x)=>a+x.v,0)/v.length;T.rn++}}
/* นัดของผู้เล่น: เหตุการณ์จากบันทึกแมตช์ทันที ส่วนที่ต้องเล่นแมตช์ 2D เข้าคิวไว้คิดตอนเปิดหน้าสถิติ */
/* md: ไม่ใส่ = ลงทั้งสองทีม  1 = เฉพาะทีมของผู้เล่น  2 = เฉพาะตัวผู้เล่น (นัดของสโมสรเดิมก่อนย้ายในลีกเดียวกัน) */
function lsMine(A,e,md){const m=e.m,d=matchEvents(e),h=m.h?0:1,t=[];t[h]=m.c;t[1-h]=m.o;const X=[],G=[];X[h]=d.XU;X[1-h]=d.XT;G[h]=m.us;G[1-h]=m.th;const L=X.map(x=>x.xi.map(p=>({p,mn:90,z:lsZ()}))),F=(s,p)=>L[s].find(x=>x.p===p),tm=s=>!md||md===1&&s===h;
 d.evs.forEach(v=>{const s=v.s==='h'?0:1;if(/^sub/.test(v.k)){const o=v.k==='sub'?v.b:v.a,i=v.k==='sub'?v.a:v.b,q=F(s,o);if(q)q.mn=Math.max(1,v.t-(q.f||0));if(!F(s,i))L[s].push({p:i,mn:Math.max(1,90-v.t),f:v.t,in:1,z:lsZ()});return}
  if(v.k==='og'){const q=F(1-s,v.a)||F(s,v.a);if(q)q.z.og++;return}const q=F(s,v.a);if(!q)return;if(v.k==='goal'){q.z.g++;if(v.pen){q.z.pg++;if(tm(s))A.T[t[s]].pg++}const b=v.b&&F(s,v.b);if(b)b.z.a++}else if(v.k==='pm')q.z.pm++;else if(v.k==='y')q.z.y++;else if(v.k==='y2'||v.k==='r'){if(v.k==='y2')q.z.y++;q.z.r++;q.mn=Math.max(1,v.t-(q.f||0))}});
 for(const s of[0,1]){const me=L[s].find(x=>x.p.me);if(me&&m.mn)me.mn=m.mn;lsBase(tm(s)?A:null,t[s],L[s],G[1-s]);L[s].forEach(x=>{if(tm(s)||md===2&&x.p.me)lsAdd(A,t[s],x)})}A.Q.push({e,t,L,G,md,h});A.q0++}
function lsMine2(A,q){const{e,t,L,G,md,h:hs}=q,tm=s=>!md||md===1&&s===hs,had=MPD.has(e),D=mpData(e),h=[mpHalf(D,1),mpHalf(D,2)],z=k=>[0,1].map(s=>h[0][k][s]+h[1][k][s]),o=D.st[0],pt=(o.pt[0]+o.pt[1])||1,r=srng((D.sd^0x51ed27)>>>0||1),K={};r();for(const k of['tk','it','cl','sv','da'])K[k]=z(k);const pp=o.ps[0]+o.ps[1];
 const U=[0,1].map(s=>({po:pp?o.ps[s]/pp:o.pt[s]/pt,sh:o.sh[s],ot:o.ot[s],xg:o.xg[s],bc:o.bc[s],pt:o.pt[s],pa:o.pa[s],co:o.co[s],fo:o.fo[s],tk:K.tk[s],it:K.it[s],cl:K.cl[s],sv:K.sv[s],da:K.da[s]}));
 for(const s of[0,1]){const l=L[s].map(x=>({p:x.p,mn:x.mn,z:Object.assign(lsZ(),{g:x.z.g,a:x.z.a,pg:x.z.pg,pm:x.z.pm})}));lsDeep(l,U[s],G[1-s],r);const T=A.T[t[s]];let a=0,n=0;l.forEach(x=>{const z=x.z,R=D.rate.get(x.p);z.g=z.a=z.pg=z.pm=0;if(R&&R.v){z.rs=R.v;z.rn=1;a+=R.v;n++}if(D.potm&&D.potm.p===x.p)z.mm=1;if(A.rv&&R&&R.v)A.rv(q.ri,t[s],L[s].find(w=>w.p===x.p),R.v);if(tm(s)||md===2&&x.p.me)lsAdd(A,t[s],x)});if(!tm(s))continue;lsTm(T,U[s],U[1-s],G[s],G[1-s]);if(n){T.rs+=a/n;T.rn++}}
 if(!had)MPD.delete(e)}
/* ฤดูกาลที่เซฟเริ่มจดผลกลางทาง: นัดก่อนหน้ามีแค่ยอดรวม แยกเป็นรายนัดให้ชนะ เสมอ แพ้ และประตูรวมตรงกับตาราง */
function lsPre(A,f){const n0=f.rl?f.r0:f.M0,tb=f.rl?{}:f.tb;if(f.rl){for(const t in f.tb)tb[t]=f.tb[t].slice();for(let k=1;k<=f.rl.length;k++)mpRd(f,n0+k).forEach(g=>[[g.H,g.x,g.y],[g.A,g.y,g.x]].forEach(([t,a,b])=>{const r=tb[t];if(!r)return;r[6]--;r[4]-=a;r[5]-=b;a>b?r[1]--:a===b?r[2]--:r[3]--}))}
 for(const t of A.N){const r0=tb[t].slice(),r=srng(lsH(t+'|pre|'+A.y)>>>0||1);r();if(t===A.c)lsLog(A).filter(e=>e.m.c===t&&(e.m.n==null||e.m.n<=n0)).slice(0,n0).forEach(e=>{const m=e.m,a=m.us,b=m.th;r0[6]--;r0[4]-=a;r0[5]-=b;a>b?r0[1]--:a===b?r0[2]--:r0[3]--;lsRes(A.T[t],m.h?1:0,a,b);lsMine(A,e,1)});
  const[,w,dr,l,gf,ga]=r0,M=[];for(let i=0;i<w;i++)M.push([1,0]);for(let i=0;i<dr;i++)M.push([0,0]);for(let i=0;i<l;i++)M.push([0,1]);if(!M.length)continue;let x=gf-w,y=ga-l,k=0;const W=M.filter(q=>q[0]>q[1]),Z=M.filter(q=>q[0]<q[1]),any=a=>a[Math.floor(r()*a.length)];
  while((x>0||y>0)&&k++<900){if(x>0&&y>0&&(r()<.5||!W.length||!Z.length)){const q=any(M);q[0]++;q[1]++;x--;y--}else if(x>0){any(W.length?W:M)[0]++;x--}else{any(Z.length?Z:M)[1]++;y--}}
  M.map(q=>[r(),q]).sort((a,b)=>a[0]-b[0]).forEach(([,q],i)=>{const c=lsTeam(A,t),L=[lsXI(A,t,i+1,r)],h=i%2?0:1,d=c.s-78;lsRes(A.T[t],h,q[0],q[1]);lsPlay(A,[t],L,[q[0]],r);const po=.5+d*.0029+c.po+lsN(r)*.07,U=lsNum(c,d,h,q[0],q[1],po,r),V=lsNum(c,-d,1-h,q[1],q[0],1-po,r);U.sv=Math.max(0,V.ot-q[1]);lsBase(A,t,L[0],q[1]);lsDeep(L[0],U,q[1],r);lsRate(L[0],U,V,q[0],q[1],r);L[0].forEach(x=>lsAdd(A,t,x));lsTm(A.T[t],U,V,q[0],q[1]);const v=L[0].filter(x=>x.v);A.T[t].rs+=v.reduce((a,x)=>a+x.v,0)/v.length;A.T[t].rn++})}}
/* ---------- รายการสถิติ ----------
   [รหัส, หมวด, ไทย, อังกฤษ, ค่า, คำอธิบายใต้ชื่อ, ตัวเลือก]  x = ต้องรอผลแมตช์ 2D  mn = ต้องลงเล่นถึงเกณฑ์  lo = น้อยดีกว่า  d ทศนิยม */
const p90=(q,k)=>q.mn?q[k]*90/q.mn:0,ls1=x=>x.toFixed(1),LSGp=[['เด่นประจำฤดูกาล','Top stats'],['เกมรุก','Attack'],['เกมรับ','Defence'],['ผู้รักษาประตู','Goalkeeping'],['วินัย','Discipline']],LSGt=[['เด่นประจำฤดูกาล','Top stats'],['เกมรุก','Attack'],['เกมรับ','Defence'],['ฟอร์ม','Form'],['วินัย','Discipline']];
const LSp=[
 ['g',0,'ดาวซัลโว','Top scorer',q=>q.g,q=>tr(`ประตูจากจุดโทษ ${q.pg}`,`Penalty goals: ${q.pg}`),{t:q=>-q.pg*1e-3-q.mn*1e-7}],
 ['a',0,'แอสซิสต์','Assists',q=>q.a,q=>tr(`ลงเล่น ${q.ap} นัด`,`Matches: ${q.ap}`),{t:q=>-q.mn*1e-7}],
 ['ga',0,'ประตู + แอสซิสต์','Goals + assists',q=>q.g+q.a,q=>tr(`${q.g} ประตู ${q.a} แอสซิสต์`,`Goals: ${q.g}, assists: ${q.a}`),{t:q=>q.g*1e-3}],
 ['rt',0,'เรตติ้งเฉลี่ย','Average rating',q=>q.rn?q.rs/q.rn:0,q=>tr(`ลงเล่น ${q.ap} นัด`,`Matches: ${q.ap}`),{x:1,mn:1,d:2}],
 ['mm',0,'แมนออฟเดอะแมตช์','Player of the match',q=>q.mm,q=>tr(`จาก ${q.ap} นัด`,`In ${q.ap} matches`),{x:1}],
 ['g9',0,'ประตูต่อ 90 นาที','Goals per 90',q=>p90(q,'g'),q=>tr(`${q.g} ประตู ใน ${q.mn.toLocaleString()} นาที`,`${q.g} goals in ${q.mn.toLocaleString()} mins`),{mn:1,d:2}],
 ['xg',1,'ประตูที่คาดการณ์ (xG)','Expected goals (xG)',q=>q.xg,q=>tr(`ยิงได้จริง ${q.g} ประตู`,`Actual goals: ${q.g}`),{x:1,d:1}],
 ['sh',1,'ยิงต่อ 90 นาที','Shots per 90',q=>p90(q,'sh'),q=>tr(`ยิงทั้งหมด ${q.sh} ครั้ง`,`Total shots: ${q.sh}`),{x:1,mn:1,d:1}],
 ['ot',1,'ยิงเข้ากรอบต่อ 90 นาที','Shots on target per 90',q=>p90(q,'ot'),q=>tr(`เข้ากรอบ ${q.ot} จาก ${q.sh} ครั้ง`,`${q.ot} of ${q.sh} on target`),{x:1,mn:1,d:1}],
 ['kp',1,'สร้างโอกาสยิง','Chances created',q=>q.kp,q=>tr(`เฉลี่ย ${ls1(p90(q,'kp'))} ต่อ 90 นาที`,`${ls1(p90(q,'kp'))} per 90`),{x:1}],
 ['bc',1,'สร้างโอกาสทอง','Big chances created',q=>q.bc,q=>tr(`แอสซิสต์ ${q.a} ครั้ง`,`Assists: ${q.a}`),{x:1}],
 ['da',1,'เลี้ยงผ่านสำเร็จต่อ 90 นาที','Dribbles per 90',q=>p90(q,'da'),q=>tr(`ทั้งหมด ${q.da} ครั้ง`,`Total: ${q.da}`),{x:1,mn:1,d:1}],
 ['pa',1,'ผ่านบอลสำเร็จต่อ 90 นาที','Accurate passes per 90',q=>p90(q,'pa'),q=>tr(`ทั้งหมด ${Math.round(q.pa).toLocaleString()} ครั้ง`,`Total: ${Math.round(q.pa).toLocaleString()}`),{x:1,mn:1,d:1}],
 ['tk',2,'แท็กเกิลสำเร็จต่อ 90 นาที','Tackles won per 90',q=>p90(q,'tk'),q=>tr(`ทั้งหมด ${q.tk} ครั้ง`,`Total: ${q.tk}`),{x:1,mn:1,d:1}],
 ['it',2,'ตัดบอลต่อ 90 นาที','Interceptions per 90',q=>p90(q,'it'),q=>tr(`ทั้งหมด ${q.it} ครั้ง`,`Total: ${q.it}`),{x:1,mn:1,d:1}],
 ['cl',2,'เคลียร์บอลต่อ 90 นาที','Clearances per 90',q=>p90(q,'cl'),q=>tr(`ทั้งหมด ${q.cl} ครั้ง`,`Total: ${q.cl}`),{x:1,mn:1,d:1}],
 ['cs',3,'คลีนชีต','Clean sheets',q=>q.cs,q=>tr(`เสีย ${q.gc} ประตู ใน ${q.ap} นัด`,`Conceded ${q.gc} in ${q.ap} matches`),{gk:1,t:q=>-q.gc*1e-3}],
 ['sv',3,'เซฟต่อ 90 นาที','Saves per 90',q=>p90(q,'sv'),q=>tr(`เซฟทั้งหมด ${q.sv} ครั้ง`,`Total saves: ${q.sv}`),{x:1,gk:1,mn:1,d:1}],
 ['sp',3,'อัตราเซฟ','Save percentage',q=>q.sv+q.gc?q.sv/(q.sv+q.gc)*100:0,q=>tr(`เซฟ ${q.sv} จาก ${q.sv+q.gc} ครั้ง`,`${q.sv} of ${q.sv+q.gc} saved`),{x:1,gk:1,mn:1,d:1,u:'%'}],
 ['y',4,'ใบเหลือง','Yellow cards',q=>q.y,q=>tr(`ลงเล่น ${q.ap} นัด`,`Matches: ${q.ap}`),{t:q=>-q.mn*1e-7}],
 ['r',4,'ใบแดง','Red cards',q=>q.r,q=>tr(`ใบเหลือง ${q.y} ใบ`,`Yellow cards: ${q.y}`),{t:q=>q.y*1e-3}]],
 pm=(q,k)=>q.v?q[k]/q.v:0,
LSt=[
 ['gf',0,'ประตูต่อแมตช์','Goals per match',q=>q.gf/q.n,q=>tr(`ยิงได้ทั้งหมด ${q.gf} ประตู`,`Total goals scored: ${q.gf}`),{d:2}],
 ['ga',0,'เสียประตูต่อแมตช์','Goals conceded per match',q=>q.ga/q.n,q=>tr(`เสียทั้งหมด ${q.ga} ประตู`,`Total goals conceded: ${q.ga}`),{d:2,lo:1}],
 ['po',0,'ครองบอลเฉลี่ย','Average possession',q=>pm(q,'po')*100,q=>tr(`ผ่านบอลแม่นยำ ${q.pt?Math.round(q.pa/q.pt*100):0}%`,`Pass accuracy ${q.pt?Math.round(q.pa/q.pt*100):0}%`),{x:1,d:1,u:'%'}],
 ['cs',0,'คลีนชีต','Clean sheets',q=>q.cs,q=>tr(`จาก ${q.n} นัด`,`In ${q.n} matches`),{t:q=>-q.ga*1e-3}],
 ['rt',0,'เรตติ้งทีมเฉลี่ย','Average team rating',q=>q.rn?q.rs/q.rn:0,q=>q.eu?tr(`ชนะ ${q.w} เสมอ ${q.d} แพ้ ${q.l}`,`W ${q.w} D ${q.d} L ${q.l}`):tr(`${q.w*3+q.d} แต้ม จาก ${q.n} นัด`,`${q.w*3+q.d} points from ${q.n}`),{x:1,d:2}],
 ['xg',1,'xG ต่อแมตช์','xG per match',q=>pm(q,'xg'),q=>tr(`xG รวม ${ls1(q.xg)} ยิงได้ ${q.gf}`,`Total xG ${ls1(q.xg)}, scored ${q.gf}`),{x:1,d:2}],
 ['sh',1,'ยิงต่อแมตช์','Shots per match',q=>pm(q,'sh'),q=>tr(`ยิงทั้งหมด ${q.sh} ครั้ง`,`Total shots: ${q.sh}`),{x:1,d:1}],
 ['ot',1,'ยิงเข้ากรอบต่อแมตช์','Shots on target per match',q=>pm(q,'ot'),q=>tr(`เข้ากรอบทั้งหมด ${q.ot} ครั้ง`,`Total on target: ${q.ot}`),{x:1,d:1}],
 ['bc',1,'โอกาสทองต่อแมตช์','Big chances per match',q=>pm(q,'bc'),q=>tr(`ทั้งหมด ${q.bc} ครั้ง`,`Total: ${q.bc}`),{x:1,d:1}],
 ['cv',1,'ยิงเป็นประตู','Shot conversion',q=>q.sh?Math.min(100,q.gf/q.sh*100):0,q=>tr(`${q.gf} ประตู จากยิง ${q.sh} ครั้ง`,`${q.gf} goals from ${q.sh} shots`),{x:1,d:1,u:'%'}],
 ['pa',1,'ผ่านบอลสำเร็จต่อแมตช์','Accurate passes per match',q=>pm(q,'pa'),q=>tr(`แม่นยำ ${q.pt?Math.round(q.pa/q.pt*100):0}%`,`Accuracy ${q.pt?Math.round(q.pa/q.pt*100):0}%`),{x:1,d:1}],
 ['co',1,'เตะมุมต่อแมตช์','Corners per match',q=>pm(q,'co'),q=>tr(`ทั้งหมด ${q.co} ครั้ง`,`Total: ${q.co}`),{x:1,d:1}],
 ['xa',2,'xG ที่เสียต่อแมตช์','xG conceded per match',q=>pm(q,'xa'),q=>tr(`รวม ${ls1(q.xa)} เสียจริง ${q.ga}`,`Total ${ls1(q.xa)}, conceded ${q.ga}`),{x:1,d:2,lo:1}],
 ['tk',2,'แท็กเกิลสำเร็จต่อแมตช์','Tackles won per match',q=>pm(q,'tk'),q=>tr(`ทั้งหมด ${q.tk} ครั้ง`,`Total: ${q.tk}`),{x:1,d:1}],
 ['it',2,'ตัดบอลต่อแมตช์','Interceptions per match',q=>pm(q,'it'),q=>tr(`ทั้งหมด ${q.it} ครั้ง`,`Total: ${q.it}`),{x:1,d:1}],
 ['cl',2,'เคลียร์บอลต่อแมตช์','Clearances per match',q=>pm(q,'cl'),q=>tr(`ทั้งหมด ${q.cl} ครั้ง`,`Total: ${q.cl}`),{x:1,d:1}],
 ['sv',2,'เซฟต่อแมตช์','Saves per match',q=>pm(q,'sv'),q=>tr(`เซฟทั้งหมด ${q.sv} ครั้ง`,`Total saves: ${q.sv}`),{x:1,d:1}],
 ['hp',3,'แต้มในบ้านต่อนัด','Home points per match',q=>q.hn?q.hp/q.hn:0,q=>tr(`${q.hp} แต้ม จาก ${q.hn} นัด`,`${q.hp} points from ${q.hn}`),{d:2}],
 ['ap',3,'แต้มนอกบ้านต่อนัด','Away points per match',q=>q.an?q.ap/q.an:0,q=>tr(`${q.ap} แต้ม จาก ${q.an} นัด`,`${q.ap} points from ${q.an}`),{d:2}],
 ['wr',3,'ชนะติดต่อกันนานสุด','Longest winning run',q=>q.wr,q=>q.wk?tr(`ตอนนี้ชนะรวด ${q.wk} นัด`,`Current run: ${q.wk}`):tr(`ชนะทั้งหมด ${q.w} นัด`,`Total wins: ${q.w}`),{t:q=>q.wk*1e-2+q.w*1e-4}],
 ['ub',3,'ไม่แพ้ติดต่อกันนานสุด','Longest unbeaten run',q=>q.ub,q=>q.uk?tr(`ตอนนี้ไม่แพ้ ${q.uk} นัด`,`Current run: ${q.uk}`):tr(`แพ้ทั้งหมด ${q.l} นัด`,`Total defeats: ${q.l}`),{t:q=>q.uk*1e-2-q.l*1e-4}],
 ['fo',4,'ทำฟาวล์ต่อแมตช์','Fouls per match',q=>pm(q,'fo'),q=>tr(`ทั้งหมด ${q.fo} ครั้ง`,`Total: ${q.fo}`),{x:1,d:1}],
 ['yc',4,'ใบเหลือง','Yellow cards',q=>q.yc,q=>tr(`เฉลี่ย ${ls1(q.yc/q.n)} ต่อแมตช์`,`${ls1(q.yc/q.n)} per match`),{t:q=>q.rc*1e-2}],
 ['rc',4,'ใบแดง','Red cards',q=>q.rc,q=>tr(`ใบเหลือง ${q.yc} ใบ`,`Yellow cards: ${q.yc}`),{t:q=>q.yc*1e-3}]];
const lsDef=(k,id)=>(k==='p'?LSp:LSt).find(x=>x[0]===id),lsFmt=(d,v)=>(d[6].d?v.toFixed(d[6].d):String(Math.round(v)))+(d[6].u||'');
/* จัดอันดับ  pos กรองตำแหน่ง */
function lsRank(A,k,id,pos){const ck=[k,id,pos||'all',A.n,A.Q.length].join();if(!A.rk||A.rkn!==A.n+'|'+A.Q.length){A.rk={};A.rkn=A.n+'|'+A.Q.length}if(A.rk[ck])return A.rk[ck];const d=lsDef(k,id),o=d[6],t=o.t||(()=>0);let l;
 if(k==='t')l=Object.values(A.T).filter(q=>q.n);else{let mx=0;for(const q of Object.values(A.T))mx=Math.max(mx,q.n);const mn=o.mn?mx*90*.38:1;l=[...A.P.values()].filter(q=>q.ap&&q.mn>=mn&&(!o.gk||q.pos==='g')&&(!pos||pos==='all'||q.pos===pos))}
 l=l.map(q=>({q,v:d[4](q)}));if(k==='p')l=l.filter(x=>x.v>0);return A.rk[ck]=l.sort((a,b)=>(o.lo?a.v-b.v:b.v-a.v)||t(b.q)-t(a.q)||(a.q.me?-1:b.q.me?1:0)||String(a.q.t+(a.q.p?pKey(a.q.p):'')).localeCompare(b.q.t+(b.q.p?pKey(b.q.p):'')))}
/* ทีมที่ผู้เล่นอยู่ในฤดูกาลนั้น และแถวของผู้เล่นเอง */
const lsIsMe=(A,k,q)=>{const c=A.mc!==undefined?A.mc:A.c;return k==='t'?q.t===c:A.P.has('me')?q.me:q.t===c};
/* ---------- ชิ้นส่วนหน้าตา ---------- */
const lsCol=c=>{const l=document.documentElement.dataset.mode==='light',b=c.c2||'#3E6B57',a=l&&lum(c.c1)>205?(lum(b)>205?'#3E6B57':b):c.c1;return mpKit([a])[0]},lsChv='<svg class="lqv" viewBox="0 0 10 16" aria-hidden="true"><path d="m2.500 2.500 5 5.500-5 5.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function lsAv(A,k,q,z){const c=lsC(A,q.t);if(k==='t')return`<span class="lqa" style="width:${z}px;height:${z}px">${crest(c,z-4)}</span>`;
 return`<span class="mpf lqa" style="width:${z}px;height:${z}px">${q.me?avt(Object.assign(lkMe(S,{mood:undefined}),kitOf(c),{num:0,nm:0}),z):`<span class="dsc">${mpSh(c,lsTeam(A,q.t).no.get(pKey(q.p))||'',q.pos==='g'?mpGk(0):0,Math.round(z*.74))}</span>`}${crest(c,Math.round(z*.42))}</span>`}
const lsNm=(k,q)=>k==='t'?esc(q.t):esc(tx(q.p.n));
/* การ์ดสามอันดับแรก แตะที่ไหนก็เข้าไปดูอันดับเต็ม */
function lsCard(A,k,id){const d=lsDef(k,id),ttl=`<span class="lqh"><b>${tr(d[2],d[3])}</b>${lsChv}</span>`;let b;
 if(A.cold||d[6].x&&A.Q.length)b=`${'<span class="lqr sk"><i></i><i></i></span>'.repeat(3)}`;
 else{const l=lsRank(A,k,id),row=(x,i)=>{const c=lsCol(lsC(A,x.q.t)),me=lsIsMe(A,k,x.q);return`<span class="lqr${me?' me':''}">${i>2?`<em>${i+1}</em>`:''}${lsAv(A,k,x.q,i>2?30:38)}<span class="n"${mpFit(lsNm(k,x.q),15.5,mpW()-196)}>${lsNm(k,x.q)}</span><b${i?'':` class="p" style="background-color:${c};color:${mpFg(c)}"`}>${lsFmt(d,x.v)}</b></span>`},mi=l.findIndex(x=>lsIsMe(A,k,x.q));b=l.slice(0,3).map(row).join('')+(mi>2?`<span class="lqm">${row(l[mi],mi)}</span>`:'');if(!l.length)b=`<span class="lqe">${tr('ยังไม่มีข้อมูล','Nothing here yet')}</span>`}
 return`<button class="pf lqc" data-lsd="${k}:${id}" aria-label="${tr(`${d[2]} ดูอันดับทั้งหมด`,`${d[3]}, see the full ranking`)}">${ttl}${b}</button>`}
/* ---------- หน้าหลัก ---------- */
let lsTab='p',lsWarm=0;
const LSh={p:['g','a','ga'],t:['gf','ga','cs']};
const lsSrc=()=>{const c=club(),f=S.fx;if(!c)return null;if(f&&f.y===S.yr&&f.c===c.n&&f.tb)return f;const h=(S.rlH||[])[0];return h&&h.y>=S.yr-1&&h.c===c.n&&h.tb?h:null};
const lsSeg=(on,at)=>`<div class="seg" role="tablist">${[['p',tr('นักเตะ','Players')],['t',tr('ทีม','Teams')]].map(([k,l])=>`<button role="tab" ${at}="${k}" class="${on===k?'on':''}" aria-selected="${on===k}">${l}</button>`).join('')}</div>`;
function lgStCard(){const f=lsSrc();if(!f)return'';let A=LSW.get(f.rl||f.tb);const cold=!A||A.id!==S.id;if(cold&&!lsWarm){lsWarm=setTimeout(()=>{try{if(S)lsGet(f)}catch(x){console.error(x)}lsWarm=0;if(S&&tab==='home'&&!$('#game').classList.contains('hid'))renderMain()},80)}if(!cold)try{A=lsGet(f)}catch(x){console.error(x);return''}else A={T:f.tb,cold:1};const on=Object.values(A.T).some(q=>A.cold?q[6]:q.n);
 return`<div class="lqs">${H2(tr('สถิติลีก','League stats'),sm2(ysn(f.y)))}${on?`${lsSeg(lsTab,'data-lst')}<div class="lqg">${LSh[lsTab].map(id=>lsCard(A,lsTab,id)).join('')}</div><button class="btn in sm m14" data-lso="${lsTab}">${tr(`ดูสถิติครบ ${(lsTab==='p'?LSp:LSt).length} รายการ`,`See all ${(lsTab==='p'?LSp:LSt).length} stats`)}</button>`:`<div class="pf s row" style="gap:12px">${ic('chart',44)}<p class="note sp">${tr('สถิติจะเริ่มขึ้นหลังจบนัดแรกของฤดูกาล','Stats appear after the first round of the season')}</p></div>`}</div>`}
/* ---------- หน้าเต็ม ---------- */
let LSG=null;
const lsSea=()=>{const o=[],f=S.fx;if(f&&f.tb&&f.y===S.yr&&(f.rl||f.i))o.push(f);(S.rlH||[]).forEach(h=>{if(h.tb&&!o.some(x=>x.y===h.y&&x.lg===h.lg))o.push(h)});return o};
function lsOpen(k,id){const l=lsSea();if(!l.length)return;spShut();const f=lsSrc()||l[0];LSG={f:l.includes(f)?f:l[0],tab:k,d:id||null,dir:!!id,pos:'all',n:40,st:{},was:S.run,k:-1};if(S.run){S.run=0;renderHud()}const el=$('#lsg');el.classList.remove('hid');lsDraw(1);el.scrollTop=0;el.focus&&el.setAttribute('tabindex','-1');lsRun()}
function lsClose(){if(!LSG)return;SWP=null;const w=LSG.was,el=$('#lsg');clearTimeout(LSG.t);LSG=null;el.classList.add('hid');el.innerHTML='';if(S&&w&&!S.dead){S.run=1;renderHud()}}
/* แมตช์ของผู้เล่นที่ยังไม่ได้คิด ทำทีละนัด ระหว่างนั้นเลื่อนหน้าจอได้ตามปกติ */
function lsRun(){if(!LSG||!S)return;clearTimeout(LSG.t);const A=lsGet(LSG.f);if(!A.Q.length)return;LSG.t=setTimeout(()=>{if(!LSG||!S)return;const q=A.Q[0];if(!q)return lsFill();const busy=SWP||performance.now()-(LSG.mv||0)<260;let ok=true;try{ok=MPD.has(q.e)||mpJob(q.e,busy?6:26);if(ok){A.Q.shift();lsMine2(A,q)}}catch(x){console.error(x);if(A.Q[0]===q)A.Q.shift()}if(!A.Q.length)return lsFill();lsRun()},busyMs())}
const busyMs=()=>LSG&&(SWP||performance.now()-(LSG.mv||0)<260)?14:2;
/* ตัวเลขพร้อมแล้ว เติมลงในการ์ดที่รออยู่โดยไม่ขยับหน้า */
function lsFill(){if(!LSG)return;const A=lsGet(LSG.f),el=$('#lsg');if(LSG.d)lsDraw();else{el.querySelectorAll('.lqc').forEach(b=>{const[k,id]=b.dataset.lsd.split(':');if(!lsDef(k,id)[6].x)return;const t=document.createElement('template');t.innerHTML=lsCard(A,k,id);b.replaceWith(t.content.firstChild)});toys(el)}}
const lsBody=k=>{const A=lsGet(LSG.f),D=k==='p'?LSp:LSt;return wPage((k==='p'?LSGp:LSGt).map((g,i)=>`<h3>${tx(g)}</h3>${D.filter(d=>d[1]===i).map(d=>lsCard(A,k,d[0])).join('')}`).join(''),{key:'ls'+k+(A.cold?1:0),root:$('#lsg'),cls:'mpc',span:'h3',solo:'*'})};
/* อันดับยาว ๆ บนจอกว้าง: แบ่งเป็นการ์ดเรียงกัน อ่านลงทีละคอลัมน์ */
const lsSpl=r=>{const n=Math.min(WDN,Math.ceil(r.length/6))||1,p=Math.ceil(r.length/n);return`<div class="wc w${n}">${Array.from({length:n},(_,i)=>`<div class="wcl"><section class="pf lqL">${r.slice(i*p,i*p+p).join('')}</section></div>`).join('')}</div>`};
function lsList(A,G=LSG){const{tab:k,d:id,pos}=G,d=lsDef(k,id);if(A.cold||d[6].x&&A.Q.length)return`<section class="pf lqL">${'<div class="lqx sk"><i></i><i></i></div>'.repeat(8)}</section>`;
 const l=lsRank(A,k,id,k==='p'&&!d[6].gk?pos:'all'),mi=l.findIndex(x=>lsIsMe(A,k,x.q)),n=k==='t'?l.length:G.n,row=(x,i)=>`<div class="lqx${lsIsMe(A,k,x.q)?' me':''}"><em>${i+1}</em>${lsAv(A,k,x.q,46)}<span class="n"><b${mpFit(lsNm(k,x.q),15.5,mpW()-(mpW()>350?229:222))}>${lsNm(k,x.q)}</b><small>${d[5](x.q)}</small></span><b class="v">${lsFmt(d,x.v)}</b></div>`;
 if(!l.length)return`<section class="pf lqL"><div class="emp">${ic('chart',46)}<p>${d[6].mn?tr('ยังไม่มีใครลงเล่นถึงเกณฑ์','No one has played enough minutes yet'):tr('ยังไม่มีข้อมูล','Nothing here yet')}</p></div></section>`;
 return`${mi>7?`<section class="pf lqL you"><h4>${k==='t'?tr('ทีมของคุณ','Your team'):l[mi].q.me?tr('อันดับของคุณ','Your rank'):tr('คนที่อันดับดีที่สุดในทีมคุณ','Best placed in your team')}</h4>${row(l[mi],mi)}</section>`:''}${WDN?lsSpl(l.slice(0,n).map(row)):`<section class="pf lqL">${l.slice(0,n).map(row).join('')}`}${l.length>n?`<button class="btn in sm m14" data-lsm="1">${tr(`ดูเพิ่ม เหลืออีก ${l.length-n} คน`,`Show more, ${l.length-n} left`)}</button>`:''}${WDN?'':'</section>'}${d[6].mn?`<p class="note lqn">${tr('นับเฉพาะคนที่ลงเล่นอย่างน้อย 38% ของเวลาทั้งหมด','Only players with at least 38% of possible minutes')}</p>`:''}`}
function lsDraw(all){const el=$('#lsg'),{f,tab:k,d:id}=LSG,A=lsGet(f),L=lsSea(),ct=lgHome(f.lg),d=id&&lsDef(k,id),md=Math.max(0,...Object.values(A.T).map(q=>q.n));
 const sea=`<label class="pick lqp"><span>${ysn(f.y)}</span>${L.length>1?ico('down'):''}${L.length>1?`<select data-lsy aria-label="${tr('เลือกฤดูกาล','Choose a season')}">${L.map((x,i)=>`<option value="${i}"${x===f?' selected':''}>${ysn(x.y)}${L.some(z=>z!==x&&z.lg!==x.lg)?' '+esc(lgn(x.lg)):''}</option>`).join('')}</select>`:''}</label>`;
 const D=k==='p'?LSp:LSt,G=k==='p'?LSGp:LSGt;
 el.classList.toggle('dp',!!id);el.innerHTML=`<div class="mpb"><div class="wrap"><button class="sbt r" data-lsx aria-label="${tr('กลับ','Back')}">${mpBkI}</button><div class="lqt">${lgBadge(f.lg,36)}<div><b>${esc(lgn(f.lg))}</b><small>${ct?esc(cn(ct))+tr(' ',', '):''}${tr(`นัดที่ ${md}`,ct?`round ${md}`:`Round ${md}`)}</small></div></div>${sea}</div></div>
 ${id?`<div class="mpt lqk"><div class="wrap"><label class="pick lqq"><span>${tr(d[2],d[3])}</span>${ico('down')}<select data-lss aria-label="${tr('เลือกสถิติ','Choose a stat')}">${G.map((g,i)=>`<optgroup label="${tx(g)}">${D.filter(x=>x[1]===i).map(x=>`<option value="${x[0]}"${x[0]===id?' selected':''}>${tr(x[2],x[3])}</option>`).join('')}</optgroup>`).join('')}</select></label></div>${k==='p'&&!d[6].gk?`<div class="hcf lqf">${LSP.map(p=>`<button data-lsf="${p[0]}" class="${LSG.pos===p[0]?'on':''}" aria-pressed="${LSG.pos===p[0]}">${tr(p[1],p[2])}</button>`).join('')}</div>`:''}</div>`:`<div class="mpt lqk"><div class="wrap">${lsSeg(k,'data-lsk')}</div></div>`}
 <div class="wrap mpc${id?' deep':''}" id="lsC">${id?lsList(A):lsBody(k)}</div>`;toys(el);const on=el.querySelector('.lqf .on');if(on)on.scrollIntoView({inline:'center',block:'nearest'});lsScr()}
function lsScr(){if(!LSG)return;LSG.mv=performance.now();const el=$('#lsg'),u=el.scrollTop>4;el.classList.toggle('stk',u);el.style.setProperty('--k',u?1:0)}
const lsTop=()=>$('#lsg').scrollTop;
$('#lsg').addEventListener('scroll',lsScr,{passive:true});
$('#lsg').addEventListener('click',e=>{const t=e.target.closest('[data-lsx],[data-lsd],[data-lsk],[data-lsf],[data-lsm]');if(!t||!LSG)return;const q=t.dataset,el=$('#lsg');
 if('lsx'in q){if(LSG.d&&!LSG.dir){LSG.d=null;lsDraw();el.scrollTop=LSG.st[LSG.tab]||0;lsScr()}else lsClose()}
 else if(q.lsd){LSG.st[LSG.tab]=lsTop();LSG.d=q.lsd.split(':')[1];LSG.pos='all';LSG.n=40;lsDraw();el.scrollTop=0;lsScr()}
 else if(q.lsk){if(q.lsk===LSG.tab)el.scrollTo({top:0,behavior:calmFx()?'auto':'smooth'});else swLs.go(q.lsk)}
 else if(q.lsf){LSG.pos=q.lsf;LSG.n=40;const x=el.querySelector('.lqf').scrollLeft;lsPick();el.querySelectorAll('.lqf button').forEach(b=>{const on=b.dataset.lsf===LSG.pos;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});t.scrollIntoView({inline:'center',block:'nearest',behavior:calmFx()?'auto':'smooth'})}
 else if(q.lsm){LSG.n+=80;const y=lsTop();lsPick(1);el.scrollTop=y}});
function lsPick(k){const c=$('#lsC');c.innerHTML=lsList(lsGet(LSG.f));toys(c);if(!k)$('#lsg').scrollTop=0;lsScr()}
$('#lsg').addEventListener('change',e=>{if(!LSG)return;const t=e.target;if('lsy'in t.dataset){LSG.f=lsSea()[+t.value]||LSG.f;LSG.st={};LSG.n=40;lsDraw();$('#lsg').scrollTop=0;lsScr();lsRun()}else if('lss'in t.dataset){LSG.d=t.value;LSG.n=40;if(lsDef(LSG.tab,LSG.d)[6].gk)LSG.pos='all';lsDraw();$('#lsg').scrollTop=0;lsScr()}});
document.addEventListener('click',e=>{const t=!LSG&&e.target.closest('#game [data-lso],#game [data-lsd],#game [data-lst]');if(!t)return;const q=t.dataset;if(q.lst){if(q.lst===lsTab)return;lsTab=q.lst;renderMain()}else if(q.lsd){const[k,id]=q.lsd.split(':');lsOpen(k,id)}else lsOpen(q.lso)});
/* ปัดซ้ายขวาสลับนักเตะกับทีม */
const swLs={root:()=>$('#lsg'),pane:()=>$('#lsC'),cls:'mpc',keys:()=>['p','t'],cur:()=>LSG.tab,html(k){const t=document.createElement('template');t.innerHTML=lsBody(k);return t.content.childNodes},st:k=>LSG.st[k]||0,mark(k){$('#lsg').querySelectorAll('[data-lsk]').forEach(b=>{const on=b.dataset.lsk===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})},go(k){LSG.st[LSG.tab]=lsTop();LSG.tab=k;lsTab=k;const y=LSG.st[k]||0;lsDraw();$('#lsg').scrollTop=y;lsScr()}};
/* รางวัลดาวซัลโวท้ายฤดูกาลให้ตรงกับอันดับในหน้าสถิติ */
function lsBoot(pos,g){const f=(S.rlH||[])[0];if(f&&f.y===S.yr&&f.rl&&f.rl.length>19)try{const l=lsRank(lsGet(f),'p','g');return!!(l[0]&&l[0].q.me)}catch(x){console.error(x)}return pos==='FW'&&g>=22&&R()<.5}
