function broadcast29(g){
 const a=g.indexOf('function table(){'),b=g.indexOf('function modal(',a)
 if(a<0||b<a)throw Error('Missing scorecard')
 return '('+mastersFit90.toString()+')();\n'+[event89,dial89,cup82,leader82,gold80,sim80,flag80,field80,bug29,venue29,table].map(f=>f.toString()).join('\n')+'\n'+(g.slice(0,a)+g.slice(b))
 .replace("(practice?'':table())","(practice?'':end?table():'<div class=between86>'+sim80(n-1)+'</div>')")
 .replace("meter();map();header28()","meter();map()")
 .replace("$('strike').disabled=false;meter();map()","$('strike').disabled=false;meter();map();bug29()")
}
function venue29(){
 const file=decodeURIComponent(location.pathname.split('/').pop()).replace('.html','')
 const [logo,ink,place]={"Pacific Heights Club":["links/riv/logo.png","#24222c","Pacific Palisades, California"],"Harbour Point Links":["links/ht/logo.png","#005597","Hilton Head Island, South Carolina"],"Quail Ridge Club":["links/qh/logo.png","#362057","Charlotte, North Carolina"],"Brookfield Village":["links/mv/logo.png","#174c38","Dublin, Ohio"],"River Heights":["links/rh/logo.png","#bd1729","Cromwell, Connecticut"],
 'Citrus Bay':['api83.png','#17628e','Orlando, Florida'],
 'Aron Valley Club':['links/architecture/ar65.png','#023459','Newtown Square, Pennsylvania'],
 'Cavern Valley':['links/architecture/cv65.png','#0b5656','Owings Mills, Maryland'],
 'Dune Hills':['026.png','#003e5c','Southampton, New York'],
 'Old Harbour Links':['oldopen.png','#05051b','St Andrews, Scotland'],
 'Eastern Lake':['east/tour.png','#0b5656','Atlanta, Georgia'],
 'Desert Ridge':['003.png','#146445','Scottsdale, Arizona'],
 'Marsh Landing':['011.png','#00395d','Ponte Vedra Beach, Florida'],
 'Cypress Beach':['pebble.jpg','#006684','Monterey Peninsula, California'],
 'Magnolia National':['014.png','#005436','Augusta, Georgia'],
 'College Park Greens':['md.png','#862537','College Park, Maryland']
 }[file]||['tour.svg','#183344','Tournament tees']
 const index=window.base115.courses.indexOf(file)
 return {file,card:window.pack115.cardLogos[index],sim:window.pack115.simLogos[index],logo:window.logo115(index),air:window.air121(index),header:window.pack115.headers[index],custom:window.pack115.broadcast[index],ink,place}
}
function bug29(){
 const career=typeof event28!=='undefined',e=career?event28:null,rows=career?season28.rows(e):null
 const me=career?rows.find(a=>!a.p.id):null
 const n=hole.hole,ord=n>=11&&n<=13?'th':(['th','st','nd','rd'][n%10]||'th')
 const distY=dist(ball,pin)/yd,shotNo=roundData.strokes+1
 const strip=$('strip')
 const first=roundData.first42||1,total=roundData.mode==='single'?1:roundData.limit41||18
 const current=roundData.mode==='single'?1:Math.min(total,Math.max(1,n-first+1))
 const progress=practice?'':e?.playoff?'Playoff':'Hole '+current+'/'+total
 if(progress)strip.dataset.progress46=progress
 else delete strip.dataset.progress46
 strip.setAttribute('aria-label','Scout hole '+n+(progress?' · '+progress:''))
 const cell=$('score')
 const code=({"Pacific Heights Club":"RIV","Harbour Point Links":"HT","Quail Ridge Club":"QH","Brookfield Village":"MV","River Heights":"RH",'Citrus Bay':'BH','Cavern Valley':'CV','Aron Valley Club':'AGC','Dune Hills':'SH','Old Harbour Links':'STA','Eastern Lake':'EL','Cypress Beach':'PB','Desert Ridge':'SCO','Marsh Landing':'TPC','Magnolia National':'AN','College Park Greens':'UMD'})[venue29().file]||''
 const delta=shotNo-hole.par
 const label=({'-3':'Albatross','-2':'Eagle','-1':'Birdie',0:'Par',1:'Bogey',2:'Double Bogey',3:'Triple Bogey'})[delta]||signed(delta)
 const text=lie==='Green'?'For '+label:'To Hole: '+(distY<10?(distY*3).toFixed(1)+' Feet':round(distY)+' Yards')
 const rank36=career?season28.rank():null
 const cut83=code==='CV'||code==='EL'?30:50
 const badge='<span class="cup32" title="Season rank · Top '+cut83+' qualify"><span>'+(rank36??'–')+'</span><svg viewBox="0 0 60 40" fill="white" aria-hidden="true"><path d="M5 4H55Q51 16 33 19L31 21L34 23L32 26L39 38H21L28 26L26 23L29 21L27 19Q9 16 5 4"/><path d="M9 2H1Q4 18 26 22M51 2H59Q56 18 34 22" fill="none" stroke="white" stroke-width="1.4"/></svg></span>'
 const masters=career&&venue28.i===5
 cell.classList.toggle('masters48',masters)
 const nums=Array.from({length:Math.max(hole.par,shotNo)},(_,i)=>i+1).slice(-6)
 if(career&&!["PB","SCO","UMD","BH","RIV","HT","QH","MV","RH"].includes(code)){
  const board=$('tourButton'),esc=season28.esc
  const cup=cup82()
  const open=code==='STA',us=code==='SH',players=code==='TPC',modern=['CV','AGC','EL'].includes(code)
  const title=e.playoff?'Sudden Death':['First','Second','Third','Final'][e.r-1]+' Round'
  const openHeader=open?'<header>'+((venue29().header||venue29().custom)?'<img style="background:transparent;filter:none;object-fit:contain;max-width:95%;height:92%;width:auto" alt="" src="'+(venue29().header||venue29().custom)+'">':esc(venue28.name))+'</header>':''
  const limit=8
  const top=rows.filter(a=>!a.p.out).slice(0,limit)
  const extra=!top.includes(me)
  if(extra)top.push(me)
  const last=p=>p.name.trim().split(/\s+/).pop()
  const par=course.holes.reduce((s,h)=>s+h.par,0)
  board.dataset.tv80=code
  if(!players)cell.dataset.tv80=code
  board.classList.toggle('glass80',modern||masters)
  board.setAttribute('aria-label','Leaderboard, your position '+me.pos)
  const headerArt=venue29().header
  const packedHeader=headerArt?'<header style="height:'+(us?'3.12em':'2.2em')+'"><img style="filter:none;background:transparent;height:'+(us?'88%':'86%')+';width:auto;max-width:90%;object-fit:contain" alt="'+esc(venue28.name)+'" src="'+headerArt+'"></header><section>'+title+'</section>':''
  board.innerHTML=(modern||masters?(headerArt?'<header style="height:2.4em"><img style="height:100%;width:95%;object-fit:contain;filter:none;background:transparent" alt="" src="'+headerArt+'"></header>':''):open?openHeader:packedHeader||'<header><img alt="" style="background:transparent;filter:none;flex:none;height:1.45em;width:1.45em;object-fit:contain;vertical-align:middle;margin-right:.32em" src="'+(venue29().custom||window.tour121)+'">'+esc(venue28.name)+'</header><section>'+title+'</section>')+top.map((a,i)=>{
   const name=(rows.some(b=>b!==a&&last(b.p)===last(a.p))?a.p.name[0]+'. ':'')+last(a.p)
   const thru=a.thru===18?(open||masters?'F':par+a.today):a.thru||'–'
   return '<div class="line80 '+(a===me?'mine80 '+(extra?'extra80':''):'')+'"><small>'+(top[i-1]?.pos===a.pos&&!(extra&&a===me)?'':a.pos.replace('T',''))+'</small><span>'+esc(name)+'</span><b>'+signed(a.total)+'</b><em>'+thru+'</em></div>'
  }).join('')
  if(!players){
  const rank=['STA','AN','EL','AGC','SH'].includes(code)?'':badge
  const icon=modern||masters||open?'':'<img style="object-fit:contain" src="'+venue29().air+'" alt="">'
  const yards=Math.round((hole.tees?.[0]?.meters||0)/.9144)
  cell.innerHTML='<div hidden><span id="num"></span><span id="total"></span><span id="info"></span></div>'+
   (masters?leader82(me,rows):'')+
   (icon?'<div class="icon80">'+icon+'</div>':'')+
   '<div class="name80">'+(open?'<u>'+n+'</u>'+flag80(me.p.country):rank)+'<strong>'+esc(last(me.p))+'</strong><b>'+signed(me.total)+'</b></div>'+
   '<div class="shots80"><span>'+(open?'PAR '+hole.par:n+ord)+'</span>'+(masters?'PAR '+hole.par:(modern||us)&&yards?'<b>'+yards+(us?'':' YDS')+'</b>':'')+
   nums.map(i=>'<i class="'+(shotNo===i?'now80 '+(players&&delta?(delta<0?'under80':'over80'):''):'')+'">'+i+'</i>').join('')+'</div>'+
   '<div class="dist80">'+(open?text.replace('To Hole: ','').replace('Yards','YDS').replace('Feet','FT'):text)+'</div>'
  cell.querySelector('.cup32')?.classList.toggle('qualified36',rank36!=null&&rank36<=cut83)
  const name=cell.querySelector('strong')
  if(!masters&&name.textContent.length>12)name.style.fontSize=Math.max(.55,12/name.textContent.length)+'em'
  return
  }
 }
 const sawgrass=career&&code==="TPC"
 cell.classList.toggle("players86",sawgrass)
 cell.innerHTML='<div hidden><span id="num"></span><span id="total"></span><span id="info"></span></div>'+(career?(sawgrass?gold80():venue29().custom||window.pack115.tour[0]?'<img style="object-fit:contain;height:90%;max-height:3.3em" src="'+(venue29().custom||window.tour121)+'" alt="">':'<img src="tour.svg" alt="Links">')+badge:'')+'<span class="tvName"></span><span class="tvScore"></span><span class="tvHole">'+n+ord+'<span>'+nums.map(i=>'<em class="'+(i===shotNo?'active':'')+'">'+i+'</em>').join('')+'</span><span>'+(window.pack115.courses[window.base115.courses.indexOf(venue29().file)]||'Links').split(/ +/).map(w=>w[0]).join('').toUpperCase().slice(0,3)+'</span></span><span class="tvDistance">'+text+'</span>'
 const mark=cell.querySelector('.tvHole em.active')
 if(mark){
  const count=Math.min(3,Math.abs(delta))
  mark.style.borderRadius=delta<0?'50%':'0'
  mark.style.borderColor=delta?'#d0e6f4':'transparent'
  mark.style.boxShadow=Array.from({length:count-1},(_,i)=>'0 0 0 '+(2*i+1)+'px #183c56,0 0 0 '+(2*i+2)+'px #d0e6f4').join(',')
  mark.title=label
 }
 cell.classList.toggle('quick40',!career)
 if(career)cell.querySelector('.cup32').classList.toggle('qualified36',rank36!==null&&rank36<=cut83)
 cell.querySelector('.tvName').textContent=career?(pro.name?.trim()||'Player').split(/\s+/).pop():venue29().file
 cell.querySelector('.tvScore').textContent=practice?'P':signed(me?me.total:scoreTotal())
 const name32=cell.querySelector('.tvName')
 if(!career&&name32.textContent.length>25)name32.style.fontSize=".61em"
 if(!career&&name32.textContent.length>19)name32.style.fontSize='.56em'
 if(career&&name32.textContent.length>12)name32.style.fontSize=Math.max(.55,12/name32.textContent.length)+'em'

 if(!career||sawgrass)return
 const board=$('tourButton'),esc=season28.esc
 const list=rows.filter(a=>!a.p.out).slice(0,8)
 const last=a=>a.p.name.trim().split(/\s+/).pop()
 const separate=!list.includes(me);if(separate)list.push(me)
 let prev=''
 board.innerHTML='<span class="tvEvent">'+(venue29().header?'<img alt="" style="display:block;margin:auto;height:2.3em;width:92%;object-fit:contain" src="'+venue29().header+'">':esc(venue28.name))+'</span><span class="tvRound">'+(e.playoff?'Sudden Death':['First','Second','Third','Final'][e.r-1]+' Round')+'</span>'+list.map(a=>{
  const pos=a.pos===prev&&!(separate&&a===me)?'':a.pos.replace('T','');prev=a.pos
  const name=(rows.some(b=>b!==a&&last(b)===last(a))?a.p.name[0]+'. ':'')+last(a)
  const end=a.thru===18?course.holes.reduce((s,h)=>s+h.par,0)+a.today:a.thru||'–'
  return '<span class="tvRow'+(a===me?(separate?' extra32':' top81'):'')+(a.thru===18?' finished32':'')+'"><i>'+pos+'</i><span>'+esc(name)+'</span><b>'+signed(a.total)+'</b><em>'+end+'</em></span>'
 }).join('')
 board.setAttribute('aria-label','Open leaderboard. Your position '+me.pos)
}
function table(){
 const x=venue29(),scores=roundData.scores
 function nine(offset){
  const hs=course.holes.slice(offset,offset+9)
  function row(label,cells,total){return '<tr><th>'+label+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'<th>'+total+'</th></tr>'}
  const pars=hs.map(h=>h.par),yards=hs.map(h=>round(h.tees[0].meters/yd)),s=scores.slice(offset,offset+9)
  const sum=vs=>vs.reduce((a,b)=>a+b,0)
  return '<table>'+row('Hole',hs.map(h=>h.hole),offset?'IN':'OUT')+row('Yards',yards,sum(yards))+row('Par',pars,sum(pars))+row('Score',s.map((v,i)=>{
   if(v==null)return '–'
   const d=v-pars[i]
   return '<span class="mark '+(d<0?'under':d>0?'over':'')+(Math.abs(d)>1?' twice':'')+'"><i>'+v+'</i></span>'
  }),s.some(v=>v!=null)?sum(s):'–')+'</table>'
 }
 return '<div class="paper29" style="--ink:'+x.ink+'"><div><img src="'+(x.card||x.logo)+'" alt=""><span>'+x.file+'<small>'+x.place+'　 •　 Tournament</small></span></div>'+nine(0)+nine(9)+'<div class="legend29"><span class="mark under twice">3</span>Eagle <span class="mark under">3</span>Birdie <span class="mark over">5</span>Bogey <span class="mark over twice">6</span>Double+</div></div>'
}

