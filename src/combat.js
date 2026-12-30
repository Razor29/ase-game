import {jump,fall,startVault,vault} from './air.js'
import {floorAt} from './layout.js'
import {callJesse,stepJesse,settleJesse} from './jesse.js'
import {secretWeapon,stepSasson,covered,dressing,deploy} from './sasson.js'
import {arrive,stepArrival} from './arrivals.js'
import {drift} from './sparks.js'
import {pop,wound,fury,downfall,thump,save,mood} from './flourish.js'
import {spill,tumble} from './cans.js'
import {ouch,curtain,treat} from './heel.js'
import {say,comment} from './voice.js'
import {strain,resting,calmDown,finisher} from './burnout.js'
import {volleyPath} from './ballistics.js'
import {isJam,soundcheck,downbeat} from './jam.js'
import {react} from './banter.js'
import {footwork,charge,readMovement} from './footwork.js'
import {arena,slide,smash,supplies,facing,blocked} from './arena.js'
import {trickShot,sendBack,volley,popShot,rockets} from './volley.js'
import {tune} from './tune.js'
import {flair,embarrass,cool} from './style.js'
import {Mailroom} from './inbox.js'
import {toss,alignedDisc,reflect} from './frisbee.js'
import {tour,roster,moveNames} from './lore.js'
const {min,max,abs,PI,sin,cos,hypot,floor,atan2,round,random}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const delta=a=>atan2(sin(a),cos(a))
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const clamp=(x,a,b)=>max(a,min(b,x))
// Bearings, relative to the aim, that each volley will leave on.
const lines={saucers:[{a:-.54},{a:0},{a:.54}],ruler:[{a:0}],discs:[{a:0}],return:[{a:0}],combo:[{a:0}],eggs:[-2,-1,0,1,2].map(i=>({a:i*.39})),
 prompt:[{a:-.44},{a:.44}],steak:[{a:-.44},{a:0},{a:.44}],serve:[{a:0}],rally:[{a:0}],papers:[{a:0}],
 riff:[{a:0}],solo:[{a:0}],tasks:[{a:-.36},{a:0},{a:.36}],paperJam:Array.from({length:11},(_,i)=>({a:(i/10-.5)*2.1})),hallucinate:[-3,-2,-1,0,1,2,3].map(i=>({a:i*.27}))}
// What A.M.I.R. plays once it owns a cape.
const encore=['redteam','tasks','context','hallucinate','overload','paperJam','redteam','copy']
const point=(p,a,d)=>({x:p.x+sin(a)*d,z:p.z-cos(a)*d})
export function inside(zone,p){
 if((p.y||0)>(zone.y||0)+(zone.id==='stamp'?5:zone.id==='scan'||zone.id==='cross'?1.23:.48))return false
 if(zone.r)return dist(zone,p)<zone.r
 let dx=p.x-zone.x,dz=p.z-zone.z
 return abs(dx*cos(zone.a)+dz*sin(zone.a))<zone.w*.5&&abs(dx*sin(zone.a)-dz*cos(zone.a))<zone.d*.5
}

