/* ---------- ถ้วยยุโรปทั้งรายการ ----------
   ทุกถ้วยมี 36 ทีม รอบลีก (UCL กับ UEL ทีมละ 8 นัด UECL 6 นัด) เพลย์ออฟ แล้วน็อกเอาต์ถึงนัดชิง ตามรูปแบบจริงของยูฟ่า
   เก็บในเซฟที่ S.euT: [{y, C:{UCL:{t:[36 ทีม], l:{ทีม:ลีก}, v,q โปรแกรม, s รหัสสุ่ม, n รอบที่จบแล้ว, r ผลรอบลีก, K:{รอบ:[ผล]}, u:{ผลนัดของผู้เล่น}}}}]
   ผลของคู่อื่นคิดจากรหัสประจำนัด แล้วจดลง r และ K เมื่อถึงวันแข่ง ตาราง สายแข่ง สถิติ ข่าว ใช้ผลชุดเดียวกันทั้งหมด */
/* โปรแกรมรอบลีกที่คำนวณไว้: คู่ละ 2 ตัวอักษร (ช่องเหย้า ช่องเยือน) นัดคั่นด้วย |  ทุกทีมเจอทุกโถ ไม่เหย้าหรือเยือนติดกันสามนัด */
const EUP={8:['01g2a5c7d8k3n6u49oflqehrsbixjytmwpvz|2c5fe01k8i3s4t6v7wbql9pdraxgyhmnouzj|56801b943mj2x7apekhnocifgzudqwslrvyt|236gf17ql4p80yv5aecidjkhbuz9nomstxwr|4e89h3b6m5o7z0r1s2cgfadwijklntpvxquy|0a3d7h4n6p1z2r5uy8gb9sextcwfjklmqivo|1234670j5o8x9dbfhcgmatvepqkzlryiunsw|45782lq0i1t3w6dhe9manbjgcvfyoprkxszu', 'c1d24iq6j8w0z3s5u7amneofpg9tbvxhlryk|0n2p5j7l1w3y6s8ur4fagbhceqi9mdkotxvz|123d4e5f6g7h89b0lczanipkmsouxjvqwryt|0123f4g597a8t6dhbncoueqlixjykzpvrmsw|45780ah63ql1m29dcgkbeyfzjnwitouprvxs|67801be3o42x5rdpgjhkauy9scvfimntqwzl|346k8mp5i70vx1y2aebf9lqhcwgrtdojsnzu|562c1ok0n34z7tv8e9fijadxhsrbwglpmquy'],6:['5ej10o4sw2x3h87i9kr6paqbcfgdzlumvnyt|142hi0n53r8js7o96yawbxkctgdzeufvlpmq|30561gk2m4b8al7z9vhefnqdcyjtwiroupsx|254b0fl3v169g7da8uempcohisnrxjyktqzw|0781a34d2q5tf6c9bmjhregwlinkpsozxuvy|923c1pu0y4z57aeb6nt8dligsfhxmjkoqvwr', '825b1ev0y3z46d7n9waxclifgphqrjskomut|41250r3oe7m6j9t8pabyfckhdswgqilznvxu|601739a45ci2f8blgduexhmjnkpstqovyrzw|03l52t4pw196hacb8i7udmenjgvfkyroqxsz|d04hn13j5qx2b89gaks76zcretfolimuwpvy|2fg30mk41su57ar6o9qb8vheyczdtlpniwjx']};
const EUKS=['UCL','UEL','UECL'],EURD=k=>{const o=[];for(let i=1;i<=EUC[k].lp;i++)o.push(['lp',i]);for(const s of['po','r16','qf','sf'])o.push([s,1],[s,2]);o.push(['f',0]);return o},EURL=Object.fromEntries(EUKS.map(k=>[k,EURD(k)]));
/* วันแข่งตามปฏิทินจริงของยูฟ่า (พุธของสัปดาห์นั้น) UCL อังคารกับพุธ UEL และ UECL พฤหัสบดี */
const EUDT={UCL:[[9,16],[9,30],[10,21],[11,4],[11,25],[12,9],[1,20],[1,28]],UEL:[[9,23],[9,30],[10,21],[11,4],[11,25],[12,9],[1,21],[1,28]],UECL:[[9,30],[10,21],[11,4],[11,25],[12,9],[12,16]]},EUDK=[[2,17],[2,24],[3,10],[3,17],[4,8],[4,15],[4,29],[5,6]],EUDF={UCL:[5,30,6],UEL:[5,20,3],UECL:[5,27,3]};
function euDay(y,k,ri,ix){if(isB(k))return bgWh(k,y,ri,ix).t;const N=EUC[k].lp,[st]=EURL[k][ri],fin=st==='f',d=fin?EUDF[k]:ri<N?EUDT[k][ri]:EUDK[ri-N],t=Date.UTC(d[0]<7?y+1:y,d[0]-1,d[1]),w=fin?d[2]:3,q=new Date(t).getUTCDay(),b=t+(((w-q+10)%7)-3)*DAY;if(fin)return b;if(k!=='UCL')return b+DAY;const tot=st==='lp'?18:st==='qf'?4:st==='sf'?2:8;return b-(st==='lp'&&ri===N-1?0:ix<tot/2?DAY:0)}
const euKick=(k,ri,ix)=>EURL[k][ri][0]==='f'?'18:00':EURL[k][ri][0]==='lp'&&ri<EUC[k].lp-1&&ix%9<3?'18:45':'21:00',euWhen=(y,k,ri,ix)=>isB(k)?bgWh(k,y,ri,ix):({t:euDay(y,k,ri,ix),k:euKick(k,ri,ix)}),euRi=(k,st,leg,md)=>EURL[k].findIndex(x=>x[0]===st&&(st==='lp'?x[1]===md:x[1]===(leg||0)));
/* ตำแหน่งของรอบบนเส้นเวลาฤดูกาล แทรกระหว่างนัดลีกที่วันแข่งคร่อมอยู่ ลำดับในบันทึกจึงตรงกับวันที่เสมอ */
const EUAC=new WeakMap();
function euAt(y,k,ri){const f=S.fx&&S.fx.y===y&&S.fx.list?S.fx:null,M=f?f.M0:38,key=k+ri;let c;if(f){c=EUAC.get(f);if(!c)EUAC.set(f,c={lg:f.list.filter(x=>!x.cup).map(x=>x.at)});if(c[key])return c[key]}
 const T=euDay(y,k,ri,99),raw=n=>.03+(n-.5)*.95/M,at=n=>{const v=f&&c.lg[n-1-(f.off||0)];return v!=null?v:raw(n)};let n=0;while(n<M&&mpSat(y,n+1,M)+DAY<T)n++;
 const pv=ri?euAt(y,k,ri-1)+.003:0,v=+Math.max(pv,n<1?at(1)*.6:n>=M?Math.min(.995,at(M)+.012+ri*.0006):at(n)+(at(n+1)-at(n))*(.44+EUKS.indexOf(k)*.06)).toFixed(4);if(c)c[key]=v;return v}
