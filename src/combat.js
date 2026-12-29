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
 constructor(level,events,manual=false){
  const data=tour[level],hp=1080+level*76
  if(!data)throw Error('Unknown arena')
  Object.assign(this,{level,events,data,manual,time:0,cutIn:0,hp:100,shield:0,protection:0,ouch:0,
   roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,rush:0,dash:0,charge:0,parries:0,
   gun:0,cap:24,ammo:24,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,
   fx:[],shots:[],zones:[],queued:[],traces:[],popTime:0,p:{x:0,z:2.92,a:0,pitch:0},
   boss:{type:data.id,x:0,z:-.48,hp,max:hp,stride:0,speed:0,anim:0,hit:0,dir:1,
    cd:1.65,cycle:0,wind:0,rush:0,recover:0,enraged:false,turn:1,nextTurn:1.75,move:''}})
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
  this.cutIn=0;this.result=won?'win':'lose';this.endTime=this.time;this.slow=won?1.04:.63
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
   e.enraged=true;this.cutIn=2.28;this.popTime=0;this.audio('upgrade',.56,.85)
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
  let shots=this.shots.splice(0)
  for(let s of shots)this.burst(s,null,3,s.y)
  if(shots.length)this.hurt(min(65,shots.length*12),true)
  if(!this.result)this.pop('REPLY ALL  •  SHIELD UP')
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
  return abs(delta(angle(p,e)-p.a))<atan2(this.gun?.92:.52,d)+.024&&abs(p.pitch)*d<.91
 }
 shoot(){
  if(this.reload||this.fire||this.result||this.cutIn)return
  const {p,boss:e,gun}=this,d=dist(p,e),hit=this.onTarget()
  let cost=gun?3:1
  if(this.ammo<cost)return this.refill()
  this.ammo-=cost;this.rounds++;this.shotAt=this.time
  this.recoil=1;this.shake=gun?.045:.014;this.fire=gun?.46:.134
  this.audio(gun?'toast':'pew',gun?.7:.39,.98+random()*.075)
  for(let i=0;i<(gun?6:1);i++){
   let a=p.a+(gun?.24:.025)*(random()-.5),range=hit?d:9
   this.traces.push({...point(p,a,range),y:.86+range*(p.pitch+(random()-.5)*(gun?.13:.046)),color:gun?0xffc153:0x64f6ff})
  }
  if(hit){
   const close=d<3.05,crit=this.manual&&p.pitch*d>.27
   let n=gun?(close?42:d<4.6?30:19):9
   if(e.recover>.05)n*=1.32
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
  e.delegate=null
  if(data.id==='yariv'&&(id==='handover'||hot&&index%2===0)){
   const callback=tour[(index+(hot?2:0))%8]
   id=callback.moves[0];e.delegate=callback.id;this.pop(callback.id.toUpperCase()+'  •  DELEGATED',1.18)
  }
  e.move=id;e.label=moveNames[id];e.wind=e.delay=(hot?.87:1.12)+(this.level===0?.19:0)
  e.aim=a;e.target={x:p.x,z:p.z};e.speed=0
  const zone=(x,z,r)=>this.zones.push({x,z,r})
  const lane=(a,w,offset=0)=>this.zones.push({x:p.x+cos(a)*offset,z:p.z+sin(a)*offset,w,d:28,a})
  switch(id){
   case 'stamp':case 'sync':case 'hatch':case 'pto':
    zone(p.x,p.z,id==='stamp'?1.86:1.5)
    if(hot||id!=='stamp')for(let i of [-1,1]){
     let o=point(p,a+(id==='pto'?1.57:.71)*i,2.52);zone(o.x,o.z,1.04)
    }break
   case 'ruler':case 'scan':case 'carpet':case 'clinch':case 'upgrade':case 'smash':
    lane(a,id==='carpet'?2.52:1.53);break
   case 'cross':lane(a,1.24);lane(a+1.57,1.24);break
   case 'slots':case 'hotfix':
    for(let i=-3;i<=3;i++)lane(a,id==='hotfix'?1.29:.96,i*2.5)
    break
  }
  this.audio('rack',.43,hot?1.56:1.34)
  this.audio('warn',.1,hot?1.2:1)
 }
 launch(origin,a,icon,speed=3.55,properties={}){
  this.shots.push({x:origin.x,z:origin.z,icon,vx:sin(a)*speed,vz:-cos(a)*speed,y:.78,age:0,damage:13,bounce:0,...properties})
 }
 attack(){
  let {p,boss:e,zones}=this,id=e.move,a=e.aim,hot=e.enraged
  e.anim=.69;e.recover=.55;e.cd=(hot?1.02:1.42)-this.level*.032
  let fan=(count,icon,spread=.29,speed=3.6,options={},offset=0)=>{for(let i=0;i<count;i++)
   this.launch(e,a+offset+(i-(count-1)/2)*spread,icon,speed,options)}
  let repeat=(n,delay,fn)=>{fn(0);for(let i=1;i<n;i++)this.later(delay*i,()=>fn(i))}
  let rushing=['clinch','upgrade','smash'].includes(id)
  if(rushing){
   e.path=zones[0]
   e.rush=.45;e.v=(dist(e.target,e)+.76)/e.rush;e.recover=.96;e.cd=1.76
  }else if(zones.length){
   for(let z of zones){
    z.life=z.ttl=id==='stamp'?.8:.44;z.impact=true;this.fx.push(z)
    if(z.r)this.burst(z,this.data.icon,8,.24)
   }
   if(zones.some(z=>inside(z,p)))this.damage(id==='stamp'?22:20,['scan','cross'].includes(id))
   if(this.result)return
  }
  this.zones=[];this.audio(zones.length?'blam':'toast',.62,rushing?.87:1.22)
  switch(id){
   case 'stamp':if(hot)fan(2,'gag3',.95,2.96);break
   case 'saucers':fan(hot?5:3,'gag3',.34,3.05);break
   case 'soda':repeat(5,.14,i=>fan(1,4,0,3.91,{},(i-2)*e.turn*.17));break
   case 'ruler':fan(1,10,0,4.5,{back:.87});break
   case 'return':case 'discs':fan(id==='return'?5:3,10,.39,3.86,{back:.94});break
   case 'bread':fan(hot?5:3,'gag5',.46,4.15);break
   case 'combo':repeat(3,.28,i=>this.launch(e,angle(e,p),11,4.07+i*.48));break
   case 'hatch':for(let z of zones)this.later(.42,()=>this.launch(z,angle(z,p),'gag0',2.64));break
   case 'eggs':case 'prompt':fan(5,2,.33,3.07,{hatch:.79});break
   case 'toast':repeat(hot?2:1,.46,i=>fan(6,3,.305,3.73,{},i*.14));break
   case 'hotfix':fan(3,'gag1',.51,2.95);break
   case 'steak':case 'audit':repeat(3,.26,i=>fan(3,i===2?'gag6':5,.48,3.94,{freeze:true},.17*i*e.turn));break
   case 'carpet':fan(2,'gag4',1.19,3.27);break
   case 'fizz':repeat(3,.25,i=>fan(5,9,.32,3.26+i*.4,{},(i%2)*.18));break
   case 'serve':case 'rally':repeat(id==='serve'?2:3,.29,i=>fan(hot?4:3,'gag8',.56,4.25,{bounce:2},i*.23));break
   case 'sync':fan(4,'gag7',.57,3.6,{bounce:1});break
   case 'pto':repeat(3,.31,i=>fan(5,8,.33,3.9,{},.23*i));break
  }
 }

 think(dt){
  let {p,boss:e}=this,a=angle(e,p),d=dist(p,e)
  if(e.wind>0){e.wind=max(0,e.wind-dt);if(!e.wind)this.attack();return}
  if(e.rush>0){
   e.rush=max(0,e.rush-dt)
   move(e,sin(e.aim)*e.v*dt,-cos(e.aim)*e.v*dt,3.94)
   if(dist(e,p)<1.84||!e.rush){
    if(inside(e.path,p)&&dist(e,p)<2.4)this.damage(24)
    e.rush=0;this.burst(e,null,12)
   }
   return
  }
  e.cd-=dt
  if(e.cd<=0){this.windup();return}
  if((e.nextTurn-=dt)<=0){e.turn*=-1;e.nextTurn=1.34+.6*random()}
  const prev={x:e.x,z:e.z}
  let side=e.turn*(e.enraged?1.68:1.06)*(e.recover?.13:1)
  let pursuit=clamp((d-(e.type==='michael'?2.75:3.72))*1.22,-2.48,2.24)
  let dx=sin(a)*pursuit+cos(a)*side,dz=-cos(a)*pursuit+sin(a)*side
  move(e,dx*dt,dz*dt,3.88)
  if(abs(e.x)>=3.88||abs(e.z)>=3.88){
   if(e.nextTurn>0){e.turn*=-1;e.nextTurn=2.13}
   move(e,-e.x*dt*.33,-e.z*dt*.33,3.88)
  }
  e.dir=(e.x-prev.x)*cos(p.a)+(e.z-prev.z)*sin(p.a)<0?-1:1
  e.speed=dist(e,prev)/dt;e.stride+=e.speed*dt*.89
 }
 projectiles(dt){
  let newborn=[]
  this.shots=this.shots.filter(s=>{
   s.age+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt
   if(s.back&&s.age>=s.back){s.vx*=-1;s.vz*=-1;s.back=0}
   for(let i of ['x','z'])if(abs(s[i])>4.58){
    if(s.back){s.back=0;s.vx*=-1;s.vz*=-1;s[i]=clamp(s[i],-4.55,4.55)}
    else if(s.bounce-->0){s['v'+i]*=-1;s[i]=clamp(s[i],-4.55,4.55);this.audio('pew',.092,1.6)}
    else return false
   }
   if(s.hatch&&s.age>s.hatch){newborn.push(s);return false}
   if(dist(s,this.p)<.34){this.damage(s.damage,s.freeze);return false}
   return s.age<4.1&&!this.result
  })
  if(!this.result)for(let s of newborn)this.launch(s,angle(s,this.p),'gag0',3.36)
 }
 step(dt,input){
  let {p,boss:e}=this
  if(this.cutIn){
   this.cutIn=max(0,this.cutIn-dt);input.mx=input.my=0;input.doDash=false
   if(!this.cutIn)this.protection=max(.54,this.protection)
   return
  }
  this.time+=dt
  for(let k of ['protection','dash','fire','shield','stuck','ouch','popTime','hit','rush'])this[k]=max(0,this[k]-dt)
  for(let k of ['anim','recover','hit'])e[k]=max(0,e[k]-dt)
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
  if(this.manual){
   p.a+=input.mx+dt*input.turn*2.5;p.pitch=clamp(p.pitch-input.my,-.56,.56)
  }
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
  this.queued=this.queued.filter(q=>{if((q.t-=dt)<=0){q.fn();return false}return true})
  this.think(dt)
  // Separate the two bodies even at a corner, where the target could fill the camera.
  let a=angle(e,p),gap=1.82-dist(p,e)
  if(gap>0){
   move(p,sin(a)*gap,-cos(a)*gap)
   const rem=max(0,1.82-dist(p,e))
   move(e,-sin(a)*rem,cos(a)*rem,3.99)
  }
  if(!this.manual)p.a+=delta(angle(p,e)-p.a)*min(1,dt*20)
  if(this.result)return
  if(input.fire)this.shoot()
  if(!this.result&&!this.cutIn)this.projectiles(dt)
 }
}
export {angle,delta,dist}
