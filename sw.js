/* Football Life Simulator: เปิดเร็วขึ้นและเล่นออฟไลน์ได้
   - หน้าเกม: โหลดของใหม่จากเน็ตก่อนเสมอ ถ้าเน็ตช้าเกิน 4 วินาทีหรือออฟไลน์ ใช้ชุดที่เก็บไว้
   - ภาพ 3 มิติ โลโก้ ไอคอน ฟอนต์ Firebase SDK: ใช้ที่เก็บไว้ทันที
   - ที่อยู่ภาพมีรหัส ?v= ตามเนื้อไฟล์ เปลี่ยนภาพเมื่อไหร่รหัสเปลี่ยนตาม เครื่องที่เคยเล่นจะได้ภาพใหม่เอง
   - ไม่แตะคำขอล็อกอินหรือเซฟบนคลาวด์ */
const C='fls-v4';
const ART=['art/ui.webp?v=7d816f','art/p/arch.webp?v=24b210','art/p/bagL.webp?v=24b210','art/p/ball.webp?v=24b210','art/p/balloons.webp?v=24b210','art/p/bcake.webp?v=24b210','art/p/bench.webp?v=24b210','art/p/blocks.webp?v=24b210','art/p/board.webp?v=24b210','art/p/bubble.webp?v=24b210','art/p/bush.webp?v=24b210','art/p/carb.webp?v=24b210','art/p/case.webp?v=24b210','art/p/chair.webp?v=24b210','art/p/cloud.webp?v=24b210','art/p/coinL.webp?v=24b210','art/p/cones.webp?v=24b210','art/p/crib.webp?v=24b210','art/p/cup.webp?v=24b210','art/p/cupg.webp?v=24b210','art/p/desk.webp?v=24b210','art/p/drip.webp?v=24b210','art/p/flagc.webp?v=24b210','art/p/flowers.webp?v=24b210','art/p/gifts.webp?v=24b210','art/p/goal.webp?v=24b210','art/p/hbed.webp?v=24b210','art/p/heartL.webp?v=24b210','art/p/home1.webp?v=24b210','art/p/is_floor.webp?v=24b210','art/p/is_grass.webp?v=24b210','art/p/is_pitch.webp?v=24b210','art/p/is_sand.webp?v=24b210','art/p/is_stage.webp?v=24b210','art/p/jet.webp?v=24b210','art/p/manse.webp?v=24b210','art/p/mics.webp?v=24b210','art/p/moonL.webp?v=24b210','art/p/notes.webp?v=24b210','art/p/ped.webp?v=24b210','art/p/plinth.webp?v=24b210','art/p/podium.webp?v=24b210','art/p/starL.webp?v=24b210','art/p/sunL.webp?v=24b210','art/p/table.webp?v=24b210','art/p/tboard.webp?v=24b210','art/p/teddy.webp?v=24b210','art/p/towns.webp?v=24b210','art/p/tree.webp?v=24b210','art/p/tree2.webp?v=24b210','art/p/tvcam.webp?v=24b210','art/p/wall.webp?v=24b210','art/p/wcake.webp?v=24b210','art/shop/f_donate.webp?v=24b210','art/shop/f_found.webp?v=24b210','art/shop/f_give.webp?v=24b210','art/shop/f_parents.webp?v=24b210','art/shop/f_pitch.webp?v=24b210','art/shop/f_school.webp?v=24b210','art/shop/g_comp.webp?v=24b210','art/shop/g_copa.webp?v=24b210','art/shop/g_f50.webp?v=24b210','art/shop/g_furon.webp?v=24b210','art/shop/g_future.webp?v=24b210','art/shop/g_gloves.webp?v=24b210','art/shop/g_grip.webp?v=24b210','art/shop/g_jersey.webp?v=24b210','art/shop/g_merc.webp?v=24b210','art/shop/g_morelia.webp?v=24b210','art/shop/g_phantom.webp?v=24b210','art/shop/g_pred.webp?v=24b210','art/shop/g_shin.webp?v=24b210','art/shop/g_stone.webp?v=24b210','art/shop/g_suit.webp?v=24b210','art/shop/g_tech.webp?v=24b210','art/shop/g_tiempo.webp?v=24b210','art/shop/g_track.webp?v=24b210','art/shop/g_ultra.webp?v=24b210','art/shop/g_vapor.webp?v=24b210','art/shop/h_beach.webp?v=24b210','art/shop/h_condo.webp?v=24b210','art/shop/h_house.webp?v=24b210','art/shop/h_island.webp?v=24b210','art/shop/h_mansion.webp?v=24b210','art/shop/h_pent.webp?v=24b210','art/shop/h_pool.webp?v=24b210','art/shop/h_studio.webp?v=24b210','art/shop/h_town.webp?v=24b210','art/shop/i_cash.webp?v=24b210','art/shop/i_crypto.webp?v=24b210','art/shop/i_dep.webp?v=24b210','art/shop/i_fund.webp?v=24b210','art/shop/i_gold.webp?v=24b210','art/shop/i_stock.webp?v=24b210','art/shop/l_art.webp?v=24b210','art/shop/l_game.webp?v=24b210','art/shop/l_jewel.webp?v=24b210','art/shop/l_pet.webp?v=24b210','art/shop/l_watch.webp?v=24b210','art/shop/m_chest.webp?v=24b210','art/shop/m_crypto.webp?v=24b210','art/shop/m_dep.webp?v=24b210','art/shop/m_fund.webp?v=24b210','art/shop/m_gold.webp?v=24b210','art/shop/m_stock.webp?v=24b210','art/shop/m_wallet.webp?v=24b210','art/shop/v_bigbike.webp?v=24b210','art/shop/v_jet.webp?v=24b210','art/shop/v_moto.webp?v=24b210','art/shop/v_sedan.webp?v=24b210','art/shop/v_sport.webp?v=24b210','art/shop/v_super.webp?v=24b210','art/shop/v_suv.webp?v=24b210','art/shop/v_used.webp?v=24b210','art/shop/v_yacht.webp?v=24b210','art/shop/x_concert.webp?v=24b210','art/shop/x_dinner.webp?v=24b210','art/shop/x_europe.webp?v=24b210','art/shop/x_fashion.webp?v=24b210','art/shop/x_party.webp?v=24b210','art/shop/x_spa.webp?v=24b210','art/shop/x_trip.webp?v=24b210'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','firebase-config.js','manifest.webmanifest','icons/icon-192.png?v=19d513','art/ui.webp?v=7d816f','art/p/is_pitch.webp?v=24b210','art/p/cloud.webp?v=24b210','art/p/ball.webp?v=24b210','art/p/goal.webp?v=24b210'])).then(()=>self.skipWaiting()))});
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
