/* ---------- ไอคอนและภาพ 3 มิติ ---------- */
const ic=(k,s=48)=>{const i=Math.max(0,UIK.indexOf(k));return `<i class="ic" style="--s:${s}px;--p:${+(i%10*100/9).toFixed(3)}% ${+(Math.floor(i/10)*12.5).toFixed(2)}%" aria-hidden="true"></i>`};
const IC={play:'<path d="M8 5.500v13l10.500-6.500z"/>',pause:'<path d="M8.500 6v12M15.500 6v12" stroke-width="4"/>',ff:'<path d="M5 6v12l7.500-6zM12.500 6v12L20 12z"/>',next:'<path d="M9 5.500l6.500 6.500L9 18.500"/>',down:'<path d="M5.500 9l6.500 6.500L18.500 9"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',refresh:'<path d="M20 11a8 8 0 1 0-2.300 6.300M20 5v6h-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',rot:'<path d="M4 9a8.500 8.500 0 0 1 15-2M20 15a8.500 8.500 0 0 1-15 2M19.500 3v4.500H15M4.500 21v-4.500H9"/>',pitch:'<path d="M3 6h18v12H3zM12 6v12M3 9.500h3.500v5H3M21 9.500h-3.500v5H21"/>',up:'<path d="M12 19V5M5.500 11.500L12 5l6.500 6.500"/>',dn:'<path d="M12 5v14M5.500 12.500L12 19l6.500-6.500"/>'};
const ico=(k,cls='')=>`<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;
/* ---------- หน้าตาตัวละคร ---------- */
function aHash(s){let h=0;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))>>>0;return h>>>1}
function artNum(s){return s&&s.pos?({GK:1,DF:4,CB:4,LB:3,RB:2,MF:8,CM:8,DM:6,AM:10,LW:11,RW:7,FW:9,ST:9,CF:9}[s.pos]||10):0}
const TSK=['#F8DABB','#EFC198','#D99A6C','#A86E45','#704830'],TKC=['#FFC93F','#FF8A78','#5AADFF','#5FD9A6','#5BC690'],THR=['#2a1c14','#4a2b1a','#17100b','#5a3a22','#33231a'];
const BTC={g_vapor:'#B7F04B',g_merc:'#FF6FA3',g_phantom:'#335241',g_tiempo:'#ffffff',g_pred:'#E8364F',g_f50:'#35C9E8',g_copa:'#FFE3B8',g_future:'#7CF0C0',g_ultra:'#FFA53E',g_morelia:'#264534',g_furon:'#5A8BFF'};
/* ชุดแข่งจากสีสโมสร: ดำสนิทถูกปรับเป็นเทาเข้มให้ยังเห็นมิติ เสื้อขาวคู่กับสีเข้มได้กางเกงสีเข้มเหมือนชุดจริง */
/* ดำสนิทเป็นเทาเข้ม ส่วนกรมท่าเข้มแค่สว่างขึ้นเล็กน้อย ไม่ให้เพี้ยนเป็นเทา */
const kSf=c=>{if(lum(c)>=34)return c;const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...v)-Math.min(...v)<42?'#34363F':'#'+v.map(q=>Math.round(q+(255-q)*.1).toString(16).padStart(2,'0')).join('')};
const tyKit=(c1,c2)=>{const sf=kSf;c1=sf(c1||'#02905C');c2=sf(c2||'#ffffff');const l1=lum(c1),l2=lum(c2),far=Math.abs(l1-l2)>60,w=l1>200&&l2<120;return{dress:'kit',c1,c2,nc:far?c2:l1>150?'#1A3F2C':'#ffffff',sh:w?c2:l1>200?c1:l2>170?'#ffffff':far?c2:'#ffffff',so:w?c1:far?c2:'#ffffff',boot:'#FF7D5E'}};
/* ---------- ตราสำรองของทีมที่ยังไม่มีไฟล์โลโก้ ----------
   ออกแบบเอง 4 ทรง เลือกจากชื่อทีม ใช้สีและลายเดียวกับเสื้อ มีไฟล์จริงเมื่อไหร่ใช้ไฟล์จริงแทน (รูปทรงตัดขอบและแสงอยู่ใน #bdD) */
const BSH=['M20 1.600C25.500 4.800 31.500 6 37.300 6V21C37.300 32.300 30.300 39.300 20 43.400 9.700 39.300 2.700 32.300 2.700 21V6C8.500 6 14.500 4.800 20 1.600Z','M20 3.300A19.200 19.200 0 0 1 20 41.700 19.200 19.200 0 0 1 20 3.300Z','M6 2.600H34Q37.400 2.600 37.400 6V21.500C37.400 32 30.500 39.300 20 43.400 9.500 39.300 2.600 32 2.600 21.500V6Q2.600 2.600 6 2.600Z','M20 1.700Q21.200 1.700 22.300 2.300L35.200 9.700Q37.500 11 37.500 13.600V31.400Q37.500 34 35.200 35.300L22.300 42.700Q20 44 17.700 42.700L4.800 35.300Q2.500 34 2.500 31.400V13.600Q2.500 11 4.800 9.700L17.700 2.300Q18.800 1.700 20 1.700Z'];
const BPT=(()=>{const R=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`;let q='';for(let i=0;i<6;i++)for(let j=0;j<6;j++)if((i+j)%2)q+=R(i*7,j*7.5,7,7.5);return{s:[2.6,12.1,21.6,31.1].map(x=>R(x,0,4.8,45)).join(''),h:[3,13,23,33].map(y=>R(0,y,40,5)).join(''),v:R(20,0,20,45),w:R(20,0,20,45),c:R(14,0,12,45),C:R(10,0,20,45),b:R(0,17,40,11),x:'M-2 6L8-4 42 34 34 44Z',d:'M0 45L40 0V45Z',k:R(16,0,8,45)+R(0,18,40,8),q,l:R(0,0,7,45)+R(33,0,7,45)}})();
const BDG={};
function bdgOf(c){let b=BDG[c.n];if(b&&b.s===c.c1+c.c2)return b;const i=aHash(c.n)%4,t=inits(c.n),K=KIT[c.n]||{},c1=kSf(c.c1),c2=kSf(c.c2||'#ffffff'),L=lum(c1)>165;return BDG[c.n]={s:c.c1+c.c2,i,d:BSH[i],t,c1,c2,p:K.pt||0,rim:Math.abs(lum(c1)-lum(c2))<40?(L?'#1A3F2C':'#ffffff'):c2,tc:L?(lum(c2)<120?c2:'#1A3F2C'):'#ffffff',f:t.length>2?12.2:t.length>1?15.5:19,y:i%2?22.5:20.5}}
const BDDEF=`<svg id="bdD" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${BSH.map((d,i)=>`<clipPath id="bd${i}"><path d="${d}"/></clipPath>`).join('')}<linearGradient id="bdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#001a0e" stop-opacity=".26"/></linearGradient></defs></svg>`;
try{document.body.insertAdjacentHTML('afterbegin',BDDEF)}catch(e){}
function crest(c,sz=36){if(!c)return'';const sl=slug(c.n),lk=LWEB.has(sl)?0:LOGO[sl],b=bdgOf(c),pl=b.p&&b.p!=='l';
 return `<span class="crest${typeof lk==="number"?" lg":""}" style="width:${sz}px;height:${Math.round(sz*1.12)}px"><svg viewBox="0 0 40 45"><path d="${b.d}" fill="${b.rim}"/><g transform="translate(2.800 3.150) scale(.86)"><g clip-path="url(#bd${b.i})"><path d="${b.d}" fill="${b.c1}"/>${b.p?`<path d="${BPT[b.p]}" fill="${b.c2}"/>`:''}${pl?`<path d="M0 ${b.y-8.5}h40v17H0z" fill="${b.c1}"/><path d="M0 ${b.y-8.5}h40M0 ${b.y+8.5}h40" stroke="${b.rim}" stroke-width="1.300"/>`:''}</g></g><path d="${b.d}" fill="url(#bdg)"/><path d="${b.d}" fill="none" stroke="#00341D" stroke-opacity=".2" stroke-width=".8"/><text x="20" y="${+(b.y+b.f*.36).toFixed(1)}" text-anchor="middle" font-family="Mitr,sans-serif" font-weight="600" font-size="${b.f}" fill="${b.tc}">${esc(b.t)}</text></svg>${logoImg(c.n)}</span>`}
