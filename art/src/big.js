/* ---------- 5 ลีกใหญ่ยุโรปทุกคู่ทุกนัด ----------
   ลีกที่ผู้เล่นไม่ได้อยู่มีโปรแกรมพบกันหมดเหย้าเยือนและผลจริงของตัวเอง แชมป์ โควตายุโรป และทีมตกชั้นของเกมมาจากตารางนี้
   เก็บใน S.bg: [{y, L:{B0..B4:{t:[ทีมเรียงตามชื่อ], s รหัสโปรแกรม, r สกอร์ทั้งฤดูกาล คู่ละ 2 ตัวอักษร, w? ผลดิบของลีกที่จับคู่แบบรุ่นเก่า}}}] สามฤดูกาลล่าสุด
   ผลของทั้งฤดูกาลคิดไว้ตั้งแต่ต้น แล้วค่อยเปิดทีละนัดตามเวลาในเกม  ลีกของผู้เล่นใช้ผลใน S.fx */
const BGK=['B0','B1','B2','B3','B4'],isB=k=>k[0]==='B',bgL=k=>PYR[+k[1]].a,bgKey=lg=>{const i=PYR.findIndex(p=>p.a===lg);return i>=0&&i<MAJ?'B'+i:null},bgM=k=>LGR[bgL(k)][1];
BGK.forEach((k,i)=>{const l=PYR[i].a,M=i>2?34:38;EUC[k]={n:[l,LGE[l]],s:l,lp:M};EURL[k]=Array.from({length:M},(_,j)=>['lp',j+1])});
/* โปรแกรมแบบวนรอบ เหย้าสลับเยือน ครึ่งหลังสลับเจ้าบ้าน */
const BGS=new Map();
function bgSch(n,s){const q=n+'|'+s;if(BGS.has(q))return BGS.get(q);const r=srng(mix('sch'+s)),P=[...Array(n).keys()];r();for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[P[i],P[j]]=[P[j],P[i]]}
 const A=[];for(let d=0;d<n-1;d++){const g=[];for(let i=0;i<n/2;i++){let a=(d+i)%(n-1),b=i?(n-1-i+d)%(n-1):n-1;if(i?i%2:d%2)[a,b]=[b,a];g.push([P[a],P[b]])}A.push(g)}
 const o=[...A,...A.map(g=>g.map(([a,b])=>[b,a]))];if(BGS.size>30)BGS.clear();BGS.set(q,o);return o}
