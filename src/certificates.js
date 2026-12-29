import * as T from 'three'
const {sin,cos,PI,min}=Math

// The text is drawn once at full resolution so every copy of the certificate
// uses the same right-to-left typesetting, border and inspection seal.
export function certificate(c,approved){
 const navy='#102b50',gold='#d79028',ink=approved?'#007452':'#c41c28'
 const paper=c.createLinearGradient(0,0,230,480)
 paper.addColorStop(0,'#fff9df');paper.addColorStop(.48,'#fffedc');paper.addColorStop(1,'#ffda8b')
 c.fillStyle=navy;c.fillRect(0,0,640,480)
 c.fillStyle=paper;c.fillRect(8,8,624,464)
 for(const [margin,color,width] of [[17,gold,6],[26,navy,3]]){
  c.strokeStyle=color;c.lineWidth=width;c.strokeRect(margin,margin,640-2*margin,480-2*margin)
 }
 c.fillStyle=navy;c.fillRect(35,36,570,119)
 c.fillStyle='#fff8d9';c.textAlign='center';c.direction='rtl';c.font='bold 92px Hebrew, sans-serif'
 c.fillText('תעודת כשרות',320,127,545)
 c.fillStyle=navy;c.font='bold 46px Hebrew, sans-serif'
 c.fillText('בשרי',497,222)
 c.fillStyle=gold
 for(let y of [244,267,290])c.fillRect(400,y,183,7)
 // The butcher's stamp, a marbled steak and a signature in blue ink.
 c.save();c.translate(201,269);c.rotate(-.24)
 c.fillStyle=navy;c.beginPath();c.ellipse(0,0,133,86,0,0,2*PI);c.fill()
 c.fillStyle='#fff6d5';c.beginPath();c.ellipse(0,-5,123,74,0,0,2*PI);c.fill()
 c.fillStyle='#b72126';c.beginPath();c.ellipse(-2,-6,110,60,0,0,2*PI);c.fill()
 c.lineCap='round';c.lineWidth=11;c.strokeStyle='#ffb77b'
 for(let x of [-88,-49,-10]){
  c.beginPath();c.moveTo(x,-26);c.quadraticCurveTo(x+18,-21,x+30,28);c.stroke()
 }
 c.lineWidth=13;c.strokeStyle='#fffde3';c.beginPath();c.ellipse(61,-11,22,28,0,0,2*PI);c.stroke();c.restore()
 c.strokeStyle='#174a91';c.lineWidth=7;c.beginPath();c.moveTo(112,418)
 c.bezierCurveTo(306,335,97,389,165,418);c.bezierCurveTo(211,437,232,349,214,404)
 c.lineTo(253,387);c.lineTo(235,413);c.lineTo(332,398);c.stroke()
 c.save();c.translate(477,368);c.rotate(-.16)
 c.fillStyle='#fff4cd';c.fillRect(-115,-51,230,102)
 c.lineWidth=10;c.strokeStyle=ink;c.strokeRect(-115,-51,230,102)
 c.font='bold 77px Hebrew, sans-serif';c.fillStyle=ink;c.fillText(approved?'מאושר':'כשר',0,24,208)
 c.restore()
}

export function fanPapers(model,e,beat,maps){
 const on=e.move==='papers'&&e.wind>0
 if(!on&&!model.copies)return
 if(!model.copies){
  model.copies=[-1,1,0].map(()=>{
   const paper=new T.Sprite(new T.SpriteMaterial({map:maps.certificate,depthWrite:false,transparent:true}))
   model.add(paper);paper.renderOrder=3;return paper
  })
 }
 const t=min(1,beat*1.55)
 model.copies.forEach((paper,i)=>{
  paper.visible=!!on
  if(!on)return
  const side=[-1,1,0][i],x=.47+t*(.19+.27*side),f=.32+.045*i
  const width=.13+.51*t
  paper.position.set(x*cos(e.aim)+f*sin(e.aim),.85+t*(.39+.065*i),x*sin(e.aim)-f*cos(e.aim))
  paper.material.rotation=side*t*.56+.115*sin(beat*13)
  paper.scale.set(width,width*.75,1)
 })
}

// Bend the sheet along the flight path and flutter the two free edges.
// One full roll settles to face the player before the impact.
export function flyingPaper(maps,shadow){
 const root=new T.Group(),sheet=new T.Mesh(new T.PlaneGeometry(.92,.69,10,6),
  new T.MeshBasicMaterial({map:maps.certificate,side:T.DoubleSide}))
 const halo=new T.Sprite(new T.SpriteMaterial({map:maps.fire,color:0x3defff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 const shade=new T.Mesh(new T.PlaneGeometry(1.32,.83),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}))
 shade.rotation.x=-PI/2
 root.add(sheet,halo,shade)
 const edge=sheet.geometry.attributes.position
 root.sync=(s,cam)=>{
  root.position.set(s.x,s.y,s.z)
  const t=min(1,s.age/s.travel),roll=(s.copy<0?-1:1)*2*PI
  sheet.quaternion.copy(cam.quaternion)
  sheet.rotateZ((s.back?-1:1)*roll*min(1,t*1.9)+.12*sin(s.age*11))
  // Taper the last few frames so a near miss never fills the whole screen.
  const scale=min(1,.78*cam.position.distanceTo(root.position))
  sheet.scale.setScalar(scale)
  sheet.rotateX(.26*sin(s.age*12))
  sheet.rotateY(.34*cos(8*s.age+s.copy))
  sheet.material.map=s.back?maps.approved:maps.certificate
  for(let i=0;i<edge.count;i++){
   const x=edge.getX(i),y=edge.getY(i)
   edge.setZ(i,.06*sin(y*8-x*5+s.age*19)+x*x*.25)
  }
  edge.needsUpdate=true
  shade.position.y=.02-s.y
  halo.scale.setScalar((s.back?1.97:1.46)*scale);halo.material.opacity=.26
  halo.material.color.setHex(s.back?0x29ffa1:0x39ffff)
 }
 return root
}
