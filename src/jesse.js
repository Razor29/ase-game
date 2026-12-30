import {blocked} from './arena.js'
import {floorAt} from './layout.js'
import {dust,smoke,trickle} from './sparks.js'

const {abs,atan2,sin,cos,min,max,hypot}=Math
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const position=({x,y,z})=>({x,y,z})
const readyTime=.82
// Only the posts are too high for Jesse to bound over.
const postBetween=(room,from,to)=>blocked(room,from,to,.16,3,3)

// Jesse lives outside the enemy, projectile and collision lists. Her one
// interaction with combat is a floor check when her paws touch down.
export function callJesse(g){
 const {room,boss:e}=g
 // Give them a shared entrance before Yariv vaults away. Clear his old
 // volley immediately so the first bark is the cue to dodge.
 g.queued=[];g.shots=[];g.zones=[];e.preview=null
 e.wind=e.rush=e.recover=e.strike=e.speed=0
 e.move='';e.echo=null
 e.summon=1.65
 g.talker=e;g.banter='Jesse, fetch\ntheir badge!';g.talk=1.37
 // Yariv can cross a tall post midway through a vault when he hits 50%.
 let x=e.x
 if(postBetween(room,e,e))x-=Math.sign(x)*1.45
 const j=g.jesse={x,z:e.z,y:floorAt(room,x,e.z),side:-1,mark:null}
 flank(g,j)
}
function flank({room,p,boss},j){
 const bearing=atan2(boss.x-p.x,p.z-boss.z)
 let to
 // Prefer a spot alongside Yariv in the player's view. Try the other
 // shoulder or a wider angle when a post or the back wall is in the way.
 for(const offset of [.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){
  const a=bearing+j.side*offset
  const x=p.x+sin(a)*3.8,z=p.z-cos(a)*3.8
  if(abs(x)>room.x||abs(z)>room.z)continue
  const spot={x,z,y:floorAt(room,x,z)}
  if(postBetween(room,spot,p)||postBetween(room,j,spot))continue
  to=spot;break
 }
 // From opposite corners several posts may line up. The middle of the
 // room is open, so take the first clear waypoint and try again there.
 if(!to){
  to=[{x:0,z:j.z},{x:j.x,z:0},{x:0,z:0}].filter(q=>distance(q,j)>1&&!postBetween(room,j,q))
   .sort((a,b)=>distance(a,p)-distance(b,p))[0]||position(j)
  to.y=floorAt(room,to.x,to.z)
 }
 j.from=position(j);j.to=to;j.mode='run';j.t=0
 j.duration=max(.55,distance(j,to)/8.3)
}
function warn(g,j){
 const {room,p}=g
 const d=distance(j,p)
 if(d>6.3||d<1.85||postBetween(room,j,p))return flank(g,j)
 j.mark={x:p.x,z:p.z,y:floorAt(room,p.x,p.z,.29,p.y+.05),r:1.6}
 j.mode='warn';j.t=0;j.duration=readyTime
 j.airTime=.42+.037*d
 g.audio('jesse',.64,1.05)
}
export function pounceProgress(j){
 const remaining=j.mode==='warn'?readyTime*(1-j.t)+j.airTime:j.airTime*(1-j.t)
 return remaining/(readyTime+j.airTime)
}
export function inPounce(g){
 const m=g.jesse?.mark,p=g.p
 return !!m&&distance(m,p)<m.r&&abs(p.y-m.y)<.88&&!postBetween(g.room,m,p)
}
export function settleJesse(j){
 j.mode='sit';j.mark=null;j.t=0
}
export function stepJesse(g,dt){
 const j=g.jesse
 const ground=()=>floorAt(g.room,j.x,j.z)
 if(j.mode==='sit'){
  j.y=max(ground(),j.y-6*dt)
  return
 }
 j.t=min(1,j.t+dt/j.duration)
 const {t,mode,from,to}=j
 // A supply crate under the marked point can be shot out mid-leap.
 if(j.mark)j.mark.y=floorAt(g.room,j.mark.x,j.mark.z,.29,j.mark.y+.01)
 if(mode==='run'||mode==='pounce'){
  j.x=from.x+(to.x-from.x)*t;j.z=from.z+(to.z-from.z)*t
  if(mode==='run')trickle(j,'paws',9,dt,()=>smoke(g,j,1,{y:.05,wide:.1,tall:.02,rise:.3,out:.7,size:.2,color:0xcdb28d,alpha:.45,ttl:.4}))
  const arc=4*t*(1-t)
  if(mode==='pounce')j.y=max(ground(),from.y+(to.y-from.y)*t+.81*arc)
  else{
   // Look ahead to start a hop before reaching the edge of a crate.
   const k=min(1,t+.14/j.duration)
   const ahead=floorAt(g.room,from.x+(to.x-from.x)*k,from.z+(to.z-from.z)*k)
   j.y=max(ground(),j.y-6*dt,min(j.y+10*dt,ahead))
  }
 }else j.y=max(ground(),j.y-6*dt)
 if(t<1)return
 if(mode==='rest'){j.side*=-1;flank(g,j);return}
 if(mode==='run'){warn(g,j);return}
 if(mode==='warn'){
  j.mode='pounce';j.from=position(j);j.to=j.mark;j.duration=j.airTime;j.t=0
  g.audio('hop',.39,1.35)
  return
 }
 const hit=inPounce(g)&&!g.shield&&!g.rush&&!g.protection
 j.mark=null;j.mode='rest';j.t=0;j.duration=1.24;j.hug=hit
 g.burst(j,null,9,j.y+.14,0xff76bb);dust(g,{x:j.x,y:ground(),z:j.z},.9)
 g.audio('land',.34,1.47)
 if(hit){
  g.damage(12,false,from)
  if(!g.result)g.pop('MANDATORY CUDDLE!',.89)
 }
}