/* ชุดจริงของสโมสร: สี ลาย กางเกง ถุงเท้า ตราที่อก และโลโก้ผู้ผลิต (ถ้ามีไฟล์) */
const mkOf=c=>{const k=c&&KIT[c.n];return k?k.mk:''};
const kitX=(o,k)=>{if(k){o.sh=kSf(k.sh);o.so=kSf(k.so);if(k.pt)o.pt=k.pt}return o};
function kitOf(c){if(!c)return tyKit('#5AADFF','#ffffff');const k=KIT[c.n],o=kitX(tyKit((k||c).c1,(k||c).c2),k),m=slug(mkOf(c));o.cr=c.n;if(m&&BWEB.has(m))o.mk=m;return o}
function natKit(ct){const k=NKIT[ct.e],n=ct.fl||['#FF7E98','#fff'],sat=q=>{const v=(q.length===4?q.replace(/[0-9a-f]/gi,'$&$&'):q).match(/\w\w/g).map(x=>parseInt(x,16));return Math.max(...v)-Math.min(...v)},c1=k?k.c1:[...n].sort((a,b)=>sat(b)-sat(a))[0],c2=k?k.c2:n.find(q=>q!==c1&&Math.abs(lum(q)-lum(c1))>50)||'#ffffff',o=kitX(Object.assign(tyKit(c1,c2),{pt:0,mk:ct.e==='Thailand'&&BWEB.has('warrix')?'warrix':0}),k);o.cr='~'+ct.e;return o}
/* นามสกุลที่สกรีนหลังเสื้อ */
const kitNm=s=>{const l=tx(s.last)||tx(s.first)||'';return String(l).trim().toUpperCase()};
function lkMe(s,x){if(!s)return Object.assign({skin:TSK[2],hair:THR[0],hs:1,arm:'wave',num:10,cr:'*'},tyKit('#02905C','#FFE08F'),{sh:'#ffffff',so:'#FFC93F'},x);
 const a=s.age,h=aHash(s.id),old=a>=58,c=s.club&&CLM[s.club],L=a>=13&&s.lk||{},nat=old?'#CBDED2':s.hair,o={skin:TSK[s.skin]||TSK[2],fc:h,hair:L.hc||nat,hs:L.hs||(a<2?5:old&&h%2?6:[1,2,3][h%3]),arm:'wave'};
 if(old){o.old=1;if(h%3===0)o.mous=1}
 /* ลุคที่เลือกจากร้านตัดผม: ย้อมผมแล้วคิ้วกับหนวดยังเป็นสีธรรมชาติ */
 if(L.hc)o.br=o.bc=nat;if(L.bc)o.bc=L.bc;if(L.bt!=null&&a>=16){o.bt=L.bt;o.bl=L.bl||3;delete o.mous}
 if(a<3)Object.assign(o,{dress:'baby',c1:TKC[(h>>3)%5]},a<2?{pac:1}:{hs:[1,2,3][h%3]});
 else if(s.phase==='pro'&&c&&!s.dead)Object.assign(o,kitOf(c),{num:artNum(s),nm:kitNm(s)});
 else if(s.phase==='manager'&&!s.dead)Object.assign(o,{dress:'suit',c1:'#1B4630',c2:c?c.c1:'#FF7E98',sh:'#143A27',boot:'#0D2E1E',lap:'#205E40'});
 else if(s.phase==='youth'||s.phase==='semi')Object.assign(o,tyKit('#5AADFF','#ffffff'),{age:a<18?'teen':undefined,num:artNum(s)||7,nm:kitNm(s),sh:'#1A3F2C',nc:'#ffffff',cr:'*'});
 else if(s.phase==='amateur')Object.assign(o,tyKit(TKC[(h>>3)%5],'#ffffff'),{sh:'#1A3F2C'});
 else if(a<13)Object.assign(o,tyKit(TKC[(h>>3)%5],'#ffffff'),{age:'kid',sh:'#5A78E8',boot:'#FF7FA0'});
 else Object.assign(o,{dress:'casual',c1:old?'#6FA8DC':'#5AADFF',c2:'#ffffff',sh:'#205E40',boot:'#ffffff'});
 const b=s.eq&&BTC[s.eq.boot];if(b&&o.dress==='kit'&&s.phase==='pro')o.boot=b;
 return Object.assign(o,x)}
