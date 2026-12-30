import {blocked,slide} from './arena.js'
import {floorAt} from './layout.js'
import {say} from './voice.js'
import {boom,smoke,dust,confetti} from './sparks.js'

const {atan2,sin,cos,min,max,abs,hypot,ceil,round}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const range=(a,b)=>hypot(a.x-b.x,a.z-b.z)
// A.M.I.R.'s secret weapon. Lights out, smoke, a silhouette the size of the
// room, and then the smoke clears.
export const cue={smoke:1.15,booms:[2,2.7,3.4],shrink:4.75,reveal:5.35,hello:6,fight:7.5}
const share=.28,strip=1.7

// Every hit on a boss comes through here first. True means it was dealt with.
export function secretWeapon(g,e,n){
 const s=g.sasson
 if(e===s){
  // Nobody gets to skip the sweater, however good the shot was.
  if(s.look==='sweater'){if(s.hp<=s.max*.5){s.hp=ceil(s.max*.5);takeOff(g,s)}}
  else if(!s.hp)retire(g,s)
  return true
 }
 if(e.type!=='amir'||s||!e.enraged||g.foes.length>1||n>=e.max||e.hp>e.max*share)return false
 e.hp=ceil(e.max*share)
 call(g,e)
 return true
}
const hush=g=>{g.queued=[];g.shots=[];g.hazards=[]}
function call(g,host){
 hush(g);g.zones=[]
 Object.assign(host,{preview:null,echo:null,flight:null,perch:false,takeOff:false,route:null,move:'',wind:0,rush:0,recover:0,strike:0,speed:0,anim:0,hit:0,flinch:0})
 host.y=floorAt(g.room,host.x,host.z,0,host.y+.05)
 const hp=round(host.max*.2),{x,z}=stage(g)
 const s=g.sasson={type:'sasson',small:true,ghost:true,enraged:true,look:'sweater',mode:'entrance',host,show:{},t:0,
  data:{...host.data,icon:'s12',color:'#ffd24a',tip:'He is small and he throws chairs. Shoot them down, and jump when he stomps.'},
  index:0,slot:0,zones:[],preview:null,x,y:floorAt(g.room,x,z),z,grounded:true,hp,max:hp,side:1,stuck:0,tries:0,leap:null,detour:0,stride:0,speed:0,cycle:0,cd:.7,turn:1,
  anim:0,wind:0,rush:0,recover:0,flinch:0,flinchLock:0,hit:0,exposed:0,strike:0,muzzle:0,release:0,pulse:0,change:0,move:''}
 g.foes=[s];g.boss=s
 g.talker=host;g.banter='You leave me\nno choice.';g.talk=1.1
 g.pop('RELEASE THE SECRET WEAPON!',1.7)
 g.audio('upgrade',.6,.5)
}
// Height of a level bit of floor with elbow room, or NaN.
function flat(room,{x,z},r=.7){
 const y=floorAt(room,x,z)
 return [[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>abs(floorAt(room,x+a,z+b)-y)<.02)?y:NaN
}
// Far away, in the open, and where the player is already looking.
export function stage({room,p}){
 let best={x:0,z:-room.z*.6},score=-Infinity
 for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
  const spot={x:(room.x-1.6)*i/10,z:(room.z-1.6)*j/10},d=range(p,spot),y=flat(room,spot)
  // Flat ground with elbow room. The top of the stage is even better.
  if(d<3.5||!(y<=1.7))continue
  const seen=!blocked(room,p,spot,.3,.865+p.y,y+.3)&&!blocked(room,p,spot,.3,.865+p.y,y+1)
  const n=1.3*min(d,10.5)-.8*max(0,d-10.5)+6*cos(angle(p,spot)-p.a)+(seen?12:0)+(seen&&y>.4?1:0)
  if(n>score){score=n;best=spot}
 }
 return best
}
export function stepSasson(g,dt){
 const s=g.sasson,was=s.t
 s.t+=dt
 const at=t=>was<t&&s.t>=t
 if(s.leap)leap(g,s,dt)
 else s.y=max(floorAt(g.room,s.x,s.z,0,s.y+.3),s.y-6*dt)
 if(s.mode==='entrance'){
  // Whatever A.M.I.R. still had in the air belongs to the last scene.
  hush(g)
  if(at(cue.smoke)){smoke(g,s.host,22,{y:.2,wide:1.1,tall:1,rise:.8,out:1.6,size:1,color:0x6b6480,ttl:2.2});dust(g,s.host,2);g.audio('crash',.6,.5);g.shake=.05}
  for(const [i,t] of cue.booms.entries())if(at(t)){
   g.audio('blam',.62+.16*i,.5-.06*i);g.shake=.05+.02*i
   if(i===2)g.pop('S  A  S  S  O  N',1.5)
  }
  if(at(cue.shrink))g.audio('whiff',.8,.5)
  if(at(cue.reveal))g.audio('hop',.6,1.9)
  if(at(cue.booms[2]+.5))say(g,'who',true)
  if(at(cue.hello)){g.talker=s;g.banter='Hi. Sorry.\nParking was terrible.';g.talk=1.6}
  // The clock stops for him. It is not your fault he needs an entrance.
  if(at(cue.fight)){g.began+=cue.fight;s.mode='fight';s.ghost=false;g.pop('SASSON   •   SECRET WEAPON',1.2);g.audio('royal',.6,1.3)}
  return
 }
 if(s.mode==='strip'){
  if(at(strip*.5)){
   s.look='gold';g.audio('royal',.9,1.05);g.audio('blam',.5,1.2);g.shake=.06
   g.fx.push({x:s.x,y:s.y+.9,z:s.z,vx:.5,vz:0,vy:5.4,sweater:true,size:1.25,life:1.9,ttl:1.9})
   g.fx.push({shock:true,x:s.x,z:s.z,y:s.y,life:.365,ttl:.365})
   g.burst(s,null,20,s.y+.7,0xffd447);boom(g,{x:s.x,y:s.y,z:s.z-.1},{y:.6,size:1.8,ring:false,hot:0xffd447});confetti(g,s,40,{y:.8,colors:[0xffd447,0xfff0b0,0x1c1a24],up:5,out:3});g.pop('THE SWEATER IS OFF!',1.3)
  }
  if(at(strip)){s.mode='fight';s.ghost=false;s.cd=.5;g.talker=s;g.banter='I dressed\nfor the occasion.';g.talk=1.3}
  return
 }
 if(s.leap)return
 if(s.wind>0){s.wind=max(0,s.wind-dt);if(!s.wind)act(g,s);return}
 s.speed=0
 if(s.recover>0)return
 s.cd-=dt
 const hidden=blocked(g.room,s,g.p,0,s.y+.6,.6+g.p.y)
 if(s.cd<=0&&(!hidden||s.cd<-1.6)){
  s.move=s.look==='gold'&&s.cycle++%2===0?'stomp':'chairs'
  s.label=s.move==='stomp'?'Tiny stomp':'Office chairs'
  s.wind=s.delay=(s.move==='stomp'?.82:.92)*g.tune.foeTime
  g.audio(s.move==='stomp'?'hop':'clink',.4,1.5)
  return
 }
 walk(g,s,dt)
}
function walk(g,s,dt){
 const pace=s.look==='gold'?3:2.05,d=range(s,g.p)
 s.detour=max(0,s.detour-dt)
 // Straight at you, then a slow circle at the distance of a polite chat.
 const bend=max(.12,min(2.5,2.5-(d-3.2)*.72))
 const a=angle(s,g.p)+s.side*(s.detour?1.7:bend),x=s.x,z=s.z
 slide({room:g.room,rush:0},s,sin(a)*pace*dt,-cos(a)*pace*dt)
 const moved=hypot(s.x-x,s.z-z)
 s.speed=moved/dt;s.stride+=moved*2.1
 // Furniture: if half a second of walking got him nowhere, go around.
 s.from??={x,z};s.stuck+=dt
 if(s.stuck>.45){
  if(range(s,s.from)<pace*.45*.45){s.side*=-1;s.detour=.95;if(++s.tries>1)hop(g,s)}
  else s.tries=0
  s.stuck=0;s.from={x:s.x,z:s.z}
 }
}
// Boxed in, so over the top. He has waited his whole career for this.
function hop(g,s){
 const {room,p}=g;let to,near=Infinity
 for(let i=0;i<32;i++){
  const a=i*.3927,r=i<16?4.7:6.2,spot={x:p.x+sin(a)*r,z:p.z-cos(a)*r},d=range(s,spot)
  if(d<1.6||d>=near||abs(spot.x)>room.x-.8||abs(spot.z)>room.z-.8)continue
  const y=flat(room,spot,.45)
  if(!(y<=2.4)||blocked(room,spot,p,.2,y+.6,p.y+.6))continue
  near=d;to={...spot,y}
 }
 s.tries=0
 if(!to)return
 s.leap={from:{x:s.x,y:s.y,z:s.z},to,t:0,time:.55+.05*near}
 g.audio('hop',.5,1.7)
}
function leap(g,s,dt){
 const {from,to}=s.leap,t=s.leap.t=min(1,s.leap.t+dt/s.leap.time)
 s.x=from.x+(to.x-from.x)*t;s.z=from.z+(to.z-from.z)*t
 s.y=from.y+(to.y-from.y)*t+4*t*(1-t)*1.9
 if(t<1)return
 s.y=to.y;s.leap=null;s.from=null;s.stuck=0
 g.burst(s,null,7,s.y+.1,0xffe0a0);g.audio('land',.3,1.6)
}
function act(g,s){
 s.anim=.5;s.recover=.5
 s.cd=(s.look==='gold'?1:1.35)*g.tune.foeTime
 if(s.move==='stomp'){
  g.shake=max(g.shake,.05);g.ring(s,5.4)
  g.later(.62,()=>{if(s.mode==='fight')g.ring(s,6)})
  return
 }
 s.target=g.ahead(s)
 const n=s.look==='gold'?3:s.throws?2:1
 s.throws=1
 for(let i=0;i<n;i++)g.launch(s,angle(s,s.target)+(i-(n-1)/2)*.34,'s12',3.5,{hp:3,full:3,size:1,damage:12,y:.6})
 g.audio('toast',.6,.8)
}
function takeOff(g,s){
 hush(g)
 Object.assign(s,{mode:'strip',t:0,leap:null,ghost:true,wind:0,recover:0,speed:0,flinch:0})
 g.audio('upgrade',.6,1.1);g.talk=0
}
function retire(g,s){
 const {host,x,z,y}=s
 hush(g)
 Object.assign(s,{mode:'out',leap:null,y:floorAt(g.room,x,z,0,y+.1),ghost:true,wind:0,hit:0,zones:[],outAt:g.time})
 // Back where the fight started, unless you are standing on it.
 const back={x:0,z:-.48}
 if(range(back,g.p)<2.6||range(back,s)<1.4)Object.assign(back,stage(g))
 Object.assign(host,back,{y:floorAt(g.room,back.x,back.z),exposed:2.6,cd:2.2,flinch:0})
 g.foes=[host];g.boss=host
 boom(g,{x,y,z},{y:.5,size:1.5,ring:false,hot:0xffd447});confetti(g,{x,y,z},26,{y:.6,colors:[0xffd447,0xfff0b0,0x1c1a24],up:4});dust(g,host,1.8)
 g.fx.push({shock:true,x:host.x,z:host.z,y:host.y,life:.365,ttl:.365})
 g.heal(20);g.audio('blam',.8,.9);g.shake=.05;g.hitstop=.05
 g.talker=host;g.banter='That was my\nonly weapon.';g.talk=1.6
 g.pop('SASSON IS OUT   •   HE LEFT YOU A SNACK   +20 HP',1.9)
}
