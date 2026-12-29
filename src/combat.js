import {isJam,soundcheck,downbeat} from './jam.js'
import {react} from './banter.js'
import {footwork,charge,readMovement} from './footwork.js'
import {toss,alignedDisc,reflect,fly} from './frisbee.js'
import {tour,moveNames} from './lore.js'
const {min,max,abs,PI,sin,cos,hypot,floor,atan2,round,random}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const delta=a=>atan2(sin(a),cos(a))
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const clamp=(x,a,b)=>max(a,min(b,x))
const point=(p,a,d)=>({x:p.x+sin(a)*d,z:p.z-cos(a)*d})
function move(o,x,z,limit=4.18){
 o.x=clamp(o.x+x,-limit,limit);o.z=clamp(o.z+z,-limit,limit)
}
export function inside(zone,p){
 if(zone.r)return dist(zone,p)<zone.r
 let dx=p.x-zone.x,dz=p.z-zone.z
 return abs(dx*cos(zone.a)+dz*sin(zone.a))<zone.w*.5&&abs(dx*sin(zone.a)-dz*cos(zone.a))<zone.d*.5
}

export class Run{
 constructor(level,events){
  const data=tour[level],hp=880+level*62
  if(!data)throw Error('Unknown arena')
  Object.assign(this,{level,events,data,said:new Set(),talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:0,hp:100,shield:0,protection:0,ouch:0,
   roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,rush:0,dash:0,charge:0,parries:0,
   gun:0,cap:24,ammo:24,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,
   fx:[],shots:[],zones:[],queued:[],traces:[],popTime:0,p:{x:0,z:2.92,a:0,pitch:0},
   boss:{type:data.id,x:0,z:-.48,hp,max:hp,stride:0,speed:0,anim:0,hit:0,dir:1,
    cd:1.65,cycle:0,wind:0,rush:0,recover:0,enraged:false,turn:1,route:null,exposed:0,change:0,reserve:false,muzzle:0,release:0,pulse:0,week:1,move:''}})
 }
 audio(...a){this.events.play(...a)}
 later(t,fn){this.queued.push({t,fn})}
 pop(text,duration=.9){this.banner=text;this.popTime=duration}
 burst(o,icon,n=8,y=.82,color=0xffffff){
  for(let i=0;i<n;i++){
   let a=random()*PI*2,v=.5+random()*1.5,ttl=(icon?.54:.17)+random()*.2
   this.fx.push({x:o.x,y,z:o.z,vx:sin(a)*v,vz:cos(a)*v,vy:random()*2.7-.4,icon,size:icon?.27:.14,color,life:ttl,ttl})
  }
 }
 word(o,word,size=.77){
  const a=angle(this.p,o),ttl=.47
  this.fx.push({...point(o,a+PI*.5,(this.rounds%2?1:-1)*.52),y:1.19,vy:.76,word,size,ttl,life:ttl})
 }
 finish(won){
  this.talk=0;this.cutIn=0;this.result=won?'win':'lose';this.endTime=this.time;this.slow=won?1.04:.63
  this.queued=[];this.shots=[];this.zones=[];this.boss.wind=0;this.popTime=0
  this.audio(won?'blam':'hurt',1,.8)
  if(won){
   this.burst(this.boss,this.data.icon,22,1.03);this.burst(this.boss,null,28)
   this.shake=.073
  }else this.ouch=.6
 }
 hurt(n,crit=false){
  if(this.result)return
  const e=this.boss
  e.hp=max(0,e.hp-n);e.hit=.066;this.hit=.085
  if(this.gun||crit||this.rounds%3===1)this.word(e,crit?'POW!':'−'+n)
  this.burst({x:e.x+.26*(random()-.5),z:e.z},null,3,.65+.48*random())
  if(!e.hp)return this.finish(true)
  if(!e.enraged&&e.hp<=e.max*.5){
   e.enraged=true;this.talk=0;this.cutIn=2.28;this.popTime=0;this.audio('upgrade',.56,.85)
   this.burst(e,this.data.icon,7);this.events.song(1)
  }
 }
 damage(n,freeze=false){
  if(this.protection>0||this.result)return
  if(this.shield||this.rush){
   this.parries++;this.pop('COUNTER!  +45 DAMAGE');this.protection=.35;this.hurt(45,true)
   this.audio('upgrade',.48,1.7);return
  }
  this.ouch=.29;this.shake=.061;this.audio('hurt');this.hp=max(0,this.hp-n);this.protection=.62
  if(freeze){this.stuck=.77;this.pop('DETAINED  •  KEEP FIRING')}
  if(!this.hp)this.finish(false)
 }
 ability(){
  if(this.result||this.shield||this.cutIn)return
  if(this.charge<10){this.pop('Keep shooting to charge your shield');return}
  this.charge=0;this.shield=2.25;this.stuck=0;this.audio('upgrade',.52,1.3)
  const clear=this.shots.filter(s=>!s.disc)
  this.shots=this.shots.filter(s=>s.disc)
  for(const s of clear)this.burst(s,null,3,s.y)
  if(clear.length)this.hurt(min(65,clear.length*12),true)
  if(!this.result){
   this.pop('REPLY ALL  •  SHIELD UP')
   for(const s of this.shots)if(!s.reflected)reflect(this,s)
  }
 }
 refill(){
  if(!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap){this.reload=1.04;this.audio('rack',.78,1.07)}
 }
 swap(){
  if(this.result||this.cutIn)return
  this.swapAt=this.time;this.gun=1-this.gun;this.fire=max(this.fire,.19);this.audio('toast',.48,1.3)
  this.pop(this.gun?'PANINI  •  GET CLOSE':'CC-9000  •  FULL AUTO')
 }
 onTarget(){
  const {p,boss:e}=this,d=dist(p,e)
  const h=Math.tan(p.pitch)*d
  return abs(delta(angle(p,e)-p.a))<atan2(this.gun?.79:.49,d)+.012&&h<.81&&h>-.85
 }
 shoot(){
  if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return
  const {p,boss:e,gun}=this,d=dist(p,e),hit=this.onTarget(),disc=alignedDisc(this)
  let cost=gun?3:1
  if(this.ammo<cost)return this.refill()
  this.ammo-=cost;this.rounds++;this.shotAt=this.time
  this.recoil=1;this.shake=gun?.045:.014;this.fire=gun?.46:.134
  this.audio(gun?'toast':'pew',gun?.7:.39,.98+random()*.075)
  for(let i=0;i<(gun?6:1);i++){
   let a=p.a+(gun?.24:.025)*(random()-.5),range=disc?dist(p,disc):hit?d:9
   this.traces.push({...point(p,a,range),y:.865+range*(Math.tan(p.pitch)+(random()-.5)*(gun?.13:.046)),color:gun?0xffc153:0x64f6ff})
  }
  if(disc)reflect(this,disc)
  else if(hit){
   const close=d<3.05,crit=Math.tan(p.pitch)*d>.28
   let n=gun?(close?42:d<4.6?30:19):9
   if(e.exposed)n*=1.65
   else if(e.recover>.05)n*=1.32
   this.hurt(round(n*(crit?1.4:1)),crit)
   if(!this.shield&&this.charge<10){
    this.charge=min(10,this.charge+cost*.5)
    if(this.charge===10)this.audio('upgrade',.28,1.4)
   }
  }
  if(this.ammo<cost)this.refill()
 }

