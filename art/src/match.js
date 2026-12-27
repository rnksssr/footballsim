/* ---------- ทีมในสนาม: ตำแหน่งย่อย แผนการเล่น ผังตัวจริง เบอร์เสื้อ ----------
   แถวละทีม: ชื่อ|แผน|กองหลัง|กองกลาง|กองหน้า ตามลำดับชื่อใน RSQ
   กองหลัง c กลาง l ซ้าย r ขวา  กองกลาง d ตัวรับ c กลาง a ตัวรุก  กองหน้า l ปีกซ้าย r ปีกขวา s หน้าเป้า */
const PROLE={},TFORM={};
`Manchester City|A|clccrrcl|dccaacd|lrlsr
Liverpool|B|cclrrlcc|ccdcad|rsslr
Arsenal|A|ccrrllcl|acdcaa|rsllrss
Chelsea|B|rccclrcl|dcadc|rssrll
Manchester United|E|cccclrrlc|adcda|rrlss
Tottenham Hotspur|B|ccrllcc|accdcda|rrssll
Newcastle United|A|ccccrrl|dccccc|llssrr
Aston Villa|B|cccrllc|cddcaac|slrr
Brighton & Hove Albion|B|ccrllcr|daccc|lrsssr
West Ham United|B|cccrlrc|accdd|lrsr
Everton|B|ccclrrr|dccaaa|rlssr
Crystal Palace|E|cccrllc|ddcc|rlss
Fulham|B|ccclrrc|dcdaaa|rrlss
Brentford|B|cccclrr|acdca|llsr
Sunderland|A|ccclrrr|dcacac|lrssr
Burnley|B|ccrlccr|dcca|lrsssr
Real Madrid|B|ccccrrllcl|acdcaca|slrrss
Barcelona|B|ccrlccl|cdcaadd|rlssl
Atlético Madrid|C|ccccrrlr|dccada|rlsss
Sevilla|B|clrcr|ddccaa|sssl
Real Sociedad|A|cccllrc|aacdcc|lssr
Villarreal|C|ccrrllc|ccdda|rrssss
Athletic Club|B|cccrlrr|cdadc|rllrss
Real Betis|B|ccccrllr|aaddc|lrlsss
Valencia|C|ccclrrl|dcac|rrlsls
Getafe|D|ccrlrcr|cdda|sslr
Rayo Vallecano|B|cclrrc|ddcaacc|rlsss
Osasuna|B|ccclclr|dcadac|lssr
Celta Vigo|E|ccrrccl|ddca|slrssl
Inter|D|cccccrllr|cdccccc|ssss
Juventus|E|ccccllr|dcccc|lrrssss
AC Milan|D|cccclrlr|dcccdd|rlss
Napoli|A|cccrllcl|dccad|rllsss
Roma|E|cccrlrlc|dcacca|rrlssl
Lazio|A|cclrrlc|cdccc|lrlssl
Atalanta|E|cccccrll|cdcca|rllssr
Fiorentina|D|cccrllc|dccca|ssss
Bologna|B|ccccrrl|dccca|rlllsss
Torino|D|cccrrl|ccdadc|rsss
Genoa|D|ccclrr|dacc|rssss
Udinese|D|ccccrll|dccccc|ssss
Parma|D|cccrlcr|ccddc|lsrss
Bayern München|B|ccclrrcrl|ddcaa|rrlss
Borussia Dortmund|E|ccccrlrc|dccdcaa|rsls
Bayer Leverkusen|E|ccclrrc|cdcaada|rlssl
RB Leipzig|A|ccclrrr|cdaccd|lrrss
Eintracht Frankfurt|B|cclrcr|cdacad|lrsssl
VfB Stuttgart|B|ccclrrc|ddcac|lrrss
VfL Wolfsburg|B|cccllrr|ddcaca|rlsss
Union Berlin|E|ccclrrl|dcccd|lsrssl
Mainz 05|D|ccrclrc|dcaadc|rsss
SC Freiburg|B|ccclrlrc|dadc|lrrlsss
Hamburger SV|E|ccccrlr|cdaca|lrsrss
Paris Saint-Germain|A|ccrlccl|dcccac|slrls
Marseille|B|cccclrl|ddcca|rrllss
Lyon|B|ccrllc|ccddaa|lrls
Monaco|B|cccrlcc|dcaac|lrslss
Lille|B|cccrllr|dccac|lrssl
Nice|B|ccrlrlc|cccda|rsls
Lens|E|cccrlc|cdcc|rlssl
Rennes|B|cccclrr|cdcca|rlss
Brest|A|cclrc|dccc|rlrs
Nantes|B|ccrlrc|dccaa|rssl
Benfica|B|cccrl|cdcca|rlrss
Porto|A|cccrlrl|dcaad|lrrsss
Sporting CP|B|cccclr|dcccad|lrrss
Ajax|A|cccrrlc|cadac|lrrss
PSV|B|cccrll|dcaaa|llrsss
Feyenoord|A|cclrcl|cdadc|rllsss
Celtic|A|cccrlr|dcccac|rllss
Rangers|B|cccrllr|cdccaa|lrsss
Galatasaray|B|ccrlll|dcca|rlrss
Fenerbahçe|B|cccrlrc|cddaa|lrlss
Al-Hilal|B|cccrll|dccc|lrlsss
Al-Nassr|C|ccclr|dadca|lrrsss
Inter Miami|B|lcccrr|dccac|lrs`.split('\n').forEach(l=>{const [n,f,...g]=l.split('|');TFORM[n]=f;const q=RSQ[n];if(q)'DMF'.split('').forEach((p,i)=>q.filter(x=>x.p===p).forEach((x,j)=>{PROLE[x.n+p]=g[i][j]}))});
/* แผนการเล่น: ช่องละ ตำแหน่ง+บทบาท, x y ในสนาม 2D (ทีมเหย้าบุกไปทางขวา), แถวและคอลัมน์ในผัง */
const FORMS=(()=>{const B4='Gc 5 34 0 .5;Dl 24 10 .3 .12;Dc 19 26 .27 .37;Dc 19 42 .27 .63;Dr 24 58 .3 .88;',B3='Gc 5 34 0 .5;Dc 18 20 .26 .22;Dc 16 34 .24 .5;Dc 18 48 .26 .78;',o={
 A:['4-3-3',B4+'Md 38 34 .6 .5;Mc 46 19 .64 .2;Mc 46 49 .64 .8;Fs 70 34 1 .5;Fl 66 12 .95 .15;Fr 66 56 .95 .85'],
 B:['4-2-3-1',B4+'Md 38 26 .52 .32;Mc 38 42 .52 .68;Ma 56 34 .76 .5;Fs 71 34 1 .5;Fl 61 12 .8 .15;Fr 61 56 .8 .85'],
 C:['4-4-2',B4+'Md 41 26 .6 .36;Mc 41 42 .6 .64;Fs 68 27 1 .33;Fs 68 41 1 .67;Fl 47 9 .66 .11;Fr 47 59 .66 .89'],
 D:['3-5-2',B3+'Dl 41 8 .66 .115;Dr 41 60 .66 .885;Md 36 34 .52 .5;Mc 46 21 .62 .315;Mc 46 47 .62 .685;Fs 68 26 1 .33;Fs 68 42 1 .67'],
 E:['3-4-2-1',B3+'Dl 42 8 .55 .11;Dr 42 60 .55 .89;Md 38 27 .52 .37;Mc 38 41 .52 .63;Fs 71 34 1 .5;Fl 60 20 .79 .26;Fr 60 48 .79 .74']};
 for(const k in o)o[k]={n:o[k][0],s:o[k][1].split(';').map(x=>{const[q,a,b,u,v]=x.split(' ');return{p:q[0],r:q[1],x:+a,y:+b,u:+u,v:+v}})};return o})();
