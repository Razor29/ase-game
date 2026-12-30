import * as T from 'three'
// Draws whatever the scene in acts.js says is on the stage right now.
const {sin,cos,PI,max,atan2,hypot}=Math
// How much bigger than a normal drawing each entrance sheet was packed.
export const zooms={elad:1.045,daniel:1.021,amir:1.199}
export function stageMaps(canvas,maps){
 maps.cone=canvas(128,256,c=>{
  const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,'#ffffffe6');g.addColorStop(.5,'#ffffff55');g.addColorStop(1,'#ffffff00')
  for(const [w,a] of [[1,.4],[.72,.5],[.42,.6]]){c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.moveTo(64-7*w,0);c.lineTo(64+7*w,0);c.lineTo(64+62*w,256);c.lineTo(64-62*w,256);c.fill()}
 })
 maps.carpet=canvas(128,384,c=>{
  c.fillStyle='#b3142c';c.fillRect(0,0,128,384);c.fillStyle='#ca2038';for(let y=0;y<384;y+=16)for(let x=(y/16%2)*16;x<128;x+=32)c.fillRect(x,y,8,8)
  c.fillStyle='#6e0a1e';for(const x of [0,120])c.fillRect(x,0,8,384);c.fillStyle='#f2be4d';for(const x of [10,112])c.fillRect(x,0,6,384);c.fillStyle='#fff0b8';for(let y=6;y<384;y+=24)for(const x of [11,113])c.fillRect(x,y,4,8)
 })
 maps.carpetroll=canvas(192,64,c=>{
  c.fillStyle='#4d0716';c.fillRect(0,0,192,64);const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#e0364c');g.addColorStop(.35,'#c21b34');g.addColorStop(1,'#5c0a1c');c.fillStyle=g;c.fillRect(3,3,186,58)
  c.fillStyle='#ffffff2e';c.fillRect(3,12,186,7);c.fillStyle='#5c0a1c';for(let x=30;x<166;x+=16)c.fillRect(x,30,8,6)
  c.fillStyle='#f2be4d';for(const x of [14,170])c.fillRect(x,3,8,58)
 })
 maps.bill=canvas(128,768,c=>{
  c.fillStyle='#fffdf2';c.fillRect(0,0,128,768);c.fillStyle='#d8d2c0';c.fillRect(0,0,4,768);c.fillRect(124,0,4,768)
  const dishes=['truffle','more truffle','bread','air','water','wet water','wagyu','side of wagyu','view','chair','fork','2nd fork','napkin','regret','service','service of','the service']
  c.fillStyle='#2b2438';c.font='700 15px Display'
  for(let y=26,i=0;y<760;y+=24,i++){c.textAlign='left';c.fillText(dishes[i%dishes.length],11,y,66);c.textAlign='right';c.fillStyle=i%5===4?'#d11b3c':'#2b2438';c.fillText((97+i*i*31%880)+'.-',118,y,42);c.fillStyle='#2b2438'}
 })
 maps.billroll=canvas(128,56,c=>{c.fillStyle='#8d8797';c.fillRect(0,0,128,56);const g=c.createLinearGradient(0,0,0,56);g.addColorStop(0,'#fff');g.addColorStop(.5,'#f4efe0');g.addColorStop(1,'#a59fae');c.fillStyle=g;c.fillRect(3,3,122,50);c.fillStyle='#2b2438';for(let y=12;y<48;y+=12){c.fillRect(12,y,46+y%7*4,4);c.fillStyle='#d11b3c';c.fillRect(92,y,22,4);c.fillStyle='#2b2438'}})
 maps.scan=canvas(256,64,c=>{
  const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#ffffff00');g.addColorStop(.8,'#ffffffaa');g.addColorStop(.9,'#fff');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,256,64)
  c.globalCompositeOperation='destination-out';c.fillStyle='#000';for(let x=0;x<256;x+=16)c.fillRect(x,0,2,52)
 })
}
// tools: put, flat, plate, sub and the maps from scene.js, plus the particles.
export function drawStage(a,{put,flat,plate,maps,clouds,rendered,wanted,scene}){
 for(const d of a.set){
  if(d.mote){clouds.add(d);continue}
  const key=a.cast[d.id]??={}
  if(d.flat){
   let o=rendered.get(key)
   if(!o){
    o=new T.Group();scene.add(o);rendered.set(key,o);o.map=flat(o,maps[d.flat].clone(),d.color??0xffffff,1);o.map.material.map.needsUpdate=true
    if(d.add)o.map.material.blending=T.AdditiveBlending
   }
   wanted.add(key);o.position.set(d.x,d.y,d.z);o.map.scale.set(d.w,max(.001,d.d),1);o.map.material.opacity=d.alpha??1;o.map.renderOrder=d.order??0
   // Unrolls from its far end, so the print stays where it was printed.
   if(d.print){const m=o.map.material.map;m.repeat.y=d.print;m.offset.y=1-d.print}
   continue
  }
  if(d.rope){
   let o=rendered.get(key);const n=7
   if(!o){o=new T.Group();scene.add(o);rendered.set(key,o);for(let i=0;i<n;i++)o.add(new T.Mesh(new T.BoxGeometry(1,d.width,d.width),new T.MeshBasicMaterial({color:d.color})))}
   wanted.add(key)
   const at=i=>{const k=i/n;return [0,1,2].map(j=>d.from[j]+(d.to[j]-d.from[j])*k-(j===1?4*k*(1-k)*d.sag:0))}
   o.children.forEach((m,i)=>{const p=at(i),q=at(i+1),dx=q[0]-p[0],dy=q[1]-p[1];m.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2);m.scale.x=hypot(dx,dy)*1.04;m.rotation.z=atan2(dy,dx)})
   continue
  }
  const sign=d.key.startsWith('plate:');if(sign&&!maps[d.key]){const [,word,color]=d.key.split(':');maps[d.key]=plate(word,color)}
  const o=put(key,d.key,d.y,d.w,{ground:!!d.shadow,rot:d.rot||0,alpha:d.alpha??1})
  o.position.set(d.x,0,d.z);o.s.scale.set(d.w,max(.001,d.h),1);o.s.renderOrder=d.order??0
  if(d.add&&!o.lit){o.lit=true;o.s.material.blending=T.AdditiveBlending;o.s.material.alphaTest=0}
  if(Array.isArray(d.tint))o.s.material.color.setRGB(...d.tint);else if(d.tint!==undefined)o.s.material.color.setHex(d.tint)
  if(o.sh)o.sh.scale.set(Math.abs(d.w)*.98*d.shadow,Math.abs(d.w)*.24*d.shadow,1)
 }
}
