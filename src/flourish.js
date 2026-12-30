import {mote,sparks,embers,smoke,dust,boom,zap,confetti,trickle} from './sparks.js'
import {floorAt} from './layout.js'
// Smoke, sparks and footprints for the fight itself. Nothing in here decides
// anything: take the file away and every fight still ends the same way.
const {sin,cos,PI,random,min,max,floor,round,hypot}=Math
const near=(a,b)=>a+(b-a)*random(),pick=l=>l[floor(random()*l.length)]
// What comes out when you hit them.
const stuffing={gal:[0x8fae4c,0xe9f2ff,0x3d4f2a],elad:[0x4fd6b0,0x3a86ff,0xffffff],michael:[0xf0b95e,0xffdf9c,0xb9742c],sean:[0xb6ff3c,0xffd43b,0x2e3b2e],
 daniel:[0xff4f8b,0x4fe3ff,0xffd23f],yehuda:[0xff8a2a,0xffd36b,0x7b2f16],tal:[0xf6e3c4,0xd8232a,0x3a1b12],yaron:[0xffffff,0xff9bd6,0xe33b3b],
 yariv:[0xfff6d6,0x49f0d8,0xff4f6b],amir:[0x5ffcff,0xffa02e,0xd8d2c2],sasson:[0xffd447,0xfff0b0,0x222222]}