/* ความเก่งของแต่ละทีมในฤดูกาลนี้: ระดับสโมสร ขาขึ้นขาลง และความผันผวนของปีนั้น */
const BGX=new WeakMap();
function bgStr(rec,lg){let e=BGX.get(rec);if(e)return e;const r=srng(mix('str'+rec.s)),T=rec.t.map(n=>tStr(oppC(n,lg))),hi=[...T].sort((a,b)=>b-a)[2]||60;r();e=T.map((t,i)=>(t>hi?hi+(t-hi)*.62:t)+lgForm(rec.t[i])*.85+(r()+r()+r()+r()-2)*4.6);BGX.set(rec,e);return e}
function bgSim(rec,lg){const e=bgStr(rec,lg),r=srng(mix('res'+rec.s));r();rec.r=bgSch(rec.t.length,rec.s).map(g=>g.map(([a,b])=>b36(Math.min(9,poisS(bgXg(e[a],e[b],1),r)))+b36(Math.min(9,poisS(bgXg(e[b],e[a],0),r)))).join('')).join('');return rec}
const bgXg=(a,b,h)=>Math.max(.28,1.3*Math.exp((a-b)/38))+(h?.17:-.06);
function bgNew(y,k){const lg=bgL(k),t=lgTeams(lg).slice().sort();return bgSim({t,s:mix(wsd()+'|'+y+'|'+k)%1e9,r:''},lg)}
function bgRec(y=S.yr){if(!S||y<W0)return null;lgBase();let R=(S.bg||[]).find(x=>x.y===y);if(R||y!==S.yr)return R||null;if(!LGM)lgApply();R={y,L:{}};BGK.forEach(k=>R.L[k]=bgNew(y,k));S.bg=[R,...(S.bg||[])].sort((a,b)=>b.y-a.y).filter(x=>x.y>y-3);/* ลีกที่ผู้เล่นเพิ่งย้ายออกในฤดูกาลนี้ ใช้ผลที่แข่งไปแล้ว */(S.rlH||[]).filter(h=>h.y===y&&bgKey(h.lg)).reverse().forEach(h=>{try{bgTake(h)}catch(e){console.error(e)}});return R}
/* ผลดิบของนัดที่ i แบบเดียวกับ S.fx.rl */
function bgRaw(rec,i){if(rec.w)return rec.w[i]||'';const n=rec.t.length,g=bgSch(n,rec.s)[i],p=i*n;return g?g.map(([a,b],j)=>b36(a)+b36(b)+rec.r.substr(p+j*2,2)).join(''):''}
/* ตารางและผลในรูปเดียวกับ S.fx หน้าสถิติและตารางเดิมจึงใช้ต่อได้ทันที */
const BGF=new WeakMap(),bgN=(y,M)=>y<S.yr?M:Math.max(0,Math.min(M,Math.floor((S.prog-.03)/.95*M+.5)));
function bgF(k,y=S.yr){const lg=bgL(k),f=S.fx;if(f&&f.y===y&&y===S.yr&&f.lg===lg&&f.tb&&f.rl)return f;const R=bgRec(y),rec=R&&R.L[k];if(!rec)return null;let F=BGF.get(rec);
 if(!F){const e=S.log.find(({m})=>m&&!m.cup&&m.ys===y&&m.lg===lg);F={y,lg,M0:bgM(k),c:e?e.m.c:null,r0:0,rl:[],tb:{},rec};rec.t.forEach(n=>F.tb[n]=[0,0,0,0,0,0,0]);BGF.set(rec,F)}
 const all=rec.w?rec.w.length:F.M0,n=y<S.yr?all:bgN(y,F.M0);while(F.rl.length<n){F.rl.push(bgRaw(rec,F.rl.length));mpRd(F,F.rl.length).forEach(g=>{tbAdd(F.tb[g.H],g.x,g.y);tbAdd(F.tb[g.A],g.y,g.x)})}return F}
/* มองลีกเป็นรายการแข่งขันหนึ่งรายการ หน้าถ้วยยุโรปจึงแสดงลีกได้ด้วยโค้ดชุดเดียวกัน */
const BGC=new WeakMap();
function bgC(k,y){const F=bgF(k,y);if(!F)return null;let C=BGC.get(F);if(!C){const t=Object.keys(F.tb).sort();C={t,l:Object.fromEntries(t.map(n=>[n,F.lg])),n:0,r:'',s:mix(F.lg+F.y+(S.ws||0)),K:{},u:{},B:k,F,y};BGC.set(F,C)}C.n=Math.min(F.M0,(F.r0||0)+F.rl.length);return C}
const euCC=(y,k)=>{if(isB(k))return bgC(k,y);const R=euRec(y);return R&&R.C[k]};
const bgPair=(s,N,st,ri,w=4)=>{const o=[];for(let i=0;i<s.length;i+=w)o.push({H:N[u36(s[i])],A:N[u36(s[i+1])],ix:i/w,ri,st});return o};
function bgMs(C,ri){const F=C.F,c=euCh(C),q='m'+ri;if(c[q])return c[q];const n=ri+1;let o;if(ri<C.n){const a=mpRd(F,n);o=a?a.map((g,ix)=>({H:g.H,A:g.A,x:g.x,y:g.y,ix,ri,st:'lp'})):[]}
 else if(F.rec&&F.rec.w)o=bgPair(F.rec.w[ri]||'',C.t,'lp',ri);
 else if(F.rec||F.sc){const rec=F.rec||bgRec(F.y).L[C.B],g=bgSch(C.t.length,rec.s)[ri];o=g?g.map(([a,b],ix)=>({H:C.t[a],A:C.t[b],ix,ri,st:'lp'})):[]}
 else{/* ฤดูกาลที่เริ่มก่อนอัปเดต: รู้แค่นัดถัดไปกับนัดของผู้เล่น */const l=F.list.slice(F.i).filter(x=>!x.cup)[ri-C.n];o=l?[{H:l.h?F.c:l.o,A:l.h?l.o:F.c,ix:0,ri,st:'lp'}]:[];if(ri===C.n&&F.np)bgPair(F.np,C.t,'lp',ri,2).forEach(g=>o.push({...g,ix:g.ix+1}));return o}
 return c[q]=o}
