import {test} from 'node:test'
import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {MouseLook} from './src/mouse.js'
import {Score,trackFor} from './src/score.js'
import {alignedDisc} from './src/frisbee.js'
import {Run,inside,angle,delta,dist} from './src/combat.js'
import {tour,names,moveNames} from './src/lore.js'
import {floorAt} from './src/layout.js'
import {blocked,supplies} from './src/arena.js'
import {trickShot} from './src/volley.js'
import {acts} from './src/skits.js'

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
 assert.throws(()=>new Run(9,silent))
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
 for(let i=0;i<71;i++)g.step(1/60,{...idle(),x:1})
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
   if(!old.rush)assert.ok(dist(old,e)<.075)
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
 for(let k=0;k<106;k++)g.step(1/60,{...idle(),x:1})
 assert.equal(sounds.filter(n=>n==='riff').length,3)
 assert.equal(g.shots.length,3)
 assert.ok(g.shots.every(s=>s.wave))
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
  for(let j=0;j<130;j++)g.step(.016,idle())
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
  for(let i=0;i<90;i++)g.step(1/60,{...idle(),doJump:dodge&&i===89})
  assert.equal(g.shots.filter(s=>s.paper).length,5)
  for(let i=0;i<35;i++)g.step(1/60,idle())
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
 const tracks=new Set(tour.map(d=>trackFor(d.id)))
 assert.equal(tracks.size,9)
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
