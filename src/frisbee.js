import {blocked,smash} from './arena.js'
import {react} from './banter.js'
import {flair} from './style.js'
const {sin,cos,hypot,min,max,PI,tan}=Math
const clamp=(x,lo,hi)=>max(lo,min(x,hi))
const bound=(x,v)=>clamp(x,-v-.13,v+.13)
const mix=(a,b,t)=>a+(b-a)*t
const eye=.865

// The throw curves through the spot marked at windup. Both passes use the
// disc's actual position, including the bend around the far end of the loop.
export function toss(g,index){
 const e=g.boss,a=e.aim,side=(index%2?-1:1)*e.turn
 const sx=e.x-.34*cos(a)+.17*sin(a),sz=e.z-.34*sin(a)-.17*cos(a)
 const offset=index?side*(index===1?1.22:-1.14):0
 const tx=bound(e.target.x+cos(a)*offset,g.room.x),tz=bound(e.target.z+sin(a)*offset,g.room.z)
 const d=hypot(tx-sx,tz-sz),bend=side*min(1.18,.27*d)
 e.release=.27
 g.shots.push({disc:true,owner:e,x:sx,y:e.y+.94,base:e.y,rise:e.target.y-e.y,z:sz,sx,sz,tx,tz,age:0,trail:[],a,bend,
  yaw:a,bank:.66,side,travel:clamp(d/((e.enraged?6.6:5.5)*g.tune.shotSpeed),.52,1.3)})
 g.audio('orbit',.66,1.17+.1*index)
}
export function alignedDisc(g){
 const {p}=g
 let closest=null,range=Infinity
 for(const s of g.shots){
  if(!s.disc||s.reflected||s.age<.135)continue
  const dx=s.x-p.x,dz=s.z-p.z,d=dx*sin(p.a)-dz*cos(p.a)
  const side=dx*cos(p.a)+dz*sin(p.a),dy=p.y+eye+d*tan(p.pitch)-s.y
  const tolerance=(g.gun?.66:.49)*g.tune.reach
  if(d>.18&&d<range&&hypot(side,dy*1.32)<tolerance&&!blocked(g.room,p,s,0,p.y+eye,s.y)){
   closest=s;range=d
  }
 }
 return closest
}
// Whoever threw it, or whoever is still standing.
const target=(g,s)=>s.owner.downAt?g.living[0]||s.owner:s.owner
export function reflect(g,s){
 const e=s.owner=target(g,s)
 flair(g,.5,200)
 s.reflected=true;s.age=0;s.sx=s.x;s.sy=s.y;s.sz=s.z
 s.travel=clamp(hypot(e.x-s.x,e.z-s.z)/8,.27,.72)
 s.trail.length=0
 g.hit=.16;g.hitstop=.044;g.parries++
 g.burst(s,null,10,s.y,0x61fffc);g.audio('upgrade',.5,1.55)
 g.pop('RETURN TO SENDER!',.55)
}
function impact(g,s){
 if(g.shield||g.rush){reflect(g,s);if(g.rush)g.perfect();return true}
 if(g.protection)return false
 const forward=sin(s.yaw),back=-cos(s.yaw)
 g.damage(19,false,s);g.audio('blam',.85,.64);g.audio('crash',.58,.87)
 g.knockX=forward*8.9;g.knockZ=back*8.9
 g.hitstop=.073;g.impact=.45;g.thump=s.side;g.shake=.12
 g.pop('YOU GOT FLATTENED',.87)
 g.burst(s,null,19,s.y,0x9eeeff)
 return false
}
// Where the disc is at its current age. False once it is back in the hand.
export function orbit(room,s,e){
 // A half ellipse on the way out. The return leg swings wide and
 // converges on the thrower's current position without tracking the player.
 const u=s.age/s.travel,t=min(1,u),v=clamp((u-1)/1.25,0,1)
 const bend=s.bend*(sin(PI*t)-1.48*sin(PI*v))
 const overshoot=sin(PI*v)*1.1*(1-v)
 s.x=bound(mix(mix(s.sx,s.tx,t),e.x,v*v)+cos(s.a)*bend+sin(s.a)*overshoot,room.x)
 s.z=bound(mix(mix(s.sz,s.tz,t),e.z,v*v)+sin(s.a)*bend-cos(s.a)*overshoot,room.z)
 s.y=s.base+s.rise*t*(1-v)+.94+.18*sin(PI*t)+.33*sin(PI*v)
 return v<1
}
export function fly(g,s,dt){
 const e=s.owner=target(g,s),p=g.p,x=s.x,z=s.z,y=s.y
 s.age+=dt
 const u=s.age/s.travel
 if(!s.trail.length||s.age-s.trail[0].age>=.017){
  s.trail.unshift({x,y:s.y,z,age:s.age});if(s.trail.length>10)s.trail.pop()
 }
 if(s.reflected){
  const t=min(1,u),bend=sin(t*PI)*s.side*.4
  s.x=mix(s.sx,e.x,t)+cos(s.a)*bend
  s.z=mix(s.sz,e.z,t)+sin(s.a)*bend
  s.y=mix(s.sy,1.1+e.y,t)+sin(t*PI)*.44
  if(t>=1){
   g.hurt(86*g.tune.returns*g.tune.power,true,e);g.burst(e,null,17,1.15,0xffdf3e)
   g.audio('blam',.82,1.24);g.shake=.052;g.hitstop=.057
   if(!g.result){
    g.as(e,()=>react(g,'refund',true));e.exposed=.8;g.pop('FACT CHECKED!   −'+Math.round(86*g.tune.returns*g.tune.power),.83)
   }
   return false
  }
 }else{
  if(!orbit(g.room,s,e))return false
 }
 const cover=blocked(g.room,{x,z},s,.19,y,s.y)
 if(cover){
  smash(g,cover.block,3,s)
  if(!s.reflected||cover.block.solid)return false
 }
 if(hypot(s.x-x,s.z-z)>.0001)s.yaw=Math.atan2(s.x-x,z-s.z)
 s.bank=.62+.19*sin(s.age*8)+.06*sin(s.age*23)
 if(!s.reflected){
  const d=hypot(p.x-s.x,p.z-s.z)
  if(!s.near&&d<1.55){s.near=true;g.audio('orbit',.46,1.78)}
  if(d<.59&&p.y<s.y+.1&&p.y+1.77>s.y)return impact(g,s)
 }
 return true
}