const formOf=cn=>FORMS[TFORM[cn]||'ABBAC'[aHash(cn+'f')%5]],pKey=p=>Array.isArray(p.n)?p.n[1]:p.n;
const roleOf=p=>{if(p.me)return{D:'c',M:'c',F:'s'}[p.p]||'c';if(p.p==='G')return'c';const k=pKey(p);return PROLE[k+p.p]||{D:'cclrcclr',M:'dcacdcca',F:'lrsslrss'}[p.p][aHash(k)%8]};
const RPEN={D:{l:{c:6,r:4},r:{c:6,l:4},c:{l:6,r:6}},M:{d:{c:3,a:9},c:{d:2,a:3},a:{c:4,d:9}},F:{s:{l:5,r:5},l:{r:2,s:6},r:{l:2,s:6}}},rPen=(s,p)=>p.p!==s.p?14:s.p==='G'||roleOf(p)===s.r?0:RPEN[s.p][s.r][roleOf(p)]||0;
/* เลือก 11 ตัวจริงตามแผน: เทียบฝีเท้ากับความถนัดของแต่ละช่อง */
function xiPick(sq,f,me){const sl=f.s.map(s=>({...s,ref:null}));if(me){const s=sl.find(x=>x.p===me.p&&x.r===roleOf(me))||sl.find(x=>x.p===me.p);s.ref=me}
 const used=new Set();for(;;){let b=null,bv=-1e9;for(const s of sl)if(!s.ref)for(const p of sq)if(!used.has(p)&&(p.p==='G')===(s.p==='G')){const v=(p.o||60)-rPen(s,p);if(v>bv){bv=v;b=[s,p]}}if(!b)break;b[0].ref=b[1];used.add(b[1])}
 const L=sl.filter(s=>s.ref);return{f,sl:L,xi:L.map(s=>s.ref),bench:sq.filter(p=>!used.has(p)).sort((a,b)=>b.o-a.o)}}