export class Run{
 // opts.foes      ids of everyone in the ring. The arena belongs to the first.
 // opts.tune      numbers from tune.js
 // opts.story     pause for the punchline at half health
 // opts.carry     health, charge and points brought in from the last shift
 // opts.round     how far into the campaign this is. Later rounds have more health
 // opts.entrance  let them arrive before it starts
 constructor(level,events,opts={}){
  const data=roster[level]
  if(!data)throw Error('Unknown arena')
  const t=opts.tune||tune(),ids=opts.foes||[data.id]
  Object.assign(this,{level,events,data,tune:t,mode:opts.mode||'story',story:!opts.foes,room:arena(data.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set(),met:!!opts.met,wants:false,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:false,maxHP:t.maxHP,hp:t.maxHP,shield:0,protection:0,ouch:0,
   roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,sticky:0,rush:0,dash:0,charge:t.shieldStart,parries:0,grazes:0,hitsTaken:0,whiff:0,
   style:0,points:0,idle:0,promoted:0,rankUp:0,jumps:0,
   gun:t.onlyPanini?1:0,cap:t.cap,ammo:t.cap,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,
   jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],rockets:[],hazards:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:true,z:3.38,a:0,pitch:0}})
  if(t.noCover)for(const b of this.room.blocks)b.hp=0
  const spots=ids.length>1?[[-1.2,-.5],[1.2,-.7],[0,-2.4]]:[[0,-.48]]
  this.foes=ids.map((id,i)=>{
   const index=roster.findIndex(d=>d.id===id),hp=round((880+(opts.round??index)*62)*t.foeHP),[x,z]=spots[i]
   return {type:id,data:roster[index],index,slot:i,zones:[],preview:null,x,y:0,z,hp,max:hp,stride:0,speed:0,anim:0,hit:0,dir:1,
    cd:1.65*t.foeTime+i*.95,cycle:i*2,wind:0,rush:0,recover:0,enraged:false,turn:i%2?-1:1,route:null,flinch:0,flinchLock:0,heel:0,heelLock:0,exposed:0,strike:0,change:0,reserve:false,muzzle:0,release:0,pulse:0,week:1,move:''}
  })
  // Two of the same person: the second one is on the other half of the rota.
  if(ids.length>1&&ids[0]===ids[1]){
   if(ids[1]==='gal')Object.assign(this.foes[1],{reserve:true,switched:2})
   if(ids[1]==='daniel')this.foes[1].cycle=1
  }
  this.host=this.boss=this.foes[0]
  this.fetchIn=t.fetch
  Object.assign(this,opts.carry)
  this.hp=min(this.hp,this.maxHP)
  if(this.mode==='inbox')this.director=new Mailroom(this,opts.seed)
  else if(t.jesse)callJesse(this)
  this.began=0
  if(opts.entrance)arrive(this)
 }
 // Each boss owns the warnings on the floor. Outside its own turn, the boss
 // in focus answers for the pair.
 get zones(){return this.boss.zones}
 set zones(list){this.boss.zones=list}
 get living(){return this.foes.filter(e=>!e.downAt&&!e.ghost)}
 as(foe,fn){
  const was=this.boss
  this.boss=foe
  try{return fn()}finally{if(this.boss===foe)this.boss=was}
 }
 audio(...a){this.events.play(...a)}
 later(t,fn){
  const owner=this.boss
  this.queued.push({t,owner,fn:()=>this.as(owner,fn)})
 }
 pop(text,duration=.9){this.banner=text;this.popTime=duration}
 burst(o,icon,n=8,y=.82,color=0xffffff){
  if(!icon)return pop(this,o,n,y,color)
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
  this.talk=0;this.cutIn=false;this.result=won?'win':'lose';this.endTime=this.time-this.began;this.slow=.63
  this.queued=[];this.shots=[];this.hazards=[];this.popTime=0
  for(const e of this.foes){e.zones=[];e.wind=0;e.preview=null}
  if(this.jesse)settleJesse(this.jesse)
  // Sasson only works here. The result belongs to A.M.I.R.
  if(this.sasson)this.boss=this.sasson.host
  this.audio(won?'blam':'hurt',1,.8)
  if(this.boss.type==='amir')say(this,won?'limit':'lost',true)
  if(won){
   this.slow=(curtain[this.boss.type]||curtain.anyone).ends
   const icon=this.boss.data.icon
   this.burst(this.boss,icon,22,this.boss.y+1.03);downfall(this,this.boss)
   this.hitstop=.064;this.shake=.073
  }else this.ouch=.6
 }
 // One down, but the meeting goes on. Whoever is left covers the workload.
 fell(e){
  e.downAt=this.time||.0001;e.zones=[];e.wind=e.rush=e.change=0;e.preview=null
  this.queued=this.queued.filter(q=>q.owner!==e)
  flair(this,1,1000)
  if(e.type==='tal')spill(this,e,18,{y:2.6,tall:3.4,up:0,out:1.2,ttl:3.4})
  if(e.type==='yariv')this.audio('snap',.8)
  const left=this.living
  if(!left.length)return this.finish(true)
  this.shots=this.shots.filter(s=>s.owner!==e)
  this.burst(e,e.data.icon,18,e.y+1);downfall(this,e);this.audio('blam',.9,.8);this.shake=.06;this.hitstop=.05
  if(this.boss===e)this.boss=left[0]
  const next=left[0]
  if(!next.enraged){next.enraged=true;next.takeOff=true}
  this.pop(e.type.toUpperCase()+' IS OUT   •   '+next.type.toUpperCase()+' IS COVERING',1.5)
 }
 hurt(n,crit=false,e=this.boss){
  if(this.result||e.ghost||e.downAt||this.arrival||covered(this,e))return
  n=round(n)
  const dealt=min(n,e.hp)
  e.hp=max(0,e.hp-n);e.hit=.089;this.hit=.105
  flair(this,dealt*.0052+(crit?.1:0),dealt)
  if(this.tune.leech)this.heal(dealt*this.tune.leech)
  this.streak++;this.streakTime=1.37
  this.bestStreak=max(this.bestStreak,this.streak)
  if(!e.flinchLock&&(this.streak===1||crit||n>=25||this.streak%4===0)){
   e.flinch=n>=30?.215:.123;e.flinchLock=.46
   if(e.type==='amir'&&n>=25)comment(this,'hurt',14)
   if(e.type==='yariv'&&!e.heelLock&&e.hp)ouch(this,e,crit||n>=25)
   if(e.type==='tal'&&(crit||n>=25))spill(this,e,1,{y:1.1,up:3})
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
  wound(this,e,q,h,n,crit)
  if(secretWeapon(this,e,n))return
  if(!e.hp)return this.fell(e)
  if(!e.enraged&&e.hp<=e.max*.5){
   e.enraged=true;e.takeOff=true;this.talk=0
   if(e.type==='amir')say(this,'archive',true)
   this.burst(e,e.data.icon,7);fury(this,e)
   if(this.story){this.cutIn=true;this.popTime=0;this.audio('upgrade',.56,.85);return}
   // Outside the campaign nobody waits for the punchline.
   this.audio('upgrade',.56,.85);this.pop(e.data.enrage.toUpperCase(),1.6)
   if(e.type==='yariv'&&!this.jesse)this.as(e,()=>callJesse(this))
  }
  strain(this,e,dealt,crit)
 }
 heal(n){
  if(this.result||this.hp<=0)return
  this.hpBank=(this.hpBank||0)+n
  const whole=floor(this.hpBank)
  if(!whole)return
  this.hpBank-=whole;this.hp=min(this.maxHP,this.hp+whole)
 }
 continueFight(){
  if(!this.cutIn||this.result)return
  this.cutIn=false
  this.press=this.jumpBuffer=0
  this.protection=max(.54,this.protection)
  if(this.data.id==='yariv'&&!this.jesse)callJesse(this)
 }
 perfect(){
  if(this.focus||this.result)return
  this.perfects++;this.focus=.49;this.dash=min(this.dash,.43);flair(this,.75,250)
  this.hitstop=.047;this.ammo=this.cap;this.reload=0
  for(const e of this.living)e.exposed=max(e.exposed,1.02)
  save(this);this.audio('parry',.48);this.pop('PERFECT!   •   FIRE NOW',.95)
 }
 damage(n,freeze=false,source=this.boss){
  if(this.protection>0||this.result)return
  if(this.shield||this.rush){
   this.parries++;this.pop('COUNTER!  +45 DAMAGE');this.protection=.35;this.hurt(45*this.tune.power,true)
   if(this.rush)this.perfect();else this.audio('upgrade',.48,1.7);return
  }
  n=max(1,round(n*this.tune.hurt));this.hitsTaken++;embarrass(this)
  this.enemyBearing=angle(this.p,source)
  this.stinger=.49;this.hitScore=n;this.hitstop=.032
  this.knockX=-sin(this.enemyBearing)*2.34;this.knockZ=cos(this.enemyBearing)*2.34
  this.streak=0;this.ouch=.29;this.shake=.061;this.audio('hurt');this.hp=max(0,this.hp-n);this.protection=.62
  if(freeze){this.stuck=.77;this.pop('DETAINED  •  KEEP FIRING')}
  if(this.hp)return
  if(this.tune.revive>0){
   this.tune.revive--;this.hp=round(this.maxHP*.4);this.protection=1.9;this.stuck=0
   this.shots=this.shots.filter(s=>s.back||s.reflected)
   this.audio('upgrade',.8,.7);this.shake=.09
   this.fx.push({shock:true,x:this.p.x,z:this.p.z,y:this.p.y,life:.365,ttl:.365})
   this.pop('AUTO-REPLY   /   “I AM OUT OF THE OFFICE”',1.7);return
  }
  this.finish(false)
 }
 ability(){
  if(this.result||this.shield||this.cutIn)return
  if(this.charge<10){this.pop('Keep shooting to charge your shield');return}
  this.charge=0;this.shield=this.tune.shieldTime;this.stuck=0;this.audio('upgrade',.52,1.3)
  const clear=this.shots.filter(s=>!s.disc&&!s.back)
  this.shots=this.shots.filter(s=>s.disc||s.back)
  for(const s of clear){this.burst(s,null,3,s.y);if(s.mail)this.director.cleared(s)}
  if(clear.length)this.hurt(min(65,clear.length*12)*this.tune.power,true)
  if(!this.result){
   save(this,0x5fffb0,1.7);this.pop('REPLY ALL  •  SHIELD UP')
   for(const s of this.shots)if(s.disc&&!s.reflected)reflect(this,s)
  }
 }
 refill(){
  if(!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap){this.reload=this.tune.reload;this.audio('rack',.78,1.07)}
 }
 swap(){this.equip((this.gun+1)%3)}
 equip(gun){
  if(this.result||this.cutIn||gun===this.gun)return
  if(this.tune.onlyPanini){this.pop('CARBS ONLY');return}
  this.swapAt=this.time;this.gun=gun;this.fire=max(this.fire,.19);this.audio('toast',.48,1.3)
  this.pop(['CC-9000  •  FULL AUTO','PANINI  •  GET CLOSE','PDF-614  •  LEAD THE TARGET'][gun])
 }
 onTarget(){return !!this.targetFoe()}
 targetFoe(){
  const {p}=this,obstacle=facing(this),big=this.tune.size
  let best=null,near=Infinity
  for(const e of this.living){
   const d=dist(p,e),h=p.y-e.y+Math.tan(p.pitch)*d
   if(d>near||obstacle&&obstacle.range<d)continue
   if(abs(delta(angle(p,e)-p.a))<atan2((this.gun===1?.79:.49)*(e.small?1.04:big),d)+.012&&h<(e.small?.66:.81+1.75*(big-1))&&h>-.85){best=e;near=d}
  }
  return best
 }
 look(input){
  this.p.a+=input.mx||0
  this.p.pitch=clamp(this.p.pitch-(input.my||0),-1.27,1.17)
  input.mx=input.my=0
 }
 trigger(input){
  if(this.result||this.cutIn)return
  if(input)this.look(input)
  this.introTime=0;this.press=.145
  // The gun is still in its holster. A tap means get on with it.
  if(!this.arrival)this.shoot()
 }
 shoot(){
  if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return
  const {p,gun,tune:t}=this,disc=alignedDisc(this),target=trickShot(this)
  const cost=[1,3,8][gun]
  if(this.ammo<min(cost,this.cap))return this.refill()
  this.press=0;this.ammo=max(0,this.ammo-cost);this.rounds++;this.shotAt=this.time
  this.recoil=1;this.shake=[.014,.045,.06][gun];this.fire=[.129,.445,.74][gun]*(this.boost?.63:1)*t.rate
  if(gun===2&&!disc&&!target){
   // The whole deck, as one attachment. It has to travel, so aim ahead.
   this.audio('toast',.9,.62);this.audio('rack',.5,.8)
   const flat=cos(p.pitch),v=15.5
   this.rockets.push({x:p.x+sin(p.a)*.45,y:p.y+.8+Math.sin(p.pitch)*.45,z:p.z-cos(p.a)*.45,vx:sin(p.a)*flat*v,vy:sin(p.pitch)*v,vz:-cos(p.a)*flat*v,age:0,spin:random()*6})
   if(!this.ammo)this.refill()
   return
  }
  // A seven-hit string powers the next trigger pull. Missing the eighth
  // spends it too, so give the player an audible tell before it fires.
  const bolt=this.streak%t.bolt===t.bolt-1
  if(bolt){this.bolt=.276;this.audio('blam',.47,1.49)}
  const {foes,hits,wall,popped}=volleyPath(this,disc||target,bolt)
  this.audio(gun===1?'toast':'pew',gun===1?.7:.39,.98+random()*.075)
  for(const [box,count] of hits){
   const impact=box.solid?{...point(p,p.a,max(0,(facing(this)?.range??1)-.04)),y:p.y+.865+Math.tan(p.pitch)*(facing(this)?.range??1)}:point(box,angle(box,p),box.r+.13)
   smash(this,box,bolt?3:count,impact)
   if(this.result)return
  }
  if(disc)reflect(this,disc)
  else if(target)sendBack(this,target)
  for(const [s,count] of popped){
   s.hp-=bolt?3:count
   s.flash=.09
   if(s.hp<=0)popShot(this,s)
   else{this.audio('clink',.22,1.3);this.hit=.08}
   if(this.result)return
  }
  if(!disc&&!target)for(const [e,{landed,high}] of foes){
   const d=dist(p,e),crit=high>landed/2
   let n=gun===1?landed*(d<3.05?8:d<4.6?6:5)*t.panini:9
   if(e.exposed)n*=1.65
   else if(e.recover>.05)n*=1.32
   n*=this.high?2:!p.grounded?1.5:1
   const damage=round(n*t.power*(crit?1.4:1))+(bolt?round(24*t.power):0)
   this.boss=e
   this.hurt(damage,crit||bolt,e)
   if(this.result||this.cutIn)break
   if(this.streak%t.bolt===t.bolt-1)this.audio('clink',.38,1.72)
   if(bolt){
    this.burst(e,null,13,e.y+1.2,0xf878ff)
    this.shake=.069;this.hitstop=.047
    this.pop(t.bolt+' HITS   •   POWER SHOT',.6)
   }
   this.power(cost*.5)
  }
  if(!foes.size&&!disc&&!target&&!popped.size)this.streak=0
  if(wall&&!foes.size)this.burst(wall,null,3,wall.y,gun?0xff8a28:0x42eeff)
  if(this.ammo<cost)this.refill()
 }
 power(n){
  if(this.shield||this.charge>=10||this.result)return
  this.charge=min(10,this.charge+n*this.tune.charge)
  if(this.charge===10)this.audio('upgrade',.28,1.4)
 }

 // Marks on the floor freeze when they appear. Volleys follow you instead,
 // then lock (the aim lines flash white) a beat before they leave the hand.
 windup(){
  let {p,boss:e}=this,data=e.data,t=this.tune,a=angle(e,p)
  const index=e.cycle++,hot=e.enraged
  let id=e.caped?encore[index%encore.length]:data.moves[index%4]
  if(!(this.voiced>this.time))this.talk=0
  e.delegate=null;e.route=null;e.preview=null;e.locked=false
  if(e.reserve)id=index%2?'sweep':'burst'
  else if(e.type==='gal'&&index%8===5)id='soda'
  if(e.type==='yariv'&&(id==='handover'||hot&&index%2===0)){
   const callback=tour[(index+(hot?2:0))%8]
   id=callback.moves[0];e.delegate=callback.id;this.pop(callback.id.toUpperCase()+'  •  DELEGATED',1.18)
  }
  if(id==='copy'){
   // It has read everything anyone ever sent. It learned all the wrong things.
   const source=tour[(index*2+(hot?3:0))%9]
   id=source.moves[(index>>1)%source.moves.length]
   if(id==='handover')id='replyAll'
   e.delegate=source.id;this.pop('TRAINED ON '+source.id.toUpperCase(),1.1)
  }
  e.move=id;e.label=moveNames[id];e.wind=e.delay=((e.panic?.76:hot?.87:1.12)+(e.type==='gal'&&!e.reserve?.19:0))*t.foeTime
  if(e.reserve)e.wind=e.delay=(hot?.78:1.01)*t.foeTime
  e.aim=a;e.target={x:p.x,z:p.z,y:floorAt(this.room,p.x,p.z,.29,p.y+.02)};e.speed=0;e.echo=null;e.strike=0
  if(e.double){e.double=false;e.wind=e.delay*=.8;this.pop('DOUBLE-BOOKED!',.6)}
  if(isJam(id)){soundcheck(this);e.wind=e.delay*=t.foeTime;e.preview=lines[id]?.slice()||null;return}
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
   // Three lines, two gaps. You are standing in the wrong one.
   case 'context':for(const i of [-1,0,1])lane(a,1.32,i*2.5);if(e.panic)lane(a+1.57,1.1);break
   default:e.preview=lines[id]?.slice()||null
  }
  this.audio('rack',.43,hot?1.56:1.34)
  this.audio('warn',.1,hot?1.2:1)
  if(e.type==='amir')comment(this,e.delegate?'copy':id,e.delegate?16:0)
 }
 // Where you will be when it arrives, scaled by how hard they are trying.
 ahead(e,speed=5.4){
  const {p,room}=this,k=min(1.05,dist(p,e)/speed)*this.tune.lead*.6
  const x=clamp(p.x+clamp(this.pvx*k,-1.7,1.7),-room.x,room.x),z=clamp(p.z+clamp(this.pvz*k,-1.7,1.7),-room.z,room.z)
  return {x,z,y:floorAt(room,p.x,p.z,.29,p.y+.02)}
 }
 track(e){
  if(e.zones.length||e.locked)return
  if(e.wind>e.delay*.3){
   const {p}=this
   e.aim=angle(e,p);e.target={x:p.x,z:p.z,y:floorAt(this.room,p.x,p.z,.29,p.y+.02)}
   return
  }
  e.locked=true;e.target=this.ahead(e);e.aim=angle(e,e.target)
  this.audio('clink',.2,1.9)
 }
 launch(origin,a,icon,speed=3.55,properties={}){
  const e=this.boss,base=origin.y??e.y,aim=e.target
  const distance=aim?dist(aim,origin):0
  // Release at half pace so the throw reads, then get up to speed.
  speed*=clamp(1+(distance-5)*.068,1,1.72)*(properties.wave?1.24:properties.tracer?1.3:1.5)
  speed*=this.tune.shotSpeed
  if(properties.swing)properties.speed=speed
  const s={x:origin.x,z:origin.z,icon,vx:sin(a)*speed,vz:-cos(a)*speed,age:0,damage:13,bounce:0,...properties,owner:e,closest:9,
   y:base+(properties.y??.78),base,lift:(aim?.y??0)-base,travel:max(.125,distance/speed+(properties.tracer?0:.075))}
  s.bounce+=this.tune.bounce
  this.shots.push(s)
  return s
 }
 // Up, over the furniture and down on a marked spot.
 lob(origin,spot,icon,properties={}){
  const e=this.boss,d=dist(origin,spot),{room}=this
  const x=clamp(spot.x,-room.x,room.x),z=clamp(spot.z,-room.z,room.z),ty=floorAt(room,x,z)
  if(properties.falls)origin={x,z,y:4.6}
  const y=(origin.y??e.y)+1.05
  this.shots.push({lob:true,x:origin.x,z:origin.z,y,sx:origin.x,sz:origin.z,sy:y,tx:x,tz:z,ty,icon,vx:0,vz:0,age:0,bounce:0,damage:15,r:1.12,closest:9,...properties,owner:e,
   travel:(properties.falls||clamp(.62+d*.052,.8,1.35))/this.tune.shotSpeed,apex:properties.falls?(y-ty)/4:1.5+d*.13})
 }
 // A shockwave across the floor. Jump it, or be somewhere higher.
 ring(o,speed=6.1){
  this.shots.push({ring:true,x:o.x,z:o.z,y:floorAt(this.room,o.x,o.z,0,(o.y||0)+.1),r:.7,speed:speed*this.tune.shotSpeed,vx:0,vz:0,age:0,damage:14,closest:9,owner:this.boss})
  this.audio('blam',.42,.7)
 }
 attack(){
  let {p,boss:e,zones}=this,id=e.move,a=e.aim,hot=e.enraged,pace=this.tune.foeTime
  e.preview=null
  if(isJam(id)){downbeat(this);this.tag(e);return}
  const before=this.hp
  let delay=zones.length?.14:min(1.42,dist(e,e.target)/5+.14)
  if(e.reserve)delay=.78
  if(['clinch','smash','upgrade'].includes(id))delay=.51
  this.later(delay,()=>react(this,id,this.hp<before))
  e.anim=.77;e.strike=.23;e.recover=.61;e.cd=(hot?1.52:1.87)-e.index*.022
  e.route=null
  let fan=(count,icon,spread=.29,speed=3.6,options={},offset=0)=>{for(let i=0;i<count;i++)
   this.launch(e,e.aim+offset+(i-(count-1)/2)*spread,icon,speed,typeof options==='function'?options(i):{...options})}
  // The first volley goes where the lines said. Every one after it aims again.
  let repeat=(n,delay,fn,aim=true)=>{fn(0);for(let i=1;i<n;i++)this.later(delay*i,()=>{
   if(aim){e.target=this.ahead(e);e.aim=angle(e,e.target)}
   fn(i)
  })}
  const around=(i,n,r)=>point(e.target,a+i*2*PI/n,r)
  let rushing=!e.perch&&['clinch','upgrade','smash'].includes(id)
  if(rushing){
   e.path=zones[0]
   e.rush=.49;e.drive=dist(e.target,e)+.72;e.fromX=e.x;e.fromZ=e.z;e.recover=.98;e.cd=2.01
  }else if(zones.length){
   for(let z of zones){
    z.life=z.ttl=id==='stamp'?.8:.44;z.impact=true;this.fx.push(z)
    if(z.r){this.burst(z,e.data.icon,8,.24);thump(this,z,min(1.7,z.r))}
   }
   if(zones.some(z=>inside(z,p))){
    const hp=this.hp
    this.damage(id==='stamp'?22:20,['scan','cross'].includes(id))
    if(id==='stamp'&&this.hp<hp){this.denied=.57;this.paperStamp=false;this.hitstop=.05}
   }
   if(this.result||e.downAt)return
  }
  this.zones=[]
  if(id==='stamp')this.audio('royal',.94,.97)
  else if(zones.length)this.audio('blam',.62,rushing?.87:1.22)
  else if(!e.reserve&&!['ruler','discs','return'].includes(id))this.audio('toast',.57,1.22)
  switch(id){
   case 'stamp':if(hot){this.ring(e.target);fan(2,'gag3',.95,2.96)}break
   case 'saucers':
    for(let i of (hot?[-2,-1,0,1,2]:[-1,0,1]))this.launch(e,a+i*.54,'gag3',3.41,{swing:-.64*i,bearing:a+i*.54})
    break
   case 'soda':
    // Shaken cans, lobbed at your feet. The puddles stay sticky for a while.
    e.recover=hot?1.22:.98
    repeat(hot?6:4,.2,i=>{
     e.strike=.16;this.audio('bottle',.4,1.5+.08*i)
     this.lob(e,i%2?around(i,5,1.75):e.target,'s0',{puddle:true})
    });break
   case 'ruler':case 'discs':case 'return':{
    const count=id==='return'?3:id==='discs'||hot?2:1
    e.recover=.62+(count-1)*.32;e.cd+=.28*(count-1)
    repeat(count,.34,i=>toss(this,i))
    break
   }
   case 'horizon':
    // The edge of the world, arriving at walking pace. Then a run.
    e.recover=hot?1.35:.95
    repeat(hot?3:2,.52,i=>{e.strike=.2;this.ring(e,5.7+i*.85)},false)
    if(hot)this.later(.3,()=>toss(this,0))
    break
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
    },false)
    break
   }
   case 'bread':
    // Loaves go over the cover. What lands is crumbs, in every direction.
    e.recover=1.02
    repeat(hot?4:3,.27,i=>{
     e.strike=.21;this.audio('blam',.36,1.25+.1*i)
     this.lob(e,i?around(i,3,1.5):e.target,'gag5',{crumbs:hot?7:5,size:.78})
    });break
   case 'combo':
    e.recover=1.17
    repeat(hot?4:3,.32,i=>{
     e.strike=.22;this.audio('blam',.3,.95+.21*i)
     const glove=point(e,e.aim+PI*.5,i%2?.4:-.4),last=i===(hot?3:2)
     this.launch(glove,angle(glove,e.target),11,4.16+i*.62,{damage:last?21:12,size:last?.95:.65})
    })
    break
   case 'hatch':
    for(let z of zones)this.later(.41,()=>{this.audio('chirp',.15,1.4);this.chick(z)})
    this.launch(e,a,2,2.86,{hatch:.72});break
   case 'eggs':
    fan(5,2,.39,3.26,{hatch:.82});this.audio('chirp',.33,1.22);break
   case 'prompt':{
    // Billed per token. The stream swings back and forth across you.
    const n=hot?15:11
    e.recover=n*.088+.35
    repeat(n,.088,i=>{
     e.strike=.1;if(i%2===0)this.audio('ping',.16,1.3+i*.05)
     this.launch(e,e.aim+sin(i*.72)*.44*e.turn,'s2',4.35,{bounce:1,damage:9,size:.4})
    });break
   }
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
    },false)
    break
   }
   case 'steak':
    e.recover=.99
    repeat(3,.3,i=>{
     this.audio('scan',.22,1+.18*i);e.strike=.22
     fan(3,i===2?'gag6':'s13',.44,3.94,k=>({freeze:k===1&&i===2}))
    });break
   case 'carpet':
    this.audio('bottle',.83);fan(2,'gag4',1.19,3.27)
    if(hot)for(const i of [-1,1])this.lob(e,point(e.target,a+PI/2,i*1.9),'gag4',{puddle:true})
    break
   case 'cans':
    // Shaken, not stirred. It rains cans, and every other one keeps rolling.
    e.recover=hot?1.62:1.24;this.audio('fizz',.9,.8);this.shake=max(this.shake,.03)
    repeat(hot?12:8,.12,i=>{
     if(i%2===0){e.strike=.24;e.anim=.5}
     this.lob(e,i%3?around(i*3,8,1.15+i%3*.62):e.target,'can0',{falls:1.12,rolls:i%2===1,can:true,damage:11,size:.52,r:.84})
    });break
   case 'fizz':
    // Corks come off the walls once. The last pair is the good stuff.
    this.audio('bottle',1.02,1.08);e.recover=1.16
    repeat(6,.127,i=>{
     e.strike=.24
     this.audio('bottle',.38,1.74-i*.12)
     fan(2,'s1',.82,4.6-i*.12,{gold:true,phase:i,bounce:1,damage:11,size:.5},e.turn*(i-2.5)*.207)
    },false);break
   case 'serve':case 'rally':{
    const sets=id==='serve'?2:3
    e.recover=.42*sets+.24
    repeat(sets,.42,i=>{
     e.strike=.265;this.audio('ping',.54,1+i*.12)
     fan(i===0?1:3,'ball',.6,4.94,{bounce:2,ball:true,rally:hot?2:1},i?.21*e.turn:0)
    })
    break
   }
   case 'sync':
    // Recurring. They hang in the air, then find a new time that works for you.
    fan(5,'meeting',.54,3.75,i=>({bounce:1,hang:.3,wait:.44+.09*i,hp:1}));this.audio('call');break
   case 'replyAll':
    repeat(3,.31,i=>{
     this.audio('chirp',.2,1.08+.2*i)
     fan(5,'envelope',.33,3.9,k=>k===2?{homing:1.25,until:1.25,hp:1}:{},.23*i*e.turn)
    },false);break
   case 'fetch':
    // Jesse's tennis balls. They land where it says, then keep going.
    e.recover=hot?1.32:1.02
    repeat(hot?4:3,.3,i=>{
     e.strike=.21;this.audio('ping',.4,.9+.12*i)
     this.lob(e,i?around(i,3,1.35):e.target,'tennis',{skip:true,damage:12,size:.4})
    });break
   case 'paperJam':{
    // One long sweep across the room. When it is angry, it prints the back too.
    const n=11,pages=hot?n*2:n
    e.recover=pages*.075+.5
    repeat(pages,.075,i=>{
     const back=i>=n,k=(back?2*n-1.5-i:i)/(n-1)-.5
     e.strike=.1;if(i%2===0)this.audio('rack',.24,1.5+.03*i)
     this.launch(e,a+k*2.1*e.turn,'page',4,{damage:11,size:.5})
    },false);break
   }
   case 'tasks':{
    // Three at a time. The one in the middle is for you, but it can be
    // reassigned. When it is angry it finishes with an epic, full of subtasks.
    const n=hot?4:3
    e.recover=n*.42+.3
    repeat(n,.42,i=>{
     e.strike=.24;e.anim=.5;this.audio('rack',.5,1.1+.12*i);this.audio('toast',.25,1.5)
     if(hot&&i===3)return this.lob(e,e.target,'task6',{crumbs:6,crumb:'task1',size:.68,damage:16,r:1.2})
     fan(3,'',.36,4.1,k=>({icon:'task'+(i*3+k)%6,size:.62,damage:12,task:true,ball:k===1}))
    });break
   }
   case 'redteam':
    // Inherited, along with the cape.
    e.recover=1.05;this.audio('upgrade',.4,1.6);deploy(this,e,e.panic?9:7,1.35);break
   case 'overload':
    // The bill. It lands where you are standing, and then around it.
    e.recover=e.panic?1.2:1.45;this.audio('orbit',.5,.7);this.shake=max(this.shake,.04)
    repeat(3,.44,i=>{
     e.strike=.24;const n=[1,5,8][i],r=[0,1.95,3.75][i]
     for(let k=0;k<n;k++)this.lob(e,around(k+i*.5,n,r),'red4',{falls:1.16,damage:13,size:.82,r:.92})
    });break
   case 'context':
    // Whatever is outside the window has been forgotten. Mind the edges.
    e.recover=.95;this.audio('scan',.45,.7);this.later(.34,()=>this.ring(e,6.4))
    if(e.panic)this.later(.62,()=>fan(5,'s14',.3,4.3,{damage:12,size:.6}))
    break
   case 'hallucinate':{
    // Seven confident answers. Three of them are true.
    e.recover=hot?1.2:.7
    repeat(hot?2:1,.5,k=>{
     const truth=[[1,3,6],[0,3,4],[2,3,5]][(e.cycle+k)%3]
     fan(7,'s14',.27,4.4,i=>({fake:!truth.includes(i),damage:16,size:.72}))
     this.audio('orbit',.4,1.6)
    })
    if(hot)this.later(.75,()=>this.ring(e))
    break
   }
  }
  // Sharing the room with Sasson takes it a little longer to get a word in.
  e.cd=max(e.cd*pace*(e.panic?.66:e.caped?.8:this.sasson&&e.type==='amir'?1.45:1),e.recover+(e.caped?.18:.32))
  // Angry, and late in the campaign: every third attack has a second half.
  if(this.tune.combo&&hot&&e.cycle%(e.panic?2:3)===0&&!rushing){e.cd=e.recover+.12;e.double=true}
  this.tag(e)
 }
 // The @all condition. Slow, clingy and worth shooting.
 tag(e){
  for(let i=0;i<this.tune.spam;i++)for(const side of [-1,1])
   this.launch(e,e.aim+side*(.9+.3*i),'s9',3,{homing:1.5,until:2.6,hp:1,damage:9,size:.62})
 }
 chick(o){
  if(this.result)return
  this.launch(o,angle(o,this.p),'s3',2.75,{homing:1.55,until:1.7,hp:1,y:.4,damage:10,size:.62,chick:true})
 }

 think(dt){
  const e=this.boss
  if(this.director){this.director.step(dt);return}
  if(e===this.sasson){stepSasson(this,dt);return}
  if(dressing(this,e,dt))return
  if(resting(this,e,dt))return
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
  if(!e.perch&&!e.flight&&!e.wind&&!e.rush&&!e.change&&!e.recover&&!this.queued.some(q=>q.owner===e)&&(dist(this.p,e)>11.75||e.obscured>1.9)){
   startVault(this,false)
  }
  if(e.flight){vault(this,dt);return}
  if(e.perch&&e.move&&!e.wind&&!e.recover&&e.cd<.54&&!this.queued.some(q=>q.owner===e)){
   e.perch=false;startVault(this,false);if(e.flight)return
  }
  if(e.wind>0){e.wind=max(0,e.wind-dt);this.track(e);if(!e.wind)this.attack();return}
  if(e.rush>0){charge(this,dt);return}
  if(e.change>0){
   this.uniform(e,dt)
   return
  }
  if(e.type==='gal'&&e.cycle&&e.cycle%2===0&&e.switched!==e.cycle&&!e.recover){
   e.switched=e.cycle;e.change=1.26;e.cd=.54;e.speed=0;e.anim=0;e.route=null
   this.talk=0;this.audio('call');this.pop(e.reserve?'YARIV  •  CAN YOU COVER?':'INCOMING CALL  •  MILUIM',.72)
   return
  }
  e.cd-=dt*(e.hyped>0?1.9:1)
  if(e.cd<=0){
   // In a double booking, they take turns talking. Barely. Without his shirt,
   // Sasson no longer waits for anybody, and nobody waits for Sasson.
   if(this.living.some(o=>o!==e&&o.look!=='hairy'&&(o.wind>0||o.rush>0)))e.cd=.2
   else{this.windup();return}
  }
  if(!e.perch)footwork(this,dt)
 }
 uniform(e,dt){
  const prev=e.change
  e.change=max(0,e.change-dt)
  if(prev<=.49||e.change>.49)return
  e.reserve=!e.reserve;e.week++
  this.burst(e,null,21,.88,e.reserve?0xf3ed8d:0x50ffff)
  this.audio('rack',.92,e.reserve?.83:1.25)
  this.pop(e.reserve?'MILUIM  •  CAMERA OFF, M16 ON':'BACK IN OFFICE  •  847 UNREAD',1.15)
 }
 projectiles(dt){volley(this,dt);rockets(this,dt)}
 // Gravity for anyone who was knocked out mid-air.
 drop(dt){
  for(const e of this.foes)if(e.downAt&&!e.ghost)e.y=max(floorAt(this.room,e.x,e.z,0,e.y+.01),e.y-7.5*dt)
 }
 step(dt,input){
  let {p,boss:e}=this
  this.wants=input.fire||input.doJump||input.doDash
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
  // The knockout punch lands in slow motion.
  if(this.result==='win'&&this.time-this.began-this.endTime<.17)dt*=.3
  this.time+=dt
  this.streakTime=max(0,this.streakTime-dt)
  if(!this.streakTime)this.streak=0
  cool(this,dt)
  if(this.tune.regen)this.heal(this.tune.regen*dt)
  for(let k of ['protection','dash','fire','shield','stuck','sticky','whiff','ouch','popTime','hit','rush','impact','denied','talk','boost','crit','bolt','stinger','press'])this[k]=max(0,this[k]-dt)
  for(const e of this.foes){calmDown(e,dt);if(!e.downAt&&!e.ghost&&!this.arrival)mood(this,e,dt)}
  for(const e of this.foes)for(let k of ['anim','recover','hit','exposed','muzzle','release','pulse','strike','flinch','flinchLock','heel','heelLock'])e[k]=max(0,e[k]-dt)
  for(const e of this.foes)if(e.type==='amir'){e.hyped=max(0,(e.hyped||0)-dt);e.guard=max(0,(e.guard||0)-dt)}
  this.recoil*=Math.exp(-dt*16);this.shake*=Math.exp(-dt*11)
  this.fx=this.fx.filter(b=>{
   if(b.wait>0){b.wait-=dt;return true}
   b.ttl-=dt
   if(b.mote)drift(b,dt)
   else if(b.can)tumble(this,b,dt)
   else if(b.vy!==undefined){b.y+=b.vy*dt;b.x+=(b.vx||0)*dt;b.z+=(b.vz||0)*dt;if(!b.word)b.vy-=dt*5}
   return b.ttl>0
  })
  for(const e of this.foes)if(e.downAt)treat(this,e,dt)
  if(this.result){
   if(this.jesse)stepJesse(this,dt)
   this.drop(dt)
   if(this.result==='win'&&!this.landed&&this.time-this.began-this.endTime>=(curtain[e.type]||curtain.anyone).lands){
    this.landed=true;thump(this,e);this.audio('blam',.49,.69);this.shake=.048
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
   this.dash=this.tune.dash;this.rush=.235;this.rammed=new Set();this.stuck=0;this.audio('dash')
   this.dir=p.a+atan2(x||(!y?1:0),y)
  }
  input.doDash=false
  this.walk+=(min(1,hypot(x,y))-this.walk)*min(1,dt*11)
  this.bob+=dt*7.65*this.walk;this.roll+=(-.029*x-this.roll)*dt*10
  let speed=dt*(this.stuck?.85:p.grounded?this.sticky?2.7:4.64:5.22)*this.tune.run/max(1,hypot(x,y))
  if(this.rush)slide(this,p,dt*(9.9+9.35*this.rush/.235)*sin(this.dir),-dt*(9.9+9.35*this.rush/.235)*cos(this.dir))
  else slide(this,p,(cos(p.a)*x+sin(p.a)*y)*speed,(sin(p.a)*x-cos(p.a)*y)*speed)
  slide(this,p,dt*this.knockX,dt*this.knockZ)
  this.knockX*=Math.exp(-dt*9);this.knockZ*=Math.exp(-dt*9)
  if(finisher(this)&&(this.result||this.cutIn))return
  // Resolve movement against the rivals, preserving the player's view.
  for(const e of this.living){
   const gap=1.78-dist(p,e)
   if(gap<=0||abs(p.y-e.y)>=1.55)continue
   if(this.rush&&this.tune.dashHit&&!this.rammed.has(e)){
    this.rammed.add(e);this.hurt(this.tune.dashHit*this.tune.power,true,e);this.audio('blam',.5,1.1)
    if(this.result||this.cutIn)return
   }
   const normal=angle(e,p)
   const push=min(gap,dt*7.6)
   slide(this,p,sin(normal)*push,-cos(normal)*push)
   if(dist(p,e)<min(1.775,dist({x:px,z:pz},e))){p.x=px;p.z=pz}
  }
  if(this.rush&&this.tune.vacuum)for(const s of this.shots)
   if(!s.back&&!s.disc&&!s.ring&&!s.gone&&s.mail!=='phish'&&hypot(s.x-p.x,s.z-p.z)<this.tune.vacuum){popShot(this,s,true)}
  if(this.result||this.cutIn)return
  fall(this,dt)
  supplies(this,dt)
  this.hazards=this.hazards.filter(h=>{
   if(p.grounded&&abs(p.y-h.y)<.3&&hypot(p.x-h.x,p.z-h.z)<h.r)this.sticky=.12
   return (h.ttl-=dt)>0
  })
  readMovement(this,px,pz,dt)
  const due=[]
  this.queued=this.queued.filter(q=>(q.t-=dt)>0||(due.push(q),false))
  for(const q of due){
   if(!q.owner.downAt&&!this.cutIn)q.fn()
   if(this.result)return
  }
  this.drop(dt)
  if(this.arrival){
   const fire=!!(input.fire||this.press)
   stepArrival(this,dt,fire);this.press=0
   if(this.arrival||fire)return
  }
  for(const foe of this.foes){
   if(foe.downAt)continue
   this.as(foe,()=>this.think(dt))
   if(this.result||this.cutIn)return
  }
  if(this.tune.fetch&&(this.fetchIn-=dt)<=0&&this.living.length){
   this.fetchIn=this.tune.fetch;this.audio('jesse',.5,1.1);this.pop('FETCH!',.6)
   this.rockets.push({dog:true,x:p.x+cos(p.a)*.7,z:p.z+sin(p.a)*.7,y:p.y,vx:0,vy:0,vz:0,age:0})
  }
  if(this.hitstop)return
  if(input.fire||this.press)this.shoot()
  if(!this.result&&!this.cutIn&&!this.hitstop&&this.jesse)stepJesse(this,dt)
  if(!this.result&&!this.cutIn&&!this.hitstop)this.projectiles(dt)
 }
}
export {angle,delta,dist}