/* ---------- คัดทีมเข้าร่วม ---------- */
const euG=r=>r()+r()+r()+r()-2,euLgs=()=>Object.keys(EUQ);
function euField(y){const r=srng(mix(wsd()+'|'+y+'|field'));r();const in_={},set=(n,k)=>{if(k)in_[n]=k;else delete in_[n]},LG={};
 if(y<=W0){for(const k of EUKS)EUR0[k].split(';').forEach(n=>set(n,k))}
 else{const O=S.euO&&S.euO.y===y-1?S.euO.o:{};for(const lg of euLgs()){const T=lgTeams(lg);let o=(O[lg]||[]).slice();if(o.length<7){const sc={};T.forEach(n=>sc[n]=tStr(oppC(n,lg))+euG(r)*6);o=T.slice().sort((a,b)=>sc[b]-sc[a])}
   o.slice(0,8).forEach((n,i)=>{const k=euSlot(lg,i+1,n+'n'+(y-1));if(k)set(n,k)});
   const h=lgHome(lg),cw=((S.cupH||[]).find(x=>x.y===y-1&&x.h===h)||{}).ch||(()=>{try{return honSim('c:'+h,y-1)}catch(e){return null}})();if(cw&&in_[cw]!=='UCL'&&(T.includes(cw)||CLM[cw]&&CLM[cw].home===h))set(cw,'UEL')}
  const W=(S.euW||{})[y-1]||{};if(W.UCL)set(W.UCL,'UCL');if(W.UEL)set(W.UEL,'UCL');if(W.UECL&&in_[W.UECL]!=='UCL')set(W.UECL,'UEL')}
 for(const n in S.euqM||{}){const q=S.euqM[n];if(q&&q.y===y&&(y>W0||q.comp))set(n,q.comp)}
 /* สโมสรปัจจุบันของเซฟเก่าที่แข่งอยู่แล้ว */const f=S.fx;if(f&&f.y===y&&f.eu&&!f.eu.v)set(f.c,f.eu.k);else if(f&&f.y===y&&!f.eu&&f.i>0&&EUQ[f.lg]&&!S.euT)set(f.c,null);
 const cnt=k=>Object.values(in_).filter(x=>x===k).length,st=n=>tStr(CLM[n]||oppC(n,LG0[n])),keep=f&&f.y===y&&f.eu?f.c:'';
 /* ชาติอื่น ๆ: แชมป์ลีกชาติใหญ่ได้ไป UCL ที่เหลือไล่ลงมา */
 const cand=[];for(const l in EUXL){const o=EUXL[l].l.filter(n=>!in_[n]).map(n=>[n,st(n)+euG(r)*5]).sort((a,b)=>b[1]-a[1]);o.forEach(([n,s],i)=>cand.push({n,l,i,a:s+(i?0:5)+euG(r)*2.500,b:s*.3+euG(r)*7+(i?0:4)}))}
 const per={},take=(k,key,mx,pos)=>{let need=36-cnt(k);cand.sort((a,b)=>b[key]-a[key]);for(const c of cand){if(need<=0)break;if(in_[c.n]||c.i>pos||(per[k+c.l]||0)>=mx)continue;set(c.n,k);per[k+c.l]=(per[k+c.l]||0)+1;need--}};
 for(const[a,b]of[['UCL','UEL'],['UEL','UECL']]){const l=Object.keys(in_).filter(n=>in_[n]===a&&n!==keep).sort((x,y)=>st(x)-st(y));while(cnt(a)>36&&l.length)set(l.shift(),b)}{const l=Object.keys(in_).filter(n=>in_[n]==='UECL'&&n!==keep).sort((x,y)=>st(x)-st(y));while(cnt('UECL')>36&&l.length)set(l.shift(),null)}
 take('UCL','a',1,0);take('UCL','a',2,1);take('UEL','a',2,2);take('UEL','a',3,3);take('UECL','b',2,3);take('UECL','b',9,9);
 const C={};for(const k of EUKS){const ns=Object.keys(in_).filter(n=>in_[n]===k).slice(0,36),sc={};ns.forEach(n=>sc[n]=st(n)+euG(r)*3);C[k]=euDraw(k,y,ns.sort((a,b)=>sc[b]-sc[a]),r)}return{y,C}}
