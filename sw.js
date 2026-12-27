/* Football Life Simulator: เปิดเร็วขึ้นและเล่นออฟไลน์ได้
   - หน้าเกม: โหลดของใหม่จากเน็ตก่อนเสมอ ถ้าเน็ตช้าเกิน 4 วินาทีหรือออฟไลน์ ใช้ชุดที่เก็บไว้
   - ภาพ 3 มิติ โลโก้ ไอคอน ฟอนต์ Firebase SDK: ใช้ที่เก็บไว้ทันที
   - ที่อยู่ภาพมีรหัส ?v= ตามเนื้อไฟล์ เปลี่ยนภาพเมื่อไหร่รหัสเปลี่ยนตาม เครื่องที่เคยเล่นจะได้ภาพใหม่เอง
   - ไม่แตะคำขอล็อกอินหรือเซฟบนคลาวด์ */
const C='fls-v4';
const ART=['art/ui.webp?v=7d816f','art/p/arch.webp?v=a576ab','art/p/bagL.webp?v=a576ab','art/p/ball.webp?v=a576ab','art/p/balloons.webp?v=a576ab','art/p/bcake.webp?v=a576ab','art/p/bench.webp?v=a576ab','art/p/blocks.webp?v=a576ab','art/p/board.webp?v=a576ab','art/p/bubble.webp?v=a576ab','art/p/bush.webp?v=a576ab','art/p/carb.webp?v=a576ab','art/p/case.webp?v=a576ab','art/p/chair.webp?v=a576ab','art/p/cloud.webp?v=a576ab','art/p/coinL.webp?v=a576ab','art/p/cones.webp?v=a576ab','art/p/crib.webp?v=a576ab','art/p/cup.webp?v=a576ab','art/p/desk.webp?v=a576ab','art/p/drip.webp?v=a576ab','art/p/flagc.webp?v=a576ab','art/p/flowers.webp?v=a576ab','art/p/gifts.webp?v=a576ab','art/p/goal.webp?v=a576ab','art/p/hbed.webp?v=a576ab','art/p/heartL.webp?v=a576ab','art/p/home1.webp?v=a576ab','art/p/is_floor.webp?v=a576ab','art/p/is_grass.webp?v=a576ab','art/p/is_pitch.webp?v=a576ab','art/p/is_sand.webp?v=a576ab','art/p/is_stage.webp?v=a576ab','art/p/jet.webp?v=a576ab','art/p/manse.webp?v=a576ab','art/p/mics.webp?v=a576ab','art/p/moonL.webp?v=a576ab','art/p/notes.webp?v=a576ab','art/p/ped.webp?v=a576ab','art/p/plinth.webp?v=a576ab','art/p/podium.webp?v=a576ab','art/p/starL.webp?v=a576ab','art/p/sunL.webp?v=a576ab','art/p/table.webp?v=a576ab','art/p/tboard.webp?v=a576ab','art/p/teddy.webp?v=a576ab','art/p/towns.webp?v=a576ab','art/p/tree.webp?v=a576ab','art/p/tree2.webp?v=a576ab','art/p/tvcam.webp?v=a576ab','art/p/wall.webp?v=a576ab','art/p/wcake.webp?v=a576ab','art/shop/f_donate.webp?v=a576ab','art/shop/f_found.webp?v=a576ab','art/shop/f_give.webp?v=a576ab','art/shop/f_parents.webp?v=a576ab','art/shop/f_pitch.webp?v=a576ab','art/shop/f_school.webp?v=a576ab','art/shop/g_comp.webp?v=a576ab','art/shop/g_copa.webp?v=a576ab','art/shop/g_f50.webp?v=a576ab','art/shop/g_furon.webp?v=a576ab','art/shop/g_future.webp?v=a576ab','art/shop/g_gloves.webp?v=a576ab','art/shop/g_grip.webp?v=a576ab','art/shop/g_jersey.webp?v=a576ab','art/shop/g_merc.webp?v=a576ab','art/shop/g_morelia.webp?v=a576ab','art/shop/g_phantom.webp?v=a576ab','art/shop/g_pred.webp?v=a576ab','art/shop/g_shin.webp?v=a576ab','art/shop/g_stone.webp?v=a576ab','art/shop/g_suit.webp?v=a576ab','art/shop/g_tech.webp?v=a576ab','art/shop/g_tiempo.webp?v=a576ab','art/shop/g_track.webp?v=a576ab','art/shop/g_ultra.webp?v=a576ab','art/shop/g_vapor.webp?v=a576ab','art/shop/h_beach.webp?v=a576ab','art/shop/h_condo.webp?v=a576ab','art/shop/h_house.webp?v=a576ab','art/shop/h_island.webp?v=a576ab','art/shop/h_mansion.webp?v=a576ab','art/shop/h_pent.webp?v=a576ab','art/shop/h_pool.webp?v=a576ab','art/shop/h_studio.webp?v=a576ab','art/shop/h_town.webp?v=a576ab','art/shop/i_cash.webp?v=a576ab','art/shop/i_crypto.webp?v=a576ab','art/shop/i_dep.webp?v=a576ab','art/shop/i_fund.webp?v=a576ab','art/shop/i_gold.webp?v=a576ab','art/shop/i_stock.webp?v=a576ab','art/shop/l_art.webp?v=a576ab','art/shop/l_game.webp?v=a576ab','art/shop/l_jewel.webp?v=a576ab','art/shop/l_pet.webp?v=a576ab','art/shop/l_watch.webp?v=a576ab','art/shop/m_chest.webp?v=a576ab','art/shop/m_crypto.webp?v=a576ab','art/shop/m_dep.webp?v=a576ab','art/shop/m_fund.webp?v=a576ab','art/shop/m_gold.webp?v=a576ab','art/shop/m_stock.webp?v=a576ab','art/shop/m_wallet.webp?v=a576ab','art/shop/v_bigbike.webp?v=a576ab','art/shop/v_jet.webp?v=a576ab','art/shop/v_moto.webp?v=a576ab','art/shop/v_sedan.webp?v=a576ab','art/shop/v_sport.webp?v=a576ab','art/shop/v_super.webp?v=a576ab','art/shop/v_suv.webp?v=a576ab','art/shop/v_used.webp?v=a576ab','art/shop/v_yacht.webp?v=a576ab','art/shop/x_concert.webp?v=a576ab','art/shop/x_dinner.webp?v=a576ab','art/shop/x_europe.webp?v=a576ab','art/shop/x_fashion.webp?v=a576ab','art/shop/x_party.webp?v=a576ab','art/shop/x_spa.webp?v=a576ab','art/shop/x_trip.webp?v=a576ab'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','firebase-config.js','manifest.webmanifest','icons/icon-192.png?v=19d513','art/ui.webp?v=7d816f','art/p/is_pitch.webp?v=a576ab','art/p/cloud.webp?v=a576ab','art/p/ball.webp?v=a576ab','art/p/goal.webp?v=a576ab'])).then(()=>self.skipWaiting()))});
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
