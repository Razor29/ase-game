// How good you look while doing it. Rank rises with variety and nerve, sinks
// when you stall or get hit, and the top rank promotes you on the spot.
export const ranks=['Intern','Junior','Senior','Team lead','VP','Acting Gal']
const {min,max,floor}=Math
export const rank=g=>min(5,floor(g.style))
export const multiplier=g=>1+rank(g)*.25
export function flair(g,amount,points=0){
 if(g.result)return
 const before=rank(g)
 g.idle=0
 if(!g.promoted)g.style=min(5,g.style+amount*(g.p.grounded?1:1.35))
 g.points+=points*multiplier(g)
 if(rank(g)<=before)return
 g.rankUp=.6
 if(rank(g)===5&&!g.promoted){
  g.promoted=5;g.high=max(g.high,5)
  g.audio('upgrade',.6,1.52);g.pop('SELF-PROMOTED   /   DOUBLE DAMAGE',1.2)
  g.promotions=(g.promotions||0)+1
 }else g.audio('clink',.3,1+.16*rank(g))
}
export function embarrass(g){
 g.style=max(0,g.style-1.35);g.promoted=0
}
export function cool(g,dt){
 g.rankUp=max(0,g.rankUp-dt)
 if(g.promoted){
  g.promoted=max(0,g.promoted-dt)
  if(!g.promoted)g.style=2.6
  return
 }
 g.idle+=dt
 if(g.idle>1.5)g.style=max(0,g.style-dt*(.2+.07*g.style))
}
