const CACHE='itb-rehab-v11';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./figure-v2.js?v=11'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('itb-rehab-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){
  e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(e.request,{cache:'no-store'});if(res.ok){if(new URL(e.request.url).pathname===new URL('./',self.registration.scope).pathname||new URL(e.request.url).pathname===new URL('./index.html',self.registration.scope).pathname)await c.put('./index.html',res.clone());return res}}catch{}return (await c.match('./index.html'))||Response.error()})());return
 }
 if(FILES.some(p=>new URL(p,self.registration.scope).href===e.request.url))e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(e.request))||fetch(e.request)})());
});