function flag80(c){
 c=String(c||'').trim()
 c=({'england':'ENG','scotland':'SCO','wales':'WLS','northern ireland':'NIR','united states of america':'US','uk':'GB'})[c.toLowerCase()]||c
 if(c.length>3){
  const names=new Intl.DisplayNames(['en'],{type:'region'})
  outer:for(let i=65;i<=90;i++)for(let j=65;j<=90;j++){
   const k=String.fromCharCode(i,j)
   if(names.of(k)?.toLowerCase()===c.toLowerCase()){c=k;break outer}
  }
 }
 c=c.toUpperCase()
 const iso=({ARG:'AR',AUS:'AU',AUT:'AT',BEL:'BE',CAN:'CA',CHN:'CN',COL:'CO',DEN:'DK',ENG:'GB',FIJ:'FJ',FIN:'FI',FRA:'FR',GER:'DE',IRL:'IE',ITA:'IT',JPN:'JP',KOR:'KR',MEX:'MX',NIR:'GB',NOR:'NO',NZL:'NZ',PHI:'PH',PUR:'PR',RSA:'ZA',SCO:'GB',SWE:'SE',TPE:'TW',USA:'US',VEN:'VE'})[c]||(/^[A-Z]{2}$/.test(c)?c:null)
 const code=({ENG:'gb-eng',SCO:'gb-sct',WLS:'gb-wls',NIR:'gb-nir'})[c]||iso?.toLowerCase()
 return code?'<span class="flag80"><img src="nations/'+code+'.png" alt="'+c+'"></span>':''

}
function field80(){
 const rows=season28.rows(event28),par=course.holes.reduce((s,h)=>s+h.par,0)
 return '<div id="field80"><header><img class="players81" src="'+window.logo115(4)+'" alt=""></header><section>Ponte Vedra Beach, FL · '+['First','Second','Third','Final'][event28.r-1]+' RD</section><div><span></span><span></span><span></span><span>Total</span><span>'+par+'</span><span>Today</span></div><article>'+rows.map((a,i)=>'<div class="'+(a.p.id?'':'mine80')+'"><span>'+(rows[i-1]?.pos===a.pos?'':a.pos.replace('T',''))+'</span>'+'<span></span>'+'<span>'+season28.esc(a.p.name)+'</span><span>'+signed(a.total)+'</span><span>'+(a.thru===18?par+a.today:a.thru||'–')+'</span><span>'+(a.today==null?'–':signed(a.today))+'</span></div>').join('')+'</article></div>'
}
function sim80(n){
 const v=venue29(),pga=v.file==='Aron Valley Club',wide=pga||['Eastern Lake','Cavern Valley'].includes(v.file),us=v.file==='Dune Hills'
 const rows=typeof event28==='undefined'?[]:season28.rows(event28),me=rows.find(a=>!a.p.id)
 const theme=({'Eastern Lake':'tour83','Marsh Landing':'players82','Magnolia National':'masters82','Old Harbour Links':'open82','Cavern Valley':'bmw82'})[v.file]||''
 const feature=theme==='open82'&&(v.custom||v.sim)?' data-jug':theme==='bmw82'&&(v.sim||window.pack115.logos[14])?' data-wordmark':''
 const logo='<img'+feature+' src="'+(v.sim||(!theme&&!us&&!pga?v.custom||window.tour121:v.air))+'" alt="">'
 const scores=roundData.scores,pars=course.holes.map(h=>h.par),sum=x=>x.reduce((a,b)=>a+b,0)
 const subtotal=(i,k)=>Array.from({length:k},(_,j)=>scores[i+j]).every(x=>x>0)?sum(scores.slice(i,i+k)):''
 const box=(h,p,s,cls='')=>'<div class="box80 '+cls+'"><div>'+h+'</div><div>'+p+'</div><div><span><i>'+s+'</i></span></div></div>'
 const nine=i=>pars.slice(i,i+9).map((p,j)=>{
  const s=scores[i+j],d=s-p
  return box(i+j+1,p,s||'',(s&&i+j===n?'new89 ':'')+(s&&d?(d<0?'bird80':'bog80')+(Math.abs(d)>1?' double80':''):''))
 }).join('')
 const total=i=>box(i?'IN':'OUT',sum(pars.slice(i,i+9)),subtotal(i,9),'sum80')
 const i=n<9?0:9
 return '<div class="sim80 '+(wide?'wide80 ':'')+(pga?'pga80':us?'us80':theme)+'">'+leader82(me,rows)+
 '<div class="crest82">'+logo+'</div><div class="who80">'+(me?(theme==="open82"?flag80(me.p.country):'')+season28.esc(me.p.name):v.file)+'</div><div class="net80">'+signed(me?me.total:scoreTotal())+'</div><div class="holes80">'+(wide?nine(0)+total(0)+nine(9)+total(9)+box('TOTAL',sum(pars),subtotal(0,18),'total80'):nine(i)+box('',sum(pars.slice(i,i+9)),subtotal(i,9),'total80'))+'</div></div>'
}

