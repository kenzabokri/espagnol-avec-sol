/* Garde l'appli dans l'appareil : elle s'ouvre sans Internet. */
const V="espagnol-avec-sol-4ca8d316",FICHIERS=["./","index.html","manifest.webmanifest","style.css","polices.css","cours-a1.js","cours-a2.js","cours-b.js","mots-a.js","mots-b.js","themes.js","sons.js","chansons.js","histoires.js","dessins.js","coeur.js","jeux.js","atelier.js","musique.js","culture.js","pratique.js","appli.js","gemini.js","app.js","polices/asap-latin-ext.woff2","polices/asap-latin.woff2","polices/sansita-latin-700.woff2","polices/sansita-latin-800.woff2","polices/sansita-latin-ext-700.woff2","polices/sansita-latin-ext-800.woff2","icones/icone-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("espagnol-avec-sol-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="maj")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>(e.request.mode==="navigate"?await c.match("index.html"):await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
