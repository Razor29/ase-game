import {test} from 'node:test'
import assert from 'node:assert/strict'
import {alignedDisc} from './src/frisbee.js'
import {Run,inside,angle,delta,dist} from './src/combat.js'
import {tour,names,moveNames} from './src/lore.js'
import {acts} from './src/skits.js'

const silent={play(){},song(){},finish(){}}
const idle=()=>({fire:false,x:0,y:0,turn:0,mx:0,my:0})
test('nine distinct rivals, nine arenas, Jesse only appears in a movie',()=>{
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
 for(let i=0;i<90;i++)g.step(1/60,{...idle(),fire:true,x:1})
 assert.ok(g.cutIn>0)
 assert.equal(g.boss.wind,wind)
 assert.equal(g.p.x,0)
 assert.equal(g.rounds,0)
})
test('no free win for standing still, and the result is emitted once',()=>{
 let calls=0
 const g=new Run(2,{...silent,finish(won){assert.equal(won,false);calls++}})
 for(let k=0;k<2400;k++)g.step(1/60,idle())
 assert.equal(calls,1)
})
test('the whole campaign is winnable using movement, fire, dash and shield',()=>{
 const oldRandom=Math.random
 try{
  // Reproduce the same turn timing across runs.
  Math.random=()=>.45
  for(const [i,data] of tour.entries()){
   const g=new Run(i,silent)
   g.swap()
   for(let k=0;k<2400&&!g.done;k++){
    if(g.charge===10)g.ability()
    // Simulate player mouse input at a limited turn speed.
    const mx=Math.max(-.045,Math.min(.045,delta(angle(g.p,g.boss)-g.p.a)*.22))
    g.step(1/60,{...idle(),mx,x:Math.sign(Math.sin(1.56*g.time)),fire:true,doDash:g.boss.wind>0&&g.boss.wind<.19})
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
   assert.ok(Math.abs(e.x)<4&&Math.abs(e.z)<4)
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
