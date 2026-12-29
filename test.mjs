import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Run,inside} from './src/combat.js'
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
    g.step(1/60,{...idle(),x:Math.sign(Math.sin(1.56*g.time)),fire:true,doDash:g.boss.wind>0&&g.boss.wind<.19})
   }
   assert.ok(g.done&&g.result==='win'&&g.boss.enraged,data.id)
  }
 }finally{Math.random=oldRandom}
})
