import {blocked,smash} from './arena.js'
import {floorAt} from './layout.js'
import {fly} from './frisbee.js'
import {glide,drift,rebound,pass,reachOf} from './foresight.js'
import {react} from './banter.js'
import {flair} from './style.js'
import {spill} from './cans.js'
import {comment,say} from './voice.js'
import {boom} from './sparks.js'
import {splash,zing,trail} from './flourish.js'

const {sin,cos,hypot,abs,min,max,atan2,PI,round,random}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const owner=(g,s)=>s.owner.downAt?g.living[0]||s.owner:s.owner
// Highlighted balls, certificates and golden eggs can be shot back.
// Project onto the actual firing line. Never pull the crosshair to a target.
export function trickShot(g){
 const {p,room}=g
 let target,range=Infinity
 for(const s of g.shots){
  if(!(s.ball||s.hatch||s.paper)||s.back||s.gone||s.age<.11)continue
  const x=s.x-p.x,z=s.z-p.z,f=x*sin(p.a)-z*cos(p.a)
  if(f<.15||f>=range)continue
  const dx=x*cos(p.a)+z*sin(p.a),dy=p.y+.865+Math.tan(p.pitch)*f-s.y
  if(hypot(dx,dy*.74)>(g.gun?.65:.44)*g.tune.reach||blocked(room,p,s,0,p.y+.865,s.y))continue
  range=f;target=s
 }
 return target
}
export function sendBack(g,s){
 s.back=true;s.hatch=0;s.age=0;s.bounce=0;s.returns=(s.returns||0)+1
 g.burst(s,null,8,s.y,0x40ffff);zing(g,s,0x40ffff);g.audio('ping',.64,1.4)
 g.parries++;g.hit=.13;g.hitstop=.032
 flair(g,.45+.2*s.returns,200*s.returns)
 if(s.task)comment(g,'back',11)
 g.pop(s.paper?'SIGNED BY THE COW!':s.task?'REASSIGNED!':s.award?'AWARD RETURNED!':s.fetch?'GOOD THROW!':s.ball?s.returns>1?'RALLY  ×'+s.returns:'RETURN SERVE!':'CANCEL SUBSCRIPTION!',.65)
}
// Anything small enough to shoot out of the air ends here.
export function popShot(g,s,quiet=false){
 if(s.gone)return
 s.gone=true
 if(s.agent)g.fx.push({icon:'red3',x:s.x,y:s.y+.1,z:s.z,vx:random()-.5,vz:random()-.5,vy:2.4,size:.8,life:.6,ttl:.6})
 g.burst(s,null,6,s.y,s.mail?0xffd45c:s.agent?0xff5a4a:0xc78bff);zing(g,s,s.mail?0xffd45c:0xc78bff)
 if(s.mail){g.director.popped(s);return}
 if(s.can){g.audio('fizz',.5,1.2);g.burst(s,null,12,s.y+.1,0xf6e3c4);g.fx.push({splat:true,x:s.x,z:s.z,y:s.y-.2,size:1.1,life:.8,ttl:.8});spill(g,{x:s.x,z:s.z,y:s.y},1,{y:.1,up:4,ttl:1.4})}
 if(!quiet){g.audio('ping',.3,1.7);g.hit=.09}
 flair(g,.09,50);g.power(.2)
}
function graze(g,s){
 s.grazed=true
 if(g.whiff>.2)return
 g.whiff=.32;g.grazes++;g.whiffSide=Math.sign((s.x-g.p.x)*cos(g.p.a)+(s.z-g.p.z)*sin(g.p.a))||1
 g.audio('whiff',.3,.9+random()*.3)
 flair(g,.24,75);g.power(.55)
}
function hits(g,s,harm){
 const {p}=g
 if(s.fake){g.burst(s,null,9,s.y,0xa66bff);return false}
 if(g.rush&&(s.ball||s.hatch||s.paper)){sendBack(g,s);g.perfect();return true}
 const hp=g.hp
 g.damage(harm??s.damage,s.freeze,{x:s.x-s.vx*.32,z:s.z-s.vz*.32})
 if(s.paper&&g.hp<hp){
  g.denied=.57;g.paperStamp=true;g.audio('royal',.7,1.14)
  g.burst(s,null,8,s.y,0xffd652)
 }
 return false
}
function ringStep(g,s,dt){
 const {p,room}=g,before=s.r
 s.age+=dt;s.r+=s.speed*dt
 const d=hypot(p.x-s.x,p.z-s.z)
 // The front has to cross you. Standing where it has already been is safe.
 if(d>=before-.12&&d<=s.r+.12&&!s.spent){
  if(p.y<s.y+.42&&p.y>s.y-.6){
   s.spent=true
   if(!g.protection)g.as(s.owner,()=>g.damage(s.damage,false,s))
  }else if(p.y>=s.y+.42&&p.y<s.y+2.4&&!p.grounded&&!s.grazed)graze(g,s)
 }
 return s.r<max(room.x,room.z)*1.9&&!g.result
}
function lobStep(g,s,dt){
 const {p}=g
 s.age+=dt
 const t=min(1,s.age/s.travel),x=s.x,z=s.z
 s.x=s.sx+(s.tx-s.sx)*t;s.z=s.sz+(s.tz-s.sz)*t
 s.y=s.sy+(s.ty+.12-s.sy)*t+s.apex*4*t*(1-t)
 s.vx=(s.x-x)/dt;s.vz=(s.z-z)/dt
 if(t<1)return true
 g.fx.push({shock:true,small:s.r,x:s.x,z:s.z,y:s.ty,life:.3,ttl:.3})
 splash(g,s)
 if(s.can)g.fx.push({splat:true,x:s.tx,z:s.tz,y:s.ty,size:s.r*2.1,life:.9,ttl:.9})
 g.audio(s.puddle?'bottle':s.can?'fizz':s.skip?'ping':'crash',.34,s.puddle?.8:1.6)
 const d=hypot(p.x-s.tx,p.z-s.tz)
 if(d<s.r&&abs(p.y-s.ty)<.85)hits(g,s)
 else if(d<s.r+.55&&abs(p.y-s.ty)<.85)graze(g,s)
 if(g.result||g.cutIn)return false
 if(s.puddle)g.hazards.push({x:s.tx,z:s.tz,y:s.ty,r:s.r*1.04,ttl:3.4,life:3.4})
 // Half a step towards you, never a full turn: step in and it goes past.
 if(s.skip)g.as(owner(g,s),()=>{
  const from={x:s.tx,z:s.tz,y:s.ty},a=atan2(s.tx-s.sx,s.sz-s.tz),off=atan2(p.x-s.tx,s.tz-p.z)-a
  g.launch(from,a+max(-.5,min(.5,atan2(sin(off),cos(off)))),'tennis',3.3,{ball:true,fetch:true,bounce:1,damage:10,size:.4,brief:2.8})
 })
 // On its side and coming for your ankles. Shoot it or hop over it.
 if(s.rolls)g.as(owner(g,s),()=>g.launch({x:s.tx,z:s.tz,y:s.ty},atan2(p.x-s.tx,s.tz-p.z),'can1',2.5,{can:true,hp:1,y:.2,damage:8,size:.46,brief:2.6}))
 if(s.crumbs)g.as(owner(g,s),()=>{
  for(let i=0;i<s.crumbs;i++)g.launch({x:s.tx,z:s.tz,y:s.ty},i*2*PI/s.crumbs+s.tx,s.crumb||'s11',2.3,{y:.42,damage:8,size:.4,brief:1.5})
 })
 return false
}
function advance(g,s,dt,newborn){
 if(s.gone)return false
 if(g.result||g.cutIn)return !g.result
 if(s.disc)return fly(g,s,dt)
 if(s.ring)return ringStep(g,s,dt)
 if(s.lob)return lobStep(g,s,dt)
 if(s.mail)return g.director.fly(s,dt)
 const {room,p}=g
 s.flash=max(0,(s.flash||0)-dt)
 // A rescheduled invite hangs where it is, then picks a new slot.
 if(s.hang!==undefined){
  if(s.hang>0)s.hang-=dt
  else if(s.wait>0){
   s.wait-=dt
   if(s.wait<=0){
    const to=g.ahead(s,6.6),a=atan2(to.x-s.x,s.z-to.z),v=6.6*g.tune.shotSpeed,d=hypot(to.x-s.x,to.z-s.z)
    s.vx=sin(a)*v;s.vz=-cos(a)*v
    s.base=s.y-.78;s.lift=to.y-s.base;s.lastY=undefined;s.age=.2;s.travel=.2+d/v;s.hang=undefined
    g.audio('pew',.2,1.5)
   }
   return true
  }
 }
 const start={x:s.x,z:s.z,y:s.y}
 glide(p,s,dt)
 if(s.back){
  const e=s.owner=owner(g,s)
  const d=hypot(e.x-s.x,e.z-s.z)
  if(d<.44){
   // Yaron plays table tennis, thank you. He gets to it once, or twice when
   // he is angry, and it comes back faster every time.
   if(s.ball&&s.rally>0&&!e.rush&&!e.exposed){
    s.rally--;s.back=false;s.age=0;s.grazed=false;s.closest=9;s.bounce=1
    e.strike=.265;e.anim=.4;e.turn*=-1
    const to=g.ahead(e,8),a=atan2(to.x-s.x,s.z-to.z),v=(7.2+1.7*s.returns)*g.tune.shotSpeed,dist=hypot(to.x-s.x,to.z-s.z)
    s.vx=sin(a)*v;s.vz=-cos(a)*v;s.base=e.y;s.lift=to.y-e.y;s.travel=max(.12,dist/v);s.y=e.y+.9;s.lastY=e.y
    g.audio('ping',.7,1.15+.2*s.returns);g.burst(s,null,6,s.y,0xffeb4e)
    g.pop('HE GOT TO IT!',.5)
    return true
   }
   const n=round((s.paper?72:s.ball?54+36*(s.returns-1):38)*g.tune.returns*g.tune.power)
   g.burst(s,null,12,s.y,0x52ecff);g.hurt(n,true,e)
   if(s.paper)g.as(e,()=>react(g,'signed',true))
   if(s.award&&!g.result){g.pop('AWARD REVOKED   −'+n,1);say(g,'s-medal')}
   if(s.returns>1&&!g.result)g.pop('MATCH POINT   −'+n,.9)
   g.audio('blam',.49,1.34);g.shake=.041;e.exposed=max(e.exposed,.48)
   return false
  }
  const v=9+3*((s.returns||1)-1)
  s.vx=(e.x-s.x)*v/d;s.vz=(e.z-s.z)*v/d
  s.y+=dt*(e.y+1.16-s.y)*6
 }
 drift(s,dt);trail(g,s,dt)
 const hit=blocked(room,start,s,s.wave?.34:.08,start.y,s.y)
 if(hit){
  smash(g,hit.block,s.wave||s.back?3:1,s)
  if(g.result||g.cutIn)return false
  if(!s.back||hit.block.solid)return false
 }
 if(!rebound(room,s,()=>{g.audio(s.ball?'ping':'pew',.12,1.36);g.burst(s,null,3,s.y,0xffeb4e)})){
  if(s.tracer)g.burst(s,null,4,s.y,0xffb11a)
  return false
 }
 if(s.hatch&&s.age>s.hatch){newborn.push(s);g.burst(s,null,5,s.y,0xffc746);return false}
 if(!s.back){
  // Sweep the whole step, so nothing fast can skip through you.
  const {near,y:at}=pass(start,s,p)
  const level=at+.13>p.y&&at-.13<p.y+1.32
  if(level&&near<reachOf(s))return hits(g,s)
  if(near<s.closest)s.closest=near
  else if(!s.grazed&&!s.fake&&near>s.closest+.08&&s.closest<.95&&(level||at<p.y+.2)&&!g.shield)graze(g,s)
 }
 return s.age<(s.brief||5.2)&&!g.result
}
export function volley(g,dt){
 // Some shots leave more shots behind. Those start on the next step.
 const newborn=[],pass=g.shots
 g.shots=[]
 const kept=pass.filter(s=>advance(g,s,dt,newborn))
 g.shots=kept.concat(g.shots)
 if(g.result){g.shots=[];return}
 for(const s of newborn)g.as(owner(g,s),()=>{g.audio('chirp',.16,1.4);g.chick({x:s.x,z:s.z,y:s.lastY||0})})
}
// ---- The player's own slow shots: the PDF-614 and, now and then, Jesse.
function blast(g,r,direct){
 const {x,y,z}=r,t=g.tune,{p}=g
 g.fx.push({shock:true,x,z,y:floorAt(g.room,x,z,0,y+.2),life:.365,ttl:.365})
 boom(g,{x,y:0,z},{y:y+.2,size:1.9,ring:false,hot:0xffd772})
 for(let i=0;i<9;i++)g.fx.push({sheet:true,x,y:y+.3,z,vx:sin(i*2.4)*(1.2+i%3),vz:cos(i*2.4)*(1.2+i%3),vy:2+i%4*.7,life:.8,ttl:.8})
 g.audio('crash',.6,.9);g.audio('blam',.62,.82);g.shake=max(g.shake,.075)
 const bonus=t.power*(g.high?2:!p.grounded?1.5:1)
 for(const e of g.living){
  const d=hypot(e.x-x,e.z-z,(e.y+.8-y)*.7)
  if(e!==direct&&d>2.3)continue
  const n=(e===direct?68:50*(1-d/3.4))*(e.exposed?1.65:e.recover>.05?1.32:1)
  g.boss=e;g.hurt(n*bonus,e===direct,e)
  if(g.result||g.cutIn)return
  g.power(e===direct?3:1.5)
 }
 for(const b of g.room.blocks)if(b.hp&&hypot(b.x-x,b.z-z)<b.r+1.1){smash(g,b,3,b);if(g.result||g.cutIn)return}
 let cleared=0
 for(const s of g.shots)if(!s.disc&&!s.ring&&!s.back&&!s.gone&&hypot(s.x-x,s.z-z)<2.5&&abs(s.y-y)<2.6){
  if(s.hp>3)s.hp-=3
  else{popShot(g,s,true);cleared++}
 }
 if(cleared>2)g.pop('INBOX CLEARED   ×'+cleared,.7)
 // Aim at your own feet. It is a terrible idea and it works.
 if(hypot(p.x-x,p.z-z)<2&&y<p.y+.9&&y>p.y-1.4){
  p.vy=max(p.vy,10.2);p.grounded=false;g.grace=0
  g.audio('launch',.3);flair(g,.35,150);g.pop('PAPER JUMP!',.6)
 }
}
export function rockets(g,dt){
 if(g.result||g.cutIn){if(g.result)g.rockets=[];return}
 g.rockets=g.rockets.filter(r=>{
  if(g.result||g.cutIn)return false
  r.age+=dt
  const {room}=g,start={...r}
  if(r.dog){
   const e=g.living.reduce((a,b)=>!a||hypot(b.x-r.x,b.z-r.z)<hypot(a.x-r.x,a.z-r.z)?b:a,null)
   if(!e)return false
   const d=hypot(e.x-r.x,e.z-r.z)
   r.vx=(e.x-r.x)/d*9.5;r.vz=(e.z-r.z)/d*9.5
   r.x+=r.vx*dt;r.z+=r.vz*dt;r.y+=clamp(e.y-r.y,-7*dt,7*dt)
   if(d<.8){
    g.hurt(45*g.tune.power,true,e);e.exposed=max(e.exposed,.9)
    g.burst(r,null,12,r.y+.7,0xff76bb);if(!g.result)g.pop('GOOD GIRL!   −'+round(45*g.tune.power),.7)
    return false
   }
   return r.age<4
  }
  r.vy-=2.6*dt
  r.x+=r.vx*dt;r.y+=r.vy*dt;r.z+=r.vz*dt
  for(const e of g.living){
   // Closest approach within this step, against the boss's whole body.
   const dx=r.x-start.x,dz=r.z-start.z,t=clamp(((e.x-start.x)*dx+(e.z-start.z)*dz)/(dx*dx+dz*dz||1),0,1),k=g.tune.size
   const y=start.y+(r.y-start.y)*t
   if(hypot(start.x+dx*t-e.x,start.z+dz*t-e.z)<.62*k&&y>e.y-.2&&y<e.y+1.85*k){
    blast(g,{x:start.x+dx*t,y,z:start.z+dz*t},e);return false
   }
  }
  for(const s of g.shots)if(s.mail&&!s.gone&&hypot(s.x-r.x,s.y-r.y,s.z-r.z)<.9){blast(g,r);return false}
  const wall=blocked(room,start,r,.05,start.y,r.y)
  if(wall){blast(g,{x:start.x+(r.x-start.x)*wall.range*.95,y:r.y,z:start.z+(r.z-start.z)*wall.range*.95});return false}
  const floor=floorAt(room,r.x,r.z,0,start.y+.05)
  if(r.y<=floor+.04){blast(g,{x:r.x,y:floor+.05,z:r.z});return false}
  if(abs(r.x)>room.x+.4||abs(r.z)>room.z+.4||r.y>7.2){blast(g,r);return false}
  return r.age<4
 })
}