/* วันและเวลาแข่ง นัดของผู้เล่นตรงกับหน้ารายละเอียดแมตช์ */
function bgWhen(k,y,ri,g){const C=bgC(k,y),F=C.F,c=F.c,n=ri+1;return mpWhen(y,n,(g.H===c?c+g.A:g.A===c?c+g.H:g.H+g.A)+n,F.M0)}
function bgWh(k,y,ri,ix){const g=bgMs(bgC(k,y),ri)[ix];return g?bgWhen(k,y,ri,g):{t:mpSat(y,ri+1,bgM(k)),k:'15:00'}}
/* ---------- ต่อกับฤดูกาลของผู้เล่น ---------- */
/* ผู้เล่นออกจากลีก (ย้ายทีมหรือจบฤดูกาล): เอาผลที่เกิดขึ้นแล้วเข้าไปแทนที่ นัดที่เหลือใช้ผลที่คิดไว้ */
function bgTake(f){const k=bgKey(f.lg);if(!k||!f.rl||f.r0||f.y<W0)return;const R=(S.bg||[]).find(x=>x.y===f.y)||(f.y===S.yr?bgRec(f.y):null);if(!R)return;const old=R.L[k],N=Object.keys(f.tb).sort(),n=N.length,M=f.M0;
 if(f.sc&&old&&!old.w&&old.t.join()===N.join()&&f.rl.length<=M){const sc=bgSch(n,old.s);let r='',ok=true;for(let i=0;i<f.rl.length&&ok;i++){const s=f.rl[i],m={};for(let j=0;j<s.length;j+=4)m[s[j]+s[j+1]]=s[j+2]+s[j+3];r+=sc[i].map(([a,b])=>{const v=m[b36(a)+b36(b)];if(!v)ok=false;return v||'00'}).join('')}if(ok){R.L[k]={t:old.t,s:old.s,r:r+old.r.slice(r.length)};return}}
 const w=f.rl.slice(),g={y:f.y,c:'',lg:f.lg,M0:M,off:M,md:0,i:0,list:[],tb:Object.fromEntries(N.map(t=>[t,f.tb[t].slice()])),rl:w,r0:0},c={n:'',lg:f.lg};let z=0;while(w.length<M&&z++<60){g.np=tbPlan(g,c,1);tbRound(g,c,null)}tbFinish(g,c);R.L[k]={t:N,s:old?old.s:mix(wsd()+f.y+k)%1e9,r:'',w:g.rl}}
