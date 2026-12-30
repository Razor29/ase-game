import * as T from 'three'
import {foresee} from './foresight.js'
import {floorAt} from './layout.js'
import {tones,toneOf} from './telegraph.js'
// The road ahead of every shot, painted on the floor. A wide red road with
// arrows on it goes through you. A thin green line does not.
const {hypot,min,max,sin,PI}=Math
const most=130
export function pathMaps(canvas,maps){
 maps.road=canvas(64,64,(c,w,h)=>{
  c.fillStyle='#ffffff66';c.fillRect(0,0,w,h)
  c.fillStyle='#fff';c.fillRect(0,0,7,h);c.fillRect(w-7,0,7,h)
  c.lineWidth=11;c.strokeStyle='#fff';c.lineJoin='miter'
  c.beginPath();c.moveTo(13,16);c.lineTo(w/2,42);c.lineTo(w-13,16);c.stroke()
 })
 maps.road.wrapT=T.RepeatWrapping
}
function road(maps){
 const geo=new T.BufferGeometry()
 const at=new T.BufferAttribute(new Float32Array(most*6),3),uv=new T.BufferAttribute(new Float32Array(most*4),2),index=[]
 for(let i=0;i<most-1;i++)index.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)
 geo.setAttribute('position',at);geo.setAttribute('uv',uv);geo.setIndex(index)
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:maps.road,transparent:true,depthWrite:false,side:T.DoubleSide,color:tones.dodge}))
 m.frustumCulled=false;m.renderOrder=2
 return m
}
export function shotPath(maps){
 const root=new T.Group(),line=road(maps)
 // Closes in on the shot itself, so you can tell which one to worry about.
 const lock=new T.Sprite(new T.SpriteMaterial({map:maps.ring,transparent:true,depthWrite:false,color:tones.dodge,blending:T.AdditiveBlending}))
 lock.renderOrder=4;root.add(line,lock)
 let drawn=0,wide=0
 function lay(g,path,w){
  const at=line.geometry.attributes.position,uv=line.geometry.attributes.uv,n=min(most,path.length)
  let len=0
  for(let i=0;i<n;i++){
   const a=path[max(0,i-1)],b=path[min(n-1,i+1)],p=path[i],dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz)||1
   if(i)len+=hypot(p.x-path[i-1].x,p.z-path[i-1].z)
   const y=floorAt(g.room,p.x,p.z,0,p.y+.1)+.075,sx=dz/d*w/2,sz=-dx/d*w/2
   at.setXYZ(i*2,p.x-sx,y,p.z-sz);at.setXYZ(i*2+1,p.x+sx,y,p.z+sz)
   uv.setXY(i*2,0,len/.62);uv.setXY(i*2+1,1,len/.62)
  }
  at.needsUpdate=uv.needsUpdate=true
 }
 root.sync=(g,s,time)=>{
  const f=foresee(g,s)
  root.visible=!!f?.path
  if(!root.visible)return
  const w=f.hit?.36:.11
  if(drawn!==f.version||wide!==w){drawn=f.version;wide=w;lay(g,f.path,w)}
  // Only the part it has not flown yet, and not much past you.
  const n=min(most,f.path.length)
  let from=0,to=n-1
  while(from<n-2&&f.path[from+1].t<=f.past)from++
  if(f.hit)while(to>from+1&&f.path[to-1].t>f.past+f.t+.12)to--
  line.geometry.setDrawRange(from*6,(to-from)*6)
  const near=1-min(1,f.t/1.1)
  // Coming at you is one thing. Coming at you and returnable is an offer.
  const tone=toneOf(s)===tones.back?tones.back:tones.dodge
  line.material.color.setHex(f.hit?tone:tones.safe);lock.material.color.setHex(tone)
  line.material.opacity=f.hit?.62+.3*near+.08*sin(time*22):.5
  lock.visible=f.hit&&!s.lob
  if(lock.visible){
   lock.position.set(s.x,s.y,s.z);lock.scale.setScalar(.62+1.15*min(1,f.t));lock.material.opacity=.5+.5*near
   lock.material.rotation=time*3
  }
 }
 return root
}
