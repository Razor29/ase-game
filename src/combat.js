import {crew,bosses,levels,maps,pings,overtime} from './lore.js'
import {advance,film} from './skits.js'
import {staff,crewTick,callCrew,staffLeave,safeDinner,claimScene} from './crew.js'
import {trace} from './scene.js'
const {min,max,abs,PI,sin,cos,hypot,floor,atan2,round,random}=Math
const angle=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const delta=a=>atan2(sin(a),cos(a))
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const clamp=(x,a,b)=>max(a,min(b,x))
const block=c=>'#XtPB'.includes(c)
const health={invite:38,monitor:70,toastbot:48}
const bodies=['invite','toastbot','monitor']
const quips={
invite:['REPLY NONE','CALENDAR DECLINED','THIS COULD HAVE BEEN A BULLET','UNSUBSCRIBED','NO, I CAN’T DO 12:00'],
toastbot:['BREAD TERMINATED','GLUTEN PATCHED','KETO COMPLIANT','CRUMBS DEPLOYED','CTRL + ALT + DELI'],
monitor:['CLOSED 87 TABS','SLEEP MODE','AI NOW OFFLINE','PROBLEM SOLVED MANUALLY','CLEARED THE CACHE']}
const deathLines={sean:'Going to the beach. Mark me active.',daniel:'You forgot to disable auto-update.',gal:'Fine. I’ll just drink tap water like an animal.',yaron:'Best of five? Loser buys Lux.',michael:'Good round. Now do it with no carbs.',elad:'This defeat was staged. Watch the whole video.',yehuda:'Fine. I approve. Who washed the grill?',tal:'I refuse to die in economy.',yariv:'Who’s feeding Jesse?!',copier:'Toner empty. Shareholder value restored.'}
const POI=['EGG','AAA','RIBEYE','VIP PASS']
export class Run{
 constructor(save,events){
  this.save=save;this.events=events
  const {level:l,hero,mods,score}=save
  Object.assign(this,{hero,level:l,mods,score,data:levels[l],map:maps[l],time:0,bob:0,walk:0,roll:0,recoil:0,shake:0,freeze:0,active:0,skill:0,protection:0,
    dash:0,rush:0,fire:0,gun:0,reload:0,ouch:0,hits:0,kill:0,shots:[],enemies:[],items:[],fx:[],free:[],p:{a:0,pitch:0},cool:0,found:0,secret:false,
    wave:0,challenge:false,bonus:0,asking:false,rule:-1,endless:save.endless||false,
    chain:0,chainT:0,phase:'fetch',bossNum:0,next:0,spawn:0,id:0,echo:0,toast:0,lines:[],clock:0,popTime:0,taken:0,rounds:0,landed:0,done:false})
  this.maxhp=(save.mode===0?160:110)+(mods.includes(1)?35:0)
  this.hp=this.maxhp;this.cap=22+(mods.includes(0)?6:0);this.ammo=this.cap
  this.cooldown=this.has(2)?11:17
  this.map.forEach((row,z)=>[...row].forEach((c,x)=>{
   const o={x:x+.5,z:z+.5}
   if(!block(c))this.free.push(o)
   if(c==='@')Object.assign(this.p,o)
   if(c==='X')this.exit={x:o.x,z:o.z+1}
   if(c==='A')this.extra=o
   if(c==='O')this.addItem(o,'goal',this.data.icon,POI[l])
   if(c==='+')this.addItem(o,'hp',0)
   if(c==='s')this.addItem(o,'secret',this.data.secretIcon)
   if('bm'.includes(c))this.enemy(c==='m'?'monitor':bodies[(x+z+l)%2],o)
  }))
  this.addItem({x:9.5,z:13.5},'boost',13)
  if(this.endless){
    this.items=this.items.filter(i=>i.kind==='hp'||i.kind==='boost')
    this.enemies.length=0
    this.phase='duel';this.next=3;this.speak(['yariv','18:01. Jesse is fed. Can you stay for a quick sync?'])
  }else this.speak(this.data.intro)
  this.nav()
  this.charge=0;this.overload=0;this.shotAt=-100;this.swapAt=-100
  this.awake=this.endless
  staff(this)
 }
 call(){callCrew(this)}
 unlimited(){return this.rule===0||this.bonus>0&&this.level===0||this.rescue>0&&this.help==='sean'}
 has(m){return this.mods.includes(m)}
 addItem(o,kind,icon,title=''){this.items.push({x:o.x,z:o.z,kind,icon,title})}
 enemy(type,o){
  let boss=!!bosses[type],hp=(boss?bosses[type][0]:health[type])*(this.save.mode===2?1.32:this.save.mode===0?.76:1)
  if(boss)hp*=1.47*(this.endless?.72+this.wave*.09:1)
  const e={type,boss,x:o.x,z:o.z,id:this.id++,hp,max:hp,cd:boss?.69:.9+random()*1.6,hit:0,anim:0,wind:0,rush:0,frenzy:0,run:0,turn:1,aggro:boss}
  this.enemies.push(e)
  return e
 }
 speak(line,priority=false){
  if(priority){this.lines=[];this.clock=0}
  this.lines.push(line)
 }
 tickRadio(dt){
  this.clock-=dt;this.popTime-=dt
  if(this.clock<=0&&this.lines.length){
   const msg=this.lines.shift()
   this.clock=clamp(msg[1].length*.057+1.5,3,6);this.radio=msg
  }
 }
 pop(text,life=1.6){this.banner=text;this.popTime=life}
 audio(...a){this.events.play(...a)}
 tile(x,z){return this.map[floor(z)]?.[floor(x)]||'#'}
 open(x,z){return !block(this.tile(x,z))}
 clear(x,z,r=.158){
  for(let a of [-r,r])for(let b of [-r,r])if(!this.open(x+a,z+b))return false
  return true
 }
 move(o,dx,dz,r=.158){
  if(this.clear(o.x+dx,o.z,r))o.x+=dx
  if(this.clear(o.x,o.z+dz,r))o.z+=dz
 }
 see(o,q,low=false){
  const d=dist(o,q),n=Math.ceil(d*11)
  for(let i=1;i<n;i++){
   let c=this.tile(o.x+(q.x-o.x)*i/n,o.z+(q.z-o.z)*i/n)
   if((low?block(c):'#XB'.includes(c)))return false
  }
  return true
 }
 // Breadth-first field used both by the enemies and the objective compass.
 nav(){
  this.field=new Map();let queue=[{x:floor(this.p.x)+.5,z:floor(this.p.z)+.5}]
  let key=o=>floor(o.x)+floor(o.z)*100
  this.field.set(key(queue[0]),{d:0})
  for(let i=0;i<queue.length;i++){
    const u=queue[i],d=this.field.get(key(u)).d
    for(let [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]]){
     let v={x:u.x+dx,z:u.z+dz}
     if(this.open(v.x,v.z)&&!this.field.has(key(v))){this.field.set(key(v),{d:d+1,prev:u});queue.push(v)}
    }
  }
  let points=this.items.filter(i=>i.kind==='goal')
  if(this.phase==='exit')points=[this.exit]
  if(this.boss)points=[this.boss]
  let nearest=points.sort((a,b)=>(this.field.get(key(a))?.d??99)-(this.field.get(key(b))?.d??99))[0]
  this.route=[]
  while(nearest){
    this.route.push(nearest)
    nearest=this.field.get(key(nearest))?.prev
  }
  this.marker=this.route.find(i=>dist(i,this.p)>.6&&this.see(this.p,i,true))||this.route[0]
  this.fieldT=.145
 }
 burst(o,icon,n=8,y=.55,color=0xffffff){
  for(let i=0;i<n;i++){
   const a=random()*PI*2,v=.4+random()*1.6,life=.21+random()*.37
   this.fx.push({x:o.x,z:o.z,y,vx:v*cos(a),vz:v*sin(a),vy:random()*2,icon:i%3===0?icon:null,size:.056+random()*.143,ttl:life,life,color})
  }
 }
 collect(i){
  if(i.kind==='hp'&&this.hp>=this.maxhp)return
  this.items.splice(this.items.indexOf(i),1)
  this.audio('upgrade',.72);this.burst(i,i.icon)
  if(i.kind==='hp'){this.hp=min(this.maxhp,this.hp+37);this.pop('+37 HP  •  SICK DAY APPROVED');return}
  if(i.kind==='boost'){this.toast=7;this.pop('ESPRESSO  •  RAPID FIRE');this.ammo=this.cap;return}
  if(i.kind==='secret'){this.secret=true;this.score+=1500;this.pop('SECRET  +1,500');this.speak(this.data.secret);this.skill=0;return}
  if(i.kind!=='goal')return
  this.score+=500
  claimScene(this,i)
  if(this.phase==='dinner'){film(this,this.finale);return}
  if(this.phase==='tap'){
    this.pop('SODA ONLINE  •  INFINITE FIZZ');this.toast=12
    this.speak(['gal','Soda at last! Why is it room temperature?'])
    this.phase='duel';this.next=2.2
  }else{
   this.speak(this.data.lines[this.found]);this.found++
   this.pop(POI[this.level]+'   '+this.found+' / 3')
   if(this.found===3){
    if(this.data.extra){this.addItem(this.extra,'goal',this.data.extra,'SODA TAP');this.phase='tap'}
    else{this.phase='duel';this.next=2.4}
   }else this.reinforce(2)
  }
  this.nav()
 }
 location(ideal=4,visible=false){
  const p=this.p
  let candidates=this.free.filter(o=>dist(o,p)>2.4&&(!visible||this.see(o,p,true)))
  if(!candidates.length)return this.location(ideal,false)
  let best=null,price=1000
  for(let o of candidates){
   let t=abs(dist(o,p)-ideal)+abs(delta(angle(p,o)-p.a))*1.35+random()*1.35
   if(this.enemies.some(e=>dist(o,e)<.76))t+=4
   if(visible){
    let a=angle(p,o)
    for(let k of [-.36,.36])if(!this.see(p,{x:o.x+k*cos(a),z:o.z+k*sin(a)},true))t+=3.8
    if(this.items.some(i=>dist(i,o)<.8))t+=2
   }
   if(t<price){best=o;price=t}
  }
  return best
 }
 reinforce(n){
  for(let i=0;i<n&&this.enemies.length<14;i++){
   let e=this.enemy(bodies[floor(random()*3)],this.location(5+i));e.aggro=true;this.burst(e,1)
  }
 }
 decide(answer){
  this.asking=false;this.next=2.9
  this.challenge=!!answer
  let pick=pings[this.level].choice[answer]
  this.speak(pick.slice(2),true)
  this.pop(pick[1],2.7)
  if(this.challenge)return
  this.bonus=[12,14,20,0][this.level]+this.next
  if(this.level===0){this.reload=0;this.ammo=this.cap}
  if(this.level===3){this.hp=this.maxhp;this.skill=0}
 }
 nextBoss(){
  if(this.endless){
   this.wave++
   this.rule=(this.wave-1)%overtime.length
   this.cooldown=this.rule===3?5:17;this.skill=min(this.cooldown,this.skill)
   if(this.rule===0){this.ammo=this.cap;this.reload=0}
   this.reinforce(min(8,this.wave+1))
  }
  let type=this.endless?Object.keys(bosses)[(this.wave-1)%10]:this.data.cast[this.bossNum++]
  if(!type){
   this.shots.length=0;this.enemies.length=0
   if(this.level===3){
    this.phase='dinner';safeDinner(this);this.dinnerAt=this.time;this.reload=0;this.addItem(this.extra,'goal',6,'SERVE DINNER')
    this.pop('GRAB THE GOLDEN BOWL',3)
   }else{
    this.phase='exit';this.pop('LIFT ONLINE',2);this.addItem(this.exit,'goal',14,'LIFT')
   }
   this.nav();return
  }
  staffLeave(this)
  const e=this.enemy(type,this.location(4.3,true));this.boss=e
  if(this.challenge){
   for(let i=0;i<2;i++)this.enemy(['toastbot','toastbot','monitor','invite'][this.level],this.location(4+i)).aggro=true
  }
  this.audio('crash',.55,.7)
  this.events.song(1);this.pop('⚠  '+(type==='copier'?'FINAL BOSS':type.toUpperCase()+' COPY')+'  ⚠',1.7)
  this.burst(e,bosses[type][1],24)
  this.speak([type,bosses[type][3]],true)
  if(this.endless){
   const [speaker,name,line]=overtime[this.rule]
   this.pop('WAVE '+this.wave+'  /  '+name,2.1)
   this.speak([speaker,line])
  }
  this.nav()
 }
 hurt(e,amount){
  if(e.hp<=0||!this.enemies.includes(e)||this.phase==='dinner')return
  if(e.boss&&e.guard>0)return
  if(e.hp<=amount||amount>=35){
   let msg=e.hp<=amount&&(!e.boss||e.frenzy)?(e.boss?'SHREDDED!':({invite:'DECLINED!',monitor:'ALT + F4',toastbot:'BURNT!'})[e.type]):'−'+round(amount)
   this.fx.push({x:e.x,z:e.z,y:e.boss?.94:.66,word:msg,vx:0,vz:0,vy:.98,life:.53,ttl:.53,size:e.hp<=amount?.82:.48})
  }
  e.hp-=amount;e.hit=.095;this.hits=.12;e.aggro=true
  this.burst(e,e.boss?bosses[e.type][1]:null,3)
  if(e.hp>0||e.boss&&!e.frenzy){
   if(e.boss&&e.hp/e.max<.52&&!e.frenzy){
    e.frenzy=1;e.hp=max(e.hp,e.max*.42);e.guard=.36
    e.cd=min(.15,e.cd)
    if(!this.freeze)this.attack(e)
    this.speak([e.type,crew[e.type]?.[7]||'PAPER JAM. CREATING FOUR SUPPORT TICKETS.'])
    if(e.type==='copier'||e.type==='yariv')this.reinforce(3)
    if(e.type==='daniel')for(let j=0;j<6;j++)this.launch(e,j*PI/3,3,1.95)
   }
   return
  }
  this.enemies.splice(this.enemies.indexOf(e),1)
  this.kill++;this.chain=this.chainT>0?this.chain+1:1;this.chainT=4
  this.score+=(e.boss?1200:100)*min(5,this.chain)*(this.challenge?2:1)
  this.burst(e,e.boss?bosses[e.type][1]:null,e.boss?32:11)
  this.audio('crash',e.boss?.66:.28,.87+random()*.35)
  if(this.has(6)||this.rule===4)this.hp=min(this.maxhp,this.hp+(this.rule===4?7:4))
  if(e.boss){
   this.boss=null;this.next=3.65;this.shots.length=0;this.hp=min(this.maxhp,this.hp+(this.endless?12:25));this.skill=max(0,this.skill-5)
   this.pop(this.endless?'WAVE '+this.wave+' DONE  +12 HP':e.type==='copier'?'MEETING CANCELLED':'COPY RECYCLED  +25 HP')
   this.speak([e.type,deathLines[e.type]],true)
  }else{
   if(this.kill%4===0)this.addItem(e,this.kill%8===0?'boost':'hp',this.kill%8===0?13:0)
   if(this.popTime<=0)this.pop(quips[e.type][floor(random()*5)],.9)
  }
 }
 damage(n,o){
  if(this.protection>0||this.rush>0||this.done)return
  this.hp=max(0,this.hp-(this.rule===2?9:round(n*[.58,1,1.16][this.save.mode])));this.taken++
  this.ouch=.45;this.shake=.035;this.protection=.52;this.audio('hurt')
  this.hitAngle=angle(this.p,o)
  if(this.hp===0){this.done=true;this.events.finish(false)}
 }
 ability(){
  if(this.cut||this.skill>0||this.done||this.phase==='dinner')return
  let h=this.hero
  this.skill=this.cooldown;this.active={tal:6,gal:7,sean:7,daniel:6,yehuda:6,michael:.45,yaron:9,elad:2.4,yariv:8}[h]
  if(h==='tal'||h==='yariv')this.protection=this.active
  if(h==='yehuda'||h==='yariv')this.freeze=this.active
  if(h==='michael'||h==='yariv')this.hp=min(this.maxhp,this.hp+(h==='michael'?45:30))
  if(h==='michael')this.pulse(4.5,175)
  if(h==='elad'){this.echo=3;this.echoT=0}
  this.ammo=this.cap;this.reload=0;this.audio('upgrade',.8,1.3)
  this.speak([h,crew[h][4]],true);this.pop(crew[h][2],2)
 }
 pulse(size,damage){
  this.shake=.08;this.audio('crash',.58,.72)
  for(const e of [...this.enemies])if(dist(this.p,e)<size&&this.see(this.p,e))this.hurt(e,damage)
  this.shots.length=0
  for(let i=0;i<32;i++){
   let a=i*PI/16
   this.fx.push({x:this.p.x,z:this.p.z,y:.37,vx:cos(a)*8,vz:sin(a)*8,vy:1,ttl:.6,life:.6,size:.48,icon:crew[this.hero][6]})
  }
 }
 refill(){if(!this.cut&&this.phase!=='dinner'&&!this.reload&&this.ammo<this.cap){this.reload=this.has(5)?.52:1.04;this.audio('rack',.83,this.has(5)?2:1.05)}}
 swap(){if(this.cut||this.phase==='dinner')return;this.swapAt=this.time;this.gun=1-this.gun;this.fire=.16;this.audio('toast',.7,1.2);this.pop(this.gun?'PANINI  •  SIX-BARREL SPREAD':'CC-9000  •  AUTO',1)}
 aim(){
  const p=this.p
  return this.enemies.map(e=>{
    let d=dist(p,e),a=abs(delta(angle(p,e)-p.a)),w=atan2(e.boss?.33:.275,d)+(this.save.mode===0?.11:.054)
    return {e,d,a,w}
  }).filter(o=>o.a<o.w+(this.gun?.18:0)&&this.see(p,o.e)).sort((a,b)=>a.a-b.a+(a.d-b.d)*.012)
 }
 shoot(){
  if(this.cut||this.fire>0||this.reload>0||this.done||this.phase==='dinner')return
  if(this.ammo<=0){this.refill();return}
  let p=this.p,h=this.active>0?this.hero:'',heavy=this.gun||h==='daniel',spray=h==='sean'||h==='gal'
  this.shotAt=this.time;this.rounds++;this.fire=(heavy?.57:.156)*(this.has(7)?.7:1)*(this.toast>0||this.rule===1?.59:1)
  if(!this.unlimited())this.ammo=max(0,this.ammo-(this.gun?3:1));this.recoil=1;this.shake=heavy?.052:.017
  this.audio(heavy?'toast':'pew',heavy?.7:.4,.95+random()*.22)
  if(heavy)this.audio('blam',.80,.96+random()*.08)
  else this.audio('blam',.24,1.94+random()*.14)
  const special=this.charge>=10
  const color=special?0xff60cf:heavy?0xffa428:0x65fffd
  let targets=this.aim(),hit=targets.length>0
  if(hit){
   this.landed++
   if(special){
    this.charge=0;this.overload=.5
    this.audio('crash',.52,1.44)
    this.shake=.054;this.pop('REPLY ALL  •  CC’D THE ENTIRE FLOOR',1.6)
    for(let e of [...this.enemies]){
     if(this.see(p,e)&&dist(e,p)<10){
      trace(this,e.x,.55,e.z,color,.22)
      this.hurt(e,62)
     }
    }
    this.shots.length=0
   }else{
    this.charge=min(10,this.charge+(heavy?3:1))
    if(this.charge===10){this.audio('upgrade',.33,1.8);this.pop('REPLY ALL  •  NEXT HIT',.9)}
   }
  }
  for(let o of targets.slice(0,heavy?7:spray?3:1)){
    let value=heavy?max(24,78-o.d*6):19
    if(h==='tal'||h==='daniel'||spray)value*=h==='tal'?2:1.7
    this.hurt(o.e,value*(this.has(3)?1.35:1))
    trace(this,o.e.x,.51,o.e.z,color)
  }
  if(!hit||heavy||spray){
   for(let i=0;i<(heavy?6:spray?3:1);i++){
    let a=p.a+(heavy?(i-2.5)*.071:spray?(i-1)*.14:0),d=.1
    while(d<16&&!'#XB'.includes(this.tile(p.x+sin(a)*d,p.z-cos(a)*d)))d+=.072
    const x=p.x+sin(a)*(d-.09),z=p.z-cos(a)*(d-.09),y=.555+d*(p.pitch+(heavy?(random()-.5)*.09:0))
    trace(this,x,y,z,color)
    if(heavy||spray)this.fx.push({x:p.x,z:p.z,y:.46,vx:sin(a)*12,vz:-cos(a)*12,vy:.72,ttl:min(.48,d/12),life:.48,size:.21,icon:heavy?3:h==='sean'?2:4})
    this.burst({x,z},null,2,y,color)
   }
  }
  if(!this.ammo)this.refill()
 }
 launch(e,a,icon,v=2.4,bounce=0){
  if(this.rule===1)v*=1.32
  this.shots.push({x:e.x,z:e.z,y:.52,vx:sin(a)*v,vz:-cos(a)*v,icon,size:icon==null?.215:.29,life:5,bounce,from:e})
 }
 attack(e){
  let a=angle(e,this.p),type=e.type,f=e.frenzy,s=1+.11*this.save.mode
  e.anim=1.05
  if(type==='gal'&&f){
   // The new manager brings in his own flying saucers for the team off-site.
   e.petition=(e.petition||0)+1
   if(e.petition%2===1){
    this.pop(e.petition===1?'GAL APPROVED FIRST CONTACT':'ALIENS  •  TL;DR REQUESTED',1.25)
    for(let k=-2;k<=2;k++)this.launch(e,a+k*.31,k%2?'gag2':'gag3',2.25*s,1)
    e.stamp=1.05;return
   }
  }
  if(['michael','gal','toastbot'].includes(type)){
    e.rush=type==='toastbot'?.36:.71;e.angle=a
    if(type!=='toastbot')this.audio('toast',.35,.85)
    if(f)for(let t of [-.34,.34])this.launch(e,a+t,type==='gal'?'gag2':type==='michael'?'gag5':bosses[type][1],2.4*s)
    return
  }
  const count={invite:1,monitor:3,daniel:6,yaron:3,elad:3,yehuda:4,sean:5,yariv:4,tal:3,copier:7}[type]
  const icon=type==='copier'?null:bosses[type]?.[1]
  for(let i=0;i<count;i++)this.launch(e,a+(i-(count-1)/2)*(type==='daniel'?.25:.21),icon,(type==='yaron'?3.05:2.12+f*.47)*s,type==='yaron'?2:0)
  if(type==='copier'||(type==='elad'&&f))for(let j=0;j<12;j++)this.launch(e,j*PI/6+this.time, type==='elad'?10:14,1.47*s)
  if(type==='tal'||type==='yariv'){e.turn*=-1;if(f){this.burst(e,icon);Object.assign(e,this.location(3.8,true))}}
 }
 think(e,dt){
  const p=this.p,d=dist(p,e),a=angle(e,p),los=this.see(e,p)
  e.stamp=max(0,(e.stamp||0)-dt)
  e.hit-=dt;e.anim-=dt;e.guard=max(0,(e.guard||0)-dt)
  if(this.freeze>0)return
  if(!e.aggro&&((los&&d<6.1)||d<2.8))e.aggro=true
  if(!e.aggro)return
  if(e.rush>0){
   e.rush-=dt;this.move(e,sin(e.angle)*dt*5.3,-cos(e.angle)*dt*5.3)
   if(dist(e,p)<.55){this.damage(e.boss?21:12,e);e.rush=0}
   return
  }
  if(e.wind>0){e.wind-=dt;if(e.wind<=0&&los)this.attack(e);return}
  e.cd-=dt
  const melee=e.type==='toastbot',charger=['michael','gal'].includes(e.type)
  if(e.cd<=0&&los&&d<(melee?1.9:charger?4.1:7.6)){
    e.wind=e.boss?.48:.34;e.cd=(e.boss?1.65-e.frenzy*.38:melee?1.08:2.55+random()*.8)*(this.save.mode===0?1.2:1);return
  }
  let x=0,z=0,v=e.boss?.95:melee?1.06:.78
  if(!this.see(e,p,true)){
    const next=this.field.get(floor(e.x)+100*floor(e.z))?.prev
    if(next){let b=angle(e,next);x=sin(b);z=-cos(b)}
  }else{
    let push=d>(melee?.68:charger?2.3:3.3)?1:d<(melee?.43:1.6)?-.7:0
    let strafe=melee?0:sin(this.time*1.7+e.id)*e.turn*(e.boss?1:.56)
    x=sin(a)*push+cos(a)*strafe;z=-cos(a)*push+sin(a)*strafe
  }
  for(let m of this.enemies)if(m!==e){
   let dd=dist(e,m);if(dd<.68){x+=(e.x-m.x)*2;z+=(e.z-m.z)*2}
  }
  this.move(e,x*v*dt,z*v*dt)
  if(d<.48)this.damage(10,e)
 }
 step(dt,input){
  if(this.done||this.asking)return
  if(this.cut){advance(this,dt);input.mx=input.my=0;return}
  if(this.phase==='duel'&&!this.endless&&!this.voted&&this.next<=.15&&!(this.watching&&this.watching.clock<4.7&&this.watching.activated<0)){
   this.voted=true;this.asking=true
   if(this.events.vote)this.events.vote()
   else this.decide(0)
   return
  }
  this.time+=dt;if(this.awake)this.tickRadio(dt)
  const p=this.p
  for(let prop of ['bonus','skill','active','protection','ouch','dash','rush','fire','hits','toast','freeze','chainT','fieldT','overload'])this[prop]=max(0,this[prop]-dt)
  this.recoil=max(0,this.recoil-dt*7);this.shake=max(0,this.shake-dt*.32)
  if(this.reload>0){this.reload=max(0,this.reload-dt);if(!this.reload)this.ammo=this.cap}
  if(this.echo&&((this.echoT-=dt)<=0)){this.pulse(6,59);this.echo--;this.echoT=.79}
  if(!this.fieldT)this.nav()
  p.a=delta(p.a+input.turn*dt*2.3+input.mx);p.pitch=clamp(p.pitch-input.my,-.34,.34)
  input.mx=input.my=0
  if(input.doDash&&this.dash<=0){
    this.rush=.17;this.dash=this.has(4)?.77:1.55;this.audio('dash');this.dashAngle=p.a+atan2(input.x,input.y||(!input.x?1:0))
  }
  input.doDash=false
  this.walk=min(1,hypot(input.x,input.y));this.bob+=dt*9*this.walk
  let v=dt*2.56*(this.has(8)?1.2:1)*(this.active&&this.hero==='gal'?1.93:1)/max(1,hypot(input.x,input.y))
  if(this.rush>0)this.move(p,sin(this.dashAngle)*dt*9,-cos(this.dashAngle)*dt*9)
  else this.move(p,(input.x*cos(p.a)+input.y*sin(p.a))*v,(input.x*sin(p.a)-input.y*cos(p.a))*v)
  this.roll+=(input.x*-.022-this.roll)*dt*8
  if(this.walk||this.rounds||this.helped||this.time>=7.8||this.rush)this.awake=true
  crewTick(this,dt,input)
  if(this.cut)return
  if(input.fire)this.shoot()
  for(let i of [...this.items]){
    if(this.phase==='dinner'&&(i.kind!=='goal'||this.time-this.dinnerAt<1.35))continue
    if(dist(p,i)<.63&&this.see(p,i)){
      if(this.phase==='exit'&&i.kind==='goal'){this.done=true;this.events.finish(true);return}
      this.collect(i);if(this.done||this.cut)return
    }
  }
  if(this.phase==='duel'&&!this.boss&&(this.endless||this.voted||this.next>.15)&&(this.next-=dt)<=0)this.nextBoss()
  if(this.awake)for(let e of [...this.enemies]){
   const x=e.x,z=e.z
   this.think(e,this.bonus>0&&this.level===2?dt*.5:dt)
   const dx=e.x-x,dz=e.z-z,m=hypot(dx,dz)
   e.speed=m/dt
   if(m>.00001&&m<.3){
    e.stride=(e.stride||0)+m/1.15
    const lateral=(dx*cos(p.a)+dz*sin(p.a))/m
    if(abs(lateral)>.17)e.dir=Math.sign(lateral)
   }
  }
  for(let i=this.shots.length-1;i>=0;i--){
    let b=this.shots[i]
    if(!b||this.freeze>0)continue
    if((this.bonus>0&&this.level===1||this.rescue>0&&this.help==='gal')&&dist(p,b)<1.5){this.score+=10;this.burst(b,12,2);this.shots.splice(i,1);continue}
    b.life-=dt
    if(!b.reflected&&(this.active>0&&this.hero==='yaron'||this.rescue>0&&this.help==='yaron')&&dist(p,b)<1.2){
      let a=angle(b,b.from);b.vx=sin(a)*5;b.vz=-cos(a)*5;b.reflected=true;b.icon=7;this.audio('toast',.35,1.8)
    }
    if('#XB'.includes(this.tile(b.x+b.vx*dt,b.z))){if(b.bounce-->0)b.vx*=-1;else b.life=0}
    if('#XB'.includes(this.tile(b.x,b.z+b.vz*dt))){if(b.bounce-->0)b.vz*=-1;else b.life=0}
    b.x+=b.vx*dt;b.z+=b.vz*dt
    if(!b.reflected&&dist(b,p)<.27){this.damage(b.from.boss?13:9,b);b.life=0}
    if(b.reflected){
      let e=this.enemies.find(o=>dist(o,b)<.47);if(e){this.hurt(e,80);b.life=0}
    }
    if(b.life<=0)this.shots.splice(i,1)
  }
  this.fx=this.fx.filter(b=>{b.ttl-=dt;if(!b.line){b.x+=dt*b.vx;b.z+=dt*b.vz;b.y+=dt*b.vy;b.vy-=dt*(b.word?1:5)}return b.ttl>0})
 }
}
export {angle,delta,dist}
