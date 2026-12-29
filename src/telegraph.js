import * as T from 'three'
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
 // A wall of text, literally. One texture, sliced across the tiles.
 maps.words=canvas(1024,256,(c,w,h)=>{
  c.fillStyle='#0e1230';c.fillRect(0,0,w,h)
  c.font='25px Code';c.fillStyle='#fff2c4'
  const lines=['as I said, and I will say it again, what I said is what I meant to say about','the thing itself, which is of course the thing, and those who know what I mean','know what I mean, and the rest will get a summary, which is longer than this,','so to be brief, let us go back to the beginning, where I was about to explain','why there is nothing to explain, in nine parts, of which this is still the','first, and before anybody asks, yes, there are slides, there are always slides','and with that I would like to conclude the introduction to the introduction,']
  lines.forEach((l,i)=>c.fillText(l,6,31+i*34,w-12))
  c.fillStyle='#ff3553';c.fillRect(0,0,w,7);c.fillRect(0,h-7,w,7)
 })
}
const basic=(o)=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,...o})
const lying=()=>new T.PlaneGeometry(1,1).rotateX(-PI/2)
function plane(root,map,color,opacity=1,extra={}){
 const m=new T.Mesh(lying(),basic({map,color,opacity,...extra}));root.add(m);return m
}
// ---- Aim lines: amber while the boss follows you. Once committed, red if
// you are standing in it and green if you are not.
export function aimLines(maps){
 const root=new T.Group();root.lanes=[]
 root.sync=(g,e,time)=>{
  const list=e.wind>0&&e.preview||[],lanes=[]
  for(const line of list){
   if(line.gap===undefined)lanes.push({a:line.a||0,w:.34,side:0,bend:e.move==='saucers'&&line.a})
   else for(const s of [-1,1]){
    // Both sides of the wall, with the way through marked in green.
    const inner=line.gap+s*1.05,outer=s*6.2,w=max(.2,abs(outer-inner))
    lanes.push({a:0,w,side:(inner+outer)/2,wide:true})
    if(s>0)lanes.push({a:0,w:1.9,side:line.gap,safe:true})
   }
  }
  while(root.lanes.length<lanes.length)root.lanes.push(plane(root,maps.ribbon,0xffffff,.8,{side:T.DoubleSide}))
  const beat=1-(e.wind/e.delay||0),reach=e.target?hypot(e.target.x-e.x,e.target.z-e.z)+3.4:9
  root.lanes.forEach((m,i)=>{
   const l=lanes[i];m.visible=!!l
   if(!l)return
   const a=e.aim+l.a,rise=(e.target?.y||0)-e.y,len=reach*min(1,.25+beat*2.4)
   const cx=e.x+sin(a)*(len/2+.4)+cos(a)*l.side,cz=e.z-cos(a)*(len/2+.4)+sin(a)*l.side
   m.position.set(cx,e.y+.06+rise*min(1,len/2/reach),cz)
   m.rotation.set(Math.atan2(rise,reach),-a,0,'YXZ')
   m.scale.set(l.w,1,len)
   // A lane that curves cannot be judged from a straight line, so it stays white.
   const off=abs((g.p.x-e.x)*cos(a)+(g.p.z-e.z)*sin(a)-l.side),clear=off>l.w/2+.2
   m.material.color.setHex(l.safe?tones.safe:!e.locked?0xffa22e:l.bend?0xffffff:clear?tones.safe:tones.dodge)
   m.material.opacity=l.safe?.55+.25*sin(time*9):(e.locked?.95:.4+.3*beat)*(l.wide?.42:1)
  })
 }
 return root
}
// ---- Where a lobbed can or loaf is going to come down.
export function landing(maps){
 const root=new T.Group(),spot=plane(root,maps.spot,tones.dodge,.8),clock=plane(root,maps.ring,0xfff0b0,1)
 root.sync=(s,time)=>{
  const t=min(1,s.age/s.travel)
  root.position.set(s.tx,s.ty+.055,s.tz)
  spot.scale.setScalar(s.r*2);spot.material.opacity=(s.doomed?.5:.22)+.4*t+.1*sin(time*24);spot.rotation.y=time*1.3
  spot.material.color.setHex(s.doomed?tones.dodge:tones.safe);clock.material.color.setHex(s.doomed?0xfff0b0:tones.safe)
  clock.position.y=.02;clock.scale.setScalar(s.r*2*(2.3-1.2*t));clock.material.opacity=.4+.6*t
 }
 return root
}
// ---- Shockwave. The lip is as tall as the jump you need.
export function shockRing(maps){
 const root=new T.Group()
 const wall=new T.Mesh(new T.CylinderGeometry(1,1,.42,72,1,true),basic({color:tones.jump,side:T.DoubleSide,opacity:.55,blending:T.AdditiveBlending}))
 const lip=new T.Mesh(new T.TorusGeometry(1,.02,6,80).rotateX(PI/2),basic({color:0xfff4c0}))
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
export function wallTile(s,maps){
 const root=new T.Group(),geo=new T.BoxGeometry(.97,1.75,.07),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,(s.wall+uv.getX(i))/13)
 const tile=new T.Mesh(geo,new T.MeshBasicMaterial({map:maps.words}))
 const edge=plane(root,maps.ribbon,tones.dodge,.8);edge.scale.set(1,1,1.6)
 root.add(tile)
 root.sync=(s,time)=>{
  root.position.set(s.x,s.y-.95,s.z);root.rotation.y=-atan2(s.vx,-s.vz)
  const up=min(1,s.age*5);tile.scale.y=up;tile.position.y=.02+.875*up+.03*sin(time*8+s.wall)
  edge.position.set(0,.05,-.9);edge.material.color.setHex(s.doomed?tones.dodge:tones.safe)
 }
 return root
}
