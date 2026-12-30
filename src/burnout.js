import {floorAt} from './layout.js'
import {meltdown} from './flourish.js'
// Everyone has a limit. Keep the pressure on and a boss burns out: whatever
// they were about to do is cancelled, and they are yours for two seconds.
const {max,min,hypot,sin,cos,round}=Math
const out=2.3,need=.37
export const workload=e=>e.burnt>0?1:min(1,e.load||0)
export function strain(g,e,n,crit){
 if(g.director||e.small||e.burnt>0||e.hp<=0||g.result)return
 // The bar gets longer every time. They are professionals.
 e.load=(e.load||0)+min(n,e.max*.09)/(e.max*need*(1+.5*(e.breaks||0)))*(crit?1.25:1);e.calm=1.6
 if(e.load>=1&&!e.flight&&!e.takeOff&&!g.cutIn&&!e.change&&!g.sasson?.mode.match(/entrance|strip/))burn(g,e)
}
function burn(g,e){
 Object.assign(e,{load:0,burnt:out,breaks:(e.breaks||0)+1,exposed:out,recover:0,wind:0,rush:0,strike:0,anim:0,release:0,muzzle:0,pulse:0,speed:0,flinch:0,heel:0,preview:null,echo:null,route:null,move:'',double:false,zones:[]})
 e.y=floorAt(g.room,e.x,e.z,0,e.y+.1)
 g.queued=g.queued.filter(q=>q.owner!==e);g.shots=g.shots.filter(s=>s.owner!==e||s.back||s.disc)
 g.fx.push({shock:true,x:e.x,z:e.z,y:e.y,life:.365,ttl:.365});meltdown(g,e)
 g.pop('BURNOUT!   •   DASH INTO THEM',1.5);g.audio('upgrade',.7,.6);g.audio('blam',.6,.7)
 g.hitstop=.07;g.shake=max(g.shake,.06);g.dash=0;g.talk=0
}
// True while they are staring at the wall. Nothing else runs.
export function resting(g,e,dt){
 if(!(e.burnt>0))return false
 e.burnt=max(0,e.burnt-dt)
 if(!e.burnt){e.cd=.45;e.exposed=0;g.burst(e,null,10,e.y+.3,0xffe0b0);g.audio('hop',.3,.8)}
 return true
}
export function calmDown(e,dt){
 if(e.calm>0)e.calm-=dt
 else if(e.load>0)e.load=max(0,e.load-.13*dt)
}
// Run into somebody on a burnout and you get to hold the performance review.
export function finisher(g){
 const {p}=g
 if(!g.rush)return false
 for(const e of g.living){
  if(!(e.burnt>0)||hypot(e.x-p.x,e.z-p.z)>2.15||Math.abs(e.y-p.y)>1.4)continue
  const a=Math.atan2(e.x-p.x,p.z-e.z),n=round(70*g.tune.power)
  Object.assign(e,{burnt:0,exposed:0,cd:.9,recover:.7});g.rush=0;g.protection=max(g.protection,.7);g.reviews=(g.reviews||0)+1
  g.knockX=-sin(a)*6;g.knockZ=cos(a)*6
  g.fx.push({shock:true,x:e.x,z:e.z,y:e.y,life:.365,ttl:.365});g.burst(e,e.data.icon,12,e.y+1.2)
  g.audio('royal',.95,1.1);g.audio('blam',.9,.8);g.hitstop=.1;g.shake=.09
  g.pop('PERFORMANCE REVIEW!   −'+n,1.2);g.power(3);g.hurt(n,true,e)
  return true
 }
 return false
}
