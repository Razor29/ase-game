import {blocked,slide} from './arena.js'
import {floorAt} from './layout.js'
import {gap,eclipses} from './footwork.js'
import {inside} from './combat.js'
import {say} from './voice.js'
import {fury,thump} from './flourish.js'
import {boom,smoke,dust,confetti,embers,zap} from './sparks.js'

const {atan2,sin,cos,min,max,abs,hypot,ceil,round}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const range=(a,b)=>hypot(a.x-b.x,a.z-b.z)
// The finale, in three acts. A.M.I.R. on its own. A.M.I.R. and its secret
// weapon: lights out, smoke, a silhouette the size of the room, and then the
// smoke clears. And whatever A.M.I.R. does with what he leaves behind.
// He takes his time. Everything below is on his watch, which runs slow.
export const stately=.85
export const cue={smoke:1.15,booms:[2,2.7,3.4],shrink:4.75,reveal:5.35,hello:6,fight:9.6}
// Shares of A.M.I.R.'s health: when it calls, how far it can be hurt while he
// is around, how much he brings, what the upgrade is worth, when it panics.
export const acts={call:.7,cover:.52,sasson:.5,last:.78,panic:.32}
export const upgrade={cape:1.15,on:1.95,ready:3.5}
const strip=1.9

// Every hit on a boss comes through here first. True means it was dealt with.
export function secretWeapon(g,e,n){
 const s=g.sasson
 if(e===s){
  // Nobody gets to skip the sweater, however good the shot was.
  if(s.look==='sweater'){if(s.hp<=s.max*.5){s.hp=ceil(s.max*.5);takeOff(g,s)}}
  // Medals fall off. There are plenty.
  else if(s.hp&&(s.shed=(s.shed||0)+n)>s.max*.06){s.shed=0;g.burst(s,'red7',2,s.y+.8);g.audio('ping',.3,1.9)}
  else if(!s.hp)retire(g,s)
  return true
 }
 if(e.type!=='amir')return false
 if(s){
  if(s.mode!=='out')e.hp=max(e.hp,floorOf(e))
  else if(!e.panic&&e.hp>0&&e.hp<=e.max*acts.panic){
   e.panic=true;e.cd=min(e.cd,.6);fury(g,e);g.audio('upgrade',.6,.6);g.pop('BATTERY LOW   •   PANIC MODE',1.4)
  }
  return false
 }
 if(g.foes.length>1||n>=e.max||e.hp>e.max*acts.call)return false
 e.hp=ceil(e.max*acts.call)
 call(g,e)
 return true
}
const floorOf=e=>ceil(e.max*acts.cover)
// While he is standing, there is only so much you can do to A.M.I.R.
export function covered(g,e){
 const s=g.sasson
 if(!s||s.mode==='out'||e!==s.host||e.hp>floorOf(e))return false
 e.guard=.16;g.hit=.05;g.audio('clink',.26,.72)
 if(!(g.time<s.excuse)){s.excuse=g.time+4.5;g.pop('SASSON IS COVERING   •   HIT SASSON FIRST',1.1)}
 return true
}
const hush=g=>{g.queued=[];g.shots=[];g.hazards=[]}
const still={preview:null,echo:null,flight:null,perch:false,takeOff:false,route:null,double:false,move:'',wind:0,rush:0,recover:0,strike:0,speed:0,anim:0,hit:0,flinch:0,burnt:0,load:0,exposed:0}
function call(g,host){
 hush(g);g.zones=[]
 Object.assign(host,still)
 host.y=floorAt(g.room,host.x,host.z,0,host.y+.05)
 const hp=round(host.max*acts.sasson),{x,z}=stage(g)
 const s=g.sasson={type:'sasson',small:true,ghost:true,since:g.time,enraged:true,look:'sweater',mode:'entrance',host,show:{},t:0,
  data:{...host.data,icon:'s12',color:'#ffd24a',tip:'Digital Sherlock Holmes. Drop him first, step out of the magnifying glass, and shoot his medals back.'},
  index:0,slot:1,zones:[],preview:null,x,y:floorAt(g.room,x,z),z,grounded:true,hp,max:hp,side:1,stuck:0,tries:0,leap:null,detour:0,stride:0,speed:0,cycle:0,cd:1.3,turn:1,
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
export function stage({room,p},avoid){
 let best={x:0,z:-room.z*.6},score=-Infinity
 for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
  const spot={x:(room.x-1.6)*i/10,z:(room.z-1.6)*j/10},d=range(p,spot),y=flat(room,spot)
  // Flat ground with elbow room. The top of the stage is even better.
  if(d<3.5||!(y<=1.7)||avoid&&range(avoid,spot)<3.1)continue
  const seen=!blocked(room,p,spot,.3,.865+p.y,y+.3)&&!blocked(room,p,spot,.3,.865+p.y,y+1)
  const n=1.3*min(d,10.5)-.8*max(0,d-10.5)+6*cos(angle(p,spot)-p.a)+(seen?12:0)+(seen&&y>.4?1:0)-(avoid&&abs(gap(p,spot,avoid))<.45?9:0)
  if(n>score){score=n;best=spot}
 }
 return best
}
export function stepSasson(g,dt){
 const s=g.sasson,was=s.t
 s.t+=s.mode==='entrance'?dt*stately:dt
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
  if(at(cue.hello-.35))say(g,'s-sherlock',true)
  // You have met. There is no need to hear the whole résumé again.
  if(!g.wants)s.armed=true
  else if(g.met&&s.armed&&s.t>.4)s.t=max(s.t,cue.fight)
  // The clock stops for him. It is not your fault he needs an entrance.
  if(at(cue.fight)){g.began+=g.time-s.since;join(g,s)}
  return
 }
 if(s.mode==='strip'){
  if(at(.05))say(g,'s-shirt',true)
  if(at(strip*.5)){
   s.look='hairy';g.audio('royal',.9,1.05);g.audio('blam',.5,1.2);g.shake=.07
   g.fx.push({x:s.x,y:s.y+.9,z:s.z,vx:.5,vz:0,vy:5.4,sweater:true,size:1.25,life:1.9,ttl:1.9})
   g.fx.push({shock:true,x:s.x,z:s.z,y:s.y,life:.365,ttl:.365})
   g.burst(s,null,20,s.y+.7,0xffd447);g.burst(s,'red7',14,s.y+.75)
   boom(g,{x:s.x,y:s.y,z:s.z-.1},{y:.6,size:1.9,ring:false,hot:0xffd447});embers(g,s,18,{y:.5,wide:.6,rise:1.8,color:0xffd447});confetti(g,s,40,{y:.8,colors:[0xffd447,0xfff0b0,0x1c1a24],up:5,out:3})
   g.pop('THE SHIRT IS OFF!   •   NOBODY ASKED',1.5)
  }
  if(at(strip)){s.mode='fight';s.ghost=false;s.cd=.35;s.cycle=0}
  return
 }
 if(s.leap)return
 if(s.wind>0){
  s.wind=max(0,s.wind-dt)
  // The magnifying glass follows you, right until it doesn't.
  if(s.move==='deduce'&&s.wind>.42)s.zones=[lens(g,s)]
  // Nobody can be adored while you are being shot.
  if(s.move==='hype'&&s.bank-s.hp>=s.max*.055){
   Object.assign(s,{wind:0,recover:1.1,exposed:1.1,cd:1,anim:0,flinch:.2});say(g,'s-ow',true)
   g.audio('parry',.4);g.pop('COMPLIMENT INTERRUPTED!',1.1);return
  }
  if(!s.wind)act(g,s)
  return
 }
 s.speed=0
 if(s.recover>0)return
 s.cd-=dt
 const hidden=blocked(g.room,s,g.p,0,s.y+.6,.6+g.p.y),busy=s.look==='sweater'&&(s.host.wind>0||s.host.rush>0)
 if(s.cd<=0&&!busy&&(!hidden||s.cd<-1.6)){begin(g,s);return}
 walk(g,s,dt)
}
export const agenda={sweater:['chairs','deduce','hype','demo'],hairy:['redteam','awards','flop','deduce','hype','stomp','pose','awards','flop','demo']}
const titles={chairs:'Office chairs',demo:'Live demo',hype:'Flattery',stomp:'Thought leadership',redteam:'Red teaming attack',flop:'Executive flop',deduce:'Digital Sherlock Holmes',awards:'Three-time award winner',pose:'Superhero pose'}
const winds={chairs:.92,demo:1,hype:1.5,stomp:.82,redteam:1.15,flop:.95,deduce:1.3,awards:1.05,pose:1.05}
// What he announces before each one. He always announces it.
const pitch={chairs:['vibe','slide'],demo:['demo','agentic'],hype:['amazing','genius'],stomp:['trust','tokens'],redteam:['redteam','agents'],flop:['pivot','guard'],deduce:['deduce','clue'],awards:['award','solved'],pose:['breath','breath']}
// He is never in doubt. He is also never right.
const findings=['IT WAS DNS','THE PRINTER DID IT','THE COOKIE IS GUILTY','YOU ARE THE INTERN','A.M.I.R. IS A HUMAN','THERE WAS NO CRIME','CASE CLOSED, WRONG CASE']
const dive=1.7
const lens=(g,s)=>{const {p}=g,a=angle(s,p);return {id:'deduce',x:p.x,z:p.z,y:floorAt(g.room,p.x,p.z,0,p.y+.02),w:1.36,d:43,a}}
function begin(g,s){
 const {p}=g,list=agenda[s.look];s.move=list[s.cycle++%list.length]
 // Too far to jump, or nobody to flatter.
 if(s.move==='flop'&&(range(s,p)>9.5||p.y>2.2)||s.move==='hype'&&s.host.hyped>0)s.move='chairs'
 const {move}=s,said=s.said??={}
 s.label=titles[move];s.wind=s.delay=winds[move]*g.tune.foeTime;s.bank=s.hp;s.aim=angle(s,p)
 if(move==='flop')s.zones=[{id:'flop',x:p.x,z:p.z,y:floorAt(g.room,p.x,p.z,0,p.y+.02),r:dive}]
 if(move==='deduce')s.zones=[lens(g,s)]
 const n=said[move]||0
 if(say(g,'s-'+pitch[move][n%2],move==='redteam'&&!n||move==='hype'&&!n))said[move]=n+1
 g.audio(move==='stomp'||move==='flop'?'hop':'clink',.4,1.5)
}
function walk(g,s,dt){
 const {host}=s,lost=eclipses(g.p,host,s),pace=(s.look==='hairy'?3.2:2.15)*(lost?1.35:1),d=range(s,g.p)
 s.detour=max(0,s.detour-dt)
 // Nobody upstages Sasson. He steps out from behind the robot.
 if(lost&&!s.detour)s.side=gap(g.p,s,host)>0?-1:1
 // Straight at you, then a slow circle at the distance of a polite chat.
 const bend=lost?1.2:max(.12,min(2.5,2.5-(d-3.2)*.72))
 const a=angle(s,g.p)+s.side*(s.detour?1.7:bend),x=s.x,z=s.z
 slide({room:g.room,rush:0},s,sin(a)*pace*dt,-cos(a)*pace*dt)
 // They are a team, not a pile.
 if(!host.flight&&range(s,host)<2.1){const b=angle(host,s);slide({room:g.room,rush:0},s,sin(b)*2.4*dt,-cos(b)*2.4*dt)}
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
 const {from,to,flop}=s.leap,t=s.leap.t=min(1,s.leap.t+dt/s.leap.time)
 s.x=from.x+(to.x-from.x)*t;s.z=from.z+(to.z-from.z)*t
 s.y=from.y+(to.y-from.y)*t+4*t*(1-t)*(flop?2.3:1.9)
 if(t<1)return
 s.y=to.y;s.leap=null;s.from=null;s.stuck=0
 if(!flop){g.burst(s,null,7,s.y+.1,0xffe0a0);g.audio('land',.3,1.6);return}
 // Everything he has, from a great height.
 const {p}=g;s.zones=[]
 thump(g,s,1.9);boom(g,s,{y:.3,size:1.7,hot:0xffd447});g.burst(s,'red7',4,s.y+.5);g.audio('blam',.8,.62);g.audio('land',.6,.7);g.shake=max(g.shake,.08)
 if(range(s,p)<dive&&abs(p.y-s.y)<.9)g.damage(24,false,s)
 if(g.result)return
 g.ring(s,5.6);s.exposed=s.recover=1.5;s.floored=g.time+1.5;s.cd=.5*g.tune.foeTime
 g.pop('FACE DOWN   •   SHOOT NOW',.9)
}
// Little red agents. They only know one thing, and it is where you are.
export function deploy(g,e,n,wide=1.15){
 const {p,room}=g
 for(let i=0;i<n;i++)g.later(.1+.13*i,()=>{
  // Two out of three come out of the boss. The rest take the side door.
  let from=e,a=angle(e,p)+(i-(n-1)/2)*2*wide/n
  if(i%3===2){
   const b=p.a+(i%2?.8:-.8),spot={x:p.x+sin(b)*6.4,z:p.z-cos(b)*6.4}
   if(abs(spot.x)<room.x-.5&&abs(spot.z)<room.z-.5&&flat(room,spot,.4)<=1.6){from={...spot,y:floorAt(room,spot.x,spot.z)};a=angle(from,p)}
  }
  smoke(g,from,3,{y:.3,size:.45,color:0x8a2030,ttl:.6});g.audio('hop',.24,1.5+.07*i)
  g.launch({x:from.x,z:from.z,y:from.y},a,'red0',3.05,{agent:true,homing:1.5,until:2.7,hp:1,y:.42,damage:12,size:.8,brief:5})
 })
}
function act(g,s){
 const hairy=s.look==='hairy',{host}=s
 s.anim=.5;s.recover=.5;s.cd=(hairy?.8:1.25)*g.tune.foeTime
 if(s.move==='stomp'){
  g.shake=max(g.shake,.05);g.ring(s,5.4)
  for(const [t,v] of [[.58,6],[1.1,6.8]])g.later(t,()=>{if(s.mode==='fight'){s.anim=.3;g.ring(s,v)}})
  return
 }
 if(s.move==='hype'){
  host.hyped=6.5;host.cd=min(host.cd,.25)
  confetti(g,host,30,{y:1.5,colors:[0xffd447,0xff7fb8,0xffffff],up:4});zap(g,host,{y:1.3,size:2.2,n:3});embers(g,host,16,{color:0xffd447,rise:2})
  g.audio('upgrade',.5,1.5);g.pop('A.M.I.R. FEELS AMAZING   •   TWICE AS BUSY',1.4)
  g.later(.7,()=>say(g,'iknow'));return
 }
 if(s.move==='pose'){
  // It looked easier in the film.
  s.anim=0;s.recover=s.exposed=2.1;s.puffed=g.time+2.1;s.zones=[]
  g.audio('fizz',.4,.6);g.pop('OUT OF BREATH   •   SHOOT NOW',1.3);return
 }
 if(s.move==='deduce'){
  // Sunlight, a lens, and total confidence.
  const [z]=s.zones;s.zones=[];z.life=z.ttl=.44;z.impact=true;g.fx.push(z)
  g.audio('scan',.5,1.5);g.audio('blam',.4,1.5);g.shake=max(g.shake,.04)
  const out=range(s,z);for(let i=1;i<9;i++)embers(g,{x:s.x+sin(z.a)*i*(out+3)/8,z:s.z-cos(z.a)*i*(out+3)/8,y:z.y},4,{wide:.5,rise:1.6,color:0xffb52e})
  if(inside(z,g.p))g.damage(17,false,s)
  if(g.result)return
  // A good detective always gets a second opinion. From himself.
  if(hairy&&!s.again){s.again=true;s.recover=0;s.wind=.8*g.tune.foeTime;s.delay=s.wind;s.zones=[lens(g,s)];s.anim=0;return}
  s.again=false;g.pop('DEDUCTION: '+findings[s.solved=((s.solved??-1)+1)%findings.length],1.3)
  g.lob(s,g.ahead(s),'red9',{size:.5,damage:9,r:1});return
 }
 s.target=g.ahead(s);s.aim=angle(s,s.target)
 if(s.move==='awards'){
  // Three-time. So, three times.
  s.recover=1.35
  for(let i=0;i<3;i++)g.later(.45*i,()=>{
   if(s.mode!=='fight')return
   s.anim=.34;const a=angle(s,g.ahead(s));g.audio('ping',.5,.8+.15*i);g.audio('whiff',.4,1.2)
   for(let k=0;k<3;k++)g.launch(s,a+(k-1)*(.42-.07*i),'red7',3.7,{award:true,ball:k===1,bounce:1,damage:11,size:.62,y:.9,brief:4})
  });return
 }
 if(s.move==='flop'){
  const z=s.zones[0];s.recover=0
  s.leap={from:{x:s.x,y:s.y,z:s.z},to:{x:z.x,y:z.y,z:z.z},t:0,time:.5,flop:true}
  g.audio('launch',.5,1.3);return
 }
 if(s.move==='redteam'){s.recover=1;deploy(g,s,g.tune.lead>.9?8:6);return}
 if(s.move==='demo'){
  // It worked on his machine.
  const n=hairy?4:3
  for(let i=0;i<n;i++)g.later(.2*i,()=>{
   const t=i?{x:s.target.x+sin(s.aim+i*2.2)*1.75,z:s.target.z-cos(s.aim+i*2.2)*1.75}:s.target
   s.anim=.3;g.audio('toast',.5,1.2);g.lob(s,t,'red5',{crumbs:5,crumb:'red4',size:.66,damage:13,r:1.1})
  });return
 }
 const n=hairy?4:s.throws?2:1
 s.throws=1
 for(let i=0;i<n;i++)g.launch(s,s.aim+(i-(n-1)/2)*.32,'s12',3.6,{hp:3,full:3,size:1,damage:12,y:.8})
 g.audio('toast',.6,.8)
}
// The smoke clears, and there are two of them.
function join(g,s){
 const {host}=s
 Object.assign(host,still,stage(g,s),{cd:1.9});host.y=floorAt(g.room,host.x,host.z)
 s.mode='fight';s.ghost=false
 g.foes=[host,s];g.boss=s
 smoke(g,host,14,{y:.2,wide:.8,tall:1,rise:.9,out:1.4,size:.9,color:0x6b6480});zap(g,host,{y:1.2,size:2.4,n:3});dust(g,host,1.8)
 g.pop('SASSON  +  A.M.I.R.   •   DROP SASSON FIRST',1.8);g.audio('royal',.6,1.3)
 g.later(.3,()=>say(g,'s-iam',true));g.later(5.2,()=>say(g,'who'))
}
function takeOff(g,s){
 hush(g)
 Object.assign(s,{mode:'strip',t:0,leap:null,ghost:true,wind:0,recover:0,speed:0,flinch:0,exposed:0,zones:[]})
 // It has seen this before. It waits.
 Object.assign(s.host,{wind:0,rush:0,zones:[],preview:null,double:false,cd:strip+.5})
 g.audio('upgrade',.6,1.1);g.talk=0;g.heal(15)
}
function retire(g,s){
 const {host,x,z,y}=s
 hush(g)
 Object.assign(s,{mode:'out',leap:null,y:floorAt(g.room,x,z,0,y+.1),ghost:true,wind:0,hit:0,zones:[],outAt:g.time})
 Object.assign(host,still,{y:floorAt(g.room,host.x,host.z,0,host.y+.05),zones:[],hyped:0,ghost:true,final:0,cycle:0,breaks:0})
 g.foes=[host];g.boss=host
 boom(g,{x,y,z},{y:.5,size:1.5,ring:false,hot:0xffd447});confetti(g,{x,y,z},26,{y:.6,colors:[0xffd447,0xfff0b0,0x1c1a24],up:4})
 say(g,'s-out',true)
 // The hat goes first.
 g.fx.push({icon:'red8',x,y:y+1.05,z,vx:.7,vz:0,vy:4.4,size:.62,life:1.5,ttl:1.5});g.burst({x,z},'red7',12,y+.7)
 g.heal(30);g.audio('blam',.8,.9);g.shake=.05;g.hitstop=.05
 g.pop('SASSON IS OUT   •   HE LEFT YOU A SNACK   +30 HP',1.9)
}
// Some things deserve a closer look. How much, 0 to 1, and at whom.
const ease=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
export function closeup(g){
 const s=g.sasson,e=s?.host
 if(!s||g.result)return
 if(s.mode==='entrance')return s.t<cue.reveal?null:{at:s,tall:2.5,n:min(ease((s.t-cue.reveal-.1)/.5),ease((cue.fight-.05-s.t)/.4))}
 if(s.mode==='strip')return {at:s,tall:1.95,n:min(ease(s.t/.4),ease((strip-s.t)/.35))}
 if(e.ghost&&s.mode==='out')return {at:e,tall:2.3,n:min(ease((e.final-upgrade.cape)/.4),ease((upgrade.ready-e.final)/.45))}
}
// Act three. The cape flies over, and it fits. True while it is dressing.
export function dressing(g,e,dt){
 if(!e.ghost||e.final===undefined)return false
 const was=e.final,s=g.sasson,at=t=>was<t&&e.final>=t
 e.final+=dt
 if(at(upgrade.cape)){
  const t=upgrade.on-upgrade.cape
  g.fx.push({cape:true,x:s.x,y:s.y+.5,z:s.z,vx:(e.x-s.x)/t,vz:(e.z-s.z)/t,vy:(e.y+.7-s.y)/t+2.5*t,size:1.5,life:t,ttl:t});g.audio('whiff',.8,.6)
 }
 if(at(upgrade.on)){
  e.caped=true;fury(g,e);zap(g,e,{y:1.3,size:3.2,n:6});boom(g,{x:e.x,y:e.y,z:e.z-.2},{y:1,size:2.6,hot:0xffa030});embers(g,e,40,{wide:1.3,tall:2,rise:2.6,color:0xff7a2e})
  say(g,'cape',true);g.audio('royal',.95,.7);g.audio('blam',.8,.6);g.shake=.1
  // Fresh crates. Facilities takes this very seriously.
  for(const b of g.room.blocks)if(!b.hp&&!b.drop&&!g.tune.noCover&&range(b,g.p)>1.6&&range(b,e)>1.4)b.hp=3
  g.pop('FINAL FORM',1.5)
 }
 if(was>=upgrade.on||e.final>=upgrade.on)e.hp=max(e.hp,round(e.max*(acts.cover+(acts.last-acts.cover)*min(1,(e.final-upgrade.on)/1.1))))
 if(e.final<upgrade.ready)return true
 // None of this is on the clock.
 g.began+=upgrade.ready;Object.assign(e,{ghost:false,enraged:true,cd:1.1});say(g,'final',true)
 if(g.story){g.cutIn=true;g.popTime=0;g.audio('upgrade',.56,.85)}
 return true
}