const lkNp=(n,x)=>Object.assign({skin:TSK[n%5],fc:n,hair:THR[(n>>2)%5],hs:[1,2,3][(n>>4)%3],arm:'hip'},x);
const AGF={'Leo Navarro':[1,'#2a1c14',2],'Ethan Cole':[0,'#7a4524',3],'Marco Bellini':[1,'#17100b',3],'Sofia Lindqvist':[0,'#D9A94F',4],'Rafael Duarte':[2,'#17100b',1],'Tomás Rivera':[2,'#2a1c14',2],'Amir Haddad':[2,'#17100b',3,0,1],'Niran Chaiyo':[2,'#17100b',1],'Jonas Weber':[0,'#B8702A',1,1],'Kenji Mori':[1,'#17100b',3,1],'Chloe Martin':[0,'#8a5230',4],'Daniel Okafor':[4,'#17100b',2],'Lucía Romero':[1,'#3a2018',4],'Nadia Petrova':[0,'#5a3523',4,1],'Henrik Dahl':[0,'#D9A94F',3],'Antoine Mercier':[1,'#4a2b1a',2,1],'Priya Kapoor':[3,'#17100b',4],'Victor Hale':[0,'#CBDED2',3,1],'Matteo Conti':[1,'#2a1c14',3,0,1],'Isabella Reyes':[2,'#17100b',4]};
const lkAg=a=>{const f=AGF[a.n]||[aHash(a.n)%5,THR[aHash(a.n)%5],1];return{skin:TSK[f[0]],fc:aHash(a.n),hair:f[1],hs:f[2],lash:f[2]===4?1:0,glass:f[3]||0,beard:f[4]||0,arm:'hip',...SUT('#205E40','#FFC93F')}};
const CAS=(c1,sh)=>({dress:'casual',c1,c2:'#ffffff',sh:sh||'#205E40',boot:'#ffffff'}),SUT=(c1,c2)=>({dress:'suit',c1,c2,sh:c1,boot:'#0D2E1E',lap:c1});
function lkFam(k,s,p){const o=lkFam0(k,s,p);if(o.fc==null)o.fc=aHash(s.id+k);return o}
function lkFam0(k,s,p){const sk=TSK[s.skin]||TSK[2],h=aHash(s.id),a=p&&p.a||0,old=a>=60;const gr=old?'#CBDED2':null;
 if(k==='mom')return{skin:sk,hair:gr||THR[h%5],hs:4,lash:1,arm:'hip',old:old?1:0,...CAS('#FF8FA8')};
 if(k==='dad')return{skin:sk,hair:gr||s.hair,hs:old&&h%3===0?6:3,arm:'hip',old:old?1:0,mous:h%2,...CAS('#5AADFF')};
 if(k==='gm')return{skin:sk,hair:'#D9E9DF',hs:4,lash:1,old:1,arm:'hip',...CAS('#5BC690')};
 if(k==='gp')return{skin:sk,hair:'#D9E9DF',hs:6,old:1,mous:1,arm:'hip',...CAS('#5FD9A6')};
 if(k==='wife')return{skin:TSK[(h>>2)%4],hair:s.age>=60?'#CBDED2':['#3a2018','#5a3523','#2b1a14','#8a5230'][(h>>5)%4],hs:4,lash:1,old:s.age>=62?1:0,arm:'hip',...CAS('#5BC690')};
 const n=aHash(p&&p.n),g=p&&p.g,ad=a>=18,o={skin:sk,fc:n,hair:THR[n%5],hs:g===false?4:[1,2,3][n%3],lash:g===false?1:0,arm:'hip'};
 if(a<3)return Object.assign(o,{dress:'baby',c1:g===false?'#FFC9D6':'#9BD3FF',hs:a<1?5:o.hs,pac:a<2?1:0});
 return Object.assign(o,ad?CAS(TKC[n%5]):tyKit(TKC[n%5],'#ffffff'),ad?{}:{age:a<13?'kid':'teen',sh:'#5A78E8',boot:'#FF7FA0'})}
