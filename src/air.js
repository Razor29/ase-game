import {floorAt} from './layout.js'
import {blocked} from './arena.js'
import {thump,scuff} from './flourish.js'
const {max,min,hypot,abs,sin,PI}=Math
export function jump(g,dt){
 const p=g.p
 g.land=max(0,g.land-dt)
 g.padLock=max(0,g.padLock-dt)
 g.jumpBuffer=max(0,g.jumpBuffer-dt)
 g.high=max(0,g.high-dt)
 g.grace=p.grounded?.095:max(0,g.grace-dt)
 const onPad=g.room.pads.find(pad=>hypot(pad.x-p.x,pad.z-p.z)<.89)
 if(!onPad)g.lastPad=null
 const pad=!g.padLock&&p.grounded&&p.y<.1&&onPad!==g.lastPad&&onPad
 if(pad||g.jumpBuffer&&g.grace){
  g.jumpBuffer=g.grace=0
  p.grounded=false;p.vy=pad?12.8:g.tune.jump;g.stuck=0;g.jumps++
  g.audio(pad?'launch':'hop')
  if(pad){g.lastPad=pad;g.padLock=.98;g.pop('FAST TRACK!',.45);g.burst(p,null,11,.13,0x36ffff)}
 }
}
export function fall(g,dt){
 const p=g.p
 const prev=p.y
 const pull=g.tune.gravity
 p.y+=p.vy*dt-pull*.5*dt*dt;p.vy-=pull*dt
 // The ceiling is real, whatever Elad says about the sky.
 if(p.y>5.9){p.y=5.9;p.vy=min(0,p.vy)}
 const floor=floorAt(g.room,p.x,p.z,.29,prev+(p.grounded?.21:.012))
 if(p.y<=floor||p.grounded&&prev-floor<.212){
  if(!p.grounded&&p.vy<-3.4){
   g.land=.205;g.audio('land',min(.42,-p.vy*.03));scuff(g,{x:p.x,y:floor,z:p.z},min(1.5,-p.vy*.13))
  }
  p.y=floor;p.vy=0;p.grounded=true
 }else p.grounded=false
 for(const coin of g.room.prizes){
  coin.wait=max(0,coin.wait-dt)
  if(!coin.wait&&hypot(p.x-coin.x,p.z-coin.z)<1.1&&abs(p.y-coin.y)<1.3){
   coin.wait=14;g.high=6;g.ammo=g.cap;g.reload=0;g.dash=0
   g.audio('upgrade',.62,1.38);g.pop('PROMOTED   /   DOUBLE DAMAGE',1.2)
   g.burst(coin,null,15,coin.y+.89,0xffc235)
  }
 }
}
// Phase two opens with a readable vault into the wider part of the map.
// Choose the nearest clear landing away from the player, never steer the view.
export function startVault(g,retreat){
 const {p,boss:e,room}=g
 let best=Infinity,to
 if(retreat){
  for(const c of room.prizes){
   const d=hypot(c.x-p.x,c.z-p.z)
   const score=abs(d-8.4)+hypot(c.x-e.x,c.z-e.z)*.23+abs(c.x)*.47+(c.z>0?4:0)
   if(d>3&&score<best){best=score;to={x:c.x,z:c.z,y:c.y}}
  }
 }else{
  for(let i=0;i<72;i++){
   const radius=i<24?4:i<48?6.3:8.1
   const a=i*PI/12,x=p.x+Math.cos(a)*radius,z=p.z+sin(a)*radius
   if(abs(x)>room.x-.42||abs(z)>room.z-.42||floorAt(room,x,z,.53))continue
   if(g.living.some(o=>o!==e&&hypot(o.x-x,o.z-z)<1.8))continue
   const cover=blocked(room,{x,z},p)
   const score=hypot(x-e.x,z-e.z)+2*(radius-4)+(cover?.block.solid?36:0)
   if(score<best){best=score;to={x,z,y:0}}
  }
 }
 if(!to){
  if(!retreat)e.perch=true
  return
 }
 e.route=null;e.wind=0;e.rush=0;e.speed=0;e.recover=0;e.change=0;e.strike=0;e.muzzle=0;e.pulse=0;e.release=0
 if(retreat){g.zones=[];g.shots=g.shots.filter(s=>s.owner!==e);g.queued=g.queued.filter(q=>q.owner!==e)}
 e.preview=null
 // Keep short cover hops readable at running speed. The long arena
 // traversal and the scripted phase change keep their own timings.
 const hop=e.obscured>1.9?min(1.55,max(.81,hypot(to.x-e.x,to.z-e.z)/4.35)):.81
 e.flight={from:{x:e.x,y:e.y,z:e.z},to,t:0,duration:retreat?.95:hop,retreat}
 e.leapAt=g.time;thump(g,e,1.1)
 g.audio('launch')
}
export function vault(g,dt){
 const e=g.boss,f=e.flight,{from,to}=f
 f.t=min(1,f.t+dt/f.duration)
 const t=f.t
 for(const k of ['x','y','z'])e[k]=from[k]+(to[k]-from[k])*t
 e.y+=sin(t*PI)*2.72
 if(t===1){
  e.y=to.y;e.flight=null;e.perch=f.retreat
  e.move='';e.cd=.55;e.recover=.43;e.exposed=.49
  e.landAt=g.time;g.audio('land',.48);thump(g,e,e.type==='amir'?2:1.3)
  if(e.type==='amir')g.shake=max(g.shake,.05)
 }
}