/* เบอร์เสื้อของทั้งทีม: เบอร์จริงถ้ามี ที่เหลือจัดตามตำแหน่ง ชื่อเดิมได้เบอร์เดิม */
const NLIST={Gc:[1,13,12,31,40],Dc:[4,5,6,15,3,2,25,24,34,35],Dl:[3,12,33,23,21,26],Dr:[2,22,20,12,24,27],Md:[6,16,5,28,14,30],Mc:[8,14,16,18,23,20,26,42],Ma:[10,8,20,21,18,30],Fl:[11,17,7,19,27,29],Fr:[7,11,17,19,22,27],Fs:[9,19,18,29,10,39]};
function noMap(sq,mine,pre){const o=new Map,used=new Set(mine?[mine]:[]),has=p=>o.has(p),put=(p,v)=>{if(!v||has(p)||used.has(v))return false;o.set(p,v);used.add(v);return true};
 if(pre)sq.forEach(p=>put(p,pre[pKey(p)]));[...sq].sort((a,b)=>b.o-a.o).forEach(p=>{if(!has(p))put(p,SQNO[pKey(p)])});
 sq.filter(p=>!has(p)).map(p=>[aHash(pKey(p)),p]).sort((a,b)=>a[0]-b[0]).forEach(([h,p])=>{const l=NLIST[p.p+roleOf(p)],s=Math.floor(Math.pow(h%97/97,2)*l.length);for(let i=0;i<l.length;i++)if(put(p,l[(s+i)%l.length]))return;for(let v=32;!put(p,v);)v++});return o}

/* ---------- เหตุการณ์ในแมตช์ ----------
   ผลมาจากรหัสประจำนัด เปิดดูกี่ครั้งหรือเปลี่ยนภาษาก็เหมือนเดิม คำนวณครั้งเดียวแล้วจำไว้ */
const MEV=new WeakMap();
function matchEvents(e){let d=MEV.get(e);if(!d)MEV.set(e,d=mkEvents(e));return d}
function mkEvents(e){const m=e.m,sd=m.sd||e.i*7919,r=srng(sd),r2=srng(((sd^0x2f6e2b1)>>>0)||1),ys=m.ys||S.yr,c=CLM[m.c]||oppC(m.c,m.lg),o=oppC(m.o,m.lg);
 const ME={n:fullName(),me:1,p:PL[S.pos||'MF']||'M'},mePlayed=m.mn>0,started=m.mn>=58,win=mePlayed?(started?[1,m.mn]:[91-m.mn,90]):null,my=m.mg?0:artNum(S);
 const sqU=squadOf(m.c,m.lg,ys).filter(x=>tx(x.n)!==tx(ME.n)),sqT=squadOf(m.o,m.olg||m.lg,ys),U=xiPick(sqU,formOf(m.c),started?ME:null),T=xiPick(sqT,formOf(m.o));
 const onU=U.xi.slice(),evs=[],usSide=m.h?'h':'a',thSide=m.h?'a':'h';
 if(mePlayed&&!started)evs.push({t:win[0],k:'sub',s:usSide,a:ME,b:pickW(U.xi.filter(x=>x.p!=='G'),x=>x.p===ME.p?4:1,r)});
 else if(started&&m.mn<90){const q=U.bench.find(x=>x.p===ME.p)||U.bench[0];if(q)evs.push({t:m.mn+1,k:'subout',s:usSide,a:ME,b:q})}
 const scW=x=>x.p==='G'?0:({F:5,M:2.4,D:.7}[x.p])*Math.pow((x.o||70)/80,3),rndMin=(lo=1,hi=90)=>lo+Math.floor(r()*(hi-lo+1)),inWin=t=>win&&t>=win[0]&&t<=win[1];
 /* ประตู */
 const ours=[],theirs=[],mates=U.xi.filter(x=>!x.me);for(let i=0;i<m.g;i++)ours.push({t:rndMin(win[0],win[1]),who:ME});
 const rest=m.us-m.g,ast=Math.min(m.a,rest);for(let i=0;i<rest;i++){const t=i<ast?rndMin(win[0],win[1]):rndMin();ours.push({t,who:pickW(mates,scW,r),ast:i<ast?ME:null})}
 for(let i=0;i<m.th;i++)theirs.push({t:rndMin(),who:pickW(T.xi,scW,r)});
 /* ประตูต้องห่างกันอย่างน้อย 2 นาที (มีเขี่ยบอลเริ่มใหม่) */
 const gs=[...ours,...theirs];gs.forEach((g,i)=>{const w=g.who.me||g.ast?win:[1,90],near=()=>gs.some((q,j)=>j<i&&Math.abs(q.t-g.t)<2);for(let k=0;k<40&&near();k++)g.t=w[0]+Math.floor(r2()*(w[1]-w[0]+1))});
 const addG=(g,side,squad,opp)=>{const og=!g.who.me&&!g.ast&&r()<.04,pen=!og&&!g.ast&&r()<.11;
  if(og){g.who=pickW(opp.filter(x=>x.p==='D'&&!x.me),()=>1,r)||g.who;evs.push({t:g.t,k:'og',s:side,a:g.who});return}
  if(!g.ast&&!pen&&r()<.68){const cand=squad.filter(x=>x!==g.who&&x.p!=='G'&&(!x.me||inWin(g.t))),as=cand.length?pickW(cand,x=>({F:2,M:3,D:1.2}[x.p]),r):null;if(as&&!as.me)g.ast=as}
  evs.push({t:g.t,k:'goal',s:side,a:g.who,b:g.ast||null,pen,var:pen&&r()<.4})};
 ours.forEach(g=>addG(g,usSide,onU,T.xi));theirs.forEach(g=>addG(g,thSide,T.xi,U.xi));
 /* ใบเหลือง ใบแดง และประตูที่ถูกริบ */
 const pr=l=>{let L=Math.exp(-l),k=0,q=1;do{k++;q*=r()}while(q>L);return k-1};const cardsFor=(side,xi)=>{const n=pr(1.7),got={};for(let i=0;i<n;i++){const p=pickW(xi,x=>x.p==='G'?.15:x.p==='D'?1.6:x.p==='M'?1.4:.8,r);if(p.me&&(!mePlayed||r()<.6))continue;const t=p.me?rndMin(win[0],win[1]):rndMin(8,90);if(got[tx(p.n)]){if(r()<.25){evs.push({t:Math.max(t,got[tx(p.n)]+3),k:'y2',s:side,a:p})}continue}got[tx(p.n)]=t;evs.push({t,k:'y',s:side,a:p})}
  if(r()<.045){const p=pickW(xi.filter(x=>!x.me),x=>x.p==='D'?2:1,r);if(p)evs.push({t:rndMin(20,90),k:'r',s:side,a:p})}};
 cardsFor(usSide,onU);cardsFor(thSide,T.xi);
 if(r()<.17){const side=r()<.5?usSide:thSide,xi=side===usSide?onU:T.xi,p=pickW(xi,scW,r);if(p&&(!p.me||mePlayed))evs.push({t:p.me?rndMin(win[0],win[1]):rndMin(),k:'var',s:side,a:p,why:Math.floor(r()*3)})}
 evs.forEach(v=>{v.t=Math.min(v.t,90);v.st=v.t===45||v.t===90?(r()<.5?1+Math.floor(r()*4):0):0;if(v.k==='y')v.why=r2()<.72?0:1+Math.floor(r2()*3);if(v.k==='r')v.why=r2()<.6?0:1});
 const srt=()=>evs.sort((a,b)=>a.t-b.t||(a.st||0)-(b.st||0)||(/^sub/.test(a.k)?1:0)-(/^sub/.test(b.k)?1:0));srt();evFix(evs,{U:U.xi,T:T.xi,us:usSide,ME});
 mSubs(evs,U,usSide,r2,scW);mSubs(evs,T,thSide,r2,scW);srt();
 const add=[1,2].map(h=>Math.max(h===1?1+Math.floor(r2()*4):3+Math.floor(r2()*5),...evs.filter(v=>v.t===h*45).map(v=>v.st||0)));
 const N=S.nos,cur=!m.mg&&S.club===m.c&&ys===S.yr;if(cur&&sqU.length)sqNums(c,sqU,my);const nU=noMap(sqU,my,S.nos&&S.nos.c===m.c?S.nos.m:null),nT=noMap(sqT,0);
 const ht=s=>evs.filter(x=>x.t<=45&&x.s===s&&(x.k==='goal'||x.k==='og')).length;
 return{U:U.xi,T:T.xi,XU:U,XT:T,evs,ht:[ht('h'),ht('a')],add,c,o,no:(p,us)=>p.me?my:(us?nU:nT).get(p)||0}}
