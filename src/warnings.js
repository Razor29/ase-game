import * as T from 'three'

const {sin,PI}=Math
function beam(parent,w,h,d,color){
 const bar=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({
  color,transparent:true,depthWrite:false,blending:T.AdditiveBlending
 }))
 parent.add(bar)
 return bar
}
export function detailZone(o,z,maps){
 const scanning=z.id==='scan'||z.id==='cross',vip=z.id==='carpet'||z.id==='upgrade'
 if(!z.r){
  if(vip)o.base.material.map=maps.carpet
  o.rails=[-1,1].map(side=>{
   const r=beam(o,.024,.034,z.d,vip?0xffdc53:0xff5440)
   r.position.x=side*(z.w/2-.025)
   return r
  })
  if(scanning){
   o.scanner=beam(o,.029,1.25,z.d,0xff161b)
   o.scanner.position.y=.628
   o.laser=beam(o,.046,.046,z.d,0xff735d)
  }
 }else if(z.id==='hatch'||z.id==='sync'||z.id==='replyAll'||z.drum){
  const mark=z.drum?'note':z.id==='hatch'?2:z.id==='replyAll'?'envelope':'meeting'
  o.holo=new T.Sprite(new T.SpriteMaterial({map:maps[mark],transparent:true,depthWrite:false}))
  o.add(o.holo)
 }
}
export function updateZone(g,o,z,amount,impact){
 const t=g.time
 if(o.rails){
  for(const r of o.rails){
   r.position.y=impact?.03+.48*(1-amount):.23+.08*sin(t*16)
   r.material.opacity=impact?amount:.88
  }
  if(o.scanner){
   o.scanner.position.x=.47*z.w*sin(amount*PI*4)
   o.laser.position.set(o.scanner.position.x,.62+.57*sin(t*14),0)
   o.scanner.material.opacity=impact?.51*amount:.21
   o.laser.material.opacity=impact?amount:.89
  }
 }
 if(o.holo){
  const d=Math.hypot(g.p.x-z.x,g.p.z-z.z)
  o.holo.visible=d>1.12
  o.holo.scale.setScalar((.81+amount*.14)*(z.drum?.62:1))
  o.holo.position.y=.4+amount**2*.72+.06*sin(t*12)
  o.holo.material.rotation=.15*sin(t*6)
  o.holo.material.opacity=impact?amount:.87
 }
 if(z.r){
  if(!o.clock){
   o.clock=new T.Mesh(new T.RingGeometry(.941,1,44),new T.MeshBasicMaterial({color:0xffeea1,transparent:true,depthWrite:false,side:T.DoubleSide}))
   o.clock.rotation.x=-PI/2;o.add(o.clock)
  }
  o.clock.position.y=impact?.17+.18*(1-amount):.051
  o.clock.scale.setScalar(z.r*(impact?2-amount:amount))
  o.clock.material.opacity=impact?amount:.88
 }
}
export function laneMaps(canvas,maps){
 maps.carpet=canvas(256,2048,(c,w,h)=>{
  c.fillStyle='#ac0020';c.fillRect(0,0,w,h);c.fillStyle='#ffdf73'
  for(let d of [2,12,w-6,w-16])c.fillRect(d,0,4,h)
  c.font='76px Impactful';c.textAlign='center'
  for(let j=0;j<13;j++){
   c.fillText('VIP',128,107+j*157)
   c.fillRect(81,120+j*157,94,3)
  }
 })
 maps.note=canvas(128,128,c=>{
  c.lineWidth=9;c.font='bold 127px serif';c.textAlign='center'
  c.strokeStyle='#320418';c.strokeText('♫',64,108)
  c.fillStyle='#fff048';c.fillText('♫',64,108)
 })
}
// Laser anchored to the scanner rather than the actor's center.
export function scanner(g,model,beat,maps){
 const e=g.boss
 const active=!g.result&&e.type==='yehuda'&&e.move!=='papers'&&(e.wind&&beat>.77||e.strike)
 if(!active){if(model.ray)model.ray.visible=model.source.visible=false;return}
 if(!model.ray){
  model.ray=beam(model,.017,.017,1,0xff3022)
  model.source=new T.Sprite(new T.SpriteMaterial({map:maps.fire,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  model.add(model.source)
 }
 const x=.37*Math.cos(e.aim)+.18*Math.sin(e.aim),z=.37*Math.sin(e.aim)-.18*Math.cos(e.aim)
 const dx=e.target.x-e.x-x,dz=e.target.z-e.z-z
 model.ray.position.set(x+.435*dx,.99,z+.435*dz)
 model.ray.scale.z=.87*Math.hypot(dx,dz)
 model.ray.rotation.y=Math.atan2(dx,dz)
 model.ray.visible=model.source.visible=true
 model.ray.material.opacity=.57+.29*sin(g.time*42)
 model.source.position.set(x,.99,z);model.source.scale.setScalar(e.strike?.53:.33)
}
