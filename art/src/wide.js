/* ---------- จอกว้าง (iPad) ----------
   การ์ดทุกใบออกแบบไว้ที่ความกว้างมือถือ จอกว้างจึงวางการ์ดเดิมเป็นหลายคอลัมน์ แทนการยืดการ์ด
   WDN 0 มือถือ  2 แนวตั้ง สองคอลัมน์  3 แนวนอน สามคอลัมน์ (ตรงกับ html[data-w] ใน ui.css) */
let WDN=0,WDW=0,WCN=0;
const WGP=20,wdW=()=>Math.min(innerWidth,1320)-48,wcW=n=>Math.floor((wdW()-WGP*(n-1))/n);
/* ความกว้างที่การ์ดหนึ่งใบใช้คำนวณตัวอักษรและกราฟ เทียบเท่าความกว้างจอมือถือ */
const mpW=()=>WDN?wcW(WCN||WDN)+28:Math.min(innerWidth,480);
const wdPer=()=>WDN?Math.max(4,Math.round(wdW()/200)):2;
/* วาดด้วยจำนวนคอลัมน์ n */
const wWith=(n,f)=>{const a=WCN;WCN=WDN?Math.min(n,WDN):0;try{return f()}finally{WCN=a}};
const wKids=h=>{const t=document.createElement('template');t.innerHTML=h;return[...t.content.children]},wOut=l=>l.map(e=>e.outerHTML).join('');
/* หัวข้อไปกับการ์ดที่ตามมาเสมอ  solo ขึ้นกลุ่มใหม่  span เต็มความกว้าง */
const wHd=e=>e.matches('.H,h3,.T1')||e.firstElementChild&&e.firstElementChild.matches('.H')&&!e.matches('.pf');
function wGrp(L,solo){const g=[];let c=null;for(const e of L){const s=solo&&e.matches(solo);if(wHd(e)||!c||s&&!(c.length===1&&wHd(c[0])))g.push(c=[e]);else c.push(e);if(s)c=null}return g}
const WCC=new Map;
/* วัดความสูงจริงครั้งเดียว แล้วจำไว้ว่ากลุ่มไหนอยู่คอลัมน์ไหน วาดซ้ำการ์ดจึงไม่ย้ายที่ */
function wPlace(G,n,key,root,cls){const k=[key,n,G.length,innerWidth].join('|'),q=WCC.get(k);if(q)return q;const b=document.createElement('div');b.className='wzm '+(cls||'');b.style.width=wcW(WCN||WDN)+'px';b.innerHTML=G.map(g=>`<div class="wcl">${g}</div>`).join('');root.append(b);const h=[...b.children].map(e=>e.offsetHeight);b.remove();
 const ok=h.some(x=>x>0),z=G.map((g,i)=>(ok?h[i]:g.length/18)+18),H=Array(n).fill(0),r=z.map(v=>{let c=0;for(let j=1;j<n;j++)if(H[j]<H[c]-24)c=j;H[c]+=v;return c});
 /* ปรับให้ท้ายหน้าเสมอกัน: ย้ายหรือสลับกลุ่มทีละครั้งจนดีขึ้นไม่ได้ กลุ่มแรกของแต่ละคอลัมน์อยู่ที่เดิม */
 const sc=()=>{const t=Array(n).fill(0);r.forEach((c,i)=>t[c]+=z[i]);return Math.max(...t)-Math.min(...t)};for(let k=0;k<12;k++){let b=sc()-60,m=null;for(let i=n;i<r.length;i++){const a=r[i];for(let c=0;c<n;c++)if(c!==a){r[i]=c;const v=sc();if(v<b){b=v;m=[i,c]}}r[i]=a;for(let j=i+1;j<r.length;j++)if(r[j]!==a){const q=r[j];r[i]=q;r[j]=a;const v=sc();if(v<b){b=v;m=[i,q,j,a]}r[i]=a;r[j]=q}}if(!m)break;r[m[0]]=m[1];if(m.length>2)r[m[2]]=m[3]}if(ok){if(WCC.size>300)WCC.clear();WCC.set(k,r)}return r}
