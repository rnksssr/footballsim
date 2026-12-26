/* Football Life Simulator: เปิดเร็วขึ้นและเล่นออฟไลน์ได้
   - หน้าเกม: โหลดของใหม่จากเน็ตก่อนเสมอ ถ้าเน็ตช้าเกิน 4 วินาทีหรือออฟไลน์ ใช้ชุดที่เก็บไว้
   - ภาพ 3 มิติ โลโก้ ไอคอน ฟอนต์ Firebase SDK: ใช้ที่เก็บไว้ทันที
   - แก้ภาพใน art/ แล้วให้เพิ่มเลขท้ายชื่อ C ข้างล่าง เครื่องที่เคยเล่นจะได้โหลดภาพใหม่
   - ไม่แตะคำขอล็อกอินหรือเซฟบนคลาวด์ */
const C='fls-v3';
const ART=['art/ui.webp?v=6cf755','art/p/arch.webp','art/p/bagL.webp','art/p/ball.webp','art/p/balloons.webp','art/p/bcake.webp','art/p/bench.webp','art/p/blocks.webp','art/p/board.webp','art/p/bubble.webp','art/p/bush.webp','art/p/carb.webp','art/p/case.webp','art/p/chair.webp','art/p/cloud.webp','art/p/coinL.webp','art/p/cones.webp','art/p/crib.webp','art/p/cup.webp','art/p/desk.webp','art/p/drip.webp','art/p/flagc.webp','art/p/flowers.webp','art/p/gifts.webp','art/p/goal.webp','art/p/hbed.webp','art/p/heartL.webp','art/p/home1.webp','art/p/is_floor.webp','art/p/is_grass.webp','art/p/is_pitch.webp','art/p/is_sand.webp','art/p/is_stage.webp','art/p/jet.webp','art/p/manse.webp','art/p/mics.webp','art/p/moonL.webp','art/p/notes.webp','art/p/ped.webp','art/p/plinth.webp','art/p/podium.webp','art/p/starL.webp','art/p/sunL.webp','art/p/table.webp','art/p/tboard.webp','art/p/teddy.webp','art/p/towns.webp','art/p/tree.webp','art/p/tree2.webp','art/p/tvcam.webp','art/p/wall.webp','art/p/wcake.webp','art/shop/f_donate.webp','art/shop/f_found.webp','art/shop/f_give.webp','art/shop/f_parents.webp','art/shop/f_pitch.webp','art/shop/f_school.webp','art/shop/g_comp.webp','art/shop/g_copa.webp','art/shop/g_f50.webp','art/shop/g_furon.webp','art/shop/g_future.webp','art/shop/g_gloves.webp','art/shop/g_grip.webp','art/shop/g_jersey.webp','art/shop/g_merc.webp','art/shop/g_morelia.webp','art/shop/g_phantom.webp','art/shop/g_pred.webp','art/shop/g_shin.webp','art/shop/g_stone.webp','art/shop/g_suit.webp','art/shop/g_tech.webp','art/shop/g_tiempo.webp','art/shop/g_track.webp','art/shop/g_ultra.webp','art/shop/g_vapor.webp','art/shop/h_beach.webp','art/shop/h_condo.webp','art/shop/h_house.webp','art/shop/h_island.webp','art/shop/h_mansion.webp','art/shop/h_pent.webp','art/shop/h_pool.webp','art/shop/h_studio.webp','art/shop/h_town.webp','art/shop/i_cash.webp','art/shop/i_crypto.webp','art/shop/i_dep.webp','art/shop/i_fund.webp','art/shop/i_gold.webp','art/shop/i_stock.webp','art/shop/l_art.webp','art/shop/l_game.webp','art/shop/l_jewel.webp','art/shop/l_pet.webp','art/shop/l_watch.webp','art/shop/m_chest.webp','art/shop/m_crypto.webp','art/shop/m_dep.webp','art/shop/m_fund.webp','art/shop/m_gold.webp','art/shop/m_stock.webp','art/shop/m_wallet.webp','art/shop/v_bigbike.webp','art/shop/v_jet.webp','art/shop/v_moto.webp','art/shop/v_sedan.webp','art/shop/v_sport.webp','art/shop/v_super.webp','art/shop/v_suv.webp','art/shop/v_used.webp','art/shop/v_yacht.webp','art/shop/x_concert.webp','art/shop/x_dinner.webp','art/shop/x_europe.webp','art/shop/x_fashion.webp','art/shop/x_party.webp','art/shop/x_spa.webp','art/shop/x_trip.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','firebase-config.js','manifest.webmanifest','icons/icon-192.png','art/ui.webp?v=6cf755','art/p/is_pitch.webp','art/p/cloud.webp','art/p/ball.webp','art/p/goal.webp'])).then(()=>self.skipWaiting()))});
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
  else if(p.startsWith('art/'))e.respondWith(cacheFirst(e,false));
  else if(p.startsWith('logos/')||p.startsWith('icons/'))e.respondWith(cacheFirst(e,true));
 }else if(u.hostname==='fonts.gstatic.com'||(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')))e.respondWith(cacheFirst(e,false));
 else if(u.hostname==='fonts.googleapis.com')e.respondWith(cacheFirst(e,true));
});
/* เปิดเกมไปสักพักแล้วค่อยเก็บภาพที่เหลือไว้เล่นตอนไม่มีเน็ต */
self.addEventListener('message',e=>{if(e.data!=='art')return;e.waitUntil(caches.open(C).then(async c=>{for(const f of ART){try{if(!await c.match(f))await c.add(f)}catch(x){return}}}))});
