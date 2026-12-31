function texture35(i,pic){
 if(![2,3,4,6,7].includes(i))return
 const c=document.createElement('canvas');c.width=c.height=384
 c.getContext('2d').drawImage(pic,0,0,384,384)
 ;(window.turf35??={})[i]=c
}
function pearl35(){
 if(!window.ball36){
  const img=window.ball36=new Image()
  img.onload=()=>{if(document.getElementById('orb34'))lie34()}
  img.src='ball36.png'
 }
 if(window.ball36.naturalWidth)return window.ball36
 if(window.pearlCache35)return window.pearlCache35
 const c=document.createElement('canvas');c.width=c.height=360
 const ctx=c.getContext('2d'),img=ctx.createImageData(360,360)
 for(let j=0;j<360;j++)for(let i=0;i<360;i++){
  const x=(i-179.5)/179,y=(j-179.5)/179,r=x*x+y*y
  if(r>=1)continue
  const z=Math.sqrt(1-r),lat=Math.asin(y),lon=Math.atan2(x,z)
  let m=1,u=0,v=0
  for(let k=Math.round(lat*6)-1;k<=Math.round(lat*6)+1;k++){
   const a=k/6,n=Math.max(1,Math.round(35*Math.cos(a)))
   const l=(lon/(2*Math.PI)*n+.5*(k&1)),dx=(l-Math.round(l))*.179,dy=lat-a
   const q=(dx*dx+dy*dy)/.0055
   if(q<m){m=q;u=dx;v=dy}
  }
  const dent=6.8*(1-m)**2,light=.54*x-.78*y+.28*z
  const bump=dent*(.54*u-.78*v)
  const f=.5+.5*Math.tanh((light+bump-.23)*4.1)
  const glow=35*(1-z)**3+12*z+14*Math.pow(Math.max(0,light),15)-9*(1-m)**2
  const o=(j*360+i)*4
  img.data[o]=84+153*f+glow;img.data[o+1]=123+118*f+glow;img.data[o+2]=169+86*f+glow;img.data[o+3]=Math.min(255,255*(1-r)*100)
 }
 ctx.putImageData(img,0,0)
 return window.pearlCache35=c
}
function surface35(c,tee,sand,rough,cy,R,tilt){
 const idx=sand?7:rough?6:lie==='Green'?4:tee?3:2
 const tx=window.turf35?.[id==='Maryland'&&!sand?6:idx]||window.turf35?.[6]
 const base=sand?'#d4ba88':rough?'#46632d':lie==='Green'?'#87a851':'#638736'
 function ground35(front){
  c.save();c.translate(120,cy+R);c.rotate(tilt);c.beginPath()
  for(let j=-160;j<=160;j++){
   const grain=Math.sin(49*j)+Math.cos(j*19.3)
   c.lineTo(j,tee?38+grain:(front?1:-12)-(rough?24:sand?6:2)-grain*(rough?10:sand?2:1))
  }
  c.lineTo(160,220);c.lineTo(-160,220);c.closePath();c.clip()
  c.fillStyle=base;c.fillRect(-160,-100,320,320)
  if(tx){
   c.globalCompositeOperation='overlay';c.globalAlpha=.88
   const x=Math.abs(ball[0]*81)%160,y=Math.abs(ball[2]*81)%160
   c.drawImage(tx,x,y,205,185,-160,-100,320,320)
  }
  c.restore()
 }
 ground35(false)
 if(tee){
  const grad=c.createLinearGradient(99,0,141,0)
  grad.addColorStop(0,'#293c4e');grad.addColorStop(.54,'#edf4ff');grad.addColorStop(1,'#4d5564')
  c.fillStyle=grad;c.beginPath();c.moveTo(99,cy+R-4);c.quadraticCurveTo(117,cy+R+7,117,229);c.lineTo(124,229);c.quadraticCurveTo(124,cy+R+6,141,cy+R-4);c.fill()
 }
 c.save();c.shadowColor='#06102080';c.shadowBlur=11;c.shadowOffsetY=4
 c.drawImage(pearl35(),120-R,cy-R,R*2,R*2);c.restore()
 if(!tee)ground35(true)
}
function icon35(i){
 const wood=i<3,put=i===13
 const loft=wood?i*4:-(i-3)*2.2
 const path=put?'M5 25L43 22L45 34L6 36Z':wood?['M4 19Q18 7 47 20Q43 38 23 36Q8 34 4 19','M5 22Q23 12 46 20Q40 37 20 35Q9 33 5 22','M6 20Q14 17 45 21L38 33Q10 38 6 20'][i]:'M5 12Q7 10 13 11L44 21L41 33L8 32Q3 31 5 12'
 return '<svg class="clubIcon35" viewBox="0 0 61 43" aria-hidden="true"><path d="M41 25L'+(put?44:56)+' 3" stroke="white" stroke-width="5" stroke-linecap="round"/><g transform="rotate('+loft+' 42 24)"><path fill="white" d="'+path+'"/><path stroke="#b5c3d3" stroke-width="1.3" d="M12 22L31 24M13 25L30 27M16 28L29 30"/>'+(wood||put?'':'<text font-size="12" fill="#243544" font-family="Arial" font-weight="bold" x="26" y="30">'+['4','5','6','7','8','9','P','G','S','L'][i-3]+'</text>')+'</g></svg>'
}
function pad35(horizontal){
 const arrows=horizontal?'M9 6L3 12L9 18M23 6L29 12L23 18':'M10 9L16 3L22 9M10 23L16 29L22 23'
 return '<svg class="pad35" viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="white" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" d="'+arrows+'"/></svg>'
}
function shot36(label){
 const key=label.toLowerCase()
 const icons={
 power:'M4 27L7 14L13 5L20 6L21 11L15 12L13 10L12 19Q18 13 22 19Q31 15 32 26Q19 35 4 27ZM12 19L10 23M22 19L24 22',
 stinger:'M8 20C5 10 21 10 26 17C31 25 16 30 8 20ZM11 15Q10 19 16 25M17 14Q16 19 22 25M12 13C2 1 24 0 20 15C28 2 36 13 25 16M8 19L2 22L9 22M26 17L30 14',
 knock:'M3 13Q14 7 30 23M20 23H30V13M3 29H33',
 bump:'M2 22Q10 2 17 25Q21 15 25 25Q28 21 33 25M3 30H33',
 flop:'M4 29Q14 -10 25 9Q30 15 29 27M24 21L29 27L33 21',
 pitch:'M3 27Q16 0 32 20M32 12V20H24M24 28H33',
 chip:'M3 25Q13 9 21 25L32 25M28 21L32 25L28 29',
 put:'M4 25A4 4 0 1 0 12 25A4 4 0 1 0 4 25M15 25H20M22 28Q28 31 34 28M27 25V5L35 9L27 13',
 tee:'M10 14A8 8 0 1 0 26 14A8 8 0 1 0 10 14M11 23L18 26L25 23M18 26V32M13 32H23',
 full:'M5 23Q-1 3 23 5Q38 7 30 26M25 22L30 27L34 20M8 30L23 11M8 30H17L15 26'
 }
 const d=icons[Object.keys(icons).find(k=>key.includes(k))]||icons.full
 return '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="'+d+'" fill="none" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
