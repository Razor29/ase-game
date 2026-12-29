import {floorAt} from './layout.js'
import {flair} from './style.js'
import {dice} from './modes.js'
const {sin,cos,hypot,min,max,atan2,PI,round,floor,abs}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const swing=a=>atan2(sin(a),cos(a))
// Everything here is addressed to you.
export const kinds={
 news:    {icon:'s6',name:'Newsletter',tip:'Slow. Endless. You never signed up.',hp:1,speed:3.9,damage:7,size:.86,points:80,color:0xffd99a},
 reply:   {icon:'envelope',name:'Reply all',tip:'Shoot it and two more people reply.',hp:1,speed:3.5,damage:8,size:.92,points:110,color:0x7fe4ff},
 urgent:  {icon:'s5',name:'URGENT!!',tip:'Waits, then comes straight at you. Sidestep it.',hp:1,speed:12.5,damage:12,size:.86,points:170,color:0xff5a3c},
 question:{icon:'s4',name:'“A friend is asking…”',tip:'Weaves about. Takes two hits.',hp:2,speed:3,damage:9,size:1,points:150,color:0xc48bff},
 tag:     {icon:'s9',name:'@all',tip:'Fast and clingy. Shoot it first.',hp:1,speed:5.4,damage:8,size:.72,points:130,color:0x54b8ff},
 phish:   {icon:'s7',name:'Phishing',tip:'It’s on a hook. Do NOT shoot. Let it go by.',hp:1,speed:3.7,damage:0,size:.96,points:0,color:0x8dff9a},
 invite:  {icon:'meeting',name:'5-minute sync',tip:'Six hits. Runs over.',hp:6,speed:2.1,damage:18,size:1.35,points:320,color:0xff4d63},
 chair:   {icon:'s12',name:'The good chair',tip:'There is no good chair. Fourteen hits.',hp:14,speed:1.75,damage:26,size:1.95,points:900,color:0xd7e2f2},
 gold:    {icon:'s8',name:'Approved leave',tip:'Shoot it for double damage and a refill.',hp:2,speed:4.6,damage:0,size:.95,points:400,color:0xffd23c}
}
const titles=['Good morning, team','Per my last email','Quick question','Adding a few people','Yariv replied all','Mandatory security training','Friendly reminder','Moving this to a call','Looping in legal','The good chairs are gone',
 'Circling back','Sorry for the double send','Please ignore my last email','Who has AAA batteries?','Yariv replied all. Again.']
const cast=[['news'],['news','news','urgent'],['news','question','question'],['reply','reply','news'],['reply','tag','envelope'],
 ['phish','news','urgent','phish'],['question','tag','urgent'],['invite','news','reply','tag'],['phish','urgent','question','reply'],['invite','tag','urgent','reply']]
