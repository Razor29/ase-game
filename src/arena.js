import {layout,top,floorAt} from './layout.js'
import {spill} from './cans.js'
import {wreck} from './flourish.js'
// Position and width of each breakable. A broad central
// sightline at spawn and a walkable outside lane are intentional in every room.
const floors={
 gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],
 elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],
 michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],
 sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],
 daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],
 yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],
 tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],
 yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],
 amir:[[-2.9,-.3,1.3],[2.9,-.3,1.3],[-5.4,3.4,1.25],[5.4,3.4,1.25],[-2.6,-5,1.3],[2.6,-5,1.3],[-2.4,7,1.25],[2.4,7,1.25],[-9.6,-4.6,1.35],[9.6,-4.6,1.35],[-9.9,3.6,1.3],[9.9,3.6,1.3]],
 yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]
}
const {abs,min,max,sin,cos,hypot}=Math
export function arena(id){
 const room=layout(id)
 room.blocks=floors[id].map(([x,z,size],i)=>({
  x,z,r:size/2,rx:size/2,rz:size/2,height:max(1.13,size*.94),hp:3,loot:i%2,flash:0,drop:false
 }))
 room.solids=[...room.blocks,...room.terrain]
 for(const item of room.prizes)item.y=floorAt(room,item.x,item.z)
 return room
}
// Intersect the sides and the sloping top of each object. Heights are in
// world space, so a shot from a balcony can clear another player's cover.
export function ray(room,p,vx,vz,range,pad=0,slope=0,eye=.865+(p.y||0)){
 let block=null
 for(const b of room.solids){
  if(!b.solid&&!b.hp)continue
  const x=b.x-p.x,z=b.z-p.z,rx=b.rx+pad,rz=b.rz+pad
  let start=0,end=range
  if(abs(vx)<1e-7){if(abs(x)>rx)continue}
  else{
   const t=x/vx,d=rx/abs(vx)
   start=max(start,t-d);end=min(end,t+d)
  }
  if(abs(vz)<1e-7){if(abs(z)>rz)continue}
  else{
   const t=z/vz,d=rz/abs(vz)
   start=max(start,t-d);end=min(end,t+d)
  }
  if(start>end||end<.0001)continue
  const y=eye+start*slope,cap=top(b,p.x+start*vx,p.z+start*vz)
  if(y>cap){
   const closing=(b.ax||0)*vx+(b.az||0)*vz-slope
   if(closing<=0)continue
   start+=(y-cap)/closing
   if(start>end||eye+slope*start>b.height+.001)continue
  }
  if(eye+start*slope<0)continue
  block=b;range=start
 }
 return block?{block,range}:null
}
export function blocked(room,p,to,pad=0,fromY=.865+(p.y||0),toY=.865+(to.y||0)){
 return ray(room,p,to.x-p.x,to.z-p.z,1,pad,toY-fromY,fromY)
}
// With the No curvature perk, crates stop everyone's shots but yours.
export const barriers=g=>g.tune.pierce?{solids:g.room.terrain}:g.room
export function facing(g){
 const {p}=g
 return ray(barriers(g),p,sin(p.a),-cos(p.a),48,0,Math.tan(p.pitch))
}
export function smash(g,b,amount,source){
 if(b.solid){g.burst(source,null,3,source.y??.8,0xffce7f);return}
 if(!b.hp)return
 b.flash=.126;b.hp=max(0,b.hp-amount)
 if(b.hp){
  g.audio('clink',.31,1.17)
  g.burst(source,null,4,.87,0xffcb67)
  return
 }
 b.drop=true;b.at=g.time
 // The blast is friendly. Use the crate as a trap or collect its drop.
 g.fx.push({shock:true,x:b.x,z:b.z,life:.365,ttl:.365})
 for(const e of g.living){
  if(g.result||hypot(e.x-b.x,e.z-b.z)>=2.28)continue
  g.hurt(36*g.tune.power,true,e)
  e.exposed=.89
  if(!g.result)g.pop('CHAIN REACTION!   −'+Math.round(36*g.tune.power),.72)
 }
 g.audio('crash',.42,1.37)
 wreck(g,b)
 if(b.loot&&g.data.id==='tal')spill(g,b,9,{y:b.height*.5,up:4,out:2.4})
 for(let i=0;i<11;i++){
  const angle=i*2.4,s=.56+(i%4)*.45
  g.fx.push({x:b.x,z:b.z,y:b.height*.61,vx:s*sin(angle),vz:s*cos(angle),vy:(i%5)*.53,chip:true,life:.55,ttl:.55})
 }
 g.shake=max(.038,g.shake)
}
const pillar=.867
export function slide(g,p,x,z){
 const {room}=g
 for(const axis of ['x','z']){
  const d=axis==='x'?x:z,side=axis==='x'?'z':'x'
  if(!d)continue
  let v=min(room[axis],max(-room[axis],p[axis]+d))
  for(const b of room.solids){
   if(!b.solid&&!b.hp)continue
   const r=b['r'+axis]+.29
   if(abs(p[side]-b[side])>=b['r'+side]+.29||abs(v-b[axis])>=r)continue
   const h=top(b,axis==='x'?v:p.x,axis==='z'?v:p.z,.29)
   if(p.y>=h-(p.grounded&&b.solid?.21:.01))continue
   if(g.rush&&!b.solid){smash(g,b,3,p);continue}
   const stop=b[axis]-Math.sign(d)*(r+.00001)
   v=d>0?max(p[axis],stop):min(p[axis],stop)
  }
  // The four corner pillars are part of the wall.
  if(abs(p[side])>pillar*room[side==='x'?'w':'h']-.4){const edge=max(abs(p[axis]),pillar*room[axis==='x'?'w':'h']-.4);v=max(-edge,min(edge,v))}
  p[axis]=v
 }
}
export function supplies(g,dt){
 for(const b of g.room.blocks){
  b.flash=max(0,b.flash-dt)
  if(g.p.y>1.12||!b.drop||hypot(b.x-g.p.x,b.z-g.p.z)>1.16)continue
  b.drop=false
  g.audio('upgrade',.52,b.loot?1.45:1.12)
  g.ammo=g.cap;g.reload=0;g.dash=0
  if(!b.loot&&g.hp<g.maxHP){
   const n=min(24,g.maxHP-g.hp);g.hp+=n;g.pop('+'+n+' HP   /   RELOADED')
  }else{
   g.boost=4;g.pop('OVERTIME   /   RAPID FIRE')
  }
 }
}
