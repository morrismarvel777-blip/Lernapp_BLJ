const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'}
const server=http.createServer((req,res)=>{
 if(req.url==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK')}
 const file=req.url.split('?')[0].slice(1)||'index.html',ext=file.split('.').pop()
 if(!/^[a-z0-9-]+\.[a-z]+$/.test(file)||!Object.hasOwn(types,ext)){res.writeHead(404);return res.end()}
 fs.readFile(path.join(__dirname,file),(err,data)=>{
 if(err){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':types[ext]+(ext==='png'?'':'; charset=utf-8'),'Cache-Control':'no-cache'})
 res.end(data)
 })
})
const port=Number(process.env.PORT)||4173,host=process.env.PORT?'0.0.0.0':'127.0.0.1'
server.listen(port,host,()=>console.log('Lernland bereit auf '+host+':'+port))
