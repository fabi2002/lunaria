// Lunaria Service Worker: macht die App offline nutzbar. Läuft nur auf dem Gerät, ohne Server.
const V='lunaria-2026-12-17-3';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // Seite: zuerst aus dem Speicher, im Hintergrund aktualisieren
    e.respondWith(caches.open(V).then(async c=>{const key=r.mode==='navigate'?'index.html':r;const hit=await c.match(key);
      const net=fetch(r).then(res=>{if(res.ok&&r.mode!=='navigate')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net}));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    // Schriften einmal laden und dann offline behalten
    e.respondWith(caches.open(V+'-fonts').then(async c=>(await c.match(r))||fetch(r).then(res=>{c.put(r,res.clone());return res})));
  }
});