const euHm=(n,l)=>{const c=CLM[n];return c&&c.home||lgHome(l&&l[n]||LG0[n]||(c&&c.lg)||'')};
const EUPR={},euPar=(k,v)=>EUPR[EUC[k].lp+'_'+v]||(EUPR[EUC[k].lp+'_'+v]=EUP[EUC[k].lp][v].split('|').map(s=>{const o=[];for(let i=0;i<s.length;i+=2)o.push([u36(s[i]),u36(s[i+1])]);return o}));
/* ที่พักผลคำนวณของแต่ละถ้วย ล้างเองเมื่อมีผลใหม่ */
const EUTB=new WeakMap(),euCh=C=>{let c=EUTB.get(C);const g=C.n+'|'+C.r.length+'|'+C.s;if(!c||c.g!==g)EUTB.set(C,c={g});return c};
/* จับสลากรอบลีก: วางทีมลงช่องในโถของตัวเอง เลี่ยงทีมชาติเดียวกัน และเจอทีมจากชาติเดียวกันไม่เกินสองทีม */
function euDraw(k,y,ns,r){const v=Math.floor(r()*2),E=euPar(k,v).flat(),P=EUC[k].lp===8?9:6,l={};ns.forEach(n=>{if(!CLM[n])l[n]=LG0[n]||Object.keys(EUQ).find(g=>lgTeams(g).includes(n))||''});const t=[];for(let p=0;p<36;p+=P)t.push(...ns.slice(p,p+P).map(n=>[r(),n]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]));
 const H=t.map(n=>euHm(n,l)),adj=t.map(()=>[]);E.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});const cost=i=>{let c=0;const m={};for(const j of adj[i]){if(H[j]===H[i])c+=10;m[H[j]]=(m[H[j]]||0)+1}for(const q in m)if(m[q]>2)c+=m[q]-2;return c};
 const all=()=>t.reduce((a,_,i)=>a+cost(i),0);let cur=all();for(let z=0;z<9000&&cur&&(z<1600||cur>9);z++){const bad=t.map((_,i)=>i).filter(i=>cost(i)),i=bad[Math.floor(r()*bad.length)],p=Math.floor(i/P)*P,j=p+Math.floor(r()*P);if(i===j)continue;const sw=()=>{[t[i],t[j]]=[t[j],t[i]];[H[i],H[j]]=[H[j],H[i]]};sw();const c=all();if(c<=cur||r()<(z%900<60?.25:.01))cur=c;else sw()}
 const D={t,...(Object.keys(l).length?{l}:{}),v,s:Math.floor(r()*1e9),n:0,r:'',K:{},u:{}};if(cur>9)euTidy(k,D,new Set());return D}
/* สลับทีมที่ไม่ได้ล็อกไว้ ให้ไม่มีคู่จากชาติเดียวกันเหลืออยู่ ใช้ตอนแปลงเซฟเก่า */
function euTidy(k,C,lock){const E=euPar(k,C.v).flat(),H=C.t.map(n=>euHm(n,C.l)),r=srng(mix(C.s+'tidy')),f=C.t.map((n,i)=>i).filter(i=>!lock.has(C.t[i])),all=()=>{let c=0;for(const[a,b]of E)if(H[a]===H[b])c++;return c};r();let cur=all();for(let z=0;z<6000&&cur;z++){const i=f[Math.floor(r()*f.length)],j=f[Math.floor(r()*f.length)];if(H[i]===H[j])continue;const sw=()=>{[C.t[i],C.t[j]]=[C.t[j],C.t[i]];[H[i],H[j]]=[H[j],H[i]]};sw();const c=all();if(c<=cur)cur=c;else sw()}EUTB.delete(C)}
/* ---------- ผลการแข่งขัน ---------- */
const euO=(C,n)=>oppC(n,C.l&&C.l[n]||LG0[n]||''),EUSC=new WeakMap(),euS=(C,n)=>{let c=EUSC.get(C);if(!c)EUSC.set(C,c={});return c[n]!=null?c[n]:c[n]=tStr(euO(C,n))},euRds=(k,C)=>{const q=euPar(k,C.v);return C.q?C.q.map(i=>q[i]):q},euKey=(k,ri)=>EURL[k][ri].join('');
/* คู่แข่งขันของรอบ ri: [{H,A,ix,x,y,sf}] ผลมีเมื่อจบแล้ว */
function euMs(k,C,ri){if(isB(k))return bgMs(C,ri);const[st,leg]=EURL[k][ri];if(st==='lp')return euRds(k,C)[ri].map(([a,b],ix)=>{const o={H:C.t[a],A:C.t[b],ix,ri,st};if(ri<C.n){const p=(ri*18+ix)*2;o.x=u36(C.r[p]);o.y=u36(C.r[p+1])}return o});
 const T=euTies(k,C,st);if(!T)return[];return T.map((t,ix)=>{const sw=C.w&&C.w[st+ix],h=leg===1?!!sw:leg===2?!sw:true,o={H:h?t.a:t.b,A:h?t.b:t.a,ix,ri,st,leg,fin:st==='f'?1:0,tie:t},q=(C.K[euKey(k,ri)]||[])[ix];if(q){o.x=u36(q[0]);o.y=u36(q[1]);if(q[2]==='e')o.et=1;if(q[2]==='p')o.pk=[u36(q[3]),u36(q[4])]}return o})}
/* ตารางรอบลีก  w: '' รวม h เหย้า a เยือน  n: หลังจบนัดที่ n */
function euTab(k,C,w='',n=99){n=Math.min(n,C.n,EUC[k].lp);const ck='t'+w+n,c=euCh(C);if(c[ck])return c[ck];const T={};C.t.forEach(t=>T[t]={t,n:0,w:0,d:0,l:0,f:0,a:0,p:0,aw:0,ag:0,fm:[]});
 for(let i=0;i<n;i++)euMs(k,C,i).forEach(g=>[[g.H,g.x,g.y,1],[g.A,g.y,g.x,0]].forEach(([t,a,b,h])=>{const q=T[t],z=a>b?'W':a===b?'D':'L';q.fm.push({z,o:h?g.A:g.H,h,a,b});if(w&&(w==='h')!==!!h)return;q.n++;q.f+=a;q.a+=b;if(z==='W'){q.w++;q.p+=3;if(!h)q.aw++}else if(z==='D'){q.d++;q.p++}else q.l++;if(!h)q.ag+=a}));
 if(isB(k)){/* ลีก: เรียงแบบเดียวกับตารางคะแนนของเกม */const F=C.F;if(F.r0&&!w&&n>=C.n)for(const t in T){const q=F.tb[t];Object.assign(T[t],{n:q[6],w:q[1],d:q[2],l:q[3],f:q[4],a:q[5],p:q[0]})}return c[ck]=Object.values(T).sort((a,b)=>b.p-a.p||(b.f-b.a)-(a.f-a.a)||b.f-a.f||a.t.localeCompare(b.t))}
 const st={};C.t.forEach(t=>st[t]=euS(C,t));return c[ck]=Object.values(T).sort((a,b)=>b.p-a.p||(b.f-b.a)-(a.f-a.a)||b.f-a.f||b.ag-a.ag||b.w-a.w||b.aw-a.aw||(n?0:st[b.t]-st[a.t])||a.t.localeCompare(b.t))}
