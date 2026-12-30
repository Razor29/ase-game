import * as T from 'three'
import {film,veil,shape} from './spare.js'
const {sin,cos,PI}=Math
function solid(root,geometry,color,other={}){
 const o=new T.Mesh(geometry,other.transparent?film({color,...other}):new T.MeshBasicMaterial({color,...other}))
 root.add(o);return o
}
function wake(root,side){
 const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(11*2*3),3)
 const triangles=[]
 for(let i=0;i<20;i+=2)triangles.push(i,i+1,i+2,i+2,i+1,i+3)
 geo.setAttribute('position',pos);geo.setIndex(triangles)
 const o=solid(root,geo,0x67ffff,{side:T.DoubleSide,opacity:.68,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 o.frustumCulled=false
 o.redraw=s=>{
  geo.setDrawRange(0,s.trail.length*6)
  o.material.color.setHex(s.reflected?0xffb907:side?0x49edff:0x1c68ee)
  for(let i=0;i<=s.trail.length;i++){
   const p=i?s.trail[i-1]:s,q=s.trail[i]||p
   const yaw=p===q?s.yaw:Math.atan2(p.x-q.x,q.z-p.z)
   const fade=1-i/11,w=(side?.048:.31)*fade,at=side*.386*fade
   pos.setXYZ(i*2,p.x+cos(yaw)*(at-w),p.y-.035-w*.45,p.z+sin(yaw)*(at-w))
   pos.setXYZ(i*2+1,p.x+cos(yaw)*(at+w),p.y-.035+w*.45,p.z+sin(yaw)*(at+w))
  }
  pos.needsUpdate=true
 }
 return o
}
function planet(maps,shadow){
 const root=new T.Group(),spin=new T.Group()
 root.add(spin)
 const base=solid(spin,shape('base',()=>new T.CylinderGeometry(.469,.458,.09,48)),0x102353)
 const lip=solid(spin,shape('rim',()=>new T.CylinderGeometry(.479,.479,.032,48)),0xff8b2c)
 const rings=[]
 for(const side of [-1,1]){
  const surface=solid(spin,shape('world',()=>new T.CircleGeometry(.459,56)),0xffffff,{map:maps.planet,side:T.DoubleSide})
  surface.position.y=.049*side;surface.rotation.x=-PI/2
  const rim=solid(spin,shape('hoop',()=>new T.TorusGeometry(.463,.015,6,56)),0xdcfffe)
  rim.rotation.x=PI/2;rim.position.y=.042*side;rings.push(rim)
 }
 const gleam=solid(spin,shape('gleam',()=>new T.TorusGeometry(.47,.016,5,14,.8)),0xffffff)
 gleam.rotation.x=PI/2;gleam.position.y=.056
 const dark=solid(root,shape('dark',()=>new T.PlaneGeometry(1.9,1.14)),0xffffff,{map:shadow,transparent:true,depthWrite:false})
 dark.rotation.x=-PI/2
 const path=[-1,0,1].map(i=>wake(root,i))
 root.sync=s=>{
  spin.position.set(s.x,s.y,s.z)
  spin.rotation.set(s.bank,-s.yaw+PI,.25*s.side*sin(s.age*7),'YXZ')
  for(const c of spin.children){
   if(c.material.map||c===gleam)c.rotation.z=s.side*s.age*(s.reflected?24:14)
  }
  base.material.color.setHex(s.reflected?0x9c3909:0x102353)
  lip.material.color.setHex(s.reflected?0xffffff:0xff9329)
  for(const r of rings)r.material.color.setHex(s.reflected?0xffdc32:0xa6ffff)
  dark.position.set(s.x,.021,s.z)
  for(const w of path)w.redraw(s)
 }
 return root
}
function tracer(maps){
 const root=new T.Group()
 const core=solid(root,shape('core',()=>new T.BoxGeometry(.041,.041,.61)),0xfffbae)
 core.position.z=-.29
 const edge=solid(root,shape('edge',()=>new T.BoxGeometry(.074,.074,.76)),0xff6020,{transparent:true,opacity:.51,depthWrite:false,blending:T.AdditiveBlending})
 edge.position.z=-.37
 const light=new T.Sprite(veil({map:maps.fire,blending:T.AdditiveBlending}))
 light.scale.setScalar(.36);root.add(light)
 root.sync=s=>{root.position.set(s.x,s.y,s.z);root.rotation.y=Math.atan2(s.vx,s.vz)}
 return root
}
export function ordnance(s,maps,shadow){return s.disc?planet(maps,shadow):tracer(maps)}
