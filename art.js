// Illustrationen für die Alp, das Reisetagebuch und die Spiele
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const svg=(content,box='0 0 100 100',cls='')=>`<svg viewBox="${box}" class="${cls}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${content}</svg>`
const use=(id,x=0,y=0,s=1,r=0)=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`
const group=(x,y,s,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const dot=(x,y,r,c)=>oval(x,y,r,r,c)
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const shape=(d,c,line='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const line=(d,c,w=3)=>shape(d,'none',c,w)
const grad=(id,...cs)=>`<linearGradient id="${id}" x2="0" y2="1">${cs.map((c,i)=>`<stop offset="${i/(cs.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const ink='#27414b',cocoa='#512e28',milk='#fff9df'
let seed=303
const randArt=()=>((seed=Math.imul(16807,seed)>>>0)%65536)/65536
const scatter=(n,fn)=>repeat(n,i=>fn(i,randArt(),randArt(),randArt()))
function pineTree(light,mid,dark){
 return box(-6,-93,12,102,'#704433',4)+
 [0,-37,-69].map((y,i)=>group(0,y,1-.22*i,shape('M-3-95Q0-107 4-95Q16-51 46-17Q54-7 28-10Q33-1 16-5Q0 5-20-6Q-34-1-30-11Q-57-5-46-20Q-17-53-3-95',dark)+shape('M-3-96Q1-109 6-88Q23-41 39-27Q30-21 18-30Q20-13 4-23Q-4-11-16-23Q-21-16-41-25Q-19-48-3-96',mid)+shape('M-3-95Q1-108 3-94L-10-42L-15-50L-28-39Z',light))).join('')
}
const petal=(c)=>repeat(7,i=>group(0,0,1,oval(0,-8,4.3,8,c),i*51.43))+dot(0,0,6,'#f3971e')+dot(0,-1,5,'#ffd632')
function cottage(roof='#ed6143',wall='#ffe4a0'){
 return box(-51,-39,102,65,wall,3)+box(24,-85,13,42,'#af4d3c')+box(21,-87,19,6,'#ffb776',2)+
 shape('M-51-34L-14-80H17L51-34Z',wall)+shape('M-10-88H24L66-34H25Z',roof)+
 shape('M22-29H53V-37H22L-11-81L-50-36V-21L-10-65Z','#b65737')+
 line('M-62-31L-11-85L29-33H63',roof,10)+box(-23,-12,23,38,'#885337',4)+dot(-5,9,2,'#ffd64e')+
 dot(-11,-42,10,'#fff8cb')+dot(-11,-42,7,'#498ca0')+
 [-44,9,32].map(x=>box(x,-14,13,17,'#58616a',1)+box(x+1,-13,10,13,'#8adadf',1)+box(x+4,-13,2,14,'#fff2c3')+box(x-2,2,17,4,'#b55e38')).join('')+box(-54,22,108,4,'#ab6237')
}
const starPath='M48 10Q53 3 59 18L67 33L87 36Q99 38 89 49L75 62L78 82Q79 95 67 88L50 79L31 89Q19 95 22 81L25 62L10 47Q2 38 15 36L35 33Z'
const starPic=shape(starPath,'#ffbd16','#ba611f',5)+shape('M13 42L38 38L50 15L62 39L86 42L49 58L25 82L30 59Z','#ffe850')+line('M41 40L49 24','#fffcd3',5)
const bookPic=shape('M5 24Q25 13 50 24Q76 12 95 24V83Q72 73 51 86Q27 74 5 83Z','#268e91',ink,4)+shape('M11 18Q27 9 50 22Q74 9 89 18V74Q64 68 50 80Q29 68 11 74Z','#fff1bd','#935430',3)+shape('M16 20Q33 13 49 25V75Q34 63 16 68Z',milk)+line('M50 24V75','#dca96a')+group(14,25,.32,starPic,-5)+line('M22 59L38 61M59 35L78 31M59 45L71 42M59 55L78 50','#c38146',3)+shape('M69 15V38L77 32L84 35V14Z','#fa5b3d')
const hutPic=shape('M44 88Q51 59 30 40H74Q55 54 68 88L80 94H25Z','#9b532e','#63372b',3)+dot(30,36,26,'#228356')+dot(53,28,27,'#4eab46')+dot(77,43,21,'#3f993f')+dot(28,28,17,'#8bc935')+dot(48,17,12,'#a1d641')+group(54,60,.48,cottage())+box(19,70,70,7,'#a8572f',3)+line('M34 76L29 97M50 76L45 97M33 82H48M31 90H47','#703b29',4)
const duckPic=oval(49,86,43,6,'#279caf')+shape('M12 55Q43 66 55 44Q85 33 86 61C88 96 15 93 12 55Z','#ffbd1e','#a85a19',3)+dot(64,36,26,'#ac631f')+dot(64,36,23,'#ffdb33')+shape('M77 41Q87 36 98 44Q89 55 77 49Z','#ff792d','#ce5422',2)+dot(70,31,5,cocoa)+dot(71,29,1.8,'white')+oval(56,44,6,3,'#ff9054')+shape('M23 52Q55 44 61 62Q38 83 23 52','#ffe54c')+line('M51 24Q57 17 64 18','#fff398',4)
function childPic(i){
 let skin=['#ffca93','#f8b579','#b97448','#815038'][i%4],hair=['#904727','#6e3e2d','#432525','#2c2021','#f3a635','#48342c','#af4823','#301d25'][i]
 return svg(dot(50,50,49,['#ffe18a','#8fe1da','#ffbb84','#90ddfc'][i%4])+oval(50,83,28,15,'#239ca8')+
 (i%2===0?dot(19,34,15,hair)+dot(81,34,15,hair):'')+oval(50,44,35,34,hair)+
 dot(20,56,9,skin)+dot(80,56,9,skin)+oval(50,54,30,29,skin)+
 shape('M18 48Q18 9 52 12Q85 11 83 47Q65 46 50 26Q41 40 18 48',hair)+
 oval(37,53,3.7,5,cocoa)+oval(63,53,3.7,5,cocoa)+line('M44 65Q50 71 56 65',cocoa,3)+
 oval(29,61,5,3,'#ea7b66')+oval(71,61,5,3,'#ea7b66')+(i%2===0?group(73,27,.55,petal('white')):''))
}
const definition=(id,body)=>'<g id="'+id+'">'+body+'</g>'
function definitions(){
 return '<svg class="defs" width="0" height="0" aria-hidden="true"><defs>'+
 grad('sky','#65cff3','#aaebf6','#fff5d0')+grad('turf','#e5ed76','#a8d846','#77bc48')+grad('water','#39bccc','#94e6cf')+grad('hill','#bada54','#67bb58')+grad('orange','#ffae38','#ff7b24','#f25a22')+
 definition('pine',pineTree('#60bc75','#288966','#186053'))+definition('fir',pineTree('#40986b','#196756','#144743'))+definition('spruce',pineTree('#8bc685','#51a77f','#36887a'))+
 definition('chalet',cottage())+definition('daisy',petal('#fffcef'))+definition('buttercup',petal('#ffdf31'))+
 definition('grass',line('M-12-1L-21-13M-5 0L-9-23M4-2L12-17M12 0L20-6','#549d39',5))+
 definition('whitecloud',shape('M-152 0Q-155-20-110-20Q-113-59-67-50C-54-113 46-120 54-52Q105-67 108-24Q150-27 152-5Q69 8-152 0','#fffef1'))+
 definition('fly',shape('M0 0C-42-3-33-34-12-18C-7-42 10-32 6-5Z','#ffb21e','#94412c',2.4)+line('M-7-4L6 3M3 3L13-8','#72322b',3)+dot(-19,-10,3,'#fff4a1')+dot(-2,-20,3,'#fff4a1'))+
 definition('mushroom',box(-8,-29,16,32,'#fff0c6',7)+shape('M-27-19C-24-57 22-56 27-19Q6-10-27-19','#ed543d')+dot(-1,-36,6,'#fffce8')+dot(-16,-26,4,'#fffce8')+dot(12,-26,4,'#fffce8'))+
 definition('star',starPic)+definition('book',bookPic)+definition('hut',hutPic)+definition('duck',duckPic)+'</defs></svg>'
}
function landscape(){
 seed=31337
 let content=box(0,0,1600,610,'url(#sky)')+oval(1284,202,115,114,'#fff9bc5c')+dot(1284,202,86,'#fff7b2')+
 use('whitecloud',182,208,1.37)+use('whitecloud',457,256,.62)+use('whitecloud',1435,261,1.45)+use('whitecloud',1025,188,.48)+
 shape('M0 475L0 329L134 207L307 353L438 254L564 367L622 342L842 436L1044 282L1131 336L1381 147L1600 380V578H0','#a0dadd')+
 shape('M0 536V364L167 272L216 316L372 182L551 362L633 291L868 491L1102 344L1160 356L1327 216L1417 311L1460 283L1600 409V576Z','#65b1c2')+
 shape('M208 437L372 182L344 301L370 291L282 412ZM633 291L640 355L719 440L532 434ZM1327 216L1320 291L1347 304L1175 439H1044Z','#8dcdd1')+
 shape('M256 281L372 182L492 303L430 273L438 302L393 257L380 284L360 247L316 296L325 259Z M576 338L633 291L697 346L649 325L644 340L631 319L612 338L611 323Z M1224 303L1327 216L1406 301L1358 282L1357 301L1323 266L1308 286L1306 267L1278 292L1280 276Z','#fffef5')+
 shape('M0 300Q237 312 371 402Q595 374 819 480Q1149 388 1263 382Q1408 296 1600 326V553H0','#42a48e')+
 scatter(100,(i,a,b)=>use('spruce',i*17,461-120*Math.cos(i/15)+b*26,.16+a*.3))+
 shape('M0 349Q393 388 756 481Q1288 352 1600 390V571H0','url(#hill)')+
 box(0,486,1600,160,'url(#water)')+
 scatter(66,(i,a,b,c)=>box(a*1600,489+b*106,7+c*69,2+b*3,'#f6ffdd88',3))+
 shape('M0 368Q246 402 552 508L0 535ZM1600 395Q1272 424 903 501L1600 545Z','#91ce58')+
 scatter(56,(i,a,b,c)=>use('pine',i%2?1600-a*558:a*435,486-69*(1-a)+b*23,.14+c*.27))+
 use('chalet',1214,463,.58)+use('chalet',1290,459,.86)+use('chalet',1361,448,.62)+use('pine',1417,464,.64)+
 group(1028,534,.9,shape('M-23-1H29L18 10H-11Z','#995532')+line('M0-56V0','#7c5647',3)+shape('M-4-56L-34-6H-4Z',milk)+shape('M4-43V-6H26Z','#fc6849'))+
 line('M-20 52Q145 144 436 255','#325c62',3)+group(436,255,1,line('M-22 90L0 0L22 90M-13 50L13 69M13 50L-13 69M-17 78L17 78M-11 44H11M-19 0H19','#3c7984',5)+box(-23,-6,46,8,'#2a6473',3))+
 '<g class="gondola">'+group(218,167,.97,line('M-12-4L12 7M0 0V27','#333e46',6)+box(-41,20,82,69,'#a3392a',22)+box(-41,18,82,65,'#f7533c',19)+box(-37,28,74,34,'#722e2b',7)+repeat(3,i=>box(-34+24*i,30,20,28,'#96e0ef',4)+shape('M'+(-34+24*i)+' 52l15-22h4l-19 28Z','#ffffff75'))+line('M0 67V79M-6 73H6','white',4))+'</g>'+
 repeat(5,i=>group(1074+i*37,247+Math.sin(i*1.6)*18,.76+i%2*.4,line('M-11-4Q-5-6 0 1Q3-6 11-6','#376375',2.3),-18+i*5))+
 shape('M0 475Q310 594 700 567Q1192 613 1600 448V950H0','url(#turf)')+
 shape('M974 570C1110 599 853 625 636 687Q543 744 771 900H1271C877 722 761 704 958 628Q1060 591 974 570','#f6d695')+
 scatter(246,(i,a,b,c)=>oval(1600*a,594+b*330,2+c*11,2+b*1.7,i%3?'#ffffa952':'#669f3026'))+
 scatter(80,(i,a,b,c)=>use('grass',a*1600,588+b*330,b*.58+.13,c*30-15))+
 scatter(108,(i,a,b,c)=>use(i%3?'daisy':'buttercup',1600*a,574+b*320,.1+b*c*.73))+
 use('pine',313,553,1.13)+use('spruce',390,563,.77)+use('pine',147,551,1.91)+use('fir',-4,629,2.95)+use('fir',1396,547,1.35)+use('pine',1500,547,2.03)+use('fir',1592,565,2.55)+
 group(0,0,1,fence())+'<g transform="translate(1600) scale(-1 1)">'+fence()+'</g>'+
 [0,1].map(side=>'<g transform="translate('+(side?1600:0)+') scale('+(side?-1:1)+' 1)">'+
 scatter(31,(i,a,b,c)=>{let x=i*18-40,y=683+x*.61+b*65;return dot(x,y,49+c*49,i%2?'#3a9851':'#318455')+oval(x-6,y-52,21,11,'#72bf4c')})+
 scatter(71,(i,a,b,c)=>{let x=i*7-57,y=646+x*.58+b*190;return group(x,y,.41+c*.86,shape('M0 3Q-40-26-11-81Q15-45 0 3',i%3?i%2?'#277c4d':'#63b538':'#115e4e'),-68+a*137)})+
 scatter(18,(i,a,b,c)=>{let x=a*374;return use(i%3?'daisy':'buttercup',x,641+x*.6+b*100,.45+c*1.02)})+
 use('mushroom',132,786,2.1,-13)+use('mushroom',172,802,1.35,18)+'</g>').join('')+
 '<g class="flutter">'+use('fly',499,487,1.05,-10)+'</g>'
 return '<svg viewBox="0 0 1600 900" preserveAspectRatio="none" class="valley" aria-hidden="true">'+content+'</svg>'
}
function fence(){
 return group(5,517,1,box(-10,21,386,18,'#bc7139',6)+box(-10,17,386,7,'#ffe7a4',4)+box(-10,55,385,16,'#ab6335',5)+box(-10,52,385,5,'#ffdb85',4)+repeat(4,i=>group(67+i*92,0,1,box(-13,0,26,91,'#a35c33',4)+box(-14,-2,21,90,'#e89947',4)+box(-14,-2,21,6,'#ffda82',3)+dot(-4,26,3,'#8d542c')+dot(-4,58,3,'#8d542c'),-9)),11)
}
function logo(){
 const letters=[...'Lernland'].map((ch,i)=>`<text x="${[45,132,210,286,350,421,517,617][i]}" y="${132+[16,2,-7,-14,-16,-9,-1,11][i]}" transform="rotate(${[-11,-7,-6,-2,1,4,7,11][i]} ${[45,132,210,286,350,421,517,617][i]} 86)" fill="${i<4?'#fffbea':'#ffda38'}">${ch}</text>`).join('')
 return svg(`<g font-size="148" font-weight="700" text-anchor="middle">${[26,24,13,5].map((w,i)=>'<g stroke="'+['#214c50','#214c50','#328483','#286465'][i]+'" stroke-width="'+w+'" stroke-linejoin="round" transform="translate(0 '+[10,0,6,0]+')">'+letters+'</g>').join('')}${letters}</g>`+
 group(200,30,1,shape('M0 0Q-33 0-34-25Q-4-30 0 0M3-1Q-5-32 28-31Q31-10 3-1','#8dcf3e',ink,6),-8)+
 group(-34,40,.41,starPic,-13)+group(675,85,.38,starPic,14)+line('M640 31l5-18M663 45l16-12',milk,8),'-36 -16 756 212','brand')
}
function companion(kind=0,hat='',mood=false){
 const [fur,dark,shade]=[['url(#orange)','#993a1e','#c94518'],['#9aa4ba','#4b4057','#616880'],['#cf854a','#6c3522','#994225'],['#fff8e3','#302934','#3d3735'],['#8ec946','#236452','#4b983c']][kind]
 const sides=fn=>fn(0)+'<g transform="translate(400) scale(-1 1)">'+fn(1)+'</g>'
 const edge='#693824'
 let tail=kind===0?shape('M223 307C245 205 332 266 369 157C404 285 339 340 223 307Z',fur,edge,5)+shape('M368 164Q386 233 352 273L322 269L329 281L288 257L299 256L284 239Q342 225 368 164','#fff3d2')+line('M304 286Q277 296 259 291',shade,9):line('M233 299Q337 316 340 216',dark,33)+line('M233 298Q337 316 340 216',fur,25)
 let ears=sides(()=>kind===3?dot(113,63,45,dark):kind===2?shape('M136 62C32 30 34 215 79 166L130 123Z',dark,edge,5):kind===4?shape('M103 119L52 61L105 67L95 18Q149 15 148 75',fur,dark,5):shape('M81 128C70 86 68 6 88 11Q131 20 166 70Z',fur,edge,5)+shape('M93 100Q79 26 95 33Q124 42 143 81Z',dark)+shape('M100 90L96 51L129 77Z','#ffac91')+line('M82 63Q80 38 85 26','#ffdb7b',5))
 let face=ears+shape('M85 123Q99 65 155 54L141 39Q176 33 194 46Q207 28 233 32L224 48Q292 56 315 120L331 119L322 139L340 144Q326 183 290 202Q217 240 127 209Q80 193 61 145L80 138L69 120Z',fur,edge,5)+
 shape('M67 148Q105 123 164 156Q200 122 236 156Q295 127 334 146Q310 221 200 219Q94 216 67 148','#fff4dc')+
 sides(()=> (kind===3?oval(144,131,36,40,dark):'')+line('M124 97Q135 88 146 92',kind===3?milk:dark,6)+
 (mood?line('M125 131Q140 107 155 131',cocoa,9):'<g class="blink">'+oval(141,127,14,19,'#382324')+dot(137,120,5.4,'white')+dot(147,134,2.7,'#ffd996')+'</g>')+oval(114,156,16,8,'#ffac87')+dot(133,166,2.3,'#ce7655')+dot(145,171,2.5,'#ce7655'))+
 shape('M182 151C181 138 220 138 218 151Q200 177 182 151','#382324')+oval(195,147,6,2.7,'#ab7871')+
 shape('M175 173Q201 186 225 170Q220 201 202 201Q183 200 175 173','#482328')+shape('M189 191Q199 182 215 191Q204 205 189 191','#ff8078')+
 (hat==='👑'?group(136,-13,1.32,shape('M0 12L27 31L45 0L63 31L91 10L82 53L12 53Z','#ffcc32',edge,4)+dot(45,34,9,'#e64f39')):hat==='🎩'?group(134,-6,1.3,box(15,0,70,47,'#31384b',6)+box(14,27,72,12,'#f24f33')+box(0,40,100,10,'#31384b',5)):hat==='🎀'?group(120,51,1,shape('M0 0Q-53-60-49 6Q-47 50 0 4Q54 49 50 0Q54-45 0 0','#ff4c78',edge,4)+dot(0,0,14,'#ff94a4'),-17):'')
 let pack=box(116,193,170,110,'#257566',25)+box(240,198,55,104,'#42a081',19)+box(254,245,42,40,'#1e6858',8)+box(253,240,44,17,'#7bc45c',6)+dot(275,254,5,'#fcbe4a')
 let body=shape('M152 195Q87 339 201 319Q315 332 248 195Z',fur,edge,5)+oval(198,272,42,39,'#fff2d6')+
 sides(()=>shape('M146 282Q148 299 139 309C106 317 128 341 171 330Q185 315 178 288Z',dark,edge,4)+line('M133 318L131 325M145 319L144 327','#f4a365',3))+
 shape('M242 211L302 221L284 233L296 252L236 236Z','#c9362a',edge,4)+shape('M128 191Q204 217 264 194L258 231Q234 251 190 262L141 231Z','#ee4527','#9d331f',4)+line('M144 219Q181 236 240 224','#ff8955',6)+
 shape('M140 219Q116 174 91 173L65 206Q90 254 148 252',fur,edge,4)+
 '<g class="wave">'+shape('M92 222C32 210 34 176 48 178Q45 150 65 160Q78 134 89 164Q115 146 105 185Q125 172 122 198L111 222Z',dark,edge,4)+oval(81,196,16,12,'#ffaf83')+dot(59,177,5,'#ffaf83')+dot(78,167,5,'#ffaf83')+dot(96,173,5,'#ffaf83')+'</g>'+
 shape('M246 232Q273 243 256 278L228 266L233 240',fur,edge,4)+oval(236,265,19,22,dark)+group(208,223,.55,dot(50,50,37,'#f6c544')+dot(50,50,29,milk)+shape('M49 22L63 51L49 77L37 50Z','#269a98')+shape('M49 22L63 51L37 50Z','#ee4e27'),-4)
 return svg(oval(201,329,139,14,'#4064204d')+tail+pack+body+'<g class="nod" transform="rotate(-5 200 170)">'+face+'</g>','8 -25 384 380','friend')
}
function badge(i){
 const details=[
 group(0,5,.96,box(8,21,47,63,'#ed6445',8)+box(46,15,46,70,'#328ac2',8)+line('M20 45L31 35V71M57 40C57 19 92 25 79 45L58 69H83',milk,8),-3),
 group(2,-1,1,bookPic,-3),
 group(50,66,.68,cottage()),
 use('pine',44,90,.54)+use('mushroom',74,91,1.1),
 shape('M10 55C3 7 89-10 94 48Q93 70 66 65Q48 65 58 84C52 101 14 89 10 55','#ffb55d',cocoa,3)+['#ff4846','#ffe448','#4bac67','#337adb'].map((c,k)=>dot([27,37,59,77][k],[57,33,26,42][k],10,c)).join('')+dot(40,72,7,milk),
 shape('M12 18H41C22-4 78-6 60 18H87V45Q60 28 67 58Q70 71 87 61V88H58C77 65 24 64 41 88H12V61C-8 80-4 26 12 44Z','#a581d8','#5d478c',3),
 dot(50,51,43,milk)+shape('M39 36L59 32L71 50L56 66L35 57ZM10 40L23 42L22 66L13 72M44 93L35 80L64 78L67 89M82 76L75 60L92 45Q95 64 82 76M25 19L38 28L53 9Z',ink)+line('M50 50L45 21M52 51L80 65M47 50L21 55M47 50L51 86',ink,3),
 dot(50,51,43,'#43b3e5')+shape('M15 26Q24 13 48 9L44 18L23 27L35 45L52 50L53 60L41 70L42 85L33 67L35 54L11 40ZM64 17L86 28L91 50L73 44L79 64L65 81L57 54L65 43L53 37Z','#87d046')+line('M29 27L40 19',milk,4),
 botPic(),
 shape('M50 90C-14 54 3-7 49 25C89-8 120 42 50 90','#ff7064','#b43833',4)+line('M20 41Q19 27 33 26',milk,6)+dot(36,47,4,cocoa)+dot(64,47,4,cocoa)+line('M44 55Q50 62 56 55',cocoa,4)
 ]
 return details[i]
}
function botPic(){return box(3,44,94,23,'#fb7846',8)+line('M50 26V10',ink,5)+dot(50,10,9,'#ff6a38')+box(10,22,80,65,'#9addd2',15)+box(18,31,64,35,ink,12)+dot(35,48,7,'#fff77b')+dot(65,48,7,'#fff77b')+line('M41 76H59',ink,5)}
function landmark(i){
 const worldArt=[
 use('chalet',82,96,.62)+use('pine',29,110,.53)+group(89,19,.97,badge(0),6),
 use('pine',45,103,.63)+use('spruce',142,102,.54)+group(48,42,.78,bookPic)+group(75,18,.54,shape('M9 91L44 13H54L90 91M24 66H74','none','#cb4d2d',23)+line('M9 91L44 13H54L90 91M24 66H74','#ffde56',16)),
 use('chalet',47,96,.64)+use('chalet',104,84,.91)+use('pine',157,107,.44),
 use('spruce',107,97,.59)+use('pine',62,102,.67)+use('mushroom',115,117,1.25)+use('mushroom',146,119,.72,9)+use('fly',127,41,.88),
 group(46,30,.91,badge(4))+group(151,11,1,box(-8,30,16,80,'#c25c28',7)+box(-8,26,16,23,milk,3)+shape('M-10 27Q-17 20 0-1Q14 9 10 27Z','#ed5740'),25)+use('daisy',40,98,.72),
 shape('M11 108L71 6L96 55L124 19L178 108Z','#7d74a5')+shape('M41 57L71 6L96 55L71 40L62 54L59 46ZM101 50L124 19L145 53L126 43L120 51L117 44Z',milk)+group(67,59,.69,badge(5),-6),
 line('M22 106V36H138V106',milk,11)+repeat(4,k=>line('M'+(37+29*k)+' 36v69M22 '+(46+k*16)+'h116','#fffdf7',2))+group(83,43,.85,badge(6)),
 group(27,21,.93,badge(7))+group(113,49,.7,shape('M3 39C-8-8 100-8 92 39L60 80H35Z','#f65738')+shape('M35 80Q4 1 49 6Q84 9 59 80Z',milk)+box(34,83,25,18,'#a05337',4)),
 group(67,85,.86,cottage('#528e9b','#ffe59d'))+group(87,39,.88,botPic()),
 use('chalet',50,94,.7)+use('chalet',136,91,.72)+group(58,1,.68,badge(9),-12)
 ]
 return svg(oval(91,111,89,16,'#47834566')+oval(91,103,89,18,'#e3ed79')+worldArt[i]+use('grass',38,115,.46)+use('daisy',152,111,.42),'0 -8 186 144','place')
}
const routes=[[13,22],[37,19],[62,24],[87,19],[79,50],[51,47],[22,50],[12,79],[43,78],[76,80]]
function mapArt(mobile){
 let pts=mobile?routes.map((_,i)=>[[26,74,74,26][i%4],11+19*Math.floor(i/2)+(i%2?2:0)]):routes
 let w=mobile?500:1280,h=mobile?1270:750
 seed=270
 let nodes=pts.map(([x,y])=>[x*w/100,y*h/100+19])
 let path='M'+nodes[0].join(' ')+nodes.slice(1).map(([x,y],i)=>{let [a,b]=nodes[i];return Math.abs(x-a)<150?`Q${x+(x>w/2?98:-98)} ${(b+y)/2} ${x} ${y}`:`Q${(a+x)/2} ${(b+y)/2+(i%2?47:-48)} ${x} ${y}`}).join('')
 const rim=(band,c)=>line(path,c,band)+nodes.map(([x,y])=>oval(x,y,mobile?111:147,mobile?95:113,c)).join('')
 let coast=rim(mobile?126:171,'#f7db91')
 let view=scatter(100,(i,a,b,c)=>group(a*w,b*h,.5+c,line('M-12 0Q-6 5 0 0Q5 5 12 0','#c4f5e5',3)))+
 group(0,9,1,coast.replaceAll('#f7db91','#54bdd1'))+group(0,5,1,coast.replaceAll('#f7db91','#e2a558'))+coast+
 group(0,-4,1,rim(mobile?101:146,'#b1d965'))+
 line(path,milk,17)+`<path d="${path}" stroke="#ba834d" stroke-width="5" fill="none" stroke-dasharray="5 14" stroke-linecap="round"/>`+
 nodes.map(([x,y],i)=>group(x,y,1,scatter(8,(j,a,b,c)=>use(j%3?'grass':'daisy',(a-.5)*180,(b-.5)*150,.2+c*.22))+use(i%2?'pine':'spruce',i%2?77:-78,-22,.31+i%3*.05))).join('')+
 (mobile?'':oval(1171,412,52,16,'#f8dba3')+oval(1171,406,49,15,'#9acc52')+oval(65,364,54,17,'#f8dba3')+oval(65,358,49,16,'#a9ce5e')+use('spruce',1150,404,.46)+use('pine',1190,418,.66)+use('pine',86,359,.43)+use('fir',48,365,.6)+use('spruce',780,628,.48)+group(1204,605,.92,shape('M-29 0H34L24 13H-13Z','#954d28')+line('M0-59V0',ink,3)+shape('M-4-56L-34-6H-4Z',milk)+shape('M4-43V-6H26Z','#fc6849')))
 return svg(view+'<g class="hiker"></g>','0 0 '+w+' '+h,'chart')+pts.map(([x,y],i)=>p.disabled.includes(i)?'':`<div class="pin" style="left:${x}%;top:${y}%">${btn(landmark(i)+'<span>'+worlds[i][0]+(stamp(i)?star():'')+'</span>','topics('+i+')','destination')}</div>`).join('')
}

// Kleine Gegenstände des Alltags, als eigene Bildzeichen für die Spielauswahl
function objectArt(k){
 const brown='#874220',blue='#2591c0',red='#f35945',green='#40a770',y='#ffc443'
 const pen=group(50,48,1,box(-11,-43,22,76,y,4)+box(-11,-43,22,13,red,4)+box(-11,-32,22,7,'#719cac')+line('M-4-19V27',milk,4)+shape('M-11 31L0 56L11 31','#efac60')+shape('M-5 46L0 56L5 46',cocoa),36)
 const hand=shape('M28 85Q5 57 10 46Q15 38 31 57L27 24Q29 15 36 20L42 43L42 12Q45 4 52 11L54 41L60 14Q66 8 71 17L67 45L77 26Q90 17 87 37L80 68Q74 97 37 93Z','#ffbc72','#b36642',3)
 const balloon=oval(50,42,32,39,red)+line('M28 33Q30 21 41 17','#ffdaab',6)+line('M50 80Q42 87 54 96',brown,2)+shape('M48 75L42 85H57L53 75',red)
 const extras={
 trace:pen,
 routine:group(51,52,1,box(-9,-38,16,86,blue,8)+box(-8,0,9,35,'#7ed0d7',4)+box(3,-39,23,32,'white',4)+repeat(4,i=>line('M8 '+(-36+7*i)+'h17','#8ae1dd',5))+shape('M22-39Q36-25 22-10Q45-15 34-35Q32-49 22-39',green),32),
 dress:shape('M24 76L16 31C10 0 62-7 63 25L66 47Q83 22 88 39Q87 61 68 76Z',red,brown,3)+box(20,72,52,18,'#fcae27',6)+group(41,40,.8,petal(milk)),
 table:dot(48,50,36,blue)+dot(48,50,32,'#fffeee')+dot(48,50,25,'#d7eeee')+line('M89 45V88','#546989',6)+oval(89,32,9,18,'#546989')+group(23,23,.52,applePic),
 shop:shape('M8 31H94L84 84H17Z',y,brown,4)+line('M17 32L44 9M83 32L56 9',brown,7)+box(3,27,94,14,red,6)+repeat(4,i=>box(24+i*15,49,8,26,milk,4)),
 sort:dot(24,20,15,'#ac683d')+dot(76,20,15,'#ac683d')+oval(50,74,26,24,'#ad6d38')+oval(50,41,36,31,'#d68747')+dot(36,36,4,cocoa)+dot(64,36,4,cocoa)+oval(50,51,13,10,'#ffddab')+dot(50,48,5,cocoa)+group(31,63,.38,badge(9)),
 traffic:box(27,3,46,94,ink,12)+[red,y,green].map((c,i)=>dot(50,21+29*i,12,c)+dot(46,17+29*i,3,milk)).join(''),
 nature:shape('M10 84C2 36 37 32 86 7Q99 82 39 85Z',green)+line('M17 91L66 39M41 66V45M42 66L64 61','#246e54',5),
 paint:pen+group(57,32,.85,box(-9,-42,18,98,red,7)+box(-9,-31,18,15,y)+shape('M-9 56H9L0 71Z','#cc4638'),-35),
 music:line('M34 72V23L81 10V62',ink,8)+shape('M31 20L84 7V29L31 43Z',blue)+oval(21,76,17,13,blue)+oval(68,66,17,13,blue),
 logic:dot(33,36,27,y)+dot(33,36,11,'#fff9df')+line('M47 50L82 85M69 72L80 61M78 81L89 70',y,14),
 body:hand,direction:shape('M4 32L32 8V22H83V44H32V57Z',blue)+shape('M94 68L66 44V58H15V80H66V94Z',red),
 moves:group(6,22,.66,hand,-14)+group(55,9,.63,hand,7)+line('M13 16L21 22M30 5V15M48 7L45 15',red,4),
 place:shape('M44 9L55 9Q58 53 86 91H67Q49 57 32 91H13Q41 53 44 9',ink)+line('M27 62H73M37 35H63',red,7)+line('M50 9V3',ink,4),
 hello:shape('M18 13H81Q97 13 97 34V57Q97 75 74 75H51L21 92L28 75Q5 75 5 55V34Q5 13 18 13Z',green)+repeat(3,i=>dot(30+20*i,43,6,milk)),
 machine:repeat(8,i=>group(50,50,1,box(-9,-47,18,28,blue,3),45*i))+dot(50,50,36,blue)+dot(50,50,20,'#8bcede')+dot(50,50,12,milk),
 launch:group(51,49,1,shape('M-14 2L-30 30H30L15 2Z',red)+shape('M0-49Q31-27 15 28H-15Q-31-27 0-49',milk,ink,3)+shape('M0-49L-16-25H16Z',red)+dot(0,-7,11,blue)+shape('M-11 31L0 56L11 31Z',y),37),
 help:group(3,16,.86,hand)+group(36,-2,.64,badge(9)),
 balloon
 }
 return extras[k]
}
