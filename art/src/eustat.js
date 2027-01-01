/* ---------- สถิติถ้วยยุโรป ----------
   ใช้ตัวคิดเดียวกับสถิติลีก รายละเอียดแต่ละนัดสุ่มจากรหัสประจำนัด นักเตะที่ยิงในหน้าโปรแกรมจึงตรงกับดาวซัลโวเสมอ
   นัดของผู้เล่นใช้บันทึกแมตช์จริง  ประตูช่วงต่อเวลานับ จุดโทษตัดสินไม่นับ */
const EUST=new WeakMap();
function euStat(y,k){if(isB(k)){const C=bgC(k,y);if(!C)return null;const A=lsGet(C.F,.001);A.X=C;A.k=k;A.mc=y===S.yr?S.club:clubAt(y);return A}const R=euRec(y);if(!R)return null;const C=R.C[k];let A=EUST.get(C);
 if(!A||A.id!==S.id){A={id:S.id,y:R.y,k,X:C,L:t=>C.l&&C.l[t]||LG0[t]||(CLM[t]||{}).lg||'',lg:'',M0:17,P:new Map(),T:{},C:{},Q:[],q0:0,n:0,ix:0,rt:[],cold:1,
   /* เรตติ้งรายนัด ใช้จัดทีมประจำสัปดาห์ */rv:(ri,t,x,v)=>{if(v>=6.7||/^s?f$/.test(EURL[k][ri][0]))(A.rt[ri]=A.rt[ri]||[]).push({t,p:x.p,v,g:x.z.g,a:x.z.a,mn:x.mn})}};C.t.forEach(t=>{A.T[t]=lsT0(t);A.T[t].eu=1});EUST.set(C,A)}
 A.c=y===S.yr?S.club:clubAt(y);if(A.n<C.n)A.cold=1;return A}
/* บันทึกแมตช์ของผู้เล่นที่ตรงกับคู่นี้ */
function euLog(y,k,ri,g){const[st,leg]=EURL[k][ri];if(g.x==null)return null;if(isB(k)){const e=S.log.find(({m})=>m&&!m.cup&&m.ys===y&&m.n===ri+1&&m.sd!=null&&(m.c===g.H&&m.o===g.A&&m.h||m.c===g.A&&m.o===g.H&&!m.h));return e&&e.m.us===(e.m.h?g.x:g.y)&&e.m.th===(e.m.h?g.y:g.x)?e:null}const e=S.log.find(({m})=>m&&m.cup===k&&m.ys===y&&m.stg===st&&m.sd!=null&&(st==='lp'||st==='f'||(m.leg||0)===leg)&&(m.c===g.H&&m.o===g.A||m.c===g.A&&m.o===g.H));if(!e)return null;const h=e.m.c===g.H;return(st==='f'||!!e.m.h===h)&&e.m.us===(h?g.x:g.y)&&e.m.th===(h?g.y:g.x)?e:null}
/* ช่วงนาทีที่แต่ละคนอยู่ในสนาม */
const euSpan=(l,TT)=>l.forEach(x=>{x.f=x.in?90-x.mn:0;x.e=x.in||x.mn>=90?TT:x.mn;x.mn=x.e-x.f});
/* นาทีของแต่ละเหตุการณ์ อยู่ในช่วงที่คนนั้นยืนอยู่ในสนาม */
function euMin(L,G,q,TT,w){const ev=[],use=new Set(),at=(lo,hi)=>{let m=Math.floor(lo+q()*(Math.max(lo,hi)-lo+.999)),z=0;while(use.has(m)&&z++<14)m=m<hi?m+1:lo;use.add(m);return m};q();
 let E=null;if(w>=0){const l=L[w].E;E=[...l].reverse().find(e=>e.x.e===TT&&(!e.a||e.a.e===TT))||l[l.length-1]}
 for(const s of[0,1])L[s].E.forEach(e=>{let lo=Math.max(e.x.f,e.a?e.a.f:0)+1,hi=Math.min(e.x.f+e.x.mn,e.a?e.a.f+e.a.mn:TT,90);if(e===E){lo=Math.max(91,lo);hi=118}else if(lo>hi){lo=e.x.f+1;hi=Math.max(lo,Math.min(90,e.x.f+e.x.mn))}ev.push({m:at(lo,hi),s,k:e.k,p:e.x.p,a:e.a&&e.a.p})});
 for(const s of[0,1])L[s].forEach(x=>{const z=x.z,hi=Math.min(90,x.f+x.mn);if(z.r)ev.push({m:Math.max(2,x.f+x.mn),s,k:z.y>1?'y2':'r',p:x.p});if(z.y&&(!z.r||z.y>1))ev.push({m:at(x.f+1,z.r?Math.max(x.f+1,hi-4):hi),s,k:'y',p:x.p});for(let i=0;i<z.pm;i++)ev.push({m:at(x.f+4,hi),s,k:'pm',p:x.p})});
 return ev.sort((a,b)=>a.m-b.m||(a.k==='y2'||a.k==='r'?1:-1))}