/* ---------- ตัวละครสมจริง 3 มิติ ----------
   โมเดล วัสดุ และตัวเรนเดอร์อยู่ใน art/h/ โหลดครั้งแรกครั้งเดียวแล้วเก็บไว้เล่นออฟไลน์
   เครื่องที่เปิด 3 มิติไม่ได้จะใช้ตัวการ์ตูนแบบวาดแทนอัตโนมัติ */
const TYC=new Map;let tyPx=0;
const tyK=()=>Math.min(3,devicePixelRatio||1);
function tyMake(k,w,h,fn){let c=TYC.get(k);if(c){TYC.delete(k);TYC.set(k,c);return c}c=document.createElement('canvas');c.width=w;c.height=h;if(fn){const g=c.getContext('2d');g._k=1;fn(g)}TYC.set(k,c);tyPx+=w*h;
 for(const [q,v] of TYC){if(tyPx<7e6||q===k)break;tyPx-=v.width*v.height;v.width=v.height=0;TYC.delete(q)}return c}
const tyA=o=>JSON.stringify(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let F3=null,f3S=0,LVE=null;
/* ตราและโลโก้บนเสื้อ: ใช้ตัวเดียวกับที่ใช้ทั้งเกม รอโหลดไฟล์ให้เสร็จก่อนวาดลงเสื้อ */
const crWait=k=>new Promise(r=>{let n=0;const t=()=>{const q=crImg(k);if(q.s!==1||++n>120)r(q);else setTimeout(t,50)};t()});
const fontOk=(()=>{let p;return()=>p||(p=Promise.race([Promise.all([document.fonts.load('700 90px "Chakra Petch"','0ก'),document.fonts.load('700 90px "Chakra Petch"','A')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}))})();
async function crCan(o){if(!o.cr)return 0;const q=o.cr==='*'?0:await crWait(o.cr);if(o.cr[0]==='~')return q&&q.s===2?{crc:q.c,crf:1}:{};
 const Z=9.5,c=document.createElement('canvas');c.width=c.height=Math.round(24*Z);const g=c.getContext('2d');g._k=1;g._s=Z;g.scale(Z,Z);tyCrest(g,Object.assign({},o,{pt:0}),12,12,16.5);return{crc:crTrim(c),crp:q&&q.cv<.6?1:0}}
async function look3(o){const r=Object.assign({},o,{st:Math.max(0,TSK.indexOf(o.skin))});if(o.dress==='kit'&&!o.noc){await fontOk();const [c,m]=await Promise.all([crCan(o),o.mk?crWait('#'+o.mk):0]);Object.assign(r,c||{});if(m&&m.s===2)r.mkc=m.c}return r}
function f3Fail(){f3S=3;document.documentElement.classList.add('no3d');TYC.clear();tyPx=0;document.querySelectorAll('.stg.ok').forEach(e=>e.classList.remove('ok'));toys()}
/* การ์ดจอถูกดึงคืน: สร้างใหม่เงียบ ๆ ตอนกลับมาเปิดแอป ถ้าหลุดถี่เกินไปค่อยใช้ตัวสำรอง */
let lostN=[];
function f3Lost(){const n=Date.now();lostN=lostN.filter(t=>n-t<9e4);lostN.push(n);if(lostN.length>3)return f3Fail();f3S=1;const go=()=>{if(document.hidden){document.addEventListener('visibilitychange',go,{once:true});return}F3.reset();LVE=new F3.Live;f3S=2;document.querySelectorAll('.stg').forEach(e=>{e._k='';if(e.querySelector('.glh'))e.classList.remove('ok')});avP.clear();toys()};setTimeout(go,250)}
function f3Load(){if(f3S)return;f3S=1;
 try{const c=document.createElement('canvas');if(!c.getContext('webgl2'))throw 0}catch(e){f3Fail();return}
 import('./art/h/stage.js').then(async m=>{const f=await import('./art/h/fig.js');Object.assign(f.cfg,{look:look3,crest:async n=>{const c=n&&(CLM[n]||oppC(n,''));return c?(await crCan({cr:n,c1:'#ffffff',c2:'#ffffff'})).crc:0},lost:f3Lost,pause:()=>!$('#ov').classList.contains('hid')||!$('#sim').classList.contains('hid')||!LVE||!LVE.el||!LVE.el.offsetWidth});F3=m;f3S=2;LVE=new m.Live;toys();setTimeout(f3Warm,9000)}).catch(e=>{console.error(e);f3Fail()})}
/* ว่างแล้วค่อยโหลดชุดที่น่าจะเจอต่อไปมาเก็บไว้ หน้าต่างเหตุการณ์จะได้ขึ้นทันที */
async function f3Warm(){if(f3S!==2||navigator.connection&&navigator.connection.saveData)return;const w=[lkNp(1,SUT('#205E40','#FFC93F')),lkNp(2,CAS('#5FD9A6')),lkNp(3,{...CAS('#FF8FA8'),hs:4,lash:1}),lkNp(2,{dress:'track',c1:'#2FA872'})],f=await import('./art/h/fig.js');for(const o of w)for(const n of f.filesOf(o)){if(document.hidden)return;try{await fetch(f.url(n+'.bin'))}catch(e){return}}}
/* ---------- รูปโปรไฟล์ ---------- */
const avK=c=>[c.dataset.ty,c.dataset.av,c.dataset.sc,f3S===3?'t':''].join('|');
const avP=new Map;
function tyPaint(c){const k=avK(c);if(c._k===k)return;const sc=+c.dataset.sc||48,s=Math.round(sc*tyK());let o;try{o=JSON.parse(c.dataset.ty)}catch(e){return}
 const put=m=>{c._k=k;c.width=c.height=s;c.getContext('2d').drawImage(m,0,0);c.classList.add('on')},hit=TYC.get(k);
 if(hit&&hit.width){put(tyMake(k));return}
 if(f3S===3){const ks=o.age==='kid'?.74:o.age==='teen'?.9:1,bb=o.dress==='baby',av=c.dataset.av,hk=bb?.84:o.age==='kid'?1.04:.9,ty_=bb?66:o.age==='kid'?8:-12,z=(av==='2'?129:120)*hk*ks,top=(-160*hk+ty_)*ks-z*(av==='2'?.5:.54);put(tyMake(k,s,s,g=>toyDraw(g,Object.assign({},o,{num:0,cr:0,mk:0,bk:0,shadow:0,arm:'hip'}),s/2,-top*s/z,s/z)));return}
 if(!F3)return;
 let q=avP.get(k);if(q){q.push(c);return}avP.set(k,q=[c]);const m=document.createElement('canvas');m.width=m.height=s;
 F3.still(m,{off:1,av:1,l:'day',r:o.dress==='baby'?-8:-14,p:[{o:Object.assign({},o,{num:0,nm:0,cap:0,grad:0,veil:0}),a:o.dress==='baby'?'easy':'sure',t:1,m:o.mood}]},()=>q.some(e=>e.isConnected&&avK(e)===k)).then(r=>{avP.delete(k);if(!r)return;TYC.set(k,m);tyPx+=s*s;q.forEach(e=>{if(e.isConnected&&avK(e)===k)put(m)})},()=>{avP.delete(k)})}
const avt=(o,s,bg)=>`<span class="av" style="width:${s}px;height:${s}px${bg?`;background:${bg}`:''}"><canvas data-ty="${tyA(o)}" data-av="1" data-sc="${s}"></canvas></span>`;
const hdt=(o,s)=>`<canvas data-ty="${tyA(o)}" data-av="2" data-sc="${s}"></canvas>`;
/* ---------- เวที ----------
   D: b ฉากหลัง  p คน (x ซ้ายขวา z ใกล้ไกล หน่วยเดซิเมตร, r หันกี่องศา, a ท่า, m อารมณ์)  q ของประกอบ  v ช่วงที่เห็นเทียบกับความสูง [ล่าง,บน]  w กว้างอย่างน้อย
   live: หมุนได้ ขยับได้ */
const OUTD=new Set(['stadium','train','park','garden','memorial','beach']);
function stg(D,cls='',st=''){const d=isLight(),b=D.b;D=Object.assign({},D,{l:b==='press'||b==='party'?'night':OUTD.has(b)?d?'day':'night':'room'});
 return `<div class="stg ${cls}" data-sg="${tyA(D)}" style="--d:url(art/h/bg/${b}.webp);--n:url(art/h/bg/${b}n.webp)${st?';'+st:''}" aria-hidden="true"><i class="bgi"></i>${D.live?'<div class="glh"></div>':''}<canvas class="sgc"></canvas></div>`}
const sgK=e=>e.dataset.sg+'|'+e.clientWidth+'x'+e.clientHeight+(f3S===3?'t':'');
/* ตัวการ์ตูนสำรอง */
function stgToy(e,D){const c=e.querySelector('.sgc'),d=tyK(),w=e.clientWidth*d,h=e.clientHeight*d;c.width=w;c.height=h;const g=c.getContext('2d');g._k=1;const v=D.v||[0,1.12],q=h/((v[1]-v[0])*214),fy=h+v[0]*214*q;[...D.p].sort((a,b)=>(a.z||0)-(b.z||0)).forEach(p=>toyDraw(g,Object.assign({},p.o,{arm:{wave:'wave',up:'up',hold:'up'}[p.a]||'hip',mood:p.m,stat:p.st?'#F4C95D':0}),w/2+(p.x||0)*11.5*q,fy-(p.y||0)*11.5*q,q));c.classList.add('on');e.classList.add('ok')}
function sgPaint(e){if(!e.clientWidth){/* ยังไม่แสดง รอเฟรมถัดไป */if(!e._w){e._w=1;requestAnimationFrame(()=>{e._w=0;if(e.clientWidth)sgPaint(e)})}return}const k=sgK(e);if(e._k===k)return;let D;try{D=JSON.parse(e.dataset.sg)}catch(x){return}
 if(f3S===3){e._k=k;stgToy(e,D);return}if(!F3)return;if(D.live&&SAL&&!e.closest('#brb'))return;e._k=k;
 if(D.live){const h=e.querySelector('.glh'),r=h.shadowRoot||h.attachShadow({mode:'open'});LVE.box=e;LVE.show(r.host._h||(r.host._h=glBox(r)),D,e.dataset.sg.length+aHash(e.dataset.sg)+'|'+D.live).then(()=>{e.classList.add('ok')}).catch(x=>{console.error(x);e._k=''});return}
 const d=Math.min(2.5,tyK()),w=Math.round(e.clientWidth*d),h=Math.round(e.clientHeight*d),c=e.querySelector('.sgc'),hit=TYC.get(k),put=m=>{c.width=w;c.height=h;c.getContext('2d').drawImage(m,0,0);c.classList.add('on');e.classList.add('ok')};if(hit&&hit.width){put(tyMake(k));return}
 const m=document.createElement('canvas');m.width=w;m.height=h;F3.still(m,Object.assign({off:1},D),()=>e.isConnected&&sgK(e)===k).then(r=>{if(!r)return;TYC.set(k,m);tyPx+=w*h;if(e.isConnected&&sgK(e)===k)put(m)}).catch(x=>{console.error(x);if(e._k===k)e._k=''})}
const glBox=r=>{const s=document.createElement('style');s.textContent=':host{position:absolute;inset:0}div{position:absolute;inset:0}canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .35s}canvas.on{opacity:1}';const d=document.createElement('div');r.append(s,d);return d};
let tyQ=[],tyT=0;
function toys(root){const q=root||document;f3Load();q.querySelectorAll('.stg').forEach(sgPaint);const l=[...q.querySelectorAll('canvas[data-ty]')];l.forEach(c=>{if(TYC.has(avK(c))||f3S===2)tyPaint(c);else if(f3S===3)tyQ.push(c)});if(tyQ.length&&!tyT)tyT=setTimeout(tyRun,16)}
function tyRun(){tyT=0;const e=performance.now()+7;while(tyQ.length&&performance.now()<e){const c=tyQ.shift();if(c.isConnected)tyPaint(c)}if(tyQ.length)tyT=setTimeout(tyRun,16)}
addEventListener('resize',()=>{clearTimeout(sgPaint.t);sgPaint.t=setTimeout(()=>{if(LVE)LVE.size();toys()},200)});
/* ปัดซ้ายขวาเพื่อหมุน แตะเพื่อทักทาย แตะสองครั้งซูมใบหน้า ปัดขึ้นลงยังเลื่อนหน้าได้ตามปกติ */
{let id=null,x0=0,y0=0,lx=0,lt=0,mv=0,tp=0;const B=e=>f3S===2&&LVE&&LVE.s&&e.target.closest&&e.target.closest('.stg.lv.ok');
 document.addEventListener('pointerdown',e=>{if(!B(e)||id!==null||e.target.closest('button'))return;id=e.pointerId;x0=lx=e.clientX;y0=e.clientY;mv=0;lt=performance.now();LVE.vy=0});
 document.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const d=e.clientX-lx;mv+=Math.abs(d)+Math.abs(e.clientY-y0)*.2;if(mv<5)return;LVE.drag=1;const n=performance.now(),t=Math.max(.004,(n-lt)/1000),k=Math.PI*2/Math.max(300,Math.min(innerWidth,480));lx=e.clientX;lt=n;LVE.ty+=d*k;LVE.vy=LVE.vy*.6+d*k/t*.4;if(!spun){spun=1;try{localStorage.setItem('fls_spin','1')}catch(x){}document.querySelectorAll('.sghint').forEach(h=>h.classList.add('off'))}});
 const up=e=>{if(e.pointerId!==id)return;id=null;LVE.drag=0;const n=performance.now();if(n-lt>90||calmFx())LVE.vy=0;LVE.vy=Math.max(-9,Math.min(9,LVE.vy));if(e.type==='pointerup'&&mv<6){if(n-tp<320){LVE.tz=LVE.tz>.5?0:1;tp=0}else{tp=n;LVE.tap()}}flipLb()};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
let spun=0;try{spun=localStorage.getItem('fls_spin')?1:0}catch(e){}
const spHint=()=>spun?'':`<span class="sghint">${ico('refresh')}${tr('ปัดเพื่อหมุนดูรอบตัว','Swipe to turn')}</span>`;
/* ปุ่มสลับหน้าหลังเสื้อ */
function flipLb(){const b=$('#bFlip');if(!b||!LVE)return;setTimeout(()=>{const k=LVE.back(),t=k?tr('ด้านหน้า','Front'):tr('ด้านหลัง','Back'),s=b.querySelector('span');if(s&&s.textContent!==t)s.textContent=t},e=>0)}
function flipMe(){if(f3S!==2||!LVE.s)return;LVE.tz=0;LVE.face(LVE.back());flipLb()}
const mdOf=s=>s.happy<28?'sad':s.happy>=88?'cheer':undefined;
/* ท่ายืนประจำตัวตามวัยและอารมณ์ */
const psOf=(s,o)=>o.dress==='baby'?s.age<2?'sit':'easy':s.happy<28||s.inj?'easy':s.phase==='manager'?'hips':'sure';
const HOMEV=[.25,1.235];
/* ---------- ฉากตามช่วงชีวิต ---------- */
function baseSc(m,s,x){const P=(o,q)=>Object.assign({o,a:s?psOf(s,o):'sure',m:s?mdOf(s)||'':'easy'},q),me=q=>lkMe(s,q),bad=s&&s.inj?{m:'sad'}:{};let D;
 if(m==='baby')D={b:'nursery',p:[P(me({pac:0}),s.age<2?{m:'cheer'}:{m:'cheer'})],q:[['blocks',-3.6,0,1.2,.72],['teddy',3.6,0,.2,.95,-18]],v:s.age<2?[-.30,1.5]:[-.10,1.34],w:9.6};
 else if(m==='child')D={b:'park',p:[P(me())],q:[['ball',-4.2,0,1]],v:[.16,1.235]};
 else if(m==='youth'||m==='semi')D={b:'train',p:[P(me(),bad)],q:[['cones',-10,0,-6]],v:HOMEV};
 else if(m==='amateur')D={b:'park',p:[P(me(),bad)],v:HOMEV};
 else if(m==='manager')D={b:'stadium',p:[P(me())],q:[['tboard',7.6,0,-5,1,-14]],v:HOMEV};
 else if(m==='retired')D={b:'garden',p:[P(me())],v:HOMEV};
 else if(m==='end')D={b:'memorial',p:[{o:lkMe(s),a:s&&s.age<13?'easy':'sure',st:1,y:4.1}],q:[['plinth'],['flowers',-5.6,0,3.5,1],['flowers',5.6,0,3.5,1]],v:[.02,1.21],w:14};
 else D={b:'stadium',p:[P(me(),bad)],v:HOMEV};
 return Object.assign(D,x)}
/* ฉากเหตุการณ์สำคัญ */
function momSc(k,s,x){const c=s.club&&CLM[s.club],me=q=>lkMe(s,q),h=aHash(s.id),kid=s.age<13,W=lkFam('wife',s),V=kid?[.12,1.22]:[.25,1.2],P=(o,x,r,a,m,q)=>Object.assign({o,x,r,a,m},q);
 const suit={dress:'suit',c1:'#1B4630',c2:'#FF7E98',sh:'#143A27',boot:'#0D2E1E',num:0,age:s.age<18&&!kid?'teen':undefined},cas={dress:'casual',c1:'#5AADFF',c2:'#ffffff',sh:'#205E40',boot:'#ffffff',num:0},one=(b,p,q,z)=>Object.assign({b,p,q,v:V},z);
 switch(k){
 case'wedding':return one('garden',[P(me(suit),-2.7,14,'sure','joy'),P({...W,dress:'gown',c1:'#ffffff',c2:'#ffffff',veil:1},2.8,-14,'easy','joy')],[['arch',0,0,-7,1.08]],{v:[.10,1.24],w:15,...x});
 case'baby':return one('nursery',[P(me(kid?{num:0}:cas),-2.4,16,'easy','joy'),P({skin:TSK[s.skin],fc:h,hair:THR[h%5],hs:5,dress:'baby',c1:'#FFC9D6'},3.9,-16,'sit','cheer',{z:1.4,y:kid?4.3:6.9,s:1.12,nt:1})],[['stand',3.9,0,1.2,kid?.6:.96],['balloons',-8.5,0,-6,.95]],{lo:kid?.16:.27,v:kid?[.12,1.24]:[.22,1.20],w:kid?12:13.5,...x});
 case'hospital':return one('ward',[P(me({num:0}),-2.9,16,'easy','sad'),P(lkNp(h>>1,{dress:'coat',c1:'#ffffff',c2:'#5AADFF',sh:'#8FB4E8',hs:h%2?4:3,lash:h%2,glass:1}),3.0,-16,'easy','')],0,{w:14,...x});
 case'signing':return one('press',[P(me(),-3.1,12,'sure','joy',{z:-1}),P(lkNp(h>>2,{...SUT('#1B4630','#FFC93F'),old:1,hs:[3,1,6][h%3],hair:['#6e6a66','#4a3d34','#8d8985'][(h>>4)%3]}),3.1,-12,'sure','easy',{z:-1,s:1.05})],[['mics',0,0,4.2,1],['crest',0,17.2,-6,1]],{cr:s.club,v:[.28,1.30],w:15.5,...x});
 case'trophy':return one('stadium',[P(me(),0,0,'hold','joy')],[['cup',0,0,0,kid?.72:.95],['confetti']],{v:kid?[.10,1.62]:[.22,1.50],...x});
 case'school':return one('school',[P(me(),0,-8,'wave','cheer')],0,x);
 case'graduation':return one('garden',[P(me(kid?{grad:1,num:0}:{grad:1,...suit}),0,-8,'wave','joy')],[['confetti']],{v:kid?[.12,1.30]:[.25,1.28],...x});
 case'party':{const F=(n,q)=>lkNp(n,kid?{...tyKit(TKC[n%5],'#ffffff'),age:'kid',sh:'#5A78E8',...q}:{...CAS(TKC[n%5]),...q});return one('party',[P(me({num:0}),0,0,'sure','joy',{z:1}),P(F(h>>3,{hs:4,lash:1}),-5.0,20,'up','joy',{z:-3}),P(F(h>>2),5.0,-20,'up','joy',{z:-3})],[['stand',0,0,6.2,kid?.62:.9],['candles',0,kid?4.46:6.48,6.2,.85]],{v:kid?[.20,1.32]:[.34,1.24],w:16,...x})}
 case'travel':return one('beach',[P(me(kid?{num:0}:{...cas,c1:'#FFC93F'}),-1.4,6,'wave','cheer')],[['case',4.2,0,.5,kid?.8:1.05,-20]],{v:kid?[-.04,1.24]:[.12,1.18],...x});
 case'media':return one('press',[P(me(),0,-6,s.phase==='manager'?'sure':'easy','easy',{z:-1})],[['mics',0,0,4.2,1],['crest',5.4,16.2,-6,1]],{cr:s.club,v:[.36,1.22],...x});
 case'purchase':return one('show',[P(me({...cas,age:undefined}),-1.2,10,'sure','joy')],[['gifts',5.6,0,-1,1.15]],{v:[.10,1.18],...x});
 case'charity':return one('park',[P(me(),0,0,'easy','joy',{z:-1.5}),P(lkNp(h>>1,{...tyKit('#FFC93F','#ffffff'),age:'kid',sh:'#5A78E8',boot:'#FF7FA0',hs:4,lash:1}),-5.2,18,'wave','joy',{z:1.5}),P(lkNp(h>>4,{...tyKit('#FF8A78','#ffffff'),age:'kid',sh:'#1A3F2C'}),5.2,-18,'easy','joy',{z:1.5})],[['ball',2.4,0,4]],{v:[.0,1.16],w:16.5,...x});
 case'farewell':return one('stadium',[P(me(),0,-6,'wave','easy')],[['confetti']],x);
 case'national':{const nk=natKit(C[s.ci]);return one('stadium',[P(me(s.phase==='manager'?{}:{...nk,num:artNum(s)||10,nm:kitNm(s)}),0,-8,s.phase==='manager'?'sure':'up','joy')],[['flag',-7.5,0,-5,1.05]],{v:kid?[.12,1.5]:[.25,1.36],...x})}}
 return baseSc(s.phase,s,x)}
/* คู่สนทนาในเหตุการณ์ */
const NPM={ag:'agentpick agentapp agentup agentpush agentdeal agentend fakeagent agentscam',co:'coachcrit coachfav coachchg captain ycaptain preseason overtime position dropped latefinal schoolteam scoutsee scout idol mentor pressure comeback mgyouth',tm:'fight teammate rivalsign rivalmeet gamerating derby chant mgstar mgkeyinj mgref derby',fan:'fanaward haters kidball youngster charity',pa:'parbday parentsfight famcash sibmoney food chores bed',wi:'love crush kiss heartbreak wed anniv rocky baby',ki:'kidstep kidschool kidnight kidcheer kidgrad',gr:'grandstory grandkid widow',bk:'invest scam lottery carservice sponsor',bo:'mgcrisis mgsack mgpoach mgbanner mgwindow'};const NPK={};for(const k in NPM)NPM[k].split(' ').forEach(i=>NPK[i]=k);
function npSc(id,cat,s,x){const h=aHash(s.id+id),kid=s.age<13,k=NPK[id]||{career:s.phase==='manager'?'bo':'co',family:'pa',injury:'dr',money:'bk',national:'co',trophy:'tm'}[cat]||'fr';let n,b='park',a='sure',m='',q=0;
 const K=(x,q)=>({...lkNp(h,x),...q});
 if(k==='ag')n=K({...SUT('#205E40','#FFC93F'),glass:h%2}),b='office',m='easy';
 else if(k==='co')n=K({dress:'track',c1:'#2FA872',c2:'#ffffff',sh:'#237A55',boot:'#ffffff',cap:'#2FA872',beard:h%2}),b='train',a='hips',q=[['tboard',-10,0,-7]];
 else if(k==='tm'){const c=s.club&&CLM[s.club];n=K(kitOf(c));b=c?'stadium':'train';a='hips';m='easy'}
 else if(k==='fan')n=K({...tyKit('#FFC93F','#ffffff'),age:'kid',sh:'#5A78E8',boot:'#FF7FA0',hs:h%2?4:2,lash:h%2}),b='stadium',a='wave',m='joy';
 else if(k==='pa')n=lkFam(h%2&&s.mom.alive||!s.dad.alive?'mom':'dad',s,h%2?s.mom:s.dad),b='home',m='easy';
 else if(k==='wi')n=lkFam('wife',s),b='garden',m=/heart|rocky/.test(id)?'sad':'cheer';
 else if(k==='ki'){const z=(s.kids||[])[0]||{n:'k',a:7};n=lkFam('kid',s,{...z,a:Math.max(3,z.a)});b='home';a='wave';m='cheer'}
 else if(k==='gr')n=lkFam(h%2?'gm':'gp',s,{a:70}),b='home',m='easy';
 else if(k==='bk')n=K({...SUT('#2F5F9E','#FFC93F'),glass:1}),b='office',m='easy';
 else if(k==='bo')n=K({...SUT('#335241','#FF7E98'),hs:6,hair:'#CBDED2',old:1}),b='office';
 else if(k==='dr')n=K({dress:'coat',c1:'#ffffff',c2:'#5AADFF',sh:'#8FB4E8',boot:'#365C47',glass:1,hs:h%2?4:3,lash:h%2}),b='ward';
 else n=K(h%2?{...CAS('#FF8FA8'),hs:4,lash:1}:CAS('#5FD9A6'),kid?{...tyKit(TKC[h%5],'#ffffff'),age:'kid',sh:'#5A78E8'}:{}),m='easy';
 const nk=n.age==='kid'||n.dress==='baby',me=lkMe(s),sd=mdOf(s)==='sad';
 return Object.assign({b,p:[{o:n,x:nk&&!kid?-3.4:kid&&nk?-2.7:-3.0,z:nk&&!kid?1.6:0,r:16,a:n.dress==='baby'?'easy':a,m},{o:me,x:kid&&nk?2.7:3.1,z:kid&&!nk?1.6:0,r:-16,a:me.dress==='baby'?'easy':'easy',m:sd?'sad':'easy'}],q,v:nk!==kid?[.24,1.12]:kid?[.22,1.16]:[.42,1.10],w:13.5},x)}
function sceneOf(m,s,x){return m.startsWith('m:')&&s?momSc(m.slice(2),s,x):baseSc(m,s,x)}
/* คำสั่งวาดฉาก: เปลี่ยนเมื่อหน้าตาเปลี่ยนเท่านั้น */
function sceneMode(){if(!S)return'pro';if(S.dead)return'end';if(S.moment&&S.moment.yr===S.yr&&S.prog-(S.moment.p||0)<.2&&MOMN[S.moment.k])return'm:'+S.moment.k;if(S.phase==='manager')return S.club?'manager':'retired';return S.phase}
