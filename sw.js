/* Football Life Simulator: เปิดเร็วขึ้นและเล่นออฟไลน์ได้
   - หน้าเกม: โหลดของใหม่จากเน็ตก่อนเสมอ ถ้าเน็ตช้าเกิน 4 วินาทีหรือออฟไลน์ ใช้ชุดที่เก็บไว้
   - โลโก้ ไอคอน ฟอนต์ Firebase SDK: ใช้ที่เก็บไว้ทันที
   - ไม่แตะคำขอล็อกอินหรือเซฟบนคลาวด์ */
const C='fls-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','firebase-config.js','manifest.webmanifest','icons/icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fls-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(k,r)=>{if(r&&r.ok){const c=r.clone();return caches.open(C).then(x=>x.put(k,c)).catch(()=>{})}};
async function netFirst(e,key){
 const net=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{e.waitUntil(Promise.resolve(put(key,r)));return r});
 e.waitUntil(net.catch(()=>{}));
 const slow=new Promise(r=>setTimeout(r,4000,null));
 try{const r=await Promise.race([net,slow]);if(r&&r.ok)return r;const c=await caches.match(key);return c||r||await net}
 catch(x){const c=await caches.match(key);if(c)return c;throw x}
}
async function cacheFirst(e,refresh){
 const c=await caches.match(e.request);
 const get=()=>fetch(e.request).then(r=>{e.waitUntil(Promise.resolve(put(e.request,r)));return r});
 if(c){if(refresh)e.waitUntil(get().catch(()=>{}));return c}
 return get();
}
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  const base=new URL('./',location).pathname;if(!u.pathname.startsWith(base))return;const p=u.pathname.slice(base.length);
  if(r.mode==='navigate'){if(p===''||p==='index.html')e.respondWith(netFirst(e,'./'));return}
  if(p==='firebase-config.js'||p==='manifest.webmanifest')e.respondWith(netFirst(e,p));
  else if(p.startsWith('logos/')||p.startsWith('icons/'))e.respondWith(cacheFirst(e,true));
 }else if(u.hostname==='fonts.gstatic.com'||(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')))e.respondWith(cacheFirst(e,false));
 else if(u.hostname==='fonts.googleapis.com')e.respondWith(cacheFirst(e,true));
});
