import {test} from 'node:test'
import assert from 'node:assert/strict'
import {curtain,collapse,limping} from './src/heel.js'
import {spill} from './src/cans.js'
import {lines,tape} from './src/voice.js'
import {workload} from './src/burnout.js'
import {toneOf,tones} from './src/telegraph.js'
import {lampsFor} from './src/light.js'
import {beats as film,warp,pan} from './src/opening.js'
import {Board,cleanName,isPublic,address,publicKey} from './src/board.js'
import {ladder,signup} from './src/pages.js'
import {statSync,readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
import * as T from 'three'
import {film as paint,veil,quad,scrap} from './src/spare.js'
import {shelve,packing,twin} from './src/sheets.js'
import {MouseLook} from './src/mouse.js'
import {Score,trackFor,screenTrack} from './src/score.js'
import {alignedDisc} from './src/frisbee.js'
import {Run,inside,angle,delta,dist} from './src/combat.js'
import {tour,names,moveNames,roster} from './src/lore.js'
import {floorAt} from './src/layout.js'
import {blocked,supplies} from './src/arena.js'
import {trickShot,sendBack} from './src/volley.js'
import {eclipses} from './src/footwork.js'
import {cue,stately,stage,acts as share,upgrade,deploy,agenda} from './src/sasson.js'
import {foresee} from './src/foresight.js'
import {arrivals,beats,runtime} from './src/arrivals.js'
import {shadowSize,sassonPose} from './src/entrance.js'
import {acts} from './src/skits.js'
import {tune,perks,conditions,difficulties} from './src/tune.js'
import {saga,isSaga,episodeTune,pairs,pairTune,shift,shiftTune,offers,daily,tally,stars,levelOf,inviteLink,readInvite,shareDaily} from './src/modes.js'
import {kinds} from './src/inbox.js'

const silent={play(){},song(){},finish(){}}
const idle=()=>({fire:false,x:0,y:0,turn:0,mx:0,my:0})
test('nine distinct rivals, nine arenas, Jesse is never a selectable enemy',()=>{
 assert.equal(new Set(names).size,9)
 assert.equal(new Set(tour.map(d=>d.wall)).size,9)
 assert.ok(!names.includes('jesse')&&acts.jesse)
 for(const d of tour){
  assert.ok(acts[d.id])
  for(const move of d.moves)assert.ok(moveNames[move])
 }
 assert.ok(!names.includes('amir')&&roster[9].id==='amir')
 assert.throws(()=>new Run(10,silent))
})
test('the stamp locks its location and a sideways dash escapes it',()=>{
 const g=new Run(0,silent)
 g.windup()
 const [circle]=g.zones
 assert.ok(inside(circle,g.p))
 for(let i=0;i<17;i++)g.step(1/60,{...idle(),x:1,doDash:i===0})
 assert.ok(!inside(circle,g.p))
 g.attack()
 assert.equal(g.hp,100)
})
test('player and attacks pause during the second phase reveal',()=>{
 const g=new Run(1,silent)
 g.windup()
 const wind=g.boss.wind
 g.hurt(g.boss.max/2)
 const t=g.time
 for(let i=0;i<60*60;i++)g.step(1/60,{...idle(),fire:true,x:1,doJump:true,doDash:true,mx:.5})
 assert.equal(g.cutIn,true)
 assert.equal(g.time,t)
 assert.equal(g.p.a,0)
 assert.equal(g.p.y,0)
 assert.equal(g.boss.wind,wind)
 assert.equal(g.p.x,0)
 assert.equal(g.rounds,0)
 g.continueFight()
 assert.equal(g.cutIn,false)
 const shield=g.protection
 // Advance past the few frames of hit stop from the triggering shot.
 for(let i=0;i<6;i++)g.step(1/60,idle())
 assert.ok(g.time>t&&g.protection>0)
 g.continueFight()
 assert.ok(g.protection<shield)
})
test('no free win for standing still, and the result is emitted once',()=>{
 let calls=0
 const g=new Run(2,{...silent,finish(won){assert.equal(won,false);calls++}})
 for(let k=0;k<2400;k++)g.step(1/60,idle())
 assert.equal(calls,1)
})
test('the whole campaign is winnable with manual horizontal and vertical aim',()=>{
 const oldRandom=Math.random
 try{
  // Reproduce the same turn timing across runs.
  Math.random=()=>.45
  for(const [i,data] of tour.entries()){
   const g=new Run(i,silent)
   g.swap()
   for(let k=0;k<2400&&!g.done;k++){
    if(g.cutIn)g.continueFight()
    if(g.charge===10)g.ability()
    // Simulate player mouse input at a limited turn speed.
    const mx=Math.max(-.045,Math.min(.045,delta(angle(g.p,g.boss)-g.p.a)*.22))
    const distance=dist(g.p,g.boss)
    const my=(g.p.pitch-Math.atan2(g.boss.y-g.p.y,distance))*.24
    g.step(1/60,{...idle(),mx,my,x:.7*Math.sign(Math.sin(1.56*g.time)),y:distance>4.5?1:0,doJump:distance>6&&k%60===0,fire:true,doDash:g.boss.wind>0&&g.boss.wind<.19})
   }
   assert.ok(g.done&&g.result==='win'&&g.boss.enraged,data.id)
  }
 }finally{Math.random=oldRandom}
})

test('no camera rotation from movement, boss AI, hits, charge or dash',()=>{
 for(const i of [0,1,2,8]){
  const g=new Run(i,silent)
  g.step(.01,{...idle(),mx:1.45,my:-.2})
  for(let n=0;n<600;n++)g.step(1/60,{...idle(),x:Math.cos(n*.05),doDash:n%120===0})
  assert.equal(g.p.a,1.45)
  assert.equal(g.p.pitch,.2)
 }
})
test('Elad releases a physical disc only after the windup. A hit knocks you back',()=>{
 const g=new Run(1,silent)
 g.windup()
 assert.equal(g.zones.length,0)
 for(let i=0;i<55;i++)g.step(1/60,idle())
 assert.equal(g.shots.length,0)
 for(let i=0;i<25;i++)g.step(1/60,idle())
 const disc=g.shots[0]
 assert.ok(disc.disc&&Math.abs(disc.x)>.2)
 assert.equal(g.hp,100)
 const p={...g.p}
 for(let i=0;i<60;i++)g.step(1/60,idle())
 assert.equal(g.hp,81)
 assert.ok(dist(g.p,p)>.5)
 assert.equal(g.shots.length,0)
})
test('a well-aimed shot returns a disc, even if the boss is outside the crosshair',()=>{
 const g=new Run(1,silent)
 g.windup()
 for(let i=0;i<90;i++)g.step(1/60,idle())
 const s=g.shots[0]
 g.p.a=angle(g.p,s);g.p.pitch=Math.atan2(s.y-.865,dist(g.p,s))
 assert.ok(!g.onTarget())
 assert.equal(alignedDisc(g),s)
 g.shoot()
 assert.equal(g.parries,1);assert.equal(g.boss.hp,g.boss.max)
 for(let i=0;i<50;i++)g.step(1/60,idle())
 assert.equal(g.hp,100)
 assert.equal(g.boss.hp,g.boss.max-86)
 assert.equal(g.shots.length,0)
})
test('sidestepping leaves the disc to loop back to the thrower',()=>{
 const g=new Run(1,silent)
 g.windup()
 // He follows you until the last beat, so move once he has committed.
 while(!g.boss.locked)g.step(1/60,idle())
 while(!g.shots.length)g.step(1/60,{...idle(),x:1})
 for(let i=0;i<18;i++)g.step(1/60,{...idle(),x:1})
 const s=g.shots[0]
 let far=false,inbound=false
 for(let i=0;i<117;i++){
  g.step(1/60,idle())
  if(s.age>=s.travel)far=true
  if(far&&dist(g.boss,s)<1.16)inbound=true
 }
 assert.ok(inbound)
 assert.equal(g.shots.length,0);assert.equal(g.hp,100)
})
test('Gal changes outfits every two attacks, with a call and telegraphed bursts',()=>{
 const history=[],g=new Run(0,{...silent,play(n){if(n==='call')history.push(n)}})
 let previous='',bursts=0
 for(let n=0;n<1010;n++){
  const e=g.boss
  g.step(1/60,idle())
  if(e.wind&&previous!==e.move){history.push([e.move,e.reserve]);previous=e.move}
  if(e.muzzle){bursts++;assert.ok(e.reserve)}
 }
 assert.deepEqual(history,[['stamp',false],['saucers',false],'call',['burst',true],['sweep',true],'call',['stamp',false]])
 assert.ok(bursts>=24)
 assert.equal(g.boss.week,3)
})
test('Gal locks his M16 aim. A delayed sidestep avoids the whole burst',()=>{
 for(const dodge of [false,true]){
  const g=new Run(0,silent)
  g.boss.reserve=true;g.windup()
  for(let n=0;n<100;n++)g.step(1/60,{...idle(),x:dodge&&n>47?1:0})
  assert.equal(g.hp,dodge?100:88)
 }
})
test('the rivals plant their feet and stay within the playable floor',()=>{
 for(const i of tour.keys()){
  const g=new Run(i,silent)
  for(let n=0;n<1500;n++){
   g.protection=1
   const e=g.boss,old={...e}
   g.step(1/60,{...idle(),x:Math.sin(n*.024),y:Math.cos(n*.026),doDash:n%156===0})
   assert.ok(Math.abs(e.x)<g.room.x&&Math.abs(e.z)<g.room.z)
   assert.ok(Math.abs(g.p.x)<=g.room.x&&Math.abs(g.p.z)<=g.room.z)
   for(const b of g.room.blocks){
    if(!b.hp)continue
    for(const o of [e,g.p])assert.ok(o.y>=b.height-.012||Math.max(Math.abs(o.x-b.x),Math.abs(o.z-b.z))>=b.r+.2899,g.data.id+" at "+n)
   }
   if(old.wind>0)assert.equal(dist(old,e),0)
   if(!old.rush&&!old.flight&&!e.flight)assert.ok(dist(old,e)<.075)
  }
 }
})

test('Reply All returns the planet and keeps a return already in flight',()=>{
 const g=new Run(1,silent)
 g.windup()
 for(let i=0;i<89;i++)g.step(1/60,idle())
 g.charge=10;g.ability()
 assert.equal(g.shots.length,1)
 assert.ok(g.shots[0].reflected)
 for(let i=0;i<65;i++)g.step(1/60,idle())
 assert.equal(g.boss.hp,g.boss.max-86)
 assert.equal(g.hp,100)
})
test('boss reacts differently to a missed stamp and a hit',()=>{
 let lines=[]
 for(const x of [0,1]){
  const g=new Run(0,silent)
  g.windup()
  for(let i=0;i<103;i++)g.step(1/60,{...idle(),x})
  assert.ok(g.talk>0);lines.push(g.banter)
 }
 assert.notEqual(...lines)
})

test('Daniel plays a distinct wave with every guitar stroke',()=>{
 const sounds=[]
 const g=new Run(4,{...silent,play(n){sounds.push(n)}})
 g.windup()
 assert.equal(g.boss.move,'riff')
 const thrown=new Set()
 for(let k=0;k<106;k++){g.step(1/60,{...idle(),x:1});for(const s of g.shots)thrown.add(s)}
 assert.equal(sounds.filter(n=>n==='riff').length,3)
 assert.equal(thrown.size,3)
 assert.ok([...thrown].every(s=>s.wave))
})
test('drum beats lock successive positions and the fourth hit launches six toasties on encore',()=>{
 for(const cycle of [1,3]){
  const sounds=[]
  const g=new Run(4,{...silent,play(n){sounds.push(n)}})
  g.boss.cycle=cycle;g.windup()
  const marks=[]
  for(let k=0;k<164;k++){
   if(g.zones[0]&&marks.at(-1)!==g.zones[0])marks.push(g.zones[0])
   g.step(1/60,{...idle(),x:k<66?-1:1})
  }
  assert.equal(marks.length,4)
  assert.equal(sounds.filter(n=>n==='crashkit').length,1)
  assert.equal(g.hp,100)
  assert.equal(g.shots.length,cycle===3?6:0)
  assert.ok(g.boss.exposed)
 }
})

test('arena geometry changes between fights and always starts with an open line of fire',()=>{
 const layouts=new Set()
 for(const i of tour.keys()){
  const g=new Run(i,silent)
  assert.equal(blocked(g.room,g.p,g.boss,.35),null)
  assert.ok(g.onTarget())
  assert.ok(g.room.x*g.room.z>4.18**2)
  layouts.add(JSON.stringify(g.room.blocks))
 }
 assert.equal(layouts.size,9)
})
test('cover blocks both sides until it breaks, then releases a single refill',()=>{
 const g=new Run(0,silent),b=g.room.blocks[0]
 g.p.x=g.boss.x=b.x;g.boss.z=b.z-2.68
 assert.equal(g.onTarget(),false)
 g.shoot()
 assert.equal(b.hp,2);assert.equal(g.boss.hp,g.boss.max)
 g.launch(g.boss,Math.PI,11,5)
 for(let n=0;n<55;n++)g.projectiles(1/60)
 assert.equal(g.hp,100);assert.equal(b.hp,1);assert.equal(g.shots.length,0)
 g.fire=0;g.shoot()
 assert.equal(g.boss.hp,g.boss.max)
 assert.ok(b.drop&&g.onTarget())
 g.hp=41;g.p.z=b.z
 supplies(g,.016);supplies(g,.016)
 assert.equal(g.ammo,g.cap);assert.equal(g.hp,65);assert.ok(!b.drop)
 g.fire=0;g.shoot();assert.equal(g.boss.hp,g.boss.max-9)
})
test('dashing breaks a crate, refills the dash and catches nearby enemies in the blast',()=>{
 const g=new Run(0,silent),b=g.room.blocks[1]
 g.p.x=b.x;g.p.z=b.z+1.1
 g.boss.x=b.x-2;g.boss.z=b.z
 for(let i=0;i<10;i++)g.step(.016,{...idle(),y:1,doDash:i===0})
 assert.equal(b.hp,0);assert.equal(g.hp,100);assert.ok(g.boost>3)
 assert.equal(g.dash,0);assert.equal(g.boss.hp,g.boss.max-36)
})
test('time a dash through a projectile to refill and expose a boss without rotating',()=>{
 const g=new Run(4,silent)
 g.ammo=3;g.launch({x:.17,z:g.p.z-.28},Math.PI,3,4)
 g.step(.016,{...idle(),x:1,doDash:true})
 assert.ok(g.focus>0&&g.boss.exposed>0)
 assert.equal(g.hp,100);assert.equal(g.ammo,g.cap);assert.equal(g.perfects,1)
 assert.equal(g.p.a,0);assert.equal(g.boss.hp,g.boss.max-45)
})
test('an aimed return saves the player from an egg or a bouncing serve',()=>{
 for(const i of [3,7]){
  const g=new Run(i,silent)
  g.launch(g.boss,Math.PI,2,3,i===3?{hatch:.84}:{bounce:2,ball:true})
  for(let j=0;j<18;j++)g.projectiles(1/60)
  const target=trickShot(g)
  assert.ok(target)
  g.shoot()
  assert.ok(target.back)
  for(let j=0;j<48;j++)g.projectiles(1/60)
  assert.equal(g.hp,100);assert.equal(g.parries,1)
  assert.equal(g.boss.hp,g.boss.max-(i===3?38:54));assert.equal(g.shots.length,0)
 }
})
test('the shotgun pellet pattern rewards centered close shots and partial hits',()=>{
 function shoot(x,z){
  const g=new Run(1,silent)
  g.gun=1;g.boss.x=x;g.boss.z=z
  g.shoot()
  assert.equal(g.traces.length,6)
  assert.equal(g.ammo,21)
  return g.boss.max-g.boss.hp
 }
 const close=shoot(0,.27),edge=shoot(.61,.27),far=shoot(0,-2.3)
 assert.ok(close>edge&&close>far&&far>0&&edge>0)
})
test('one power shot every eight consecutive hits, break the string on a miss',()=>{
 const g=new Run(0,silent)
 for(let i=0;i<8;i++){g.fire=0;g.shoot()}
 assert.equal(g.boss.hp,g.boss.max-(9*8+24))
 assert.equal(g.bestStreak,8)
 g.hitstop=0;g.fire=0;g.p.a=Math.PI;g.shoot()
 assert.equal(g.streak,0)
})
test('each character can be knocked out and the landing event fires exactly once',()=>{
 for(const level of tour.keys()){
  let done=0
  const g=new Run(level,{...silent,finish(won){assert.ok(won);done++}})
  g.hurt(g.boss.max,true)
  for(let j=0;j<Math.ceil((curtain[g.data.id]||curtain.anyone).ends/.016)+60;j++)g.step(.016,idle())
  assert.equal(done,1);assert.ok(g.landed)
 }
})
test('Gal changes his office routine after his first tour of reserve duty',()=>{
 const g=new Run(0,silent)
 g.boss.cycle=5;g.windup();assert.equal(g.boss.move,'soda')
})

test('jump has a single apex, no midair reset, no camera aim assist and a grounded landing',()=>{
 const g=new Run(0,silent)
 let apex=0
 for(let k=0;k<54;k++){
  g.step(1/60,{...idle(),doJump:k===0||k===17})
  apex=Math.max(apex,g.p.y)
  assert.equal(g.p.a,0);assert.equal(g.p.pitch,0)
 }
 assert.ok(apex>1.6&&apex<1.72)
 assert.ok(g.p.grounded&&g.p.y===0&&g.land>0)
})
test('jump clears a low guitar wave but does not prevent a hit at the same height',()=>{
 const g=new Run(4,silent)
 for(let k=0;k<20;k++)g.step(1/60,{...idle(),doJump:k===0})
 for(const h of [.6,2.09]){
  g.launch({x:0,z:g.p.z-.35,y:0},Math.PI,0,4,{wave:true,y:h})
  g.projectiles(.01)
  assert.equal(g.hp,h<1?100:87)
 }
})
test('the same crate supports landing, shooting from above and falling after it breaks',()=>{
 const g=new Run(0,silent),b=g.room.blocks[0]
 g.p.x=b.x;g.p.z=b.z+1.75
 for(let k=0;k<54;k++)g.step(1/60,{...idle(),doJump:k===0,y:k<24?1:0})
 assert.equal(g.p.y,b.height);assert.ok(g.p.grounded)
 b.hp=0
 for(let k=0;k<30;k++)g.step(1/60,idle())
 assert.equal(g.p.y,0)
})
test('shots from the air require pitch and get the air damage bonus',()=>{
 const g=new Run(0,silent)
 g.p.y=1.57;g.p.grounded=false
 g.shoot()
 assert.equal(g.boss.hp,g.boss.max)
 g.p.pitch=Math.atan2(-g.p.y,dist(g.p,g.boss))
 g.fire=0;g.shoot()
 assert.equal(g.boss.hp,g.boss.max-14)
})
test('each map has open pads, reachable power-ups and enough floor for long routes',()=>{
 for(const i of tour.keys()){
  const g=new Run(i,silent),room=g.room
  assert.ok(room.x*room.z>90&&room.pads.length>=2&&room.prizes.length>=2)
  for(const b of room.pads)assert.equal(floorAt(room,b.x,b.z,.29),0)
  for(const b of room.prizes)assert.ok(b.y>1&&b.y<=2.7)
  for(const b of room.blocks)for(const t of room.terrain){
   assert.ok(Math.abs(b.x-t.x)>=t.rx+b.r||Math.abs(b.z-t.z)>=t.rz+b.r,g.data.id)
  }
  Object.assign(g.p,room.pads[0])
  for(let k=0;k<34;k++)g.step(1/60,idle())
  assert.ok(g.p.y>3.6)
  Object.assign(g.p,room.prizes[0],{vy:0,grounded:true});g.ammo=3
  g.step(1/60,idle())
  assert.ok(g.high>5.8&&room.prizes[0].wait>13&&g.ammo===g.cap)
 }
})
test('ramps climb continuously from floor to deck and landing on the side never teleports',()=>{
 const g=new Run(0,silent)
 g.p.x=7.95;g.p.z=6.74
 for(let n=0;n<60;n++){
  const y=g.p.y
  g.step(1/60,{...idle(),y:1})
  assert.ok(Math.abs(y-g.p.y)<.1)
 }
 assert.equal(g.p.y,1.5)
 const m=new Run(2,silent)
 Object.assign(m.p,{x:1.36,z:4.87,y:.6,vy:-5,grounded:false})
 for(let k=0;k<30;k++){
  const old={...m.p}
  m.step(1/60,{...idle(),x:1})
  assert.ok(dist(old,m.p)<.1)
 }
})
test('all nine bosses reposition vertically on phase two and return to ground combat',()=>{
 for(const i of tour.keys()){
  const g=new Run(i,silent)
  g.hurt(Math.ceil(g.boss.max*.51))
  assert.ok(g.cutIn);g.continueFight()
  let peak=0,perched=false
  for(let j=0;j<910;j++){
   g.protection=1;g.step(1/60,idle())
   const e=g.boss
   peak=Math.max(peak,e.y)
   if(e.perch&&e.wind)perched=true
   if(perched&&e.y===0)break
  }
  assert.ok(peak>2.6&&perched&&g.boss.y===0,g.data.id)
 }
})

test('discard mouse warps and non-finite reports, never replay an oversized frame',()=>{
 const mouse=new MouseLook(),input=idle()
 mouse.move(-254,-172)
 mouse.move(24,-14)
 mouse.move(1840,-1250)
 mouse.move(NaN,19)
 mouse.flush(input,1)
 assert.equal(input.mx,24*.00238)
 assert.equal(input.my,-14*.00165)
 mouse.move(110,120);mouse.move(210,140);mouse.move(97,28)
 const bounded=idle()
 mouse.flush(bounded,1.7)
 assert.ok(Math.hypot(bounded.mx,bounded.my)<=.450001)
 const next=idle()
 mouse.flush(next,1.7)
 assert.deepEqual(next,idle())
 mouse.move(16,17);mouse.reset();mouse.flush(next,1)
 assert.deepEqual(next,idle())
})
test('a fast click consumes the latest aim once, even if there is no frame between events',()=>{
 const g=new Run(5,silent),aim={...idle(),mx:.27,my:-.24}
 g.p.a=-.27;g.p.pitch=-.24
 g.trigger(aim)
 assert.equal(g.rounds,1)
 assert.ok(g.boss.hp<g.boss.max)
 g.step(1/60,aim)
 assert.equal(g.p.a,0);assert.equal(g.p.pitch,0)
})
test('mouse moves during hit stop are visible immediately and do not accumulate',()=>{
 const g=new Run(1,silent)
 g.hitstop=.048
 for(let i=1;i<=3;i++){
  g.step(1/60,{...idle(),mx:.025,my:-.012})
  assert.equal(g.p.a,.025*i);assert.equal(g.p.pitch,.012*i)
 }
 assert.equal(g.time,0)
 const aim=g.p.a
 g.step(1/60,idle())
 assert.equal(g.p.a,aim)
})
test('Yehuda warns in Hebrew, throws real copies and accepts a signed return',()=>{
 const g=new Run(5,silent)
 g.windup()
 assert.equal(g.boss.label,'תעודות כשרות')
 for(let i=0;i<60;i++)g.step(1/60,idle())
 assert.equal(g.shots.length,0)
 for(let i=0;i<38;i++)g.step(1/60,idle())
 assert.equal(g.shots.filter(s=>s.paper).length,3)
 const target=trickShot(g)
 assert.equal(target.copy,0)
 g.trigger()
 assert.equal(target.back,true);assert.equal(g.parries,1)
 for(let i=0;i<48;i++)g.step(1/60,idle())
 assert.equal(g.boss.hp,g.boss.max-72)
 assert.equal(g.hp,100)
})
test('the five phase-two certificates target a fixed position and a miss can be dodged',()=>{
 for(const dodge of [true,false]){
  const g=new Run(5,silent)
  g.boss.enraged=true;g.windup()
  const papers=new Set()
  for(let i=0;i<125;i++){
   const near=g.shots.some(s=>s.paper&&dist(s,g.p)<1.75)
   g.step(1/60,{...idle(),doJump:dodge&&near&&g.p.grounded})
   for(const s of g.shots)if(s.paper)papers.add(s)
  }
  assert.equal(papers.size,5)
  assert.equal(g.hp,dodge?100:85)
  assert.equal(!!g.paperStamp,!dodge)
 }
})
test('a permanent wall between the inspection aisles cannot stall the fight',()=>{
 const g=new Run(5,silent)
 Object.assign(g.p,{x:9,z:-1})
 Object.assign(g.boss,{x:5,z:-1,cd:3})
 for(let i=0;i<230;i++)g.step(1/60,idle())
 assert.ok(!blocked(g.room,g.boss,g.p)?.block.solid)
})
test('each level has its own music asset',()=>{
 const tracks=new Set(roster.map(d=>trackFor(d.id)))
 assert.equal(tracks.size,10)
 for(const key of ['home','modes','crawl','perks','victory over','loss'])tracks.add(trackFor(screenTrack(key)))
 assert.equal(tracks.size,13);assert.equal(screenTrack('pause'),'')
 for(const name of tracks)assert.ok(statSync(new URL('./assets/'+name+'.mp3',import.meta.url)).size>300000)
})
test('late decodes never start a previous score, failed downloads fall back, phase two speeds up',async()=>{
 const pending=new Map(),started=[]
 const ctx={
  currentTime:0,
  createBufferSource:()=>({playbackRate:{},connect(){return this},start(time,offset){started.push([this.buffer.name,offset,this.playbackRate.value,this.loop])},stop(){}}),
  createGain:()=>({gain:{linearRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}}})
 }
 const score=new Score(ctx,{},name=>new Promise(resolve=>pending.set(name,resolve)))
 const ready=async name=>{pending.get(name)({name,duration:26});await Promise.resolve()}
 const round={}
 score.play('daniel',false,.5,{})
 score.play('yehuda',false,.5,round)
 await ready('score-daniel')
 assert.equal(started.length,0)
 pending.get('score-yehuda')(null)
 await Promise.resolve()
 await ready('standup')
 assert.deepEqual(started[0],['standup',0,1,true])
 score.stop()
 score.play('yehuda',true,.5,round)
 await ready('score-yehuda')
 assert.deepEqual(started[1],['score-yehuda',13,1.065,true])
 ctx.currentTime=2;score.stop()
 score.play('yehuda',true,.5,round)
 await ready('score-yehuda')
 assert.equal(started[2][1],13+2*1.065)
 score.stop()
 // Music for a picture joins in where the picture is, once, with no stand-in.
 ctx.currentTime=9
 score.play('crawl',false,.5,'crawl',{since:4,backup:false})
 await ready('score-crawl')
 assert.deepEqual(started[3],['score-crawl',5,1,false])
 score.stop()
})

