import {react} from './banter.js'
const {min,max,hypot}=Math
const drums=id=>id==='fill'||id==='encore'
const guitar=id=>id==='riff'||id==='solo'
export const isJam=id=>drums(id)||guitar(id)
function markBeat(g){
 const {p,boss:e}=g
 g.zones=[{x:p.x,z:p.z,y:g.p.grounded?g.p.y:0,r:e.beatIndex===3?1.08:.93,drum:true}]
 e.label=(e.move==='encore'?'Encore':'Drum fill')+'   '+(e.beatIndex+1)+' / 4'
}
export function soundcheck(g){
 const e=g.boss
 e.beatIndex=0;e.pulse=0;e.priorHP=g.hp
 if(drums(e.move)){
  e.wind=e.delay=1.08
  markBeat(g)
 }else e.wind=e.delay=.96
 g.audio('kit',.54,1.28)
}
// Attacks, lights, poses and audio share gameplay time, so a pause or the
// phase break cannot leave a stray beat or invisible hit in the next round.
export function downbeat(g){
 const {boss:e,p}=g
 e.route=null;e.pulse=.31
 if(drums(e.move)){
  const z=g.zones[0],last=e.beatIndex===3
  g.zones=[]
  z.life=z.ttl=.36;z.impact=true;g.fx.push(z)
  g.burst(z,null,12,.14,last?0xff9c3f:0xea42ff)
  g.audio(last?'crashkit':'kit',.99,[.91,1.06,.79,1][e.beatIndex])
  g.shake=last?.064:.027
  if(p.y<=z.y+.45&&hypot(p.x-z.x,p.z-z.z)<z.r)g.damage(last?19:12,false,e)
  if(g.result||e.downAt)return
  if(!last){
   e.beatIndex++
   e.wind=e.delay=e.enraged?.46:.52
   markBeat(g)
   return
  }
  if(e.move==='encore'){
   for(let k=0;k<6;k++)g.launch(e,e.aim+(k-2.5)*.355,3,3.56)
  }
  react(g,e.move,g.hp<e.priorHP)
  e.recover=.72;e.cd=1.61;e.exposed=.76
  return
 }
 const solo=e.move==='solo',strums=solo?4:3
 const offsets=solo?[0,-.32,.32,0]:[0,-.22,.22]
 const spacing=e.enraged?.31:.37
 const strum=i=>{
  if(i){e.target=g.ahead(e);e.aim=Math.atan2(e.target.x-e.x,e.z-e.target.z)}
  e.pulse=.31;e.beatIndex=i
  g.audio('riff',.78,[1,.84,1.12,.75][i])
  g.launch(e,e.aim+offsets[i]*e.turn,'chord'+(i%2),4.57,{wave:true,y:.6,damage:15})
  g.burst(e,null,4,.74,i%2?0x47ffff:0xff0f73)
 }
 strum(0)
 for(let i=1;i<strums;i++)g.later(spacing*i,()=>strum(i))
 e.recover=(strums-1)*spacing+.5;e.cd=e.recover+(e.enraged?.87:1.17)
 g.later(min(1.74,hypot(p.x-e.x,p.z-e.z)/5.6+.27),()=>react(g,e.move,g.hp<e.priorHP))
}
export function jamPose(e,beat){
 if((e.wind||e.recover)&&drums(e.move)){
  if(!e.wind)return 7
  return e.pulse?(e.beatIndex%2?5:6):4
 }
 if(e.wind)return beat<.3?0:1
 if(e.pulse)return e.pulse>.185?2:3
 return e.recover>.4?1:0
}
export function soundWave(c,i){
 const pink=i?'#20f6ff':'#ff2475'
 c.lineJoin='round';c.lineCap='round'
 c.shadowColor=pink;c.shadowBlur=21
 for(let [width,color] of [[24,pink],[7,'#fffadc']]){
  c.beginPath()
  for(let n=0;n<=175;n++){
   const t=n/175
   c.lineTo(24+t*464,118+Math.sin(t*8*Math.PI)*Math.sin(t*Math.PI)*39)
  }
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 c.save();c.translate(256,90);c.rotate(-.15)
 c.strokeStyle='#180919';c.fillStyle='#fff8a9';c.lineWidth=9
 c.beginPath();c.moveTo(-43,39);c.lineTo(-43,-56);c.lineTo(56,-64);c.lineTo(56,28)
 c.lineTo(33,28);c.lineTo(33,-34);c.lineTo(-20,-30);c.lineTo(-20,39);c.closePath()
 c.stroke();c.fill()
 for(const [x,y] of [[-48,40],[30,29]]){
  c.beginPath();c.ellipse(x,y,29,21,-.36,0,Math.PI*2);c.stroke();c.fill()
 }
 c.restore()
}
