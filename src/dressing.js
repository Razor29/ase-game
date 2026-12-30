import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const {sin,cos,PI,min,max}=Math
export const newActions=['michael','sean','yehuda','tal','yaron','yariv','amir']
export function setupProps(g,{scene,mat,maps,surface,canvas,machines,shadows}){
 // Soft contact shadows, shaded side walls and a bright break seam. Vertex
 // colors keep each case to a single draw, including its damage tint.
 const tile=maps['case'+g.level]
 const contact=mat({map:shadows,transparent:true,depthWrite:false,vertexColors:true})
 const geometry=geo=>{surface.push(geo);return geo}
 const floor=geometry(new T.PlaneGeometry(1,1).rotateX(-PI/2))
 const lines=geometry(new T.BoxGeometry(1,.028,1))
 const strips=[0xff8042,0x52fff9].map(color=>mat({color}))
 // The bright seams of all crates are drawn together. A broken one shrinks
 // to nothing; a crate that has just been hit still shakes with its seam.
 const shared=[],spare=new T.Object3D()
 function every(geo,m,blocks,y,scale){
  if(!blocks.length)return
  const o=new T.InstancedMesh(geo,m,blocks.length);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(o);surface.push(o);shared.push({o,blocks,y,scale})
 }
 function settle(b,root){
  for(const {o,blocks,y,scale} of shared){
   const i=blocks.indexOf(b)
   if(i<0)continue
   const s=scale(b.r*2);spare.position.set(0,y,0);spare.scale.set(s,1,s)
   if(b.hp<=0)spare.scale.setScalar(0)
   spare.updateMatrix();root.updateMatrix();o.setMatrixAt(i,spare.matrix.premultiply(root.matrix));o.instanceMatrix.needsUpdate=true
  }
 }
 function mesh(root,geo,m,x,y,z){
  const o=new T.Mesh(geo,m);root.add(o);o.position.set(x,y,z);return o
 }
 const cube=geometry(new T.BoxGeometry())
 const colors=[]
 for(let c of [.55,.41,1,.32,.94,.77])for(const f of [1,1,.67,.67])colors.push(c*f,c*f,c*f)
 cube.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const damage=canvas(256,256,c=>{
  c.strokeStyle='#130a1c';c.lineWidth=7
  for(let i=0;i<8;i++){
   c.beginPath();c.moveTo(136,124)
   for(let j=1;j<=6;j++){
    const a=i*.785+sin(i+j*3.8)*.16
    c.lineTo(136+34*j*cos(a),124+34*j*sin(a))
   }
   c.stroke()
  }
 })
 const {blocks}=g.room
 // A dark shadow and a wide faint one, as one shape with two strengths.
 const pair=geometry(mergeGeometries([[2.18,0,.9],[2.54,.003,.45]].map(([k,y,a])=>{
  const p=new T.PlaneGeometry(k,k).rotateX(-PI/2).translate(0,y,0);p.setAttribute('color',new T.Float32BufferAttribute([1,1,1,a,1,1,1,a,1,1,1,a,1,1,1,a],4));return p
 })))
 strips.forEach((m,i)=>every(lines,m,blocks.filter(b=>+b.loot===i),.054,s=>s+.03))
 for(const b of blocks){
  const root=new T.Group(),size=b.r*2
  scene.add(root);root.position.set(b.x,0,b.z)
  const face=mat({map:g.data.id==='tal'&&b.loot?maps.cooler:tile,vertexColors:true})
  mesh(root,cube,face,0,b.height*.5,0).scale.set(size,b.height,size)
  mesh(root,pair,contact,0,.009,0).scale.set(size,1,size)
  const cracks=mesh(root,cube,mat({map:damage,transparent:true,depthWrite:false}),0,b.height*.5,0)
  cracks.scale.set(size+.005,b.height+.006,size+.005)
  const pool=mesh(root,floor,mat({map:maps.fire,color:strips[b.loot].color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.45}),0,.019,0)
  pool.scale.set(size*1.75,1,size*2.2)
  let was=''
  machines.push(t=>{
   root.visible=b.hp>0
   root.rotation.z=b.flash*.14*sin(t*85)
   const now=root.visible?root.rotation.z:'gone'
   if(now!==was){was=now;settle(b,root)}
   if(!root.visible)return
   face.color.setRGB(1+b.flash*24,1+b.flash*17,1+b.flash*13)
   pool.material.opacity=.28+.1*sin(t*4+b.x)+b.flash
   cracks.visible=b.hp===1
  })
 }
 const beams=[0,4,6,7,9].includes(g.level)
 if(beams){
  // Moving light cones from the ceiling, locked to the drummer's strikes.
  const fade=canvas(8,64,c=>{
   const grad=c.createLinearGradient(0,0,0,64)
   grad.addColorStop(0,'#ffffff');grad.addColorStop(.32,'#ffffff66');grad.addColorStop(1,'#ffffff00')
   c.fillStyle=grad;c.fillRect(0,0,8,64)
  })
  const volume=geometry(new T.CylinderGeometry(.085,1.44,5.55,12,1,true).translate(0,-2.775,0))
  for(const side of [-1,1]){
   const cone=mesh(scene,volume,mat({map:fade,color:g.data.color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),side*g.room.w*.49,5.79,-g.room.h*.34)
   machines.push(t=>{
    cone.rotation.z=-side*(.39+sin(t*.97)*.33)
    cone.rotation.x=-.12*sin(t*.84)
    cone.material.opacity=.157+g.host.pulse*.68
   })
  }
 }
}
export function combatMaps(canvas,maps){
 // All live effects are generated once per room and released with its scene.
 maps.spark=canvas(256,256,c=>{
  c.translate(128,128)
  for(let [r,color] of [[1,'#f56012'],[.86,'#ffd020'],[.59,'#fffce9']]){
   c.beginPath()
   for(let i=0;i<24;i++){
    const a=i*PI/12,d=(i%2?30:i%4?78:124)*r;c.lineTo(cos(a)*d,sin(a)*d)
   }
   c.closePath();c.fillStyle=color;c.fill()
  }
 })
 maps.ball=canvas(128,128,c=>{
  const gr=c.createRadialGradient(49,44,3,65,65,53)
  gr.addColorStop(0,'white');gr.addColorStop(.48,'#ffffec');gr.addColorStop(.76,'#ffd445');gr.addColorStop(1,'#de451d')
  c.beginPath();c.arc(64,64,55,0,PI*2);c.fillStyle=gr;c.fill()
  c.strokeStyle='#581226';c.lineWidth=4;c.stroke()
 })
}

// The calendar doubles as the room emblem, so build it before the floor.
export function meetingMaps(canvas,maps,level){
 maps.meeting=canvas(256,256,c=>{
  c.translate(128,128);c.rotate(-.15)
  c.fillStyle='#141029';c.fillRect(-105,-95,210,190)
  c.fillStyle='#fff0ba';c.fillRect(-99,-88,198,176)
  c.fillStyle='#ee2e41';c.fillRect(-99,-88,198,57)
  c.textAlign='center';c.fillStyle='#fff';c.font='40px Display';c.fillText('DAILY',0,-46)
  c.fillStyle='#1a1238';c.font='80px Impactful';c.fillText('5 MIN',0,61,178)
  for(let x of [-68,68])c.fillRect(x,-108,14,32)
 })
 maps.envelope=canvas(256,256,c=>{
  // A big unread badge keeps a spinning message distinct from a calendar.
  const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  rect('#101633',10,51,236,166)
  rect('#74c8e1',20,61,216,146)
  c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#243868'
  c.beginPath();c.moveTo(19,203);c.lineTo(128,113);c.lineTo(237,203);c.stroke()
  c.beginPath();c.moveTo(18,60);c.lineTo(128,151);c.lineTo(238,60);c.closePath()
  c.fillStyle='#fff8d9';c.fill();c.stroke()
  c.beginPath();c.arc(200,62,47,0,2*PI);c.fillStyle='#ff304d';c.fill();c.strokeStyle='#fff8d9';c.lineWidth=6;c.stroke()
  c.fillStyle='#fff';c.textAlign='center';c.font='47px Impactful';c.fillText('99+',200,80,73)
 })
 maps['case'+level]=canvas(384,384,c=>{
  const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  rect('#050d1d',0,0,384,384)
  rect('#396584',6,6,372,372)
  rect('#0e2038',14,14,356,356)
  rect('#264463',24,24,336,336)
  for(let y=25;y<360;y+=8)rect('#305072',24,y,336,2)
  for(let x of [8,334])for(let y of [8,334]){
   rect('#0a1025',x,y,42,42);rect('#7ea6be',x+4,y+4,34,34)
   rect('#1d2a44',x+13,y+13,16,16)
  }
  for(let x of [30,342])rect('#42eedc',x,70,12,243)
  for(let y of [30,342])rect('#a5ccdc',72,y,240,9)
  rect('#061129',59,58,266,268)
  rect('#15233d',64,64,256,254)
  c.drawImage(maps.envelope.image,84,62,216,216)
  c.fillStyle='#9ffff2';c.textAlign='center';c.font='53px Impactful';c.fillText('INBOX',192,304)
 })
}
// He shakes it, he lifts it, he lets it go. Then he has a normal one.
export function colaPose({move,wind,strike,recover},beat){
 if(move!=='cans')return 6
 if(wind)return beat<.12?0:beat<.72?1+Math.floor(beat*13)%2:3
 return strike>.14?4:strike||recover>.3?5:6
}
export function actionPose(e,beat){
 const {move:id,wind,rush,strike,recover}=e
 if(wind){
  if(e.type==='sean')return beat<.18?0:beat<.37?1:beat<.59?2:beat<.79?3:4
  if(e.type==='tal')return beat<.13?0:beat<.67?1+Math.floor(beat*11)%2:3
  if(e.type==='yehuda')return beat<.15?0:beat<.33?1:beat<.57?2:beat<.8?3:4
  if(e.type==='michael')return beat<.18?0:beat<.53?1:beat<.89?2:3
  return beat<.18?0:beat<.4?1:beat<.79?2:3
 }
 if(e.type==='michael'&&id==='clinch'){
  if(rush)return rush>.26?4:5
  return e.anim>.445?4:e.anim>.36?5:recover>.28?6:recover?7:0
 }
 if(e.type==='yaron'&&id==='smash'&&rush)return rush>.28?4:5
 if(e.type==='sean')return strike?5:recover>.29?6:recover?7:0
 if(e.type==='yehuda')return strike?5:recover>.29?6:recover?7:0
 if(strike)return strike>.115?4:5
 return recover>.38?5:recover>.19?6:recover?7:0
}
// Squash, stretch and lean. Crouch before anything big, overshoot after it,
// and nobody ever stands perfectly still.
const acrobats=['michael','yaron','gal','yariv','sean']
export function motion(e,beat,t,frame){
 const run=e.speed>.4&&!e.wind&&!e.recover
 const jump=e.type==='michael'||e.type==='yaron'
 const drive=e.rush?sin(PI*e.rush/.49):0
 const up=jump&&!run?(frame===3&&e.wind?max(0,beat-.86)*1.77:frame===4?.24:frame===5?.089:0):0
 const stride=Math.abs(sin(e.stride*2*PI)),side=e.turn||1
 const breath=run?.055*stride:.014*(1+sin(t*4.9))
 let scale=run?.05*(stride-.55):.013*sin(t*2.7+(e.slot||0)),tilt=run?-e.dir*(.066*min(1,e.speed/3)+.02*sin(e.stride*2*PI)):.013*sin(t*1.6+(e.slot||0)*2)
 if(e.wind){
  const loose=max(0,(beat-.8)*5)
  scale=-.085*min(1,beat*2.4)*(1-loose)+.095*loose;tilt=side*.045*min(1,beat*2)*(1-1.6*loose)+.017*sin(t*68)*max(0,beat-.5)
 }else if(e.strike){
  const k=min(1,e.strike/.24)
  scale=.14*k*cos((1-k)*5.5);tilt-=side*.085*k
 }
 const landed=t-(e.landAt??-9)
 if(landed<.6)scale-=.26*Math.exp(-landed*8.5)*cos(landed*20)
 if(e.flight){const f=e.flight.t;scale=.17*max(0,1-f*3.4)+.1*max(0,(f-.72)*3.5)}
 return {up:breath+up+drive*.13,tilt:tilt+e.hit*.62*side,scale:scale-e.hit*.6}
}
// Half of them can do a somersault, and they would like you to know it.
export function tumbling(e){
 const f=e.flight.t,way=e.dir<0?1:-1
 if(!acrobats.includes(e.type)||e.reserve)return (e.type==='amir'?.1:.24)*sin(PI*2*f)
 const k=min(1,max(0,(f-.14)/.7));return way*2*PI*k*k*(3-2*k)
}
