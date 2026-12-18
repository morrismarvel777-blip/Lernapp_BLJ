const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'}
// Nur diese beiden öffentlichen Medien werden aus dem Projektverzeichnis gelesen.
const mediaFiles={
 '/werbereel.mp4':{type:'video/mp4',name:'Lernland-Werbereel.mp4',files:["Lernland_Werbereel 3.mp4","Lernland_Werbereel 3 (1).mp4","Lernland_Werbereel.mp4","werbereel.mp4"]},
 '/plakat.pdf':{type:'application/pdf',name:'Lernland-Plakat-A4.pdf',files:["Lernland_Plakat_A4 2.pdf","Lernland_Plakat_A4 2 (1).pdf","Lernland_Plakat_A4.pdf","plakat.pdf"]}
}
async function serveMedia(req,res,endpoint){
 const spec=mediaFiles[endpoint]
 let stat,filename
 for(const file of spec.files){
  filename=path.join(__dirname,file)
  try{
   const candidate=await fs.promises.stat(filename)
   if(candidate.isFile()&&candidate.size>0){stat=candidate;break}
  }catch(err){
   if(err.code!=='ENOENT'){res.writeHead(500);return res.end()}
  }
 }
 if(!stat){res.writeHead(404,{'Cache-Control':'no-store'});return res.end()}
 const {size}=stat
 const download=req.url.split('?')[1]==='download=1'
 const headers={
  'Content-Type':spec.type,
  'Content-Disposition':(download?'attachment':'inline')+'; filename="'+spec.name+'"',
  'Accept-Ranges':'bytes',
  'X-Content-Type-Options':'nosniff',
  'Cache-Control':'no-cache'
 }
 let start=0,end=size-1,status=200
 const range=req.method==='GET'&&req.headers.range
 if(range){
  const parts=/^bytes=(\d*)-(\d*)$/.exec(range)
  if(parts&&parts[1]){
   start=Number(parts[1])
   if(parts[2])end=Math.min(end,Number(parts[2]))
  }else if(parts&&parts[2])start=Math.max(0,size-Number(parts[2]))
  else start=size
  if(start>end||start>=size){
   res.writeHead(416,{'Content-Range':'bytes */'+size})
   return res.end()
  }
  headers['Content-Range']='bytes '+start+'-'+end+'/'+size
  status=206
 }
 headers['Content-Length']=end-start+1
 res.writeHead(status,headers)
 if(req.method==='HEAD')return res.end()
 const stream=fs.createReadStream(filename,{start,end})
 stream.on('error',()=>res.destroy())
 res.on('close',()=>stream.destroy())
 stream.pipe(res)
}
function createServer(){
 return http.createServer((req,res)=>{
  const endpoint=req.url.split('?')[0]
  if(endpoint==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK')}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
  if(Object.hasOwn(mediaFiles,endpoint))return serveMedia(req,res,endpoint)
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