/* โปรแกรมของทีมผู้เล่นตั้งแต่นัดที่ off+1 */
function bgList(c,off){const k=bgKey(c.lg);if(!k)return null;let rec;try{const R=bgRec(S.yr);rec=R&&R.L[k]}catch(e){console.error(e)}if(!rec||rec.w)return null;const i=rec.t.indexOf(c.n);if(i<0||rec.t.length!==lgTeams(c.lg).length)return null;return bgSch(rec.t.length,rec.s).slice(off).map(g=>{const q=g.find(x=>x[0]===i||x[1]===i);return{o:rec.t[q[0]===i?q[1]:q[0]],h:q[0]===i?1:0}})}
function bgNext(f,c){const rec=bgRec(f.y).L[bgKey(f.lg)],g=bgSch(rec.t.length,rec.s)[f.rl.length];return g?g.filter(([a,b])=>rec.t[a]!==c.n&&rec.t[b]!==c.n).map(([a,b])=>b36(a)+b36(b)).join(''):''}
function mkFix(){const c=club();if(!c||!ph('pro','manager')){fxEnd();return}
 const r=LGR[c.lg],M0=r?r[1]:34,opp=lgTeams(c.lg).filter(n=>n!==c.n);if(!opp.length){fxEnd();return}
 if(S.fx&&S.fx.c!==c.n){sxCut();mpArc(S.fx)}const old=S.fx&&S.fx.y===S.yr?S.fx:null,ca=old&&old.c===c.n?old:sxSum(sxNow());
 const from=Math.min(S.prog,.9),M=Math.max(1,Math.round(M0*(1-from))),sc=bgList(c,M0-M);let list=sc||[],p=0;
 if(!sc){const sh=opp.slice().sort(()=>R()-.5);while(list.length<M){sh.forEach((n,i)=>list.push({o:n,h:(i+p)%2}));p++}}
 list=list.slice(0,M).map((m,i)=>Object.assign(m,{at:+(from+.03+(i+.5)*((.95-from)/M)).toFixed(4)}));
 S.fx={y:S.yr,c:c.n,lg:c.lg,M0,off:M0-M,md:0,list,i:0,ln:S.loan?1:0,apps:ca.apps||0,st:ca.st||0,g:ca.g||0,a:ca.a||0,rs:ca.rs||0,mom:ca.mom||0,w:0,d:0,l:0,gf:0,ga:0,pts:0,inj:S.inj||0,out:old?old.out:0,...(sc?{sc:1}:{})};tbInit(S.fx,c);euSetup(S.fx,c)}
