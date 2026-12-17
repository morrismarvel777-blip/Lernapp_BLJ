const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'}
function createServer(){
 return http.createServer((req,res)=>{
  const endpoint=req.url.split('?')[0]
  if(endpoint==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK')}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
  const file=endpoint.slice(1)||'index.html',ext=file.split('.').pop()
  if(!/^[a-z0-9-]+\.[a-z]+$/.test(file)||!Object.hasOwn(types,ext)){res.writeHead(404);return res.end()}
  fs.readFile(path.join(__dirname,file),(err,data)=>{
   if(err){res.writeHead(404);return res.end()}
   res.writeHead(200,{'Content-Type':types[ext]+(ext==='png'?'':'; charset=utf-8'),'Cache-Control':'no-cache'})
   res.end(data)
  })
 })
}
if(require.main===module){
 const port=Number(process.env.PORT)||4173
 const host=process.env.PORT?'0.0.0.0':'127.0.0.1'
 createServer().listen(port,host,()=>console.log('Lernland bereit auf '+host+':'+port))
}
module.exports={createServer}
