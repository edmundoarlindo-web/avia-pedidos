const V='avia-cozinha-fb2bbe87cb';
const ARQ=["./", "index.html", "manifest.webmanifest", "receitas.enc.json", "config.json", "img/AV01.webp", "img/AV02.webp", "img/AV03.webp", "img/AV04.webp", "img/AV05.webp", "img/AV06.webp", "img/AV07.webp", "img/AV08.webp", "img/AV09.webp", "img/AV10.webp", "img/AV11.webp", "img/AV12.webp", "img/AV13.webp", "img/AV14.webp", "img/AV15.webp", "img/AV16.webp", "img/apple-touch-icon.png", "img/flor_cabecalho.png", "img/flor_icone.png", "img/icone-192.png", "img/icone-512.png", "img/logo_avia_creme.png", "fonts/Poppins-Bold.ttf", "fonts/Poppins-Medium.ttf", "fonts/Poppins-Regular.ttf"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('config.json')){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>{const f=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>m);return m||f}));
});
