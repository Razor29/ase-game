import {paw} from './paw.js'
import {toneOf,tones} from './telegraph.js'
import {foresee} from './foresight.js'
const css=n=>'#'+n.toString(16).padStart(6,'0')
// A player-oriented plan of the room. Keep north at the top of the
// player's view so that a left-hand opening is always a left strafe.
const {sin,cos,PI,min,max,hypot}=Math
export function radar(g,el,fov){
 const c=el.getContext('2d'),{p,room}=g
 const s=81/max(room.w,room.h)
 c.clearRect(0,0,256,256)
 c.save();c.translate(128,128)
 c.beginPath();c.arc(0,0,120,0,PI*2)
 c.fillStyle='#050b20c7';c.fill()
 c.strokeStyle='#95cedbc2';c.lineWidth=3;c.stroke();c.clip()
 c.rotate(-p.a);c.scale(s,s)
 c.strokeStyle='#ddddee';c.lineWidth=2/s
 c.fillStyle='#111735c9'
 c.fillRect(-room.w,-room.h,2*room.w,2*room.h)
 c.strokeRect(-room.w,-room.h,2*room.w,2*room.h)
 c.beginPath();c.rect(-room.w,-room.h,2*room.w,2*room.h);c.clip()
 for(const b of room.terrain){
  c.fillStyle=b.style==='post'?'#bbcbdd':b.style==='ramp'?'#87accd':'#5c668d'
  c.fillRect(b.x-b.rx,b.z-b.rz,2*b.rx,2*b.rz)
 }
 for(const b of [...room.pads,...room.prizes]){
  if(b.wait)continue
  c.fillStyle=b.wait===undefined?'#5cffff':'#ffca3a'
  c.beginPath();c.arc(b.x,b.z,5.25/s,0,2*PI);c.fill()
 }
 c.beginPath();c.moveTo(p.x,p.z)
 c.arc(p.x,p.z,22,-PI/2+p.a-fov,-PI/2+p.a+fov);c.closePath()
 c.fillStyle='#4dfcff35';c.fill()
 c.fillStyle='rgba(255,42,70,'+(.37+.15*sin(14*g.time))+')'
 for(const z of g.foes.flatMap(e=>e.zones)){
  c.save();c.translate(z.x,z.z)
  if(z.r){c.beginPath();c.arc(0,0,z.r,0,PI*2);c.fill()}
  else{c.rotate(z.a);c.fillRect(-z.w/2,-z.d/2,z.w,z.d)}
  c.restore()
 }
 for(const b of room.blocks){
  if(b.hp){
   c.fillStyle='#adc2d3';c.fillRect(b.x-b.r,b.z-b.r,2*b.r,2*b.r)
  }else if(b.drop){
   c.fillStyle=b.loot?'#51fbff':'#67ff80';c.fillRect(b.x-.21,b.z-.56,.42,1.12);c.fillRect(b.x-.56,b.z-.21,1.12,.42)
  }
 }
 for(const b of g.shots){
  if(b.gone||b.fake)continue
  c.fillStyle=c.strokeStyle=b.disc?b.reflected?'#67fff5':'#ffb330':css(toneOf(b))
  if(b.ring){c.lineWidth=5/s;c.beginPath();c.arc(b.x,b.z,b.r,0,2*PI);c.stroke();continue}
  if(b.lob){c.lineWidth=3/s;c.beginPath();c.arc(b.tx,b.tz,b.r,0,2*PI);c.stroke()}
  c.beginPath();c.arc(b.x,b.z,(b.disc?7:b.mail?6:4.7)/s,0,2*PI);c.fill()
 }
 if(g.jesse){
  const {x,z,mark}=g.jesse
  if(mark){
   c.beginPath();c.arc(mark.x,mark.z,mark.r,0,2*PI)
   c.fillStyle='#f73590aa';c.fill();c.strokeStyle='#ff98da';c.lineWidth=2/s;c.stroke()
  }
  c.save();c.translate(x,z);c.rotate(p.a);paw(c,0,0,10.5/s);c.restore()
 }
 for(const e of g.living){
  c.save();c.translate(e.x,e.z);c.rotate(p.a+PI/4)
  c.fillStyle='#fa173e';c.strokeStyle='#ffe398';c.lineWidth=2/s
  c.fillRect(-.7,-.7,1.4,1.4);c.strokeRect(-.7,-.7,1.4,1.4);c.restore()
 }
 c.translate(p.x,p.z);c.rotate(p.a)
 c.fillStyle='#80ffff';c.strokeStyle='#061226';c.lineWidth=3/s
 c.beginPath();c.moveTo(0,-1.07);c.lineTo(.81,.92);c.lineTo(0,.63);c.lineTo(-.81,.92);c.closePath();c.stroke();c.fill();c.restore()
}
// Screen-space motion lines at the edge leave the aiming area clear.
export function rushLines(g,canvas){
 const quiet=!g.rush&&!g.focus&&!g.result
 if(canvas.hidden!==quiet)canvas.hidden=quiet
 if(quiet)return
 const c=canvas.getContext('2d')
 const win=g.result==='win'
 const k=win?min(1,g.slow*2):g.focus?g.focus/.49:sin(g.rush/.235*PI)
 c.clearRect(0,0,960,540)
 if(k<=0)return
 c.save();c.translate(480,270)
 const shade=c.createRadialGradient(0,0,64,0,0,520)
 shade.addColorStop(.28,'#00000000')
 shade.addColorStop(1,win?'#fa800e88':'#00bbde6c');c.globalAlpha=k;c.fillStyle=shade;c.fillRect(-480,-270,960,540)
 for(let i=0;i<43;i++){
  c.rotate(2.4)
  const off=(i*.727+g.time*3.1)%1
  const r=(.56+off*.5)*min(480/(.001+Math.abs(cos((i+1)*2.4))),270/(.001+Math.abs(sin((i+1)*2.4))))
  c.globalAlpha=k*(.71-.51*off)
  c.fillStyle=i%3?'#fffadd':win?'#ffe247':'#44ffff'
  c.beginPath();c.moveTo(r,0);c.lineTo(r+270,2+i%7);c.lineTo(r+320,-1-i%4);c.closePath();c.fill()
 }
 c.restore()
}

