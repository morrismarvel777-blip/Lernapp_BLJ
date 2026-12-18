// Dieselben kleinen Illustrationen erscheinen im Zimmer, in der Auswahl und am Tier.
function prizeDefs(){
 const dark='#542e26',gold='#ffb529',sun='#ffe967',shine='#fff3bf',leaf='#49a55b'
 const paints=grad('chestBoards','#d77c40','#913f20')+grad('glaze','#68e4d4','#219caa','#176989')+grad('clay','#ffab67','#e06641','#a5422b')+
  grad('brass','#fff68a','#ffc433','#e97c14')+grad('felt','#54647f','#272a48')+
  grad('plush','#efa262','#a45637')+grad('berry','#ff9a88','#fa4357','#b11949')+
  grad('metal','#fffad8','#97d0d2','#43768b')+grad('seaGlobe','#68e8f2','#298ac4','#145189')+
  grad('glassLight','#fffece','#ffe569','#ff9f20')+grad('forestHat','#85c963','#337761')
 const s=(d,c,w=3)=>shape(d,c,dark,w)
 const stud=(x,y,r=3)=>dot(x,y,r+1,'#914518')+dot(x,y,r,gold)+dot(x-1,y-1,r/2,shine)
 const flip=body=>body+'<g transform="translate(100) scale(-1 1)">'+body+'</g>'
 const sprout=(x,y,a,size=1,c=leaf)=>group(x,y,size,s('M0 0Q-22-34 5-47Q25-23 0 0Z',c,2.5)+line('M0-3L3-34','#bbdc69',2.5),a)
 const bloom=sprout(50,65,-53,.72)+sprout(51,62,58,.66,'#69b53e')+line('M50 64Q55 50 49 36','#337445',5)+
  group(48,29,1,repeat(13,i=>group(0,0,1,oval(0,-18,6.7,12,'#bb531c')+oval(0,-19,5.6,10.5,i%2?sun:gold),i*360/13))+
  dot(0,0,15,dark)+dot(0,0,12,'#944521')+repeat(9,i=>group(0,0,1,dot(0,-8,1.4,'#e58b2b'),i*40))+dot(0,0,4,dark),-12)+
  s('M36 60H65L60 68Q82 92 60 95H40Q19 92 40 68Z','url(#glaze)')+box(33,58,35,7,'#89fbdf',3)+line('M37 77Q52 85 64 77',shine,3)+dot(41,86,3,'#9af5d8')
 const plant=sprout(46,62,-45,1.13)+sprout(51,52,14,1,'#6eb53a')+sprout(47,58,52,1,'#348651')+
  s('M21 56L31 90Q49 99 69 90L79 56Z','url(#clay)')+s('M19 49H81Q85 49 83 60Q50 67 17 60Q15 49 19 49Z','#ff9761')+
  line('M24 54H59M33 71L42 80L51 72L59 80L69 70',shine,3)+sprout(49,57,-12,.72,'#7abd3b')
 const bow=flip(s('M46 51L23 82L35 79L41 90L52 54Z','#d53460')+s('M50 40Q2 1 5 47Q4 85 50 54Z','url(#berry)')+
  line('M41 47L23 41M40 51L27 53','#a51e40',3)+line('M13 40Q12 26 22 30','#ffbfd1',4))+
  s('M41 37Q52 32 59 37Q63 49 58 58Q51 62 42 58Q38 53 41 37Z','#ff7597')+line('M46 41L46 50','#ffe5ca',3)
 const topper=s('M17 21Q47 11 83 21L77 72Q52 80 23 72Z','url(#felt)')+
  s('M17 21Q45 10 83 21Q55 33 17 21Z','#7e91aa',2)+s('M22 54Q50 62 78 54V71Q54 83 22 71Z','url(#berry)',2)+
  s('M22 67Q49 77 78 67Q110 68 91 81Q54 95 10 81Q-9 67 22 67Z','url(#felt)')+
  line('M28 31L31 48M14 74L26 78','#94a3b3',4)+group(52,50,.28,starPic,-10)
 const crown=s('M8 31L31 48L50 16L69 48L92 31L82 79Q50 88 18 79Z','url(#brass)')+
  s('M17 69Q51 64 83 69L82 81Q48 75 18 81Z',gold)+[ [8,30],[50,15],[92,30] ].map(([x,y])=>stud(x,y,5)).join('')+
  s('M50 37L61 51L50 65L39 51Z','url(#berry)',2)+line('M49 44L45 51M25 55L28 63',shine,3)+stud(24,74)+stud(76,74)
 const ranger=s('M16 65L24 37Q30 22 49 32Q71 23 75 39L83 71Z','url(#forestHat)')+line('M29 42Q30 34 40 36','#c9e796',4)+
  s('M18 54Q53 61 80 54L82 68Q49 79 16 68Z','#9d4725')+
  s('M17 66Q58 77 83 61Q109 61 93 77Q54 94 6 77Q-5 70 17 66Z','#428960')+line('M12 72Q46 81 73 74','#afd776',3)+
  s('M68 61Q65 27 92 10L92 31L85 37L91 37Q88 47 68 61Z','#ff7050',2)+line('M68 61L85 26',shine,2)+stud(68,61,5)
 const teddy=flip(dot(25,23,14,dark)+dot(25,23,11,'url(#plush)')+dot(25,23,6,'#f6bb82'))+
  flip(s('M43 51Q9 47 17 72Q23 83 39 70Z','url(#plush)'))+oval(50,68,23,25,dark)+oval(50,68,20,23,'url(#plush)')+
  oval(50,72,14,15,'#ffdea6')+flip(oval(26,82,14,15,dark)+oval(26,82,12,13,'url(#plush)')+oval(26,82,8,9,'#ffda99'))+
  oval(50,34,30,26,dark)+oval(50,34,27,24,'url(#plush)')+oval(50,43,16,12,'#ffe4b5')+
  flip(dot(37,30,4,dark)+dot(36,29,1.3,'white')+oval(29,38,4,2.4,'#e67d5f'))+
  oval(50,39,5.5,4,dark)+line('M50 40V45M44 45Q50 50 56 45',dark,2)+group(34,44,.32,bow)
 const planet=dot(45,39,33,dark)+dot(45,39,30,'url(#seaGlobe)')+
   shape('M19 25Q32 5 52 10L50 16L39 19L38 27L30 28L26 36L21 34Z M62 17Q76 27 74 42L65 36L57 42L52 33L46 31L53 23L61 25Z M24 42L33 39L44 45L41 54L34 62L29 52Z M58 55L68 52L63 59L58 60Z','#96d94e')+
  line('M24 24Q29 18 37 16','#fffbb0',3)
 const globe=line('M61 5A37 37 0 1 1 28 69L18 63M49 78V88',dark,7)+line('M61 5A37 37 0 1 1 28 69L18 63M49 78V88',gold,3)+
  use('earth')+s('M31 87H67L74 95H24Z','#b96535')+line('M36 89H60',shine,2)
 const lamp=line('M37 21Q34-1 50 3Q66-1 63 21',dark,4)+
  s('M21 35H79L70 85H30Z','url(#glassLight)')+shape('M50 75Q18 68 52 39Q49 52 61 54Q69 67 50 75Z','#ff9e14')+
  shape('M50 76Q37 71 52 55Q66 70 50 76Z',shine)+
  s('M16 34L34 20V14H66V20L84 34Z','url(#glaze)')+line('M31 28L43 21H58M29 42L34 62',shine,3)+
  s('M28 81H72L80 93H20Z','url(#glaze)')+stud(50,87)
 const balloon=s('M48 73C4 55 7 3 48 3C98 4 86 60 48 73Z','url(#berry)')+s('M48 72L42 80H54Z','#f54b58',2)+
  line('M48 81Q58 84 45 97',dark,2)+line('M27 31Q27 19 37 16','#fff5ee',6)+group(42,31,.31,starPic,-12)
 const scooter=[18,82].map(x=>dot(x,85,12,dark)+dot(x,85,9,'#294352')+dot(x,85,5,'#b9edef')+dot(x,85,2,'#466279')).join('')+
  line('M66 11L82 85',dark,9)+line('M66 11L82 85','#a6d6d7',5)+line('M52 12H84',dark,9)+line('M52 11H84','#43bab6',4)+
  s('M12 69Q29 62 35 80H63L74 55L79 68L68 88H30Q32 72 12 75Z','url(#berry)')+
  line('M18 70L28 73M37 83H60','#ffd99a',2)+line('M51 11H58M77 11H86','#c93647',6)+stud(70,29,5)
 const chest=box(6,37,89,58,dark,6)+box(9,40,83,52,'url(#chestBoards)',3)+line('M12 70H89M12 81H89','#74391e',2)+
   s('M5 56V38Q5 24 21 24H78Q95 24 95 38V56Z','url(#clay)')+line('M12 35Q13 29 23 29H76',shine,3)+
   flip(s('M17 25H25L23 38V92H14V38Z','url(#brass)',2)+stud(19,45,2)+stud(19,83,2))+
   box(6,54,88,7,dark,2)+box(6,54,88,4,gold,2)+s('M40 49H60V68Q50 77 40 68Z','url(#brass)',2)+dot(50,57,4,dark)+line('M50 58V65',dark,4)
 const items={bloom,plant,bow,topper,crown,ranger,teddy,globe,lamp,balloon,scooter,chest}
 return '<defs>'+paints+'<g id="earth">'+planet+'</g>'+Object.entries(items).map(([id,body])=>'<g id="toy-'+id+'">'+body+'</g>').join('')+'</defs>'
}
function wearHat(kind,hat){
 const item=learning.prizes.find(v=>v.hat&&v.key===hat)
 if(!item)return ''
 if(item.id==='bow')return use('toy-bow',kind===3?64:49,kind===3?14:7,1.09,-13)
 // Unterkante der Krempe folgt der Stirn zwischen den beiden Ohren.
 const scale=item.id==='ranger'?1.7:1.53
 return use('toy-'+item.id,200-50*scale,(kind===3?61:64)-(item.id==='crown'?77:82)*scale,scale)
}
