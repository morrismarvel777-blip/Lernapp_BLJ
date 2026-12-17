const cacheName='lernland-v6'
const files=['./','./index.html','./style.css','./app.js','./art.js','./games.js','./kerstin.js','./thorsten.js','./voice.js','./views.js','./playground.js','./fox.svg','./icon-192.png','./icon-512.png','./app.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lernland-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))})