test('Yariv telegraphs calendar invites and sends three reply-all volleys',()=>{
 for(const [cycle,move,icon] of [[0,'sync','meeting'],[2,'replyAll','envelope']]){
  const g=new Run(8,silent)
  g.boss.cycle=cycle
  g.windup()
  assert.equal(g.boss.move,move)
  assert.equal(g.zones.length,3)
  assert.ok(g.zones.every(z=>z.id===move))
  assert.equal(g.shots.length,0)
  const fired=[],launch=g.launch.bind(g)
  g.launch=(...args)=>{fired.push([g.time,args[2]]);launch(...args)}
  for(let k=0;k<110;k++)g.step(1/60,idle())
  assert.equal(fired.length,move==='sync'?5:15)
  assert.ok(fired.every(([,key])=>key===icon))
  assert.equal(new Set(fired.map(([t])=>t)).size,move==='sync'?1:3)
 }
})
test('Jesse’s entrance cancels pending replies and clears flying mail',()=>{
 const g=new Run(8,silent)
 g.boss.cycle=2;g.windup()
 for(let i=0;i<90&&!g.shots.length;i++)g.step(1/60,idle())
 assert.equal(g.shots.length,5)
 assert.ok(g.queued.length>=2)
 g.hurt(g.boss.max/2)
 assert.ok(g.cutIn)
 for(let i=0;i<50;i++)g.step(1/60,idle())
 assert.equal(g.shots.length,5)
 g.continueFight()
 assert.equal(g.shots.length+g.queued.length+g.zones.length,0)
 for(let i=0;i<50;i++)g.step(1/60,idle())
 assert.ok(g.jesse)
 assert.equal(g.shots.length,0)
})
function yarivFight(){
 const g=new Run(8,silent)
 g.hurt(g.boss.max/2)
 g.continueFight()
 // Isolate Jesse's contribution to damage and counters.
 g.boss.takeOff=false;g.boss.perch=true;g.boss.cd=99
 return g
}
function untilJesse(g,mode){
 for(let frame=0;frame<500&&g.jesse.mode!==mode;frame++)g.step(1/60,idle())
 assert.equal(g.jesse.mode,mode)
}
test('Jesse joins only after Continue in the final fight, with no damageable body',()=>{
 for(const [i,data] of tour.entries()){
  const g=new Run(i,silent)
  g.hurt(g.boss.max/2-1)
  assert.ok(!g.jesse&&!g.cutIn)
  g.hurt(1);g.step(1/60,idle())
  assert.ok(!g.jesse&&g.cutIn)
  g.continueFight()
  assert.equal(!!g.jesse,data.id==='yariv')
  if(g.jesse){
   assert.ok(!('hp' in g.jesse))
   assert.ok(![...g.room.solids,...g.shots,...g.zones].includes(g.jesse))
   assert.equal(g.boss.type,'yariv')
  }
 }
})
test('a bark precedes every pounce, which can hit once per landing',()=>{
 const g=yarivFight(),sounds=[]
 g.events={...silent,play:s=>sounds.push(s)}
 for(let i=1;i<=3;i++){
  untilJesse(g,'warn')
  assert.equal(sounds.filter(s=>s==='jesse').length,i)
  untilJesse(g,'pounce')
  assert.equal(g.hp,100-12*(i-1))
  untilJesse(g,'rest')
  assert.equal(g.hp,100-12*i)
  assert.ok(!g.jesse.mark)
  assert.equal(g.banner,'MANDATORY CUDDLE!')
 }
})
test('Jesse commits to the paw print and can be sidestepped or jumped',()=>{
 for(const jump of [false,true]){
  const g=yarivFight()
  untilJesse(g,'warn')
  const target={...g.jesse.mark}
  if(jump)untilJesse(g,'pounce')
  for(let i=0;i<26;i++)g.step(1/60,{...idle(),x:jump?0:-1,doJump:jump&&i===0})
  assert.deepEqual(g.jesse.mark,target)
  untilJesse(g,'rest')
  assert.ok(dist(g.jesse,target)<.001)
  assert.equal(g.hp,100)
  assert.equal(g.p.a,0)
 }
})
test('bullets, shotgun pellets and power shots pass through Jesse to Yariv',()=>{
 for(const gun of [0,1])for(const streak of [0,7]){
  const g=yarivFight()
  untilJesse(g,'pounce')
  Object.assign(g.jesse,{x:0,y:0,z:1.7})
  const before=structuredClone(g.jesse),hp=g.boss.hp
  g.gun=gun;g.streak=streak
  assert.ok(g.onTarget())
  g.shoot()
  assert.ok(g.boss.hp<hp)
  assert.deepEqual(g.jesse,before)
  g.boss.x=3;g.fire=g.hitstop=0
  const after=g.boss.hp
  assert.ok(!g.onTarget())
  g.shoot()
  assert.equal(g.boss.hp,after)
  assert.deepEqual(g.jesse,before)
 }
})
test('a shield or dash absorbs a cuddle without triggering a counter',()=>{
 for(const defense of ['shield','rush']){
  const g=yarivFight(),hp=g.boss.hp
  untilJesse(g,'pounce')
  while(g.jesse.t<.9)g.step(1/60,idle())
  if(defense==='shield'){g.charge=10;g.ability()}
  else g.step(1/60,{...idle(),doDash:true})
  untilJesse(g,'rest')
  assert.ok(dist(g.p,g.jesse)<1.6)
  assert.equal(g.hp,100)
  assert.equal(g.boss.hp,hp)
  assert.equal(g.parries,0)
  assert.equal(g.perfects,0)
  assert.ok(!('hp' in g.jesse))
 }
})
test('KO of Yariv cancels a pending pounce and a fresh round starts solo',()=>{
 const g=yarivFight()
 untilJesse(g,'pounce')
 for(let i=0;i<12;i++)g.step(1/60,idle())
 g.hurt(g.boss.hp)
 assert.equal(g.result,'win')
 assert.equal(g.jesse.mode,'sit')
 assert.ok(!g.jesse.mark)
 for(let i=0;i<70;i++)g.step(1/60,idle())
 assert.equal(g.hp,100)
 assert.equal(g.jesse.y,0)
 assert.ok(!new Run(8,silent).jesse)
 const loss=yarivFight()
 loss.hp=12
 untilJesse(loss,'sit')
 assert.equal(loss.result,'lose')
 assert.ok(!loss.jesse.mark&&loss.boss.hp>0)
})
test('the first pounce has the stage to itself and Yariv remains vulnerable',()=>{
 const g=new Run(8,silent)
 g.windup()
 g.later(.2,()=>assert.fail('stale handover'))
 g.hurt(g.boss.max/2);g.continueFight()
 assert.equal(g.boss.wind,0)
 assert.equal(g.zones.length+g.shots.length,0)
 untilJesse(g,'warn')
 assert.equal(g.boss.y,0)
 const before=g.boss.hp
 g.shoot()
 assert.ok(g.boss.hp<before)
 untilJesse(g,'rest')
 assert.ok(g.boss.flight)
 assert.equal(g.hp,88)
})
test('Jesse can flank a post and reach a player up on a platform',()=>{
 const g=new Run(8,silent)
 Object.assign(g.boss,{x:-6.38,z:-6.64,y:4.8})
 Object.assign(g.p,{x:10,z:10,y:2.4})
 g.hurt(g.boss.max/2);g.continueFight()
 g.boss.takeOff=false;g.boss.perch=true;g.boss.cd=99
 untilJesse(g,'warn')
 assert.equal(g.jesse.mark.y,2.4)
 untilJesse(g,'rest')
 assert.equal(g.jesse.y,2.4)
 assert.equal(g.hp,88)
})
// ---- Projectiles
const still=(g,n,each)=>{for(let i=0;i<n&&!g.result;i++){each?.(g,i);g.step(1/60,idle())}}
const quiet=(level=0,opts)=>{const g=new Run(level,silent,opts);for(const e of g.foes){e.cd=99;e.x=0;e.z=-5.5}g.room.blocks.length=0;return g}
test('a shot faster than a body width per frame still hits, and only once',()=>{
 const g=quiet()
 g.as(g.boss,()=>g.launch({x:g.p.x,z:g.p.z-5,y:0},Math.PI,'s2',90,{y:.8,damage:10}))
 still(g,20)
 assert.equal(g.hp,90);assert.equal(g.hitsTaken,1);assert.equal(g.shots.length,0)
})
test('a homing shot turns towards you but loses to a late sidestep',()=>{
 const run=dodge=>{
  const g=quiet()
  g.as(g.boss,()=>g.launch({x:g.p.x+1.6,z:g.p.z-6,y:0},Math.PI,'s9',6,{y:.8,damage:10,homing:1.4,until:2}))
  for(let i=0;i<120;i++){
   const s=g.shots[0],near=s&&dist(s,g.p)<2.6
   g.step(1/60,{...idle(),x:dodge&&near?1:0,doDash:dodge&&near&&!g.dash})
  }
  return g.hp
 }
 assert.ok(run(false)<100,'standing still is punished')
 assert.equal(run(true),100)
})
test('hallucinated shots pass through you, solid ones do not',()=>{
 for(const fake of [true,false]){
  const g=quiet()
  g.as(g.boss,()=>g.launch({x:g.p.x,z:g.p.z-4,y:0},Math.PI,'s14',7,{y:.8,damage:10,fake}))
  still(g,60)
  assert.equal(g.hp,fake?100:90)
 }
})
test('a near miss scores once and never costs health',()=>{
 const g=quiet()
 g.as(g.boss,()=>g.launch({x:g.p.x+.7,z:g.p.z-4,y:0},Math.PI,'s2',7,{y:.8,damage:10}))
 still(g,60)
 assert.equal(g.hp,100);assert.equal(g.grazes,1);assert.ok(g.points>0)
})
test('a shockwave hits the floor once and a jump clears it',()=>{
 for(const jump of [false,true]){
  const g=quiet(1)
  g.as(g.boss,()=>g.ring(g.boss,5.5))
  still(g,130,g=>{const r=g.shots.find(s=>s.ring);if(jump&&r&&dist(r,g.p)-r.r<1.5&&g.p.grounded)g.jumpBuffer=.16})
  assert.equal(g.hitsTaken,jump?0:1)
 }
})
test('Yaron returns a returned serve, and winning the rally pays more',()=>{
 const g=quiet(7)
 Object.assign(g.boss,{x:0,z:-1.6})
 g.as(g.boss,()=>g.launch({x:g.boss.x,z:g.boss.z+.3,y:0},Math.PI,'ball',7,{y:.8,damage:12,ball:true,rally:1}))
 const s=g.shots[0];s.age=.2
 let returns=0
 const hp=g.boss.hp
 for(let i=0;i<400&&g.shots.length;i++){
  if(!s.back&&dist(s,g.p)<4&&s.age>.12){
   g.p.a=angle(g.p,s);g.p.pitch=Math.atan2(s.y-g.p.y-.865,dist(s,g.p));g.reload=g.fire=g.hitstop=0;g.ammo=9
   if(trickShot(g)===s){g.shoot();returns=s.returns||returns}
  }
  g.step(1/60,idle())
 }
 assert.equal(returns,2)
 assert.ok(hp-g.boss.hp>=90,'match point beats a plain return')
})
test('the PDF-614 hits, clears mail around the blast and launches you off the floor',()=>{
 const g=quiet()
 g.equip(2);g.fire=0;g.p.a=angle(g.p,g.boss);g.p.pitch=0
 const hp=g.boss.hp
 g.as(g.boss,()=>g.launch({x:g.boss.x+.6,z:g.boss.z,y:0},Math.PI,'s2',.01,{y:.8,damage:10}))
 g.shoot();assert.equal(g.rockets.length,1)
 still(g,90)
 assert.ok(g.boss.hp<hp-40);assert.equal(g.shots.length,0);assert.equal(g.rockets.length,0)
 const j=quiet();j.equip(2);j.fire=0;j.p.pitch=-1.35;j.shoot();still(j,14)
 assert.ok(j.p.y>.3&&!j.p.grounded);assert.equal(j.hp,100)
})
// ---- Modes
test('two bosses take turns, both must fall, and the next one gets angry',()=>{
 for(const m of pairs){
  const g=new Run(levelOf(m.foes[0]),silent,{foes:m.foes,mode:'pairs',tune:pairTune(m.foes,'full')})
  assert.equal(g.foes.length,m.foes.length)
  let most=0
  still(g,600,g=>{g.protection=1;most=Math.max(most,g.foes.filter(e=>e.wind>0).length)})
  assert.ok(most>=1&&most<=2,m.name+' winds up '+most)
  const [first,...rest]=g.foes
  g.hurt(1e5,false,first)
  assert.ok(first.downAt&&!g.result&&!g.cutIn)
  assert.ok(g.living.length===rest.length&&g.living[0].enraged)
  for(const e of rest)g.hurt(1e5,false,e)
  assert.equal(g.result,'win')
  assert.ok(tally(g).total>0)
 }
})
test('A.M.I.R. can be fought alone and next to anyone',()=>{
 let ended=0
 const g=new Run(9,{...silent,finish:()=>ended++})
 still(g,900,g=>{g.protection=1;if(g.cutIn)g.cutIn=false})
 assert.ok(!g.result&&g.boss.cycle>2)
 for(let i=0;i<4&&!g.result;i++){g.cutIn=false;g.hurt(1e5,false,g.boss)}
 assert.equal(g.result,'win')
 for(const id of names){
  const g=new Run(9,silent,{foes:['amir',id],mode:'invite',tune:pairTune(['amir',id],'full')})
  still(g,500,g=>{g.protection=1})
  assert.ok(!g.result&&Number.isFinite(g.p.x))
 }
})
test('an overtime run is repeatable from its seed and keeps getting harder',()=>{
 for(const seed of [1,77,90210]){
  for(let n=1;n<=40;n++){
   const s=shift(seed,n)
   assert.deepEqual(s,shift(seed,n))
   assert.ok(s.foes.every(id=>levelOf(id)>=0)&&s.rules.every(id=>conditions[id]))
   if(n>1){const b=shift(seed,n-1);assert.ok(s.hurt>b.hurt&&s.pace<=b.pace)}
   const o=offers(seed,n,[]);assert.equal(new Set(o).size,3);assert.ok(o.every(id=>perks[id]))
  }
  assert.equal(shift(seed,10).foes[0],'amir');assert.equal(shift(seed,4).foes.length,2)
 }
 for(let n=1;n<30;n++)for(const id of offers(3,n,Object.keys(perks),true))assert.ok(!['fetch','paddle','trainer','soda'].includes(id))
 // Somebody who owns every perk still gets three cards, and a sane fight.
 const all=Object.keys(perks)
 assert.ok(offers(5,30,all).length>0)
 const t=shiftTune(shift(5,30),all,'oncall')
 assert.ok(Object.values(t).every(v=>typeof v!=='number'||Number.isFinite(v)&&v>=0))
})
test('health and charge carry between shifts, capped at the maximum',()=>{
 const g=new Run(0,silent,{foes:['gal'],mode:'overtime',tune:tune(),carry:{hp:37,charge:6}})
 assert.equal(g.hp,37);assert.equal(g.charge,6)
 assert.equal(new Run(0,silent,{foes:['gal'],mode:'overtime',tune:tune(),carry:{hp:900}}).hp,100)
})
test('the daily fight is the same all day, changes overnight and never clashes',()=>{
 const seen=new Set()
 for(let i=0;i<120;i++){
  const day=new Date(2027,0,1+i,8),d=daily(day),late=daily(new Date(2027,0,1+i,23,59))
  assert.deepEqual(d,late);assert.equal(d.rules.length,2)
  assert.ok(d.foes.every(id=>levelOf(id)>=0)&&d.rules.every(id=>conditions[id]))
  seen.add(d.foes+'/'+d.rules)
 }
 assert.ok(seen.size>70)
 const d=daily(new Date(2027,0,4))
 const g=new Run(levelOf(d.foes[0]),silent,{foes:d.foes,tune:pairTune(d.foes,'full',d.rules)})
 g.result='win';g.endTime=40
 assert.match(shareDaily(d,g,tally(g).total),/ASE WARS/)
})
test('an invite link survives the round trip and junk is thrown away',()=>{
 const invite={foes:['gal','amir'],rules:['dome','atall'],difficulty:'oncall'}
 const back=readInvite(new URL(inviteLink(invite,4200)).searchParams)
 assert.deepEqual(back,{...invite,beat:4200})
 assert.equal(readInvite(new URLSearchParams('invite=nobody')),null)
 const bad=readInvite(new URLSearchParams('invite=gal.<img>.elad.tal.sean&rules=dome.dome.__proto__&pace=constructor&beat=-1e99'))
 assert.deepEqual(bad,{foes:['gal','elad','tal'],rules:['dome'],difficulty:'full',beat:0})
})
test('every condition, perk and pace runs in every arena without breaking physics',()=>{
 const sane=g=>[g.p.x,g.p.y,g.p.z,g.hp,g.points,...g.shots.flatMap(s=>[s.x,s.y,s.z])].every(Number.isFinite)
 let level=0
 for(const id of Object.keys(conditions)){
  const g=new Run(level%10,silent,{foes:[roster[level%10].id],tune:pairTune([roster[level%10].id],'full',[id])});level++
  still(g,400,(g,i)=>{g.protection=1;g.p.a+=.01;if(i%50===0)g.jumpBuffer=.16})
  assert.ok(sane(g)&&g.maxHP>0&&g.cap>0,id)
 }
 for(const id of Object.keys(perks)){
  const g=new Run(level%10,silent,{foes:[roster[level%10].id],tune:tune({perks:[id]})});level++
  for(let i=0;i<400&&!g.result;i++){g.protection=1;if(i%130===0)g.equip(i/130);g.step(1/60,{...idle(),fire:true,doDash:i%90===0})}
  assert.ok(sane(g),id)
 }
 for(const difficulty of Object.keys(difficulties)){const g=new Run(9,silent,{tune:tune({difficulty})});still(g,300);assert.ok(sane(g))}
})
test('Inbox Zero: waves grow, phishing punishes a click and forgives patience',()=>{
 const make=seed=>{const g=new Run(8,silent,{foes:['yariv'],mode:'inbox',seed,tune:tune()});g.room.blocks.length=0;return g}
 const g=make(3);let size=0,due=0
 for(let i=0;i<60*240&&g.director.wave<7;i++){
  g.protection=1
  if(g.director.wave>0&&g.director.rest<=0&&i%7===0){const s=g.shots.find(s=>s.mail&&s.mail!=='phish'&&!s.gone);if(s){s.gone=true;g.director.popped(s)}}
  if(g.perkDue){due++;g.perkDue=false;assert.equal(g.director.wave%3,0)}
  g.step(1/60,idle())
 }
 assert.equal(g.director.wave,7);assert.equal(due,2);assert.ok(g.points>0&&!g.result)
 for(const click of [true,false]){
  const g=make(1);g.director.rest=99
  g.director.post('phish',g.p.x,1.4,g.p.z-6)
  if(click){const s=g.shots[0];s.gone=true;g.director.popped(s)}
  still(g,500)
  assert.equal(g.hp<100,click)
 }
 assert.ok(Object.values(kinds).every(k=>k.name&&k.tip&&k.hp>0))
})
test('scores stay in range and grades follow them',()=>{
 assert.equal(stars(0),0);assert.equal(stars(1e6),5)
 let last=0
 for(let n=0;n<20000;n+=500){assert.ok(stars(n)>=last);last=stars(n)}
})

