// Naikkan angka VERSI setiap kali mengunggah versi baru
const VERSI='matematika-v19';
const ASET=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "s-hitung.png", "s-tantangan.png", "s-rekor.png", "s-atur.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(ASET)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('matematika-')&&x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// ambil versi terbaru bila ada internet, pakai simpanan bila offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const salin=res.clone();caches.open(VERSI).then(c=>c.put(r,salin))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
