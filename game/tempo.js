function swingTiming(){
 let span=club===13?[.48,.32,.43]:style==='Power'?[.78,.236,.88]:style==='Bump'||style==='Chip'?[.56,.27,.41]:style==='Flop'?[.79,.249,.58]:style==='Pitch'?[.71,.27,.53]:[.824,.275,.832]
 if(club!==13){span[0]*=pro.tempo;span[1]*=Math.sqrt(pro.tempo)}return span
}
function motion(){
 const [a,b,c]=swingTiming(),short=club===13||style==='Chip'||style==='Bump'
 if(phase==='swing'){
  const q=lim((time-a)/b),t=lim(time/a)
  return time<a?-.5+.5*cos(PI*(t+.09*t*(1-t))):-cos((q-(short?0:.16)*q*q*(1-q))*PI/2)
 }
 const f=lim(time/c)
 if(short)return sin(f*PI/2)
 // Match impact velocity, then slow to a high finish and settle gently.
 const r=lim(c*PI*.58/b,2,5.8),settle=lim((f-.73)/.27)
 return 1-(1-f)**3*(1+(3-r)*f+(r-3)**2*.5*f*f)-.022*settle*settle*(3-2*settle)
}