// One tick per threat on a ring around the crosshair, pointing at where it is.
// Only shots that are going to hit you get one: red, and longer the sooner.
export function threats(g,canvas,fov){
 const c=canvas.getContext('2d'),{p}=g
 if(canvas.marked)c.clearRect(0,0,512,512)
 canvas.marked=false
 if(g.result||g.introTime)return
 c.save();c.translate(256,256);c.lineCap='round'
 for(const s of g.shots){
  if(s.back||s.reflected||s.fake||s.gone||s.ring||s.mail==='phish'||s.mail==='gold')continue
  const x=(s.lob?s.tx:s.x)-p.x,z=(s.lob?s.tz:s.z)-p.z,d=hypot(x,z)
  if(d>11||s.lob&&d>s.r+1.4)continue
  const a=Math.atan2(sin(Math.atan2(x,-z)-p.a),cos(Math.atan2(x,-z)-p.a))
  if(Math.abs(a)<fov*.92)continue
  // Already past you, and leaving.
  if(!s.homing&&!s.mail&&!s.disc&&!s.lob&&(s.vx*x+s.vz*z)>0)continue
  // Mail and Jesse make up their minds as they go. Everything else is known.
  const fate=foresee(g,s)
  if(fate&&!fate.hit&&!fate.aiming)continue
  const k=fate?.hit?1-min(1,fate.t/1.6):1-d/11,w=.05+.13*k
  c.globalAlpha=.35+.65*k;c.lineWidth=6+13*k;c.strokeStyle=fate?.hit?css(tones.dodge):css(toneOf(s))
  c.beginPath();c.arc(0,0,206,a-PI/2-w,a-PI/2+w);c.stroke();canvas.marked=true
 }
 c.restore()
}
