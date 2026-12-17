// Gemeinsame, browserunabhängige Regeln für Alter, Lernstufe und Spielstand.
const learning = (() => {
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
 function complete(kid, key, round, success) {
  if (round.done) return false
  prepare(kid)
  round.done = true
  delete kid.drafts[key]
  if (!success || round.miss) kid.review[key] = {status:success?'orange':'red', task:copy(round.original)}
  else if (round.repeating) delete kid.review[key]
  const stat = kid.stats[key] ??= {wins:0, level:ageLevel(kid.age), run:0}
  stat.prev = round.tag
  if (success) {stat.wins++; kid.stars++}
  stat.run = round.miss || !success ? Math.min(0,stat.run)-1 : Math.max(0,stat.run)+1
  if (stat.run >= 3 || stat.run <= -2) {
   stat.level = Math.min(2, Math.max(0,stat.level + Math.sign(stat.run)))
   stat.run = 0
  }
  return true
 }
 return {ageOf, ageLevel, adjust, prepare, snapshot, start, mistake, complete}
})()
if (typeof module !== 'undefined') module.exports = learning