/* เปลี่ยนตัว 3-5 คน ไม่เกิน 3 ช่วง คนที่ออกแล้วต้องไม่มีเหตุการณ์หลังจากนั้น ตัวสำรองที่ลงมามีสิทธิ์ยิงได้ */
function mSubs(evs,X,side,r,scW){const mine=evs.find(v=>v.s===side&&/^sub/.test(v.k)),q=r(),n=(q<.12?3:q<.42?4:5)-(mine?1:0),W=[r()<.25?46:55+Math.floor(r()*11),67+Math.floor(r()*9),78+Math.floor(r()*10)];
 if(mine)W[mine.t<64?0:mine.t<77?1:2]=mine.t;const early=r()<.05,inj=early||r()<.1,used=new Set(mine?[mine.a,mine.b]:[]),on=[];if(early&&!(mine&&mine.t<64))W[0]=14+Math.floor(r()*30);
 const at=[];for(let i=0;i<n;i++)at.push(W[i===0?0:early?1+Math.floor(r()*2):Math.floor(r()*3)]);at.sort((a,b)=>a-b);
 at.forEach((t,i)=>{const c=X.xi.filter(p=>!p.me&&p.p!=='G'&&!used.has(p)&&!evs.some(v=>(v.a===p||v.b===p)&&(v.t>=t||v.k==='r'||v.k==='y2')));if(!c.length)return;const o=pickW(c,p=>({F:2,M:1.7,D:t<60?.6:1}[p.p])*(evs.some(v=>v.k==='y'&&v.a===p)?1.5:1),r);
  const s={p:o.p,r:roleOf(o)},b=X.bench.filter(p=>p.p!=='G'&&!used.has(p)).map(p=>[p.o-rPen(s,p)+r()*5,p]).sort((a,b)=>b[0]-a[0])[0];if(!b)return;used.add(o);used.add(b[1]);evs.push({t,k:'sub',s:side,a:b[1],b:o,inj:inj&&i===0?1:0});on.push([t,b[1]])});
 evs.forEach(v=>{if(v.k!=='goal'||v.s!==side)return;const l=on.filter(x=>x[0]<v.t-1&&x[1]!==v.a&&x[1]!==v.b).map(x=>x[1]);if(!l.length)return;if(!v.a.me&&r()<.3)v.a=pickW(l,scW,r);else if(v.b&&!v.b.me&&r()<.25)v.b=pickW(l,()=>1,r)})}

