/* ---------- ฤดูกาลปัจจุบันแบบสด ----------
   ยอดลงเล่น ประตู แอสซิสต์ และเรตติ้งของปีนี้อยู่ใน S.fx ตั้งแต่จบแต่ละนัด หน้านักเตะอ่านจากตรงนี้ได้เลย
   S.sx = {y, l:[{c,apps,st,g,a,rs,mom,l}]} ยอดของทีมที่ออกมาแล้วในปีเดียวกัน (ย้ายหรือยืมตัวกลางฤดูกาล) */
const SXK=['apps','st','g','a','rs','mom'],sxNow=(s=S)=>s.sx&&s.sx.y===s.yr?s.sx.l:[],sxSum=l=>Object.fromEntries(SXK.map(k=>[k,l.reduce((a,x)=>a+(x[k]||0),0)]));
/* ยอดเฉพาะทีมที่อยู่ใน S.fx ตอนนี้ (S.fx นับรวมทีมก่อนหน้าไว้ด้วย) */
function sxFx(s=S){const f=s.fx;if(!f||f.y!==s.yr||f.apps==null)return null;const t=sxSum(sxNow(s));return Object.fromEntries([['c',f.c],...SXK.map(k=>[k,(f[k]||0)-t[k]]),['l',f.ln!=null?f.ln:s.loan&&s.club===f.c?1:0]])}
/* ออกจากทีมกลางฤดูกาล: ปิดยอดของทีมนั้นไว้ */
function sxCut(){const q=sxFx();if(!q||q.apps<1)return;q.rs=+q.rs.toFixed(2);S.sx={y:S.yr,l:[...sxNow(),q]}}
/* จบปี: แยกยอดรายทีมไว้กับฤดูกาลนั้น ถ้าเลิกเล่นกลางทางก็ยังเก็บนัดที่ลงไปแล้ว */
function sxEnd(){const l=sxNow();let q=S.seasons.find(x=>x.y===S.yr);if(l.length&&!q){const t=sxSum(l),k=l[l.length-1];S.seasons.push(q={y:S.yr,c:k.c,t:(CLM[k.c]||{}).t||1,apps:t.apps,g:t.g,a:t.a,r:+(t.rs/t.apps).toFixed(2),o:Math.round(S.ovr),p:0,l:k.l})}
 if(q&&l.length>1)q.sp=l.map(x=>({c:x.c,apps:x.apps,g:x.g,a:x.a,r:+(x.rs/x.apps).toFixed(2),l:x.l}));S.sx=null}
/* แถวของปีนี้ ใหม่สุดก่อน  now คือทีมที่เล่นอยู่ */
function seNow(s=S){if(s.seasons.some(x=>x.y===s.yr))return[];const o=sxNow(s).slice(),q=sxFx(s);if(q&&(q.apps||q.c===s.club&&s.phase==='pro'))o.push(q);if(s.phase==='pro'&&s.club&&!o.some((x,i)=>i===o.length-1&&x.c===s.club))o.push({c:s.club,apps:0,g:0,a:0,rs:0,l:s.loan?1:0});
 return o.map((x,i)=>({y:s.yr,c:x.c,apps:x.apps,g:x.g,a:x.a,r:x.apps?x.rs/x.apps:0,l:x.l,now:s.phase==='pro'&&!s.dead&&i===o.length-1&&x.c===s.club?1:0})).reverse()}
const seRows=(s=S)=>[...seNow(s),...s.seasons.slice().reverse().flatMap(x=>x.sp?x.sp.slice().reverse().map(q=>({y:x.y,...q})):[x])];
const seTot=(s=S)=>[...seNow(s),...s.seasons].reduce((a,x)=>({apps:a.apps+x.apps,g:a.g+x.g,a:a.a+x.a}),{apps:0,g:0,a:0});
/* ---------- ถ้วยและรางวัลระหว่างฤดูกาล ----------
   เช็กหลังจบทุกนัด: แชมป์ลีกนับทันทีที่แต้มขาด ถ้วยในประเทศรู้ผลช่วงท้ายฤดูกาล ดาวซัลโวรู้เมื่อจบนัดสุดท้าย
   ผลเก็บไว้ใน f.tw ตอนจบปีจึงไม่นับซ้ำ */
