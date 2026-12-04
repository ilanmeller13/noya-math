const V='noya-ec3ef1e5';
const CORE=['./', 'index.html', 'manifest.webmanifest', 'img/a0.webp', 'img/a1.webp', 'img/a10.webp', 'img/a11.webp', 'img/a2.webp', 'img/a3.webp', 'img/a4.webp', 'img/a5.webp', 'img/a6.webp', 'img/a7.webp', 'img/a8.webp', 'img/a9.webp', 'img/bear1.webp', 'img/bear2.webp', 'img/bear_bg.webp', 'img/m0.webp', 'img/m1.webp', 'img/m2.webp', 'img/m3.webp', 'img/m4.webp', 'img/m5.webp', 'img/m6.webp', 'img/m7.webp', 'img/m8.webp', 'img/m9.webp', 'img/map1.webp', 'img/map2.webp', 'img/map3.webp', 'img/map4.webp', 'img/p_bunny.webp', 'img/p_capy.webp', 'img/p_cat.webp', 'img/p_dog.webp', 'img/p_fox.webp', 'img/p_koala.webp', 'img/p_panda.webp', 'img/p_penguin.webp', 'img/p_tiger.webp', 'img/p_uni.webp', 'img/run_bg.webp', 'img/run_bunny.webp', 'img/run_rock.webp', 'img/st1.webp', 'img/st2.webp', 'img/st3.webp', 'img/st4.webp', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))
});
