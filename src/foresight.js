import {blocked} from './arena.js'
import {floorAt} from './layout.js'
import {orbit} from './frisbee.js'
// Where every shot is going, and whether that is where you are standing.
// The game flies its shots with the same glide() this file looks ahead with,
// so a red path is a promise and so is a green one.
const {sin,cos,hypot,abs,min,max,atan2,PI}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const swing=a=>atan2(sin(a),cos(a))
// How close a shot has to pass to count as a hit.
export const reachOf=s=>s.disc?.59:s.wave?.6:s.wall!==undefined?.5:s.size?.2+s.size*.26:.34
// Pure motion. No damage, no sound, nothing gets broken.
export function glide(p,s,dt){
 s.age+=dt
 const y=(s.base||0)+(s.lift||0)*min(1,s.age/(s.travel||1))
 if(!s.back)s.y+=y-(s.lastY??s.base??0)
 s.lastY=y
 if(s.back)return
 if(s.paper)s.y=y+.86+.23*sin(PI*min(1,s.age/s.travel))+.045*cos(s.age*14+s.copy)
 else if(s.ball)s.y=y+.28+.68*abs(sin(s.age*5.1+1.1))
 else if(s.hatch)s.y=y+.75+.22*sin(PI*s.age/s.hatch)
 else if(s.gold)s.y=y+.71+.18*sin(s.age*6+s.phase)
 else if(s.swing){
  const t=s.age*.95
  s.vx=sin(s.bearing+t*s.swing)*s.speed;s.vz=-cos(s.bearing+t*s.swing)*s.speed
 }
 if(s.homing&&s.age<s.until){
  // It turns at a fixed rate and gives up once it is past you, so a late
  // sidestep always beats it.
  const now=atan2(s.vx,-s.vz),off=swing(atan2(p.x-s.x,s.z-p.z)-now)
  if(abs(off)<1.5){
   const a=now+clamp(off,-s.homing*dt,s.homing*dt),v=hypot(s.vx,s.vz)
   s.vx=sin(a)*v;s.vz=-cos(a)*v
  }
 }
}
export function drift(s,dt){
 const pace=s.back||s.tracer||s.wall!==undefined?1:min(1,.45+3.4*s.age)
 s.x+=s.vx*dt*pace;s.z+=s.vz*dt*pace
}
// Off the walls while it has bounces left. False when it is finished.
export function rebound(room,s,bounced){
 for(const i of ['x','z']){
  const border=room[i]+.29
  if(abs(s[i])<=border)continue
  if(!(s.bounce>0))return false
  s.bounce--;s['v'+i]*=-1;s[i]=Math.sign(s[i])*border;s.swing=0
  bounced?.()
 }
 return true
}
// The closest a step gets to a person, and how high it is when it does.
export function pass(a,b,p){
 const dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz
 const t=len?clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/len,0,1):0
 return {near:hypot(a.x+dx*t-p.x,a.z+dz*t-p.z),y:a.y+(b.y-a.y)*t,t}
}
const level=(s,y,feet)=>s.disc?feet<y+.1&&feet+1.77>y:y+.13>feet&&y-.13<feet+1.32
const tick=1/60
function fly(g,s){
 const {room}=g,p={x:g.p.x,z:g.p.z},c={...s},path=[{x:s.x,y:s.y,z:s.z,t:0}],born=s.age
 const add=()=>path.push({x:c.x,y:c.y,z:c.z,t:c.age-born})
 if(s.lob){
  for(let i=1;i<=14;i++){
   const t=s.age+(s.travel-s.age)*i/14,k=t/s.travel
   path.push({x:s.sx+(s.tx-s.sx)*k,y:s.sy+(s.ty+.12-s.sy)*k+s.apex*4*k*(1-k),z:s.sz+(s.tz-s.sz)*k,t:t-s.age})
  }
  return path
 }
 for(let i=1;i<360;i++){
  const a={x:c.x,y:c.y,z:c.z}
  if(s.disc){
   c.age+=tick
   if(!orbit(room,c,s.owner))break
   if(blocked(room,a,c,.19,a.y,c.y)){add();break}
  }else{
   glide(p,c,tick);drift(c,tick)
   if(blocked(room,a,c,c.wave?.34:.08,a.y,c.y)||!rebound(room,c)||c.hatch&&c.age>c.hatch||c.age>=(c.brief||5.2)){add();break}
  }
  if(i%3===0)add()
 }
 return path
}
// Your feet, that many seconds from now, if you touch nothing.
function feet(g,t){
 const {p}=g
 if(p.grounded)return p.y
 return max(floorAt(g.room,p.x,p.z,.29,p.y+.02),p.y+(p.vy||0)*t-.5*g.tune.gravity*t*t)
}
const crates=g=>g.room.blocks.reduce((n,b)=>n*4+b.hp,0)
const paths=new WeakMap()
// {path, hit, t}: the road ahead, whether it goes through you, and how soon.
export function foresee(g,s){
 if(s.gone||s.fake||s.mail||s.back||s.reflected)return null
 let f=paths.get(s)
 if(f?.now===g.time&&f.x===g.p.x&&f.z===g.p.z)return f
 if(s.ring){
  const d=hypot(g.p.x-s.x,g.p.z-s.z),t=(d-s.r)/s.speed
  f={path:null,t,hit:!s.spent&&d>=s.r-.12&&feet(g,max(0,t))<s.y+.42&&g.p.y>s.y-.6}
 }else if(s.hang!==undefined)f={path:null,hit:false,t:9,aiming:true}
 else{
  const broken=crates(g)
  // A fixed path is worked out once. Anything that can change its mind, often.
  if(!f?.path||f.broken!==broken||f.owner!==s.owner||f.vx!==s.vx&&f.vz!==s.vz&&!s.swing&&!s.disc||s.age-f.age>(s.homing&&s.age<s.until||s.disc?.07:9))
   f={path:fly(g,s),age:s.age,broken,owner:s.owner,vx:s.vx,vz:s.vz,version:(f?.version||0)+1}
  const past=s.age-f.age,reach=reachOf(s)
  f.hit=false;f.t=9;f.past=past
  if(s.lob){
   f.t=s.travel-s.age;f.hit=hypot(g.p.x-s.tx,g.p.z-s.tz)<s.r&&abs(feet(g,f.t)-s.ty)<.85
  }else for(let i=1;i<f.path.length;i++){
   const a=f.path[i-1],b=f.path[i]
   if(b.t<past)continue
   const {near,y,t}=pass(a,b,g.p),at=a.t+(b.t-a.t)*t-past
   if(near<reach&&at>-.03&&level(s,y,feet(g,max(0,at)))){f.hit=true;f.t=max(0,at);break}
  }
 }
 f.now=g.time;f.x=g.p.x;f.z=g.p.z
 paths.set(s,f)
 return f
}