// ---- Sasson
const wait=(g,seconds,input=idle())=>{for(let i=0;i<seconds*60;i++)g.step(1/60,input)}
const lastStand=(opts)=>{
 const g=new Run(9,silent,opts);wait(g,.5)
 const e=g.boss;e.hp=Math.ceil(e.max*share.call)+4;g.hurt(Math.ceil(e.max*.2),false,e)
 return g
}
// Skip ahead: 1 the two of them, 2 without the shirt, 3 the cape.
const actOf=(n,opts)=>{
 const g=lastStand(opts),s=g.sasson,safe=t=>{g.protection=1e4;wait(g,t)}
 safe(cue.fight/stately+.1);if(n>1){g.hurt(s.max,true,s);safe(2)}
 if(n>2){g.hurt(s.max,true,s);safe(upgrade.ready+.1)}
 return {g,s,amir:s.host,safe}
}
test('act one: A.M.I.R. calls Sasson once, and nobody can skip the scene',()=>{
 const g=lastStand(),s=g.sasson,amir=s.host
 assert.ok(s&&s.type==='sasson');assert.equal(g.boss,s);assert.deepEqual(g.foes,[s])
 assert.equal(amir.hp,Math.ceil(amir.max*share.call),'the last hit cannot skip the scene')
 assert.equal(g.living.length,0,'nobody can be shot during the entrance')
 const hp=g.hp;g.shots.push({x:g.p.x,z:g.p.z,y:.8,vx:0,vz:0,age:1,bounce:0,damage:50,owner:amir,closest:9})
 wait(g,cue.fight/stately+.1);assert.equal(g.hp,hp,'the entrance is safe to watch')
 assert.deepEqual(g.living,[amir,s],'and then there are two');assert.equal(s.look,'sweater')
 assert.ok(dist(amir,s)>3&&dist(amir,g.p)>3,'with room between everybody')
})
test('act two: Sasson covers for A.M.I.R., and the shirt does not survive it',()=>{
 const {g,s,amir,safe}=actOf(1),floor=Math.ceil(amir.max*share.cover)
 g.hurt(1e5,true,amir);assert.equal(amir.hp,floor);assert.ok(!g.result&&s.mode==='fight')
 g.hurt(50,true,amir);assert.equal(amir.hp,floor);assert.ok(amir.guard>0,'and it says so')
 g.hurt(s.max*.9,true,s);assert.equal(s.hp,Math.ceil(s.max*.5));assert.equal(s.mode,'strip')
 g.hurt(500,true,s);assert.equal(s.hp,Math.ceil(s.max*.5),'he cannot be hit while changing')
 safe(.5);assert.ok(!g.shots.length&&!amir.wind,'everybody stops to look')
 safe(.6);assert.ok(g.fx.some(f=>f.sweater),'the shirt flies off')
 safe(1);assert.equal(s.look,'hairy');assert.equal(s.mode,'fight')
 g.hurt(1e5,true,amir);assert.ok(!g.result)
 g.hurt(s.max,true,s);assert.equal(s.mode,'out');assert.ok(!g.result)
})
test('act three: the cape flies over, A.M.I.R. heals, and this time it ends',()=>{
 const {g,s,amir,safe}=actOf(2),began=g.began;g.hp=40
 g.hurt(s.max,true,s);assert.equal(g.boss,amir);assert.deepEqual(g.foes,[amir]);assert.ok(g.hp>40)
 assert.equal(g.living.length,0,'it cannot be shot while dressing');g.hurt(1e5,true,amir);assert.ok(!g.result)
 safe(upgrade.cape+.1);assert.ok(g.fx.some(f=>f.cape));assert.ok(!amir.caped)
 safe(upgrade.ready-upgrade.cape);assert.ok(amir.caped&&amir.enraged&&!amir.ghost)
 assert.equal(amir.hp,Math.round(amir.max*share.last));assert.ok(g.began-began>3,'off the clock')
 g.hurt(amir.hp-Math.floor(amir.max*share.panic)+1,true,amir);assert.ok(amir.panic)
 assert.equal(g.sasson,s);assert.equal(g.boss,amir,'he is only called once')
 g.hurt(amir.hp,true,amir);assert.equal(g.result,'win')
})
test('in the story, the last form gets its own card, and the fight waits for it',()=>{
 const {g,amir}=actOf(3,{story:true});assert.ok(g.cutIn)
 const at=g.time;wait(g,1);assert.ok(g.time-at<.1);g.continueFight();wait(g,.5);assert.ok(!g.cutIn&&amir.data.finale.tip)
})
test('the last form knows eight moves, and every one of them works',()=>{
 const {g,amir}=actOf(3),seen=new Set(),icons=new Set();g.continueFight()
 for(let i=0;i<60*70;i++){g.protection=9;amir.hp=amir.max*(i>2400?.2:.6);g.step(1/60,idle());if(amir.wind)seen.add(amir.delegate?'copy':amir.move);for(const s of g.shots)icons.add(s.agent?'agent':s.icon)}
 for(const m of ['redteam','tasks','context','hallucinate','overload','paperJam','copy'])assert.ok(seen.has(m),'never did '+m)
 assert.ok(icons.has('agent')&&icons.has('red4'))
 for(const m of seen)assert.ok(moveNames[m],m+' has no name')
})
test('a compliment makes A.M.I.R. faster, unless somebody interrupts it',()=>{
 for(const rude of [false,true]){
  const {g,s,amir}=actOf(2);s.cycle=agenda.hairy.indexOf('hype');s.cd=0;s.recover=0;let i=0
  while(s.move!=='hype'&&i++<600){g.protection=9;g.step(1/60,idle())}
  assert.equal(s.move,'hype');if(rude)g.hurt(Math.ceil(s.max*.07),false,s)
  for(i=0;i<130;i++){g.protection=9;g.step(1/60,idle())}
  assert.equal(amir.hyped>0,!rude)
 }
})
test('the executive flop hits the circle, not the person who left it, and he pays for it',()=>{
 for(const stay of [true,false]){
  const {g,s}=actOf(2);s.host.cd=99;g.shots=[];s.cycle=agenda.hairy.indexOf('flop');s.cd=0;s.recover=0;let i=0
  Object.assign(g.p,{x:0,z:3});Object.assign(s,{x:0,z:-2.5,y:0})
  while(!(s.move==='flop'&&s.wind)&&i++<400){g.protection=9;s.host.cd=99;g.step(1/60,idle())}
  const z=s.zones[0];assert.ok(z&&dist(z,g.p)<.1);if(!stay)g.p.x+=z.r+.7
  g.protection=0;g.shield=0;const hp=g.hp;for(i=0;i<300&&!s.exposed;i++){s.host.cd=99;g.step(1/60,idle())}
  assert.ok(s.exposed>1,'he lies there for a moment');assert.equal(g.hp<hp,stay);assert.ok(g.shots.some(x=>x.ring))
  assert.equal(sassonPose(s,g.time),15)
 }
})
test('A.M.I.R. does not stand in front of Sasson for long',()=>{
 let hidden=0,longest=0,run=0,n=0
 for(let k=0;k<6;k++){
  const {g,s,amir}=actOf(1+k%2);Object.assign(g.p,{x:k-2.5,z:4-k*.6})
  for(let i=0;i<60*22;i++){g.protection=9;g.step(1/60,idle());n++;if(eclipses(g.p,amir,s,.16)&&!amir.flight){hidden++;longest=Math.max(longest,run+=1/60)}else run=0}
 }
 assert.ok(hidden/n<.12,(100*hidden/n).toFixed()+'% of the time');assert.ok(longest<3.5,longest.toFixed(1)+' s in a row')
})
// Have Sasson do one thing, with A.M.I.R. held back.
const only=(move,act=2)=>{
 const {g,s,amir}=actOf(act),run=(t,o={})=>{for(let i=0;i<t*60;i++){amir.cd=99;amir.wind=0;if(!o.hurt)g.protection=9;g.step(1/60,{...idle(),...o.input});o.each?.()}}
 g.shots=[];g.queued=[];s.cycle=agenda[s.look].indexOf(move);s.cd=s.recover=0
 for(let i=0;i<300&&!(s.move===move&&s.wind);i++)run(1/60)
 assert.equal(s.move,move);return {g,s,amir,run}
}
test('the magnifying glass burns where it settled, and the verdict is always wrong',()=>{
 for(const stay of [true,false]){
  const {g,s,run}=only('deduce',1),first={...s.zones[0]};g.p.x+=1.5;run(.3);assert.ok(Math.abs(s.zones[0].a-first.a)>.01,'it follows you')
  while(s.wind>.35)run(1/60)
  const z=s.zones[0];if(!stay){g.p.x+=Math.cos(z.a)*2.2;g.p.z+=Math.sin(z.a)*2.2}
  assert.equal(inside(z,g.p),stay);g.protection=g.shield=0;const hp=g.hp;run(.45,{hurt:true})
  assert.equal(g.hp<hp,stay);assert.match(g.banner,/^DEDUCTION: /)
 }
 const {s,run}=only('deduce',2);let looks=0,was=0;run(3.2,{each(){if(s.move==='deduce'&&s.wind>was)looks++;was=s.wind}});assert.ok(looks>=1,'and a second opinion')
})
test('three-time award winner: three volleys, and the middle medal can be returned',()=>{
 const {g,s,run}=only('awards'),seen=new Set();run(3,{each(){for(const x of g.shots)if(x.award)seen.add(x)}})
 assert.equal(seen.size,9);assert.equal([...seen].filter(x=>x.ball).length,3)
 const {g:h,s:t,run:go}=only('awards');go(1.35);const m=h.shots.find(x=>x.ball);assert.ok(m)
 const hp=t.hp;sendBack(h,m);assert.equal(h.banner,'AWARD RETURNED!');go(1.2);assert.ok(t.hp<hp);assert.match(h.banner,/AWARD REVOKED/)
})
test('the superhero pose costs him his breath',()=>{
 const {g,s,run}=only('pose');while(s.wind)run(1/60);run(.05)
 assert.ok(s.exposed>1.9&&s.recover>1.9);assert.equal(sassonPose(s,g.time),27);const {x,z}=s;run(1.5);assert.ok(dist(s,{x,z})<.01)
})
test('you only have to meet Sasson once',()=>{
 for(const met of [false,true]){
  const g=lastStand({met}),s=g.sasson,fire={...idle(),fire:true};wait(g,.6);wait(g,.1,fire)
  assert.equal(s.mode,met?'fight':'entrance')
  if(met)assert.deepEqual(g.foes,[s.host,s])
 }
 const g=lastStand({met:true});for(let i=0;i<60;i++)g.step(1/60,{...idle(),fire:true});assert.equal(g.sasson.mode,'entrance','holding the trigger is not a skip')
})
test('red team agents chase you, and one shot is enough',()=>{
 const {g,s}=actOf(2);s.host.cd=99;s.cd=99;g.shots=[];deploy(g,s,6)
 for(let i=0;i<70;i++){g.protection=9;s.host.cd=s.cd=99;g.step(1/60,idle())}
 const mob=g.shots.filter(x=>x.agent);assert.ok(mob.length>3);for(const x of mob)assert.ok(x.hp===1&&x.homing>0)
})
test('Sasson only works for A.M.I.R., and only one on one',()=>{
 for(const [level,foes] of [[9,['amir','gal']],[0,['gal']]]){
  const g=new Run(level,silent,{foes});wait(g,.3)
  g.boss.enraged=true;g.boss.hp=20;g.hurt(5,false,g.boss);assert.ok(!g.sasson)
 }
})
test('Sasson walks up and does all of it, and losing to him counts as losing to A.M.I.R.',()=>{
 const {g,s}=actOf(1),seen=new Set(),far=dist(s,g.p);let near=far
 for(let i=0;i<60*75;i++){
  g.protection=9;g.step(1/60,idle());if(s.wind)seen.add(s.move);near=Math.min(near,dist(s,g.p))
  if(i===1200)g.hurt(s.max,true,s)
  assert.ok(Math.abs(s.x)<=g.room.x+.01&&Math.abs(s.z)<=g.room.z+.01&&Number.isFinite(s.y))
 }
 for(const m of ['chairs','demo','hype','stomp','flop','redteam','deduce','awards','pose'])assert.ok(seen.has(m),'never did '+m)
 assert.ok(near<far)
 g.protection=0;g.shield=0;g.rush=0;g.damage(9999,false,s);assert.equal(g.result,'lose');assert.equal(g.boss.type,'amir')
})
test('the finale has the biggest room in the building, and you can get everywhere in it',()=>{
 const g=new Run(9,silent)
 for(let i=0;i<9;i++)assert.ok(g.room.w*g.room.h>1.5*new Run(i,silent).room.w*new Run(i,silent).room.h)
})
test('Sasson never gets stuck on the furniture',()=>{
 for(const [x,z] of [[0,3.4],[3.5,2],[-4,-2],[0,-4],[6,6]]){
  const g=lastStand(),s=g.sasson;Object.assign(g.p,{x,z});g.protection=1e4;wait(g,cue.fight/stately+.1)
  let still=0,longest=0,at={x:s.x,z:s.z}
  for(let i=0;i<1500;i++){
   g.step(1/60,idle())
   if(dist(s,at)>.6){at={x:s.x,z:s.z};still=0}else longest=Math.max(longest,still+=1/60)
  }
  assert.ok(longest<6,'stood still for '+longest.toFixed(1)+' s with the player at '+x+','+z)
 }
})
test('he appears far away, in the open, in front of the player',()=>{
 for(const [x,z,a] of [[0,3.4,0],[3,2,-1],[-4,-3,2.4],[0,0,Math.PI]]){
  const g=new Run(9,silent);Object.assign(g.p,{x,z,a});const spot=stage(g)
  assert.ok(dist(spot,g.p)>7,'far away: '+dist(spot,g.p));assert.ok(floorAt(g.room,spot.x,spot.z)<1.7)
  assert.ok(Math.abs(delta(angle(g.p,spot)-a))<1.2,'on screen, or nearly')
 }
})
test('the shadow is enormous and the man is not',()=>{
 const biggest=Math.max(...Array.from({length:75},(_,i)=>shadowSize(i/10,1.3)))
 assert.ok(biggest>8);assert.ok(Math.abs(shadowSize(cue.reveal,1.3)-1.3)<.01)
 assert.equal(sassonPose({mode:'entrance'},0),0);assert.equal(sassonPose({mode:'out',outAt:0},2),15)
 assert.ok(statSync('assets/sasson.webp').size>1e5)
})

