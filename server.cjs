const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const {onlineVoice}=require('./tibble.cjs')
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'}
function createServer(voice=onlineVoice()){
 return http.createServer(async(req,res)=>{
  const endpoint=req.url.split('?')[0]
  function status(code,data){
   res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'})
   res.end(JSON.stringify(data))
  }
  if(endpoint==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK')}
  if(endpoint==='/api/tibble/status'&&req.method==='GET')return status(200,{enabled:voice.enabled})
  if(endpoint.startsWith('/api/tibble/')){
   if(req.method!=='POST')return status(405,{error:'method'})
   if(req.headers['x-lernland']!=='speech'||req.headers['sec-fetch-site']==='cross-site')
    return status(403,{error:'origin'})
   if(req.headers['transfer-encoding']||Number(req.headers['content-length']||0)!==0||endpoint!==req.url)
    return status(400,{error:'request'})
   const key=endpoint.slice('/api/tibble/'.length)
   try{
    const data=await voice.read(key)
    res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':data.length,'Cache-Control':'no-store'})
    return res.end(data)
   }catch(error){
    const codes={unknown:404,disabled:503,busy:429,voice:503,credit:503,account:503,billing:503,provider:502,storage:503}
    const code=Object.hasOwn(codes,error.code)?error.code:'provider'
    return status(codes[code],{error:code})
   }
  }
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
 const local=process.argv.includes('--local')
 const port=local?4181:Number(process.env.PORT)||4173
 const host=!local&&process.env.PORT?'0.0.0.0':'127.0.0.1'
 const app=createServer()
 app.listen(port,host,()=>{
  console.log('Lernland bereit auf '+host+':'+port)
  if(local&&process.platform==='win32'){
   const env={...process.env}
   delete env.ELEVENLABS_API_KEY
   require('node:child_process').execFile('powershell.exe',['-NoProfile','-Command',"Start-Process -FilePath 'http://127.0.0.1:4181/'"],{windowsHide:true,env},err=>{
    if(err)console.log('Öffne http://127.0.0.1:4181/ im Browser.')
   })
  }
 })
}
module.exports={createServer}