/* ---------- แสดงผล: คนยิงบนการ์ด เส้นเวลา ผังตัวจริง ---------- */
const evMin=v=>v.st?`${v.t}+${v.st}'`:`${v.t}'`,pSh=p=>{const v=nmV(p);return vLen(v[1])>15?v[2]:v[1]},pNm=(p,s)=>`<b${p.me?' class="meN"':''}>${esc(s?pSh(p):tx(p.n))}</b>`;
function scorers(d){const f=s=>{const o=[];d.evs.forEach(v=>{if(v.s!==s||v.k!=='goal'&&v.k!=='og')return;const q=o.find(x=>x.p===v.a&&x.k===v.k);if(q)q.m.push(evMin(v));else o.push({p:v.a,k:v.k,m:[evMin(v)]})});return o.map(x=>`<span>${pNm(x.p,1)} ${x.m.join(', ')}${x.k==='og'?tr(' (เข้าตัวเอง)',' (OG)'):''}</span>`).join('')},h=f('h'),a=f('a');
 return h||a?`<div class="gsc"><div>${h}</div>${ic('ball',17)}<div>${a}</div></div>`:''}
const EWHY={var:[['ล้ำหน้า','Offside'],['แฮนด์บอล','Handball'],['ฟาวล์ก่อนยิง','Foul in the build-up']],y:[['ฟาวล์','Foul'],['ดึงคู่แข่ง','Holding'],['ถ่วงเวลา','Time wasting'],['ประท้วงผู้ตัดสิน','Dissent']],r:[['เข้าบอลอันตราย','Serious foul play'],['ตัดโอกาสทำประตู','Denied a clear chance']]};
const arrS=(k,s)=>`<svg class="aw ${k}" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="${(k==='in')===(s==='h')?'M5.500 10h9M10.500 6l4 4-4 4':'M14.500 10h-9M9.500 6l-4 4 4 4'}"/></svg>`,injB=()=>`<svg class="ij" viewBox="0 0 20 20" role="img" aria-label="${tr('บาดเจ็บ','Injured')}"><circle cx="10" cy="10" r="9"/><path d="M10 5.500v9M5.500 10h9"/></svg>`;
function timeline(e,d){const m=e.m,sc=[0,0],out=[];
 const row=v=>{let i='',a='',b='';const w=(k)=>tx(EWHY[k][v.why||0]);
  if(v.k==='goal'||v.k==='og'){const s=v.s==='h'?0:1;sc[s]++;const g=k=>k===s?`<em>${sc[k]}</em>`:sc[k];i=ic('ball',26);a=`${pNm(v.a)} <span class="nw">(${g(0)} - ${g(1)})</span>`;b=v.k==='og'?tr('ทำเข้าประตูตัวเอง','Own goal'):v.b?`${tr('แอสซิสต์โดย ','Assist by ')}${pNm(v.b)}`:v.pen?v.var?tr('จุดโทษ หลังเช็ก VAR','Penalty after VAR check'):tr('จุดโทษ','Penalty'):''}
  else if(v.k==='sub'||v.k==='subout'){const n=v.k==='sub'?v.a:v.b,o=v.k==='sub'?v.b:v.a;return`<div class="tv ${v.s} sw"><time>${evMin(v)}</time><i>${arrS('in',v.s)}${arrS('out',v.s)}</i><div><p class="in">${pNm(n)}</p><p class="ot">${v.inj?injB():''}${pNm(o)}</p></div></div>`}
  else if(v.k==='var'){i='<span class="vx-r">VAR</span>';a=pNm(v.a);b=`${tr('ริบประตู','Goal ruled out')} ${w('var')}`}
  else{i=v.k==='y2'?'<span class="cd y"></span><span class="cd r"></span>':`<span class="cd ${v.k}"></span>`;a=pNm(v.a);b=v.k==='y2'?tr('ใบเหลืองที่สอง','Second yellow card'):w(v.k)}
  return`<div class="tv ${v.s}"><time>${evMin(v)}</time><i>${i}</i><div><p>${a}</p>${b?`<small>${b}</small>`:''}</div></div>`};
 const half=h=>{const l=d.evs.filter(v=>(v.t<=45)===(h===1)),at=l.findIndex(v=>v.t===h*45&&v.st),t=`<p class="adt">${tr(`ทดเวลา ${d.add[h-1]} นาที`,`${d.add[h-1]} min added time`)}</p>`;l.forEach((v,i)=>{if(i===at)out.push(t);out.push(row(v))});if(at<0)out.push(t)};
 const mk=(k,l,a,b)=>`<div class="tmk"><span class="${k}" aria-label="${l}">${k.toUpperCase()}</span><b>${a} - ${b}</b></div>`;half(1);out.push(mk('ht',tr('พักครึ่ง','Half-time'),...d.ht));half(2);out.push(mk('ft',tr('จบเกม','Full-time'),m.h?m.us:m.th,m.h?m.th:m.us));return`<div class="tl">${out.join('')}</div>`}
