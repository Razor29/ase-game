// Extents, then the position and width of each breakable. A broad central
// sightline at spawn and a walkable outside lane are intentional in every room.
const floors={
 gal:[7,6,[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],
 elad:[6.55,7.25,[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],
 michael:[5.9,5.9,[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],
 sean:[7.35,6.25,[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],
 daniel:[7.45,6.1,[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-3.75,2.72,1.2],[3.75,2.72,1.2]],
 yehuda:[6.15,7.6,[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-3.5,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],
 tal:[6.6,7.8,[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.49,-3.89,1.33],[2.49,-3.89,1.33],[-2.49,4.25,1.33],[2.49,4.25,1.33]],
 yaron:[7.6,5.95,[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],
 yariv:[7.45,7.45,[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]
}
const {abs,min,max,sin,cos,hypot}=Math
export function arena(id){
 const [w,h,...boxes]=floors[id]
 return {w,h,x:w-.86,z:h-.86,blocks:boxes.map(([x,z,size],i)=>({
  x,z,r:size/2,height:max(1.13,size*.94),hp:3,loot:i%2,flash:0,drop:false
 }))}
}
// Slab ray intersection is shared between targeting, AI, and collision.
// An axis exactly parallel to a face doesn't divide by zero.
export function ray(room,p,vx,vz,range,pad=0,slope=0){
 let block=null
 for(const b of room.blocks){
  if(!b.hp)continue
  const x=b.x-p.x,z=b.z-p.z,r=b.r+pad
  let start=0,end=range
  if(abs(vx)<1e-7){if(abs(x)>r)continue}
  else{
   const t=x/vx,d=r/abs(vx)
   start=max(start,t-d);end=min(end,t+d)
  }
  if(abs(vz)<1e-7){if(abs(z)>r)continue}
  else{
   const t=z/vz,d=r/abs(vz)
   start=max(start,t-d);end=min(end,t+d)
  }
  if(start>end||end<.0001)continue
  const y=.865+start*slope
  if(y>b.height||y<0)continue
  block=b;range=start
 }
 return block?{block,range}:null
}
export function blocked(room,p,to,pad=0){
 const x=to.x-p.x,z=to.z-p.z
 return ray(room,p,x,z,1,pad)
}
export function facing(g){
 const {p,room}=g
 return ray(room,p,sin(p.a),-cos(p.a),24,0,Math.tan(p.pitch))
}
export function smash(g,b,amount,source){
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
 if(!g.result&&hypot(g.boss.x-b.x,g.boss.z-b.z)<2.28){
  g.hurt(36,true)
  g.boss.exposed=.89
  if(!g.result)g.pop('CHAIN REACTION!   −36',.72)
 }
 g.audio('crash',.42,1.37)
 g.burst(b,null,10,b.height*.6,b.loot?0x37f9ff:0xff764c)
 for(let i=0;i<11;i++){
  const angle=i*2.4,s=.56+(i%4)*.45
  g.fx.push({x:b.x,z:b.z,y:b.height*.61,vx:s*sin(angle),vz:s*cos(angle),vy:(i%5)*.53,chip:true,life:.55,ttl:.55})
 }
 g.shake=max(.038,g.shake)
}
export function slide(g,p,x,z){
 const {room}=g
 for(const axis of ['x','z']){
  const d=axis==='x'?x:z,side=axis==='x'?'z':'x'
  if(!d)continue
  let v=min(room[axis],max(-room[axis],p[axis]+d))
  for(const b of room.blocks){
   const r=b.r+.29
   if(!b.hp||abs(p[side]-b[side])>=r||abs(v-b[axis])>=r)continue
   if(g.rush){smash(g,b,3,p);continue}
   v=b[axis]-Math.sign(d)*(r+.00001)
  }
  p[axis]=v
 }
}
export function supplies(g,dt){
 for(const b of g.room.blocks){
  b.flash=max(0,b.flash-dt)
  if(!b.drop||hypot(b.x-g.p.x,b.z-g.p.z)>1.16)continue
  b.drop=false
  g.audio('upgrade',.52,b.loot?1.45:1.12)
  g.ammo=g.cap;g.reload=0;g.dash=0
  if(!b.loot&&g.hp<100){
   const n=min(24,100-g.hp);g.hp+=n;g.pop('+'+n+' HP   /   RELOADED')
  }else{
   g.boost=4;g.pop('OVERTIME   /   RAPID FIRE')
  }
 }
}
