const cacheName='lernland-0d9a9e587e14ea'
const files=["./index.html","./style.css","./core.js","./art.js","./games.js","./prizes.js","./cabin.js","./treehouse.js","./views.js","./playground.js","./kerstin.js","./thorsten.js","./lessons.js","./fips.js","./voice.js","./account.js","./journey.js","./pencil.js","./forest.js","./activities.js","./memory.js","./studio.js","./living.js","./app.js","./card-0.svg","./card-1.svg","./card-10.svg","./card-2.svg","./card-3.svg","./card-4.svg","./card-5.svg","./card-6.svg","./card-7.svg","./card-8.svg","./card-9.svg","./fox.svg","./friend-0.svg","./friend-1.svg","./friend-2.svg","./friend-3.svg","./friend-4.svg","./islands-small.svg","./islands.svg","./place-0.svg","./place-1.svg","./place-2.svg","./place-3.svg","./place-4.svg","./place-5.svg","./place-6.svg","./place-7.svg","./place-8.svg","./place-9.svg","./shoe0.svg","./shoe1.svg","./shoe2.svg","./shoe3.svg","./valley.svg","./icon-192.png","./icon-512.png","./app.webmanifest"]
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lernland-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const base=new URL(self.registration.scope).pathname
 if(!u.pathname.startsWith(base))return
 const file='./'+(u.pathname.slice(base.length)||'index.html')
 // Ein gespeicherter Link zur Landingpage startet ohne Netz das bereits geladene Spiel.
 if(file==='./lernland.html'&&e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match('./index.html'))))
  return
 }
 if(files.includes(file))e.respondWith(caches.open(cacheName).then(c=>c.match(file)).then(r=>r||fetch(e.request)))
})