/* ผังตัวจริงสองทีมบนสนามเดียว ทีมเหย้าอยู่ครึ่งบน สีวงกลมตรงกับในแมตช์ 2D */
function lineupHTML(e,d){const m=e.m,H=m.h?d.c:d.o,A=m.h?d.o:d.c,XH=m.h?d.XU:d.XT,XA=m.h?d.XT:d.XU,kit=simKit(H,A);
 const hd=(t,X,k)=>`<div class="lnh ${k}">${crest(t,26)}<b>${esc(t.n)}</b><span>${X.f.n}</span></div>`,dots=(X,i)=>X.sl.map(s=>{const p=s.ref,us=!!m.h===(i===0),c=p.p==='G'?i?'#FF9F4C':'#FFD23D':kit[i],y=i?698-s.u*298:30+s.u*284;return`<div class="lnd${p.me?' me':''}" style="left:${((i?s.v:1-s.v)*100).toFixed(1)}%;top:${y.toFixed(0)}px"><i style="background-color:${c};color:${lum(c)>150?'#1C3F2D':'#fff'}">${d.no(p,us)}</i><span${vLen(pSh(p))>10?' class="l"':''}>${esc(pSh(p))}</span></div>`}).join('');
 return`<div class="lnu">${hd(H,XH,'a')}<div class="lnp"><svg viewBox="0 0 100 740" preserveAspectRatio="none" aria-hidden="true"><path d="M0 370H100M26 0V104H74V0M39 0V42H61V0M26 740V636H74V740M39 740V698H61V740"/></svg><u></u>${dots(XH,0)}${dots(XA,1)}</div>${hd(A,XA,'b')}</div>`}

/* ---------- สถิติในแมตช์ 2D ----------
   จังหวะที่เห็นในสนามนับจริงทุกครั้ง ส่วนจังหวะนอกกล้อง (แมตช์ถูกย่อเหลือไม่กี่นาที) กระจายตามเวลาแข่งไว้ล่วงหน้าให้ยอดรวมใกล้เคียงเกมจริง */
const stNew=()=>{const z=()=>[0,0];return{sh:z(),ot:z(),xg:z(),bc:z(),bm:z(),tb:z(),pt:z(),fo:z(),of:z(),co:z(),ps:z()}};
function stAdd(M,k,s,v=1){M.st[M.half-1][k][s]+=v;M.dirty=1}
function stShot(M,s,x,goal,on){stAdd(M,'sh',s);stAdd(M,'xg',s,x);if(on)stAdd(M,'ot',s);if(x>=.25||goal&&x>=.17){stAdd(M,'bc',s);if(!goal)stAdd(M,'bm',s)}}
function stPoss(M,s,dt){const t=M.st[M.half-1];t.ps[s]+=dt;t.pt[s]+=dt*4.55}
function stPlan(M,ev){const r=M.rs,pr=l=>{const L=Math.exp(-l);let k=0,q=1;do{k++;q*=r()}while(q>L);return k-1},L=[],T=h=>h===1?1+r()*43.5:46+r()*43.5;
 for(const s of[0,1]){const a=s?-M.df:M.df;for(const h of[1,2]){const put=(k,n)=>{for(let i=0;i<n;i++)L.push({T:T(h),h,s,k})};
  put('shx',pr(simC(2.7+a*1.3,1,4.6)));put('co',pr(simC(1.7+a*.8,.6,3)));put('tb',pr(simC(5+a*3,2,9)));put('fo',pr(4.9));put('of',pr(.85))}}
 ev.forEach(v=>{const w={y:v.why<2,y2:1,r:1}[v.k];if(w)L.push({T:v.T,h:v.hf,s:v.sd,k:'fo'});if(v.k==='var'&&v.why!==1)L.push({T:v.T,h:v.hf,s:v.sd,k:v.why?'fo':'of'})});return L.sort((a,b)=>a.h-b.h||a.T-b.T)}
