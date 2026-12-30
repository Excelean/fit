// Keeps the app opening without internet. Pages: newest first, saved copy as backup. Libraries: saved copy first.
const C='excelean-gym-1',V='https://www.gstatic.com/firebasejs/10.12.2/',LIB=[V+'firebase-app.js',V+'firebase-auth.js',V+'firebase-firestore.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon.png',...LIB])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('excelean-gym-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const keep=x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
 if(u.origin===location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));
 else if(LIB.includes(r.url)||/^fonts\./.test(u.hostname))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(keep)))});