export class Mailroom{
 constructor(g,seed=1){
  Object.assign(g.boss,{ghost:true,hp:1,max:1,y:-60,x:0,z:0})
  this.g=g;this.roll=dice(seed);this.wave=0;this.rest=1.7;this.queue=[];this.clock=0;this.sent=0;this.read=0
 }
 get open(){return this.g.shots.reduce((n,s)=>n+(s.mail&&s.mail!=='phish'&&s.mail!=='gold'&&!s.gone?1:0),0)}
 get left(){return this.open+this.queue.filter(q=>q.kind!=='phish'&&q.kind!=='gold').length}
 start(){
  const n=++this.wave,{roll}=this,g=this.g
  this.title=titles[(n-1)%titles.length]
  const storm=n%5===0,list=(cast[min(n-1,cast.length-1)]).filter(k=>kinds[k])
  const count=round(6+n*1.75+(storm?5:0)),gap=max(.24,1.02-.052*n)*(storm?.62:1)
  // Early waves arrive in front of you. Later, people find your desk.
  const arc=n<3?.62:n<6?1.25:n<9?2.1:PI
  this.queue=[]
  for(let i=0;i<count;i++)this.queue.push({at:.35+i*gap,kind:storm&&i%2?'reply':roll.pick(list),off:(roll()*2-1)*arc})
  if(n%5===0)this.queue.push({at:.35+count*gap*.4,kind:'chair',off:(roll()-.5)*.5})
  if(n%3===2)this.queue.push({at:1+roll()*count*gap*.6,kind:'gold',off:.8})
  this.queue.sort((a,b)=>a.at-b.at)
  this.size=this.queue.length;this.clock=0
  g.pop('WAVE '+n+'   /   '+this.title.toUpperCase(),1.7);g.audio('call')
 }
 step(dt){
  const g=this.g
  if(this.rest>0){
   this.rest-=dt
   if(this.rest<=0)this.start()
   return
  }
  this.clock+=dt
  while(this.queue.length&&this.queue[0].at<=this.clock)this.send(this.queue.shift())
  // Never make anyone wait for the next one once the room is clear.
  if(this.queue.length&&!this.open&&this.queue[0].at-this.clock>.5)this.clock=this.queue[0].at-.5
  if(!this.queue.length&&!this.left){
   this.rest=2.3
   for(const s of g.shots)if(s.mail)s.gone=true
   const n=min(18,g.maxHP-g.hp);g.hp+=max(0,n)
   flair(g,.5,300+100*this.wave);g.audio('upgrade',.5,1.2)
   g.pop('INBOX ZERO'+(n>0?'   /   +'+n+' HP':''),1.3)
   if(this.wave%3===0)g.perkDue=true
  }
 }
 send({kind,off}){
  const {p,room}=this.g,a=p.a+off,far=13
  let x=clamp(p.x+sin(a)*far,-room.x-.1,room.x+.1),z=clamp(p.z-cos(a)*far,-room.z-.1,room.z+.1)
  // Backed into a corner, there may be no room on that side. Use the other.
  if(hypot(x-p.x,z-p.z)<5){x=clamp(p.x-sin(a)*far,-room.x,room.x);z=clamp(p.z+cos(a)*far,-room.z,room.z)}
  this.post(kind,x,2.7+this.roll()*1.5,z)
 }
 post(kind,x,y,z,extra={}){
  const k=kinds[kind],g=this.g,v=k.speed*(1+min(.5,this.wave*.022))*g.tune.shotSpeed
  g.shots.push({mail:kind,icon:k.icon,x,y,z,vx:0,vz:0,hp:k.hp,full:k.hp,speed:v,damage:k.damage,size:k.size,age:0,bounce:0,closest:9,phase:this.sent*1.7,owner:g.boss,
   ...(kind==='urgent'?{wait:.95}:{}),...(kind==='gold'?{side:this.sent%2?1:-1}:{}),...extra})
  this.sent++
 }
 fly(s,dt){
  const g=this.g,{p,room}=g
  s.age+=dt;s.flash=max(0,(s.flash||0)-dt)
  const d=hypot(p.x-s.x,p.z-s.z),a=atan2(p.x-s.x,s.z-p.z)
  if(s.wait>0){
   s.wait-=dt;s.y+=(p.y+1.9-s.y)*dt*2
   if(s.wait<=0){
    const to=g.ahead(s,s.speed),b=atan2(to.x-s.x,s.z-to.z)
    s.vx=sin(b)*s.speed;s.vz=-cos(b)*s.speed;s.dive=(p.y+.75-s.y)/max(.1,hypot(to.x-s.x,to.z-s.z)/s.speed)
    g.audio('pew',.3,.7)
   }
   return true
  }
  const start={x:s.x,y:s.y,z:s.z}
  if(s.mail==='urgent')s.y=max(p.y+.3,s.y+s.dive*dt)
  else if(s.mail==='gold'){
   // Crosses the room in front of you and leaves. Leave is like that.
   s.heading??=a+s.side*1.05
   s.vx=sin(s.heading)*s.speed;s.vz=-cos(s.heading)*s.speed;s.y=p.y+1.7+.35*sin(s.age*3)
  }else{
   const weave=s.mail==='question'?.95*cos(s.age*2.6+s.phase):s.mail==='tag'?.5*sin(s.age*5+s.phase):.18*sin(s.age*2+s.phase)
   const heading=s.past?s.past:a+weave*min(1,d/3)
   s.vx=sin(heading)*s.speed;s.vz=-cos(heading)*s.speed
   const height=p.y+.8+min(2.2,max(0,d-1.6)*.25)
   s.y+=(height-s.y)*min(1,dt*3.2)
   // A phishing mail you ignore drifts by without a scratch.
   if(s.mail==='phish'&&!s.past&&d<1.7)s.past=a+.55*(sin(s.phase)<0?-1:1)
  }
  s.x+=s.vx*dt;s.z+=s.vz*dt
  s.y=max(s.y,floorAt(room,s.x,s.z)+.42)
  if(s.mail==='phish'&&s.past&&d>3.2){
   g.pop('REPORTED AS PHISHING   +250',.8);flair(g,.35,250);g.power(1);this.read++;g.audio('ping',.4,1.2);return false
  }
  if(abs(s.x)>room.x+.8||abs(s.z)>room.z+.8)return false
  const dx=s.x-start.x,dz=s.z-start.z,t=clamp(((p.x-start.x)*dx+(p.z-start.z)*dz)/(dx*dx+dz*dz||1),0,1)
  const near=hypot(start.x+dx*t-p.x,start.z+dz*t-p.z)
  if(s.mail!=='phish'&&s.mail!=='gold'&&near<.24+s.size*.24&&s.y<p.y+1.6&&s.y>p.y-.5){
   if(g.protection&&!g.shield&&!g.rush){g.burst(s,null,5,s.y);return false}
   if(g.shield||g.rush){
    s.gone=true;this.popped(s);g.parries++
    if(g.rush)g.perfect()
    return false
   }
   g.damage(s.damage,false,start);g.burst(s,null,8,s.y,0xff5a3c)
   return false
  }
  return s.age<26&&!g.result
 }
 popped(s){
  const g=this.g,k=kinds[s.mail]
  g.audio('ping',.42,1.1+.3*((s.phase*7)%1));g.hit=.12
  if(s.mail==='phish'){
   g.hitsTaken++;g.audio('hurt');g.streak=0;g.protection=0
   g.damage(14,false,s);if(!g.result)g.pop('YOU CLICKED THE LINK',1.1)
   return
  }
  this.read++
  flair(g,.16+.02*k.hp,s.tiny?40:k.points);g.power(.3+.1*k.hp)
  g.streak++;g.streakTime=2.2;g.bestStreak=max(g.bestStreak,g.streak)
  if(s.mail==='gold'){
   g.high=6;g.ammo=g.cap;g.reload=0;g.dash=0;g.audio('upgrade',.6,1.4);g.pop('LEAVE APPROVED   /   DOUBLE DAMAGE',1.1)
  }
  if(s.mail==='reply'&&!s.tiny)for(const side of [-1,1]){
   const a=atan2(s.x-g.p.x,g.p.z-s.z)+side*PI/2
   this.post('reply',s.x+sin(a)*.8,s.y+.3,s.z-cos(a)*.8,{tiny:true,size:.56,damage:5})
  }
  if(k.hp>4)g.fx.push({shock:true,x:s.x,z:s.z,y:floorAt(g.room,s.x,s.z,0,s.y),life:.365,ttl:.365})
 }
 // Wiped by the shield rather than shot.
 cleared(s){if(s.mail!=='phish'&&!s.gone){s.gone=true;this.read++;flair(this.g,.08,kinds[s.mail].points*.5)}}
}
