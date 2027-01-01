/* ---------- สั่นเมื่อแตะ ----------
   iPhone: เว็บสั่งสั่นเองไม่ได้ ระบบจะสั่นให้เมื่อนิ้วแตะป้าย (label) ของสวิตช์จริงเท่านั้น
   จึงปูป้ายใสไว้บนปุ่ม แตะแล้วป้ายส่งต่อไปที่สวิตช์ที่ซ่อนไว้ตัวเดียว เครื่องสั่น แล้วค่อยส่งการแตะให้ปุ่ม
   ห้ามเอาตัวสวิตช์ไปวางทับปุ่ม เพราะสวิตช์จะแย่งการปัดเลื่อนและการแตะ
   Android: ใช้ navigator.vibrate แรงตามความสำคัญของปุ่ม */
const HPS='switch'in HTMLInputElement.prototype&&navigator.maxTouchPoints>0,HPV=!HPS&&navigator.maxTouchPoints>0&&!!navigator.vibrate,HPOK=HPS||HPV;
let HAP=(()=>{try{return localStorage.getItem('fls_hap')!=='0'}catch(e){return true}})(),hpBad=0;
const isHp=n=>n.nodeType===1&&n.classList.contains('hp');
function hpAdd(b){if(b.lastElementChild&&isHp(b.lastElementChild)||b.querySelector(':scope>.hp'))return;const l=document.createElement('label');l.className='hp';l.htmlFor='hpS';l.setAttribute('aria-hidden','true');b.append(l)}
function hpScan(n){if(n.nodeType!==1)return;if(n.nodeName==='BUTTON')hpAdd(n);else if(!isHp(n)){n.querySelectorAll('button').forEach(hpAdd)}}
const hpOn=()=>document.documentElement.classList.toggle('hpon',HPS&&HAP&&hpBad<3);
function setHap(v){HAP=v;try{localStorage.setItem('fls_hap',v?'1':'0')}catch(e){}hpBad=0;hpOn();if(v&&HPV)navigator.vibrate(14)}
if(HPS){const s=document.createElement('input');s.type='checkbox';s.setAttribute('switch','');s.id='hpS';s.setAttribute('aria-hidden','true');s.style.cssText='position:fixed;left:0;top:0;margin:0;visibility:hidden;pointer-events:none;z-index:-1';document.body.append(s);
 let wait=null,tap=null;
 const go=()=>{const w=wait;wait=null;if(!w||!w.b.isConnected)return;const e=w.e;w.b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,view:window,detail:e.detail,clientX:e.clientX,clientY:e.clientY,screenX:e.screenX,screenY:e.screenY}))};
 addEventListener('click',e=>{const t=e.target;if(t===s){e.stopImmediatePropagation();go();return}if(!e.isTrusted||!t||!t.nodeType)return;clearTimeout(tap);hpBad=0;if(isHp(t)){e.stopImmediatePropagation();wait={b:t.parentNode,e};setTimeout(go)}},true);
 for(const k of['input','change'])addEventListener(k,e=>{if(e.target===s)e.stopImmediatePropagation()},true);
 /* กันพลาด: ถ้าแตะปุ่มแล้วไม่มีคลิกตามมาสามครั้งติดกัน ให้ยกป้ายออกทั้งหมด ปุ่มกลับไปเป็นแบบปกติ */
 let x=0,y=0,at=0;addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;at=performance.now()},{capture:true,passive:true});
 addEventListener('pointerup',e=>{if(!e.target||!isHp(e.target)||performance.now()-at>350||Math.hypot(e.clientX-x,e.clientY-y)>6)return;clearTimeout(tap);tap=setTimeout(()=>{if(++hpBad>2)hpOn()},900)},{capture:true,passive:true});
 new MutationObserver(l=>{for(const m of l){const b=m.target.closest&&m.target.closest('button');if(b)hpAdd(b);m.addedNodes.forEach(hpScan)}}).observe(document.body,{childList:true,subtree:true});hpScan(document.body);hpOn()}
/* แรงสั่นบน Android: เมนูเบา ปุ่มทั่วไปกลาง ซื้อขายหรืออัปเกรดหนักสองจังหวะ */
if(HPV)document.addEventListener('click',e=>{if(!HAP||!e.isTrusted)return;const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;navigator.vibrate(d.buy||d.pbuy||d.sell||d.psell||d.up||d.eq||d.spok?[16,45,24]:b.classList.contains('btn')?14:8)},true);
