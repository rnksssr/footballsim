/* ---------- ปัดซ้ายขวาเปลี่ยนเมนูย่อย ----------
   ใช้กับหน้าบันทึก ช้อป และรายละเอียดแมตช์ เนื้อหาตามนิ้ว หน้าข้าง ๆ โผล่ตามมา ปล่อยแล้วเลื่อนเข้าที่
   g[1] หน้าถัดไป  g[-1] หน้าก่อนหน้า  สร้างตอนเริ่มปัดเท่านั้น จึงไม่มีอะไรทำงานเพิ่มตอนเลื่อนขึ้นลงปกติ */
let SWP=null;
const LFK=['all','match','career','family','money','big'];
/* หมวดเครื่องแต่งกายมีประเภทย่อย ปัดไล่ทีละประเภทก่อนไปหมวดถัดไป */
const shKs=()=>SCATS.flatMap(x=>x[0]==='gear'?gsOrd().map(y=>'gear:'+y[0]):[x[0]]),shSet=k=>{const [a,b]=k.split(':');shopCat=a;if(b)gearSub=b};
const swGm={root:()=>$('#game'),/* ปัดระหว่างประเภทในเครื่องแต่งกาย: แถบประเภทอยู่กับที่ เลื่อนเฉพาะ .gsw ที่อยู่ใต้แถบ */
 inr:(a,b)=>a.startsWith('gear:')&&b.startsWith('gear:'),pane:i=>$(i?'#gMain .gsw':'#gMain .swp'),cls:'swp',keys:()=>tab==='log'?LFK:shKs(),cur:()=>tab==='log'?logFilter:shopCat==='gear'?'gear:'+gearSub:shopCat,
 html(k,i){const t=document.createElement('template'),a=[logFilter,logN,logMore,shopCat,gearSub];try{if(tab==='log'){logFilter=k;logN=9;t.innerHTML=tabLog()}else{shSet(k);t.innerHTML=tabShop()}}finally{[logFilter,logN,logMore,shopCat,gearSub]=a}return t.content.querySelector(i?'.gsw':'.swp').childNodes},
 /* เลื่อนลงมาลึกแล้วปัด: หน้าใหม่เริ่มที่แถบเมนูย่อย จะได้เห็นว่าอยู่หมวดไหน */
 st(k,st,i){const r=this.root(),h=$(i?'#gMain .gsb':'#gMain .hs'),y=Math.max(0,Math.round(h.getBoundingClientRect().top-r.getBoundingClientRect().top+st-($('.hud')?$('.hud').offsetHeight:66)));return Math.min(st,y)},
 mark(k){const h=$('#gMain .hs');h.querySelectorAll('button').forEach(b=>{const on=(b.dataset.lf||b.dataset.sc)===k.split(':')[0];b.classList.toggle('on',on);if(b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',on);if(on)h.scrollTo({left:b.offsetLeft-h.offsetLeft-(h.clientWidth-b.offsetWidth)/2,behavior:calmFx()?'auto':'smooth'})});const q=k.startsWith('gear:')&&$('#gMain .gsb');if(q){q.querySelectorAll('button').forEach(b=>{const on='gear:'+b.dataset.gs===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});gsMid(q,true)}},
 go(k){gsSm=this.inr(this.cur(),k);if(tab==='log'){logFilter=k;logN=40}else shSet(k);renderMain();this.mark(k)}};
const swMp={root:()=>$('#mpg'),pane:()=>$('#mpC'),cls:'mpc',keys:()=>MPT.map(x=>x[0]),cur:()=>MPG.tab,
 html(k){const t=document.createElement('template');t.innerHTML=MPT.find(x=>x[0]===k)[2](mpData(MPG.e));return t.content.childNodes},
 st(k,st){const y=mpTopY();return st>=y-2?Math.max(y,MPG.st[k]||0):st},
 mark(k){const a=MPG.tab;MPG.tab=k;mpTabs();MPG.tab=a},
 go(k){MPG.st[MPG.tab]=$('#mpg').scrollTop;MPG.tab=k;mpDraw()}};
const swOn=()=>SIM||SAL?null:MPG?swMp:EUG?EUG.d||EUG.sh?null:swEu:LSG?LSG.d?null:swLs:S&&!S.dead&&!$('#game').classList.contains('hid')&&$('#ov').classList.contains('hid')&&(tab==='log'||tab==='shop')&&swGm.pane()?swGm:null;
/* เริ่มแตะบนแถบที่เลื่อนข้างได้เองหรือแถบปรับค่า ให้สิ่งนั้นทำงานตามเดิม */
function swOwn(t,r){for(;t&&t!==r;t=t.parentElement){if(t.matches('input,select,.rng'))return true;if(t.scrollWidth>t.clientWidth+1&&/auto|scroll/.test(getComputedStyle(t).overflowX))return true}return false}
function swStart(e){if(SWP){if(SWP.an)SWP.fin();else if(SWP.lk){swBack();return}SWP=null}if(e.touches.length!==1)return;const c=swOn(),p=e.touches[0];if(!c||p.clientX<14||swOwn(e.target,c.root()))return;SWP={c,x:p.clientX,y:p.clientY,d:0,g:{},l:[]}}
function swGhost(w,s){if(s in w.g)return w.g[s];const c=w.c,k=w.keys[w.i+s];if(!k)return w.g[s]=null;const i=swInr(w,s),top=c.pane(i).getBoundingClientRect().top-w.r.getBoundingClientRect().top+w.st;let n;try{n=[...c.html(k,i)]}catch(x){console.error(x);return w.g[s]=null}
 const b=document.createElement('div'),q=document.createElement('div');b.className='swn';b.setAttribute('aria-hidden','true');b.inert=true;q.className='wrap';const v=c.cls==='mpc'?q:q.appendChild(document.createElement('div'));v.classList.add(c.cls);v.append(...n.map(imp));b.append(q);b.style.transform=`translate3d(${s*w.W}px,0,0)`;b.style.top=top+'px';w.r.append(b);gsMid(b.querySelector('.gsb'));gsMid(b.querySelector('.ivs'));if(c.gh)c.gh(b);
 let st=c.st(k,w.st,i);if(c===swGm)st=Math.max(0,Math.min(st,top+Math.max(v.offsetHeight,i?parseFloat(getComputedStyle(c.pane(i)).minHeight)||0:0)+parseFloat(getComputedStyle(w.r).paddingBottom)-w.r.clientHeight));b.style.top=top+w.st-st+'px';toys(b);return w.g[s]={b,k,st,i}}
function swInr(w,s){const c=w.c,k=w.keys[w.i+s];return!!(k&&c.inr&&c.inr(w.keys[w.i],k))}
function swLock(w,s){const c=w.c,r=w.r=c.root();glideStop();w.lk=1;w.st=r.scrollTop;w.W=r.clientWidth;w.keys=c.keys();w.i=w.keys.indexOf(c.cur());w.p=c.pane(swInr(w,s));swGhost(w,s)}
function swDraw(w){w.f=0;const s=w.d<0?1:-1,g=w.d?swGhost(w,s):null,d=w.d&&!g?w.d*.24:w.d;w.s=d;if(w.d){const p=w.c.pane(swInr(w,s));if(p!==w.p){w.p.style.transform='';w.p=p}}w.p.style.transform=`translate3d(${d}px,0,0)`;for(const k of[1,-1]){const o=w.g[k];if(o)o.b.style.transform=`translate3d(${k===s&&w.d?d+k*w.W:k*w.W*1.2}px,0,0)`}}
function swMove(e){const w=SWP;if(!w||w.an)return;if(e.touches.length>1){if(w.lk)swBack();else SWP=null;return}const p=e.touches[0],dx=p.clientX-w.x,dy=p.clientY-w.y,ax=Math.abs(dx),ay=Math.abs(dy);
 if(!w.lk){if(!e.cancelable||ay>8&&ay>ax*.8){SWP=null;return}if(ax<8||ax<ay*1.3)return;swLock(w,dx<0?1:-1);w.x+=Math.sign(dx)*8;prUp()}
 if(e.cancelable)e.preventDefault();w.d=p.clientX-w.x;w.l.push([performance.now(),p.clientX]);if(w.l.length>6)w.l.shift();if(!w.f)w.f=requestAnimationFrame(()=>swDraw(w))}
function swTo(w,g){/* เลื่อนเข้าที่ หรือดีดกลับถ้าปัดไม่พอ */if(w.f){cancelAnimationFrame(w.f);swDraw(w)}w.an=1;const s=g&&g===w.g[1]?1:-1,to=g?-s*w.W:0,L_=[[w.p,w.s||0,to]];for(const k of[1,-1]){const o=w.g[k];if(o&&(o===g||!g&&k===(w.d<0?1:-1)))L_.push([o.b,(w.s||0)+k*w.W,o===g?0:k*w.W])}
 const ms=calmFx()?1:Math.max(150,Math.min(300,Math.abs(to-(w.s||0))/w.W*300+70)),A=L_.map(([el,a,b])=>el.animate([{transform:`translate3d(${a}px,0,0)`},{transform:`translate3d(${b}px,0,0)`}],{duration:ms,easing:'cubic-bezier(.22,.8,.32,1)',fill:'forwards'}));if(g)w.c.mark(g.k);if(g&&g.i&&w.st>g.st+2)swBar(w,g,ms);
 w.fin=()=>{if(w.done)return;w.done=1;clearTimeout(w.t);A.forEach(a=>a.cancel());w.p.style.transform='';if(SWP===w)SWP=null;if(w.ov)w.ov.remove();const all=Object.values(w.g).filter(Boolean);
  if(!g||!w.p.isConnected){all.forEach(o=>o.b.remove());if(w.dirty)renderMain();return}
  all.forEach(o=>{if(o!==g)o.b.remove()});w.c.go(g.k);w.r.scrollTop=g.st;if(w.c===swMp)mpScr();else if(w.c===swLs)lsScr();else if(w.c===swEu)euScr();const q=w.c.pane(g.i);
  /* หน้าที่ปัดมาค้างทับไว้สั้น ๆ ระหว่างหน้าจริงวาดรูปข้างใต้ จึงไม่กะพริบ */
  g.b.style.transform='none';g.b.style.top=q.getBoundingClientRect().top-w.r.getBoundingClientRect().top+w.r.scrollTop+'px';q.style.opacity='.001';setTimeout(()=>{g.b.remove();q.style.opacity=''},90)};
 A[0].onfinish=()=>w.fin();w.t=setTimeout(w.fin,ms+160)}
/* เลื่อนลงมาลึกจนแถบประเภทพ้นจอแล้วปัด: แถบค่อย ๆ ปรากฏตรงที่ของมัน ไม่ไถลมากับหน้า */
function swBar(w,g,ms){const q=$('#gMain .gsb'),a=q.getBoundingClientRect(),R_=w.r.getBoundingClientRect(),n=w.ov=q.cloneNode(true);n.setAttribute('aria-hidden','true');n.style.cssText=`position:absolute;z-index:2;margin:0;pointer-events:none;left:${a.left-R_.left}px;width:${a.width}px;top:${a.top-R_.top+2*w.st-g.st}px`;w.r.append(n);gsMid(n);n.animate([{opacity:0},{opacity:1}],{duration:ms,fill:'forwards'})}
function swBack(){if(SWP&&SWP.lk&&!SWP.an)swTo(SWP,null)}
function swEnd(){const w=SWP;if(!w||w.an)return;if(!w.lk){SWP=null;return}const a=w.l[0],b=w.l[w.l.length-1],v=a&&b&&b[0]>a[0]&&performance.now()-b[0]<90?(b[1]-a[1])/(b[0]-a[0]):0,g=w.d?swGhost(w,w.d<0?1:-1):null;
 swTo(w,g&&(Math.abs(w.d)>w.W*.3&&v*w.d>=0||Math.abs(v)>.3&&v*w.d>0&&Math.abs(w.d)>18)?g:null)}
[$('#game'),$('#mpg'),$('#lsg'),$('#eug')].forEach(r=>{r.addEventListener('touchstart',swStart,{passive:true});r.addEventListener('touchmove',swMove,{passive:false});r.addEventListener('touchend',swEnd,{passive:true});r.addEventListener('touchcancel',()=>swBack(),{passive:true})});