// ---- The shuffled campaign
test('every campaign has its own order, and the finale never moves',()=>{
 const firsts=new Set(),orders=new Set()
 for(let seed=1;seed<300;seed++){
  const o=saga(seed);assert.ok(isSaga(o));assert.deepEqual(o,saga(seed))
  assert.equal(roster[o[8]].id,'yariv');assert.equal(roster[o[9]].id,'amir')
  firsts.add(o[0]);orders.add(o.join())
 }
 assert.equal(firsts.size,8,'anyone but the finale can open');assert.ok(orders.size>290)
 for(const junk of [null,[],[1,2,3],[0,0,1,2,3,4,5,6,8,9],[8,1,2,3,4,5,6,7,0,9],'0123456789'])assert.ok(!isSaga(junk))
})
test('the campaign gets harder by round, whoever is in it',()=>{
 for(const d of Object.keys(difficulties))for(const {id} of roster){
  const early=episodeTune(0,d,id),late=episodeTune(7,d,id),plain=tune({difficulty:d})
  assert.ok(late.foeTime<early.foeTime&&late.hurt>early.hurt&&late.shotSpeed>early.shotSpeed&&late.foeHP>early.foeHP)
  assert.ok(early.shotSpeed>plain.shotSpeed)
 }
 assert.ok(new Run(0,silent,{round:7}).boss.max>new Run(0,silent,{round:0}).boss.max)
 assert.equal(new Run(5,silent,{round:2}).boss.max,new Run(1,silent,{round:2}).boss.max)
})
// ---- Entrances
test('everyone has an entrance, cannot be shot during it, and ends up on the mark',()=>{
 for(let level=0;level<10;level++){
  const g=new Run(level,silent,{entrance:true,round:level}),e=g.boss,plain=new Run(level,silent).boss
  assert.ok(arrivals[e.type],e.type+' just stands there')
  assert.equal(g.living.length,0)
  let spoke='';const hp=g.hp
  for(let i=0;i<60*runtime()+9&&g.arrival;i++){g.step(1/60,idle());if(g.arrival)g.hurt(50,false,e);if(g.talk&&g.banter)spoke=g.banter;assert.ok(Number.isFinite(e.x+e.y+e.z))}
  assert.ok(!g.arrival);assert.equal(spoke,arrivals[e.type].line)
  assert.equal(e.hp,e.max);assert.equal(g.hp,hp);assert.ok(!e.reserve&&!e.ghost)
  assert.ok(dist(e,plain)<.02)
  g.protection=99;wait(g,1);g.hurt(1e5,false,e);assert.ok(g.endTime<1.2,'the entrance is not on the clock')
 }
 assert.equal(new Run(0,silent).arrival,undefined)
})
test('a fresh click skips the entrance. The click that started the fight does not',()=>{
 const g=new Run(4,silent,{entrance:true}),held={...idle(),fire:true}
 wait(g,.8,held);assert.ok(g.arrival)
 wait(g,.1);wait(g,.05,held);assert.ok(!g.arrival);assert.ok(!g.boss.ghost)
})
test('Sasson’s entrance is not on the clock either',()=>{
 const g=lastStand();g.protection=99;const at=g.time
 wait(g,cue.fight/stately+.1);assert.ok(g.time-g.began<at+.3)
})
// ---- Red means it hits you. Green means it does not.
test('a shot does exactly what its path says',()=>{
 let red=0,green=0,wrong=0
 for(let level=0;level<9;level++)for(let k=0;k<24;k++){
  const g=new Run(level,silent),e=g.boss
  Object.assign(g.p,{x:(k%6-2.5)*.42,z:1.2+(k>>2)*.7});g.boss.aim=0
  e.target={x:0,z:3,y:0};e.aim=angle(e,e.target);g.foes=[];g.shots=[]
  const kind=[{},{ball:true,bounce:2,rally:0},{paper:true,copy:1},{tracer:true,y:1.02},{size:.95},{bounce:1,gold:true,phase:1},{homing:1.4,until:1.2},{swing:.5,bearing:e.aim}][k%8]
  const s=g.launch(e,e.aim,'s2',3.6,{...kind}),f=foresee(g,s),said=f.hit,soon=f.t,start=g.time
  let hit=0,p={...g.p};g.damage=()=>{hit=g.time-start||1e-9}
  for(let i=0;i<420&&g.shots.length&&!hit;i++){g.time+=1/60;g.projectiles(1/60);Object.assign(g.p,p)}
  said?red++:green++
  if(said!==!!hit)wrong++
  else if(hit)assert.ok(Math.abs(hit-soon)<.09,'and when: '+hit+' vs '+soon)
 }
 assert.ok(red>40&&green>40,red+' red, '+green+' green');assert.ok(wrong<=2,wrong+' broken promises')
})
test('jumping turns a shockwave green, and stepping aside turns a shot green',()=>{
 const g=new Run(0,silent),e=g.boss;wait(g,.1);e.target={x:g.p.x,z:g.p.z,y:0};e.aim=angle(e,g.p)
 const s=g.launch(e,e.aim,'s2',3.6);assert.ok(foresee(g,s).hit)
 g.p.x+=1.2;assert.ok(!foresee(g,s).hit);g.p.x-=1.2
 g.ring(e);const ring=g.shots.at(-1);ring.r=dist(e,g.p)-.9
 g.time+=.001;assert.ok(foresee(g,ring).hit)
 g.p.grounded=false;g.p.y=.7;g.p.vy=6;g.time+=.001;assert.ok(!foresee(g,ring).hit)
})
test('new art exists',()=>{for(const f of ['doors','rides','bike','sasson','red','cape'])assert.ok(statSync('assets/'+f+'.webp').size>1e5)})
test('the opening crawl: the logo waits for the blue line, and the end is the end of the text',()=>{
 const css=readFileSync('style.css','utf8'),logo=css.match(/animation:logo ([^;}]+)/)[1]
 // Filling backwards would park a giant logo on top of the first line.
 assert.ok(/\bforwards\b/.test(logo)&&!/\bboth\b/.test(logo),logo)
 assert.match(css,/@keyframes crawl\{[^@]*translateY\(calc\(-100% - \d+vh\)\)/)
})
// ---- What replaced the wall of text
const perform=(level,id,hot=false)=>{
 const g=new Run(level,silent),e=g.boss,shots=new Set()
 wait(g,.4);e.cycle=e.data.moves.indexOf(id);e.enraged=hot;e.cd=0
 assert.ok(e.data.moves.includes(id));if(g.jesse)g.jesse=null
 return {g,e,shots,run(t,input=idle()){for(let i=0;i<t*60;i++){g.step(1/60,input);g.shots.forEach(s=>shots.add(s))}}}
}
test('nobody monologues',()=>{for(const d of roster)assert.ok(!d.moves.includes('monologue'));assert.ok(!moveNames.monologue)})
test('Fetch: marked landings, then a bounce that can be shot back',()=>{
 const {g,shots,run}=perform(8,'fetch');let hits=0;g.damage=()=>hits++
 run(4);const all=[...shots],lobs=all.filter(s=>s.skip),balls=all.filter(s=>s.fetch)
 assert.equal(lobs.length,3);assert.equal(balls.length,3);assert.ok(balls.every(s=>s.ball&&!s.lob&&s.icon==='tennis'))
 assert.ok(hits>0,'standing still is not a plan')
 const h=g.boss.hp;g.shots=[];g.boss.target={x:0,z:3,y:0}
 const s=g.launch({x:g.boss.x,z:g.boss.z+1.6,y:0},angle(g.boss,g.p),'tennis',3,{ball:true,fetch:true});sendBack(g,s);wait(g,1.5)
 assert.ok(g.boss.hp<h,'it goes back')
})
test('Paper jam: one page per line on the floor, and room to stand between them',()=>{
 for(const hot of [false,true]){
  const {g,shots,run}=perform(9,'paperJam',hot);g.damage=()=>{}
  run(3.5);const pages=[...shots].filter(s=>s.icon==='page');assert.equal(pages.length,hot?22:11)
  const turns=pages.slice(0,11).map(s=>delta(angle({x:0,z:0},{x:s.vx,z:s.vz})-Math.PI)).sort((a,b)=>a-b)
  for(let i=1;i<11;i++)assert.ok(Math.abs(delta(turns[i]-turns[i-1])-.21)<.01)
 }
 // Four steps away, the space between two pages is wider than you are.
 assert.ok(4*.21>2*(.2+.5*.26))
})
// ---- The heel, the cans, the robot and the board
const noisy=()=>{const heard=[];return {heard,play(n){heard.push(n)},song(){},finish(){}}}
test('Yariv grabs his heel when he is hit, and takes his time going down',()=>{
 const g=new Run(8,silent);wait(g,.4);g.jesse=null
 const e=g.boss;e.wind=0;g.protection=99;g.hurt(20,true,e);assert.ok(e.heel>0&&e.heelLock>0)
 const first=e.heel;g.hurt(2,false,e);assert.ok(e.heel<=first,'one limp at a time')
 const frames=[];for(let t=0;t<curtain.yariv.ends;t+=1/60)frames.push(collapse(t)[0])
 assert.ok(frames.every(f=>f>=0&&f<16)&&new Set(frames).size>=11)
 // Down on the heel first, then bandaged, and on crutches for good.
 const wrapped=frames.findIndex(f=>f>7);assert.ok(wrapped>120&&frames.slice(wrapped).every(f=>f>7))
 for(let t=curtain.yariv.ends;t<30;t+=.1)assert.ok(collapse(t)[0]>10,'still on crutches after '+t)
 for(let t=3;t<30;t+=.1)assert.equal(collapse(t,false)[0],9,'he sits out the rest of somebody else\'s fight')
 assert.equal(limping(7),'heel7');assert.equal(limping(8),'crutch0')
 assert.ok(curtain.yariv.ends>curtain.anyone.ends)
})
test('Tal brings cans: they fall on marks, and the ones for show are harmless',()=>{
 const {g,shots,run}=perform(6,'cans');g.protection=99;run(5)
 const cans=[...shots].filter(s=>/^can/.test(s.icon));assert.ok(cans.filter(s=>s.lob).length>=8)
 for(const s of cans.filter(s=>s.lob))assert.ok(Math.abs(s.tx)<=g.room.x&&Math.abs(s.tz)<=g.room.z)
 const h=new Run(6,silent);wait(h,.2);h.shots=[];h.zones=[];const hp=h.hp
 spill(h,h.p,12,{});assert.equal(h.fx.filter(b=>b.can).length,12);assert.equal(h.shots.length,0)
 for(let i=0;i<30;i++)h.fx.filter(b=>b.can).forEach(b=>assert.ok(Number.isFinite(b.x+b.y+b.z)));assert.equal(h.hp,hp)
})
test('A.M.I.R. has one mouth: lines never overlap and match the recording',()=>{
 for(const [file,limit] of [['amir-voice',72],['sasson-voice',87]]){
  let end=0,n=0
  for(const [key,[at,long,words]] of Object.entries(lines))if(tape(key)===file){n++;assert.ok(at>=end&&long>.8&&words.length>3);end=at+long}
  assert.ok(end<limit&&n>15);assert.ok(statSync('assets/'+file+'.mp3').size>end*6e3)
 }
 const spoken=[],g=new Run(9,{...silent,play(n){if(n.startsWith('voice-'))spoken.push([g.time,n.slice(6)])}})
 g.protection=1e9;g.hp=g.maxHP
 for(let i=0;i<60*45;i++){g.protection=9;g.step(1/60,idle())}
 assert.ok(spoken.length>5,'it does talk');assert.ok(new Set(spoken.map(s=>s[1])).size>4)
 for(let i=1;i<spoken.length;i++)assert.ok(spoken[i][0]>=spoken[i-1][0]+lines[spoken[i-1][1]][1],spoken[i-1][1]+' was cut off')
 for(const id of tour.keys()){const h=noisy(),r=new Run(id,h);r.protection=1e9;for(let i=0;i<600;i++){r.protection=9;r.step(1/60,idle())}assert.ok(!h.heard.some(n=>n.startsWith('voice-')))}
})
test('quick tasks: three at a time, one of them can be reassigned',()=>{
 const {g,e,shots,run}=perform(9,'tasks');run(.1);g.protection=99
 while(![...shots].some(s=>s.task))run(1/30)
 const three=[...shots].filter(s=>s.task).slice(0,3);assert.equal(three.filter(s=>s.ball).length,1)
 assert.equal(toneOf(three.find(s=>s.ball)),tones.back);assert.equal(toneOf(three.find(s=>!s.ball)),tones.dodge)
 run(2);assert.equal([...shots].filter(s=>s.task).length,9)
 const mad=perform(9,'tasks',true);mad.g.protection=99;mad.run(3.4);assert.equal([...mad.shots].filter(s=>s.icon==='task6').length,1,'the epic')
})
test('burnout: pressure cancels an attack, and only a dash gets you the review',()=>{
 const g=new Run(0,silent);wait(g,.3);const e=g.boss;g.hitstop=0
 e.load=.98;e.wind=.4;g.shots.push({x:3,z:3,y:.8,vx:0,vz:0,age:0,bounce:0,damage:5,owner:e,closest:9})
 g.hurt(12,false,e);assert.ok(e.burnt>2&&e.wind===0&&g.shots.length===0&&workload(e)===1)
 g.hitstop=0;Object.assign(g.p,{x:e.x,z:e.z+1.9});const hp=e.hp
 g.step(1/60,idle());assert.equal(e.hp,hp,'walking up is not enough');assert.equal(e.wind,0)
 g.hitstop=g.dash=0;g.step(1/60,{...idle(),doDash:true,y:1});for(let i=0;i<8&&!g.reviews;i++)g.step(1/60,idle())
 assert.equal(g.reviews,1);assert.ok(e.hp<hp-40&&!e.burnt)
 e.load=0;g.hurt(20,false,e);const again=e.load;assert.ok(again>0&&again<20/(e.max*.3),'the second one takes longer')
 const rest=new Run(0,silent);wait(rest,.3);rest.boss.load=.5;rest.boss.calm=0;wait(rest,1);assert.ok(rest.boss.load<.45)
})
test('the brightest nearby things get the lamps',()=>{
 const g=new Run(0,silent);wait(g,.2);g.shots=[];g.foes.forEach(e=>{e.wind=0;e.exposed=0})
 assert.equal(lampsFor(g).length,0)
 const near={x:g.p.x,z:g.p.z-2,y:1,icon:'s1'},away={x:g.p.x,z:g.p.z-9,y:1,icon:'s1'}
 g.shots=[away,near];g.fx=[{shock:true,x:g.p.x,z:g.p.z-3,y:0,life:.365,ttl:.36}]
 const l=lampsFor(g);assert.ok(l[0].on.shock);assert.equal(l[1].on,near);assert.equal(l[1].color,tones.dodge)
})
test('the opening lands on the music and is over before it is',()=>{
 const b=film;assert.ok(b.slam<b.text&&b.text<b.end&&b.end<=b.chase&&b.chase<b.boss&&b.boss<b.jump&&b.jump<b.out&&b.out<40)
 for(let t=0;t<40;t+=.05)assert.ok(warp(t)>0&&warp(t)<6&&pan(t)>=0&&pan(t)<=1);assert.ok(warp(3.35)>10*warp(12))
})
const memo=()=>{const m={};return {read:(k,d)=>m[k]??d,store:(k,v)=>{m[k]=v},m}}
const open='sb_publishable_test',jwt=role=>'x.'+btoa(JSON.stringify({role}))+'.x'
// A stand-in that answers like leaderboard.sql does.
const shelf=()=>{
 const rows=[]
 return {rows,ask:async(url,{headers,body})=>{
  assert.equal(headers.apikey,open);assert.ok(!headers.authorization)
  const a=JSON.parse(body),mine=r=>r.mode===a.which&&r.secret===a.secret,say=(status,v)=>({ok:status<300,status,json:async()=>v})
  if(url==='https://x.test/rest/v1/rpc/top_scores')return say(200,rows.filter(r=>r.mode===a.which).sort((x,y)=>y.score-x.score).map((r,i)=>({place:i+1,name:r.name,score:r.score,detail:r.detail,mine:mine(r)})))
  assert.equal(url,'https://x.test/rest/v1/rpc/post_score')
  if(a.points>5e6)return say(400)
  const old=rows.find(mine),better=!old||a.points>old.score
  if(!old)rows.push({mode:a.which,secret:a.secret,name:a.nick,score:a.points,detail:a.note});else{old.name=a.nick;if(better)Object.assign(old,{score:a.points,detail:a.note})}
  return say(200,better)
 }}
}
test('the shared board: silent until it has an address, and suspicious of names',async()=>{
 let calls=0;const none=new Board({url:'',key:open,...memo(),ask(){calls++}})
 assert.equal(none.on,false);assert.equal(await none.post('overtime',5000),null);await none.catchUp();assert.equal(calls,0)
 assert.equal(cleanName('  <img src=x onerror=alert(1)>  '),'img srcx onerr');assert.equal(cleanName('טל  המלך!'),'טל המלך!')
 const html=ladder({tab:'overtime',list:[{name:'<b onclick=1>"hi"',score:12,detail:'<script>'}],name:'<i>',note:''})
 assert.ok(!/<b onclick|<script|<i>[^\d]/.test(html));assert.ok(!signup('"><script>').includes('<script>'))
})
test('the shared board: a secret key never ships, and never works',()=>{
 for(const key of [open,jwt('anon')])assert.ok(isPublic(key)&&new Board({url:'https://x.test',key,...memo()}).on)
 for(const key of ['','sb_secret_abc',jwt('service_role'),'postgres://me:pw@db','nonsense'])assert.ok(!isPublic(key)&&!new Board({url:'https://x.test',key,...memo()}).on,key)
 assert.equal(!address,!publicKey);if(address)assert.ok(/^https:\/\/[a-z]+\.supabase\.co\/?$/.test(address)&&isPublic(publicKey))
 for(const f of ['src/board.js','arcade.js','README.md','leaderboard.sql'])assert.ok(!/sb_secret_\w|service_role\W*[:=]/.test(readFileSync(f,'utf8')),f)
})
test('the shared board: only your best counts, and only you are you',async()=>{
 const {rows,ask}=shelf(),make=n=>{const b=new Board({url:'https://x.test/',key:open,...memo(),ask});b.name=n;return b},a=make('Dana'),b=make('דני')
 assert.match(a.secret,/^[a-z0-9]{24}$/);assert.equal(a.secret,a.secret);assert.notEqual(a.secret,b.secret)
 assert.equal((await a.post('overtime',5000.7,'Shift 4')).rank,1);assert.equal((await b.post('overtime',9000,'Shift 7')).rank,1)
 const worse=await a.post('overtime',100);assert.deepEqual([worse.posted,worse.best,worse.rank],[false,5000,2])
 assert.equal((await a.post('overtime',9500)).rank,1);assert.deepEqual((await a.top('overtime')).map(e=>[e.score,e.mine]),[[9500,true],[9000,false]])
 assert.ok(!JSON.stringify(await b.top('overtime')).includes(a.secret));assert.deepEqual(a.read('unsent'),{});assert.equal(rows.length,2)
 assert.equal((await a.post('inbox',6e6)).posted,false);assert.deepEqual(a.read('unsent'),{},'a refusal is final')
 await assert.rejects(a.top('../users'))
})
test('the shared board: a sleeping database keeps the score for later',async()=>{
 const {rows,ask}=shelf();let up=0;const b=new Board({url:'https://x.test',key:open,...memo(),ask:async(...a)=>{if(up===0)throw Error('offline');if(up===1)return {ok:false,status:540};return ask(...a)}})
 b.name='Dana';await assert.rejects(b.post('inbox',700,'Wave 3'));up=1;await assert.rejects(b.post('inbox',650,'Wave 3'))
 assert.equal(b.read('unsent').inbox.score,700);await b.catchUp();assert.equal(b.read('unsent').inbox.score,700)
 up=2;await b.catchUp();assert.equal(rows[0].score,700);assert.deepEqual(b.read('unsent'),{})
})
test('the setup script opens two doors and no more',()=>{
 const sql=readFileSync('leaderboard.sql','utf8').replace(/--.*$/gm,'')
 assert.match(sql,/enable row level security/);assert.ok(!/drop |truncate|delete from|create policy/i.test(sql))
 assert.deepEqual([...sql.matchAll(/^grant (\w+)[^;]*to ([\w, ]+);/gm)].map(m=>m[1]+' '+m[2]),['usage anon','execute anon','execute anon'])
 assert.equal([...sql.matchAll(/set search_path = ''/g)].length,4)
 assert.match(sql,/>= 300 then\s+raise sqlstate 'PT429'/,'a busy board must not look like a refusal')
})