/* นัดในลีก: ลำดับสุ่มเดียวกับ lsPair ทุกขั้น คนยิงจึงตรงกับสถิติลีก */
function bgGame(A,g,n){const r=srng(lsH(g.H+'|'+g.A+'|'+A.y+'|'+n)>>>0||1);r();const t=[g.H,g.A],c=t.map(x=>lsTeam(A,x)),G=[g.x,g.y],L=[lsXI(A,g.H,n,r),lsXI(A,g.A,n,r)],d=c[0].s-c[1].s,N={T:{[t[0]]:{pg:0},[t[1]]:{pg:0}}};L.forEach(l=>{l.E=[];euSpan(l,90)});
 lsPlay(N,t,L,G,r);const po=Math.max(.3,Math.min(.72,.5+d*.0029+.006+c[0].po-c[1].po+lsN(r)*.07)),U=[lsNum(c[0],d,1,G[0],G[1],po,r),lsNum(c[1],-d,0,G[1],G[0],1-po,r)],ev=euMin(L,G,srng(lsH(g.H+'|'+g.A+'|'+A.y+'|'+n+'|m')>>>0||1),90,-1);lsCore(L,U,G,r);return{t,L,U,G,N,ev,TT:90,c}}
/* หนึ่งนัดที่เกมสุ่มเอง: ตัวจริง ตัวสำรอง คนยิงพร้อมนาที ใบเตือน ยอดของทีม เรตติ้ง */
function euGame(A,ri,g){if(isB(A.k))return bgGame(A,g,ri+1);const C=A.X,[st,leg]=EURL[A.k][ri],r=srng(mix([C.s,st,leg,g.ix,'g'].join('|'))),t=[g.H,g.A],G=[g.x,g.y],TT=g.et||g.pk?120:90;r();r();
 const c=t.map(x=>lsTeam(A,x)),L=t.map(x=>lsXI(A,x,ri+1,r)),d=c[0].s-c[1].s,N={T:{[t[0]]:{pg:0},[t[1]]:{pg:0}}};
 L.forEach(l=>{l.E=[];l.W=1;euSpan(l,TT)});
 lsPlay(N,t,L,G,r);const po=Math.max(.3,Math.min(.72,.5+d*.0029+(g.fin?0:.006)+c[0].po-c[1].po+lsN(r)*.07)),U=[lsNum(c[0],d,g.fin?0:1,G[0],G[1],po,r),lsNum(c[1],-d,0,G[1],G[0],1-po,r)];
 const ev=euMin(L,G,srng(mix([C.s,st,leg,g.ix,'m'].join('|'))),TT,g.et?G[0]>G[1]?0:1:-1);
 lsCore(L,U,G,r);return{t,L,U,G,N,ev,TT,c}}
/* คิดเพิ่มทีละนัดไม่เกิน ms  คืนค่า true เมื่อครบทุกนัดที่จบแล้ว */
function euStep(A,ms){if(isB(A.k)){lsGet(A.X.F,ms);return!A.cold}const t0=performance.now(),C=A.X;while(A.n<C.n){const M=euMs(A.k,C,A.n),fin=EURL[A.k][A.n][0]==='f';for(;A.ix<M.length;A.ix++){if(performance.now()-t0>ms)return false;const g=M[A.ix],ri=A.n;lsRes(A.T[g.H],fin?null:1,g.x,g.y);lsRes(A.T[g.A],fin?null:0,g.y,g.x);const e=euLog(A.y,A.k,ri,g);if(e)try{lsMine(A,e);A.Q[A.Q.length-1].ri=ri;continue}catch(x){console.error(x)}
   const G=euGame(A,ri,g);for(const s of[0,1]){A.T[G.t[s]].pg+=G.N.T[G.t[s]].pg;G.L[s].forEach(x=>{if(x.v)A.rv(ri,G.t[s],x,x.v)})}lsPut(A,G.t,G.L,G.U,G.G)}A.n++;A.ix=0}A.cold=0;return true}
/* ทีมยอดเยี่ยม 4-3-3  ri = รอบ หรือ -1 ทั้งรายการ (ต้องลงเล่นเกินครึ่งของทีม) */
function euXI(A,ri){let l;if(ri<0){l=[...A.P.values()].filter(q=>q.rn&&q.rn>=Math.max(2,A.T[q.t].n*.55)).map(q=>({t:q.t,p:q.p,v:q.rs/q.rn+Math.min(.5,(q.g+q.a)*.025)+A.T[q.t].n*.012,s:q.rs/q.rn,g:q.g,a:q.a}))}else l=(A.rt[ri]||[]).map(q=>({...q,s:q.v,v:q.v+(q.g*.05+q.a*.02)}));
 l.sort((a,b)=>b.v-a.v||pKey(a.p).localeCompare(pKey(b.p)));const u=new Set(),pk=(ks,n)=>{const o=[];for(const ps of ks)for(const x of l){if(o.length>=n)break;if(u.has(x)||!ps.includes(lsPos(x.p)))continue;u.add(x);o.push(x)}return o},lr=p=>{const r=roleOf(p);return r==='l'?0:r==='r'?2:1};
 const gk=pk(['g'],1),cb=pk([['cb'],['fb']],2),fb=pk([['fb'],['cb']],2),m=pk([['m'],['w']],3),st=pk([['st'],['w']],1),w=pk([['w'],['st'],['m']],2);fb.sort((a,b)=>lr(a.p)-lr(b.p));w.sort((a,b)=>lr(a.p)-lr(b.p));
 const o=[[gk[0],.5,.905],[fb[0],.13,.67],[cb[0],.373,.715],[cb[1],.627,.715],[fb[1],.87,.67],[m[0],.5,.475],[m[1],.19,.435],[m[2],.81,.435],[w[0],.16,.195],[st[0],.5,.12],[w[1],.84,.195]].filter(x=>x[0]);return o}
