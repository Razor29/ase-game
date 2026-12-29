import * as T from 'three'

const {sin,cos,PI,min,max}=Math
export const newActions=['michael','sean','yehuda','tal','yaron','yariv']
export function setupProps(g,{scene,mat,maps,surface,canvas,machines,shadows}){
 // Soft contact shadows, shaded side walls and a bright break seam. Vertex
 // colors keep each case to a single draw, including its damage tint.
 const tile=maps['case'+g.level]
 const floorShadow=mat({map:shadows,transparent:true,depthWrite:false,opacity:.9})
 const halo=mat({map:shadows,transparent:true,depthWrite:false,opacity:.45})
 const geometry=geo=>{surface.push(geo);return geo}
 const floor=geometry(new T.PlaneGeometry(1,1).rotateX(-PI/2))
 const lines=geometry(new T.BoxGeometry(1,.028,1))
 const strips=[0xff8042,0x52fff9].map(color=>mat({color}))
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
 for(const b of g.room.blocks){
  const root=new T.Group(),size=b.r*2
  scene.add(root);root.position.set(b.x,0,b.z)
  const face=mat({map:tile,vertexColors:true})
  mesh(root,cube,face,0,b.height*.5,0).scale.set(size,b.height,size)
  const cracks=mesh(root,cube,mat({map:damage,transparent:true,depthWrite:false}),0,b.height*.5,0)
  cracks.scale.set(size+.005,b.height+.006,size+.005)
  mesh(root,lines,strips[b.loot],0,.054,0).scale.set(size+.03,1,size+.03)
  mesh(root,floor,floorShadow,0,.009,0).scale.setScalar(size*2.18)
  mesh(root,floor,halo,0,.012,0).scale.setScalar(size*2.54)
  const pool=mesh(root,floor,mat({map:maps.fire,color:strips[b.loot].color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.45}),0,.019,0)
  pool.scale.set(size*1.75,1,size*2.2)
  machines.push(t=>{
   root.visible=b.hp>0
   if(!root.visible)return
   face.color.setRGB(1+b.flash*24,1+b.flash*17,1+b.flash*13)
   pool.material.opacity=.28+.1*sin(t*4+b.x)+b.flash
   root.rotation.z=b.flash*.14*sin(t*85)
   cracks.visible=b.hp===1
  })
 }
 const beams=[0,4,6,7].includes(g.level)
 if(beams){
  // Moving light cones from the ceiling, locked to the drummer's strikes.
  const fade=canvas(8,64,c=>{
   const grad=c.createLinearGradient(0,0,0,64)
   grad.addColorStop(0,'#ffffff');grad.addColorStop(.32,'#ffffff66');grad.addColorStop(1,'#ffffff00')
   c.fillStyle=grad;c.fillRect(0,0,8,64)
  })
  const volume=geometry(new T.CylinderGeometry(.085,1.44,5.55,12,1,true).translate(0,-2.775,0))
  for(const side of [-1,1]){
   const cone=mesh(scene,volume,mat({map:fade,color:g.data.color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),side*g.room.w*.61,4.63,-g.room.h*.59)
   machines.push(t=>{
    cone.rotation.z=-side*(.39+sin(t*.97)*.33)
    cone.rotation.x=-.12*sin(t*.84)
    cone.material.opacity=.157+g.boss.pulse*.68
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
 maps.meeting=canvas(256,256,c=>{
  c.translate(128,128);c.rotate(-.15)
  c.fillStyle='#141029';c.fillRect(-105,-95,210,190)
  c.fillStyle='#fff0ba';c.fillRect(-99,-88,198,176)
  c.fillStyle='#ee2e41';c.fillRect(-99,-88,198,57)
  c.textAlign='center';c.fillStyle='#fff';c.font='40px Display';c.fillText('DAILY',0,-46)
  c.fillStyle='#1a1238';c.font='80px Impactful';c.fillText('06:00',0,61)
  for(let x of [-68,68])c.fillRect(x,-108,14,32)
 })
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
export function motion(e,beat,t,frame){
 const run=e.speed>.4&&!e.wind&&!e.recover
 const jump=e.type==='michael'||e.type==='yaron'
 const drive=e.rush?sin(PI*e.rush/.49):0
 const up=jump&&!run?(frame===3&&e.wind?max(0,beat-.86)*1.77:frame===4?.24:frame===5?.089:0):0
 const breath=run?.029*Math.abs(sin(e.stride*2*PI)):.014*(1+sin(t*4.9))
 const squash=e.wind?-.038*sin(PI*beat):e.strike*.14-e.hit*.31
 return {up:breath+up+drive*.13,tilt:(run?-e.dir*.046*min(1,e.speed/3):0)+e.hit*.62*e.turn,scale:squash}
}