function gold80(){
 const art=venue29().custom
 if(art)return '<span class="swing81" style="background-image:url('+art+')"></span>'
 return '<span class="swing81"></span>'}

function cup82(){return '<svg viewBox="0 0 44 76" fill="currentColor"><path d="M20 2h4v7l5 4H15l5-4zM12 14h20l3 6H9zM9 22h26l-2 15q-2 6-9 9v4l7 4H13l7-4v-4q-7-3-9-9zM13 56h18v13H13zM10 70h24v4H10z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M11 24Q-4 13 6 32L14 42M33 24Q48 13 38 32L30 42"/></svg>'}
function leader82(me,rows){
 if(!me||me.p.out||!me.thru||!/^T?1$/.test(me.pos)||rows.some(a=>!a.p.out&&a.total<me.total))return ''
 return '<aside>'+(me.pos==='T1'||rows.some(a=>a!==me&&!a.p.out&&a.total===me.total&&a.pos==='T1')?'CO-LEADER':'LEADER')+'</aside>'
}

function dial89(){
 const active=phase==='contact',running=active||phase==='power'
 const windowSize=.55*(club===13||!curveScale()?1:Math.max(.39,1-.32*Math.abs(trajectory137)-.28*Math.abs(shape-stock137())))*(({Power:6,Flop:7,Knockdown:17,Chip:9,Pitch:10,Stinger:8,Bump:14})[style]|| (club===13?14:11))

 const root=$('meter'),put=club===13
 if(!$('ring89'))root.insertAdjacentHTML('afterbegin','<div id="ring89"><div id="arm89"></div><div id="wave101"></div></div><div id="locks101"></div>')
 if(phase==='ready'){dial89.path=null;dial89.powerPerfect=false}
 const radial=phase==='power'||phase==='ready'
 root.classList.toggle('radial101',radial)
 const period=put?1.04:.92
 const angle=active?Math.max(0,time)*360/period-180:0
 const pathStage=dial89.path==null
 const target=put||!curveScale()?0:-shape*(pathStage?5:1.6)
 const span=pathStage?21:31
 const center=Math.sign(target)*(windowSize+(pathStage?31:12)*Math.abs(shape))
 const deltaAngle=angle-center
 const err=Math.sign(deltaAngle)*Math.max(0,Math.abs(deltaAngle)-windowSize)/(180-windowSize)
 root.style.setProperty('--aim105',center+'deg')
 root.classList.toggle('low105',!!((phase==='ready'||phase==='power')&&suggest<.77))
 dial89.goal=Math.round(target*10)/10
 if(active){
  precision=err
  const rough=lie==='Rough'?(typeof levels!=='undefined'&&levels?.grass96?.(ball[0],ball[2])>.04?1.78:1.34):1
  const skill=put?stats41[4]:club>=9?stats41[3]:club>=3?stats41[2]:stats41[1]
  const scale=rough*(1-.27*skill-.12*stats41[1])*(rough>1||lie==='Sand'?1-.25*stats41[5]:1)
  const outside=Math.sign(deltaAngle)*Math.max(0,Math.abs(deltaAngle)-windowSize)
  const between=center!==0&&Math.sign(outside)!==Math.sign(center)&&Math.sign(angle)===Math.sign(center)
  const miss=between?target*(Math.abs(angle)/(Math.abs(center)-windowSize)-1):
    center!==0&&Math.sign(angle)!==Math.sign(center)?-target+Math.sign(angle)*span*Math.pow(Math.abs(angle)/180,.84):
    Math.sign(outside)*span*Math.pow(Math.abs(outside)/(180-windowSize),.84)
  dial89.deg=err===0?dial89.goal:angle===0?0:Math.round((target+miss*scale)*10)/10
 }
 // Power spans the entire range. The gold ring follows the selected carry.
 const half=windowSize/360
 if(radial){
  const charge=running?1-Math.abs(1-(time/period)%2):0
  const radius=.78*charge
  root.style.setProperty('--target103',(.78*suggest)*100+'%')
  root.style.setProperty('--band',(.78*half)*100+'%')
  $('wave101').style.transform='scale('+(running?radius:0)+')'
  if(running){
   dial89.powerPerfect=Math.abs(charge-suggest)<=half
   power=Math.min(1,Math.max(.01,dial89.powerPerfect?suggest:charge))
  }
 }
 root.style.setProperty('--arc',windowSize+'deg')
 $('arm89').style.transform='rotate('+angle+'deg)'
 const signed=v=>(v>0?'+':'')+v.toFixed(1)+'°'
 const locks141=active?Math.round(power*100)+'%'+(dial89.path==null?'':'   ·   Path '+signed(dial89.path))+(put?'':'   ·   Aim '+signed(dial89.goal)):'';const out141=$('locks101');if(out141.textContent!==locks141)out141.textContent=locks141
}
function event89(){
 const v=venue29(),key=({"Pacific Heights Club":"riv","Harbour Point Links":"ht","Quail Ridge Club":"qh","Brookfield Village":"mv","River Heights":"rh",'Citrus Bay':'bayhill','Marsh Landing':'d9f1c1bcd9','Cypress Beach':'43e3b4554d','Desert Ridge':'fa3568eafb','Magnolia National':'0955805bd9','College Park Greens':'79991c2add','Aron Valley Club':'ar','Cavern Valley':'cv','Dune Hills':'sh','Old Harbour Links':'sa','Eastern Lake':'east'})[v.file]
 dialog.style.setProperty('--cover','url("covers/'+key+'.jpg")')
 dialog.style.setProperty('--ink',v.ink)
 const sim=$('autoPaper')
 dialog.classList.toggle('venue89',!!(sim||$('round')||$('backGame')||$('continue')||$('board28')))
 if(sim||$('round')||$('backGame')){
  const banner=document.createElement('div')
  banner.className='brand89'
  banner.innerHTML='<img alt="" src="'+v.air+'"><div></div>'
  banner.lastChild.textContent=sim?(typeof venue28==='undefined'?v.file:venue28.name):v.place
  dialog.prepend(banner)
 }
 if(!dialog.bound89){
  dialog.bound89=true
  dialog.addEventListener('click',e=>{
   const b=e.target.closest('button,a'),card=dialog.querySelector('.between86,#autoPaper')
   if(!card||!b||b.id==='pace44'||(b.id==='autoSkip'&&$('pace44'))||dialog.replay89||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   e.preventDefault();e.stopImmediatePropagation()
   if(dialog.leaving89)return
   dialog.leaving89=true
   card.animate([{opacity:1},{opacity:0,transform:'translateY(22px)'}],{duration:175,fill:'forwards'}).finished.then(()=>{
    dialog.leaving89=false
    if(dialog.open&&dialog.contains(b)){dialog.replay89=true;try{b.click()}finally{dialog.replay89=false}}
   })
  },true)
 }
}

// Measure the natural text independently of its fitted size on every new card.
function mastersFit90(){
 if(!decodeURIComponent(location.pathname).endsWith("/Magnolia National.html"))return
 const selector='#score[data-tv80="AN"] .name80 strong,.sim80.masters82 .who80'
 const watched=new Set()
 function fit(box){
  const label=box.firstElementChild
  if(!label||!box.clientWidth)return
  const style=getComputedStyle(box)
  const width=box.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
  const scale=Math.min(1,width/Math.max(1,label.offsetWidth))
  label.style.transform='scaleX('+scale+')'
 }
 const resize=new ResizeObserver(entries=>entries.forEach(entry=>fit(entry.target)))
 function refresh(){
  for(const box of watched)if(!box.isConnected){resize.unobserve(box);watched.delete(box)}
  for(const box of document.querySelectorAll(selector)){
   if(watched.has(box))continue
   const label=document.createElement('span')
   label.textContent=box.textContent
   box.replaceChildren(label)
   watched.add(box);resize.observe(box);fit(box)
  }
 }
 const observer=new MutationObserver(refresh)
 for(const id of ['score','dialog']){
  const root=document.getElementById(id)
  if(root)observer.observe(root,{childList:true,subtree:true})
 }
 refresh()
 document.fonts.ready.then(()=>watched.forEach(fit))
 document.fonts.addEventListener('loadingdone',()=>watched.forEach(fit))
}