function wCols(G,o){const n=Math.min(o.n||WDN,G.length)||1,p=wPlace(G,n,o.key,o.root,o.cls),C=Array.from({length:n},()=>'');G.forEach((g,i)=>C[p[i]]+=g);return`<div class="wc w${n}">${C.map(c=>`<div class="wcl">${c}</div>`).join('')}</div>`}
/* หน้าที่เป็นการ์ดเรียงลงมา: แบ่งเป็นช่วงด้วยชิ้นที่กว้างเต็มหน้า แต่ละช่วงเรียงเป็นคอลัมน์ */
function wPage(h,o){if(!WDN)return h;let out='',b=[],s=0;const fl=()=>{if(b.length){const G=wGrp(b,o.solo).map(wOut);out+=wCols(G,{...o,key:o.key+'#'+s++})}b=[]};for(const e of wKids(h)){if(o.span&&e.matches(o.span)){fl();out+=e.outerHTML}else b.push(e)}fl();return out}
/* กล้องหน้าหลัก: แนวตั้งเข้าใกล้ขึ้น แนวนอนเว้นหัวให้พ้นตัวหนังสือมุมซ้าย */
const wSc=D=>WDN===2?{...D,w:Math.min(D.w||300,264),...(D.v?{v:[D.v[0]-.05,D.v[1]-.1]}:{})}:WDN===3&&D.v?{...D,v:[D.v[0]-.03,D.v[1]+.24],w:Math.min(D.w||300,262)}:D;
/* ---------- เมนูหลักทั้งห้า ---------- */
function wMain(t,h){if(!WDN)return h;const g=$('#gMain');
 if(t==='home'){const K=wKids(h),i=K.findIndex(e=>e.matches('.mny')),f=K.findIndex(e=>e.querySelector(':scope>.foc')||e.matches('.foc')),L=K.slice(0,i),my=K[i].outerHTML,R=K.slice(i+1),x=f>0?R.indexOf(K[f]):-1,cut=x>0?R.splice(x-1,3):[],key='home|'+S.phase+(club()?1:0);
  if(WDN===3)return`<div class="wh w3"><div class="wsd">${wOut(L)}</div><div class="wmn">${wCols([my,...(cut.length?[wOut(cut)]:[]),...wGrp(R).map(wOut)],{n:2,key,root:g})}</div></div>`;
  return`<div class="wh w2"><div>${L[0].outerHTML}</div><div class="wid">${wOut(L.slice(1))}${my}</div></div>${cut.length?`<div class="wfo">${wOut(cut)}</div>`:''}${wCols(wGrp(R).map(wOut),{key,root:g})}`}
 if(t==='player'){const K=wKids(h),s=K.findIndex(e=>e.matches('.stgT')),pre=K.slice(0,s);let e=s+1;while(e<K.length&&!wHd(K[e])&&!K[e].matches('.pf,.m14'))e++;const ld=K.slice(s,e),R=wGrp(K.slice(e),'.xpc').map(wOut),key='pl|'+S.phase,top=pre.length?wPage(wOut(pre),{key:key+'p',root:g,span:'.T1'}):'';
  if(WDN===3&&!pre.length)return`<div class="wh w3"><div class="wsd">${wOut(ld)}</div><div class="wmn">${wCols(R,{n:2,key,root:g})}</div></div>`;
  return top+wCols([wOut(ld),...R],{key,root:g})}
 if(t==='more')return wPage(h,{key:'more|'+S.phase,root:g,span:'.T1',solo:'.th3,.sr0,#mNew'});
 return h}
/* ใบเกิดและสรุปชีวิต: ตัวละครกับการ์ดแรกอยู่ซ้าย ที่เหลือเรียงคอลัมน์ */
function wLife(id,h){if(!WDN)return h;const K=wKids(h).filter(e=>!e.matches('.stgS')),hd=K.splice(K.findIndex(e=>e.matches('.gqs')),1)[0].outerHTML,rd=id==='end'?K.splice(-2):[],n=id==='end'?3:2,ld=wOut(K.slice(0,n)),R=wGrp(K.slice(n)).map(wOut),root=$('#'+id),key=id+(S?S.id:'');if(rd[1])rd[1].classList.add('wd');
 return hd+(WDN===3?`<div class="wlf w3"><div>${ld}</div><div>${wCols(R,{n:2,key,root})}</div></div>`:`<div class="wlf">${wCols([ld,...R],{key,root})}</div>`)+wOut(rd)}
/* ---------- บันทึก: ตารางสองหรือสามช่อง เรียงซ้ายไปขวาจากใหม่ไปเก่า ---------- */
/* การ์ดสูงไม่เท่ากัน ให้แต่ละใบกินแถวตามความสูงจริง จะได้ไม่มีช่องว่าง */
function wSpan(q){if(!WDN)return;const l=[...q.querySelectorAll('.wd>.ti')].filter(e=>!e.style.gridRowEnd),h=l.map(e=>e.firstElementChild?e.firstElementChild.offsetHeight:0);l.forEach((e,i)=>{if(h[i])e.style.gridRowEnd=`span ${Math.ceil((h[i]+14)/2)}`})}
/* ---------- เปลี่ยนขนาดหรือหมุนจอ ---------- */
function wdSync(){const w=innerWidth,h=innerHeight,n=w>=700&&h>=600?w>=1080?3:2:0,ch=n!==WDN||n&&w!==WDW;WDN=n;WDW=w;if(n)document.documentElement.dataset.w=n;else delete document.documentElement.dataset.w;document.documentElement.classList.toggle('wn',n>0&&wcW(n)<372);return ch}
function wdRe(){if(!wdSync())return;if(SWP){if(SWP.an)SWP.fin();else{Object.values(SWP.g||{}).forEach(o=>o&&o.b.remove());if(SWP.p)SWP.p.style.transform='';SWP=null}}viewKey='';document.querySelectorAll('.wd>.ti').forEach(e=>e.style.gridRowEnd='');
 const at=(el,f)=>{const y=el.scrollTop;f();el.scrollTop=y};try{rerender();if(LSG)at($('#lsg'),()=>lsDraw(1));if(EUG){at($('#eug'),()=>euDrw());if(EUG.sh)euSheet(...EUG.sh);euScr()}if(MPG){at($('#mpg'),()=>mpDraw());mpTabs();mpScr()}if(SIM)simSize()}catch(x){console.error(x)}}
wdSync();addEventListener('resize',wdRe);addEventListener('orientationchange',()=>setTimeout(wdRe,360));
