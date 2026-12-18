// Gemeinsame, browserunabhängige Regeln für Alter, Lernstufe und Spielstand.
const learning = (() => {
 // Die Schlüssel aus den ersten Spielständen bleiben für Hüte und Deko gültig.
 const prizes = [
  {id:'bloom',key:'🌻',name:'Sonnenblume',stars:3},
  {id:'plant',key:'🪴',name:'Zimmerpflanze',stars:6},
  {id:'bow',key:'🎀',name:'Schleife',stars:9,hat:true},
  {id:'teddy',key:'🧸',name:'Teddy',stars:12},
  {id:'balloon',key:'🎈',name:'Ballon',stars:15},
  {id:'topper',key:'🎩',name:'Zylinder',stars:18,hat:true},
  {id:'globe',key:'globe',name:'Globus',stars:22},
  {id:'lamp',key:'lamp',name:'Laterne',stars:26},
  {id:'scooter',key:'🛴',name:'Roller',stars:31},
  {id:'crown',key:'👑',name:'Krone',stars:36,hat:true},
  {id:'ranger',key:'ranger',name:'Federhut',stars:42,hat:true},
  {id:'chest',key:'chest',name:'Schatztruhe',stars:50}
 ]
 const original=['🌻','🎩','🪴','👑','🧸','🎀','🛴','🎈']
 function keepPrizes(kid){
  if(kid.keptPrizes!==undefined)return false
  kid.keptPrizes=original.filter((key,i)=>kid.stars>i||kid.hat===key||kid.decor?.includes(key))
  return true
 }
 const unlocked=(kid,item)=>kid.stars>=item.stars||!!kid.keptPrizes?.includes(item.key)
 const placed=(kid,item)=>item.hat?kid.hat===item.key:!!kid.decor?.includes(item.key)
 function equip(kid,item){
  if(!item||!unlocked(kid,item))return false
  const active=placed(kid,item)
  if(item.hat)kid.hat=active?'':item.key
  else kid.decor=active?kid.decor.filter(k=>k!==item.key):[...(kid.decor||[]),item.key]
  return true
 }
 const nextPrize=kid=>prizes.find(item=>!unlocked(kid,item))
 const copy = data => JSON.parse(JSON.stringify(data))
 const ageLevel = age => Math.min(2, Math.max(0, Math.floor((age - 3) / 2)))
 function ageOf(birth, today = new Date()) {
  if (!/^\d{4}-\d\d-\d\d$/.test(birth)) return NaN
  const [year, month, day] = birth.split('-').map(Number)
  const date = new Date(year, month-1, day)
  if (date.getDate() !== day || date.getMonth() !== month-1 || date.getFullYear() !== year) return NaN
  const birthdayAhead = month > today.getMonth()+1 || (month === today.getMonth()+1 && day > today.getDate())
  return today.getFullYear() - year - Number(birthdayAhead)
 }
 function adjust(kid, today) {
  const age = ageOf(kid.birth, today)
  if (!Number.isFinite(age) || age === kid.age) return false
  const delta = ageLevel(age) - ageLevel(kid.age)
  for (const stat of Object.values(kid.stats)) {
   stat.level = Math.max(0, Math.min(2, stat.level + delta))
   if (delta) stat.run = 0
  }
  kid.age = age
  return true
 }
 function prepare(kid) {
  kid.voice ??= true
  kid.music ??= kid.sound!==false
  kid.seconds ??= 0
  kid.layout ??= {}
  kid.furniture ??= []
  kid.theme ??= 0
  kid.drafts ??= {}
  kid.review ??= {}
  return kid
 }
 function snapshot(kid, key, round) {
  if (round.done) return
  const {path, busy, ...rest} = round
  prepare(kid).drafts[key] = copy(rest)
 }
 function start(kid, key, create, repeat=false) {
  prepare(kid)
  if (kid.drafts[key]) return copy(kid.drafts[key])
  const original = repeat && kid.review[key] ? copy(kid.review[key].task) : create()
  return {...copy(original), original, tries:0, used:[], selected:[], counted:[], miss:false, done:false}
 }
 function mistake(round) {
  if (round.done) return false
  round.miss = true
  round.tries = (round.tries || 0) + 1
  return round.tries >= 3
 }
 // Lokale Kalendertage, auch über die Sommerzeit hinweg. Keine Tageswerte rückwirkend schätzen.
 function dayKey(date){
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('-')
 }
 function week(kid,now=new Date()){
  return Array.from({length:7},(_,i)=>{
   const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i,12)
   const key=dayKey(date)
   const entry=kid.days?.[key]
   return {date,key,seconds:entry?.seconds??(kid.day===date.toDateString()?kid.seconds||0:0),
    rounds:entry?.rounds||0,wins:entry?.wins||0,first:entry?.first||0}
  })
 }
 function daily(kid,now=new Date()){
  const key=dayKey(now)
  kid.days??={}
  if(!kid.days[key]){
   const keep=week(kid,now).map(x=>x.key)
   for(const k of Object.keys(kid.days))if(!keep.includes(k))delete kid.days[k]
   kid.days[key]={seconds:kid.day===now.toDateString()?kid.seconds||0:0,rounds:0,wins:0,first:0}
  }
  return kid.days[key]
 }
 function tick(kid,now=new Date()){
  const log=daily(kid,now)
  if(kid.day!==now.toDateString()){kid.day=now.toDateString();kid.seconds=0}
  log.seconds=++kid.seconds
 }
 function medals(kid){
  const wins=(...keys)=>keys.reduce((n,k)=>n+(kid.stats[k]?.wins||0),0)
  const visits=new Set(Object.keys(kid.stats).filter(k=>kid.stats[k].wins).map(k=>k.split('-')[0])).size
  return [
   ['Rechenkönig','Plus oder Minus',wins('0-plus','0-minus'),5,0],
   ['Buchstabenprofi','Anlaut, Schreiben oder Wörter',wins('1-letter','1-trace','1-word'),5,1],
   ['Tierexperte','Tierspuren oder Füttern',wins('3-feed','3-animal'),5,3],
   ['Eismeister','Eis verkaufen',wins('2-ice'),5,2],
   ['Bühnenstar','Töne nachspielen',wins('4-band','4-music'),5,4],
   ['Weltenbummler','Verschiedene Welten',visits,10,7]
  ].map(([name,task,count,goal,icon])=>({name,task,count,goal,icon,won:count>=goal}))
 }
 function complete(kid, key, round, success) {
  if (round.done) return false
  prepare(kid)
  round.done = true
  const log=daily(kid)
  log.rounds++
  const memory=key.split('-')[1]==='memory'
  const clean=memory?!round.peeked&&round.turns===round.items.length/2:!round.miss
  if(success){log.wins++;if(clean)log.first++}
  delete kid.drafts[key]
  if (!success || round.miss) kid.review[key] = {status:success?'orange':'red', task:copy(round.original)}
  else if (round.repeating) delete kid.review[key]
  const stat = kid.stats[key] ??= {wins:0, level:ageLevel(kid.age), run:0}
  stat.prev = round.tag
  if (success) {stat.wins++; kid.stars++}
  // Beim Memory zählen Erkundungszüge zum Spiel. Viele Züge beeinflussen nur die nächste Stufe.
  const tricky=memory?round.peeked||round.turns>round.items.length:round.miss
  stat.run = tricky || !success ? Math.min(0,stat.run)-1 : Math.max(0,stat.run)+1
  if (stat.run >= 3 || stat.run <= -2) {
   stat.level = Math.min(2, Math.max(0,stat.level + Math.sign(stat.run)))
   stat.run = 0
  }
  return true
 }
 return {week,tick,medals,prizes,keepPrizes,unlocked,placed,equip,nextPrize,ageOf, ageLevel, adjust, prepare, snapshot, start, mistake, complete}
})()
if (typeof module !== 'undefined') module.exports = learning