const euRank=(k,C)=>{const l=euTab(k,C).map(x=>x.t);(C.z||[]).forEach(([a,b])=>{const i=l.indexOf(a),j=l.indexOf(b);if(i>=0&&j>=0)[l[i],l[j]]=[b,a]});return l};
/* สายน็อกเอาต์แบบจริง: 9/10 พบ 23/24, 11/12 พบ 21/22, 13/14 พบ 19/20, 15/16 พบ 17/18  ผู้ชนะพบ 7/8, 5/6, 3/4, 1/2 ตามลำดับ */
const EUPO=[[10,11,20,21],[12,13,18,19],[8,9,22,23],[14,15,16,17]],EUQ8=[[4,5],[2,3],[6,7],[0,1]];
const euBits=C=>{const r=srng(mix(C.s+'draw'));r();return Array.from({length:12},()=>r()<.5?1:0)};
function euTies(k,C,st){const c=euCh(C),q='T'+st;return q in c?c[q]:c[q]=euTie0(k,C,st)}
function euTie0(k,C,st){const N=EUC[k].lp,I={po:0,r16:1,qf:2,sf:3,f:4}[st];if(C.n<N+I*2)return null;const R=euRank(k,C),B=C.b||euBits(C),rk=n=>R.indexOf(n),o=[];
 if(st==='po'){for(let j=0;j<8;j++){const s=j>>2,i=j&3,p=EUPO[i];o.push({a:R[p[(s+B[i])%2]],b:R[p[2+(s+B[i+4])%2]],j})}return o}
 if(st==='r16'){for(let j=0;j<8;j++){const s=j>>2,i=j&3;o.push({a:R[EUQ8[i][(s+B[i+8])%2]],b:euWinr(k,C,'po',j),j})}return o}
 const pv={qf:'r16',sf:'qf',f:'sf'}[st],n={qf:4,sf:2,f:1}[st];for(let j=0;j<n;j++){let a=euWinr(k,C,pv,j*2),b=euWinr(k,C,pv,j*2+1);if(rk(b)<rk(a))[a,b]=[b,a];o.push({a,b,j})}return o}
/* สกอร์รวมของคู่ i: [ประตูของ a, ประตูของ b, จุดโทษ] */
function euAgg(k,C,st,i){const c=euCh(C),q='A'+st+i;return q in c?c[q]:c[q]=euAgg0(k,C,st,i)}
function euAgg0(k,C,st,i){const ri=euRi(k,st,st==='f'?0:1),t=euTies(k,C,st);if(!t||!t[i])return null;const T=t[i],M=(st==='f'?[ri]:[ri,ri+1]).filter(x=>x<C.n).map(x=>euMs(k,C,x)[i]),o={a:T.a,b:T.b,l:M,x:0,y:0};M.forEach(m=>{const h=m.H===T.a;o.x+=h?m.x:m.y;o.y+=h?m.y:m.x;if(m.pk)o.pk=h?m.pk:[m.pk[1],m.pk[0]];if(m.et)o.et=1});o.done=C.n>ri+(st==='f'?0:1);if(o.done)o.w=o.x>o.y||o.x===o.y&&o.pk&&o.pk[0]>o.pk[1]?T.a:T.b;return o}
const euWinr=(k,C,st,i)=>{const q=euAgg(k,C,st,i);return q&&q.w};
const euPens=(r,h)=>{const q=[[5,4],[4,3],[4,2],[5,3],[3,2],[4,1],[6,5],[7,6],[3,1]][Math.floor(r()*9)];return h?q:[q[1],q[0]]};
/* โอกาสยิงของคู่ที่เกมสุ่มเอง ต่างชั้นกันมากผลห่างกว่าในลีก */
const euXg=(a,b,h)=>Math.max(.24,Math.min(3.7,1.28*Math.exp((a-b)/29)))+(h?.16:-.05);
/* คิดผลหนึ่งนัด  salt เปลี่ยนชุดสุ่ม */
function euSim(k,C,g,salt=''){const[st,l_]=EURL[k][g.ri],leg=st==='lp'?0:l_,r=srng(mix([C.s,st,l_,g.ix,salt].join('|')));r();r();const a=euS(C,g.H),b=euS(C,g.A);let x=Math.min(9,poisS(g.fin?euXg(a,b,0)+.05:euXg(a,b,1),r)),y=Math.min(9,poisS(g.fin?euXg(b,a,0)+.05:euXg(b,a,0),r)),e='';
 if(leg===2||g.fin){let X=x,Y=y;if(leg===2){const q=euMs(k,C,g.ri-1)[g.ix];X+=q.H===g.H?q.x:q.y;Y+=q.H===g.H?q.y:q.x}
  if(X===Y){const w=r()<.5+(a-b)/110+(g.fin?0:.04);if(r()<.42){w?x++:y++;e='e'}else e='p'+euPens(r,w).map(b36).join('')}}return b36(x)+b36(y)+e}
const euPend=(y,k,ri)=>{const f=S.fx,[st,leg]=EURL[k][ri];return!!(f&&f.y===y&&f.eu&&f.eu.k===k&&f.list.slice(f.i).some(x=>x.cup===k&&x.stg===st&&(st==='lp'?x.md===leg:(x.leg||0)===leg)))};
function euCommit(R,k){const C=R.C[k],ri=C.n,[st]=EURL[k][ri],o=euMs(k,C,ri).map(g=>{const u=C.u[euKey(k,ri)+':'+g.ix];return u||euSim(k,C,g)});if(st==='lp')C.r+=o.join('');else C.K[euKey(k,ri)]=o;C.n++;for(const q in C.u)if(q.startsWith(euKey(k,ri)+':'))delete C.u[q]}
/* เลื่อนผลให้ทันเวลาปัจจุบันของฤดูกาล  to = บังคับให้จบถึงรอบนั้น */
function euSync(R,k,to=-1,mx=99){const C=R.C[k],N=EURL[k].length,now=S.yr>R.y?9:S.prog;let g=0;while(C.n<N&&C.n<=mx&&g++<30){const u=Object.keys(C.u).some(q=>q.startsWith(euKey(k,C.n)+':'));if(C.n>to&&!(now>=euAt(R.y,k,C.n)||u))break;if(C.n>to&&now<9&&euPend(R.y,k,C.n))break;euCommit(R,k)}return C}
/* ข้อมูลของฤดูกาล y สร้างเมื่อเรียกครั้งแรก เก็บเต็มสามฤดูกาลล่าสุด */
function euRec(y=S.yr){if(!S||y<W0)return null;lgBase();let R=(S.euT||[]).find(x=>x.y===y);if(R)return R;if(y!==S.yr)return null;if(!LGM)lgApply();R=euField(y);const f=S.fx,old=f&&f.y===y&&f.eu&&!f.eu.v;S.euT=[R,...(S.euT||[])].sort((a,b)=>b.y-a.y).filter(x=>x.y>y-3);if(old)try{euOld(R,f)}catch(e){console.error(e);f.eu.v=1}return R}
const euIn=(R,n)=>R&&EUKS.find(k=>R.C[k].t.includes(n));
/* ---------- เซฟเก่าที่แข่งค้างอยู่ ----------
   เดิมมีแค่นัดของทีมเรา คู่แข่งในตารางเป็นเลขสุ่ม  สร้างรายการที่เหลือให้ครบรอบผลที่เล่นไปแล้ว: คู่แข่ง สกอร์ อันดับ และเส้นทางน็อกเอาต์เดิมทั้งหมด */
