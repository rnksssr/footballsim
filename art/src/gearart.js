/* ภาพอุปกรณ์ในหมวดเครื่องแต่งกายชุดที่สอง ปั้นแบบเดียวกับ props.js ไม่มีโลโก้ของแบรนด์จริง : A[รหัสสินค้า]=[กว้าง,สูง,svg] */
const {DEFS,g,r,c,el,p,l,tx,sh,heart}=require('./props.js');
const A={};
const star=(x,y,s=1,f='#FFE08F')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-9Q1.500-1.500 9 0 1.500 1.500 0 9-1.500 1.500-9 0-1.500-1.500 0-9z" fill="${f}"/>`;
const clip=(d,s,id='cp')=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
const grad=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset=".12" stop-color="${a}"/><stop offset=".9" stop-color="${b}"/></linearGradient>`;
/* ---------- รองเท้าสตั๊ด ---------- */
const BP='M22 50q-3 20 0 38 1 6 8 6h104q12 0 12-10 0-12-14-16-26-7-42-24-4-4-9-1-26 16-52 5-6-2-7 2z';
const rg=(a,b,s=1)=>{const o=[];for(let i=a;i<=b;i+=s)o.push(i);return o};
const PT={
 dots:(f,x0=92,x1=146,q=2.6)=>rg(x0,x1,7.5).flatMap((x,i)=>rg(46,92,7.5).map((y,j)=>c(x+(j%2)*3.7,y,Math.max(.7,q*(.45+.55*(x-x0)/(x1-x0))),f))).join(''),
 rdots:(f,x0=20,x1=86,q=2.8)=>rg(x0,x1,7.5).flatMap(x=>rg(46,92,7.5).map((y,j)=>c(x+(j%2)*3.7,y,Math.max(.6,q*(1-(x-x0)/(x1-x0))),f))).join(''),
 heel:(f)=>p('M14 40h34q-10 26 6 58H14z',f,0),
 toe:(f)=>p('M112 60q-4 18 8 38h34V60z',f,0),
 wave:(f,w=3,n=4)=>rg(0,n-1).map(i=>l(`M14 ${56+i*10}q14-9 28 0t28 0 28 0 28 0 28 0`,f,w)).join(''),
 chev:(f,w=4.5,n=5,x=34)=>rg(0,n-1).map(i=>l(`M${x+i*13} 50l11 17-11 22`,f,w)).join(''),
 speed:(f,w=4)=>[[16,58,40],[16,68,64],[16,78,92],[16,87,66]].map(([x,y,n])=>l(`M${x} ${y}h${n}`,f,w)).join(''),
 rays:(f,w=4)=>rg(0,6).map(i=>l(`M150 100L${18+i*17} ${34-i*2}`,f,w)).join(''),
 hex:(f,w=1.8,x0=20,x1=150)=>rg(x0,x1,13).flatMap((x,i)=>rg(44,96,15).map(y=>{const Y=y+(i%2)*7.5;return l(`M${x-4} ${Y-7}h8l4.500 7-4.500 7h-8l-4.500-7z`,f,w)})).join(''),
 knit:(f,w=1.7,x0=18,x1=150)=>rg(x0,x1,5).map(x=>l(`M${x} 42l-3 54`,f,w)).join(''),
 scale:(f,w=2,x0=60,x1=150)=>rg(44,96,8).flatMap((y,j)=>rg(x0,x1,10).map(x=>l(`M${x+(j%2)*5} ${y}a5 5 0 0 0 10 0`,f,w))).join(''),
 quilt:(f,w=2)=>[0,1,2,3].map(i=>l(`M${100+i*9} ${60+i*3.2}q9 10 4 30`,f,w)).join('')+[0,1].map(i=>l(`M96 ${74+i*9}q24 4 52 2`,f,w)).join(''),
 split:(f)=>p('M78 36L60 100h92V36z',f,0),
 band:(f,x=58,w=16)=>p(`M${x} 36h${w}l-10 64h-${w}z`,f,0),
 flame:(f)=>p('M12 100V60q16 10 22 2 4 16 18 10 6 12 22 10 8 10 30 10 20 2 40 8z',f,0),
 splash:(f)=>[[36,62,7],[48,74,4.5],[60,60,3.4],[72,78,6.5],[88,66,4],[96,82,7.5],[112,72,3.6],[122,86,6],[134,76,3.2],[30,82,4],[52,88,3]].map(q=>c(...q,f)).join(''),
 wing:(f)=>p('M26 84Q50 82 84 56 78 74 92 74 74 78 74 88 58 82 26 84z',f,1),
 zig:(f,w=5)=>l('M14 74l16-14 15 15 16-16 15 17 16-15 16 16 16-12 18 14',f,w)};
function bt(a,o={}){const lc=o.ll?'':o.side?g(l('M92 56l10 9M84 62l10 9M76 67l9 9',o.lc||'#fff',3.4),'t'):g(l('M84 47l-9 9M92 55l-9 9M100 62l-9 8',o.lc||'#fff',3.6),'t');
 const k=o.knit?g(p('M25 64L20 27q15-8 31 0l6 24 18-9 4 12z',o.knit,5)+`<g>${rg(25,48,5).map(x=>l(`M${x} 29v10`,o.knit2||'rgba(255,255,255,.4)',1.6)).join('')}</g>`):'',col=o.col?g(p('M24 62L22 37q12-7 25-1l5 22z',o.col,5)):'';
 const st=o.blade?['30 96','46 97','64 97','98 97','114 96','131 94'].map(q=>{const [x,y]=q.split(' ').map(Number);return p(`M${x-5} ${y-3}h12l-3 10h-6z`,o.stud||'#234432',2)}).join(''):['34 96','52 97','70 97','102 97','118 96','134 94'].map(q=>{const [x,y]=q.split(' ');return r(x-4,y-3,8,11,3.5,o.stud||'#234432')}).join('');
 return [160,112,sh(82,104,56)+(o.defs||'')+g(st,'t')+k+col+g(p(BP,a,4)+(o.pat?clip(BP,o.pat):''),'b')+(o.fold?g(p('M70 50Q84 30 98 44q8 10 20 15-8 9-18 5-14-5-30-14z',o.fold,3))+(o.foldx||''):'')+g(p('M23 88h122q-1 8-11 8H32q-8 0-9-8z',o.sole||'#fff',2),'t')+(o.plate?g(l('M46 92h52',o.plate,3.4),'t'):'')+(o.fold?'':lc)+(o.tab?g(r(18,48,8,17,4,o.tab),'t'):'')+(o.ex||'')]}
/* เริ่มต้น */
A.g_pan=bt('#FF4D4D',{pat:PT.speed('#FFD5D5',3.4),sole:'#fff',stud:'#C21F35'});
A.g_gs=bt('#2F6FE0',{pat:PT.flame('#FF9D3D'),sole:'#FFE08F',stud:'#1B438F'});
A.g_tacad=bt('#EFF4F1',{pat:PT.heel('#7FB4FF'),sole:'#3D8BEF',stud:'#266AC9',lc:'#3D8BEF'});
A.g_pleag=bt('#3A3F55',{pat:PT.dots('#FF7E98'),sole:'#FF5F7E',stud:'#FF5F7E'});
A.g_cleag=bt('#FFF6E6',{pat:PT.band('#52C98D',50,13)+PT.band('#BFE9D2',34,8),sole:'#52C98D',stud:'#2A8F5E',lc:'#2A8F5E'});
A.g_fmatch=bt('#B08CFF',{pat:PT.zig('#FFF36B',4.6),sole:'#fff',stud:'#6A45C9'});
/* ระดับกลาง */
A.g_mona=bt('#F7FAF8',{pat:PT.toe('#FFD3DC')+PT.quilt('#F0A3B4',1.8),sole:'#FF8FA8',stud:'#CF5E70',lc:'#FF8FA8'});
A.g_velo=bt('#FFD23F',{pat:PT.chev('#2B537B',5),sole:'#2B537B',stud:'#2B537B',lc:'#2B537B',blade:1});
A.g_mund=bt('#22282F',{pat:PT.quilt('#59636E',2)+PT.heel('#F3F6F4'),sole:'#F3F6F4',stud:'#22282F',fold:'#2E363F',foldx:g(l('M80 46l20 11','#F3F6F4',2.6),'t')});
A.g_asics=bt('#DDF3FF',{pat:PT.hex('#8CCBF2',1.7),sole:'#2F8FD6',stud:'#1F6AA5',lc:'#2F8FD6'});
A.g_king=bt('#8B2E3F',{pat:PT.quilt('#C96A7B',2)+PT.heel('#FFD766'),sole:'#FFD766',stud:'#5E1B29',lc:'#FFE9B0'});
A.g_magn=bt('#FF7A45',{pat:PT.rdots('#FFE08F',18,110,3.4),sole:'#2C3A4A',stud:'#2C3A4A',col:'#E0562A'});
A.g_skx=bt('#1FB8A6',{pat:PT.wave('#B8F5EA',3),sole:'#F2FFFC',stud:'#0E7A6D'});
A.g_razor=bt('#F0F6FF',{pat:PT.split('#7C5CFF'),sole:'#DCD3FF',stud:'#4B32B8',lc:'#FFE08F',blade:1});
/* รุ่นท็อป */
A.g_furon9=bt('#FF5FA2',{pat:PT.rays('#FFB3D2',3.6),sole:'#2A1F4A',stud:'#2A1F4A',blade:1,ll:1,knit:'#E03E86'});
A.g_tekela=bt('#1E5B4A',{pat:PT.scale('#5FD9A6',2.2,20,150),sole:'#FFC93F',stud:'#E09A1E',ll:1,knit:'#174638',knit2:'#5FD9A6'});
A.g_alpha=bt('#2A55D8',{pat:PT.speed('#8FE3FF',4)+PT.toe('#1B3B9E'),sole:'#fff',stud:'#1B3B9E',blade:1,lc:'#8FE3FF'});
A.g_lotto=bt('#2C7A4B',{pat:PT.hex('#4FA871',1.8)+PT.heel('#F2E8C9'),sole:'#F2E8C9',stud:'#174E2D',fold:'#256B41'});
A.g_maestro=bt('#F3E3C3',{pat:PT.quilt('#CFA968',2.2)+PT.band('#8C5A2B',40,11),sole:'#8C5A2B',stud:'#5E3A18',lc:'#8C5A2B',tab:'#8C5A2B'});
A.g_ultra7=bt('url(#gu)',{defs:grad('gu','#FF3D6E','#FFB03D'),pat:PT.speed('rgba(255,255,255,.75)',2.6),sole:'#fff',stud:'#FF3D6E',blade:1});
A.g_future9=bt('#16A3FF',{pat:PT.splash('#FFF36B'),sole:'#0C5E99',stud:'#0C5E99',ll:1,knit:'#0F82CF',knit2:'#FFF36B'});
A.g_phan6=bt('#D4FF4A',{pat:PT.scale('#8DBB12',2,70,150)+PT.heel('#24302B'),sole:'#24302B',stud:'#24302B',col:'#24302B',lc:'#24302B'});
A.g_vap17=bt('url(#gv)',{defs:grad('gv','#7A3DF0','#FF6FB5'),pat:PT.wing('rgba(255,255,255,.55)'),sole:'#fff',stud:'#5A22C9',blade:1});
A.g_f50h=bt('#FFFFFF',{pat:PT.rays('#FF4D4D',3)+PT.toe('#FFE3E3'),sole:'#FF4D4D',stud:'#C21F35',lc:'#FF4D4D',blade:1});
A.g_sup11=bt('#12D6C5',{pat:PT.chev('#0A6F80',4,7,20),sole:'#0A6F80',stud:'#FF7E98',blade:1,knit:'#0FB5A7',knit2:'#D2FFF9'});
A.g_pred26=bt('#20242E',{pat:PT.dots('#FFC93F',70,146,3),sole:'#FF4D5E',stud:'#FF4D5E',fold:'#FF4D5E',foldx:g(l('M82 46l18 10','#fff',2.4),'t')});
/* สั่งทำเฉพาะเท้า : พื้นทอง ป้ายชื่อทอง */
const made=(a,b,pat,o={})=>bt('url(#gm)',{defs:grad('gm',a,b),pat,sole:'#FFC93F',stud:'#D9962A',plate:'#FFF0BF',blade:1,lc:'#FFE9A8',ex:g(r(26,70,20,11,4,'#FFC93F'),'t')+l('M31 75.500h10','#A8690F',2.4)+star(148,46,1)+star(12,38,.7)+star(128,30,.6),...o});
A.g_mspd=made('#0E1B3D','#2F6BFF',PT.speed('rgba(143,227,255,.7)',2.6));
A.g_msho=made('#3A0A18','#FF3D55',PT.rays('rgba(255,200,170,.5)',2.6));
A.g_mpas=made('#0B3B2A','#1FC98B',PT.wave('rgba(200,255,228,.55)',2.4));
A.g_mdri=made('#35106B','#C05CFF',PT.scale('rgba(255,220,255,.5)',1.9,20,150));
A.g_mdef=made('#23272E','#7D8A99',PT.hex('rgba(255,255,255,.3)',1.8));
A.g_mgk=made('#7A3B00','#FF9A2E',PT.dots('rgba(255,240,200,.75)',60,146,2.8));
/* ---------- ถุงมือผู้รักษาประตู ---------- */
const GP='M22 60V32q0-6 5-6t5 6V22q0-6 5.500-6t5.500 6v8q0-6 5.500-6t5.500 6v6q0-5 5-5t5 5v30q0 14-8 18H34q-4-4-14-20-4-8 2-11z';
const gl=(a,b,f,o={})=>[160,112,sh(80,105,48)+(o.defs||'')+[0,1].map(m=>`<g transform="${m?'translate(160 0) scale(-1 1)':''}">${g(p(GP,a,3)+(o.pat?clip(GP,o.pat,'cg'+m):''),'b')}${o.fin===0?'':g([[27,34],[37.5,26],[48.5,32]].map(([x,y])=>r(x-2.6,y,5.2,20,2.6,f)).join(''),'t')}${o.pad?g(r(32,58,30,15,7,o.pad),'t'):''}${g(r(31,82,36,o.cuff||20,7,b))}${o.strap?g(r(31,87,36,8,4,o.strap),'t'):''}${o.ex||''}</g>`).join('')+(o.top||'')];
A.g_gkeep=gl('#F4F8F6','#3D8BEF','#8FC0FF',{strap:'#fff'});
A.g_gcopa=gl('#2E363F','#FFF6E6','#8B98A5',{pad:'#4A5561',strap:'#C9793F'});
A.g_gstor=gl('#1F2A38','#FF4D5E','#FF8A95',{pat:rg(50,84,6).map(y=>l(`M14 ${y}h60`,'#34465C',2)).join(''),strap:'#fff'});
A.g_gnike=gl('#D4FF4A','#24302B','#24302B',{pad:'#B2DE22',strap:'#D4FF4A'});
A.g_gpuma=gl('#FF5FA2','#5A22C9','#FFD0E5',{pat:l('M16 62l12 10 12-10 12 10 12-10 12 10','#FFB3D2',4),strap:'#FFF36B'});
A.g_guhl=gl('#FF7A2E','#FFFFFF','#FFE3CF',{pad:'#E05E14',strap:'#22282F'});
A.g_greu=gl('#FFFFFF','#1B3B9E','#FFC93F',{pad:'#FFE08F',strap:'#FFC93F',pat:rg(20,76,8).flatMap(x=>rg(54,84,8).map(y=>c(x,y,1.5,'#9DB3E8'))).join('')});
A.g_gmade=gl('url(#gg)','#FFC93F','#FFE9A8',{defs:grad('gg','#0E1B3D','#3F55C9',1),strap:'#FFF0BF',pad:'#2E43A6',top:star(80,26,1.1)+star(80,62,.6)});
/* ---------- สนับแข้ง ---------- */
const SP=x=>`M${x} 14q18-8 36 0l-3 74q-15 12-30 0z`;
const sg=(a,f,o={})=>[160,112,sh(80,106,44)+(o.defs||'')+[36,88].map((x,i)=>(o.slv?g(r(x-3,8,42,92,10,o.slv)):'')+g(p(SP(x),Array.isArray(a)?a[i]:a,4)+clip(SP(x),f(x,i),'cs'+i),'b')+(o.strap?g(r(x-4,70,44,9,4.5,o.strap),'t'):'')+(o.ov?o.ov(x,i):'')).join('')+(o.top||'')];
A.g_stiro=sg('#FFFFFF',x=>r(x-4,10,46,22,0,'#FF5F7E')+l(`M${x+6} 44h24M${x+7} 54h22`,'#FFC4CF',4),{strap:'#2E363F'});
A.g_ssup=sg('#D4FF4A',x=>rg(20,92,9).map(y=>l(`M${x-2} ${y}l20 8 20-8`,'#8DBB12',3)).join(''));
A.g_sgf=sg('#3A4656',x=>[0,1,2,3].map(i=>r(x+4,20+i*17,28,13,5,'#FF8A4C')).join(''),{slv:'#22282F'});
A.g_sgfe=sg('#F2F6F4',x=>[0,1,2,3,4].map(i=>r(x+5,17+i*14,12,10,4,'#3D8BEF')+r(x+19,17+i*14,12,10,4,'#3D8BEF')).join(''),{slv:'#C9D6DF'});
A.g_scar=sg('#2A2F36',x=>rg(0,12).flatMap(i=>rg(0,5).map(j=>(i+j)%2?r(x-2+j*7,8+i*7,7,7,0,'#454D57'):'')).join(''),{ov:x=>g(r(x+11,44,14,8,3,'#FFC93F'),'t')});
A.g_sfam=sg(['#FFE3C4','#CFEBFF'],(x,i)=>r(x-4,62,46,40,0,i?'#8EEBC2':'#8FD9B2')+c(x+28,24,6,'#FFC93F')+c(x+12,46,6,'#5a3a28')+c(x+12,48,4.8,'#F2C29B')+r(x+5,54,14,18,6,'#FF7E98')+c(x+25,48,5.4,'#3b2418')+c(x+25,50,4.3,'#F2C29B')+r(x+19,55,12,17,5,'#3D8BEF')+c(x+18,65,3.6,'#F2C29B')+r(x+14,68,8.5,9,3.5,'#FFC93F'),{ov:x=>heart(x+9,24,.2)});
A.g_s3d=sg('#8C6BFF',x=>rg(14,96,12).flatMap((y,j)=>rg(x+1,x+36,11).map(X=>p(`M${X+(j%2)*5.5} ${y}l4.500 5-4.500 5-4.500-5z`,'#5A3BD0',1.5))).join(''),{top:star(80,22,.9)+star(22,88,.6)+star(140,18,.7)});
/* ---------- ถุงเท้า ---------- */
const KP=x=>`M${x} 12h26v52l18 14q8 8 2 18-4 6-12 5L${x+4} 92q-6-4-6-12z`;
const sk=(a,b,o={})=>[160,112,sh(80,105,50)+(o.defs||'')+[30,84].map((x,i)=>g(p(KP(x),a,4)+clip(KP(x),(o.pat?o.pat(x):'')+(o.foot?p(`M${x-8} 62h60v44H${x-8}z`,o.foot,0):'')+(o.heel?c(x+2,92,13,o.heel)+c(x+46,98,13,o.heel):''),'ck'+i),'b')+(o.band===0?'':g(r(x-1,10,28,9,4,b)+(o.two?r(x-1,24,28,5,2.5,b):''),'t'))+(o.grip?o.grip.map(q=>c(x+q[0],q[1],2.6,o.gc||b)).join(''):'')).join('')+(o.top||'')];
const GR=[[10,74],[20,82],[31,88],[8,60]];
A.g_kgte=sk('#22282F','#FF5F7E',{grip:[[8,46],[17,46],[8,57],[17,57],[10,70],[20,78],[30,86]],gc:'#FF8FA8'});
A.g_ktab=sk('#F4F8F6','#1E5B4A',{two:1,heel:'#8FD9B2'});
A.g_ktape=sk('#FFFFFF','#FFC93F',{foot:'#FFF0C4',grip:[[9,72],[18,79],[27,85],[36,91],[14,86],[24,93]],gc:'#F0A71E'});
A.g_knike=sk('#D4FF4A','#24302B',{pat:x=>rg(28,62,9).map(y=>l(`M${x-2} ${y}l15 7 15-7`,'#8DBB12',3)).join('')});
A.g_kliit=sk('#3D8BEF','#FFFFFF',{two:1,pat:x=>r(x+5,34,16,26,6,'#8FC0FF'),heel:'#266AC9'});
A.g_ksox=sk('#B08CFF','#FFF36B',{foot:'#8E66F0',grip:GR,gc:'#FFF36B'});
A.g_kstor=sk('#FF7A45','#22282F',{pat:x=>rg(0,3).map(i=>l(`M${x-4} ${36+i*9}h34`,'#FFC3A3',3)).join(''),heel:'#22282F'});
A.g_kmade=sk('url(#gk)','#FFC93F',{defs:grad('gk','#0E1B3D','#3F55C9',1),two:1,pat:x=>rg(30,90,7).map(y=>l(`M${x-4} ${y}q9 5 17 0t17 0 17 0`,'rgba(255,233,168,.5)',1.8)).join(''),top:star(74,20,.8)+star(146,46,.7)});
/* ---------- ชุดรัดกล้ามเนื้อ ---------- */
const TEE='M58 8L28 24l10 26 12-5v56q30 8 60 0V45l12 5 10-26-30-16q-22 14-44 0z',LS='M58 8L34 20 20 82l15 4 14-40v56q31 8 62 0V46l14 40 15-4-14-62-24-12q-22 12-44 0z';
const LG='M50 10h60l8 90q-10 6-22 0L82 42h-4L64 100q-12 6-22 0z',SHR='M46 14h68l10 58q-16 9-36 4L82 50h-4l-6 26q-20 5-36-4z';
const tp=(d,f,pat='',ex='',o='',dy=0)=>[160,112,sh(80,106,44)+o+`<g transform="translate(0 ${dy})">`+g(p(d,f,4)+clip(d,pat),'b')+ex+'</g>'];
A.g_bpuma=tp(LS,'#F4F8F6',p('M12 0h34l6 46-20 50H6zM148 0h-34l-6 46 20 50h26z','#DDE7E2',0),g(l('M62 11q18 11 36 0','#9FB5AA',4),'t'));
A.g_bua=tp(TEE,'#2C3A4A',p('M50 40q12 30 0 66h-8V40zM110 40q-12 30 0 66h8V40z','#FF5F5F',0)+l('M60 66q20 12 40 0','#45586E',3),g(l('M62 11q18 11 36 0','#FF5F5F',4),'t'));
A.g_badi=tp(LS,'#1E2A3D',[0,1,2].map(i=>l(`M50 ${44+i*16}q30 14 60 0`,'#3FD0B6',4)).join('')+l('M34 28L24 76M126 28l10 48','#3FD0B6',4),g(l('M62 11q18 11 36 0','#3FD0B6',4),'t'));
A.g_bstor=tp(SHR,'#2E363F',p('M34 30q16 4 14 40-10 6-18 4zM126 30q-16 4-14 40 10 6 18 4z','#FF8A4C',0)+rg(0,3).map(i=>l(`M34 ${38+i*9}h12M114 ${38+i*9}h12`,'#C95A1E',2.4)).join(''),g(r(45,10,70,10,5,'#FF8A4C'),'t'),'',22);
A.g_bxu=tp(LG,'#2A2F3A',l('M54 24q10 34-4 76M106 24q-10 34 4 76','#FF5FA2',4)+l('M64 24q4 30-8 76M96 24q-4 30 8 76','#4B5468',3),g(r(49,6,62,10,5,'#FF5FA2'),'t'));
A.g_bskin=tp(LS,'#3A2A6B',p('M50 46q30 20 60 0v22q-30 18-60 0z','#FFC93F',0)+l('M34 26L22 80M126 26l12 54','#FFC93F',5),g(l('M62 11q18 11 36 0','#FFC93F',4),'t'));
A.g_bmade=tp(LS,'url(#gb)',rg(34,104,9).map(y=>l(`M46 ${y}q34 14 68 0`,'rgba(255,233,168,.55)',2)).join(''),g(l('M62 11q18 11 36 0','#FFC93F',4.5),'t')+g(r(92,34,14,9,3,'#FFC93F'),'t')+star(146,20,.9)+star(16,22,.6),grad('gb','#0E1B3D','#3F55C9',1));
/* ---------- อุปกรณ์เสริม ---------- */
A.g_tnose=[160,112,sh(80,106,40)+g(el(37,60,8,11,'#E8B58B')+el(123,60,8,11,'#E8B58B'))+g(p('M80 8q43 0 43 48 0 48-43 48T37 56q0-48 43-48z','#F2C29B',3),'b')+c(57,42,5,'#3b2418')+c(103,42,5,'#3b2418')+l('M71 93q9 5 18 0','#B8694A',3.2)+g(p('M73 40q7-5 14 0l8 30q4 12-15 12T65 70z','#EBAF82',3),'m')+c(74,76,2.400,'#B8694A')+c(86,76,2.400,'#B8694A')+g(p('M60 60q0-5 5-5 9 0 15-4 6 4 15 4 5 0 5 5t-5 5q-9 0-15 3-6-3-15-3-5 0-5-5z','#3D8BEF',2.500),'t')+l('M66 60h28','#CFE6FF',2.200)];
A.g_thead=[160,112,sh(80,102,50)+g(`<ellipse cx="80" cy="56" rx="54" ry="30" fill="none" stroke="#C93F78" stroke-width="20"/>`,'b')+g(p('M26 54q0 32 54 34 54-2 54-34v20q-2 30-54 32-52-2-54-32z','#FF6FA3',4),'b')+l('M36 82q44 20 88 0','#FFD0E5',3.4)];
A.g_ttape=[160,112,sh(74,105,46)+g(p('M84 80h54q8 0 8 9t-8 9H84z','#FF9D3D',3))+rg(96,136,8).map(x=>l(`M${x} 82v14`,'rgba(255,255,255,.45)',2)).join('')+g(c(62,60,42,'#FF8A1E'),'b')+g(c(62,60,27,'#FFD9AE'))+g(c(62,60,17,'#7A4A1E'),'t')+l('M30 40q10-14 26-16','rgba(255,255,255,.6)',4)];
A.g_tglov=[160,112,sh(80,105,48)+[0,1].map(m=>`<g transform="${m?'translate(160 0) scale(-1 1)':''}">${g(p('M26 60V34q0-5 4.500-5t4.500 5V24q0-5 4.500-5t4.500 5v8q0-5 4.500-5t4.500 5v5q0-4 4.500-4t4.500 4v29q0 12-7 16H37q-4-4-12-17-4-8 1-9z','#3A4656',3),'b')}${g(r(34,80,30,20,6,'#5A6B80'))}${l('M36 86h26M36 92h26','#8FA3BA',2.4)}${g(c(48,62,7,'#8EEBC2'),'t')}</g>`).join('')];
A.g_tank=[160,112,sh(84,105,50)+g(p('M52 12q18-6 36 0v42q4 10 24 18 18 7 18 18 0 12-14 12H66q-16 0-16-16z','#3A4656',4),'b')+g(p('M90 60q20 10 30 18l-6 22H98q6-20-8-40z','#566579',2),'t')+g(r(46,22,48,10,5,'#FF5F7E')+r(46,62,44,10,5,'#FF5F7E'),'t')+g(l('M54 44l36 10','#FF8FA8',5),'t')];
A.g_tguard=[160,112,sh(80,104,46)+g(p('M28 70Q26 20 80 18t52 52q2 10-8 10-8 0-10-8-4-24-34-24T46 72q-2 8-10 8-10 0-8-10z','#2F6FE0',4),'b')+g(r(62,24,36,20,9,'#8FC0FF')+r(33,48,15,22,7,'#8FC0FF')+r(112,48,15,22,7,'#8FC0FF'),'t')+g(l('M38 80q4 20 42 22 38-2 42-22','#1B438F',6),'t')];
A.g_tplay=[160,112,sh(82,104,56)+A.g_tacad[2].replace(/^.*?<\/?ellipse[^>]*>/,'').replace(/^/,'<g opacity=".34">')+'</g>'+g(r(40,60,58,18,9,'#22282F'),'b')+g(r(54,54,30,30,11,'#3A4656'),'b')+g(c(69,69,7,'#8EEBC2'),'t')+l('M112 40q8 4 10 12M118 30q13 6 16 20','#39B27E',4)];
const VEST='M56 10q4 14 24 14t24-14l14 6q-2 30 6 38v26q-44 10-88 0V54q8-8 6-38z';
A.g_tcat=[160,112,sh(80,106,46)+'<g transform="translate(0 8)">'+g(p(VEST,'#22282F',4)+clip(VEST,l('M34 76q46 10 92 0','#FF7A2E',6)),'b')+g(r(64,28,32,40,12,'#3A4656'))+g(r(70,34,20,28,8,'#FF7A2E'),'t')+c(80,43,3,'#fff')+l('M75 53h10','#fff',2.6)+'</g>'];
A.g_tstat=[160,112,sh(80,106,46)+'<g transform="translate(0 8)">'+g(p(VEST,'#2F6FE0',4)+clip(VEST,p('M20 60h120v40H20z','#1B438F',0)),'b')+g(r(64,26,32,42,12,'#1B438F'))+g(r(70,32,20,30,8,'#22282F'),'t')+c(80,40,3,'#8EEBC2')+l('M74 54l4-6 4 4 4-8','#8EEBC2',2.4)+g(l('M118 44q10 0 14-10M122 56q20-2 26-22','#8EEBC2',4),'t')+'</g>'];
A.g_twhoop=[160,112,sh(80,104,44)+g(`<ellipse cx="80" cy="58" rx="50" ry="36" fill="none" stroke="#2E363F" stroke-width="18"/>`,'b')+g(p('M34 58q4 32 46 34 42-2 46-34v14q-4 32-46 34-42-2-46-34z','#3F4A57',4),'b')+g(r(58,76,44,24,9,'#171C22'),'b')+l('M66 88h7l4-7 5 13 4-6h8','#FF5F7E',2.8)];
A.g_tmask=(()=>{const d='M30 22q24-14 50-12 26-2 50 12 10 24-2 50-10 24-30 22-8-2-10-18-2-10-8-10t-8 10q-2 16-10 18-20 2-30-22-12-26-2-50z';return [160,112,sh(80,105,46)+g(l('M28 44L8 52M132 44l20 8','#5A6573',8),'t')+g(p(d,'#2A2F36',4)+clip(d,rg(20,136,8).flatMap((x,i)=>rg(8,96,8).map((y,j)=>(i+j)%2?r(x,y,8,8,0,'rgba(255,255,255,.08)'):'')).join('')),'b')+`<ellipse cx="56" cy="44" rx="17" ry="12" fill="#E4F4EA"/><ellipse cx="104" cy="44" rx="17" ry="12" fill="#E4F4EA"/>`+g(l('M80 16v34','#565F6B',5),'t')]})();
const IN='M30 30q14-16 34-8 24 10 52 8 30 0 32 22 0 22-34 22-26-2-50 4-24 4-34-12-8-18 0-36z';
A.g_tsole=[160,112,sh(80,104,56)+`<g transform="translate(-4 -12)">${g(p(IN,'#8FC0FF',4),'b')}${l('M48 48q24 8 50 2','#5A9BEA',3)}</g><g transform="translate(6 20)">${g(p(IN,'#FF9D6B',4)+clip(IN,p('M14 14h48v70H14z','#E87A45',0)),'b')}${g(c(48,50,11,'#FFD0B5'),'t')}${l('M78 42q18 4 36 0M78 54q18 4 40 0M80 66q16 0 30-2','#FFD0B5',3)}</g>`];
A.g_tnorm=[160,112,sh(80,106,58)+[28,86].map(x=>g(p(`M${x} 10q18-6 38 0l-2 62q18 6 20 18 0 12-12 12H${x+8}q-8 0-8-8z`,'#2E363F',4),'b')+[0,1,2,3].map(i=>g(r(x+2,18+i*17,34,12,6,'#4B5868'),'t')).join('')+g(c(x+19,92,4,'#8EEBC2'),'t')).join('')+g(l('M66 20q10-12 20 0','#8EEBC2',4),'t')];
/* ---------- ชุดซ้อมและชุดนอกสนาม ---------- */
const crew=(f,w=4.5)=>g(l('M62 11q18 11 36 0',f,w),'t');
A.g_fwarx=tp(TEE,'#1B3B9E',p('M50 60h60v50H50z','#FF4D5E',0)+p('M50 56h60v7H50z','#fff',0),crew('#fff'));
A.g_fliga=tp(TEE,'#FFD23F',p('M28 0l22 50v60l-30-60zM132 0l-22 50v60l30-60z','#22282F',0),crew('#22282F'));
A.g_fdril=tp(LS,'#FF6B3D',p('M0 0h160v40q-80 22-160 0z','#22282F',0),g(p('M66 8h28l-4 15H70z','#39424D',2),'t')+l('M80 12v24','#FF6B3D',3));
A.g_fzne=tp(LS,'#D9CFBF',r(72,40,16,70,0,'#CFC3B0'),g(p('M56 10q24-12 48 0 2 24-24 28-26-4-24-28z','#C4B59C',3))+g(el(80,18,14,8,'#8E7D62'),'t')+g(p('M58 66h44l6 22H52z','#CABDA8',3),'t')+l('M73 36v12M87 36v12','#fff',2.8));
A.g_fcoat=(()=>{const d='M56 8L30 22 18 76l16 4 10-30-6 56q42 8 84 0l-6-56 10 30 16-4-12-54-26-14q-24 12-48 0z';return tp(d,'#1E3A5F',p('M26 84h108v30H26z','#172E4D',0),g(p('M58 10q22-10 44 0-2 20-22 24-20-4-22-24z','#2B5284',3))+l('M80 34v70','#FFC93F',3)+g(r(52,62,18,14,4,'#2B5284')+r(90,62,18,14,4,'#2B5284'),'t'))})();
A.g_fpuff=tp(LS,'#FFC22E',p('M0 0h160v36q-80 14-160 0z','#22282F',0)+[56,72,88].map(y=>l(`M16 ${y}q64 10 128 0`,'#D99A12',3)).join(''),g(p('M60 8q20-8 40 0l-4 15H64z','#39424D',3))+l('M80 20v84','#8A6209',3));
A.g_fsens=tp(LS,'url(#gs)',l('M80 30v74M50 54q30 12 60 0M50 78q30 12 60 0','rgba(142,235,194,.85)',2.6)+l('M36 26L24 78M124 26l12 52','rgba(142,235,194,.85)',2.6),crew('#8EEBC2')+g([[80,40],[60,58],[100,58],[80,82]].map(([x,y])=>c(x,y,4.6,'#8EEBC2')).join(''),'t')+star(146,22,.8)+star(16,20,.6),grad('gs','#102A3A','#2C7A8C',1));
A.g_fsav=tp(LS,'#3B3F47',rg(24,140,8).map(x=>l(`M${x} 0v112`,'rgba(255,255,255,.13)',1.4)).join(''),g(p('M66 10L80 60 94 10q-14 10-28 0z','#DDEBFF',1),'t')+g(p('M62 8L46 30l34 36-16-56zM98 8l16 22-34 36 16-56z','#4E535D',3))+g(p('M76 18h8l3 7-4 34h-6l-4-34z','#A32C42',2),'t')+[[72,76],[90,76],[72,90],[90,90]].map(q=>c(...q,2.8,'#FFC93F')).join('')+g(p('M100 46l12-4v7h-12z','#fff',1),'t'));
module.exports={A,DEFS};
