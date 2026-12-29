import {blocked,smash} from './arena.js'
import {fly} from './frisbee.js'
import {react} from './banter.js'

const {sin,cos,hypot,abs,min,max,PI}=Math
// Highlighted balls, certificates and golden eggs can be shot back.
// Project onto the actual firing line. Never pull the crosshair to a target.
export function trickShot(g){
 const {p,room}=g
 let target,range=Infinity
 for(const s of g.shots){
  if(!(s.ball||s.hatch||s.paper)||s.back||s.age<.11)continue
  const x=s.x-p.x,z=s.z-p.z,f=x*sin(p.a)-z*cos(p.a)
  if(f<.15||f>=range)continue
  const dx=x*cos(p.a)+z*sin(p.a),dy=p.y+.865+Math.tan(p.pitch)*f-s.y
  if(hypot(dx,dy*.74)>(g.gun?.65:.41)||blocked(room,p,s,0,p.y+.865,s.y))continue
  range=f;target=s
 }
 return target
}
export function sendBack(g,s){
 s.back=true;s.hatch=0;s.age=0;s.bounce=0
 g.burst(s,null,8,s.y,0x40ffff);g.audio('ping',.64,1.4)
 g.parries++;g.hit=.13;g.hitstop=.032
 g.pop(s.paper?'SIGNED BY THE COW!':s.ball?'RETURN SERVE!':'CANCEL SUBSCRIPTION!',.65)
}
function advance(g,s,dt,newborn){
 if(g.result||g.cutIn)return !g.result
 if(s.disc)return fly(g,s,dt)
 const {room,p,boss:e}=g
 s.age+=dt
 const start={x:s.x,z:s.z,y:s.y}
 const y=(s.base||0)+(s.lift||0)*min(1,s.age/(s.travel||1))
 if(!s.back)s.y+=y-(s.lastY??s.base??0)
 s.lastY=y
 if(s.back){
  const d=hypot(e.x-s.x,e.z-s.z)
  if(d<.44){
   g.burst(s,null,12,s.y,0x52ecff);g.hurt(s.paper?72:s.ball?54:38,true)
   if(s.paper)react(g,'signed',true)
   g.audio('blam',.49,1.34);g.shake=.041;e.exposed=.48
   return false
  }
  s.vx=(e.x-s.x)*9/d;s.vz=(e.z-s.z)*9/d
  s.y+=dt*(e.y+1.16-s.y)*6
 }else if(s.paper)s.y=y+.86+.23*sin(PI*min(1,s.age/s.travel))+.045*cos(s.age*14+s.copy)
 else if(s.ball)s.y=y+.28+.68*abs(sin(s.age*5.1+1.1))
 else if(s.hatch)s.y=y+.75+.22*sin(PI*s.age/s.hatch)
 else if(s.gold)s.y=y+.71+.18*sin(s.age*6+s.phase)
 else if(s.swing){
  const t=s.age*.75
  s.vx=sin(s.bearing+t*s.swing)*s.speed;s.vz=-cos(s.bearing+t*s.swing)*s.speed
 }
 s.x+=s.vx*dt;s.z+=s.vz*dt
 const hit=blocked(room,start,s,s.wave?.34:.08,start.y,s.y)
 if(hit){
  smash(g,hit.block,s.wave||s.back?3:1,s)
  if(!s.back||hit.block.solid)return false
 }
 for(const i of ['x','z']){
  const border=room[i]+.29
  if(abs(s[i])<=border)continue
  if(s.bounce>0){
   s.bounce--;s['v'+i]*=-1;s[i]=Math.sign(s[i])*border
   g.audio(s.ball?'ping':'pew',.12,1.36)
   g.burst(s,null,3,s.y,0xffeb4e)
  }else{
   if(s.tracer)g.burst(s,null,4,s.y,0xffb11a)
   return false
  }
 }
 if(s.hatch&&s.age>s.hatch){newborn.push(s);g.burst(s,null,5,s.y,0xffc746);return false}
 const near=hypot(s.x-p.x,s.z-p.z)
 if(!s.back&&s.y+.145>p.y&&s.y<p.y+1.79&&near<(s.wave?.61:.34)){
  if(g.rush&&(s.ball||s.hatch||s.paper)){sendBack(g,s);g.perfect();return true}
  const hp=g.hp
  g.damage(s.damage,s.freeze,{x:s.x-s.vx*.32,z:s.z-s.vz*.32})
  if(s.paper&&g.hp<hp){
   g.denied=.57;g.paperStamp=true;g.audio('royal',.7,1.14)
   g.burst(s,null,8,s.y,0xffd652)
  }
  return false
 }
 return s.age<4.8&&!g.result
}
export function volley(g,dt){
 const newborn=[]
 g.shots=g.shots.filter(s=>advance(g,s,dt,newborn))
 if(g.result){g.shots=[];return}
 for(const s of newborn){
  const a=Math.atan2(g.p.x-s.x,s.z-g.p.z)
  g.audio('chirp',.16,1.4);g.launch(s,a,'gag0',3.36)
 }
}
