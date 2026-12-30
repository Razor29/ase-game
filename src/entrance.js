import * as T from 'three'
import {cue} from './sasson.js'
// The big entrance: dimmed lights, a wall of smoke, something glowing behind
// it, and a shadow far too large for whoever is casting it.
const {sin,cos,PI,min,max,hypot}=Math
const ease=(a,b,t)=>{const k=min(1,max(0,(t-a)/(b-a)));return k*k*(3-2*k)}
// Share of the view the shadow fills after each footstep.
const heights=[.4,.68,1]
export function entranceMaps(canvas,maps){
 // Drawn small and scaled up, so the smoke has pixels like everything else.
 maps.smoke=canvas(48,48,c=>{
  for(let i=0;i<26;i++){
   const a=i*2.4,r=1.1*Math.sqrt(i)*2.6,s=9.5-i*.17
   c.fillStyle=i%3?'#ffffff3a':'#d9d5ea40';c.beginPath();c.arc(24+cos(a)*r,24+sin(a)*r,s,0,2*PI);c.fill()
  }
 })
 maps.smoke.magFilter=T.NearestFilter
 maps.halo=canvas(128,128,c=>{
  const g=c.createRadialGradient(64,64,2,64,64,63)
  g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffb0');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 maps.beams=canvas(256,256,c=>{
  c.translate(128,128)
  const g=c.createRadialGradient(0,0,8,0,0,127);g.addColorStop(0,'#ffffffd0');g.addColorStop(1,'#ffffff00');c.fillStyle=g
  for(let i=0;i<14;i++){const a=i*PI/7,w=.07+.05*(i%3);c.beginPath();c.moveTo(0,0);c.lineTo(cos(a-w)*128,sin(a-w)*128);c.lineTo(cos(a+w)*128,sin(a+w)*128);c.fill()}
 })
 maps.blank=canvas(4,4,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h)})
}
// How tall the shadow is: three footsteps up, and one long way down.
export function shadowSize(t,small,full=8.5){
 let size=0
 cue.booms.forEach((b,i)=>{
  if(t<b)return
  const k=min(1,(t-b)/.34),from=i?heights[i-1]:0
  size=from+(heights[i]-from)*(1+1.7*(k-1)**3+.7*(k-1)**2)
 })
 const k=ease(cue.shrink,cue.reveal,t)
 return size*full+(small-size*full)*k
}
export function bigEntrance(maps){
 const root=new T.Group()
 const sprite=(map,order,color,add)=>{
  const s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,depthTest:false,color,opacity:0,...(add?{blending:T.AdditiveBlending}:{alphaTest:.012})}))
  s.renderOrder=order;root.add(s);return s
 }
 // Darkens the room but not the show, which is drawn after it.
 const dim=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:maps.blank,color:0x03020c,transparent:true,depthTest:false,depthWrite:false,opacity:0}))
 dim.renderOrder=5;root.add(dim)
 const beams=sprite(maps.beams,6,0xffb648,true),halo=sprite(maps.halo,6,0xffc766,true),shadow=sprite(maps.sasson0,8,0x07040f)
 const puffs=Array.from({length:34},(_,i)=>{
  const front=i%2,s=sprite(maps.smoke,front?9:7,0xffffff)
  return {s,front,side:sin(i*12.9)*.5+(i%7-3)*.74,y:.2+(i*.618%1)**1.5*4.4,size:1.9+(i*.37%1)*2.1,at:(i*.271%1)*1.15,spin:(i%5-2)*.12,tilt:i*1.7}
 })
 // Low fog on the floor, so the cloud never ends in a straight line.
 const fog=Array.from({length:12},(_,i)=>{
  const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:maps.smoke,transparent:true,depthWrite:false,depthTest:false,opacity:0}))
  m.rotation.x=-PI/2;m.renderOrder=9;root.add(m);return {m,side:(i%6-2.5)*1.45,near:i<6?1.1:2.3+.5*sin(i*3),size:3.4+i%3}
 })
 const embers=Array.from({length:32},(_,i)=>({s:sprite(maps.blank,10,i%4?0xffcb52:0x59f2ff,true),k:i*.618%1,side:(i*.383%1-.5)*7,v:.16+(i*.27%1)*.2}))
 root.sync=(s,p,cam,small)=>{
  const t=s.t,d=hypot(s.x-p.x,s.z-p.z)||1,ux=(s.x-p.x)/d,uz=(s.z-p.z)/d
  // The show is staged between him and you, close enough to loom. Offsets
  // are sideways, up, and toward the camera.
  const D=min(d,5.4),lean=d-D,base=min(s.y,p.y),wide=1.2
  const at=(o,side,y,near,k=1)=>o.position.set(s.x-uz*side-ux*(near+lean*k),s.y+(base-s.y)*k+y,s.z+ux*side-uz*(near+lean*k))
  const show=ease(.9,2,t),gone=ease(cue.shrink,cue.hello,t),lit=ease(1.7,3.4,t)*(1-gone)
  dim.position.copy(cam.position);dim.quaternion.copy(cam.quaternion);dim.translateZ(-.1);dim.scale.set(.9,.5,1)
  dim.material.opacity=.7*ease(.15,1.2,t)*(1-ease(cue.reveal,cue.fight-.3,t))
  // As tall as the screen. Then the smoke clears, and he was over there all along.
  const back=1-ease(cue.shrink,cue.reveal,t),top=.865+p.y-base+D*Math.tan(cam.fov*PI/360)*.93,size=shadowSize(t,small,top/.7)
  at(beams,0,2.7*wide,-.7);beams.scale.setScalar((12+sin(t*1.3))*wide);beams.material.rotation=t*.11;beams.material.opacity=.62*lit
  at(halo,0,2.6*wide,-.6);halo.scale.setScalar((8.8+.35*sin(t*2.1))*wide);halo.material.opacity=.92*lit
  shadow.visible=t>=cue.booms[0]&&t<cue.reveal
  at(shadow,0,size*.469,0,back);shadow.scale.setScalar(max(.01,size));shadow.material.opacity=.97
  for(const o of puffs){
   const k=ease(cue.smoke+o.at,cue.smoke+o.at+1.1,t),away=gone*gone
   const big=o.size*(.45+.55*k+.7*away)*wide
   at(o.s,o.side*(.6+.4*k+1.5*away)*wide,max(big*.36,o.y*(.35+.65*k)*wide)+.9*away+.1*sin(t*1.1+o.tilt),o.front?.7+.5*sin(o.tilt):-.35)
   o.s.scale.setScalar(big);o.s.material.rotation=o.tilt+t*o.spin
   o.s.material.opacity=show*k*(1-gone)*(o.front?o.y>1.9?.34:.72:.85)
   // Warm in front of the light, cold at the edges.
   const warm=lit*max(0,1-Math.abs(o.side)/3.2)
   o.s.material.color.setRGB(.42+.5*warm,.4+.27*warm,.56-.12*warm)
  }
  for(const [i,o] of fog.entries()){
   const k=ease(cue.smoke+.3,cue.smoke+2,t)*(1-gone)
   at(o.m,(o.side+.3*sin(t*.5+i))*wide,.05+i*.006,o.near*(.5+.5*k));o.m.rotation.z=i*1.9+t*.07
   o.m.scale.setScalar(o.size*wide*(.6+.4*k));o.m.material.opacity=.62*k
   o.m.material.color.setRGB(.42+.4*lit,.4+.2*lit,.56-.1*lit)
  }
  for(const o of embers){
   const k=(o.k+t*o.v)%1
   at(o.s,(o.side*(1-.35*k)+.35*sin(t*2+o.k*20))*wide,k*5.4,.3*sin(o.k*40))
   o.s.scale.setScalar(.035+.05*(o.k*7%1));o.s.material.opacity=ease(1.4,2.4,t)*(1-ease(cue.reveal,cue.fight,t))*sin(k*PI)
  }
 }
 return root
}
// ---- Which of his twenty-four pictures to show.
const poses={stomp:11,hype:19,redteam:18,demo:17,flop:23,awards:26,pose:7}
export function sassonPose(s,time){
 const hairy=s.look==='hairy',b=hairy?8:0,{move}=s
 if(s.mode==='out')return time-s.outAt<.42?14:15
 if(s.mode==='strip')return hairy?7:6
 if(s.mode==='entrance')return 0
 if(s.leap)return s.leap.flop?22:b+1
 if(s.floored>time)return 15
 if(s.puffed>time)return 27
 if(move==='deduce'&&(s.wind>0||s.anim>.12))return hairy?s.wind>.3?24:25:28
 if(!hairy){if(s.wind>0)return 3;if(s.anim>.12)return move==='hype'?3:4}
 else if(s.wind>0)return poses[move]||20
 else if(s.anim>.12)return move==='stomp'?12:move==='chairs'||move==='demo'||move==='awards'?21:poses[move]||8
 if(s.flinch>0)return b+5
 return s.speed>.4?b+1+Math.floor(s.stride*1.6)%2:b
}