 // Freeze the target when a warning appears. The floor preview and hit test share geometry.
 windup(){
  let {p,boss:e,data}=this,a=angle(e,p)
  const index=e.cycle++,hot=e.enraged
  let id=data.moves[index%4]
  this.talk=0;e.delegate=null;e.route=null
  if(e.reserve)id=index%2?'sweep':'burst'
  if(data.id==='yariv'&&(id==='handover'||hot&&index%2===0)){
   const callback=tour[(index+(hot?2:0))%8]
   id=callback.moves[0];e.delegate=callback.id;this.pop(callback.id.toUpperCase()+'  •  DELEGATED',1.18)
  }
  e.move=id;e.label=moveNames[id];e.wind=e.delay=(hot?.87:1.12)+(this.level===0?.19:0)
  if(e.reserve)e.wind=e.delay=hot?.78:1.01
  e.aim=a;e.target={x:p.x,z:p.z};e.speed=0
  if(isJam(id)){soundcheck(this);return}
  const zone=(x,z,r)=>this.zones.push({x,z,r})
  const lane=(a,w,offset=0)=>this.zones.push({x:p.x+cos(a)*offset,z:p.z+sin(a)*offset,w,d:28,a})
  switch(id){
   case 'stamp':case 'sync':case 'hatch':case 'pto':
    zone(p.x,p.z,id==='stamp'?1.86:1.5)
    if(hot||id!=='stamp')for(let i of [-1,1]){
     let o=point(p,a+(id==='pto'?1.57:.71)*i,2.52);zone(o.x,o.z,1.04)
    }break
   case 'scan':case 'carpet':case 'clinch':case 'upgrade':case 'smash':
    lane(a,id==='carpet'?2.52:1.53);break
   case 'cross':lane(a,1.24);lane(a+1.57,1.24);break
  }
  this.audio('rack',.43,hot?1.56:1.34)
  this.audio('warn',.1,hot?1.2:1)
 }
 launch(origin,a,icon,speed=3.55,properties={}){
  this.shots.push({x:origin.x,z:origin.z,icon,vx:sin(a)*speed,vz:-cos(a)*speed,y:.78,age:0,damage:13,bounce:0,...properties})
 }
 attack(){
  let {p,boss:e,zones}=this,id=e.move,a=e.aim,hot=e.enraged
  if(isJam(id)){downbeat(this);return}
  const before=this.hp
  let delay=zones.length?.14:min(1.42,dist(e,e.target)/3.65+.14)
  if(e.reserve)delay=.78
  if(['clinch','smash','upgrade'].includes(id))delay=.51
  this.later(delay,()=>react(this,id,this.hp<before))
  e.anim=.69;e.recover=.61;e.cd=(hot?1.52:1.87)-this.level*.022
  e.route=null
  let fan=(count,icon,spread=.29,speed=3.6,options={},offset=0)=>{for(let i=0;i<count;i++)
   this.launch(e,a+offset+(i-(count-1)/2)*spread,icon,speed,options)}
  let repeat=(n,delay,fn)=>{fn(0);for(let i=1;i<n;i++)this.later(delay*i,()=>fn(i))}
  let rushing=['clinch','upgrade','smash'].includes(id)
  if(rushing){
   e.path=zones[0]
   e.rush=.49;e.drive=dist(e.target,e)+.72;e.fromX=e.x;e.fromZ=e.z;e.recover=.98;e.cd=2.01
  }else if(zones.length){
   for(let z of zones){
    z.life=z.ttl=id==='stamp'?.8:.44;z.impact=true;this.fx.push(z)
    if(z.r)this.burst(z,this.data.icon,8,.24)
   }
   if(zones.some(z=>inside(z,p))){
    const hp=this.hp
    this.damage(id==='stamp'?22:20,['scan','cross'].includes(id))
    if(id==='stamp'&&this.hp<hp){this.denied=.57;this.hitstop=.05}
   }
   if(this.result)return
  }
  this.zones=[]
  if(id==='stamp')this.audio('royal',.94,.97)
  else if(zones.length)this.audio('blam',.62,rushing?.87:1.22)
  else if(!e.reserve&&!['ruler','discs','return'].includes(id))this.audio('toast',.57,1.22)
  switch(id){
   case 'stamp':if(hot)fan(2,'gag3',.95,2.96);break
   case 'saucers':fan(hot?5:3,'gag3',.34,3.05);break
   case 'soda':repeat(5,.14,i=>fan(1,4,0,3.91,{},(i-2)*e.turn*.17));break
   case 'ruler':case 'discs':case 'return':{
    const count=id==='return'?3:id==='discs'||hot?2:1
    e.recover=.62+(count-1)*.32;e.cd+=.28*(count-1)
    repeat(count,.34,i=>toss(this,i))
    break
   }
   case 'burst':case 'sweep':{
    const count=id==='burst'?3:5
    e.recover=count*.135+.38;e.cd+=.19
    // Muzzle is on the viewer's right. Every tracer starts at the barrel
    // and crosses a preselected spot, so strafing really breaks his aim.
    const muzzle=point(point(e,a,.17),a-PI/2,.54)
    repeat(count,.135,i=>{
     const end=point(e.target,a+PI/2,(i-(count-1)*.5)*(id==='burst'?.16:.62)*e.turn)
     e.muzzle=.078
     this.launch(muzzle,angle(muzzle,end),null,8.9,{tracer:true,y:1.02,damage:12})
     this.audio('pew',.27,1.33+.06*(i%2))
    })
    break
   }
   case 'bread':fan(hot?5:3,'gag5',.46,4.15);break
   case 'combo':repeat(3,.28,i=>this.launch(e,angle(e,p),11,4.07+i*.48));break
   case 'hatch':for(let z of zones)this.later(.42,()=>this.launch(z,angle(z,p),'gag0',2.64));break
   case 'eggs':case 'prompt':fan(5,2,.33,3.07,{hatch:.79});break
   case 'steak':case 'audit':repeat(3,.26,i=>fan(3,i===2?'gag6':5,.48,3.94,{freeze:true},.17*i*e.turn));break
   case 'carpet':fan(2,'gag4',1.19,3.27);break
   case 'fizz':repeat(3,.25,i=>fan(5,9,.32,3.26+i*.4,{},(i%2)*.18));break
   case 'serve':case 'rally':repeat(id==='serve'?2:3,.29,i=>fan(hot?4:3,'gag8',.56,4.25,{bounce:2},i*.23));break
   case 'sync':fan(4,'gag7',.57,3.6,{bounce:1});break
   case 'pto':repeat(3,.31,i=>fan(5,8,.33,3.9,{},.23*i));break
  }
 }

