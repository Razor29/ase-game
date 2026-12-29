import {jump,fall,startVault,vault} from './air.js'
import {floorAt} from './layout.js'
import {callJesse,stepJesse,settleJesse} from './jesse.js'
import {volleyPath} from './ballistics.js'
import {isJam,soundcheck,downbeat} from './jam.js'
import {react} from './banter.js'
import {footwork,charge,readMovement} from './footwork.js'
import {arena,slide,smash,supplies,facing,blocked} from './arena.js'
import {trickShot,sendBack,volley} from './volley.js'
import {toss,alignedDisc,reflect} from './frisbee.js'
import {tour,moveNames} from './lore.js'
const {min,max,abs,PI,sin,cos,hypot,floor,atan2,round,random}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const delta=a=>atan2(sin(a),cos(a))
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const clamp=(x,a,b)=>max(a,min(b,x))
const point=(p,a,d)=>({x:p.x+sin(a)*d,z:p.z-cos(a)*d})
export function inside(zone,p){
 if((p.y||0)>(zone.y||0)+(zone.id==='stamp'?5:zone.id==='scan'||zone.id==='cross'?1.23:.48))return false
 if(zone.r)return dist(zone,p)<zone.r
 let dx=p.x-zone.x,dz=p.z-zone.z
 return abs(dx*cos(zone.a)+dz*sin(zone.a))<zone.w*.5&&abs(dx*sin(zone.a)-dz*cos(zone.a))<zone.d*.5
}

