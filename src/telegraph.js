import * as T from 'three'
import {film,shape} from './spare.js'
// Everything that says "not there" before it happens, plus the shots that are
// too big to be a sprite. Colour means the same thing everywhere:
// red dodge, cyan shoot it back, violet shoot it down, gold jump over it.
const {sin,cos,PI,min,max,hypot,atan2,abs}=Math
export const tones={dodge:0xff3048,back:0x35fffa,pop:0xc168ff,jump:0xffc629,safe:0x3dffb0}
export function toneOf(s){
 if(s.back||s.reflected||s.ball||s.hatch||s.paper)return tones.back
 if(s.mail)return s.mail==='phish'?tones.safe:s.mail==='gold'?tones.jump:s.mail==='urgent'?tones.dodge:tones.pop
 if(s.ring||s.wave)return tones.jump
 return s.hp?tones.pop:tones.dodge
}
export function telegraphMaps(canvas,maps){
 maps.ribbon=canvas(64,256,(c,w,h)=>{
  const g=c.createLinearGradient(0,h,0,0)
  g.addColorStop(0,'#ffffffe0');g.addColorStop(.7,'#ffffff90');g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(0,0,6,h);c.fillRect(w-6,0,6,h)
  c.globalAlpha=.34;c.fillRect(6,0,w-12,h);c.globalAlpha=.9
  c.lineWidth=9;c.strokeStyle=g
  for(let y=34;y<h;y+=62){c.beginPath();c.moveTo(14,y+22);c.lineTo(w/2,y);c.lineTo(w-14,y+22);c.stroke()}
 })
 maps.spot=canvas(256,256,c=>{
  c.beginPath();c.arc(128,128,121,0,2*PI);c.fillStyle='#ffffff5c';c.fill()
  c.lineWidth=11;c.strokeStyle='#fff';c.stroke()
  c.lineWidth=7;for(let i=0;i<4;i++){c.save();c.translate(128,128);c.rotate(i*PI/2);c.beginPath();c.moveTo(0,-112);c.lineTo(0,-72);c.stroke();c.restore()}
 })
 maps.puddle=canvas(256,256,c=>{
  c.translate(128,128);c.fillStyle='#35bfff8c';c.strokeStyle='#d8fbffd0';c.lineWidth=6
  c.beginPath()
  for(let i=0;i<=40;i++){const a=i*PI/20,r=99+15*sin(a*3)+9*sin(a*5+1);c.lineTo(cos(a)*r,sin(a)*r)}
  c.closePath();c.fill();c.stroke()
  c.fillStyle='#f2ffffb8'
  for(let i=0;i<17;i++){const a=i*2.4,r=22+i*4;c.beginPath();c.arc(cos(a)*r,sin(a)*r,3+i%4*2,0,2*PI);c.fill()}
 })
 maps.sheet=canvas(96,128,(c,w,h)=>{
  c.fillStyle='#fffdf0';c.fillRect(0,0,w,h);c.fillStyle='#40507a'
  c.fillRect(10,12,50,8);for(let y=32;y<116;y+=12)c.fillRect(10,y,y%24?74:58,4)
 })
 maps.page=canvas(128,128,c=>{
  c.fillStyle='#fffdf0';c.strokeStyle='#26304f';c.lineWidth=5;c.fillRect(18,5,92,118);c.strokeRect(18,5,92,118)
  c.fillStyle='#ff4a63';c.fillRect(30,18,44,9);c.fillStyle='#7f8bb0'
  for(let y=38;y<110;y+=13)c.fillRect(30,y,y%2?66:50,6)
 })
 // Sticky notes from above. The last one is an epic.
 ;['ASAP','TODO','BY EOD','P1','×12','FYI','EPIC'].forEach((word,i)=>{maps['task'+i]=canvas(192,192,c=>{
  const epic=i===6
  c.translate(96,96);c.rotate([-.09,.07,-.04,.1,-.07,.05,-.03][i])
  c.fillStyle='#1b1230';c.fillRect(-84,-80,168,162);c.fillStyle=epic?'#c58bff':['#ffe14d','#ffb3d9','#9af0ff'][i%3];c.fillRect(-77,-73,154,148)
  c.fillStyle='#00000024';c.fillRect(-77,-73,154,24);c.beginPath();c.moveTo(77,75);c.lineTo(40,75);c.lineTo(77,38);c.fill()
  c.textAlign='center';c.fillStyle='#1b1230';c.font=(epic?70:62)+'px Impactful';c.fillText(word,0,26,138);c.fillRect(-52,42,74,7);c.fillRect(-52,56,48,7)
 })})
 maps.tennis=canvas(128,128,c=>{
  c.beginPath();c.arc(64,64,57,0,2*PI);c.fillStyle='#d6f02c';c.fill()
  c.save();c.clip();c.beginPath();c.arc(46,46,62,0,2*PI);c.lineWidth=0;c.fillStyle='#ecff62';c.fill()
  c.strokeStyle='#fbffe6';c.lineWidth=9
  for(const x of [-14,142]){c.beginPath();c.arc(x,64,52,0,2*PI);c.stroke()}
  c.restore();c.beginPath();c.arc(64,64,57,0,2*PI);c.strokeStyle='#4b5a10';c.lineWidth=6;c.stroke()
 })
}
const basic=film
const lying=()=>shape('lying',()=>new T.PlaneGeometry(1,1).rotateX(-PI/2))
function plane(root,map,color,opacity=1,extra={}){
 const m=new T.Mesh(lying(),basic({map,color,opacity,...extra}));root.add(m);return m
}
// ---- Aim lines: amber while the boss follows you. Once committed, red if
// you are standing in it and green if you are not.
export function aimLines(maps){
 const root=new T.Group();root.lanes=[]
 root.sync=(g,e,time)=>{
  const lanes=(e.wind>0&&e.preview||[]).map(l=>({a:l.a||0,bend:e.move==='saucers'&&l.a}))
  while(root.lanes.length<lanes.length)root.lanes.push(plane(root,maps.ribbon,0xffffff,.8,{side:T.DoubleSide}))
  const beat=1-(e.wind/e.delay||0),reach=e.target?hypot(e.target.x-e.x,e.target.z-e.z)+3.4:9
  root.lanes.forEach((m,i)=>{
   const l=lanes[i];m.visible=!!l
   if(!l)return
   const a=e.aim+l.a,rise=(e.target?.y||0)-e.y,len=reach*min(1,.25+beat*2.4)
   const cx=e.x+sin(a)*(len/2+.4),cz=e.z-cos(a)*(len/2+.4)
   m.position.set(cx,e.y+.06+rise*min(1,len/2/reach),cz)
   m.rotation.set(Math.atan2(rise,reach),-a,0,'YXZ')
   m.scale.set(.34,1,len)
   // A lane that curves cannot be judged from a straight line, so it stays white.
   const off=abs((g.p.x-e.x)*cos(a)+(g.p.z-e.z)*sin(a)),clear=off>.37
   m.material.color.setHex(!e.locked?0xffa22e:l.bend?0xffffff:clear?tones.safe:tones.dodge)
   m.material.opacity=e.locked?.95:.4+.3*beat
  })
 }
 return root
}
// ---- Where a lobbed can or loaf is going to come down.
export function landing(maps){
 const root=new T.Group(),spot=plane(root,maps.spot,tones.dodge,.8),clock=plane(root,maps.ring,0xfff0b0,1)
 // Whatever drops from the ceiling starts above your view. This part does not.
 const thread=new T.Mesh(shape('thread',()=>new T.CylinderGeometry(.5,1,1,10,1,true).translate(0,.5,0)),basic({color:0xffd447,opacity:0,blending:T.AdditiveBlending}))
 root.add(thread)
 root.sync=(s,time)=>{
  const t=min(1,s.age/s.travel)
  root.position.set(s.tx,s.ty+.055,s.tz)
  spot.scale.setScalar(s.r*2);spot.material.opacity=(s.doomed?.5:.22)+.4*t+.1*sin(time*24);spot.rotation.y=time*1.3
  spot.material.color.setHex(s.doomed?tones.dodge:tones.safe);clock.material.color.setHex(s.doomed?0xfff0b0:tones.safe)
  clock.position.y=.02;clock.scale.setScalar(s.r*2*(2.3-1.2*t));clock.material.opacity=.4+.6*t
  if(thread.visible=!!s.falls&&t<1){const w=.05+.05*t;thread.scale.set(w,max(.05,s.y-s.ty),w);thread.material.opacity=.25+.45*t}
 }
 return root
}
// ---- Shockwave. The lip is as tall as the jump you need.
export function shockRing(maps){
 const root=new T.Group()
 const wall=new T.Mesh(shape('wall',()=>new T.CylinderGeometry(1,1,.42,72,1,true)),basic({color:tones.jump,side:T.DoubleSide,opacity:.55,blending:T.AdditiveBlending}))
 const lip=new T.Mesh(shape('lip',()=>new T.TorusGeometry(1,.02,6,80).rotateX(PI/2)),basic({color:0xfff4c0}))
 const floor=plane(root,maps.ring,tones.jump,.9)
 root.add(wall,lip)
 root.sync=(s,time)=>{
  root.position.set(s.x,s.y,s.z)
  wall.scale.set(s.r,1,s.r);wall.position.y=.21;lip.scale.set(s.r,1,s.r);lip.position.y=.42
  floor.scale.setScalar(s.r*2.29);floor.position.y=.035
  // Green the moment your jump is going to clear it.
  const k=s.doomed?tones.jump:tones.safe
  wall.material.color.setHex(k);floor.material.color.setHex(k)
  wall.material.opacity=(s.doomed?.42:.2)+.14*sin(time*30)
 }
 return root
}