function euOld(R,f){const e=f.eu,k=e.k,C=R.C[k],U=f.c,N=EUC[k].lp,lg=S.log.filter(x=>x.m&&x.m.cup===k&&x.m.ys===f.y&&x.m.c===U).sort((a,b)=>a.i-b.i).map(x=>x.m),pend=f.list.slice(f.i).filter(x=>x.cup===k);
 const L=[...lg.filter(m=>m.stg==='lp').map(m=>({o:m.o,lg:m.olg,h:m.h?1:0,u:m.us,t:m.th})),...pend.filter(x=>x.stg==='lp').map(x=>({o:x.o,lg:x.olg,h:x.h?1:0,it:x}))];
 /* ย้ายกลางฤดูกาลหรือบันทึกเก่าหาย: เติมนัดที่ขาดจากยอดรวม */let miss=N-L.length;while(miss-->0){const q=C.t.filter(n=>n!==U&&!L.some(x=>x.o===n)&&euHm(n,C.l)!==euHm(U,C.l)),h=L.filter(x=>x.h).length<N/2?1:0;L.unshift({o:q[aHash(U+miss)%q.length],h,u:null})}
 const put=(n,i)=>{const j=C.t.indexOf(n);if(j>=0){[C.t[i],C.t[j]]=[C.t[j],C.t[i]]}else euRepl(R,k,i,n)};
 const ui=C.t.indexOf(U),P=euPar(k,C.v),mine=P.map((rd,i)=>{const g=rd.find(x=>x[0]===ui||x[1]===ui);return{i,h:g[0]===ui?1:0,s:g[0]===ui?g[1]:g[0]}}),q=[],used=new Set();
 L.forEach(x=>{const z=mine.find(m=>!used.has(m.i)&&m.h===x.h);used.add(z.i);q.push(z.i);x.s=z.s});C.q=q;L.forEach(x=>{if(C.t[x.s]!==x.o)put(x.o,x.s)});L.forEach(x=>{if(C.t[x.s]!==x.o)put(x.o,x.s)});for(const q of EUKS)euTidy(q,R.C[q],new Set(q===k?[U,...L.map(x=>x.o)]:[]));
 const rds=euRds(k,C),done=L.filter(x=>!x.it).length;L.forEach((x,i)=>{const ix=rds[i].findIndex(g=>g[0]===ui||g[1]===ui);x.ix=ix;if(x.it){x.it.md=i+1;x.it.ix=ix}else if(x.u!=null)C.u['lp'+(i+1)+':'+ix]=b36(Math.min(35,x.h?x.u:x.t))+b36(Math.min(35,x.h?x.t:x.u))});
 const fixAt=()=>{let p=S.prog;f.list.slice(f.i).filter(x=>x.cup===k).forEach(x=>{const ri=euRi(k,x.stg,x.leg,x.md);p=Math.max(p+.0012,euAt(f.y,k,ri));x.at=+p.toFixed(4)});const a=f.list.slice(0,f.i);f.list=a.concat(f.list.slice(f.i).sort((x,y)=>x.at-y.at))};
 if(done<N){euSync(R,k,done-1);fixAt();e.v=2;const t=euTab(k,C).find(x=>x.t===U);if(t.n===e.lp.n)e.lp={p:t.p,w:t.w,d:t.d,l:t.l,gf:t.f,ga:t.a,n:t.n};return}
 /* รอบลีกจบแล้ว: หาชุดผลของคู่อื่นที่ทำให้อันดับของเราเท่าเดิม */
 const keepU={...C.u},rk=e.rk||25,s0=C.s;let best=null;for(let z=0;z<500;z++){C.s=s0+z*7919;C.n=0;C.r='';C.u={...keepU};EUTB.delete(C);for(let i=0;i<N;i++)euCommit(R,k);const p=euTab(k,C).findIndex(x=>x.t===U)+1,d=Math.abs(p-rk);if(!best||d<best[0])best=[d,C.s,C.r];if(!d)break}
 C.s=best[1];C.r=best[2];C.n=N;C.u={};EUTB.delete(C);C.z=[];
 const ko=lg.filter(m=>m.stg!=='lp'),path=[];for(const st of['po','r16','qf','sf','f']){const ms=ko.filter(m=>m.stg===st),pd=pend.filter(x=>x.stg===st);if(ms.length||pd.length)path.push({st,o:(ms[0]||pd[0]).o,lg:(ms[0]||{}).olg||(pd[0]||{}).olg,ms,pd})}
 /* เกมรุ่นเก่าสุ่มเจอทีมเดิมซ้ำได้ ซึ่งสายแข่งจริงทำไม่ได้ จึงให้ทีมใกล้เคียงยืนแทนในรอบก่อนหน้า ผลและรอบถัดไปของผู้เล่นคงเดิม */{const seen=new Set([U]);for(let i=path.length-1;i>=0;i--){const p=path[i];if(seen.has(p.o)){const z=euS(C,p.o);p.o=C.t.filter(n=>!seen.has(n)&&!path.some(q=>q.o===n)&&!L.some(q=>q.o===n)).sort((a,b)=>Math.abs(euS(C,a)-z)-Math.abs(euS(C,b)-z))[0];p.sub=1}seen.add(p.o)}}
 /* แทนทีมก่อน แล้วค่อยสลับอันดับ เพราะการสลับจำเป็นชื่อทีม */for(const p of path)if(!C.t.includes(p.o)){const v=[...euRank(k,C)].reverse().find(x=>x!==U&&!L.some(q=>q.o===x)&&!path.some(q=>q.o===x));euRepl(R,k,C.t.indexOf(v),p.o)}
 const swap=(a,b)=>{if(a!==b)C.z.push([a,b])};{const l=euRank(k,C);if(l[rk-1]!==U)swap(l[rk-1],U)}
 if(rk>24){e.v=2;return}
 /* วางคู่แข่งในน็อกเอาต์ลงสายที่ต้องเจอกัน แล้วสุ่มผลคู่อื่นจนคู่แข่งคนนั้นผ่านเข้ามา */
 const S1=['po','r16','qf','sf','f'],B=euBits(C),seedAt=j=>EUQ8[j&3][((j>>2)+B[(j&3)+8])%2],poAt=j=>{const q=j&3,z=j>>2;return[EUPO[q][(z+B[q])%2],EUPO[q][2+(z+B[q+4])%2]]},up=rk-1,jr=[...Array(8).keys()].find(j=>seedAt(j)===up||poAt(j).includes(up)),rank=()=>{EUTB.delete(C);return euRank(k,C)};
 for(const p of path){  const pos=p.st==='po'?poAt(jr).find(x=>x!==up):p.st==='r16'?(seedAt(jr)===up?poAt(jr)[0]:seedAt(jr)):seedAt(p.st==='qf'?jr^1:p.st==='sf'?(jr&4)|(jr&3)<2?(jr&4)|((jr&3)<2?2:0):0:jr<4?4:0);
  swap(rank()[pos],p.o)}
 EUTB.delete(C);C.w={};const li=S1.indexOf(path.length?path[path.length-1].st:'x');
 for(let q=0;q<=li;q++){const st=S1[q],p=path.find(x=>x.st===st),legs=st==='f'?[0]:[1,2],r1=euRi(k,st,legs[0]),T=euTies(k,C,st),ti=p?T.findIndex(t=>t.a===U||t.b===U):-1,later=path.slice(path.findIndex(x=>S1.indexOf(x.st)>q)).map(x=>x.o);let all=true;
  if(p){const t=T[ti],f1=[...p.ms,...p.pd].find(m=>m.leg===1),f2=[...p.ms,...p.pd].find(m=>m.leg===2);if(st!=='f'&&((f1?!!f1.h:!(f2&&f2.h))?U:p.o)!==t.b)C.w[st+ti]=1;p.pd.forEach(x=>{x.ix=ti});
   legs.forEach((l,i)=>{const m=p.ms.find(x=>(x.leg||0)===l);if(!m){all=false;return}const home=st==='f'?t.a===U:(C.w[st+ti]?l===1?t.a:t.b:l===1?t.b:t.a)===U,ag=m.ag;let v=b36(home?m.us:m.th)+b36(home?m.th:m.us);if(ag&&ag[2]){const r=srng(mix(C.s+st+'pk'));r();v+='p'+euPens(r,(ag[2]==='pw')===home).map(b36).join('')}C.u[euKey(k,r1+i)+':'+ti]=v})}
  if(!all){if(p.ms.length)euSync(R,k,r1);break}
  const u0={...C.u};for(let z=0;z<500;z++){C.n=r1;legs.forEach((_,i)=>delete C.K[euKey(k,r1+i)]);C.u={...u0};EUTB.delete(C);legs.forEach((_,i)=>{euMs(k,C,r1+i).forEach(g=>{const y=euKey(k,r1+i)+':'+g.ix;if(!C.u[y])C.u[y]=euSim(k,C,g,'o'+z)});euCommit(R,k)});if(T.every((t,i)=>{const w=euWinr(k,C,st,i);return[t.a,t.b].every(n=>!later.includes(n)||w===n)}))break}}
 fixAt();e.v=2}