const CUPAT={'สเปน':.86,'อังกฤษ':.95,'อิตาลี':.94,'เยอรมนี':1,'ฝรั่งเศส':1,'โปรตุเกส':1};
const troHas=(n,y=S.yr)=>S.tro.some(t=>t.y===y&&t.n[1]===n[1]);
function lgWon(f,c,left){const q=f.tb&&f.tb[c.n];if(!q)return false;const o=Object.keys(f.tb).filter(t=>t!==c.n),mx=Math.max(...o.map(t=>f.tb[t][0]+3*Math.max(0,f.M0-f.tb[t][6])));return q[0]>mx||left<1&&o.every(t=>f.tb[t][6]>=f.M0)&&tbSort(f.tb)[0]===c.n}
function troWin(n,t){S.tro.push({n,y:S.yr});curCat='trophy';ch({hp:8},1);L(()=>tx(t),'big good');confetti();curCat='life'}
function seLive(){if(S.phase!=='pro')return;const f=S.fx,c=club();if(!f||!c||f.c!==c.n||f.y!==S.yr||f.apps<10)return;const tw=f.tw=f.tw||{},md=(f.off||0)+(f.md||0),left=f.M0-md,rt=md/f.M0,cn_=c.n;
 if(!tw.lg&&lgWon(f,c,left)){tw.lg=1;const n=lgTro(c);if(!troHas(n))troWin(n,left>0?[`${cn_} การันตีแชมป์${c.lg} ทั้งที่เหลืออีก ${left} นัด`,`${cn_} are ${lgn_en(c.lg)} champions with ${left} to play`]:[`${cn_} คว้าแชมป์${c.lg} ในนัดสุดท้ายของฤดูกาล`,`${cn_} win the ${lgn_en(c.lg)} on the final day`])}
 if(tw.cup==null&&rt>=(CUPAT[c.home]||.92)){tw.cup=R()<[0,.08,.08,.08,.1,.15][c.t]?1:0;const n=cupTro(c);if(tw.cup&&!troHas(n))troWin(n,[`${cn_} คว้าแชมป์${n[0]}`,`${cn_} win the ${n[1]}`])}
 if(tw.con==null&&rt>=.9){const rg=REGN[c.home]||'EU';tw.con=R()<conP(c,rg)?1:0;if(tw.con&&!troHas(CCL[rg]))troWin(CCL[rg],[`${cn_} คว้าแชมป์${CCL[rg][0].replace(/^แชมป์/,'')}`,`${cn_} win the ${CCL[rg][1]}`])}
 if(tw.boot==null&&left<1){let w=0;try{w=f.rl&&f.rl.length>19?(l=>l[0]&&l[0].q.me?1:0)(lsRank(lsGet(f),'p','g')):null}catch(e){console.error(e);w=null}if(w!=null){tw.boot=w;if(w){const k=lsMyG(f);S.aw.push({n:bootTro(c),y:S.yr});curCat='trophy';L(()=>tr(`คว้ารางวัลดาวซัลโว${c.lg}ด้วยผลงาน ${k} ประตู`,`${lgn_en(c.lg)} top scorer with ${k} goals`),'big good');confetti();curCat='life'}}}}
const lsMyG=f=>{try{return lsRank(lsGet(f),'p','g')[0].v}catch(e){return f.g}};
const lgTro=c=>[`แชมป์${c.lg}`,`${lgn_en(c.lg)} title`],cupTro=c=>CUPN[c.home]||['ถ้วยในประเทศ','Domestic cup'],bootTro=c=>[`ดาวซัลโว${c.lg}`,`${lgn_en(c.lg)} top scorer`],conP=(c,rg)=>rg==='EU'?(EUQ[c.lg]?0:[0,0,0,.005,.03,.11][c.t]):[0,.04,.12,.12,.12,.12][c.t];
