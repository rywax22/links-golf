function careerPatch28(g){
 const entry=g.lastIndexOf('\n start()\n window.addEventListener')
 if(entry<0)throw Error('Career startup missing')
 const end=g.indexOf('})().catch',entry)
 g=g.slice(0,entry)+`
 if(!event28||!season28.unlocked(event28.i)||event28.result||event28.r===event28.finished&&!event28.playoff||!decodeURIComponent(location.pathname).endsWith('/'+venue28.file+'.html')){
  location.replace('Career.html');return
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 const rankButton=document.createElement('button')
 rankButton.id='tourButton';rankButton.title='Tournament leaderboard';rankButton.onclick=board28;$('hud').append(rankButton)
 launch28()
 $('loading').hidden=true
 `+g.slice(end)
 return 'const season28=window.Tour28,event28=season28.db.events[new URLSearchParams(location.search).get("career")],venue28=season28.events[event28?.i];\n'+
 [launch28,board28,header28,complete28,pause28].map(fn=>fn.toString()).join('\n')+'\n'+
 g.replace(/function store\(\).*?\n/,`function store(){if(phase!=='complete'){event28.saved={...roundData,scores:[...roundData.scores],ball:[...ball],lie};season28.save()}}\n`)
 .replace("function menu(){","function menu(){return pause28();")
 .replace("if(a===' ')act()", "if(a.toLowerCase()==='b')board28();if(a===' ')act()")
 .replace("phase='complete'\n modal(", "phase='complete';return complete28(title);\n modal(")
 .replace("$('strike').disabled=false;meter();map()", "$('strike').disabled=false;meter();map();header28()")
}
function launch28(){
 const e=event28,T=season28,s=e.saved,po=e.playoff
 start(po?18:1,0,0,'round',s)
 if(!po&&!s&&!e.saved){e.saved={...roundData,scores:[...roundData.scores]};T.save()}
 if(!po&&roundData.first42>1){
  const stop=roundData.first42-1,firstBlank=roundData.scores.slice(0,stop).findIndex(x=>x==null)
  if(firstBlank>=0)return reveal44(firstBlank,stop,'Continue to hole '+(stop+1)+' →',()=>{
   e.saved={...e.saved,...roundData,scores:[...roundData.scores]}
   T.save()
   return ()=>{dialog.close();launch28()}
  })
 }
 paint()
 const label=po?'Sudden death · 18':('Round '+e.r+'　·　'+T.clock(e.field[0].tees[e.r-1]))
 modal('<small>'+label+'</small><h1>'+T.esc(venue28.name)+'</h1><p>'+T.esc(pro.name)+' · '+T.esc(venue28.file)+(po?'':' · '+roundData.limit41+' played / '+(18-roundData.limit41)+' auto-played · Starting hole '+roundData.n)+'</p>'+'<p>'+(po?'Lowest score advances. Ties replay 18.':s?.strokes?'Hole '+s.n+' · '+s.strokes+' strokes played':!T.hasCut(e.i)?e.field.length+' players · No cut':e.r<=2?e.field.length+' players · Top 50 and ties'+(T.hosted(e.i)?' or within 10 shots of lead':'')+' after 36 holes':'Weekend field · '+e.field.filter(p=>!p.out).length+' players')+'</p><button class="primary" id="round">'+(s&&(s.strokes||s.n>roundData.first42)?'Resume':'Tee off')+' →</button><button class="secondary" id="field28">Leaderboard</button><a href="Career.html#'+e.i+'">Season schedule</a>',false)
 $('round').onclick=()=>{dialog.close();stamp=performance.now();render()}
 $('field28').onclick=()=>board28(launch28)
}
function header28(){
 const T=season28,e=event28,row=T.rows(e).find(a=>!a.p.id)
 $('tourButton').innerHTML='<img alt="" src="'+venue28.logo+'">'+(e.playoff?'Playoff':('R'+e.r+'　'+row.pos+'　'+T.signed(row.total)))+'　Leaderboard'
}
function board28(back){
 if(phase!=='ready')return
 modal((venue29().file==='Marsh Landing'?field80():'<small>'+season28.esc(venue28.name)+'</small>'+season28.board(event28))+'<button id="dismiss28" class="primary">Back to round</button>',false)
 $('dismiss28').onclick=()=>typeof back==='function'?back():dialog.close()
}
function pause28(){
 if(['power','contact'].includes(phase))reset()
 if(phase!=='ready')return
 modal('<small>'+season28.esc(venue28.name)+'</small><h1>Round paused</h1><p>Hole '+hole.hole+' · Progress saved</p><button class="primary" id="backGame">Continue round</button><button class="secondary" id="field28">Leaderboard</button><a href="Career.html#'+event28.i+'">Save &amp; leave</a><button class="secondary" id="withdraw129">Withdraw · −5 tokens</button>')
 $('withdraw129').onclick=()=>season28.withdraw(event28);$('backGame').onclick=()=>dialog.close();$('field28').onclick=()=>board28(pause28)
}
function complete28(title,settled=false){
 const T=season28,e=event28,n=roundData.n,st=roundData.strokes,end=n===18,po=e.playoff,day=e.r
 if(settled){}
 else if(po)T.extra(e,st-hole.par)
 else{
  e.field[0].holes[day-1][n-1]=st-hole.par
  if(end)T.complete(e)
  else e.saved={...roundData,n:n+1,strokes:0,scores:[...roundData.scores]}
 }
 T.save()
 const row=T.rows(e).find(a=>!a.p.id)
 const heading=e.result==='Champion'?'You won!':e.result==='Missed cut'?'Missed cut':e.result?'Finished '+row.pos:e.playoff?'Sudden death':end&&day===2&&T.hasCut(e.i)?'You made the cut':end?'Round '+day+' complete':title
 const between=()=>'<div class="between86">'+sim80(n-1)+'</div>'
 const label=e.result?'Season schedule':e.playoff?'Play 18 again':end?'Start round '+(day+1):'Next hole'
 modal('<small>'+T.esc(venue28.name)+' · Hole '+n+'</small><h1>'+heading+'</h1><p>'+st+' strokes　·　'+row.pos+'　·　Total '+T.signed(row.total)+(e.result?'<br>'+(e.winner===0?'Trophy earned · ':'')+'+'+T.earned(e)+' tokens':'')+(e.result&&e.i!==10?'<br>+'+T.points(e)+' points　·　Season total '+T.total():'')+'</p><button id="continue" class="primary">'+label+(end?' →':'')+'</button><button class="secondary" id="board28">Leaderboard</button><div id="body28">'+(end?T.board(e):between())+'</div><a href="Career.html#'+e.i+'">Save &amp; leave</a><button class="secondary" id="withdraw129">Withdraw · −5 tokens</button>',false)
 $('board28').onclick=()=>{$('body28').innerHTML=$('body28').querySelector('.standings')?(end?table():between()):T.board(e)}
 $('continue').onclick=()=>{
  if(e.result){location.href='Career.html#'+e.i;return}
  dialog.close()
  if(end){if(!e.playoff)T.nextDay(e,T.rows(e));launch28()}
  else{roundData.n++;roundData.strokes=0;setup()}
 }
}