/* แทนที่ทีมในช่อง i ด้วยทีมที่อยู่ถ้วยอื่นหรือไม่ได้เข้าร่วม */
function euRepl(R,k,i,n){const C=R.C[k],o=C.t[i],lf=(D,x)=>{if(!CLM[x]){D.l=D.l||{};D.l[x]=LG0[x]||''}};for(const q of EUKS){const D=R.C[q],j=q===k?-1:D.t.indexOf(n);if(j>=0){D.t[j]=o;lf(D,o);EUTB.delete(D)}}C.t[i]=n;lf(C,n);EUTB.delete(C)}
/* ---------- เส้นทางของทีมผู้เล่น ---------- */
function euItems(R,k,n){const C=R.C[k],o=[];for(let ri=C.n;ri<EURL[k].length;ri++){const g=euMs(k,C,ri).find(x=>x.H===n||x.A===n);if(!g)continue;const[st,leg]=EURL[k][ri],q=g.H===n?g.A:g.H;o.push({o:q,olg:euO(C,q).lg,h:st==='f'?0:g.H===n?1:0,at:euAt(R.y,k,ri),cup:k,stg:st,...(st==='lp'?{md:leg}:{leg}),fin:g.fin||0,ix:g.ix})}return o}
function euSetup(f,c){const R=euRec(f.y);if(!R)return;const k=euIn(R,c.n);if(!k)return;const C=euSync(R,k),E=EUC[k],t=euTab(k,C),me=t.find(x=>x.t===c.n),e={v:2,k,st:'lp',lp:{p:me.p,w:me.w,d:me.d,l:me.l,gf:me.f,ga:me.a,n:me.n},N:E.lp,ko:null,out:0,won:0};f.eu=e;
 if(C.n>=E.lp){e.rk=euRank(k,C).indexOf(c.n)+1;if(e.rk>24){e.out=1;e.st='out'}else for(const st of['po','r16','qf','sf','f']){const T=euTies(k,C,st);if(!T){if(st==='r16'&&e.rk<=8){e.st='r16';e.wait=1}break}const i=T.findIndex(x=>x.a===c.n||x.b===c.n);if(i<0)continue;const q=euAgg(k,C,st,i),m=T[i].a===c.n,o=m?T[i].b:T[i].a;e.st=st;e.ko={st,o,olg:euO(C,o).lg,a:q.l.map(g=>g.H===c.n?[g.x,g.y]:[g.y,g.x])};if(q.done){e.ko.res=[m?q.x:q.y,m?q.y:q.x,q.pk?q.w===c.n?'pw':'pl':''];if(q.w!==c.n){e.out=1;e.st='out';break}if(st==='f'){e.won=1;e.st='won'}}else break}}
 if(!e.out&&!e.won){let p=S.prog;const it=euItems(R,k,c.n);it.forEach(x=>{x.at=Math.max(x.at,p+.001);p=x.at});f.list=f.list.concat(it)}
 f.list.sort((a,b)=>a.at-b.at)}