// ---- Entrances, version two: a scene per boss, and a lot of smoke.
import {acts as scenes} from './src/acts.js'
import {mote,sparks,boom,dust,zap,confetti} from './src/sparks.js'
import {mood,downfall,wreck} from './src/flourish.js'
import {motion,tumbling} from './src/dressing.js'
test('Every boss has a scene of its own, a sheet of poses and a beaten portrait',()=>{
 for(const {id} of roster){
  assert.equal(typeof scenes[id],'function',id)
  assert.ok(existsSync('assets/enter-'+id+'.webp'),id);assert.ok(existsSync('gifs/'+id+'-ko.gif'),id)
 }
 for(const f of ['fx','sets','ev'])assert.ok(existsSync('assets/'+f+'.webp'))
})
test('Entrances leave time to look, stay finite and tidy, and hand the boss back on the mark',()=>{
 for(const [l,{id}] of roster.entries()){
  const g=new Run(l,{play(){},song(){},finish(){}},{entrance:true});let t=0,most=0,named=0
  assert.ok(g.arrival,id)
  const home=[g.arrival.x,g.arrival.z]
  for(;g.arrival&&t<12;t+=1/60){
   g.step(1/60,{x:0,y:0,mx:0,my:0,turn:0});most=Math.max(most,g.fx.length);named=g.arrival?.named||named
   for(const b of g.fx)assert.ok(Number.isFinite(b.x+b.y+b.z+(b.size||0)),id+' '+(b.mote||''))
   for(const v of [g.boss.x,g.boss.y,g.boss.z])assert.ok(Number.isFinite(v),id)
  }
  assert.ok(t>6.4&&t<7.4,id+' '+t);assert.ok(named,id);assert.ok(most<=560,id+' '+most)
  if(home.every(Number.isFinite))assert.ok(Math.hypot(g.boss.x-home[0],g.boss.z-home[1])<.7,id)
  assert.equal(g.hp,g.maxHP)
 }
 assert.ok(Math.abs(runtime()-(runtime(0,beats.here)+runtime(beats.here)))<.05);assert.ok(runtime(beats.here,beats.leave)>1.9,'time to read the name')
})
test('Skipping at any moment leaves a clean fight behind',()=>{
 for(const [l,{id}] of roster.entries())for(const at of [.4,1.6,2.8,4.3]){
  const g=new Run(l,{play(){},song(){},finish(){}},{entrance:true})
  while(g.arrival&&g.arrival.t<at)g.step(1/60,{x:0,y:0,mx:0,my:0,turn:0})
  g.step(1/60,{x:0,y:0,mx:0,my:0,turn:0,fire:true});g.trigger?.({fire:true,mx:0,my:0})
  for(let i=0;i<30;i++)g.step(1/60,{x:0,y:0,mx:0,my:0,turn:0})
  assert.ok(!g.arrival,id+' '+at);assert.ok(Number.isFinite(g.boss.x+g.boss.z));assert.ok(g.boss.hp>0)
 }
})
test('Sparks never pile up, and never decide a fight',()=>{
 const g=new Run(2,{play(){},song(){},finish(){}},{}),hp=[g.hp,g.boss.hp]
 for(let i=0;i<60;i++){boom(g,g.boss);dust(g,g.boss);zap(g,g.boss);sparks(g,g.boss,20);confetti(g,g.boss,20);downfall(g,g.boss);mood(g,g.boss,1/60)}
 wreck(g,g.room.blocks[0]);assert.ok(g.fx.length<=560,'crowd '+g.fx.length);assert.deepEqual([g.hp,g.boss.hp],hp)
 assert.equal(mote(g,'pixel',g.boss),undefined)
 g.introTime=0;g.protection=99;g.boss.cd=99;for(let i=0;i<200;i++)g.step(1/60,{x:0,y:0,mx:0,my:0,turn:0})
 assert.ok(g.fx.length<40,'left '+g.fx.length)
})
test('Nobody stretches out of shape, whatever they are doing',()=>{
 for(const type of [...roster.map(r=>r.id)])for(const s of [{},{wind:.3},{strike:.24},{rush:.4},{speed:4},{hit:.089},{landAt:0},{flight:{t:.5}}])for(let t=0;t<2;t+=.07){
  const e={type,wind:0,strike:0,rush:0,speed:0,hit:0,recover:0,stride:t*2,dir:1,turn:1,slot:0,...s},m=motion(e,Math.min(1,t),t,0)
  assert.ok(Math.abs(m.scale)<.34&&Math.abs(m.tilt)<.4&&m.up>=0&&m.up<.6,JSON.stringify([type,s,m]))
  if(e.flight)assert.ok(Number.isFinite(tumbling(e)))
 }
 for(const type of ['michael','sean'])assert.ok(Math.abs(Math.abs(tumbling({type,dir:1,flight:{t:1}}))-2*Math.PI)<1e-9)
})
test('The quickest tap skips an entrance, and costs no ammo',()=>{
 const g=new Run(1,{play(){},song(){},finish(){}},{entrance:true}),idle={x:0,y:0,mx:0,my:0,turn:0}
 for(let i=0;i<60;i++)g.step(1/60,{...idle})
 assert.ok(g.arrival);g.trigger({...idle});assert.equal(g.rounds,0)
 g.step(1/60,{...idle});assert.equal(g.arrival,null);assert.equal(g.ammo,g.cap)
})
// ---- Speed. None of this may change what you see.
test('used effects come back from the shelf as good as new',()=>{
 const maps=[new T.Texture(),new T.Texture()],scene=new T.Group()
 const first=paint({map:maps[0],color:0xff0000,opacity:.3,blending:T.AdditiveBlending}),o=new T.Mesh(quad(),first)
 scene.add(o);scrap(o);scrap(o)
 const again=paint({map:maps[1]}),other=paint({map:maps[1]})
 assert.equal(again,first,'it is reused');assert.notEqual(other,first,'but only once')
 assert.equal(again.map,maps[1]);assert.equal(again.color.getHex(),0xffffff);assert.equal(again.opacity,1);assert.equal(again.blending,T.NormalBlending)
 assert.notEqual(paint({}),paint({}));assert.ok(paint({side:T.DoubleSide}).forceSinglePass)
 const s=veil({map:maps[0],alphaTest:.045});s.rotation=2;scrap(new T.Sprite(s))
 const fresh=veil({map:maps[0],alphaTest:.045});assert.equal(fresh,s);assert.equal(fresh.rotation,0)
 let gone=0;quad().addEventListener('dispose',()=>gone++);scrap(new T.Mesh(quad(),paint()));assert.equal(gone,0,'shared shapes stay')
})
test('another cut of a sheet does not send the sheet to the graphics card again',()=>{
 const t=new T.Texture({width:4,height:4});t.needsUpdate=true
 const {version}=t.source,cut=twin(t)
 assert.equal(t.source.version,version);assert.equal(cut.source,t.source);assert.ok(cut.version>0)
})
test('every fight packs its own pictures and nobody else\'s',()=>{
 const every=['arena0','arena1','arena2','arena3','side0','side1','side2','case9','cases','room09','amp','loot','gags','shots','tlv','sasson','sets','doors','bike','rides','ev','cans','cola','cooler','heel','crutch','jesse','run-jesse','reserve','callgal','stampgal','miluim','fling','planet','band',...'ABCDEF'.split('').map(c=>'recoil'+c),...roster.flatMap(d=>[d.id,'act-'+d.id,'run-'+d.id])]
 for(const name of every)shelve(name,new T.Texture())
 for(const d of roster){
  const list=packing({wall:d.wall,foes:[d.id],arrival:true})
  assert.equal(new Set(list).size,list.length)
  for(const must of ['loot','shots','tlv','gags',d.id])assert.ok(list.includes(must),d.id+' needs '+must)
  for(const other of roster)if(other!==d)assert.ok(!list.includes('act-'+other.id),d.id+' brought '+other.id)
  assert.ok(list.length<30,d.id+' packed '+list.length)
 }
})
const workerRoom=(files,{old={},stale={},broken=()=>false}={})=>{
 // Just enough of a browser to run sw.js.
 const asked=[],stores=new Map(),on={},res=body=>({ok:true,body,clone(){return res(body)},arrayBuffer:async()=>new TextEncoder().encode(body)})
 const open=id=>{if(!stores.has(id))stores.set(id,new Map());const m=stores.get(id);return {match:async k=>m.get(k),put:async(k,v)=>{m.set(k,v)}}}
 for(const [k,v] of Object.entries(old))open('ase-office-old').put(k,res(v))
 const box={crypto,TextEncoder,Uint8Array,URL,setTimeout:f=>setTimeout(f),Request:class{constructor(path,o){this.path=path;this.cache=o.cache}},
  fetch:async r=>{asked.push(r.path+' '+r.cache);if(broken(r.path))throw new Error('offline');return res(r.cache==='default'&&stale[r.path]||files[r.path])},
  caches:{open:async id=>open(id),keys:async()=>[...stores.keys()],delete:async id=>stores.delete(id)},
  self:{addEventListener:(k,f)=>{on[k]=f},skipWaiting:async()=>{},clients:{claim:async()=>{}},registration:{scope:'https://x/'}}}
 const print=s=>createHash('sha256').update(s).digest('hex').slice(0,16)
 const code=readFileSync('sw.js','utf8').replace(/const id=.*\nconst files=.*\n/,()=>'const id="ase-office-new";const files='+JSON.stringify(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,print(v)])))+';\n')
 vm.runInNewContext(code,box)
 const fire=async k=>{let done;on[k]({waitUntil:p=>{done=p}});await done}
 return {asked,stores,fire}
}
test('an update only downloads what changed, and never files a stale copy',async()=>{
 const files={'a.webp':'picture','arcade.js':'new game','song.mp3':'music'}
 const w=workerRoom(files,{old:{'a.webp':'picture','arcade.js':'old game'},stale:{'arcade.js':'old game'}})
 await w.fire('install')
 assert.ok(!w.asked.some(a=>a.startsWith('a.webp')),'the picture did not change')
 assert.deepEqual(w.asked.filter(a=>a.startsWith('arcade.js')),['arcade.js default','arcade.js reload'])
 assert.deepEqual(w.asked.filter(a=>a.startsWith('song')),['song.mp3 default'])
 const kept=w.stores.get('ase-office-new');for(const [k,v] of Object.entries(files))assert.equal(kept.get(k).body,v)
 await w.fire('activate');assert.deepEqual([...w.stores.keys()],['ase-office-new'])
})
test('a broken delivery does not replace the game that works',async()=>{
 const w=workerRoom({'a.webp':'x','b.webp':'y'},{old:{'a.webp':'x'},broken:p=>p==='b.webp'})
 await assert.rejects(w.fire('install'));assert.ok(w.stores.has('ase-office-old'))
})
test('the offline list has a fingerprint for every file',()=>{
 const files=JSON.parse(readFileSync('sw.js','utf8').match(/const files=(.*);/)[1])
 assert.ok(files['index.html']&&files['arcade.js']&&files['style.css'])
 for(const [name,print] of Object.entries(files))assert.equal(createHash('sha256').update(readFileSync(name)).digest('hex').slice(0,16),print,name)
})
