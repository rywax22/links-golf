(()=>{
const w=window,b=w.base115
w.boot115=['defaults','lineup','crests','identity'].map(f=>'<script src="'+f+'.js"></script>').join('')
w.clean115=s=>{
 if(typeof s!=='string'||!s.trim()||s.length>54||!/^[-\p{L}\p{M}0-9 .&'’]+$/u.test(s))return false
 const t=s.normalize('NFKD').toLowerCase().replace(/[0134578]/g,n=>({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b'})[n]).replace(/[^a-z]/g,'').replace(/(.)\1+/g,'$1')
 return !/\b(ass|dick|cock|sex|tits?|crap|piss|fag|damn|penis|vagina|bastards?)\b/i.test(s)&&!/fuck|fuk|shit|bitch|cunt|as[hs]ole|dickhead|motherf|cock sucker|cocksucker|wanker|slut|whore|niger|niga|fagot|retard|porn|nazi|kike|pussy|dildo|blowjob|bastard/.test(t)&&!['as','dick','cock','sex','tit','tits','crap','piss','fag','damn','penis','vagina'].includes(t)
}
w.validateTee122=m=>{
 if(!m||!clean115(m.name))throw Error('Choose a valid model name')
 const {vertices:v,faces:f}=m
 if(!Array.isArray(v)||!Array.isArray(f)||v.length<9||v.length%3||v.length>36000||f.length<4||f.length%4||f.length>48000||
 v.some((a,i)=>!Number.isInteger(a)||Math.abs(a)>600||(i%3===1&&a<0))||
 f.some((a,i)=>!Number.isInteger(a)||a<0||a>=(i%4===3?16777216:v.length/3)))throw Error('Invalid marker geometry. Use up to 12000 triangles and millimetre coordinates.')
 return {name:m.name,vertices:v,faces:f}
}
w.check115=p=>{
 if(!p||p.version!==1)throw Error('Choose a Links 115 JSON pack.')
 const out={version:1,numbered:b.events.map((_,i)=>p.numbered?.[i]===true && (i===9||i===13))}
 for(let k of ['courses','events','players','brands','logos','flags','markers']){
 const a=p[k]===undefined&&["flags","markers"].includes(k)?b[k]:p[k];if(!Array.isArray(a)||a.length!==b[k].length)throw Error('Wrong number of '+k)
 out[k]=a.map((s,i)=>{
 if(['logos','flags','markers'].includes(k)){
 if(s===null||typeof s==='string'&&s.length<2200000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(s))return s
 }else if(clean115(s))return s.trim()
 throw Error('Check '+k+' entry '+(i+1)+'. Use appropriate names and valid images.')
 })
 if(!['logos','flags','markers'].includes(k)&&new Set(out[k].map(x=>x.toLowerCase())).size!==a.length)throw Error('Duplicate '+k+' in this pack.')
 }
 for(const [key,n] of [['cardLogos',b.events.length],['simLogos',b.events.length],['headers',b.events.length],['broadcast',b.events.length],['tour',1]]){
 const art=p[key]??Array(n).fill(null)
 if(!Array.isArray(art)||art.length!==n||art.some(s=>s!==null&&!(typeof s==='string'&&s.length<2200000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(s))))throw Error('Invalid '+key+' artwork.')
 out[key]=art.slice()
 }
 const models=p.teeModels??Array(b.events.length).fill(null)
 if(!Array.isArray(models)||models.length!==b.events.length)throw Error('Wrong number of tee models')
 out.teeModels=models.map((m,i)=>i===5?{"name":"Locked wooden logs","vertices":[-210,0,79,210,0,79,206,6,77,-206,6,77,-210,0,0,210,0,0,202,13,75,-202,13,75,197,19,74,-197,19,74,193,25,74,-193,25,74,190,32,73,-190,32,73,186,39,72,-186,39,72,182,45,69,-182,45,69,179,50,64,-179,50,64,175,53,58,-175,53,58,172,57,52,-172,57,52,170,60,47,-170,60,47,167,64,42,-167,64,42,165,69,37,-165,69,37,163,73,32,-163,73,32,162,77,27,-162,77,27,161,79,20,-161,79,20,160,80,13,-160,80,13,159,79,7,-159,79,7,159,77,0,-159,77,0,159,76,-6,-159,76,-6,160,75,-13,-160,75,-13,161,76,-19,-161,76,-19,162,76,-26,-162,76,-26,163,75,-33,-163,75,-33,165,72,-39,-165,72,-39,167,68,-44,-167,68,-44,170,62,-48,-170,62,-48,172,57,-52,-172,57,-52,175,51,-56,-175,51,-56,179,47,-60,-179,47,-60,182,43,-65,-182,43,-65,186,38,-70,-186,38,-70,190,33,-75,-190,33,-75,193,27,-77,-193,27,-77,197,20,-78,-197,20,-78,202,13,-78,-202,13,-78,206,6,-77,-206,6,-77,210,0,-76,-210,0,-76],"faces":[0,1,2,5520166,0,2,3,5520166,4,0,3,15384970,5,1,2,15384970,3,2,6,6769716,3,6,7,6769716,4,3,7,15384970,5,2,6,15384970,7,6,8,8545609,7,8,9,8545609,4,7,9,15384970,5,6,8,15384970,9,8,10,4667440,9,10,11,4667440,4,9,11,15384970,5,8,10,15384970,11,10,12,5520166,11,12,13,5520166,4,11,13,15384970,5,10,12,15384970,13,12,14,6769716,13,14,15,6769716,4,13,15,15384970,5,12,14,15384970,15,14,16,8545609,15,16,17,8545609,4,15,17,15384970,5,14,16,15384970,17,16,18,4667440,17,18,19,4667440,4,17,19,15384970,5,16,18,15384970,19,18,20,5520166,19,20,21,5520166,4,19,21,15384970,5,18,20,15384970,21,20,22,6769716,21,22,23,6769716,4,21,23,15384970,5,20,22,15384970,23,22,24,8545609,23,24,25,8545609,4,23,25,15384970,5,22,24,15384970,25,24,26,4667440,25,26,27,4667440,4,25,27,15384970,5,24,26,15384970,27,26,28,5520166,27,28,29,5520166,4,27,29,15384970,5,26,28,15384970,29,28,30,6769716,29,30,31,6769716,4,29,31,15384970,5,28,30,15384970,31,30,32,8545609,31,32,33,8545609,4,31,33,15384970,5,30,32,15384970,33,32,34,4667440,33,34,35,4667440,4,33,35,15384970,5,32,34,15384970,35,34,36,5520166,35,36,37,5520166,4,35,37,15384970,5,34,36,15384970,37,36,38,6769716,37,38,39,6769716,4,37,39,15384970,5,36,38,15384970,39,38,40,8545609,39,40,41,8545609,4,39,41,15384970,5,38,40,15384970,41,40,42,4667440,41,42,43,4667440,4,41,43,15384970,5,40,42,15384970,43,42,44,5520166,43,44,45,5520166,4,43,45,15384970,5,42,44,15384970,45,44,46,6769716,45,46,47,6769716,4,45,47,15384970,5,44,46,15384970,47,46,48,8545609,47,48,49,8545609,4,47,49,15384970,5,46,48,15384970,49,48,50,4667440,49,50,51,4667440,4,49,51,15384970,5,48,50,15384970,51,50,52,5520166,51,52,53,5520166,4,51,53,15384970,5,50,52,15384970,53,52,54,6769716,53,54,55,6769716,4,53,55,15384970,5,52,54,15384970,55,54,56,8545609,55,56,57,8545609,4,55,57,15384970,5,54,56,15384970,57,56,58,4667440,57,58,59,4667440,4,57,59,15384970,5,56,58,15384970,59,58,60,5520166,59,60,61,5520166,4,59,61,15384970,5,58,60,15384970,61,60,62,6769716,61,62,63,6769716,4,61,63,15384970,5,60,62,15384970,63,62,64,8545609,63,64,65,8545609,4,63,65,15384970,5,62,64,15384970,65,64,66,4667440,65,66,67,4667440,4,65,67,15384970,5,64,66,15384970,67,66,68,5520166,67,68,69,5520166,4,67,69,15384970,5,66,68,15384970,69,68,70,6769716,69,70,71,6769716,4,69,71,15384970,5,68,70,15384970,71,70,72,8545609,71,72,73,8545609,4,71,73,15384970,5,70,72,15384970,73,72,74,4667440,73,74,75,4667440,4,73,75,15384970,5,72,74,15384970,75,74,76,5520166,75,76,77,5520166,4,75,77,15384970,5,74,76,15384970,77,76,78,6769716,77,78,79,6769716,4,77,79,15384970,5,76,78,15384970]}:m===null?null:validateTee122(m))
 out.markers[5]=null
 const ratings=p.ratings===undefined?b.ratings:p.ratings
 if(!Array.isArray(ratings)||ratings.length!==b.players.length||ratings.some(r=>!Number.isInteger(r)||r<1||r>99))throw Error('Each opponent needs a whole number from 1 to 99.')
 out.ratings=ratings.slice()
 if(p.apparel!==undefined){
 if(!Array.isArray(p.apparel)||p.apparel.length!==b.brands.length||p.apparel.some(v=>v!==null&&!(typeof v==='string'&&v.length<160000&&/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(v))))throw Error('Check apparel artwork.')
 out.apparel=p.apparel.slice()
 }
 return out
}
let p=check115(b)
try{p=check115(JSON.parse(localStorage.getItem('lineup115'))||w.choice115||b)}catch{}
w.pack115=p
w.tour121=p.tour[0]||'tour.svg'
w.air121=i=>p.broadcast[i]||w.logo115(i)
const cache={}
w.logo115=i=>p.logos[i]||(cache[i]??=mark115(i,p.events[i]))
if(location.pathname.endsWith('Customize.html'))return
const pairs=['courses','events','players','brands'].flatMap(k=>b[k].map((v,i)=>[v,p[k][i]])).filter(([v,t])=>v!==t)
for(const [i,v] of Object.entries({0:'Pebble Beach',1:'TPC Scottsdale',4:'TPC Sawgrass',5:'Augusta National',7:'University of Maryland Golf Course'}))if(v!==p.courses[i])pairs.push([v,p.courses[i]])
const rewrite=n=>{
 if(n.nodeType===3){
 if(!pairs.length||!n.parentElement||/SCRIPT|STYLE|TEXTAREA/.test(n.parentElement.tagName)||n.length>800)return
 let v=n.data;if(!/[a-zA-Z]/.test(v))return
 for(let [a,t] of pairs)if(v.includes(a)){v=v.replaceAll(a,t);break}
 if(v!==n.data)n.data=v
 }else if(n.nodeType===1&&n.tagName==='IMG'){
 let u=n.getAttribute('src')||''
 if(u.startsWith('data:'))return;if(u.endsWith('tour.svg')&&p.tour[0]){n.src=p.tour[0];return}
 let i=files115.findIndex(f=>u.endsWith(f));if(i>=0)n.src=logo115(i)
 }}
function walk(n){rewrite(n);for(let c=n.firstChild;c;c=c.nextSibling)walk(c)}
w.watch115?.disconnect()
w.watch115=new MutationObserver(ms=>{for(let m of ms){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='attributes'||!pairs.some(a=>a[1]===m.target.data))rewrite(m.target)}})
w.watch115.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})
})()