function euInsert(f,items){const done=f.list.slice(0,f.i),rest=f.list.slice(f.i).concat(items).sort((a,b)=>a.at-b.at);f.list=done.concat(rest)}
/* อยู่อันดับ 1 ถึง 8: รู้คู่แข่งเมื่อเพลย์ออฟจบ  เซฟเก่า: แปลงก่อนเล่นต่อ */
function euTick(to){const f=S.fx;if(!f||!f.eu)return;if(!f.eu.v)euRec(f.y);const e=f.eu;if(!e.wait)return;const p=S.plan[0],m=f.list[f.i],nx=Math.min(p?p.at:9,m?m.at:9,Math.max(to,S.prog));if(nx<euAt(f.y,e.k,euRi(e.k,'po',2)))return;delete e.wait;euKO(f,club(),'r16')}
function euKO(f,c,st){const e=f.eu;if(e.v===1)return euKO1(f,c,st);const R=euRec(f.y),C=R.C[e.k],r1=euRi(e.k,st,st==='f'?0:1);euSync(R,e.k,r1-1);const it=euItems(R,e.k,c.n).filter(x=>x.stg===st);if(!it.length)return;e.st=st;e.ko={st,o:it[0].o,olg:it[0].olg,a:[]};let p=(f.list[f.i-1]||{}).at||0;it.forEach(x=>{x.at=+Math.min(.996,Math.max(x.at,p+.002)).toFixed(4);p=x.at});euInsert(f,it)}
/* เซฟเก่าที่แปลงไม่ได้ (เจอทีมเดิมซ้ำในน็อกเอาต์): เล่นต่อด้วยคู่แข่งแบบเดิมจนจบฤดูกาล */
function euKO1(f,c,st){const e=f.eu,R=euRec(f.y),l=R.C[e.k].t.filter(n=>n!==c.n&&euHm(n,R.C[e.k].l)!==c.home).sort((a,b)=>euS(R.C[e.k],b)-euS(R.C[e.k],a)).slice(0,12),n=l[Math.floor(R_()*l.length)],o=euO(R.C[e.k],n),p=(f.list[f.i-1]||{}).at||0,r1=euRi(e.k,st,st==='f'?0:1);e.st=st;e.ko={st,o:n,olg:o.lg,a:[]};euInsert(f,(st==='f'?[0]:[1,2]).map((leg,i)=>({o:n,olg:o.lg,h:st==='f'?0:i,at:+Math.min(.996,Math.max(euAt(f.y,e.k,r1+i),p+.002*(i+1))).toFixed(4),cup:e.k,stg:st,leg,fin:st==='f'?1:0})))}
const R_=()=>R();
function euAfterLP(f,c){const e=f.eu,R=euRec(f.y),C=euSync(R,e.k,e.N-1);e.rk=euRank(e.k,C).indexOf(c.n)+1;const k=e.k,rk=e.rk,t=euTab(k,C)[0].t;curCat='career';
 if(rk<=8){L(()=>tr(`จบ${tx(EUC[k].n)}รอบลีกอันดับ ${rk} (${e.lp.p} คะแนน) ผ่านเข้ารอบ 16 ทีมโดยตรง`,`Finished ${ordE(rk)} in the ${tx(EUC[k].n)} league phase (${e.lp.p} pts): straight into the round of 16`),'good');
  /* คู่แข่งรอบ 16 ทีมรู้หลังจบเพลย์ออฟ */e.st='r16';e.ko=null;e.wait=1}
 else if(rk<=24){L(()=>tr(`จบ${tx(EUC[k].n)}รอบลีกอันดับ ${rk} (${e.lp.p} คะแนน) ต้องเล่นรอบเพลย์ออฟ`,`Finished ${ordE(rk)} in the ${tx(EUC[k].n)} league phase (${e.lp.p} pts): into the knockout play-off`));euKO(f,c,'po')}
 else{e.out=1;e.st='out';L(()=>tr(`ตกรอบ${tx(EUC[k].n)}ตั้งแต่รอบลีก (อันดับ ${rk}, ${e.lp.p} คะแนน)`,`Knocked out of the ${tx(EUC[k].n)} in the league phase (${ordE(rk)}, ${e.lp.p} pts)`),'bad')}
 curCat='life'}