/* อันดับจบฤดูกาลของลีกใหญ่ พร้อมจดรองแชมป์และแต้ม */
/* ตราของรายการ */
function euBadge(k,sz=26){if(isB(k))return lgBadge(bgL(k),sz);const E=EUC[k];return lgBadgeSVG(E.s,E.c1,E.c2,E.n[1],sz)}
function bgEnd(i,y){try{return bgEnd0(i,y)}catch(e){console.error(e);return null}}
function bgEnd0(i,y){const k='B'+i,R=bgRec(y),rec=R&&R.L[k];if(!rec)return null;const M=bgM(k),F={y,lg:bgL(k),tb:{},rl:[],r0:0};rec.t.forEach(n=>F.tb[n]=[0,0,0,0,0,0,0]);for(let j=0;j<(rec.w?rec.w.length:M);j++){F.rl.push(bgRaw(rec,j));mpRd(F,j+1).forEach(g=>{tbAdd(F.tb[g.H],g.x,g.y);tbAdd(F.tb[g.A],g.y,g.x)})}const o=tbSort(F.tb);bgNote(i,y,o,F.tb);return o}
function bgNote(i,y,o,tb){S.bgR=S.bgR||{};(S.bgR[y]=S.bgR[y]||[])[i]=`${o[1]}|${tb[o[0]][0]}|${tb[o[1]][0]}`}
/* ---------- รองแชมป์และแต้มจริงย้อนหลัง ตั้งแต่ฤดูกาล 2010/11 ---------- */
const BGRU={B0:'Chelsea|80|71;Manchester United|89|89;Manchester City|89|78;Liverpool|86|84;Manchester City|87|79;Arsenal|81|71;Tottenham Hotspur|93|86;Manchester United|100|81;Liverpool|98|97;Manchester City|99|81;Manchester United|86|74;Liverpool|93|92;Arsenal|89|84;Arsenal|91|89;Arsenal|84|74',
B1:'Real Madrid|96|92;Barcelona|100|91;Real Madrid|100|85;Barcelona|90|87;Real Madrid|94|92;Real Madrid|91|90;Barcelona|93|90;Atlético Madrid|93|79;Atlético Madrid|87|76;Barcelona|87|82;Real Madrid|86|84;Barcelona|86|73;Real Madrid|88|78;Barcelona|95|85;Real Madrid|88|84',
B2:'Inter|82|76;AC Milan|84|80;Napoli|87|78;Roma|102|85;Roma|87|70;Napoli|91|82;Roma|91|87;Napoli|95|91;Napoli|90|79;Inter|83|82;AC Milan|91|79;Inter|86|84;Lazio|90|74;AC Milan|94|75;Inter|82|81',
B3:'Bayer Leverkusen|75|68;Bayern München|81|73;Borussia Dortmund|91|66;Borussia Dortmund|90|71;VfL Wolfsburg|79|69;Borussia Dortmund|88|78;RB Leipzig|82|67;Schalke 04|84|63;Borussia Dortmund|78|76;Borussia Dortmund|82|69;RB Leipzig|78|65;Borussia Dortmund|77|69;Borussia Dortmund|71|71;VfB Stuttgart|90|73;Bayer Leverkusen|82|69',
B4:'Marseille|76|68;Paris Saint-Germain|82|79;Marseille|83|71;Monaco|89|80;Lyon|83|75;Lyon|96|65;Paris Saint-Germain|95|87;Monaco|93|80;Lille|91|75;Marseille|68|56;Paris Saint-Germain|83|82;Marseille|86|71;Lens|85|84;Monaco|76|67;Marseille|84|65'};
/* ---------- โอกาสเมื่อจบฤดูกาล ---------- */
/* จำลองนัดที่เหลือ 1,000 ครั้ง  คืนค่า {ทีม:{w แชมป์, c โควตา UCL, r ตกชั้น, p แต้มเฉลี่ย}} */
function bgOdds(k,C){const ch=euCh(C);if(ch.odds)return ch.odds;const F=C.F,M=F.M0,lg=F.lg,T=C.t,n=T.length,rec=F.rec,e=rec?(C.y===S.yr?bgStr(rec,lg):null):T.map(t=>tStr(oppC(t,lg))),tb=euTab(k,C),ix={};T.forEach((t,i)=>ix[t]=i);const P0=new Float64Array(n),G=[];tb.forEach(r=>P0[ix[r.t]]=r.p*1e3+(r.f-r.a));
 if(e)for(let ri=C.n;ri<M;ri++){let m=euMs(k,C,ri).map(g=>[ix[g.H],ix[g.A]]);if(m.length<n/2)m=bgSch(n,C.s%1e6)[ri];m.forEach(([a,b])=>{const l=bgXg(e[a],e[b],1),q=bgXg(e[b],e[a],0),pm=x=>{const o=[Math.exp(-x)];for(let i=1;i<8;i++)o.push(o[i-1]*x/i);return o},A=pm(l),B=pm(q);let w=0,d=0;for(let i=0;i<8;i++)for(let j=0;j<=i;j++)i===j?d+=A[i]*B[j]:w+=A[i]*B[j];G.push(a,b,w,w+d)})}
 const r=srng(mix('odds'+C.s+C.n)),N=1000,W=new Uint16Array(n),U=new Uint16Array(n),D=new Uint16Array(n),S_=new Float64Array(n),p=pyrOf(lg),uc=EUQ[lg].filter(q=>q[1]==='UCL').slice(-1)[0][0],dn=pyDn(p),o=[...Array(n).keys()];r();
 for(let z=0;z<N;z++){const P=Float64Array.from(P0);for(let i=0;i<G.length;i+=4){const v=r();if(v<G[i+2]){P[G[i]]+=3001;P[G[i+1]]--}else if(v<G[i+3]){P[G[i]]+=1000;P[G[i+1]]+=1000}else{P[G[i+1]]+=3001;P[G[i]]--}}for(let i=0;i<n;i++){S_[i]+=Math.round(P[i]/1e3);P[i]+=r()*.5}o.sort((a,b)=>P[b]-P[a]);W[o[0]]++;for(let i=0;i<uc;i++)U[o[i]]++;for(let i=n-dn;i<n;i++)D[o[i]]++}
 return ch.odds=Object.fromEntries(T.map((t,i)=>[t,{w:W[i]/10,c:U[i]/10,r:D[i]/10,p:S_[i]/N}]))}
