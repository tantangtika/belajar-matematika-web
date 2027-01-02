const CACHE='bm-site-v11';
const ASSETS=[
  './','./index.html','./manifest.webmanifest',
  './app/','./app/index.html','./app/manifest.webmanifest',
  './app/icon-192.png','./app/icon-512.png','./app/icon-maskable-512.png',
  './app/apple-touch-icon.png','./app/s-hitung.png','./app/s-tantangan.png',
  './app/s-rekor.png','./app/s-atur.png'
];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(ASSETS))
));
self.addEventListener('message',event=>{
  if(event.data&&event.data.type==='BM_SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bm-site-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
    return response;
  }).catch(()=>caches.match(request,{ignoreSearch:true}).then(hit=>hit|| (request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