function stTick(M,all){for(;;){const x=M.sx[M.sq];if(!x||!all&&(x.h>M.half||x.h===M.half&&x.T>M.ck))return;M.sq++;const h=M.half;M.half=x.h;if(x.k==='shx'){const g=M.rs()<.07;stShot(M,x.s,g?.3+M.rs()*.12:.02+M.rs()*.08,0,M.rs()<.2);if(M.rs()<.55)stAdd(M,'tb',x.s)}else stAdd(M,x.k,x.s);M.half=h}}
/* โอกาสเป็นประตูจากระยะและมุมยิง */
function stXg(M,p,o){const D=simDir(M,p.s),dx=Math.max(1,D>0?105-p.x:p.x),dy=Math.abs(p.y-34),d=Math.hypot(dx,dy),x=.53*Math.exp(-d/10.5)*(.35+.65*dx/d)*(.7+M.rs()*.7);return Math.min(.72,x*(o||1))}
const stSum=(M,v)=>{const l=v?[M.st[v-1]]:M.st,o={};for(const k in M.st[0])o[k]=[0,1].map(s=>l.reduce((a,t)=>a+t[k][s],0));o.pa=[0,1].map(s=>l.reduce((a,t)=>a+Math.round(t.pt[s]*M.acc[s][M.st.indexOf(t)]),0));return o};
function simBuild(e){const m=e.m,d=matchEvents(e),sd=((m.sd||e.i*7919)^0x5f3759df)>>>0||1,r=srng(sd),home=m.h?d.XU:d.XT,away=m.h?d.XT:d.XU;
 const NX={G:[1],Dc:[4,5,6],D:[3,2],M:[6,8,10],F:[9,11,7,12]},mk=(X,s)=>{const c={};return X.sl.map(q=>{const p=q.p,k=p==='D'&&q.r==='c'?'Dc':p,i=c[k]=(c[k]??-1)+1;return{ref:q.ref,s,p,nx:(NX[k]||NX[p])[i]||12,no:d.no(q.ref,!!m.h===(s===0)),bx:q.x,by:q.y,x:0,y:0,vx:0,vy:0,ph:r()*6.28,ph2:r()*6.28,on:1,me:q.ref.me?1:0}})};
 const M={e,m,d,r,P:[...mk(home,0),...mk(away,1)],ev:d.evs.map(v=>({...v,T:v.t+(v.st||0),sd:v.s==='h'?0:1,hf:v.t<=45?1:2})),q:0,half:1,ck:0,sc:[0,0],feed:[],
  ball:{x:52.5,y:34,own:null,fl:null},att:null,wait:0,after:null,done:false,st:[stNew(),stNew()],rs:srng((sd^0x51ed27)>>>0||1),sq:0,banner:null,trail:[],t:0,last:null,setp:null,press:0};
 const av=s=>{const l=M.P.filter(p=>p.s===s);return l.reduce((a,p)=>a+(p.ref.o||72),0)/(l.length||1)};M.df=simC((av(0)-av(1))/14+.12+(m.us!==m.th?((m.h?1:-1)*Math.sign(m.us-m.th)*.12):0),-1,1);
 M.acc=[0,1].map(s=>{const b=.805+(s?-1:1)*M.df*.05+(av(s)-76)*.004+(M.rs()-.5)*.05;return[0,1].map(()=>simC(b+(M.rs()-.5)*.03,.66,.92))});M.sx=stPlan(M,M.ev);
 M.end=[45+d.add[0]+r()*.8,90+d.add[1]+r()*.8];simLine(M,true);simKick(M,0,1.2);return M}
function simShot(M,p,res,ev,cb){const D=simDir(M,p.s),gx=D>0?105:0,gk=simOn(M,1-p.s).find(x=>x.p==='G');
 if(!(ev&&ev.k==='var')){stShot(M,p.s,ev&&ev.pen?.79:stXg(M,p,res==='goal'?1.5:1),res==='goal',res!=='miss');if(ev)ev.cn=1;const ax=simAx(M,p.s,p.x);if(ax>88.5&&Math.abs(p.y-34)<20.2)stAdd(M,'tb',p.s)}
 const yy=res==='miss'?34+(M.r()<.5?-1:1)*(4.8+M.r()*4):34+(M.r()<.5?-1:1)*(res==='goal'?1.6+M.r()*1.6:M.r()*2.6);
 if(gk){gk.dive=res==='goal'?34+(34-yy)*.25:yy;gk.divT=1.1}
 if(res==='goal')simFly(M,gx+D*1.7,yy,27,'shot',null,()=>cb());
 else if(res==='save')simFly(M,gx-D*1.6,yy,25,'shot',null,()=>{simSfx(M,'ooh',{home:p.s===0,save:1});simSay(M,null,{k:'save',s:p.s,p:p.ref,g:gk&&gk.ref});if(gk&&M.r()<.55)simHold(M,gk,1.3);else simCorner(M,p.s,yy>34?68:0)});
 else simFly(M,gx+D*3,yy,26,'shot',null,()=>{simSfx(M,'ooh',{home:p.s===0});simSay(M,null,{k:'miss',s:p.s,p:p.ref});simGK(M,1-p.s,.9)})}