const bits=e=>stuffing[e.type]||stuffing.yariv
const flat=o=>({x:o.x,z:o.z})
// An explosion in your face is just an orange screen. Shrink it.
const room=(g,o)=>min(1,.34+.15*hypot(o.x-g.p.x,o.z-g.p.z))
// Everything fn makes shows up a moment later.
function after(g,wait,fn){const n=g.fx.length;fn();for(let i=n;i<g.fx.length;i++)g.fx[i].wait=(g.fx[i].wait||0)+wait}
const ahead=(e,a,r,side=0)=>({x:e.x+sin(a)*r+cos(a)*side,z:e.z-cos(a)*r+sin(a)*side})
// The everyday pop: a wink of light and whatever colour it was made of.
export function pop(g,o,n,y,color){
 const at=flat(o)
 mote(g,'glint',at,{y,size:.4+.05*n,grow:2.4,color,alpha:.8,add:1,ttl:.15})
 for(let i=0;i<n;i++){
  const a=random()*2*PI,v=near(.7,2.6)
  mote(g,i%3?'streak':'pixel',at,{y,vx:sin(a)*v,vz:cos(a)*v,vy:near(-.2,3),g:6.5,size:i%3?near(.035,.06):near(.04,.085),long:i%3?.05:0,spin:near(-8,8),flip:i%3?0:near(6,14),color:i%4?color:0xffffff,add:i%3?1:.4,ttl:near(.24,.5)})
 }
}
export function wound(g,e,o,y,n,crit){
 const at=flat(o),way=Math.atan2(g.p.x-e.x,e.z-g.p.z)
 sparks(g,at,crit?11:n>=25?8:2,{y,way,wide:2.4,speed:crit?5:3.4,up:crit?3.6:2.4,color:crit?0xffd23f:0xffe9b0,size:crit?.055:.04,ttl:.4})
 if(!crit&&n<25)return
 mote(g,'ring',at,{y,size:.3,grow:crit?9:6,color:crit?0xffd86b:0xffffff,add:1,ttl:.17})
 confetti(g,at,crit?7:4,{y,colors:bits(e),up:3,out:2.6})
 if(e.type==='amir')zap(g,at,{y,size:.9})
}
// First warning, second half, fifty percent off.
export function fury(g,e){
 const at=flat(e),k=room(g,e);at.y=e.y
 after(g,.02,()=>{
  boom(g,{...at,z:at.z-.12},{y:.9,size:2.3*k,hot:0xff5a3c});embers(g,at,26,{wide:1,tall:1.4,rise:2.2,color:0xff5a2e,ttl:1.6})
  for(let i=0;i<9;i++)mote(g,'flame',{x:at.x+(i-4)*.24,y:at.y,z:at.z-.1},{y:.4+.1*random(),size:near(.7,1.15),vy:near(.3,.9),ttl:near(.4,.8),mirror:i%2,layer:-1})
  if(e.type==='amir')zap(g,at,{y:1.1,size:2.8,n:4})
 })
}
export function meltdown(g,e){
 const at={x:e.x,y:e.y,z:e.z-.1}
 boom(g,at,{y:1.2,size:2*room(g,e),hot:0xffa030,ring:false});smoke(g,at,12,{y:1.2,wide:.5,rise:1.5,size:.6,color:0x4a4356,ttl:1.6});confetti(g,at,14,{y:1.4,colors:[0xffffff,0xfff6d6,0xffd23f],up:4})
}
// The last hit. Then, a moment later, the floor.
export function downfall(g,e){
 const at={x:e.x,y:e.y,z:e.z-.15}
 boom(g,at,{y:1,size:2.7*room(g,e),ring:false});mote(g,'ring',at,{y:1,size:.6,grow:16,color:0xffe9b8,add:1,ttl:.32})
 confetti(g,at,34,{y:1.2,colors:bits(e),up:5,out:3.2})
 if(e.type==='amir')zap(g,at,{y:1.2,size:3.2,n:6})
}
export function thump(g,e,size=1.9){
 const y=floorAt(g.room,e.x,e.z,0,e.y+.05),at={x:e.x,y,z:e.z+.06}
 dust(g,at,size);smoke(g,at,round(size*4),{y:.05,wide:.7,tall:.1,rise:.25,out:2.4,size:.42,color:0xcdb28d,alpha:.4,ttl:.9})
}
export function wreck(g,b){
 const at={x:b.x,y:0,z:b.z},y=b.height*.55
 boom(g,at,{y,size:1.55*room(g,b),ring:false,hot:b.loot?0x37f9ff:0xff8a3c});smoke(g,at,6,{y:.2,wide:b.r,rise:.8,size:.5,color:0x5b5368})
 confetti(g,at,12,{y,colors:[0x396584,0xa5ccdc,0x42eedc,b.loot?0x37f9ff:0xff764c],up:4.4,out:3})
}
export function splash(g,s){
 const at={x:s.tx,y:s.ty,z:s.tz}
 if(!s.puddle&&!s.can){dust(g,at,min(1.5,s.r*.75));sparks(g,at,8,{y:.15,speed:3.4,up:3.4});return}
 const color=s.puddle?0x9fefff:0xf6e3c4
 mote(g,'ring',at,{y:.25,size:.3,grow:s.r*4,color,add:.6,ttl:.28})
 for(let i=0;i<16;i++){const a=random()*2*PI,v=near(.8,3);mote(g,'streak',at,{y:.1,vx:sin(a)*v,vz:cos(a)*v,vy:near(2,4.6),g:10,floor:.03,size:near(.04,.08),long:.045,color:i%3?color:0xffffff,add:.35,ttl:near(.4,.7)})}
 smoke(g,at,4,{y:.15,wide:s.r*.4,rise:.6,size:.35,color,alpha:.5,ttl:.6})
}
// Shot out of the air.
export function zing(g,s,color){
 const at=flat(s)
 mote(g,'ring',at,{y:s.y,size:.2,grow:6.5,color,add:1,ttl:.2});mote(g,'flare',at,{y:s.y,size:.8,spin:4,color:0xffffff,add:1,ttl:.12})
}
// Right in front of your nose, where a good save belongs.
export function save(g,color=0x7ffcff,big=1){
 const {p}=g,at={x:p.x+sin(p.a)*1.5,z:p.z-cos(p.a)*1.5},y=p.y+.84+Math.tan(p.pitch)*1.5
 mote(g,'ring',at,{y,size:.35*big,grow:9*big,color,add:1,ttl:.26});mote(g,'ring',at,{y,size:.1,grow:6*big,color:0xffffff,add:1,ttl:.2,wait:.05})
 sparks(g,at,round(12*big),{y,speed:3.6,up:3,color,size:.03,ttl:.4})
}
export function scuff(g,o,power=1){
 for(let i=0;i<9;i++){const a=i*.7+random()*.3,v=near(1.6,2.8)*power;mote(g,'smoke',{x:o.x+sin(a)*.5,y:o.y,z:o.z-cos(a)*.5},{y:.08,vx:sin(a)*v,vz:-cos(a)*v,vy:.25,drag:3,size:.25*power,grow:.7,rot:random()*6,color:0xcdb28d,alpha:.42,ttl:near(.35,.6)})}
}
// Doors, legs, barrels: where an attack leaves the body.
function strike(g,e){
 const hand=ahead(e,e.aim,.42,-.2*(e.turn||1)),at={...hand,y:e.y},y=1.02
 switch(e.type){
  case 'amir':zap(g,at,{y,size:.95});confetti(g,at,3,{y,colors:[0xffffff,0xe9f2ff],up:3});break
  case 'sean':zap(g,at,{y,size:.8});sparks(g,at,4,{y,color:0xb6ff3c,way:e.aim,wide:1.6});break
  case 'yehuda':for(let i=0;i<3;i++)mote(g,'flame',{x:e.x+(i-1)*.4,y:e.y,z:e.z-.12},{y:.45,size:near(.6,.9),vy:.8,ttl:.4,layer:-1});embers(g,at,6,{y:.8,rise:1.8,ttl:.9});smoke(g,{...at,z:e.z-.2},2,{y:1,size:.35,ttl:.7,color:0x6b6472});break
  case 'tal':for(let i=0;i<9;i++)mote(g,'pixel',at,{y:y+.2,vx:sin(e.aim)*near(.4,2)+near(-.8,.8),vz:-cos(e.aim)*near(.4,2),vy:near(1,3.4),g:7,size:near(.04,.09),color:i%3?0xf6e3c4:0xffffff,add:.2,ttl:near(.3,.6)});break
  case 'michael':mote(g,'ring',at,{y,size:.25,grow:6,color:0xffd86b,add:1,ttl:.2});sparks(g,at,6,{y,way:e.aim,wide:1.1,speed:4.4,color:0xffc24a});break
  case 'yaron':mote(g,'flare',at,{y,size:.8,spin:5,color:0xffffff,add:1,ttl:.12});sparks(g,at,5,{y,way:e.aim,wide:.9,speed:5,color:0xffb3e2});break
  default:pop(g,at,5,e.y+y,e.data?.color??0xfff6d6)
 }
}
function shot(g,e){
 const at={...ahead(e,e.aim,.17,-.54),y:e.y}
 mote(g,'flare',at,{y:1.04,size:.95,rot:random(),color:0xffd98a,add:1,ttl:.07});sparks(g,at,5,{y:1.04,way:e.aim,wide:.7,speed:6,up:1.4,ttl:.25});smoke(g,at,1,{y:1.08,wide:.02,rise:.6,size:.2,color:0xbdb6c6,alpha:.4,ttl:.6})
 mote(g,'pixel',at,{y:1,vx:-cos(e.aim)*near(1,2),vz:-sin(e.aim)*near(1,2),vy:near(1.8,2.8),g:9,floor:.04,spin:near(9,18),size:.055,w:.09,h:.04,color:0xffc53d,ttl:1.1})
}
const chords=[0xff4f8b,0x4fe3ff,0xffd23f,0xc58bff]
function strum(g,e){
 for(let i=0;i<5;i++)mote(g,'note',{x:e.x+near(-.5,.5),y:e.y,z:e.z-.1},{y:near(.8,1.5),vx:near(-1.5,1.5),vy:near(.8,1.9),drag:.7,wave:2,size:near(.2,.34),spin:near(-1.5,1.5),color:chords[i%4],ttl:near(.7,1.2)})
 mote(g,'ring',{x:e.x,y:e.y,z:e.z-.1},{y:.95,size:.5,grow:8,color:pick(chords),add:.9,ttl:.26})
}
function edge(e,key){const was=e.was??={},now=e[key]||0,up=now>(was[key]||0)+.02;was[key]=now;return up}
// Called every step for everybody still standing.
export function mood(g,e,dt){
 const at={x:e.x,y:e.y,z:e.z},tick=(id,rate,fn)=>trickle(e,id,rate,dt,fn)
 if(edge(e,'strike'))strike(g,e)
 if(edge(e,'muzzle'))shot(g,e)
 if(edge(e,'pulse'))strum(g,e)
 if(edge(e,'release')){sparks(g,at,8,{y:1.1,way:e.aim,wide:1,speed:5,color:0x8fe9ff});mote(g,'ring',at,{y:1.1,size:.3,grow:6,color:0x8fe9ff,add:1,ttl:.2})}
 const soles=floor((e.stride||0)*2)
 if(soles!==e.soles&&e.speed>.4&&!e.flight){
  e.soles=soles;const big=e.type==='amir'?1:e.enraged?.5:.34
  if(big===1)dust(g,{...at,z:e.z+.05},.62)
  else smoke(g,at,2,{y:.05,wide:.12,tall:.02,rise:.3,out:.9,size:big*.62,grow:.5,color:0xcdb28d,alpha:.5,ttl:.45})
 }
 if(e.burnt>0){
  // This is the "burn" part.
  tick('fumes',13,()=>smoke(g,at,1,{y:1.35,wide:.22,rise:1.3,out:.4,size:.4,color:0x544c60,alpha:.6,ttl:1.2}));tick('hair',9,()=>mote(g,'flame',{x:e.x+near(-.24,.24),y:e.y,z:e.z-.05},{y:1.42,size:near(.3,.5),vy:.5,ttl:.4,mirror:random()<.5}))
  return
 }
 if(e.flight){
  if(e.type==='amir'){
   tick('jet',46,()=>mote(g,'flame',{x:e.x+pick([-.34,.34]),y:e.y,z:e.z-.05},{y:-.12,size:near(.45,.75),rot:PI,vy:-1.4,ttl:.22,layer:-1}));tick('trail',26,()=>smoke(g,at,1,{y:-.1,wide:.35,rise:-.6,size:.42,color:0x8c86a0,ttl:.8}))
  }else tick('wind',34,()=>mote(g,'streak',{x:e.x+near(-.45,.45),y:e.y,z:e.z-.1},{y:near(.2,1.6),vy:near(-3,-1.4),size:.03,long:.12,color:0xe9f2ff,alpha:.55,add:1,ttl:.22,layer:-1}))
  return
 }
 if(e.rush>0){
  tick('skid',44,()=>smoke(g,at,1,{y:.06,wide:.3,rise:.5,out:.8,size:.34,color:0xcdb28d,alpha:.6,ttl:.6}));tick('scrape',50,()=>sparks(g,at,1,{y:.04,way:e.aim+PI,wide:1,speed:3.4,up:1.8}));return
 }
 if(e.enraged){
  tick('temper',8,()=>embers(g,{...at,z:e.z-.15},1,{y:.1,wide:.6,rise:1.4,tall:.9,color:0xff6a2e,ttl:1.1}))
  if(e.type==='amir')tick('short',1.7,()=>zap(g,{x:e.x+near(-.6,.6),z:e.z-.1,y:e.y},{y:near(.5,1.7),size:.7}))
 }
 if(e.wind>0&&e.delay){
  // Winding up: the air goes in first.
  const beat=1-e.wind/e.delay
  tick('inhale',10+34*beat,()=>{
   const a=random()*2*PI,r=near(.9,1.35),ttl=near(.22,.34),y=1
   mote(g,'streak',{x:e.x+cos(a)*r,y:e.y,z:e.z-.12},{y:y+sin(a)*r*.8,vx:-cos(a)*r/ttl*.8,vy:-sin(a)*r*.64/ttl,size:.028,long:.05,color:e.enraged?0xff6a4a:e.data?.color??0xffd98a,alpha:.35+.5*beat,add:1,ttl,layer:-1})
  })
 }
}
// Some things are already on fire when they leave.
const trails={s5:0xff7a2e,s11:0xff7a2e,s1:0xffd23f,s8:0xffd23f,s14:0xc58bff,s13:0xffa02e,s3:0xffe08a}
export function trail(g,s,dt){
 const color=trails[s.icon]
 if(!color||s.fake||s.wait>0||g.fx.length>330)return
 trickle(s,'trail',s.icon==='s5'||s.icon==='s11'?20:11,dt,()=>mote(g,'pixel',{x:s.x+near(-.08,.08),z:s.z+near(-.08,.08)},{y:s.y+near(-.08,.12),vx:-s.vx*.12,vz:-s.vz*.12,vy:near(.2,.9),drag:.8,size:near(.03,.06),spin:near(-5,5),color,add:1,ttl:near(.3,.55),layer:-1}))
}