export class Run{
 constructor(level,events){
  const data=tour[level],hp=880+level*62
  if(!data)throw Error('Unknown arena')
  Object.assign(this,{level,events,data,room:arena(data.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set(),talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:false,hp:100,shield:0,protection:0,ouch:0,
   roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,rush:0,dash:0,charge:0,parries:0,
   gun:0,cap:24,ammo:24,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,
   jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],zones:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:true,z:3.38,a:0,pitch:0},
   boss:{type:data.id,x:0,y:0,z:-.48,hp,max:hp,stride:0,speed:0,anim:0,hit:0,dir:1,
    cd:1.65,cycle:0,wind:0,rush:0,recover:0,enraged:false,turn:1,route:null,flinch:0,flinchLock:0,exposed:0,strike:0,change:0,reserve:false,muzzle:0,release:0,pulse:0,week:1,move:''}})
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
  this.fx.push({...point(o,a+PI*.5,(this.rounds%2?1:-1)*.52),y:1.19+(o.y||0),vy:.76,word,size,ttl,life:ttl})
 }
 finish(won){
  this.talk=0;this.cutIn=false;this.result=won?'win':'lose';this.endTime=this.time;this.slow=won?1.04:.63
  this.queued=[];this.shots=[];this.zones=[];this.boss.wind=0;this.popTime=0
  if(this.jesse)settleJesse(this.jesse)
  this.audio(won?'blam':'hurt',1,.8)
  if(won){
   this.burst(this.boss,this.data.icon,22,this.boss.y+1.03);this.burst(this.boss,null,28)
   this.hitstop=.064;this.shake=.073
  }else this.ouch=.6
 }
 hurt(n,crit=false){
  if(this.result)return
  const e=this.boss
  e.hp=max(0,e.hp-n);e.hit=.089;this.hit=.105
  this.streak++;this.streakTime=1.37
  this.bestStreak=max(this.bestStreak,this.streak)
  if(!e.flinchLock&&(this.streak===1||crit||n>=25||this.streak%4===0)){
   e.flinch=n>=30?.215:.123;e.flinchLock=.46
  }
  if(crit)this.crit=.17
  if(crit||n>=30){
   this.audio('clink',.24,crit?1.58:1.08)
   this.shake=max(this.shake,.04)
   this.hitstop=max(this.hitstop,crit?.031:.024)
  }else if(this.rounds%2)this.audio('clink',.12,1.17)
  const a=angle(e,this.p)
  const q=point(e,a,.25),h=clamp(this.p.y+.865+Math.tan(this.p.pitch)*dist(this.p,e),e.y+.37,e.y+1.5)
  this.fx.push({...q,y:h,life:.154,ttl:.154,star:true,size:n>25?.74:.38,crit})
  if(this.gun||crit||this.rounds%3===1||n>24)this.word(e,crit?'−'+n+'!':'−'+n,n>=30?.94:.76)
  this.burst({x:e.x+.26*(random()-.5),z:e.z},null,3,e.y+.65+.48*random())
  if(!e.hp)return this.finish(true)
  if(!e.enraged&&e.hp<=e.max*.5){
   e.enraged=true;e.takeOff=true;this.talk=0;this.cutIn=true;this.popTime=0;this.audio('upgrade',.56,.85)
   this.burst(e,this.data.icon,7)
  }
 }
 continueFight(){
  if(!this.cutIn||this.result)return
  this.cutIn=false
  this.press=this.jumpBuffer=0
  this.protection=max(.54,this.protection)
  if(this.data.id==='yariv')callJesse(this)
 }
 perfect(){
  if(this.focus||this.result)return
  this.perfects++;this.focus=.49;this.dash=.43
  this.hitstop=.047;this.ammo=this.cap;this.reload=0
  this.boss.exposed=max(this.boss.exposed,1.02)
  this.audio('parry',.48);this.pop('PERFECT!   •   FIRE NOW',.95)
 }
 damage(n,freeze=false,source=this.boss){
  if(this.protection>0||this.result)return
  if(this.shield||this.rush){
   this.parries++;this.pop('COUNTER!  +45 DAMAGE');this.protection=.35;this.hurt(45,true)
   if(this.rush)this.perfect();else this.audio('upgrade',.48,1.7);return
  }
  this.enemyBearing=angle(this.p,source)
  this.stinger=.49;this.hitScore=n;this.hitstop=.032
  this.knockX=-sin(this.enemyBearing)*2.34;this.knockZ=cos(this.enemyBearing)*2.34
  this.streak=0;this.ouch=.29;this.shake=.061;this.audio('hurt');this.hp=max(0,this.hp-n);this.protection=.62
  if(freeze){this.stuck=.77;this.pop('DETAINED  •  KEEP FIRING')}
  if(!this.hp)this.finish(false)
 }
 ability(){
  if(this.result||this.shield||this.cutIn)return
  if(this.charge<10){this.pop('Keep shooting to charge your shield');return}
  this.charge=0;this.shield=2.25;this.stuck=0;this.audio('upgrade',.52,1.3)
  const clear=this.shots.filter(s=>!s.disc&&!s.back)
  this.shots=this.shots.filter(s=>s.disc||s.back)
  for(const s of clear)this.burst(s,null,3,s.y)
  if(clear.length)this.hurt(min(65,clear.length*12),true)
  if(!this.result){
   this.pop('REPLY ALL  •  SHIELD UP')
   for(const s of this.shots)if(s.disc&&!s.reflected)reflect(this,s)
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
  const h=p.y-e.y+Math.tan(p.pitch)*d
  const obstacle=facing(this)
  if(obstacle&&obstacle.range<d)return false
  return abs(delta(angle(p,e)-p.a))<atan2(this.gun?.79:.49,d)+.012&&h<.81&&h>-.85
 }
 look(input){
  this.p.a+=input.mx||0
  this.p.pitch=clamp(this.p.pitch-(input.my||0),-1.27,1.17)
  input.mx=input.my=0
 }
 trigger(input){
  if(this.result||this.cutIn)return
  if(input)this.look(input)
  this.introTime=0;this.press=.145;this.shoot()
 }
 shoot(){
  if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return
  const {p,boss:e,gun}=this,d=dist(p,e),disc=alignedDisc(this),target=trickShot(this)
  let cost=gun?3:1
  if(this.ammo<cost)return this.refill()
  this.press=0;this.ammo-=cost;this.rounds++;this.shotAt=this.time
  // A seven-hit string powers the next trigger pull. Missing the eighth
  // spends it too, so give the player an audible tell before it fires.
  const bolt=this.streak%8===7
  if(bolt){this.bolt=.276;this.audio('blam',.47,1.49)}
  this.recoil=1;this.shake=gun?.045:.014;this.fire=(gun?.445:.129)*(this.boost?.63:1)
  const {landed,crit,hits,wall}=volleyPath(this,disc||target,bolt)
  this.audio(gun?'toast':'pew',gun?.7:.39,.98+random()*.075)
  for(const [box,count] of hits){
   const impact=box.solid?{...point(p,p.a,max(0,(facing(this)?.range??1)-.04)),y:p.y+.865+Math.tan(p.pitch)*(facing(this)?.range??1)}:point(box,angle(box,p),box.r+.13)
   smash(this,box,bolt?3:count,impact)
   if(this.result)return
  }
  if(disc)reflect(this,disc)
  else if(target)sendBack(this,target)
  else if(landed){
   let n=gun?landed*(d<3.05?8:d<4.6?6:5):9
   if(e.exposed)n*=1.65
   else if(e.recover>.05)n*=1.32
   n*=this.high?2:!p.grounded?1.5:1
   const damage=round(n*(crit?1.4:1))+(bolt?24:0)
   this.hurt(damage,crit||bolt)
   if(!this.result&&!this.cutIn){
    if(this.streak%8===7)this.audio('clink',.38,1.72)
    if(bolt){
     this.burst(e,null,13,e.y+1.2,0xf878ff)
     this.shake=.069;this.hitstop=.047
     this.pop('8 HITS   •   POWER SHOT',.6)
    }
   }
   if(!this.shield&&this.charge<10){
    this.charge=min(10,this.charge+cost*.5)
    if(this.charge===10)this.audio('upgrade',.28,1.4)
   }
  }
  if(!landed&&!disc&&!target)this.streak=0
  if(wall&&!landed)this.burst(wall,null,3,wall.y,gun?0xff8a28:0x42eeff)
  if(this.ammo<cost)this.refill()
 }

 // Freeze the target when a warning appears. The floor preview and hit test share geometry.
 windup(){
  let {p,boss:e,data}=this,a=angle(e,p)
  const index=e.cycle++,hot=e.enraged
  let id=data.moves[index%4]
  this.talk=0;e.delegate=null;e.route=null
  if(e.reserve)id=index%2?'sweep':'burst'
  else if(data.id==='gal'&&index%8===5)id='soda'
  if(data.id==='yariv'&&(id==='handover'||hot&&index%2===0)){
   const callback=tour[(index+(hot?2:0))%8]
   id=callback.moves[0];e.delegate=callback.id;this.pop(callback.id.toUpperCase()+'  •  DELEGATED',1.18)
  }
  e.move=id;e.label=moveNames[id];e.wind=e.delay=(hot?.87:1.12)+(this.level===0?.19:0)
  if(e.reserve)e.wind=e.delay=hot?.78:1.01
  e.aim=a;e.target={x:p.x,z:p.z,y:floorAt(this.room,p.x,p.z,.29,p.y+.02)};e.speed=0;e.echo=null;e.strike=0
  if(isJam(id)){soundcheck(this);return}
  const zone=(x,z,r)=>this.zones.push({y:e.target.y,x:clamp(x,-this.room.x,this.room.x),z:clamp(z,-this.room.z,this.room.z),r,id})
  const lane=(a,w,offset=0)=>this.zones.push({y:e.target.y,x:p.x+cos(a)*offset,z:p.z+sin(a)*offset,w,d:43,a,id})
  switch(id){
   case 'stamp':case 'sync':case 'hatch':case 'replyAll':
    zone(p.x,p.z,id==='stamp'?1.86:1.5)
    if(hot||id!=='stamp')for(let i of [-1,1]){
     let o=point(p,a+(id==='replyAll'?1.57:.71)*i,2.52);zone(o.x,o.z,1.04)
    }break
   case 'scan':case 'carpet':case 'clinch':case 'upgrade':case 'smash':
    lane(a,id==='carpet'?2.52:1.53);break
   case 'cross':lane(a,1.24);lane(a+1.57,1.24);break
  }
  this.audio('rack',.43,hot?1.56:1.34)
  this.audio('warn',.1,hot?1.2:1)
 }
 launch(origin,a,icon,speed=3.55,properties={}){
  const base=origin.y??this.boss.y,aim=this.boss.target
  const distance=aim?dist(aim,origin):0
  speed*=clamp(1+(distance-5)*.103,1,2.42)
  this.shots.push({x:origin.x,z:origin.z,icon,vx:sin(a)*speed,vz:-cos(a)*speed,age:0,damage:13,bounce:0,...properties,
   y:base+(properties.y??.78),base,lift:(aim?.y??0)-base,travel:max(.125,distance/speed)})
 }
 attack(){
  let {p,boss:e,zones}=this,id=e.move,a=e.aim,hot=e.enraged
  if(isJam(id)){downbeat(this);return}
  const before=this.hp
  let delay=zones.length?.14:min(1.42,dist(e,e.target)/3.65+.14)
  if(e.reserve)delay=.78
  if(['clinch','smash','upgrade'].includes(id))delay=.51
  this.later(delay,()=>react(this,id,this.hp<before))
  e.anim=.77;e.strike=.23;e.recover=.61;e.cd=(hot?1.52:1.87)-this.level*.022
  e.route=null
  let fan=(count,icon,spread=.29,speed=3.6,options={},offset=0)=>{for(let i=0;i<count;i++)
   this.launch(e,a+offset+(i-(count-1)/2)*spread,icon,speed,options)}
  let repeat=(n,delay,fn)=>{fn(0);for(let i=1;i<n;i++)this.later(delay*i,()=>fn(i))}
  let rushing=!e.perch&&['clinch','upgrade','smash'].includes(id)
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
    if(id==='stamp'&&this.hp<hp){this.denied=.57;this.paperStamp=false;this.hitstop=.05}
   }
   if(this.result)return
  }
  this.zones=[]
  if(id==='stamp')this.audio('royal',.94,.97)
  else if(zones.length)this.audio('blam',.62,rushing?.87:1.22)
  else if(!e.reserve&&!['ruler','discs','return'].includes(id))this.audio('toast',.57,1.22)
  switch(id){
   case 'stamp':if(hot)fan(2,'gag3',.95,2.96);break
   case 'saucers':
    for(let i of (hot?[-2,-1,0,1,2]:[-1,0,1]))this.launch(e,a+i*.54,'gag3',3.41,{swing:-.64*i,bearing:a+i*.54,speed:3.41})
    break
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
   case 'bread':
    fan(3,'gag5',.53,3.4)
    this.later(.32,()=>{e.strike=.21;fan(hot?4:2,11,.48,4.15);this.audio('blam',.41,1.25)})
    break
   case 'combo':
    e.recover=1.17
    repeat(3,.32,i=>{
     e.strike=.22;this.audio('blam',.3,.95+.21*i)
     const glove=point(e,a+PI*.5,i%2?.4:-.4)
     this.launch(glove,angle(glove,e.target),11,4.16+i*.62,{damage:i===2?21:12})
    })
    break
   case 'hatch':
    for(let z of zones)this.later(.41,()=>{
     this.audio('chirp',.15,1.4);this.launch(z,angle(z,p),'gag0',2.87)
    })
    this.launch(e,a,2,2.86,{hatch:.93});break
   case 'eggs':case 'prompt':
    fan(5,2,.39,3.26,{hatch:id==='eggs'?1.07:.78})
    this.audio('chirp',.33,1.22);break
   case 'scan':case 'cross':
    this.audio('scan',.37)
    if(hot)this.later(.22,()=>fan(3,5,.69,3.38,{freeze:true}))
    break
   case 'papers':{
    // Deal from the scanner towards the original warning position. The
    // spacing stays dodgeable up close and on the far side of the room.
    const hand={x:e.x+.37*cos(a)+.18*sin(a),z:e.z+.37*sin(a)-.18*cos(a),y:e.y}
    const center=angle(hand,e.target),distance=max(2,dist(hand,e.target))
    const copies=hot?[0,1,-1,2,-2]:[0,1,-1]
    e.recover=hot?1.16:.94
    repeat(copies.length,.145,i=>{
     const side=copies[i]*e.turn
     e.strike=.12
     this.audio('rack',.38,1.22+i*.135)
     if(!i)this.audio('royal',.39,1.32)
     this.launch(hand,center+atan2(side*1.66,distance),'certificate',hot?4.05:3.57,
      {paper:true,copy:side,y:.91,damage:15})
    })
    break
   }
   case 'steak':
    e.recover=.99
    repeat(3,.26,i=>{
     this.audio('scan',.22,1+.18*i);e.strike=.22
     fan(3,i===2?'gag6':5,.48,3.94,{freeze:true},.17*i*e.turn)
    });break
   case 'carpet':this.audio('bottle',.83);fan(2,'gag4',1.19,3.27);break
   case 'fizz':
    this.audio('bottle',1.02,1.08);e.recover=1.16
    repeat(6,.127,i=>{
     e.strike=.24
     this.audio('bottle',.38,1.74-i*.12)
     fan(2,9,.82,4.6-i*.12,{gold:true,phase:i},e.turn*(i-2.5)*.207)
    });break
   case 'serve':case 'rally':{
    const sets=id==='serve'?2:3
    e.recover=.42*sets+.24
    repeat(sets,.375,i=>{
     e.strike=.265;this.audio('ping',.54,1+i*.12)
     fan(i===0?1:3,'ball',.6,4.94,{bounce:2,ball:true},i?.21*e.turn:0)
    })
    break
   }
   case 'sync':fan(5,'meeting',.54,3.75,{bounce:1});this.audio('call');break
   case 'replyAll':
    repeat(3,.31,i=>{
     this.audio('chirp',.2,1.08+.2*i)
     fan(5,'envelope',.33,3.9,{},.23*i*e.turn)
    });break
  }
 }

 think(dt){
  const e=this.boss
  if(e.takeOff&&e.summon>0){
   e.summon=max(0,e.summon-dt)
   if(e.flight)vault(this,dt)
   return
  }
  if(e.takeOff){e.takeOff=false;startVault(this,true)}
  // A raised aisle can separate two fighters even a few metres apart.
  // Wait out the current attack, then find a new line of sight.
  const behindWall=!e.flight&&!e.perch&&blocked(this.room,e,this.p)?.block.solid
  e.obscured=behindWall?(e.obscured||0)+dt:0
  if(!e.perch&&!e.flight&&!e.wind&&!e.rush&&!e.change&&!e.recover&&!this.queued.length&&(dist(this.p,e)>11.75||e.obscured>1.9)){
   startVault(this,false)
  }
  if(e.flight){vault(this,dt);return}
  if(e.perch&&e.move&&!e.wind&&!e.recover&&e.cd<.54&&!this.queued.length){
   e.perch=false;startVault(this,false);if(e.flight)return
  }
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
  if(!e.perch)footwork(this,dt)
 }
 projectiles(dt){volley(this,dt)}
 step(dt,input){
  let {p,boss:e}=this
  if(this.cutIn)return
  if(input.doJump){if(!this.result)this.jumpBuffer=.16;input.doJump=false}
  if(this.introTime){
   if(input.mx||input.my||input.fire||input.x||input.y||input.turn||input.doDash||this.jumpBuffer||this.rounds)this.introTime=0
   else{this.introTime=max(0,this.introTime-dt);return}
  }
  // Hit stop freezes combat, never the mouse. Don't turn a flick into
  // a sudden camera jump when the impact animation finishes.
  if(!this.result)this.look(input)
  if(this.hitstop>0){this.hitstop=max(0,this.hitstop-dt);return}
  if(this.focus&&!this.result){
   this.focus=max(0,this.focus-dt)
   dt*=.35+.65*(1-this.focus/.49)**2
  }
  this.time+=dt
  this.streakTime=max(0,this.streakTime-dt)
  if(!this.streakTime)this.streak=0
  for(let k of ['protection','dash','fire','shield','stuck','ouch','popTime','hit','rush','impact','denied','talk','boost','crit','bolt','stinger','press'])this[k]=max(0,this[k]-dt)
  for(let k of ['anim','recover','hit','exposed','muzzle','release','pulse','strike','flinch','flinchLock'])e[k]=max(0,e[k]-dt)
  this.recoil*=Math.exp(-dt*16);this.shake*=Math.exp(-dt*11)
  this.fx=this.fx.filter(b=>{
   b.ttl-=dt
   if(b.vy!==undefined){b.y+=b.vy*dt;b.x+=(b.vx||0)*dt;b.z+=(b.vz||0)*dt;if(!b.word)b.vy-=dt*5}
   return b.ttl>0
  })
  if(this.result){
   if(this.jesse)stepJesse(this,dt)
   // A midair knockout must actually land on the floor below.
   if(e.flight){
    e.y=max(floorAt(this.room,e.x,e.z,0,e.y),e.y-7.5*dt)
   }
   if(this.result==='win'&&!this.landed&&this.slow<=.495){
    this.landed=true;this.burst(e,null,19,e.y+.23);this.audio('blam',.49,.69);this.shake=.048
   }
   if((this.slow-=dt)<=0&&!this.done){this.done=true;this.events.finish(this.result==='win')}
   return
  }
  if(this.reload){this.reload=max(0,this.reload-dt);if(!this.reload)this.ammo=this.cap}
  const x=clamp(input.x,-1,1),y=clamp(input.y,-1,1)
  const px=p.x,pz=p.z
  p.a+=dt*(input.turn||0)*2.5
  jump(this,dt)
  if(input.doDash&&!this.dash){
   this.dash=1.12;this.rush=.235;this.stuck=0;this.audio('dash')
   this.dir=p.a+atan2(x||(!y?1:0),y)
  }
  input.doDash=false
  this.walk+=(min(1,hypot(x,y))-this.walk)*min(1,dt*11)
  this.bob+=dt*7.65*this.walk;this.roll+=(-.029*x-this.roll)*dt*10
  let speed=dt*(this.stuck?.85:p.grounded?4.64:5.22)/max(1,hypot(x,y))
  if(this.rush)slide(this,p,dt*(9.9+9.35*this.rush/.235)*sin(this.dir),-dt*(9.9+9.35*this.rush/.235)*cos(this.dir))
  else slide(this,p,(cos(p.a)*x+sin(p.a)*y)*speed,(sin(p.a)*x-cos(p.a)*y)*speed)
  slide(this,p,dt*this.knockX,dt*this.knockZ)
  this.knockX*=Math.exp(-dt*9);this.knockZ*=Math.exp(-dt*9)
  // Resolve movement against the rival, preserving the player's view.
  const gap=1.78-dist(p,e)
  if(gap>0&&abs(p.y-e.y)<1.55){
   const normal=angle(e,p)
   const push=min(gap,dt*7.6)
   slide(this,p,sin(normal)*push,-cos(normal)*push)
   if(dist(p,e)<min(1.775,dist({x:px,z:pz},e))){p.x=px;p.z=pz}
  }
  if(this.result||this.cutIn)return
  fall(this,dt)
  supplies(this,dt)
  readMovement(this,px,pz,dt)
  this.queued=this.queued.filter(q=>{if((q.t-=dt)<=0){q.fn();return false}return true})
  this.think(dt)
  if(this.result||this.cutIn||this.hitstop)return
  if(input.fire||this.press)this.shoot()
  if(!this.result&&!this.cutIn&&!this.hitstop&&this.jesse)stepJesse(this,dt)
  if(!this.result&&!this.cutIn&&!this.hitstop)this.projectiles(dt)
 }
}
export {angle,delta,dist}
