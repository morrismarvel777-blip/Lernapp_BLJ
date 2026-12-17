const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'}
const server=http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html',ext=file.split('.').pop()
 if(!/^[a-z0-9-]+\.[a-z]+$/.test(file)||!Object.hasOwn(types,ext)){res.writeHead(404);return res.end()}
 fs.readFile(path.join(__dirname,file),(err,data)=>{
 if(err){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':types[ext]+(ext==='png'?'':'; charset=utf-8'),'Cache-Control':'no-cache'})
 res.end(data)
 })
})
server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('Lernland auf http://127.0.0.1:4173/'))
