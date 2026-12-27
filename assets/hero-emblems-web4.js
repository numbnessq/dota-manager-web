// Keep with future web builds. Import insignia(heroShortName) in sim/icons.js for SVG markup.
const designs={"abaddon":[182,"helm","moon",-12],
"alchemist":[98,"vial","-",-13,54],
"ancient_apparition":[194,"skull","snow",0,193],
"antimage":[267,"arc","-",18,306],
"arc_warden":[212,"lightning","ring",0,188],
"axe":[3,"axe","-",34],
"bane":[282,"eye","bat",-15,332],
"batrider":[21,"bat","-",14],
"beastmaster":[13,"axe","twins",0,25],
"bex":[161,"ghosts","glint",-12,302],
"bloodseeker":[354,"blood","-",0],
"bounty_hunter":[37,"target","-",36,7],
"brewmaster":[32,"barrel","-",22],
"bristleback":[50,"spines","-",0,15],
"broodmother":[344,"spider","-",0,6],
"centaur":[15,"shoe","-",0,42],
"chaos_knight":[8,"helm","horns",0,18],
"chen":[206,"cross","wings",0,42],
"clinkz":[22,"skull","twins",13],
"rattletrap":[9,"cog","bolt",15],
"crystal_maiden":[202,"snow","-",0,182],
"dark_seer":[270,"eye","ring",30,180],
"dark_willow":[322,"flower","-",-12,148],
"dawnbreaker":[45,"hammer","rays",25],
"dazzle":[310,"cross","-",-17,281],
"death_prophet":[163,"ghosts","-",0,280],
"disruptor":[200,"lightning","burst",0,0],
"doom_bringer":[6,"blade","horns",24,24],
"dragon_knight":[7,"dragon","-",0,39],
"drow_ranger":[217,"bow","-",0,188],
"earth_spirit":[150,"mountain","jewel",0,140],
"earthshaker":[25,"hammer","-",-35,184],
"elder_titan":[183,"hammer","ring",-10],
"ember_spirit":[15,"fire","twins",0,40],
"enchantress":[97,"leaf","glint",10,36],
"enigma":[249,"spiral","-",0,280],
"faceless_void":[270,"hour","-",0,135],
"grimstroke":[355,"quill","-",0,3],
"gyrocopter":[45,"prop","-",0,12],
"hoodwink":[114,"bow","leaf",0,22],
"huskar":[6,"spear","-",32,195],
"invoker":[283,"orbs","-",0,41],
"wisp":[191,"wisp","-",0,198],
"jakiro":[198,"dragon","moon",25,14],
"juggernaut":[21,"mask","-",-10,8],
"keeper_of_the_light":[49,"sun","-",0,37],
"kez":[197,"feather","twins",0,33],
"kunkka":[205,"anchor","-",-20],
"largo":[113,"music","-",8,52],
"legion_commander":[8,"helm","wings",0,48],
"leshrac":[184,"lightning","horns",-12,270],
"lich":[209,"skull","jewel",0,192],
"life_stealer":[35,"claw","-",0,14],
"lina":[3,"fire","-",0,43],
"lion":[18,"paw","eye",-7,287],
"lone_druid":[99,"paw","leaf",0,42],
"luna":[221,"crescent","glint",-20,280],
"lycan":[353,"claw","moon",25,355],
"magnataur":[187,"spear","fangs",0,39],
"marci":[25,"feather","-",64,182],
"mars":[9,"shield","star",-9,46],
"medusa":[135,"eye","crown",0,55],
"meepo":[192,"shovel","-",31,39],
"mirana":[197,"arrow","moon",41,45],
"monkey_king":[28,"crown","-",0,12],
"morphling":[191,"wave","-",0,206],
"muerta":[162,"skull","plume",0,40],
"naga_siren":[172,"trident","-",5,43],
"furion":[101,"tree","-",0,27],
"necrolyte":[99,"skull","moon",10,86],
"night_stalker":[229,"mask","bat",-5,186],
"nyx_assassin":[29,"beetle","-",0,190],
"ogre_magi":[206,"hammer","fire",14,14],
"omniknight":[44,"shield","cross",0,201],
"oracle":[187,"eye","rays",0,47],
"obsidian_destroyer":[164,"orbs","horns",0,157],
"pangolier":[320,"blade","-",47,33],
"phantom_assassin":[178,"blade","moon",28,186],
"phantom_lancer":[194,"spear","wings",0,47],
"phoenix":[23,"fire","wings",0,53],
"primal_beast":[27,"paw","fangs",0,327],
"puck":[292,"flower","wings",36,196],
"pudge":[354,"hook","-",10,65],
"pugna":[93,"skull","horns",-8,283],
"queenofpain":[353,"crown","bat",0,5],
"razor":[230,"lightning","-",0,180],
"riki":[268,"blade","twins",0,186],
"ringmaster":[10,"mask","crown",0,48],
"rubick":[114,"eye","-",0,278],
"sand_king":[41,"beetle","crown",0,95],
"shadow_demon":[347,"eye","horns",0,290],
"nevermore":[8,"skull","bat",0,10],
"shadow_shaman":[33,"mask","horns",0,45],
"silencer":[274,"helm","-",0,43],
"skywrath_mage":[198,"feather","rays",0,49],
"slardar":[263,"trident","fangs",10,180],
"slark":[193,"hook","moon",-24,125],
"snapfire":[23,"bomb","fire",-15,40],
"sniper":[15,"target","-",0,35],
"spectre":[282,"arc","ring",-21,305],
"spirit_breaker":[192,"helm","fangs",0,174],
"storm_spirit":[210,"wave","bolt",0,190],
"sven":[213,"blade","wings",0,42],
"techies":[32,"bomb","-",0,4],
"templar_assassin":[308,"eye","twins",0,285],
"terrorblade":[189,"arc","horns",0,335],
"tidehunter":[155,"anchor","fangs",0,190],
"shredder":[9,"saw","-",0,37],
"tinker":[211,"cog","jewel",-15,28],
"tiny":[203,"mountain","-",0,70],
"treant":[120,"tree","leaf",0,85],
"troll_warlord":[195,"axe","-",-36,7],
"tusk":[197,"tusks","-",0,4],
"abyssal_underlord":[105,"shield","horns",0,112],
"undying":[143,"skull","-",-14,94],
"ursa":[24,"paw","claw",0,12],
"vengefulspirit":[228,"mask","wings",0,328],
"venomancer":[85,"vial","skull",13,113],
"viper":[112,"dragon","wings",-8,132],
"visage":[192,"skull","wings",0,161],
"void_spirit":[288,"spiral","ring",45,329],
"warlock":[5,"fire","skull",0,28],
"weaver":[175,"beetle","ring",24,353],
"windrunner":[121,"arrow","wings",42,46],
"winter_wyvern":[194,"snow","bat",0,215],
"witch_doctor":[277,"mask","fangs",0,47],
"skeleton_king":[151,"skull","crown",0,45],
"zuus":[203,"lightning","wings",0,48]};
export function insignia(id) {
 const [h,form,detail,tilt=0,accent=42]=designs[id]
 const hue=(a,l)=>'hsl('+((a+360)%360)+',85%,'+l+'%)'
 const ink='#0b1021', light='#fffbdc', c=hue(h,58), gold=hue(accent,64)
 const url=x=>'url(#'+x+')'
 const path=(p,fill=url('steel'),edge=ink,sw=3)=>'<path d="'+p+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round"/>'
 const dark=p=>path(p,ink,'none'), shine=p=>path(p,light,'none'), trim=p=>path(p,url('trim'),ink,2.4)
 const line=(p,w=3,col=ink)=>path(p,'none',col,w)
 const group=(a,t)=>'<g transform="'+t+'">'+a+'</g>'
 const rot=(a,v)=>group(a,'rotate('+v+' 48 48)')
 const mirror=a=>a+group(a,'translate(96 0) scale(-1 1)')
 const repeat=(n,a)=>Array.from({length:n},(_,i)=>rot(a,360*i/n)).join('')
 const circ=(x,y,r,f,s=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+ink+'" stroke-width="'+s+'"/>'
 const gem=(x,y,r)=>circ(x,y,r,ink)+circ(x,y,r*.76,url('trim'),0)+circ(x-r*.2,y-r*.25,r*.27,'white',0)
 const star=(x,y,r)=>group(path('M0 -12L3 -3 10 0 3 3 0 12 -3 3 -10 0 -3 -3Z',light,'none'),'translate('+x+' '+y+') scale('+r/12+')')
 const crescent=path('M69 12Q18 49 74 79C12 93 -2 17 69 12Z')+shine('M25 51Q19 27 53 17Q30 29 25 51')
 const blade=path('M48 5L60 28 54 63H42L36 28Z')+dark('M48 9L55 29 49 61Z')+trim('M20 53L40 58 48 52 56 58 76 53 68 66 53 67 53 83 48 90 43 83 43 67 28 66Z')+gem(48,63,5)
 const wing=path('M45 42Q22 38 6 12L9 39 22 48 11 46 20 61 34 65 24 68 39 81 48 63Z')+dark('M10 24L39 49 18 37M20 49L41 58 27 57')
 const spike=path('M48 3L55 30 48 54 41 30Z')
 const fire=path('M49 5Q77 24 63 42Q77 40 77 25C98 71 65 89 47 88C13 87 5 54 24 30Q24 46 33 46C27 26 54 23 49 5Z')+trim('M48 35C51 52 26 58 39 79Q64 90 68 58L58 65Q61 47 48 35Z')+shine('M50 54Q40 72 49 77Q56 74 50 54')
 const horns=mirror(path('M38 43Q9 37 10 8Q1 41 18 54L39 64Z')+dark('M10 32L29 46 30 53Z'))
 const slit=mirror(dark('M22 35L45 44 43 56 27 51Z')+path('M26 40L42 46 42 51 31 48Z',gold,'none'))
 const helm=path('M48 11L72 22 80 46 70 76 54 86 55 60 48 65 41 60 42 86 26 76 16 46 24 22Z')+dark('M48 13L69 25 75 40 56 32 48 64Z M26 55L36 61 38 78 30 70Z M70 55L60 61 58 78 66 70Z')+slit+trim('M48 9L56 30 48 49 40 30Z')
 const skull=path('M48 13C10 10 12 53 22 63L32 65 35 81 61 81 64 65 74 63C84 53 86 10 48 13Z')+mirror(dark('M24 37Q39 39 44 49Q30 65 24 48Z')+path('M29 43L40 48 33 51Z',gold,'none'))+dark('M48 52L54 64H42Z')+line('M42 72V82M54 72V82')
 const eye=path('M5 48Q48 -8 91 48Q48 104 5 48Z')+circ(48,48,21,ink)+circ(48,48,17,url('trim'))+dark('M48 32Q61 48 48 64Q35 48 48 32Z')+star(55,40,5)
 const shaft=trim('M44 21H52V86L48 91 44 86Z')
 const arrow=path('M48 4L65 32 52 27 52 65 62 73 62 88 48 80 34 88 34 73 44 65 44 27 31 32Z')+dark('M48 10L58 25 48 22Z')
 const paw=path('M18 72C18 62 29 56 36 44Q48 31 60 44C67 56 78 62 78 72C78 96 53 77 48 79C43 77 18 96 18 72Z')+mirror(path('M25 36C4 16 1 43 15 50Q29 54 25 36ZM40 13C22 -4 20 33 38 34Q48 34 40 13Z'))
 const lightning=path('M48 5L17 54H42L28 91 83 33 56 36 73 5Z')+shine('M51 9L26 49 40 45 64 9Z')
 const crown=trim('M8 24L31 39 48 9 65 39 88 24 73 66 48 78 23 66Z')+dark('M22 45L48 57 74 45 69 59 48 69 27 59Z')+gem(48,45,10)
 const orbit=circ(48,48,31,'none',6)+line('M17 48A31 31 0 1 0 79 48A31 31 0 1 0 17 48',3,c)
 const leaf=path('M18 81C-3 5 56 29 83 6Q86 85 29 75Z')+dark('M8 86L38 53 33 34 43 48 70 22 54 49 69 46 47 57 16 91Z')
 const feather=path('M6 82L20 65C9 35 48 11 89 7L73 33 56 37 70 41 52 56 39 56 46 62 24 70 12 89Z')+dark('M15 77L75 18 36 65Z')
 const shield=path('M48 6L84 19 80 52Q74 73 48 90Q22 73 16 52L12 19Z')+dark('M48 16L74 26 70 52Q66 66 48 79Q30 66 26 52L22 26Z')
 const cog=repeat(8,trim('M39 6H57L59 32H37Z'))+circ(48,48,33,url('steel'),3)+circ(48,48,24,ink)
 const mini=(a,z=.62,x=48,y=48)=>group(a,'translate('+x+' '+y+') scale('+z+') translate(-48 -48)')
 const forms={
  helm,skull,eye,crown,blade,fire,paw,shield,arrow,leaf,feather,lightning,cog,crescent,orbit,
  axe:shaft+mirror(path('M48 22Q27 26 17 9Q-3 32 12 62Q20 44 48 43Z')+dark('M32 27L21 23 14 46 25 38 38 38Z'))+trim('M48 7L56 32 48 52 40 32Z'),
  vial:path('M35 10H61V20H57V35L82 69Q90 85 72 85H24Q6 85 14 69L39 35V20H35Z')+dark('M43 24H53V39L76 72Q80 79 70 79H26Q16 79 20 72L43 39Z')+trim('M33 53Q46 45 63 54L78 75H18Z')+gem(52,47,5)+gem(36,60,6)+gem(64,29,5),
  snow:repeat(6,path('M44 26L30 19 29 10 43 16 48 3 53 16 67 10 66 19 52 26 52 49H44Z'))+gem(48,48,13),
  arc:mirror(path('M41 8Q-12 33 31 88L41 58 26 65Q9 37 41 8Z')+shine('M25 25Q5 43 25 71L14 47Z'))+mini(blade,.67),
  bat:mirror(path('M49 40L30 19Q20 37 4 22L15 69Q21 50 32 63Q44 70 48 84Z')+dark('M13 33L21 51 31 32 37 57Z'))+gem(48,46,9),
  tusks:mirror(path('M44 63Q16 59 11 14Q-2 77 44 86Z')+shine('M11 40Q12 69 37 79Q20 67 11 40'))+gem(48,70,10),
  blood:path('M48 5C42 23 14 49 17 63Q21 88 47 89Q78 88 79 60C77 39 55 26 48 5Z')+shine('M44 29Q10 63 39 75Q26 57 44 29Z'),
  target:orbit+repeat(4,trim('M44 5H52V33L48 39 44 33Z'))+gem(48,48,8),
  barrel:path('M24 13H72Q92 48 72 83H24Q4 48 24 13Z')+line('M36 17Q26 46 36 79M60 17Q70 46 60 79')+trim('M15 24H81V35H15ZM15 61H81V72H15Z')+gem(48,48,9),
  spines:mirror(rot(spike,-58)+rot(spike,-30))+spike+path('M12 46L48 63 84 46 72 72 48 89 24 72Z')+slit,
  spider:mirror(line('M43 41L20 26 22 8M35 47L9 39 5 21M39 54L12 62 8 77M44 59L26 76 25 89',7,c))+path('M48 11Q16 23 35 54L48 62 61 54Q80 23 48 11Z')+gem(48,63,12)+dark('M48 22L56 35 48 47 40 35Z'),
  shoe:path('M19 85C-33 -13 129 -13 77 85L57 77C103 -2 -7 -2 39 77Z')+mirror(gem(22,39,4)+gem(23,60,4)+gem(32,23,4)),
  cross:path('M38 7H58L55 32 85 28 82 50 56 48 61 77 48 91 35 77 40 48 14 50 11 28 41 32Z')+gem(48,40,11),
  ghosts:mirror(path('M47 29Q11 4 9 50L17 69 22 53 37 65Z'))+path('M25 53Q13 4 48 7Q85 6 69 55L79 81 53 69 43 90 38 67 18 77Z')+slit,
  spiral:path('M88 51C78 -5 5 13 29 62C44 89 82 63 59 43Q72 71 42 60Q23 31 62 28C113 30 80 114 26 79C-14 55 16 0 57 8Q89 12 88 51Z')+gem(48,48,10),
  flower:repeat(5,path('M48 54Q15 35 48 4Q81 35 48 54Z')+dark('M48 46L43 34 48 17 53 34Z'))+gem(48,48,14),
  hammer:shaft+path('M7 16L26 9 35 15H61L70 9 89 16V44L70 51 61 45H35L26 51 7 44Z')+dark('M15 22L24 18V42L15 37ZM81 22L72 18V42L81 37Z')+gem(48,30,12),
  dragon:path('M12 88L21 59 45 39 10 47 23 32 8 10 45 24 72 6 67 31 88 48 81 66 52 55 44 74 68 86Z')+dark('M49 35L69 40 57 45ZM25 79L48 48 35 72Z')+star(58,40,4),
  bow:path('M6 22Q48 4 59 33L80 34 81 88 68 74 67 48 52 46Q39 18 18 29Z')+line('M10 24L76 81',3,gold)+rot(arrow,45),
  mountain:path('M3 78L23 38 32 48 49 10 67 46 73 37 93 78Z')+dark('M50 24L47 50 37 61 48 58 40 74 71 74Z')+shine('M34 47L49 16 63 47 48 37Z'),
  sun:repeat(8,trim('M48 3L59 29H37Z'))+circ(48,48,26,url('steel'),3)+star(48,48,20),
  hour:path('M17 8H79L72 20Q71 36 55 48Q71 60 72 76L79 88H17L24 76Q25 60 41 48Q25 36 24 20Z')+dark('M32 22H64Q62 34 48 43Q34 34 32 22ZM32 74Q34 62 48 53Q62 62 64 74Z')+trim('M34 31H62L48 45ZM30 76L48 62 66 76Z'),
  quill:feather+trim('M46 81Q49 69 56 67Q69 88 53 90Z'),
  prop:repeat(3,path('M45 45C23 37 31 3 58 6Q70 12 46 30L55 43Z'))+gem(48,48,12),
  spear:shaft+path('M48 3L69 40 48 54 27 40Z')+dark('M48 10L63 37 48 47Z')+trim('M37 53H59V61H37Z'),
  orbs:repeat(3,circ(48,25,19,url('steel'),3)+star(48,24,12))+gem(48,48,7),
  wisp:repeat(3,rot(path('M12 48Q48 -8 84 48Q45 13 12 48Z'),30))+gem(48,48,18)+repeat(3,gem(48,12,7)),
  mask:path('M48 7L78 16 76 55 62 81 48 90 34 81 20 55 18 16Z')+slit+dark('M48 49L53 64H43ZM36 67Q48 75 60 67L48 81Z')+trim('M28 15L48 21 68 15 48 36Z'),
  anchor:gem(48,17,13)+path('M41 26H55V36H72V46H55V72Q66 68 73 59L65 56 89 43 87 69 80 65 48 90 16 65 9 69 7 43 31 56 23 59Q30 68 41 72V46H24V36H41Z'),
  music:path('M33 21L78 6V65C71 85 45 78 52 62Q56 54 68 56V28L44 36V76C35 98 7 85 17 70Q22 64 33 66Z')+star(18,30,11),
  claw:repeat(1,[-22,0,22].map(x=>group(path('M30 90Q50 60 45 23L61 5Q64 53 30 90Z'),'translate('+x+' 0)')).join('')),
  shovel:shaft+path('M18 45L48 52 78 45Q81 71 48 91Q15 71 18 45Z')+dark('M48 60L71 53 62 69 48 82Z')+trim('M30 6H66L59 28H37Z'),
  wave:path('M7 74Q25 72 25 41C27 7 85 -5 88 47Q64 23 51 48Q43 69 79 61Q65 102 7 74Z')+shine('M35 37Q48 11 73 25Q61 24 55 31L49 28 38 46Z')+gem(73,51,6),
  trident:shaft+path('M48 3L61 30 53 26V50L69 40V26L63 30 77 6 89 30 81 27V47L48 68 15 47V27L7 30 19 6 33 30 27 26V40L43 50V26L35 30Z'),
  beetle:mirror(path('M44 80Q-3 55 23 29L15 7 42 28Z')+dark('M20 42L38 53V61Z'))+trim('M48 6L58 29 48 86 38 29Z'),
  hook:line('M58 25V59C58 88 13 84 18 55',15,ink)+line('M58 25V59C58 88 13 84 18 55',9,c)+path('M9 65L21 29 38 58 22 53Z')+gem(58,19,14)+trim('M46 34H70V43H46Z'),
  bomb:circ(44,57,31,url('steel'),3)+trim('M45 28L53 14 72 23 63 37Z')+line('M61 18Q68 4 79 16',4,gold)+star(79,16,13)+shine('M22 56Q24 35 44 34L39 44Z'),
  saw:repeat(10,path('M30 17L53 4 48 21 64 24 50 36Z'))+circ(48,48,27,url('steel'))+gem(48,48,14),
  tree:mirror(trim('M47 34L11 14 18 34 38 47 44 68 23 86 48 78Z'))+path('M7 49L19 32 14 28 33 21 48 5 63 21 82 28 77 32 89 49 70 59 48 48 26 59Z')+dark('M24 44L42 34 48 18 54 34 72 44 48 39Z')
 }
 const back={horns,wings:mirror(wing),rays:repeat(10,spike),ring:orbit,twins:rot(blade,45)+rot(blade,-45),moon:crescent,fangs:forms.tusks,plume:repeat(3,feather),burst:repeat(4,lightning),snow:forms.snow,bat:forms.bat}
 const fg={jewel:gem(48,52,10),glint:star(68,28,13),flare:star(48,47,19),fang:mini(forms.tusks,.55,48,64),cross:mini(forms.cross,.56),leaf:mini(leaf,.55),fire:mini(fire,.56),eye:mini(eye,.62),bolt:mini(lightning,.55),star:mini(forms.sun,.52),moon:mini(crescent,.54),skull:mini(skull,.58),ice:mini(forms.snow,.5),claw:mini(forms.claw,.55),crown:mini(crown,.67,48,18),drop:mini(forms.blood,.49),wing:mini(feather,.58),spider:mini(forms.spider,.54)}
 const art=forms[form]
 if(!art)throw Error('Missing '+id)
 const face=back[detail]?back[detail]+mini(art,.74,48,50):art+(fg[detail]||'')
 const stops=(a,b,d)=>'<stop stop-color="'+a+'"/><stop offset=".52" stop-color="'+b+'"/><stop offset="1" stop-color="'+d+'"/>'
 return '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><defs><radialGradient id="bg" cy=".4" r=".7">'+stops(hue(h,42),hue(h,20),ink)+'</radialGradient><linearGradient id="steel" x2=".28" y2="1">'+stops(hue(h,95),hue(h,66),hue(h-15,37))+'</linearGradient><linearGradient id="trim" x2=".1" y2="1">'+stops(light,gold,hue(accent-17,41))+'</linearGradient></defs><rect width="96" height="96" rx="8" fill="url(#bg)"/><g opacity=".18">'+repeat(12,path('M48 48L42 -19H54Z',c,'none'))+'</g>'+rot(face,tilt)+'</svg>'
}