function simHold(M,p,t){const b=M.ball,nw=b.own!==p;b.fl=null;b.own=p;p.hold=t;M.last=p;if(nw&&p.p!=='G'&&simAx(M,p.s,p.x)>88.5&&Math.abs(p.y-34)<20.2)stAdd(M,'tb',p.s,1+Math.floor(M.rs()*3))}
function simGoal(M,ev,sc){const og=ev.k==='og',no=ev.k==='var';M.ball.own=null;M.cel=no?null:{s:ev.sd,p:og?null:sc,x:simAx(M,ev.sd,98),y:M.ball.y>34?63:5};
 if(no){simSfx(M,'goal',{home:ev.sd===0});simBan(M,'goal?',ev,1.5);simPause(M,1.5,'cel',()=>{simSfx(M,'var');simBan(M,'varchk',ev,2);simPause(M,2,'cel',()=>{simSfx(M,ev.sd===0?'groan':'claps');simSay(M,ev);simBan(M,'nogoal',ev,2.4);M.att=null;simPause(M,1.6,null,()=>simGK(M,1-ev.sd,.4))})});return}
 if(!og&&!ev.cn){ev.cn=1;stShot(M,ev.sd,ev.pen?.79:.24+M.rs()*.2,1,1)}
 M.sc[ev.sd]++;M.flash=1;simSfx(M,'goal',{home:ev.sd===0});simSay(M,ev);simBan(M,'goal',ev,3.4);M.att=null;simPause(M,3.6,'cel',()=>{M.cel=null;simKick(M,1-ev.sd,2.2)})}
function simStart(M,ev){const g=ev.k==='goal'||ev.k==='og'||ev.k==='var';
 if(ev.k==='sub'||ev.k==='subout'){const inn=ev.k==='sub'?ev.a:ev.b,out=ev.k==='sub'?ev.b:ev.a,p=simFind(M,out);if(p){const was=M.ball.own===p;p.ref=inn;p.me=inn.me?1:0;p.no=M.d.no(inn,!!M.m.h===(p.s===0));if(!was){p.x=52.5+(M.r()-.5)*4;p.y=67.6;p.vx=p.vy=0}}simSay(M,ev);
  /* เปลี่ยนหลายคนในนาทีเดียวกัน รวมไว้ในป้ายเดียว */
  const b=M.banner;if(b&&b.k==='sub'&&b.l&&b.ev.t===ev.t){b.l.push(ev);b.t=Math.min(4,b.t+.5);M.dirty=1}else{simSfx(M,'claps');simBan(M,'sub',ev,2.6);M.banner.l=[ev]}M.q++;return}
 M.att={ev,s:g?ev.sd:1-ev.sd,k:g?'goal':'card',a:simFind(M,ev.a),b:simFind(M,ev.b),t:0,n:0};M.q++}
/* แถวสถิติ: ฝั่งที่ดีกว่าได้พื้นสีทีม (ฟาวล์ ล้ำหน้า และโอกาสทองที่พลาด ยิ่งน้อยยิ่งดี) */
function simStats(M,v,kit){/* ชุดขาวบนการ์ดสว่างจะกลืนพื้น ใช้เทาอ่อนแทน */kit=kit.map(c=>lum(c)>228&&document.documentElement.dataset.mode==='light'?'#D3DED8':c);const o=stSum(M,v),T=o.ps[0]+o.ps[1],p=T?Math.round(o.ps[0]/T*100):50,fg=c=>lum(c)>150?'#1C3F2D':'#fff',pc=s=>o.pt[s]?Math.round(o.pa[s]/o.pt[s]*100):0;
 const row=(l,k,low,f)=>{const a=o[k][0],b=o[k][1],A=f?f(a,0):a,B=f?f(b,1):b,w=A===B?-1:(a>b)!==!!low?0:1,c=(x,i)=>`<b${w===i?` class="w" style="background-color:${kit[i]};color:${fg(kit[i])}"`:''}>${x}</b>`;return`<div class="stv">${c(A,0)}<span>${l}</span>${c(B,1)}</div>`};
 return`<p class="skl">${tr('การครองบอล','Possession')}</p><div class="skb"><b style="flex:${Math.max(24,p)};background-color:${kit[0]};color:${fg(kit[0])}">${p}%</b><b style="flex:${Math.max(24,100-p)};background-color:${kit[1]};color:${fg(kit[1])}">${100-p}%</b></div>`
 +row(tr('ประตูที่คาดการณ์ (xG)','Expected goals (xG)'),'xg',0,x=>x.toFixed(2))+row(tr('จำนวนยิงทั้งหมด','Total shots'),'sh')+row(tr('ยิงเข้ากรอบ','Shots on target'),'ot')+row(tr('การแตะบอลในพื้นที่ฝ่ายตรงข้าม','Touches in opposition box'),'tb')+row(tr('โอกาสทอง','Big chances'),'bc')+row(tr('โอกาสทองที่พลาด','Big chances missed'),'bm',1)
 +row(tr('ความแม่นยำของการผ่านบอล','Accurate passes'),'pa',0,(x,s)=>`${x} (${pc(s)}%)`)+row(tr('ฟาวล์','Fouls'),'fo',1)+row(tr('ล้ำหน้า','Offsides'),'of',1)+row(tr('เตะมุม','Corners'),'co')}
