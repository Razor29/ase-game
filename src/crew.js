import {offices,watch,act,advance} from './skits.js'
import {crew} from './lore.js'

// Green badges belong to the real team. Only the copier spawns enemies.
const cast=[
 ['sean','daniel','yaron'],
 ['gal','yaron','daniel'],
 ['elad','daniel','yariv'],
 ['yariv','gal','sean']
]
const positions=[
 [[8.52,12.86],[10.49,13.25]],
 [[8.49,12.66],[10.57,12.81]],
 [[8.55,13.21],[10.48,13.29]],
 [[8.53,12.83],[10.6,12.72]]
]
const bits={
 sean:['I asked Claude to boil one egg.','It provisioned a chicken.','Put it on my tab.','I paid per token. Run!','It laid ANOTHER invoice.','Eggs are in beta.','You just voided the warranty.'],
 daniel:['I ported it to the toaster.','Six slices. Zero tests.','The toaster has admin rights.','Deploying grilled cheese.','It’s a hotfix. Eat it.','Now with dark mode!','I was using that bug!'],
 gal:['Who’s chairing the alien briefing?','Yariv’s away. You report to me.','Can we expense this as a team outing?','I’ve approved my promotion.','42 km for THIS bourekas?','Can someone summarize the aliens?','Is anyone keeping that monitor?'],
 yaron:['Does it take AAA batteries?','Say ping-pong. I dare you.','Menash owes me lunch at Lux.','That was the warm-up.','Check Sean’s bag.','This is TRAINING.','Out! I saw the line.'],
 michael:['The cow ate grass. We’re good.','I tapped out. He’s five feet tall.','Phuket office. Mind the tide.','Left hook. Zero carbs.','That toaster is a hate crime.','My desk just floated away.','That one was breaded.'],
 yehuda:['Who certified the grass?','I need the cow’s maiden name.','Show me the butcher’s CV.','Hold still for inspection.','Your grill has a gap year.','Who supervised the supervisor?','The steak passed. Plate failed.'],
 elad:['Explain the flat minimap.','I have a short video. 58 min.','The Earth is a serving tray.','Nobody fall off the map.','I see a curve. Reboot.','Watch it at 2×.','Clearly a staged event.'],
 tal:['Is this the first-class lift?','I don’t do tap champagne.','Which floor is the sommelier?','I bought us extra lives.','This coffee has one star.','I’ve tipped the elevator.','Send the bill to my other bill.'],
 yariv:['Tal, this is a printer.','I’m off. Why aren’t you online?','Read page 418 before stirring.','Quick sync. Cameras on.','Can you unmute the dog?','Beach Wi-Fi. Be brief.','Let’s do a retro about that.']
}
const greetings=[
 ['I asked Claude to boil one egg.','It just expensed a chicken.','It named her Production.'],
 ['I signed us up for a 42K.','For charity?','No. The good bourekas is 42 km away.'],
 ['Explain why the Earth is round.','My toast always lands flat.','Finally. Peer review.'],
 ['I’m boarding. No decisions till I land.','As your successor, I’ve made three.','Gal. I’m boarding the elevator.']
]
const badges={
 sean:'UNLIMITED AMMO',daniel:'TOASTER OVERDRIVE',gal:'SHOT VACUUM',yaron:'RETURN SERVES',yehuda:'FREEZE INSPECTION',
 michael:'KETO HEAL',elad:'FLAT EARTH PULSE',yariv:'PAID TIME OFF',tal:'EXPENSE SHIELD'
}
const {floor,sin,cos,max,min,hypot,abs}=Math
const gap=(p,q)=>hypot(p.x-q.x,p.z-q.z)
function actor(type,[x,z],i){
 return {type,x,z,id:i,home:{x,z},joined:false,act:0,wait:0,cool:1.3,banter:0,anim:0,speed:0,phase:0,
   stride:0,dir:i%2?-1:1,patrol:1,stage:0,say:'',talk:0,clock:i*.71,pellets:0,seen:false}
}
export function staff(g){
 g.staff=[];g.helped=0;g.help=null;g.rescue=0;g.buddy=null;g.bullets=[];g.contact=null;g.commentT=0
 if(g.endless){g.rooms=[];g.souvenirs=0;return}
 let names=cast[g.level].filter(h=>h!==g.hero)
 g.staff=positions[g.level].map((p,i)=>actor(names[i],p,i))
 offices(g,actor)
 g.duo=cast[g.level].slice(0,2).includes(g.hero)?null:greetings[g.level]
 const [a,b]=g.staff
 // On short floors, don't let a machine step into the opening exchange.
 for(const e of g.enemies)if(gap(g.p,e)<3.4)e.cd+=2.5
 talk(a,g.duo?.[0]||bits[a.type][1],2.6)
 b.anim=.72
}
function talk(a,s,sec=2.65){a.say=s;a.talk=sec;a.anim=1.08}
function recruit(g,a){
 const h=a.type
 if(a.joined||g.phase==='dinner')return
 if(a.room)act(g,a.room)
 if(g.buddy)g.buddy.wait=0
 a.joined=true;g.helped++;g.buddy=a;g.help=h;g.rescue=8;g.commentT=0
 g.score+=350;g.skill=max(0,g.skill-2);g.audio('upgrade',.47,1+.09*g.helped)
 g.burst(a,crew[h][6],6)
 for(let f of g.staff)f.talk=0
 if(!a.room)talk(a,bits[h][3])
 else a.anim=1.1
 if(h==='tal'||h==='yariv')g.protection=max(4,g.protection)
 if(h==='yariv')g.skill=0
 if(h==='michael')g.hp=min(g.maxhp,g.hp+45)
 if(h==='yehuda')g.freeze=max(g.freeze,3.7)
 if(h==='elad')g.pulse(4.6,80)
 if(h==='daniel')g.toast=max(g.toast,8)
 if(h==='sean'){g.ammo=g.cap;g.reload=0}
 if(g.helped===g.staff.length){
  g.score+=2000;g.hp=g.maxhp;g.pop('FULL ATTENDANCE!  +2,000  •  FULL HP',2.2)
 }
}
export function callCrew(g){
 if(g.done)return
 if(g.cut){advance(g,0,true);return}
 if(g.phase==='dinner'){
  const dog=g.staff[0]
  if(dog&&gap(dog,g.p)<3.3&&g.see(g.p,dog)){g.audio('jesse',.55);talk(dog,'Best employee. Again.',2)}
  return
 }
 if(g.contact){if(g.contact.room?.auto)act(g,g.contact.room);else recruit(g,g.contact);g.contact=null}
}
export function claimScene(g,i){
 if(g.endless||g.cut||g.phase!=='fetch')return
 const scene=g.rooms.find(s=>!s.auto&&s.activated<0&&Math.abs(s.x-i.x)<1&&i.z-s.z<3)
 if(scene)recruit(g,scene.actor)
}
export function safeDinner(g){
 g.staff=[];g.buddy=null;g.contact=null;g.rescue=0;g.bullets=[];g.help=null
 if(!g.hero||g.phase!=='dinner')return
 const dog=actor('jesse',[g.extra.x-1.7,g.extra.z+.38],0)
 g.staff.push(dog);g.fx=[];g.overload=0;g.recoil=0;g.fire=0;g.skill=g.active=g.echo=0
 g.audio('jesse',.65);g.speak(['jesse','It’s 17:59. I can hear the bag from here.'],true)
}
function stride(g,a,x,z,speed,dt){
 let d=hypot(x-a.x,z-a.z),v=min(speed*dt,d)
 if(d<.07)return
 let oldX=a.x,oldZ=a.z
 g.move(a,(x-a.x)*v/d,(z-a.z)*v/d,.12)
 let dx=a.x-oldX,dz=a.z-oldZ,m=hypot(dx,dz)
 if(m<.00001)return
 a.speed=m/dt
 a.stride+=m/(a.type==='jesse'?.7:1.15)
 let lateral=(dx*cos(g.p.a)+dz*sin(g.p.a))/m
 if(abs(lateral)>.18)a.dir=Math.sign(lateral)
}
function fire(g,a,foe){
 const icon=crew[a.type][6],count=a.type==='daniel'?3:1
 g.audio('pew',.13,1.6)
 for(let i=0;i<count;i++){
  g.bullets.push({x:a.x,z:a.z,y:.56,target:foe,owner:a,icon,age:0,curve:i-(count-1)/2})
 }
}
// Arcade assists are separate from both the player's shots and hostile projectiles.
function shots(g,dt){
 g.bullets=g.bullets.filter(b=>{
  let d=gap(b,b.target)
  b.age+=dt
  if(b.target.hp<=0||b.age>1.45||!g.see(b,b.target))return false
  if(d<.25){
   const foil=b.target,owner=b.owner
   g.hurt(foil,owner.type==='daniel'?10:owner.type==='michael'?39:26)
   if(foil.hp<=0&&g.commentT<=0){talk(owner,bits[owner.type][6]);g.commentT=4}
   return false
  }
  let u=(b.target.x-b.x)/d,v=(b.target.z-b.z)/d,r=dt*5.6,s=b.curve*max(0,.62-b.age*2.2)
  b.x+=(u+v*s)*r;b.z+=(v-u*s)*r;b.y=.51+sin(b.age*8)*.09
  return true
 })
}
function dogStep(g,a,dt){
 const d=gap(g.p,a)
 if(!a.seen&&d<4.6&&g.see(g.p,a)){talk(a,'17:59:59. You’re cutting it close.');a.seen=true}
 const off=sin(g.time*2.3)
 stride(g,a,g.extra.x+off*1.4,g.extra.z-.4+.38*cos(2.3*g.time),2.13,dt)
}
// The green crew act in the room itself. Walking over or calling one brings them along.
export function crewTick(g,dt,input){
 watch(g,dt,input)
 g.commentT-=dt;g.rescue=max(0,g.rescue-dt)
 if(!g.staff.length&&!g.bullets.length)return
 shots(g,dt)
 let pick=null,rank=10
 const p=g.p,ca=cos(p.a),sa=sin(p.a)
 for(let a of g.staff){
  let h=a.type,d=gap(p,a)
  a.speed=0;a.clock+=dt;a.talk=max(0,a.talk-dt);a.anim=max(0,a.anim-dt);a.cool-=dt
  if(h==='jesse'){dogStep(g,a,dt);continue}
  let view=g.see(p,a,true),dx=a.x-p.x,dz=a.z-p.z
  const ahead=(dx*sa-dz*ca)/max(.001,d),side=abs(dx*ca+dz*sa)
  if(!a.joined&&view&&d<4.3&&(ahead>.52||d<1.35)&&d+side*2-(a.talk?.25:0)<rank){
    rank=d+side*2-(a.talk?.25:0);pick=a
  }
  if(!a.joined){
   if(!g.helped&&a.id<2){
    if(a.id===1&&g.time>2.65&&!a.stage){a.stage=1;talk(a,g.duo?.[1]||bits[h][0])}
    if(!a.id&&g.time>5.36&&!a.stage){a.stage=1;talk(a,g.duo?.[2]||bits[h][2])}
   }
   if(a.room)continue
   if(!a.talk&&(a.id>1||g.time>7.95||g.helped)){
    const at=a.home
    if(a.wait>0)a.wait-=dt
    else{
     let x=at.x+a.patrol*(a.id>1?.86:.48)
     stride(g,a,x,at.z,h==='gal'?1.9:1.1,dt)
     if(!a.speed||abs(x-a.x)<.08){a.patrol*=-1;a.wait=1.1+a.id*.21;a.anim=1.02}
    }
   }
   continue
  }
  if(a.room&&a.room.age<1.5)continue
  if(a!==g.buddy){a.wait+=dt;a.talk=0;continue}
  const near=g.enemies.filter(e=>!e.boss&&gap(a,e)<5.5&&g.see(a,e,true)).sort((e,f)=>gap(a,e)-gap(a,f))[0]
  if(a.pellets&&a.anim<=.56){
   if(near)fire(g,a,near)
   a.pellets=0
  }
  if(near&&a.cool<=0&&!a.anim&&g.phase!=='duel'){
   a.anim=1.09;a.pellets=1;a.cool=2.7
  }
  if(a.anim<.04||d>4.5){
    // Run just ahead along the path, leaving the line of fire clear.
    let aim=g.route[max(0,g.route.length-4)]||p,dir=a.id%2?1:-1
    let tx=aim.x+ca*dir*.84,tz=aim.z+sa*dir*.84
    if(!g.clear(tx,tz,.15)){tx=aim.x;tz=aim.z}
    if(!g.see(a,{x:tx,z:tz},true)||d>5.1){
     const next=g.field.get(floor(a.x)+floor(a.z)*100)?.prev
     tx=next?.x??p.x;tz=next?.z??p.z
    }
    if(hypot(tx-a.x,tz-a.z)>.36)stride(g,a,tx,tz,d>4.2?3.9:h==='gal'?3.08:2.63,dt)
  }
  if(!a.talk&&g.commentT<=0&&d<4.4&&ahead>.6&&g.time>5){
   talk(a,bits[h][4+a.banter++%2]);g.commentT=7
  }
 }
 const s=g.watching
 if(s&&s.activated<0&&gap(s,p)<4.8)pick=s.actor
 g.contact=pick
 if(pick?.room&&(gap(p,pick)<1.36||gap(p,pick.room)<1.74)&&g.see(p,pick)&&pick.room.activated<0){
  callCrew(g)
 }else if(pick&&!pick.room&&gap(p,pick)<1.27&&(!g.helped||g.rescue<6.5)){
  recruit(g,pick);g.contact=null
 }
}
export function staffLeave(g){
 if(!g.staff.length)return
 for(const a of g.staff)if(a.type!=='jesse')g.burst(a,crew[a.type][6],6)
 g.staff=[];g.buddy=g.contact=null;g.bullets=[];g.watching=null;g.rooms=[]
}
export function badge(g){return badges[g.help]||''}