function euMatch(m){flushD();const f=S.fx,c=club(),o=CLM[m.o]||oppC(m.o,m.olg),e=f.eu,mgr=S.phase==='manager',pos=S.pos||'MF';
 const us=tStr(c)+(mgr?mgBoost():(S.ovr-REQ[c.t])*.12),th=tStr(o),neu=m.fin;
 const gu=pois(xg(us,th,neu?0:m.h)),gt=pois(xg(th,us,neu?0:!m.h));
 let P={st:'mg',mn:0,start:0,g:0,a:0,rt:0},xp=0;if(!mgr){P=pPart(f,c,gu,gt,pos);if(P.mn){xp=Math.round(((P.start?12:6)+P.g*15+P.a*10+(P.rt>=8.5?25:0)+Math.max(0,(P.rt-6.5)*6))*1.3);gainXP(xp)}}
 let note='';
 if(m.stg==='lp'){tbAdd2(e.lp,gu,gt);euPut(f,c,m,gu,gt)}
 else if(e.ko){e.ko.a.push([gu,gt]);if(m.leg===1)euPut(f,c,m,gu,gt);if(!m.leg||m.leg===2){const A=e.ko.a.reduce((s,x)=>s+x[0],0),B=e.ko.a.reduce((s,x)=>s+x[1],0);let adv=A>B;if(A===B){adv=R()<.5+(us-th)/120;note=adv?'pw':'pl'}
   e.ko.res=[A,B,note];euPut(f,c,m,gu,gt,note);if(adv){if(m.stg==='f')euWin(f,c)}else{e.out=1;e.st='out'}}}
 const e2={a:S.age,c:'match',k:(m.stg==='f'||m.stg==='sf')?'big':'',m:{lu:luTake(),...(capNow()?{cp:1}:{}),o:m.o,olg:o.lg,h:neu?0:m.h,us:gu,th:gt,mn:P.mn,st:mgr?'mg':P.st,g:P.g,a:P.a,r:P.rt,x:xp,sd:Math.floor(R()*1e9),lg:c.lg,c:c.n,ys:S.yr,cup:m.cup,stg:m.stg,leg:m.leg||0,fin:m.fin||0,...(m.ix!=null?{ix:m.ix}:{}),...(m.md?{md:m.md}:{}),ag:(m.leg===2||m.fin)&&e.ko&&e.ko.res?e.ko.res:null,mg:mgr?1:0,cf:mgr?Math.round(S.mg.conf):null},i:S.lseq=(S.lseq||0)+1};
 S.log.unshift(e2);mhAdd(e2);if(S.log.length>700)S.log.pop();
 if(m.stg==='lp'&&e.lp.n>=e.N)euAfterLP(f,c);
 else if(m.stg!=='lp'&&(!m.leg||m.leg===2)){const k=e.k;curCat='career';
  if(e.out&&m.stg==='f'){const r=e.ko.res,on=m.o;L(()=>tr(`${c.n} แพ้ ${on} ${r[0]}-${r[1]}${r[2]?' (แพ้จุดโทษ)':''} ในนัดชิงชนะเลิศ${tx(EUC[k].n)} ได้รองแชมป์`,`${c.n} lost the ${tx(EUC[k].n)} final ${r[0]}-${r[1]} to ${on}${r[2]?' on penalties':''}: runners-up`),'bad big')}
  else if(e.out){const r=e.ko.res,st=m.stg;L(()=>tr(`${c.n} ตกรอบ${tx(STG[st])} ${tx(EUC[k].n)} สกอร์รวม ${r[0]}-${r[1]}${r[2]?' (แพ้จุดโทษ)':''}`,`${c.n} out of the ${tx(EUC[k].n)} ${tx(STG[st]).toLowerCase()}, ${r[0]}-${r[1]} on aggregate${r[2]?' (lost on penalties)':''}`),'bad')}
  else if(m.stg!=='f'){const r=e.ko.res,nx=KON[m.stg];L(()=>tr(`${c.n} ผ่านเข้า${tx(STG[nx])} ${tx(EUC[k].n)} สกอร์รวม ${r[0]}-${r[1]}${r[2]?' (ชนะจุดโทษ)':''}`,`${c.n} reach the ${tx(EUC[k].n)} ${tx(STG[nx]).toLowerCase()}, ${r[0]}-${r[1]} on aggregate${r[2]?' (won on penalties)':''}`),'good');euKO(f,c,nx)}
  curCat='life'}}
/* บันทึกผลนัดของผู้เล่นลงรายการ */
function euPut(f,c,m,gu,gt,note){const e=f.eu;if(e.v!==2)return;const R=euRec(f.y),k=e.k,C=R.C[k],ri=euRi(k,m.stg,m.leg,m.md);euSync(R,k,ri-1,ri-1);if(C.n!==ri)return;const g=euMs(k,C,ri)[m.ix];if(!g||g.H!==c.n&&g.A!==c.n)return;const h=g.H===c.n;let v=b36(Math.min(35,h?gu:gt))+b36(Math.min(35,h?gt:gu));if(note){const r=srng(mix(C.s+m.stg+'pk'));r();const q=euPens(r,(note==='pw')===h);v+='p'+q.map(b36).join('')}C.u[euKey(k,ri)+':'+m.ix]=v;euSync(R,k,ri)}
/* จบฤดูกาล: แข่งให้ครบทุกนัด แล้วจดแชมป์กับนัดชิง */
function euClose(y){const R=euRec(y);if(!R)return null;const W={},F={};for(const k of EUKS){euSync(R,k,99);const q=euAgg(k,R.C[k],'f',0),h=q.w===q.a;W[k]=q.w;F[k]=[h?q.b:q.a,h?q.x:q.y,h?q.y:q.x,...(q.pk?[h?q.pk[0]:q.pk[1],h?q.pk[1]:q.pk[0]]:[]),...(q.et?['e']:[])].join('|')}
 S.euW=S.euW||{};if(!S.euW[y])S.euW[y]=W;S.euF=S.euF||{};S.euF[y]=F;return W}
function euSeasonEnd(c,lp,won){const f=S.fx,y=S.yr;let W={};try{W=euClose(y)||{}}catch(e){console.error(e)}S.euW=S.euW||{};if(f&&f.eu&&f.eu.v!==2&&f.eu.won)W={...W,[f.eu.k]:c.n};S.euW[y]=W;
 S.chH=S.chH||[];if(f&&f.tb){const ch=tbSort(f.tb)[0];S.chH.push({y,lg:c.lg,ch})}if(S.chH.length>60)S.chH.shift();
 cupEnd(c,won);
 if(!EUQ[c.lg])return;S.euqM=S.euqM||{};
 let k=euSlot(c.lg,lp,c.n+'n'+y);const cupW=won&&won.some(x=>CUPN[c.home]&&x[1]===CUPN[c.home][1]);
 if(cupW&&k!=='UCL')k='UEL';
 if(W.UCL===c.n||W.UEL===c.n)k='UCL';else if(W.UECL===c.n&&k!=='UCL')k='UEL';
 for(const n in S.euqM)if(S.euqM[n].y<y)delete S.euqM[n];S.euqM[c.n]=k?{comp:k,y:y+1}:{comp:null,y:y+1};
 if(k){const kk=k;curCat='career';L(()=>tr(`${c.n} ได้สิทธิ์ไปเล่น${tx(EUC[kk].n)}ฤดูกาลหน้า`,`${c.n} qualify for next season’s ${tx(EUC[kk].n)}`),'good');curCat='life'}}
