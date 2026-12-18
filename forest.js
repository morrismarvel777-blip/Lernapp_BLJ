// R = Start, S = Stern, # = Hindernis. Jede Karte hat eine Abzweigung und einen erzwungenen Umweg.
// Je zwölf geprüfte Grundrisse für 5×5, 6×6 und 7×7. Spiegelung und Drehung ändern die Aufgabe.
const forestMaps=[
 [
  '.#.../R..#S/...##/..###/#.###',
  '.####/.###./...../R#.##/##..S',
  '.#..S/R#.##/...../#...#/##...',
  '##.../#...#/#...#/#.#../R.##S',
  '##.../R...#/##.#S/.#.../....#',
  '##.../.#.#./...../#.##./R..#S',
  '#..##/#...#/R.#.S/#.###/..###',
  '##..#/#..##/#...#/R.#.S/..#.#',
  '...../#...#/#.#.S/R#..#/...##',
  '..#../..##./#.#../....#/R##.S',
  '..##./R###./.#.../...#S/##.##',
  '..###/.#.##/...##/R.##S/#....'
 ],
 [
  'R.###S/#..#../..##.#/#....#/...#../..#...',
  'R#..../..#.#S/#....#/....../###..#/####.#',
  '.#..../R##.#S/..#..#/#...../...#../..#...',
  'R...##/##.#../##.#.#/#..#.S/##.#.#/#....#',
  '...#../.#..../R.#.#./..##../.####./#####S',
  '..###S/R####./.#..../...#../#..#../##.##.',
  '....##/....../.#.#../.##..#/.#..../R.#.#S',
  'R...../.#.##./..####/.#.##S/....#./#.#...',
  '##..../#..###/R.####/#...#S/.#.#../.....#',
  '##..../.##.../....#./.###../R.###S/.#####',
  '...###/#..###/....#S/R##.#./#...#./##....',
  '...##./.##.../R#..#S/..#.##/#...##/###..#'
 ],
 [
  '....##S/...#.../R#.##.#/##.#.../...#.#./......./.##..##',
  '.######/..#####/#...#.#/#.#..../#.##.##/...#.../R#.###S',
  'R#.##.S/.#....#/.#..###/..#..../#....##/##.#..#/##....#',
  '..#..../#.#..../#....#S/...#.##/##.#..#/R##.#../.......',
  '......./#.....#/..#..##/.##..#./.#..#../R.#..../#.#..#S',
  '....##S/.##..#./.#.#.#./.#...../R.#.##./#..####/..#####',
  '##...../.##..#./...#.../#.#..#./R.##.#S/.##...#/....###',
  '...#..#/...#..S/.#.#..#/R...#.#/..##..#/.#...#./...#...',
  '##...##/##.#.##/##..#.S/#..##.#/R#.##../.....#./####...',
  '###.#../###..../#..#.#S/#.#...#/R.#.#../.##.##./....###',
  '##..###/#...###/..#..../.#.#.#./....##./R#.###./######S',
  '###..../...#.#./..#..#./..#.#../R#...#./...##../.#...#S'
 ]
]
function forestMap(level,index,turn){
 const rows=forestMaps[level][index].split('/'),size=rows.length,blocks=[]
 let pos,goal
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let a=turn>=4?size-1-x:x,b=y
  for(let k=0;k<turn%4;k++)[a,b]=[size-1-b,a]
  const cell=a+b*size,what=rows[y][x]
  if(what==='#')blocks.push(cell)
  if(what==='R')pos=cell
  if(what==='S')goal=cell
 }
 return {title:'Finde den Weg zum Stern!',size,pos,goal,blocks,trail:[pos],steps:0,
  routeId:[level,index,turn].join('-'),scenery:(turn+index)%3}
}
function newForest(l){
 return forestMap(l,Math.floor(Math.random()*forestMaps[l].length),Math.floor(Math.random()*8))
}
function adjacent(size,a,b){
 return Number.isInteger(a)&&Number.isInteger(b)&&b>=0&&b<size*size&&a>=0&&a<size*size&&
  Math.abs(a%size-b%size)+Math.abs(Math.floor(a/size)-Math.floor(b/size))===1
}
// Breitensuche ab der tatsächlichen Position, auch wenn das Kind in einer Sackgasse steht.
function pathToStar(board){
 const {size,pos,goal,blocks}=board,wall=new Set(blocks),from=new Map([[pos,null]]),queue=[pos]
 for(const here of queue){
  if(here===goal){
   const path=[]
   for(let i=here;i!==null;i=from.get(i))path.push(i)
   return path.reverse()
  }
  for(const there of [here-size,here+1,here+size,here-1]){
   if(!adjacent(size,here,there)||wall.has(there)||from.has(there))continue
   from.set(there,here);queue.push(there)
  }
 }
 return []
}
function prepareForest(round){
 // Unberührte Aufgaben aus dem alten freien Raster erhalten eine neue Strecke.
 if(!round.routeId&&round.trail?.length<=1&&!round.tries){
  const task={...newForest(round.l),l:round.l}
  task.tag=task.routeId
  Object.assign(round,task,{original:{...task,trail:task.trail.slice()}})
 }
 round.trail??=[round.pos]
 round.steps??=round.trail.length-1
}
function walkForest(board,to){
 if(board.done||board.pos===board.goal||!adjacent(board.size,board.pos,to))return 'edge'
 if(board.blocks.includes(to))return 'blocked'
 const cut=board.trail.indexOf(to)
 if(cut>=0)board.trail.length=cut+1
 else board.trail.push(to)
 board.pos=to
 board.steps=(board.steps||0)+1
 return to===board.goal?'finish':'move'
}
function forestStone(){
 return oval(50,82,43,10,'#28562e55')+shape('M7 70L20 39L49 21L77 32L94 63L81 82L34 87L13 80Z','#576a80','#344f56',3)+
  shape('M9 69L22 39L48 24L63 36L51 67L23 76Z','#9dafbc')+shape('M50 24L77 34L92 63L52 67L62 39Z','#8394a8')+
  line('M22 51L29 40L42 33','#d2dce1',5)+line('M60 29Q71 27 79 38','#76ae4f',8)
}
function forestArt(i){
 const seed=(i*17+g.goal*7+g.pos%2)%11
 if(seed%4===0)return forestStone()
 return oval(50,86,40,8,'#295f3359')+use(['pine','fir','spruce'][seed%3],50,87,.52)+
 (seed%3===1?use('mushroom',79,89,.4):'')
}
function forestBot(){
 return oval(50,88,40,8,'#26413445')+
  box(16,72,26,21,'#215161',7)+box(58,72,26,21,'#215161',7)+
  group(0,-3,1,botPic())+line('M44 74H56','#e97f28',4)
}
function forestHint(){
 if(g.done||id!=='robot'||screen!=='game'||modal.open)return
 const next=pathToStar(g)[1]
 if(next===undefined)return
 const direction=next===g.pos+1?'rechts':next===g.pos-1?'links':next<g.pos?'oben':'unten'
 $('.forestGrid [data-cell="'+next+'"]').classList.add('nextStep')
 $('#hint').textContent='Ein Feld nach '+direction+'.'
 tone(742,.12)
}
function drawRobot(){
 g.steps??=Math.max(0,g.trail.length-1)
 const s=g.size,directions=[['Oben',-s,'north'],['Links',-1,'west'],['Rechts',1,'east'],['Unten',s,'south']]
 $('#board').innerHTML=`<div class="forestPlay">
  <div class="forestEdge biome${g.scenery||0}"><div class="forestGrid" role="group" aria-label="Wald mit ${s} Reihen und ${s} Spalten" style="--side:${s}">
   ${repeat(s*s,i=>{
    const wall=g.blocks.includes(i)
    return `<button type="button" tabindex="-1" data-cell="${i}" class="forestTile${wall?' blocked':i===g.goal?' goal':''}" onclick="forestTap(${i})">
    ${wall?svg(forestArt(i)):i===g.goal?star():i===g.trail[0]?'<i class="startPad"></i>':''}</button>`
   })}
   <div class="forestBot" aria-hidden="true">${svg(forestBot())}</div>
  </div></div>
  <div class="forestPanel">
   <div class="forestCount" role="status"></div>
   <div class="forestPad" role="group" aria-label="Roboter steuern">
    ${directions.map(([label,d,cls])=>btn(arrow,'moveBot('+d+')','drive '+cls,label)).join('')}
    <span aria-hidden="true">${svg(botPic())}</span>
   </div>
   <div class="forestActions">${btn(icon('M9 5L3 11L9 17M4 11H14Q20 11 20 19'),'backtrack()','trailBack','Einen Schritt zurück')+
     btn(star()+'Tipp','forestHint()','trailHint','Nächsten Schritt zeigen')}</div>
  </div>
 </div><p class="help forestHelp">Tippe auf ein Nachbarfeld oder steuere mit den Pfeilen.</p>`
 updateForest()
 bindForest($('.forestGrid'))
}
function updateForest(){
 const s=g.size,bot=$('.forestBot')
 bot.style.transform='translate('+g.pos%s*100+'%,'+Math.floor(g.pos/s)*100+'%)'
 document.querySelectorAll('.forestTile').forEach((cell,i)=>{
  const here=i===g.pos,block=g.blocks.includes(i),near=adjacent(s,g.pos,i)&&!block
  cell.classList.toggle('stepped',!here&&g.trail.includes(i))
  cell.classList.toggle('reachable',near)
  cell.classList.remove('nextStep')
  const label=here?'Roboter':block?'Hindernis':i===g.goal?'Stern':near?'Freier Nachbarschritt':'Weg'
  cell.setAttribute('aria-label',label+', Zeile '+(Math.floor(i/s)+1)+', Spalte '+(i%s+1))
 })
 $('.trailBack').disabled=g.trail.length<2
 $('.forestCount').textContent=g.steps+(g.steps===1?' Schritt':' Schritte')
}
function backtrack(){
 if(g.trail.length>1)moveBot(g.trail.at(-2)-g.pos)
}
function forestTap(i){
 if(g.done||modal.open||id!=='robot'||screen!=='game'||i===g.pos)return
 if(!adjacent(g.size,g.pos,i)){$('#hint').textContent='Gehe immer ein Feld weiter.';return}
 moveBot(i-g.pos)
}
function moveBot(d){
 if(g.done||modal.open||id!=='robot'||screen!=='game')return
 const target=g.pos+d
 const action=walkForest(g,target)
 if(action==='edge'){$('#hint').textContent='Hier ist der Waldrand.';return}
 if(action==='blocked'){
  const b=$('.forestGrid [data-cell="'+target+'"]')
  if(!reduced())b.animate?.([{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'0'}],260)
  retry();checkpoint();return
 }
 $('#hint').textContent='';updateForest();tone(396+g.steps%5*29,.11)
 if(action==='finish')win()
 else checkpoint()
}
function bindForest(board){
 let start
 board.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||g.done)return
  const tile=e.target.closest('[data-cell]')
  if(!tile)return
  start={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false,fromBot:+tile.dataset.cell===g.pos}
  tile.setPointerCapture(e.pointerId)
 }
 board.onpointermove=e=>{
  if(!start||start.id!==e.pointerId||g.done||modal.open)return
  const dx=e.clientX-start.x,dy=e.clientY-start.y
  if(!start.drag&&Math.hypot(dx,dy)<10)return
  start.drag=true
  if(!start.fromBot)return
  const r=board.getBoundingClientRect(),col=Math.floor((e.clientX-r.left)*g.size/r.width),row=Math.floor((e.clientY-r.top)*g.size/r.height)
  if(col<0||col>=g.size||row<0||row>=g.size)return
  const t=row*g.size+col
  if(adjacent(g.size,g.pos,t)&&!g.blocks.includes(t))moveBot(t-g.pos)
 }
 board.onpointerup=e=>{
  if(!start||start.id!==e.pointerId)return
  const {x,y,drag,fromBot}=start
  start=null
  if(!drag)return
  const stop=e=>{e.stopImmediatePropagation();e.preventDefault()}
  board.addEventListener('click',stop,{capture:true,once:true})
  setTimeout(()=>board.removeEventListener('click',stop,true),300)
  const dx=e.clientX-x,dy=e.clientY-y
  if(!fromBot&&Math.max(Math.abs(dx),Math.abs(dy))>=22)moveBot(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):g.size*Math.sign(dy))
 }
 board.onpointercancel=()=>{start=null}
}
window.addEventListener('keydown',e=>{
 if(screen!=='game'||id!=='robot'||modal.open||g.done||e.altKey||e.ctrlKey||e.metaKey)return
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-g.size,ArrowDown:g.size}[e.key]
 if(d){e.preventDefault();if(!e.repeat)moveBot(d)}
})
