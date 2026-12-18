const fs=require('node:fs'),crypto=require('node:crypto')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const pictures=Object.fromEntries(fs.readdirSync('.').filter(f=>f.endsWith('.svg')).sort().map(f=>[f,'data:image/svg+xml;base64,'+fs.readFileSync(f).toString('base64')]))
const page=read('index.html')
const scripts=Array.from(page.matchAll(/<script src="(.*?)"><\/script>/g),r=>r[1])
const files=['index.html','style.css',...scripts,...Object.keys(pictures),'icon-192.png','icon-512.png','app.webmanifest']
const hash=crypto.createHash('sha256')
for(const path of files)hash.update(fs.readFileSync(path))
const version=hash.digest('hex').slice(0,14)
const sw=`const cacheName='lernland-${version}'
const files=${JSON.stringify(files.map(f=>'./'+f))}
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
`
const html=page.replace('<link rel="apple-touch-icon" href="icon-192.png">','').replace(/<link rel="manifest"[^>]+>/,'')
 .replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+read(f).replace(/if\('serviceWorker'.+register.+/,'')+'</script>')
 .replaceAll('fox.svg',pictures['fox.svg'])
 .replace('<body>',()=>'<body><script>const inlinePictures='+JSON.stringify(pictures)+'</script>')
 .replace('</html>',()=>'\n<!--\n'+read('Fredoka-Lizenz.txt')+'\n--></html>')
for(const [,src] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(src)
for(const [path,content] of Object.entries({'sw.js':sw,'spiel.html':html})){
 if(process.argv.includes('--check')){
  if(read(path)!==content)throw Error(path+' ist veraltet. Bitte node build.cjs ausführen.')
 }else fs.writeFileSync(path,content)
}
console.log('Lernland',version,'·',files.length,'Offline-Ressourcen')