 think(dt){
  const e=this.boss
  if(e.wind>0){e.wind=max(0,e.wind-dt);if(!e.wind)this.attack();return}
  if(e.rush>0){charge(this,dt);return}
  if(e.change>0){
   const prev=e.change
   e.change=max(0,e.change-dt)
   if(prev>.49&&e.change<=.49){
    e.reserve=!e.reserve;e.week++
    this.burst(e,null,21,.88,e.reserve?0xf3ed8d:0x50ffff)
    this.audio('rack',.92,e.reserve?.83:1.25)
    this.pop(e.reserve?'MILUIM  •  CAMERA OFF, M16 ON':'BACK IN OFFICE  •  847 UNREAD',1.15)
   }
   return
  }
  if(e.type==='gal'&&e.cycle&&e.cycle%2===0&&e.switched!==e.cycle&&!e.recover){
   e.switched=e.cycle;e.change=1.26;e.cd=.54;e.speed=0;e.anim=0;e.route=null
   this.talk=0;this.audio('call');this.pop(e.reserve?'YARIV  •  CAN YOU COVER?':'INCOMING CALL  •  MILUIM',.72)
   return
  }
  e.cd-=dt
  if(e.cd<=0){this.windup();return}
  footwork(this,dt)
 }
 projectiles(dt){
  let newborn=[]
  this.shots=this.shots.filter(s=>{
   if(this.result||this.cutIn)return !this.result
   if(s.disc)return fly(this,s,dt)
   s.age+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt
   for(let i of ['x','z'])if(abs(s[i])>4.58){
    if(s.bounce-->0){s['v'+i]*=-1;s[i]=clamp(s[i],-4.55,4.55);this.audio('pew',.092,1.6)}
    else {if(s.tracer)this.burst(s,null,4,s.y,0xffb11a);return false}
   }
   if(s.hatch&&s.age>s.hatch){newborn.push(s);return false}
   if(dist(s,this.p)<(s.wave?.61:.34)){this.damage(s.damage,s.freeze);return false}
   return s.age<4.1&&!this.result
  })
  if(this.result)this.shots=[]
  else for(let s of newborn)this.launch(s,angle(s,this.p),'gag0',3.36)
 }
 step(dt,input){
  let {p,boss:e}=this
  if(this.hitstop>0){this.hitstop=max(0,this.hitstop-dt);return}
  if(this.cutIn){
   this.cutIn=max(0,this.cutIn-dt);input.mx=input.my=0;input.doDash=false
   if(!this.cutIn)this.protection=max(.54,this.protection)
   return
  }
  this.time+=dt
  for(let k of ['protection','dash','fire','shield','stuck','ouch','popTime','hit','rush','impact','denied','talk'])this[k]=max(0,this[k]-dt)
  for(let k of ['anim','recover','hit','exposed','muzzle','release','pulse'])e[k]=max(0,e[k]-dt)
  this.recoil*=Math.exp(-dt*16);this.shake*=Math.exp(-dt*11)
  this.fx=this.fx.filter(b=>{
   b.ttl-=dt
   if(b.vy!==undefined){b.y+=b.vy*dt;b.x+=(b.vx||0)*dt;b.z+=(b.vz||0)*dt;if(!b.word)b.vy-=dt*5}
   return b.ttl>0
  })
  if(this.result){
   if((this.slow-=dt)<=0&&!this.done){this.done=true;this.events.finish(this.result==='win')}
   return
  }
  if(this.reload){this.reload=max(0,this.reload-dt);if(!this.reload)this.ammo=this.cap}
  const x=clamp(input.x,-1,1),y=clamp(input.y,-1,1)
  const px=p.x,pz=p.z
  p.a+=(input.mx||0)+dt*(input.turn||0)*2.5
  p.pitch=clamp(p.pitch-(input.my||0),-.56,.56)
  input.mx=input.my=0
  if(input.doDash&&!this.dash){
   this.dash=1.42;this.rush=.24;this.stuck=0;this.audio('dash')
   this.dir=p.a+atan2(x||(!y?1:0),y)
  }
  input.doDash=false
  this.walk+=(min(1,hypot(x,y))-this.walk)*min(1,dt*11)
  this.bob+=dt*7.2*this.walk;this.roll+=(-.029*x-this.roll)*dt*10
  let speed=dt*(this.stuck?.49:2.68)/max(1,hypot(x,y))
  if(this.rush)move(p,dt*8.68*sin(this.dir),-dt*8.68*cos(this.dir))
  else move(p,(cos(p.a)*x+sin(p.a)*y)*speed,(sin(p.a)*x-cos(p.a)*y)*speed)
  move(p,dt*this.knockX,dt*this.knockZ)
  this.knockX*=Math.exp(-dt*9);this.knockZ*=Math.exp(-dt*9)
  // Resolve movement against the rival, preserving the player's view.
  const gap=1.78-dist(p,e)
  if(gap>0){
   const normal=angle(e,p)
   move(p,sin(normal)*gap,-cos(normal)*gap)
   if(dist(p,e)<1.775){p.x=px;p.z=pz}
  }
  readMovement(this,px,pz,dt)
  this.queued=this.queued.filter(q=>{if((q.t-=dt)<=0){q.fn();return false}return true})
  this.think(dt)
  if(this.result||this.cutIn||this.hitstop)return
  if(input.fire)this.shoot()
  if(!this.result&&!this.cutIn&&!this.hitstop)this.projectiles(dt)
 }
}
export {angle,delta,dist}
