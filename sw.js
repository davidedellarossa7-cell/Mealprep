// Mealprep offline: salva l'app al primo avvio, poi funziona anche senza rete
const V="mealprep-v7",CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png","config.js","dishes.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||(u.hostname==="www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0);
  if(u.origin!==location.origin&&!font)return;
  // pagina: prima la rete (per gli aggiornamenti), se manca usa la copia salvata
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put("index.html",c));return x}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x})))});
