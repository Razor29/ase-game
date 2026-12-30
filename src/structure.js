import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {top} from './layout.js'
import {landmarks} from './landmarks.js'

const {PI,sin,cos,abs,max,min}=Math
const signs=[
 ['GAL   /   OFFICE OF GAL','APPEALS  ↑  ALSO GAL'],
 ['END OF THE WORLD','NO ROUND TRIPS'],
 ['PHUKET   /   FIGHT CLUB','BREAD IS A BANNED SUBSTANCE'],
 ['INFERENCE LAB','COST PER EGG   $50,000'],
 ['DANIEL   /   LIVE','FEAT. DANIEL ON DRUMS'],
 ['RIBEYE CONTROL','PASSPORTS OPEN AT THE COW'],
 ['TERMINAL 1A','ECONOMY  ↓  SEE OTHER PLANE'],
 ['LUX OPEN','11 – 0   /   STILL WARMING UP'],
 ['ROOM 09   /   QUICK SYNC','SLIDE 1 OF 614   /   WELCOME'],
 ['MODEL WEIGHTS   /   DO NOT SIT','CONTEXT WINDOW   ↑   SEA VIEW']
]
export function structure(g,{scene,mat,maps,canvas,surface,machines,shadows}){
 const {room,data}=g,{w,h}=room,{color,base}=data,level=g.level
 const edge=['#fc52bd','#04a7e1','#df1832','#25dace','#ff2172','#f22645','#bd4a68','#53d1fa','#fd8a45','#2fe6e0'][level]
 const blue='#5bffff',ivory='#fff4c4',gold='#ffae30',black='#0c0c22'
 const tint=(color,v)=>new T.Color(color).multiplyScalar(v)
 // Batch static geometry by material. The tints are baked into the vertices
 // so a gallery of arches and several hundred trim pieces share one draw.
 const batches=new Map()
 const material=(p={})=>{const m=new T.MeshLambertMaterial(p);surface.push(m);return m}
 const painted=material({vertexColors:true,flatShading:true})
 const lit=mat({vertexColors:true})
 scene.add(new T.HemisphereLight(0xd2e1ff,0xe4bbff,1.41))
 const key=new T.DirectionalLight(0xffedda,2.21);key.position.set(6,13,9);scene.add(key)
 const fill=new T.DirectionalLight(color,1.64);fill.position.set(-7,4,-5);scene.add(fill)
 const flash=new T.PointLight(0xffaa62,0,5.25);scene.add(flash)
 machines.push(t=>{
  const p=g.p
  flash.position.set(p.x+sin(p.a)*.9,p.y+.7,p.z-cos(p.a)*.9)
  flash.intensity=max(0,1-10*(t-g.shotAt))*6
 })
 const geo=o=>{surface.push(o);return o}
 function mesh(m,geom,x,y,z,root=scene){
  const obj=new T.Mesh(geom,m);root.add(obj);obj.position.set(x,y,z);return obj
 }
 function stamp(m,geom,c,x,y,z,ry=0){
  geom.rotateY(ry);geom.translate(x,y,z)
  const rgb=new T.Color(c),v=geom.attributes.position
  const attr=new T.BufferAttribute(new Float32Array(3*v.count),3)
  for(let i=0;i<v.count;i++)attr.setXYZ(i,rgb.r,rgb.g,rgb.b)
  geom.setAttribute('color',attr)
  if(!batches.has(m))batches.set(m,[])
  batches.get(m).push(geom)
 }
 function box(x,y,z,w,h,d,c,light=false,ry=0,rz=0){
  stamp(light?lit:painted,new T.BoxGeometry(w,h,d).rotateZ(rz),c,x,y,z,ry)
 }
 function cylinder(x,y,z,r,h,c,light=false,r2=r,sides=16){
  stamp(light?lit:painted,new T.CylinderGeometry(r2,r,h,sides),c,x,y,z)
 }
 function flat(m,x,y,z,w,d,angle=0){
  stamp(m,new T.PlaneGeometry(w,d).rotateX(-PI/2),0xffffff,x,y,z,angle)
 }
 function decal(m,x,y,z,w,h,a=0){
  stamp(m,new T.PlaneGeometry(w,h),0xffffff,x,y,z,a)
 }
 const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
 const light=canvas(128,128,c=>{
  const a=c.createRadialGradient(64,64,0,64,64,64)
  a.addColorStop(0,'#ffffffff');a.addColorStop(.29,'#ffffff73');a.addColorStop(.62,'#ffffff22');a.addColorStop(1,'#ffffff00')
  c.fillStyle=a;c.fillRect(0,0,128,128)
 })
 const glows=new Map()
 function glow(c,x,y,z,size,opacity=.6,root=scene){
  const k=c+':'+opacity
  if(!glows.has(k)){
   const m=new T.SpriteMaterial({map:light,color:c,opacity,...add});surface.push(m);glows.set(k,m)
  }
  const s=new T.Sprite(glows.get(k));s.position.set(x,y,z);s.scale.setScalar(size);root.add(s);return s
 }
 const pool=mat({map:light,color,...add,opacity:.55})
 const ao=mat({map:shadows,transparent:true,opacity:.91,depthWrite:false})
 const padGlow=mat({map:light,color:blue,...add,opacity:.7})
 const topMap=canvas(512,512,(c,w)=>{
  c.fillStyle=black;c.fillRect(0,0,w,w)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=i*128,z=j*128
   c.fillStyle=base;c.fillRect(x+1,z+1,126,126)
   c.fillStyle=(i+j)%2?'#b9b5fa1a':'#15123738';c.fillRect(x+1,z+1,126,126)
   c.fillStyle='#fafaff40';c.fillRect(x+2,z+2,124,2);c.fillRect(x+2,z+2,2,124)
   c.fillStyle='#00002175';c.fillRect(x+2,z+123,124,3)
   for(let k=0;k<12;k++)c.fillRect(x+8+k*9,z+106,5,5)
   c.fillStyle=color+'60'
   for(let u of [8,116])for(let v of [8,116])c.fillRect(x+u,z+v,4,4)
  }
 })
 topMap.wrapS=topMap.wrapT=T.RepeatWrapping;topMap.anisotropy=8
 const finish=material({map:topMap})
 const panels=canvas(512,256,c=>{
  const grad=c.createLinearGradient(0,0,0,256)
  grad.addColorStop(0,'#09091d');grad.addColorStop(.3,base);grad.addColorStop(.75,'#131426');grad.addColorStop(1,'#000211')
  c.fillStyle=grad;c.fillRect(0,0,512,256)
  c.lineWidth=6;c.strokeStyle=black;c.strokeRect(4,2,504,252)
  c.strokeStyle=color+'72';c.lineWidth=2;c.strokeRect(24,38,464,184)
  for(let i=0;i<2;i++){
   const x=i*398+30
   c.fillStyle='#000519';c.fillRect(x,48,55,148)
   for(let j=0;j<8;j++){
    c.fillStyle='#384364';c.fillRect(x+2,53+j*18,51,8)
    c.fillStyle='#73779c';c.fillRect(x+2,53+j*18,51,2)
   }
  }
  for(const x of [102,389])for(const y of [51,169]){c.fillStyle='#737290';c.fillRect(x,y,14,14)}
  c.fillStyle=color;c.fillRect(29,14,451,5);c.fillStyle=edge;c.fillRect(25,228,462,6)
  c.save();c.translate(256,128)
  for(let j=0;j<4;j++){
   c.rotate(PI/2);c.fillStyle=color+'70';c.fillRect(-64,-64,105,4)
  }
  const icon=maps[data.emblem],im=icon.image
  c.drawImage(im,im.width*icon.offset.x,im.height*(1-icon.offset.y-icon.repeat.y),im.width*icon.repeat.x,im.height*icon.repeat.y,-52,-52,104,104)
  c.restore()
 })
 panels.wrapS=T.RepeatWrapping;panels.anisotropy=4
 const siding=material({map:panels})
 const arrowTex=canvas(256,512,(c,w,h)=>{
  c.fillStyle='#13152a';c.fillRect(0,0,w,h)
  for(let x of [6,231]){
   c.fillStyle=color;c.fillRect(x,0,19,h)
   c.fillStyle=black;for(let y=0;y<512;y+=32)c.fillRect(x,y,19,9)
  }
  for(let y=8;y<h;y+=32){c.fillStyle='#343249';c.fillRect(33,y,190,8)}
  for(let j=0;j<3;j++){
   c.strokeStyle=j===1?'#fffdd1':color;c.lineWidth=16
   c.beginPath();c.moveTo(63,j*153+125);c.lineTo(128,j*153+66);c.lineTo(193,j*153+125);c.stroke()
  }
 })
 arrowTex.anisotropy=8
 const tread=mat({map:arrowTex})

 function label(s){
  const text=canvas(768,110,(c,w,h)=>{
   c.fillStyle='#08091b';c.fillRect(0,0,w,h)
   c.fillStyle=edge;c.fillRect(0,0,w,6);c.fillRect(0,104,w,6)
   c.font='67px Display';c.textAlign='center';c.fillStyle=ivory;c.fillText(s,384,79,705)
   c.fillStyle=color
   for(let x of [7,748])c.fillRect(x,17,13,76)
  })
  text.anisotropy=4;return mat({map:text})
 }
 const slogans=signs[level].map(label)
 for(const b of room.terrain){
  const {x,z,rx,rz,height:y,style}=b,W=rx*2,D=rz*2
  flat(ao,x,.006,z,W*1.83+1.5,D*1.83+1.5)
  if(style==='post')continue
  // Slope the top two vertices and tile the side panels in world units.
  const body=new T.BoxGeometry(W,y,D),v=body.attributes.position,uv=body.attributes.uv
  for(let j=0;j<v.count;j++){
   const height=top(b,x+v.getX(j),z+v.getZ(j))
   v.setY(j,v.getY(j)>0?max(.002,height):0)
   const side=Math.floor(j/4)
   uv.setX(j,uv.getX(j)*max(1,Math.round((side<2?D:W)/2.48)))
  }
  body.computeVertexNormals();stamp(siding,body,0xffffff,x,0,z)
  const cap=new T.PlaneGeometry(W+.012,D+.012).rotateX(-PI/2)
  const pos=cap.attributes.position,coords=cap.attributes.uv
  for(let j=0;j<pos.count;j++){
   const u=coords.getX(j),v=coords.getY(j)
   pos.setY(j,top(b,x+pos.getX(j),z+pos.getZ(j))+.009)
   if(style==='deck')coords.setXY(j,u*W/4,v*D/4)
   else if(b.az>0)coords.setXY(j,1-u,1-v)
   else if(b.ax)coords.setXY(j,v,b.ax>0?u:1-u)
  }
  cap.computeVertexNormals();stamp(style==='deck'?finish:tread,cap,0xffffff,x,0,z)
  if(style==='ramp')continue
  for(const sign of [-1,1]){
   for(const [height,light,hue] of [[y-.12,.14,black],[y-.057,.054,color],[.068,.048,edge]]){
    box(x,height,z+sign*rz,W+.045,light,.035,hue,true)
    box(x+sign*rx,height,z,.035,light,D+.045,hue,true)
   }
   box(x,y+.024,z+sign*(rz-.108),W-.13,.018,.038,color,true)
   box(x+sign*(rx-.108),y+.024,z,.038,.018,D-.13,color,true)
   if(D>7&&Math.sign(x)!==sign)decal(slogans[x<0?1:0],x+sign*(rx+.028),.68,z,4.45,.61,sign*PI/2)
  }
  if(W>=5&&z!==0)decal(slogans[z>0?1:0],x,y*.51,z-Math.sign(z)*(rz+.031),min(W-.6,5.2),.64,z<0?0:PI)
 }
 const pad=canvas(384,384,c=>{
  c.translate(192,192)
  for(let [r,n,s] of [[182,8,blue],[166,15,'#187dab'],[141,4,ivory]]){
   c.beginPath();c.arc(0,0,r,0,2*PI);c.lineWidth=n;c.strokeStyle=s;c.stroke()
  }
  for(let i=0;i<4;i++){
   c.rotate(PI/2);c.lineWidth=15;c.strokeStyle=blue
   for(let r of [84,120]){c.beginPath();c.moveTo(-46,r-35);c.lineTo(0,r);c.lineTo(46,r-35);c.stroke()}
  }
 })
 const plate=mat({map:pad,alphaTest:.4}),flare=mat({color:blue,...add})
 const hoop=geo(new T.TorusGeometry(.858,.018,5,32).rotateX(PI/2))
 for(const {x,z} of room.pads){
  cylinder(x,.035,z,1,.07,black);cylinder(x,.047,z,1.018,.028,blue,true)
  flat(plate,x,.076,z,1.97,1.97);flat(padGlow,x,.081,z,3.6,3.6)
  const ring=mesh(flare,hoop,x,.2,z)
  glow(blue,x,.18,z,1.97,.58)
  machines.push(t=>{const k=(t*1.32)%1;ring.position.y=.12+.46*k;ring.scale.setScalar(1-.32*k);flare.opacity=.81*(1-k)})
 }
 const token=canvas(192,192,(c,w,h)=>{
  c.fillStyle=black;c.beginPath();c.arc(96,96,92,0,2*PI);c.fill()
  c.lineWidth=8;c.strokeStyle=gold;c.stroke();c.fillStyle=ivory
  c.textAlign='center';c.font='96px Impactful';c.fillText('2×',96,136)
 })
 const badge=geo(mergeGeometries([new T.CircleGeometry(.435,32).translate(0,0,.067),new T.CircleGeometry(.435,32).translate(0,0,.067).rotateY(PI)]))
 const cash=mat({map:token}),coin=geo(new T.CylinderGeometry(.46,.46,.125,24).rotateX(PI/2)),coinMetal=material({color:gold,emissive:0x7c3402,flatShading:true})
 for(const item of room.prizes){
  const {x,z,y}=item
  const root=new T.Group();scene.add(root);root.position.set(x,0,z)
  mesh(coinMetal,coin,0,0,0,root)
  mesh(cash,badge,0,0,0,root)
  glow(gold,0,0,0,2.66,.67,root)
  flat(pool,x,y+.032,z,2.2,2.2)
  machines.push(t=>{
   root.visible=!item.wait&&Math.hypot(x-g.host.x,z-g.host.z)>1.25
   root.position.y=y+.87+.128*sin(t*3.82+x)
   root.rotation.y=t*2.14+x;root.rotation.z=.145*sin(3*t)
  })
 }
 landmarks(g,{surface,cylinder,stamp,painted,lit,box,glow,flat,ao,pool,geo,material,mesh,scene,mat,maps,machines,light,add,color,edge,black,gold,ivory,blue,tint,decal,label,slogans})
 for(const [m,geoms] of batches){
  const merged=geo(mergeGeometries(geoms))
  mesh(m,merged,0,0,0)
  for(const geom of geoms)geom.dispose()
 }
}
