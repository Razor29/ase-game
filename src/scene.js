import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {structure} from './structure.js'
import {floorAt} from './layout.js'
import {pounceProgress} from './jesse.js'
import {cue,closeup} from './sasson.js'
import {angle,delta} from './combat.js'
import {drawStage,stageMaps,zooms} from './stage.js'
import {atlas,particles} from './particles.js'
import {film,veil,quad,shape,scrap,samples} from './spare.js'
import {motes} from './motes.js'
import {shelve,borrow,twin,packing,stock,file} from './sheets.js'
import {pathMaps,shotPath} from './paths.js'
import {foresee} from './foresight.js'
import {entranceMaps,bigEntrance,sassonPose} from './entrance.js'
import {paw} from './paw.js'
import {collapse,hopping,limping} from './heel.js'
import {sceneFrame,board} from './skits.js'
import {viewWeapon,prepareWeapon} from './weapon.js'
import {jamPose,soundWave} from './jam.js'
import {certificate,fanPapers,flyingPaper} from './certificates.js'
import {ordnance} from './ordnance.js'
import {newActions,actionPose,colaPose,motion,tumbling,setupProps,combatMaps,meetingMaps} from './dressing.js'
import {detailZone,updateZone,laneMaps,scanner} from './warnings.js'
import {names} from './lore.js'
import {lamps} from './light.js'
import {lens,look} from './lens.js'
import {telegraphMaps,aimLines,landing,shockRing,toneOf,tones} from './telegraph.js'
const {min,max,cos,sin,floor,PI}=Math
const white=0xffffff
const loader=new T.TextureLoader(),maps={},rendered=new Map(),labels=new Map()
let machines=[],scene,renderer,cam,surface=[],materials=[],textures=[],batches,shadows,ticker
function normal(t){t.colorSpace=T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=2;t.needsUpdate=true;return t}
function canvas(w,h,fn){
 const el=document.createElement('canvas');el.width=w;el.height=h
 fn(el.getContext('2d'),w,h)
 const tex=normal(new T.CanvasTexture(el));textures.push(tex);return tex
}
function sub(t,x,y,w,h){
 const copy=twin(t);copy.twin=false;copy.repeat.set(w,h);copy.offset.set(x,1-y-h);return borrow(t,copy)
}
async function texture(name){
 for(let attempt=0;attempt<3;attempt++){
  try{return await loader.loadAsync(file(name))}
  catch(error){if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)))}
 }
}
// How much of the picture box is in, from 0 to 1.
let arrived=0,expected=1
export const progress=()=>arrived/expected
const sheetNames=['cases','stampgal','callgal',...['A','B','C','D','E','F'].map(f=>'recoil'+f),...newActions.map(id=>'act-'+id),...names,'jesse',...[...names,'jesse','amir'].map(n=>'run-'+n),'tlv','gags','show-elad','show-gal','reserve','planet','fling','miluim','band','amp','arena0','arena1','arena2','arena3','case9','shots','sasson','doors','rides','fx','sets','ev','bike','heel','crutch','cola','cans','cooler','side0','side1','side2','room09','loot','red','cape']
expected=sheetNames.length
export const ready=Promise.all(sheetNames.map(async n=>{
 const t=normal(await texture(n));shelve(n,t);arrived++
 if(names.includes(n)||n==='jesse'||n==='reserve')for(let i=0;i<6;i++)maps[n+i]=sub(t,(i%3)/3+.001,floor(i/3)*.5+.001,1/3-.002,.498)
 else if(n.startsWith('show-'))for(let i=0;i<6;i++)maps[n+i]=sub(t,(i%3)/3+.001,floor(i/3)*.5+.001,1/3-.002,.498)
 else if(n==='gags'){maps.gagArt=t.image;for(let i=0;i<9;i++)maps['gag'+i]=sub(t,i%3/3+.002,floor(i/3)/3+.002,1/3-.004,1/3-.004)}
 else if(n==='shots')for(let i=0;i<16;i++)maps['s'+i]=sub(t,i%4*.25+.002,floor(i/4)*.25+.002,.246,.246)
 else if(n==='sasson'){for(let i=0;i<30;i++)maps[i===16?'sweater':'sasson'+i]=sub(t,i%6/6+.001,floor(i/6)*.2+.001,1/6-.002,.198)}
 else if(n==='red')for(let i=0;i<10;i++)maps['red'+i]=sub(t,i%5*.2+.001,floor(i/5)*.5+.001,.198,.498)
 else if(n==='cape')for(let i=0;i<8;i++)maps[n+i]=sub(t,i%4*.25+.001,floor(i/4)*.5+.001,.248,.498)
 else if(n==='fx')maps.atlas=atlas(t.image)
 else if(n==='sets')for(let i=0;i<6;i++)maps['set'+i]=sub(t,i%3/3+.001,floor(i/3)*.5+.001,1/3-.002,.498)
 else if(n==='doors')for(let i=0;i<6;i++)maps['door'+i]=sub(t,i%3/3+.001,floor(i/3)*.5+.001,1/3-.002,.498)
 else if(n==='cans')for(let i=0;i<6;i++)maps['can'+i]=sub(t,i%3/3+.002,floor(i/3)*.5+.002,1/3-.004,.496)
 else if(n==='rides')for(let i=0;i<4;i++)maps['ride'+i]=sub(t,i%2*.5+.001,floor(i/2)*.5+.001,.498,.498)
 else if(n==='bike')for(let i=0;i<8;i++)maps['bike'+i]=sub(t,i%4*.25+.001,floor(i/4)*.5+.001,.248,.498)
 else if(n==='arena3'){maps.vista9=sub(t,.002,.004,.996,.49);maps.wing9=sub(t,.002,.506,.996,.488)}
 else if(n==='cases')for(let i=0;i<9;i++)maps['case'+i]=sub(t,i%3/3+.001,floor(i/3)/3+.001,1/3-.002,1/3-.002)
 else if(n.startsWith('recoil')||n==='heel'||n==='crutch'||n==='cola'||n==='stampgal'||n==='callgal'||n.startsWith('act-')||n==='fling'||n==='band'||n.startsWith('run-'))for(let i=0;i<8;i++){
  const x=i%4*.25+.001,y=floor(i/4)*.5+.001
  maps[n+i]=sub(t,x,y,.248,.498)
  maps[n+i+'L']=sub(t,x+.248,y,-.248,.498)
 }
 else if(n==='tlv')for(let i=0;i<9;i++)maps['wall'+(9+i)]=sub(t,i%3/3+.004,floor(i/3)/3+.004,1/3-.008,1/3-.008)
 else if(n==='room09'){
  maps.conference=sub(t,.002,.006,.996,.488)
  maps.skyline=sub(t,.002,.506,.996,.488)
 }
 else if(n==='loot')for(let i=0;i<16;i++)maps[i]=sub(t,i%4*.25+.002,floor(i/4)*.25+.002,.246,.246)
 else if(n.startsWith('arena'))for(let i=0;i<3;i++)maps['vista'+(+n.slice(-1)*3+i)]=sub(t,.002,i/3+.006,.996,1/3-.012)
 else if(n.startsWith('side'))for(let i=0;i<3;i++)maps['wing'+(+n.slice(-1)*3+i)]=sub(t,.002,i/3+.008,.996,1/3-.016)
 else maps[n]=t
})).then(()=>true).catch(()=>false)
// Eight drawings per entrance, fetched when that fighter is next and thrown
// away when somebody else is. Until they arrive, the running sheet will do.
const guests=new Map()
export function summon(ids){
 for(const id of ids)if(!guests.has(id))guests.set(id,texture('enter-'+id).then(t=>{
  if(!guests.has(id))return
  normal(t);for(let i=0;i<8;i++)maps['enter-'+id+i]=sub(t,i%4*.25+.001,floor(i/4)*.5+.001,.248,.498)
  polish('enter-'+id+0)
 }).catch(()=>guests.delete(id)))
 return Promise.all(ids.map(id=>guests.get(id)))
}
// Hand a picture to the graphics card now, not in the frame it explodes in.
function polish(...keys){if(renderer)for(const k of keys)if(maps[k])renderer.initTexture(maps[k])}
const luggage={sean:['ev','ride0'],tal:['ride0','can0'],daniel:['bike0'],gal:['ride0','callgal0','reserve0'],michael:['gag0'],yariv:['jesse0','run-jesse0L']}
function dismiss(keep){
 for(const id of [...guests.keys()])if(!keep.includes(id)){
  guests.delete(id)
  for(let i=0;i<8;i++){maps['enter-'+id+i]?.dispose();delete maps['enter-'+id+i]}
 }
}
function mat(opts){
 const m=new T.MeshBasicMaterial(opts);materials.push(m);return m
}
function batch(m,geo,x,y,z,angle=0){
 geo.rotateY(angle);geo.translate(x,y,z)
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(geo)
}
function place(m,x,y,z,w,h,a){
 batch(m,new T.PlaneGeometry(w,h),x,y,z,a)
}

export function drawReel(c,h,t,pet=0){
 const hit=h==='elad'?3.2:2.58
 const s={h,clock:min(t,4.36),age:max(0,t-hit),activated:t>=hit?1:-1}
 c.save();board(c,s,maps.gagArt)
 let f=h==='jesse'?[0,1,2,3,4,5,4,3][floor(t*4)%8]:sceneFrame(s)
 let sheetName=['gal','elad'].includes(h)?'show-'+h:h
 if(h==='gal'&&s.age>.57){
  if(s.age<1.82){
   sheetName='callgal'
   f=[0,1,1,1,2,3,4,5,6,7][min(9,floor((s.age-.57)*8))]
  }else{sheetName='reserve';f=[0,1,2,3,2,2,3,2,1,0][min(9,floor((s.age-1.82)*7.5))]}
 }
 if(h==='daniel')sheetName='band'
 let left=h==='daniel'?-8:h==='yariv'?0:-27,hop=0
 if(newActions.includes(h)&&t>1.07){
  sheetName='act-'+h
  const start=[0,0,1,1,2,1,2,2,3,3,3,3]
  const finish=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7]
  f=s.activated<0?start[min(11,floor((t-1.07)*8))]:finish[min(25,floor(s.age*8))]
  if(h==='michael'||h==='yaron'){
   hop=39*max(0,sin((t-hit+.13)*5.2))
   left+=hop*.85
  }
 }
 if(h==='jesse'){
  if(t<.97&&!pet){
   sheetName='run-jesse';f=floor(t*13)%8
   left=-320+300*(1-(1-t/.97)**2)
  }else if(pet){
   f=[1,2,3,4,5,0][min(5,floor((1-pet)*6))]
   hop=39*sin(PI*pet)
   c.font='bold 48px sans-serif';c.fillStyle='#ff7997'
   for(let i=0;i<3;i++)c.fillText('♥',57+i*92,106+19*sin(8*pet+i)-73*(1-pet))
  }
 }
 const cols=h==='daniel'||sheetName==='callgal'||sheetName==='run-jesse'||sheetName.startsWith('act-')?4:3
 const sheet=maps[sheetName+f].image
 let w=sheet.width/cols,height=sheet.height/2,size=h==='jesse'?338:h==='daniel'?345:h==='yariv'?354:378
 c.imageSmoothingEnabled=false
 c.drawImage(sheet,f%cols*w,floor(f/cols)*height,w,height,left,417-size-hop-abs(sin(t*(h==='jesse'?7:5)))*6,size,size)
 c.restore()
}
function build(g,scene){
 const {color,base,wall:n,emblem,room}=g.data
 const rim=mat({color}),black=mat({color:0x090b18}),pearl=mat({color:0xfff7d4}),ink=mat({color:base})
 const metal=mat({color:new T.Color(color).multiplyScalar(.34)}),steel=mat({color:0x31344a})
 const edge=mat({color:[0xc646ff,0x0db4ff,0xff342d,0xffae28,0xff420e,0xff173b,0xd59962,0xbc301d,0x2bd0ff,0xff7a1c][n]})
 const vista=n===7?maps.conference:maps['vista'+n]
 const floorMap=canvas(2048,2048,(c,w)=>{
  let r=w/2
  c.fillStyle=base;c.fillRect(0,0,w,w)
  const halo=c.createRadialGradient(r,r,60,r,r,994)
  halo.addColorStop(0,'#00001582');halo.addColorStop(.69,'#09081938');halo.addColorStop(.91,'#01061e84');halo.addColorStop(1,'#000011ee')
  c.fillStyle=halo;c.fillRect(0,0,w,w)
  const wood=[0,2,6,7].includes(n)
  for(let i=0;i<w;i+=wood?48:192)for(let j=wood?(i/48%3)*128-384:0;j<w;j+=wood?384:192){
   let d=wood?48:192,v=wood?384:192
   c.fillStyle='rgba(0,0,23,'+Math.random()*.21+')';c.fillRect(j,i,v,d)
   c.strokeStyle='#09081dba';c.lineWidth=3;c.strokeRect(j,i,v,d)
   c.lineWidth=1;c.strokeStyle=color+'40';c.strokeRect(j+3,i+3,v-6,d-6)
   if(!wood)for(let x of [8,184])for(let y of [8,184]){c.fillStyle='#060817b0';c.fillRect(j+x,i+y,5,5)}
  }
  for(let i=0;i<51000;i++){
   c.fillStyle=i%2?'#fffff408':'#00001714';c.fillRect(Math.random()*w,Math.random()*w,wood?52:3,2)
  }
  c.translate(r,r)
  for(let i=0;i<4;i++){
   c.rotate(PI/2)
   c.save();c.beginPath();c.moveTo(-r,-r);c.lineTo(r,-r);c.lineTo(0,0);c.closePath();c.clip()
   const im=vista.image
   c.globalAlpha=.17;c.drawImage(im,0,(1-vista.offset.y-vista.repeat.y)*im.height,im.width,vista.repeat.y*im.height,-r,-90,w,-r+90)
   c.restore()
   for(const b of g.room.terrain){
    // soft pools of light on the centre tiles
    if(i||b.style!=='post')continue
    let x=b.x*r/g.room.w,z=b.z*r/g.room.h
    let gradient=c.createRadialGradient(z,-x,0,z,-x,300)
    gradient.addColorStop(0,color+'85');gradient.addColorStop(.32,color+'2a');gradient.addColorStop(1,color+'00')
    c.fillStyle=gradient;c.fillRect(z-300,-x-300,600,600)
   }
   for(let [pos,width] of [[655,5],[670,2],[729,9]]){
    c.fillStyle=color+'b0';c.fillRect(-pos,-pos,2*pos,width)
   }
   c.fillStyle=color+'80';for(let j=-590;j<620;j+=41)c.fillRect(j,-704,23,7)
   c.font='35px Code';c.fillStyle='#fff5ce8c';c.textAlign='center'
   c.fillText(room.toUpperCase(),0,-574)
  }
  if(n===0||n===6){
   c.fillStyle=n?'#68132dbc':'#400c61c4';c.fillRect(-198,-w,396,2*w)
   for(let i of [-1,1]){c.fillStyle=color+'9b';c.fillRect(i*188,-w,4,2*w);c.fillRect(i*180,-w,2,2*w)}
  }
  if(n===8){c.strokeStyle='#f5dfff95';c.lineWidth=5;c.strokeRect(-533,-582,1066,1164);c.fillRect(-2,-582,4,1164)}
  for(let [rad,a,l] of [[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]]){
   c.globalAlpha=a;c.strokeStyle=color;c.lineWidth=l;c.setLineDash(rad===405?[4,35.76]:[]);c.beginPath();c.arc(0,0,rad,0,2*PI);c.stroke()
  }
  let t=maps[emblem],im=t.image
  c.globalAlpha=.43;c.drawImage(im,im.width*t.offset.x,im.height*(1-t.offset.y-t.repeat.y),im.width*t.repeat.x,im.height*t.repeat.y,-148,-148,296,296)
 })
 floorMap.anisotropy=8
 const ground=mat({map:floorMap})
 batch(ground,new T.PlaneGeometry(10,10).rotateX(-PI/2),0,0,0)
 const backdrop=n===4?maps.amp:vista
 const dark=mat({map:n===7?maps.skyline:maps['wing'+n],color:0xe6e0f4})
 const wall=mat({map:backdrop})
 const open=n===2
 const sky=canvas(128,300,c=>{
  let f=c.createLinearGradient(0,0,0,300)
  f.addColorStop(0,open?'#3aaefe':'#0a0816');f.addColorStop(1,open?'#cdfaff':base)
  c.fillStyle=f;c.fillRect(0,0,128,300)
 })
 const skyMat=mat({map:sky})
 batch(skyMat,new T.PlaneGeometry(12,12).rotateX(PI/2),0,4.42,0)
 const sticker=mat({map:maps[emblem],transparent:true,alphaTest:.12})
 machines=[]
 if(n===0){
  // The throne room goes on reserve duty too. Share the geometry, but
  // switch the backdrop, floor tint, trim and emergency lights on the call.
  const officeRim=rim.color.clone(),officeEdge=edge.color.clone()
  let current=false
  machines.push(t=>{
   const active=g.host.reserve
   if(active!==current){
    current=active
    wall.map=active?maps.miluim:backdrop
    dark.color.setHex(active?0x8eab86:0xe6e0f4)
    ground.color.setHex(active?0x98c080:0xffffff)
    if(active){
     rim.color.setHex(0xffad37)
     edge.color.setHex(0xf12622)
    }else{
     rim.color.copy(officeRim)
     edge.color.copy(officeEdge)
    }
   }
   const pulse=1+Math.max(0,1-abs(g.host.change-.49)*4)**2*.85
   wall.color.setScalar(pulse)
   if(active)edge.color.setRGB(.69+.3*sin(t*11),.035,.02)
  })
 }
 if(n===4){
  // Amplifier meters bounce with the actual attacks.
  const banks=[-1,1].map(side=>{
   const bars=[]
   for(let i=0;i<5;i++){
    const bar=new T.Mesh(new T.BoxGeometry(.069,1,.046),mat({color:i%2?0xffbc37:0xff3371}))
    bar.position.set(side*(2.73+.106*i),.85,-4.71)
    surface.push(bar.geometry);scene.add(bar);bars.push(bar)
   }
   return bars
  })
  machines.push(t=>{
   const k=(g.host.pulse/.31)**1.7
   wall.color.setRGB(.8+.38*k,.71+.32*k,.77+.37*k)
   edge.color.setRGB(1,.03+.36*k,.15+.66*k)
   for(let bars of banks)bars.forEach((bar,i)=>{
    const h=bar.scale.y=.08+(.22+k*.66)*(.6+.4*sin(t*10+i*2.1))
    bar.position.y=.36+h*.5
   })
  })
 }
 const led=canvas(2048,72,()=>{});led.wrapS=T.RepeatWrapping
 ticker={tex:led,last:''}
 const crawl=mat({map:led})
 // Four facades. Side galleries recede behind cabinets, sports ropes or flight windows.
 for(let i=0;i<4;i++){
  let a=i*PI/2
  function panel(m,x,y,z,w,h){place(m,x*cos(a)+z*sin(a),y,-x*sin(a)+z*cos(a),w,h,a)}
  function box(m,x,y,z,w,h,d){
   batch(m,new T.BoxGeometry(w,h,d),x*cos(a)+z*sin(a),y,-x*sin(a)+z*cos(a),a)
  }
  panel(i?dark:wall,0,2.15,-5,10,3.94)
  panel(skyMat,0,4.21,-5.01,10,.55)
  box(black,0,.138,-4.89,10,.32,.23)
  box(metal,0,.285,-4.82,10,.045,.22)
  box(rim,0,.175,-4.747,10,.032,.06)
  box(edge,0,.045,-4.76,10,.045,.11)
  box(black,0,4.13,-4.91,10,.36,.29)
  box(metal,0,3.96,-4.86,10,.07,.3)
  box(rim,0,3.92,-4.735,10,.029,.07)
  panel(crawl,0,4.142,-4.755,9.32,.295)
  for(let x of [-4.65,4.65]){
   box(black,x,2.12,-4.753,.51,4.24,.47)
   box(ink,x,2.1,-4.706,.42,4.2,.49)
   box(metal,x,2.1,-4.46,.27,4,.06)
   box(rim,x,2.1,-4.42,.048,4,.03)
   for(let y of [.22,.59,3.67,4.03]){
    box(metal,x,y,-4.7,.62,.17,.66);box(rim,x,y+.072,-4.69,.64,.017,.67)
   }
  }
  function column(m,x,y,z,r,h,top=r,N=12){
   batch(m,new T.CylinderGeometry(top,r,h,N),x*cos(a)+z*sin(a),y,-x*sin(a)+z*cos(a),a)
  }
  // Themed silhouettes around the playable part of the ring.
  if(i===2){
   // Behind the player, the corporate office still opens onto every arena.
   const inset=mat({map:maps['wall'+[9,11,17,11,16,15,12,10,17,11][n]]})
   box(black,0,1.58,-4.93,2.81,2.89,.19)
   panel(inset,0,1.61,-4.826,2.48,2.54)
   for(let dx of [-1.29,1.29])box(rim,dx,1.61,-4.804,.054,2.65,.08)
   box(metal,0,2.95,-4.806,2.82,.15,.08)
   box(rim,0,2.96,-4.749,1.95,.04,.04)
  }
  if(i%2)for(let side of [-1,1]){
   let x=side*2.68
   if(n===2){
    column(black,x,3.31,-4.73,.027,1.57)
    column(black,x,2.47,-4.73,.28,.19,.09)
    column(edge,x,1.68,-4.73,.28,1.49)
    for(let y of [1.09,2.22])column(rim,x,y,-4.73,.292,.07)
    panel(sticker,x,1.68,-4.44,.42,.42)
   }else if(n===0||n===6||n===7){
    column(metal,x,.34,-4.74,.37,.68,.28)
    column(ink,x,.93,-4.74,.28,.55,.38)
    for(let y of [.09,.67,1.21])column(rim,x,y,-4.74,.402,.061)
    if(n===0||n===7)panel(mat({map:maps[15],transparent:true,alphaTest:.08}),x,1.88,-4.64,1.62,1.62)
    else{
     for(let h=0;h<3;h++)for(let j=0;j<3-h;j++){
      let u=x+.22*(j-1+.5*h),y=1.25+h*.25
      column(pearl,u,y+.065,-4.67,.014,.13)
      column(rim,u,y+.19,-4.67,.04,.12,.109)
     }
    }
   }else if(n===1||n===3){
    for(let y of [.22,.42,2.44,2.6])column(y===.42||y===2.44?rim:metal,x,y,-4.81,.46,.14)
    for(let dx of [-.42,.42])box(steel,x+dx,1.42,-4.71,.064,2,.1)
    let sprite=new T.Sprite(new T.SpriteMaterial({map:maps[n===3?'gag0':10],transparent:true}))
    materials.push(sprite.material);scene.add(sprite);sprite.scale.setScalar(.89)
    sprite.position.set(x*cos(a)-4.65*sin(a),1.46,-x*sin(a)-4.65*cos(a))
    machines.push(t=>{sprite.position.y=1.46+.2*sin(t*2.4+x);sprite.material.rotation=.14*sin(t*3+a)})
   }else if(n===4||n===5||n===9){
    box(steel,x,1.85,-4.85,.27,3.83,.31)
    for(let y of [.39,.65,2.9,3.5])box(black,x,y,-4.76,.38,.14,.39)
    box(rim,x,1.78,-4.674,.08,2.15,.04)
   }
  }
  if(n===2||n===8)for(let j=0;j<3;j++)box([edge,pearl,edge][j],0,.43+.22*j,-4.55,9.36,.045,.045)
  if(n===4||n===5||n===9){
   box(black,0,.43,-4.76,9.55,.43,.49)
   box(rim,0,.59,-4.498,9.55,.035,.024)
  }
  if(n===6||n===0)for(let x of [-3.74,3.74]){
   column(metal,x,3.76,-4.59,.026,1.08)
   for(let j=0;j<3;j++)column(j===1?pearl:rim,x,3.04-.12*j,-4.59,.22-.056*j,.13)
  }
  if(n===8)for(let x of [-3.95,-3.43,3.43,3.95]){
   box(edge,x,2.16,-4.82,.057,3.26,.15)
   for(let j=0;j<7;j++)box(pearl,x,1+j*.39,-4.732,.08,.088,.04)
  }
  if(!open)for(let x of [-3.8,-1.72,1.72,3.8]){
   box(black,x,4.26,-2.31,.35,.25,5.3)
   box(metal,x,4.11,-2.31,.38,.09,5.3)
   box(rim,x,4.05,-2.31,.108,.04,5.3)
  }
 }
 if(n===4||n===5||n===9){
  // A parade of parcels along the walls, all in the same wrapping.
  const wrap=new T.SpriteMaterial({map:maps[n===4?3:n===9?'s2':5],transparent:true});materials.push(wrap)
  for(let k=0;k<28;k++){
   const a=floor(k/7)*PI/2,parcel=new T.Sprite(wrap);scene.add(parcel);parcel.scale.setScalar(.44)
   machines.push(t=>{
    const x=((k%7*1.19+t*.94)%8.33)-4.165
    parcel.position.set(x*cos(a)-4.67*sin(a),.83+(n===4?max(0,sin(x*3))**6*.75:0),-x*sin(a)-4.67*cos(a))
   })
  }
 }
 const glint=canvas(64,64,c=>{
  let gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#ffffff');gr.addColorStop(.18,'#ffffff80');gr.addColorStop(1,'#ffffff00')
  c.fillStyle=gr;c.fillRect(0,0,64,64)
 })
 const dust=[]
 delete maps.area;delete maps.debris;delete maps.mark;delete maps.lane
 for(let i=0;i<88;i++){
  const high=i<16,a=i*PI/8,x=high?4.37*cos(a):Math.random()*9-4.5,z=high?4.37*sin(a):Math.random()*9-4.5
  dust.push([x,z,high?.98:.02+Math.random()*.048])
 }
 for(const [m,geos] of batches){
  let geom=mergeGeometries(geos),mesh=new T.Mesh(geom,m);scene.add(mesh);surface.push(geom);for(let gm of geos)gm.dispose()
 }
 batches.clear()
 return size=>motes(glint,color,dust,size)
}

function open(){
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas:document.querySelector('#world'),antialias:!matchMedia('(pointer:coarse)').matches,alpha:false,powerPreference:'high-performance'})
  renderer.setPixelRatio(1);renderer.debug.checkShaderErrors=false
 }
 return renderer
}
// Have the pictures for a fight ready before it starts.
export const prepare=g=>stock(open(),packing({wall:g.data.wall,foes:g.foes.map(e=>e.type),arrival:!!g.arrival}))
export function setup(g){
 open();prepare(g).catch(()=>{})
 disposeScene()
 scene=new T.Scene()
 scene.background=new T.Color(g.data.base)
 cam=new T.PerspectiveCamera(67,1,.025,65);cam.rotation.order='YXZ'
 resize()
 // Coworkers visit each other's rooms now, so build what the guests need.
 const visits=(...ids)=>g.director||g.foes.some(e=>e.type==='amir'||ids.includes(e.type))
 if(visits('yariv'))meetingMaps(canvas,maps,g.data.id==='yariv'?8:'Spare')
 const shell=new T.Group()
 batches=new Map();const airOf=build(g,shell);scene.add(shell)
 shell.scale.set(g.room.w/5,1.83,g.room.h/5)
 air=airOf(shell.scale);scene.add(air.group);surface.push(air.geometry)
 scene.fog=g.tune.haze?new T.Fog(0xaeb9c9,1.6,11.5):new T.Fog(new T.Color(g.data.base).multiplyScalar(.47),8.4,38)
 if(g.tune.haze)scene.background.setHex(0xaeb9c9)
 shadows=canvas(64,64,c=>{let a=c.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#000118ed');a.addColorStop(1,'#00011800');c.fillStyle=a;c.fillRect(0,0,64,64)})
 for(let i=0;i<2;i++)maps['chord'+i]=canvas(512,224,c=>soundWave(c,i))
 maps.fire=canvas(64,64,c=>{let a=c.createRadialGradient(32,32,2,32,32,31);a.addColorStop(0,'#ffffff');a.addColorStop(.34,'#ffff9e');a.addColorStop(.48,'#ff4d13');a.addColorStop(1,'#ea0a0000');c.fillStyle=a;c.fillRect(0,0,64,64)})
 maps.ring=canvas(128,128,c=>{c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(64,64,56,0,2*PI);c.stroke()})
 combatMaps(canvas,maps);laneMaps(canvas,maps);telegraphMaps(canvas,maps);entranceMaps(canvas,maps);pathMaps(canvas,maps)
 maps.paw=canvas(256,256,c=>paw(c,128,128,127))
 if(visits('yehuda','yariv')){
  maps.certificate=canvas(640,480,c=>certificate(c,false))
  maps.approved=canvas(640,480,c=>certificate(c,true))
 }
 structure(g,{scene,mat,maps,surface,canvas,machines,shadows})
 setupProps(g,{scene,mat,maps,surface,canvas,machines,shadows})
 clouds=particles(scene,maps.atlas)
 const cast=g.foes.map(e=>e.type);dismiss(cast)
 if(g.arrival){
  stageMaps(canvas,maps);summon(cast);polish('atlas','set0','door0','spark','ring',...cast.flatMap(id=>['enter-'+id+0,id+0,'act-'+id+0,...luggage[id]||[]]))
 }
 shineOn=lamps(scene,matchMedia('(pointer:coarse)').matches?2:4)
 if(!kit){
  // One of everything, drawn once where nobody sees it.
  kit=samples();kit.position.copy(cam.position).z-=2;scene.add(kit)
  clouds.begin(cam.position);for(const layer of [-1,1])clouds.add({x:0,y:0,z:-2,size:.01,mote:'pixel',ttl:1,life:1,layer});clouds.end()
  renderer.compile(scene,cam);prepareWeapon(renderer);renderer.render(scene,cam);scene.remove(kit);hold()
 }
}
let shineOn,clouds,kit,air
// A compiled shader is thrown away with the last thing that used it, and
// compiling the next one stops the game for a moment. So keep them all.
const held=new WeakSet()
let known=0
function hold(){
 const all=renderer.info.programs
 if(all.length===known)return
 known=all.length
 for(const p of all)if(!held.has(p)){held.add(p);p.usedTimes++}
}
function disposeScene(){
 if(!scene)return
 for(let o of rendered.values())remove(o)
 rendered.clear();labels.clear();clouds?.leave()
 for(const key of Object.keys(maps))if(key.startsWith('plate:'))delete maps[key]
 for(let a of [textures,materials,surface]){for(let i of a)i.dispose();a.length=0}
 scene.clear()
}
export function resize(){
 if(!renderer)return
 let ratio=innerWidth/innerHeight
 let h=min(matchMedia('(pointer:coarse)').matches?920:1260,Math.round(innerHeight*min(1.6,devicePixelRatio)))
 renderer.setSize(Math.round(h*ratio),h,false);cam.aspect=ratio
 cam.baseFov=cam.fov=max(59,min(98,66*Math.pow(1.62/ratio,.5)));cam.updateProjectionMatrix()
}
window.addEventListener('resize',resize)
const head=new T.Vector3(),origin=new T.Vector3()
export function speechPosition(e){
 return head.set(e.x,e.y+(e.small?1.62:1.63),e.z).project(cam)
}
const spot=new T.Vector3()
// Where something is on the finished picture, or null when it is behind you.
function onScreen(x,y,z){
 const far=spot.set(x,y,z).distanceTo(cam.position)
 spot.project(cam)
 return spot.z<1?{x:spot.x/2+.5,y:spot.y/2+.5,far}:null
}
export function halfFov(){return Math.atan(Math.tan(cam.fov*PI/360)*cam.aspect)}
function remove(o){
 scrap(o);scene.remove(o)
}
function billboard(group,map){
 const s=new T.Sprite(veil({map,alphaTest:.045}));group.add(s);return s
}
// Light from behind: the room colour at rest, red when something is coming,
// blue when it is your turn.
const rest=new T.Color(),mood=new T.Color()
function aura(model,e,t,beat,size,win){
 if(!model.aura){
  model.aura=billboard(model,maps.halo);model.aura.material.blending=T.AdditiveBlending;model.aura.renderOrder=0
  model.aura.material.color.set(e.data?.color||'#ffffff')
 }
 const a=model.aura,hot=e.burnt>0?0xff9a2e:e.exposed>0?0x2fd8ff:e.wind>0?0xff2038:0
 rest.set(e.data?.color||'#ffffff');if(hot)rest.setHex(hot)
 a.material.color.lerp(mood.copy(rest),.2)
 a.material.opacity=win?0:(hot?.42:e.enraged?.34:.2)+.05*sin(t*(e.enraged?9:3))+(e.wind>0?.3*beat:0)
 a.position.y=model.s.position.y;a.scale.setScalar(size*(1.36+(e.wind>0?.3*beat:0)))
}
// Things A.M.I.R. can wear: a cape, a compliment, and a coworker's protection.
function wardrobe(model,e,t,size,win){
 if(e.caped&&!model.cape){model.cape=billboard(model,maps.cape0);model.cape.renderOrder=.8}
 if(model.cape){
  const {cape}=model,drop=win?min(1,(t-e.downAt)*1.3):0
  cape.material.map=maps['cape'+floor(t*(e.speed>.4||e.flight?15:9))%8];cape.scale.set(size*1.5,size*.86*(1-.6*drop),1)
  cape.position.y=model.s.position.y-size*(.13+.2*drop);cape.material.rotation=model.s.material.rotation*.6;cape.material.opacity=1-.3*drop
 }
 const glow=!win&&(e.hyped>0||e.guard>0)
 if(glow&&!model.praise){model.praise=billboard(model,maps.halo);model.praise.material.blending=T.AdditiveBlending;model.praise.renderOrder=2}
 if(!model.praise)return
 const {praise}=model;praise.visible=glow
 if(!glow)return
 praise.material.color.setHex(e.guard?0xffd447:0xff6fb4);praise.material.opacity=e.guard?.75*e.guard/.16:min(.42,e.hyped)*(.75+.25*sin(t*11))
 praise.position.y=model.s.position.y;praise.scale.setScalar(size*(e.guard?1.55:1.35+.08*sin(t*11)))
}
function flat(group,t,color,alpha){
 const s=new T.Mesh(quad(),film({map:t,opacity:alpha,color}))
 s.rotation.x=-PI/2;group.add(s);return s
}

function comic(word){
 if(!labels.has(word))labels.set(word,canvas(384,128,c=>{
  c.font='italic 92px Impactful';c.lineWidth=17;c.lineJoin='round';c.textAlign='center'
  c.strokeStyle='#130d24';c.strokeText(word,191,103,344)
  c.fillStyle=word.startsWith('−')?'#fff2ca':'#ffdf39';c.fillText(word,191,103,344)
 }))
 return labels.get(word)
}

function paintTicker(g){
 const {host:e,data:d,time}=g
 const title=g.director?'Wave '+g.director.wave+'  •  '+(g.director.title||'Checking for new mail'):e.wind?e.label:e.reserve?'Miluim • Available on Teams':e.type==='gal'?'I report directly to myself':e.enraged?d.title:d.room
 // The words move by sliding the picture along. It is only painted again
 // when they change.
 const tick=floor(time*10)
 if(ticker.tick===tick)return
 ticker.tick=tick;ticker.tex.offset.x=tick*8%1024/2048
 const words='✦    '+(g.director?'INBOX ZERO':g.foes.map(f=>f.type).join(' + ').toUpperCase())+'    /    '+title.toUpperCase()+'    ✦',key=words+!!e.wind+d.color
 if(ticker.last===key)return
 ticker.last=key
 let c=ticker.tex.image.getContext('2d')
 c.fillStyle=e.wind?'#a70923':'#090818';c.fillRect(0,0,2048,72)
 c.font='50px Display';c.textAlign='center';c.fillStyle=e.wind?'#fff6e5':d.color
 for(let x=0;x<2500;x+=1024)c.fillText(words,x,55,928)
 ticker.tex.needsUpdate=true
}
function stamp(r){
 return canvas(r?384:128,r?384:512,(c,w,h)=>{
  c.fillStyle='#ff1232a6';c.strokeStyle='#ffb288';c.lineWidth=r?9:7
  if(r){c.beginPath();c.arc(w/2,h/2,w*.476,0,2*PI);c.fill();c.stroke()
   c.save();c.translate(w/2,h/2);c.rotate(-.23)
   c.fillStyle='#fff4df';c.font='68px Impactful';c.textAlign='center';c.fillText('DENIED',0,29)
   c.strokeRect(-110,-55,220,106);c.restore()
  }else{
   c.fillRect(0,0,w,h);c.strokeRect(3,2,w-6,h-4)
   for(let j=0;j<10;j++){c.beginPath();c.moveTo(20,j*54);c.lineTo(64,j*54+25);c.lineTo(108,j*54);c.stroke()}
  }
 })
}
// The writing on the doors.
function plate(word,color){
 return labels.get('~'+word)||labels.set('~'+word,canvas(256,96,c=>{
  c.font=/[א-ת]/.test(word)?'700 78px Hebrew':'84px Impactful';c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=color;c.shadowColor=color;c.shadowBlur=9;c.fillText(word,128,51,240)
 })).get('~'+word)
}
function drawSasson(g,put,drawHost,show,danger){
 const {sasson:s,time:t}=g,size=1.62,opening=s.mode==='entrance'
 if(opening){
  if(s.t<cue.smoke+.25)drawHost(s.host)
  show(s.show,()=>bigEntrance(maps)).sync(s,g.p,cam,size)
  if(s.t<cue.reveal)return
 }
 for(const z of s.zones)danger(z,s.leap?.04:s.wind/s.delay,false)
 const pose=sassonPose(s,t),walking=s.speed>.4&&!s.wind
 const hop=walking?.05*abs(sin(s.stride*2.5)):.012*sin(t*5),wind=s.wind>0?1-s.wind/s.delay:0
 const thrown=s.mode==='out'?.5*sin(PI*min(1,(t-s.outAt)/.42)):0
 const o=put(s,'sasson'+pose,s.y+size*.469+hop+thrown,size,{ground:true,rot:s.mode==='strip'&&s.look==='sweater'?.05*sin(t*70):s.move==='flop'&&s.wind>0?.03*sin(t*60)*wind:0})
 if(s.leap?.flop)o.s.scale.multiplyScalar(1.12+.3*sin(PI*s.leap.t))
 o.s.scale.y*=1-.05*wind
 const flash=s.hit/.089
 o.s.material.color.setRGB(1+flash*1.9,1-flash*.2,1-flash*.3)
 o.s.renderOrder=opening?8:1
 const floor=floorAt(g.room,s.x,s.z,0,s.y+.05)
 o.sh.position.y=floor+.02;o.sh.scale.set(1.04,.6,1)
 if(!o.mark){o.mark=flat(o,maps.ring,0xffbd52,.95);o.tag=billboard(o,comic('SASSON'));o.tag.scale.set(.93,.31,1)}
 o.mark.visible=s.mode==='fight';o.mark.position.y=floor+.025
 o.mark.scale.setScalar(s.wind?2-.6*wind:1.4);o.mark.material.color.setHex(s.exposed?0x46fff7:s.wind?0xf73827:0xffbd52)
 const near=Math.hypot(s.x-g.p.x,s.z-g.p.z),small=min(1,near/4.6);o.tag.scale.set(.93*small,.31*small,1)
 o.tag.visible=s.mode!=='strip'&&near>1.7&&!(opening&&s.t<cue.hello);o.tag.position.y=s.y+size*.94+.12*small+hop;o.tag.renderOrder=opening?8:1
}
function drawJesse(g,put){
 const {jesse:j,p,time}=g,{mark,mode,from,to,t}=j
 const running=mode==='run',leaping=mode==='pounce',bow=mode==='warn'
 const left=(to.x-from.x)*cos(p.a)+(to.z-from.z)*sin(p.a)<0
 const key=running?'run-jesse'+(floor(time*15)%8)+(left?'L':''):
  bow?'jesse1':leaping?t<.69?'jesse2':'jesse3':
  mode==='sit'||t<.38?'jesse4':floor(time*5)%2?'jesse0':'jesse5'
 const size=running?1.43:leaping?1.13:1.15
 const d=Math.hypot(j.x-p.x,j.z-p.z)
 // Fade on approach to keep the sightline through her to Yariv clear.
 const alpha=min(1,max(0,(d-.48)/1.05))
 const bob=running?.04*abs(sin(time*13)):bow?.036*abs(sin(t*PI*3)):.014*sin(time*7)
 const o=put(j,key,j.y+size*(running?.37:.44)+bob,size,{ground:true,alpha,rot:leaping?.19*j.side*sin(t*PI):0})
 if(bow)o.s.scale.y*=1-.12*t
 if(leaping)o.s.scale.x*=1+.07*sin(PI*t)
 const gy=floorAt(g.room,j.x,j.z)
 o.sh.position.y=gy+.021;o.sh.material.opacity=.74/(1+max(0,j.y-gy))
 if(!o.paw){
  o.paw=flat(o,maps.paw,white,.88)
  o.timer=flat(o,maps.ring,0xffb8eb,1)
  o.paw.renderOrder=1;o.timer.renderOrder=2
  o.tag=billboard(o,comic('JESSE'));o.tag.scale.set(.93,.31,1)
 }
 o.tag.visible=!leaping&&alpha>.68&&d>2
 o.tag.position.y=j.y+1.24+bob
 o.paw.visible=o.timer.visible=!!mark
 if(mark){
  o.paw.position.set(mark.x-j.x,mark.y+.047,mark.z-j.z)
  o.paw.rotation.z=p.a
  o.paw.scale.setScalar(mark.r*2)
  o.timer.position.copy(o.paw.position);o.timer.position.y+=.01
  o.timer.scale.setScalar(mark.r*(2.25+.7*pounceProgress(j)))
  o.paw.material.opacity=.77+.19*sin(time*17)
 }
}

// Lean in, but only if the player is already looking that way.
function zoomIn(g){
 const c=closeup(g)
 if(!c?.n)return 0
 const {p}=g,{at,tall,n}=c,d=Math.hypot(at.x-p.x,at.z-p.z),off=abs(delta(angle(p,at)-p.a))
 const want=max(cam.baseFov*.4,2*Math.atan(tall*1.05/max(1,d))*180/PI)
 return max(0,cam.baseFov-want)*n*max(0,min(1,(.5-off)/.25))
}
export function render(g){
 const {p,time:t}=g
 const shake=g.shake*(Math.random()-.5)
 const kick=(g.impact/.45)**2
 const surge=sin(PI*g.rush/.235)
 const inFly=(g.introTime||0)/.86
 const approach=inFly*inFly*(3-2*inFly)
 const fov=cam.baseFov+approach*9+surge*7+kick*3.6-g.focus*11.7+g.bolt*9+(g.gun?1.04:.34)*g.recoil-cam.baseFov*.2*(g.arrival?.zoom||0)-zoomIn(g)
 if(abs(cam.fov-fov)>.015){cam.fov=fov;cam.updateProjectionMatrix()}
 // Keep the camera's center ray on the ballistics ray even during hits,
 // jumps and sustained fire. The weapon model handles recoil and bob.
 cam.position.set(p.x,p.y+.865,p.z)
 cam.rotation.set(p.pitch,-p.a,shake*.28+g.roll+.073*kick*g.thump,'YXZ')
 if(approach){
  cam.position.x-=1.55*approach
  cam.position.y+=4.48*approach
  cam.position.z+=5.12*approach
  cam.rotation.x-=.47*approach
  cam.rotation.y-=.15*approach
 }
 cam.updateMatrixWorld()
 paintTicker(g)
 for(let update of machines)update(t)
 for(let b of g.traces)trace(g,b.x,b.y,b.z,b.color,b.bolt)
 g.traces.length=0
 let wanted=new Set()
 clouds.begin(p,g.boss)
 function put(obj,key,y,size,options={}){
   let o=rendered.get(obj)
   if(!o){
    o=new T.Group();rendered.set(obj,o);scene.add(o)
    o.s=billboard(o,maps[key])
    if(options.ground)o.sh=flat(o,shadows,white,.78)
    if(options.ring)o.ring=flat(o,maps.ring,options.ring,.95)
   }
   wanted.add(obj);o.position.set(obj.x,0,obj.z)
   o.s.position.y=y;o.s.scale.setScalar(size);o.s.material.map=maps[key];o.s.material.rotation=options.rot||0
   if(o.sh){o.sh.position.y=.007;o.sh.scale.set(size*.84,size*.52,1)}
   if(o.ring){o.ring.position.y=.014;o.ring.scale.setScalar(size*(1+.06*sin(t*6)))}
   o.s.material.color.set(options.color||white)
   o.s.material.opacity=options.alpha??1
   return o
 }

 function danger(z,amount,impact){
  let node=rendered.get(z)
  if(!node){
   node=new T.Group();scene.add(node);rendered.set(z,node)
   const id=z.r?'mark':'lane'
   if(!maps[id])maps[id]=stamp(z.r)
   node.base=flat(node,maps[id],white,.85)
   node.base.scale.set(z.r?z.r*2:z.w,z.r?z.r*2:z.d,1)
   if(z.r){
    node.flash=flat(node,maps.ring,0xffea90,.9)
    if(z.id!=='stamp'){
     if(!maps.area)maps.area=canvas(256,256,c=>{
      c.fillStyle='#ff1739b0';c.strokeStyle='#ffa987';c.lineWidth=8;c.beginPath();c.arc(128,128,123,0,2*PI);c.fill();c.stroke()
     })
     node.base.material.map=maps.area
    }
    if(z.id==='stamp'){
     node.plunger=[]
     // This prop descends at the marked spot, with a hollow centre near the eye.
     for(let [r,top,y,h,color] of [[1.37,1.37,.12,.18,0x350a20],[1.38,1.37,.26,.11,0xffc556],[1.37,.86,.51,.44,0xbc1024],[.84,.32,.86,.26,0xfc3830],[.31,.35,1.21,.67,0x94102e],[.46,.59,1.6,.32,0xe22823],[.6,.4,1.86,.22,0xf74f3f],[.41,.24,1.99,.08,0xfcb650]]){
      const part=new T.Mesh(new T.CylinderGeometry(top,r,h,20),new T.MeshBasicMaterial({color}))
      part.userData.height=y;node.add(part);node.plunger.push(part)
     }
    }
   }else node.rotation.y=-z.a
   node.position.set(z.x,.034+(z.y||0),z.z)
   detailZone(node,z,maps)
  }
  wanted.add(z)
  updateZone(g,node,z,amount,impact)
  if(node.plunger){
   const distance= Math.hypot(z.x-g.p.x,z.z-g.p.z)
   for(let part of node.plunger){
    part.position.y=part.userData.height+(impact?(1-amount)**2*13:amount**1.8*64)
    part.visible=distance>1.56&&part.position.y<4.2
   }
  }
  node.base.material.opacity=impact?amount:.77+.21*sin(t*23)
  if(impact){
   node.base.position.y=(1-amount)*.27
   node.base.material.blending=T.AdditiveBlending
  }
  if(node.flash){node.flash.scale.setScalar(z.r*(impact?3.8-amount:2.24));node.flash.position.y=impact?.15:.39
   node.flash.material.opacity=impact?amount:.59+.27*sin(12*t)}
 }
 for(const b of g.room.blocks)if(b.drop){
  const elapsed=t-b.at
  const o=put(b,b.loot,.52+.075*sin(elapsed*4.7)+.51*sin(PI*min(1,elapsed*2)),.62,{rot:.11*sin(elapsed*3),ground:true,ring:b.loot?0x56ffff:0xff604a})
  o.s.renderOrder=3
 }
 for(const h of g.hazards){
  let pool=rendered.get(h)
  if(!pool){pool=new T.Group();scene.add(pool);rendered.set(h,pool);pool.map=flat(pool,maps.puddle,white,.9);pool.position.set(h.x,h.y+.045,h.z)}
  wanted.add(h);pool.map.scale.setScalar(h.r*2.2*min(1,(h.life-h.ttl)*9));pool.map.material.opacity=min(.9,h.ttl)
 }
 for(const foe of g.foes)if((!foe.ghost||foe.final>=0)&&foe!==g.sasson)g.as(foe,()=>drawFoe(foe))
 function drawFoe(e){
 const win=!!e.downAt,end=win?min(1.04,t-e.downAt):0
 for(let z of e.zones)danger(z,e.wind/e.delay,false)
 if(e.preview){
  let lines=rendered.get(e.preview)
  if(!lines){lines=aimLines(maps);scene.add(lines);rendered.set(e.preview,lines)}
  wanted.add(e.preview);lines.sync(g,e,t)
 }
 let size=2.04,beat=1-(e.wind/e.delay||0),k=e.type
 let action=e.anim>0?min(5,2+floor((.69-e.anim)*6.1)):e.wind>0?floor(beat*2.88):0
 if(e.type==='gal'){
  if(e.change){
   k='callgal'
   const startReserve=e.change>.49?e.reserve:!e.reserve
   action=startReserve?[7,6,5,4,3,2,1,0][min(7,floor((1.26-e.change)*5.18)+(e.change<=.49?1:0))]
    :e.change>.49?(e.change>1.04?0:e.change>.73?1:e.change>.61?2:3):e.change>.355?4:e.change>.225?5:e.change>.116?6:7
  }else if(e.reserve){
   k='reserve'
   action=e.muzzle?3:e.wind?beat>.44?2:1:e.recover>.28?2:e.recover?1:0
  }else if(e.move==='stamp'||!e.move){
   k='stampgal'
   action=e.wind?beat<.18?0:beat<.34?1:beat<.51?2:beat<.923?3:4:
    e.anim>.599?5:e.anim>.382?6:e.anim?7:0
   if(action===3)size*=1.14
  }else action=e.wind?beat>.6?2:1:e.anim?(e.anim>.41?3:4):0
  if(e.change)size*=1+.12*Math.exp(-((e.change-.49)**2)/.008)
 }else if(e.type==='daniel'){
  k='band';action=jamPose(e,beat)
  if(action>=4)size*=1.12
  size+=e.pulse*.18
 }else if(e.type==='elad'){
  k='fling'
  if(e.wind)action=beat<.16?0:beat<.44?1:beat<.89?2:3
  else if(e.release)action=e.release>.17?4:e.release>.079?5:6
  else if(e.recover>.58)action=3
  else action=e.recover||g.shots.some(b=>b.disc&&b.owner===e)?7:0
 }else if(newActions.includes(e.type)){
  k='act-'+e.type;action=actionPose(e,beat)
  if(e.move==='fetch'&&!win){
   // Into the bag, out with the ball, and point.
   if(e.wind){
    action=beat<.22?0:1
    if(beat>.4){
     const toy=e.toy??={};toy.x=e.x+cos(e.aim)*.62;toy.z=e.z+sin(e.aim)*.62
     put(toy,'tennis',e.y+.2+.62*abs(sin((beat-.4)*13)),.3).s.renderOrder=3
    }
   }else if(e.strike||e.recover){k='yariv';action=e.strike||e.recover>.45?4:0}
  }
  // Tal, between toasts. There is always one open.
  if(e.type==='tal'&&!(e.burnt>0)&&(e.move==='cans'||!e.wind&&!e.recover)){k='cola';action=colaPose(e,beat)}
 }
 if(e.flight&&!win){
  k='run-'+e.type+(e.reserve?6:2)+(e.dir<0?'L':'')
 }else if(!e.wind&&!e.recover&&!e.change&&e.speed>.4){
  const f=e.type==='gal'?floor(e.stride*7)%4+(e.reserve?4:0):floor(e.stride*8)%8
  k='run-'+e.type+f+(e.dir<0?'L':'')
 }else k+=action
 if(e.wind>0)size*=1+.064*beat
 const motionKey=motion(e,beat,t,action)
 const busy=e.wind||e.change||e.rush||e.muzzle||e.strike||e.release||e.pulse||e.flight||e.type==='daniel'&&e.recover
 const recoil=e.flinch>0&&!busy
 // Burned out: on the floor, seeing stars.
 const spent=!win&&e.burnt>0
 if(win||recoil||spent){
  const idx=['gal','reserve','elad','daniel','michael','sean','yehuda','tal','yaron','yariv','amir'].indexOf(e.reserve?'reserve':e.type)
  const frame=spent?3:win?(end<.09?0:end<.23?1:end<.545?2:3):e.flinch>.126?1:0
  k='recoil'+'ABCDEF'[floor(idx/2)]+(idx%2*4+frame)
  size=1.91*(spent?1:win?1+.068*sin(min(1,end*3.5)*PI)-.13*end:1)
 }
 // Yariv hops on one foot instead, and takes his time going down.
 let limp=null
 if(e.type==='yariv'&&(win||recoil||spent||!busy&&e.heel>0)){
  limp=win?collapse(t-e.downAt,!!g.result):spent?[7,0,.035*sin(t*5)]:hopping(e);k=limping(limp[0]);size=2.04
 }
 if(e.type==='tal'&&(spent||win&&end>=.545)){k='cola7';size=2.04}
 // Still walking on: the scene decides.
 const act=g.arrival&&e===g.boss&&!e.change&&maps[g.arrival.pose?.key]?g.arrival.pose:null
 if(act){k=act.key;size=2.04*(zooms[e.type]&&k.startsWith('enter')?zooms[e.type]:1)}
 size*=g.tune.size*(e.caped?1.1:1)
 const jump=act?act.up:limp?limp[1]:win?.61*max(0,sin(min(1,end/.545)*PI))+.073*max(0,sin((end-.545)*17))*(end>.545?1:0):motionKey.up
 // They saw that. They are all going to mention it.
 const smug=g.result==='lose'&&!win?abs(sin(t*7.5)):0
 const model=put(e,k,size*.478+jump+.17*smug,size,
  {ground:true,ring:e.enraged?0xff2f56:0xffbd52,rot:act?act.rot:limp?limp[2]:win?.125*sin(end*11)*e.turn:motionKey.tilt+(smug?.07*sin(t*7.5):0),alpha:1})
 model.position.y=e.y
 if(win&&g.result!=='win')model.s.material.opacity=min(1,max(.42,2.2-end*1.7))
 if(e.flight){
  const dy=floorAt(g.room,e.x,e.z,0,e.y)-e.y
  model.sh.position.y=dy+.02;model.ring.position.y=dy+.025
  model.s.material.rotation=tumbling(e)
 }else{
  model.sh.position.y=.018;model.ring.position.y=.021
 }
 const flash=e.hit/.089
 model.s.material.color.setRGB(1+flash*1.98,1-flash*.21,1-flash*.31)
 if(act){
  model.s.scale.x*=act.sx;model.s.scale.y*=act.sy;model.s.position.y+=size*.478*(act.sy-1)
  if(act.tint)model.s.material.color.setRGB(...act.tint)
  model.sh.scale.multiplyScalar(1/(1+act.up*.7));model.ring.visible=false
 }else if(!win){
  model.ring.visible=true
  model.s.scale.y*=1+motionKey.scale
  model.s.scale.x*=1-motionKey.scale*.59
 }
 aura(model,e,t,beat,size,win)
 if(e.type==='amir')wardrobe(model,e,t,size,win)
 if(flash&&!win){
  // Take the punch: a shove away from you and a lean.
  model.position.x+=sin(p.a)*flash*.11;model.position.z-=cos(p.a)*flash*.11
  model.s.material.rotation+=.07*flash*(g.rounds%2?1:-1)
 }
 if(spent)for(let i=0;i<3;i++){
  const a=t*4.2+i*2.094,star=(e.stars??=[{},{},{}])[i]
  star.x=e.x+cos(a)*.52;star.z=e.z+sin(a)*.52
  put(star,'spark',e.y+1.28+.06*sin(t*7+i),.2+.04*sin(t*13+i*2),{rot:a}).s.renderOrder=sin(a)>0?4:0
 }
 model.ring.material.color.setHex(e.exposed?0x46fff7:e.wind?0xf73827:e.enraged?0xff2f56:0xffbd52)
 if(e.wind)model.ring.scale.setScalar(size*(1.44-.59*beat))
 if(!win&&e.echo)for(const pos of e.echo){
  const v=1-(t-pos.at)/.165
  if(v<=0)continue
  const echo=put(pos,k,model.s.position.y,size*(.86+v*.12),{alpha:v*.34,color:0xff7740})
  echo.s.renderOrder=0
 }
 model.s.renderOrder=1
 if(e.rush&&!win)model.s.scale.multiplyScalar(1.05)
 if(win||g.arrival)model.ring.visible=false
 if(e.change&&!win){
  // A quick vertical band of energy marks the change of uniform.
  if(!model.wipe){
   model.wipe=flat(model,maps.ring,0xffdd67,.92);model.wipe.scale.setScalar(1.85)
  }
  model.wipe.visible=e.change<.87
  model.wipe.position.y=(.87-e.change)*2.32
  model.wipe.material.opacity=min(1,e.change*4)
 }else if(model.wipe)model.wipe.visible=false
 scanner(g,model,beat,maps)
 if(e.move==='papers'||model.copies)fanPapers(model,e,beat,maps)
 if(e.reserve&&(e.wind||e.muzzle)&&!g.result){
  if(!model.sight){
   model.sight=new T.Mesh(shape('sight',()=>new T.BoxGeometry(.014,.014,1)),film({color:0xff3530}))
   model.add(model.sight)
   model.flash=billboard(model,maps.fire);model.flash.renderOrder=3
  }
  const barrelX=-.54*cos(e.aim)+.17*sin(e.aim),barrelZ=-.54*sin(e.aim)-.17*cos(e.aim)
  const dx=e.target.x-e.x-barrelX,dz=e.target.z-e.z-barrelZ
  const line=model.sight
  line.visible=!!e.wind&&beat>.44
  line.position.set(barrelX+dx*.44,1,barrelZ+dz*.44)
  line.scale.z=.88*Math.hypot(dx,dz)
  line.rotation.y=Math.atan2(dx,dz)
  line.material.opacity=.4+.25*sin(t*32)+.26*beat
  model.flash.visible=true;model.flash.position.set(barrelX,1.04,barrelZ)
  model.flash.scale.setScalar(e.muzzle?.57:.16+.085*beat)
 }else if(model.sight){model.sight.visible=model.flash.visible=false}
 }
 if(g.arrival)drawStage(g.arrival,{put,flat,plate,maps,clouds,rendered,wanted,scene})
 if(g.jesse)drawJesse(g,put)
 const model3d=(b,make)=>{
  let o=rendered.get(b)
  if(!o){o=make();scene.add(o);rendered.set(b,o)}
  wanted.add(b);o.sync(b,t);return o
 }
 if(g.sasson)drawSasson(g,put,foe=>g.as(foe,()=>drawFoe(foe)),(key,make)=>{
  let o=rendered.get(key)
  if(!o){o=make();scene.add(o);rendered.set(key,o)}
  wanted.add(key);return o
 },danger)
 for(let b of g.shots){
  if(b.gone)continue
  const fate=foresee(g,b)
  // Shockwaves are big enough to say it themselves.
  if(fate?.path){
   b.road??={}
   let o=rendered.get(b.road)
   if(!o){o=shotPath(maps);scene.add(o);rendered.set(b.road,o)}
   wanted.add(b.road);o.sync(g,b,t)
  }
  b.doomed=!!fate?.hit
  if(b.ring){model3d(b,()=>shockRing(maps));continue}
  const ground=floorAt(g.room,b.x,b.z,0,b.y)
  if(b.wave){
   const wave=put(b,b.icon,b.y+.055*sin(t*12),1.44,{rot:.125*sin(b.age*8),ground:true})
   wave.sh.position.y=ground+.02
   wave.s.scale.y*=.46;wave.s.renderOrder=3
   continue
  }
  if(b.paper||b.disc||b.tracer){
   let o=rendered.get(b)
   if(!o){o=b.paper?flyingPaper(maps,shadows):ordnance(b,maps,shadows);scene.add(o);rendered.set(b,o)}
   wanted.add(b);o.sync(b,cam);continue
  }
  if(b.lob){
   // The mark on the floor lives as long as the thing in the air.
   b.spot??={}
   let o=rendered.get(b.spot)
   if(!o){o=landing(maps);scene.add(o);rendered.set(b.spot,o)}
   wanted.add(b.spot);o.sync(b,t)
  }
  const tone=toneOf(b),returnable=tone===tones.back,near=Math.hypot(b.x-p.x,b.z-p.z)
  const base=b.ball?.34:b.hatch?.52:b.icon===11?.65:b.gold?.42:b.icon==='envelope'&&!b.mail?.64:.54
  // Sprites swell as they close in, but never enough to hide the room.
  const diameter=(b.size??base)*(b.mail?1.12:1)*min(1,.42+near*.4)
  const spin=b.lob?b.age*9:b.icon===5||b.icon==='s11'||b.icon==='s13'?b.age*8:b.mail?.16*sin(t*4+b.phase):b.chick?.2*sin(t*22):sin(t*7+b.age)*.2
  const ghost=b.fake?.24+.12*sin(t*31+b.x*5):b.wait>0&&!b.mail?.62+.3*sin(t*26):1
  // The red team runs, and jumps when it gets there.
  const key=b.agent?near<1.9?'red2':'red'+floor(b.age*9)%2:b.icon
  const o=put(b,key,b.y+(b.agent?.07*abs(sin(b.age*14)):returnable||b.lob?0:.05*sin(b.age*8)),diameter,{rot:b.agent?.09*sin(b.age*14):spin,ground:true,ring:tone,alpha:ghost})
  o.s.renderOrder=3
  o.sh.position.y=ground+.02;o.ring.position.y=ground+.028
  o.sh.scale.set(.46+diameter*.5,.34+diameter*.3,1)
  o.ring.material.color.setHex(tone);o.ring.visible=!b.lob&&!b.fake
  o.ring.scale.setScalar((.4+diameter*.55)*(1+.09*sin(t*9)))
  // Its own light on the floor, wider the higher it flies.
  if(!o.pool){o.pool=flat(o,maps.halo,tone,.4);o.pool.material.blending=T.AdditiveBlending;o.pool.renderOrder=1}
  const up=max(0,b.y-ground)
  o.pool.visible=!b.fake;o.pool.material.color.setHex(tone);o.pool.position.y=ground+.024
  o.pool.scale.setScalar(1.1+diameter+up*.7);o.pool.material.opacity=.5/(1+up*.8)
  if(b.flash>0)o.s.material.color.setRGB(3,2.4,2.4)
  else if(b.fake)o.s.material.color.setHex(0xb79bff)
  if(!o.glow){
   o.glow=billboard(o,maps.fire);o.glow.renderOrder=2
   o.glow.material.blending=T.AdditiveBlending
   o.streak=new T.Mesh(shape('cone',()=>new T.ConeGeometry(1,1,7).rotateX(-PI/2)),film({blending:T.AdditiveBlending,opacity:.62}))
   o.add(o.streak)
  }
  o.glow.visible=!b.fake;o.glow.material.color.setHex(tone)
  o.glow.material.opacity=b.mail?.4:.72;o.glow.position.y=o.s.position.y
  o.glow.scale.setScalar(diameter*(returnable?2.1:1.65))
  const v=Math.hypot(b.vx,b.vz)
  o.streak.visible=!b.fake&&!b.lob&&v>1.2
  if(o.streak.visible){
   const cone=o.streak,len=min(b.mail&&b.mail!=='urgent'?.5:1.35,b.age*5,v*.17),yaw=Math.atan2(b.vx,b.vz),wide=.1+diameter*.17
   cone.scale.set(wide,wide,len);cone.material.color.setHex(tone)
   cone.rotation.y=yaw;cone.position.set(-sin(yaw)*len*.55,b.y,-cos(yaw)*len*.55)
  }
  // Pips over anything that takes more than one hit.
  if(b.full>1){
   if(!o.bar){o.bar=new T.Mesh(shape('bar',()=>new T.PlaneGeometry(1,.09)),film({color:0xffe14c}));o.add(o.bar);o.bar.renderOrder=4}
   o.bar.visible=b.hp<b.full;o.bar.quaternion.copy(cam.quaternion)
   o.bar.position.y=b.y+diameter*.62;o.bar.scale.x=.9*diameter*max(.05,b.hp/b.full)
  }
 }
 for(const r of g.rockets){
  if(r.dog){
   const left=(r.vx*cos(p.a)+r.vz*sin(p.a))<0
   const o=put(r,'run-jesse'+(floor(t*17)%8)+(left?'L':''),r.y+.5,1.25,{ground:true})
   o.sh.position.y=floorAt(g.room,r.x,r.z,0,r.y+.1)+.02;o.s.renderOrder=3
   continue
  }
  const o=put(r,'s10',r.y,.5*min(1,.5+r.age*3),{rot:r.spin+r.age*11,ground:true})
  o.sh.position.y=floorAt(g.room,r.x,r.z,0,r.y)+.02;o.s.renderOrder=3
  if(!o.streak){
   o.streak=new T.Mesh(shape('jet',()=>new T.ConeGeometry(.15,1,8).rotateX(-PI/2)),film({color:0xffb53c,blending:T.AdditiveBlending,opacity:.7}))
   o.add(o.streak)
  }
  const yaw=Math.atan2(r.vx,r.vz),len=min(1.7,r.age*9),flat=Math.hypot(r.vx,r.vz)
  o.streak.scale.z=len;o.streak.rotation.set(-Math.atan2(r.vy,flat),yaw,0,'YXZ')
  o.streak.position.set(-sin(yaw)*len*.5,r.y,-cos(yaw)*len*.5)
 }
 for(let b of g.fx){
  let k=b.ttl/b.life,alpha=min(1,k*2)
  if(b.mote)clouds.add(b)
  else if(b.impact){danger(b,k,true)}else if(b.star){
   const star=put(b,'spark',b.y,b.size*(.4+sin(PI*k)),{alpha,rot:k*.56,color:b.crit?0xffcc52:0xfff4c1})
   star.s.renderOrder=4
  }else if(b.shock){
   let shock=rendered.get(b)
   if(!shock){
    shock=new T.Group()
    for(let i=0;i<2;i++){
     const wave=flat(shock,maps.ring,i?0xffbe35:0xffefe2,1)
     wave.material.blending=T.AdditiveBlending
    }
    scene.add(shock);rendered.set(b,shock);shock.position.set(b.x,b.y||0,b.z)
   }
   for(const [i,wave] of shock.children.entries()){
    wave.position.y=.12+.38*k*(1+i)
    wave.scale.setScalar((1-.8*k**2)*(i?4.65:5.21)*(b.small?b.small/2.1:1))
    wave.material.opacity=alpha
   }
   wanted.add(b)
  }else if(b.chip){
   let mesh=rendered.get(b)
   if(!mesh){
    const geo=new T.BoxGeometry(.155,.19,.12)
    for(let i=0;i<geo.attributes.uv.count;i++){
     const uv=geo.attributes.uv
     uv.setXY(i,uv.getX(i)*.29+abs(b.vx%1)*.67,uv.getY(i)*.3+abs(b.vy%1)*.7)
    }
    if(!maps.debris){maps.debris=mat({map:maps['case'+g.level]});maps.debris.kept=true}
    mesh=new T.Mesh(geo,maps.debris)
    scene.add(mesh);rendered.set(b,mesh)
   }
   wanted.add(b);mesh.position.set(b.x,b.y,b.z);mesh.scale.setScalar(alpha)
   mesh.rotation.set(k*13,b.vy*6,k*9)
  }else if(b.sweater){
   // Black wool against a dark room: overexpose it and hang a light behind.
   const o=put(b,'sweater',b.y,b.size,{alpha:min(1,k*4),rot:.5*sin((1-k)*9)})
   if(!o.glow){o.glow=billboard(o,maps.halo);o.glow.material.blending=T.AdditiveBlending;o.glow.material.color.setHex(0xffb93a);o.glow.renderOrder=3;o.s.renderOrder=4}
   o.s.material.color.setRGB(2.5,2.4,3);o.glow.position.y=b.y;o.glow.scale.setScalar(b.size*1.5);o.glow.material.opacity=min(.8,k*3)
  }else if(b.cape){
   const o=put(b,'cape'+floor(t*12)%8,b.y,b.size*(1.5-.5*k),{rot:.6*sin((1-k)*8)})
   o.s.renderOrder=4;o.s.material.color.setRGB(1.5,1.3,1.2)
  }else if(b.can){
   put(b,b.icon,b.y,b.size,{alpha:min(1,k*5),rot:b.rot,ground:true})
  }else if(b.splat){
   let o=rendered.get(b)
   if(!o){o=new T.Group();scene.add(o);rendered.set(b,o);o.map=flat(o,maps.can4,white,1);o.map.rotation.z=b.x*9;o.position.set(b.x,(b.y||0)+.05,b.z)}
   wanted.add(b);o.map.scale.setScalar(b.size*(1.05-.55*k**5));o.map.material.opacity=min(.92,k*1.7)
  }else if(b.sheet){
   put(b,'sheet',b.y,.36,{alpha:min(1,k*3),rot:b.vx*5+b.ttl*9}).s.scale.x*=.74
  }else if(b.word){
   let o=put(b,'ring',b.y,b.size,{alpha,rot:.12})
   o.s.material.map=comic(b.word);o.s.scale.y*=.34;o.s.renderOrder=4
  }else if(b.line){
   let node=rendered.get(b)
   if(!node){
    node=new T.Group();scene.add(node);rendered.set(b,node)
    const ray=new T.Mesh(shape('box',()=>new T.BoxGeometry()),film({color:b.color}));ray.scale.z=b.len;node.add(ray);node.position.copy(b.pos);node.lookAt(b.target)
   }
   node.children[0].material.opacity=alpha;node.children[0].scale.x=node.children[0].scale.y=b.width*(.3+k*.7);wanted.add(b)
  }else put(b,b.icon??'fire',b.y,b.size*(.55+.45*k),{color:b.color,alpha,rot:b.ttl*9})
 }
 clouds.end()
 for(const [o,node]of rendered)if(!wanted.has(o)){remove(node);rendered.delete(o)}
 shineOn(g)
 // Dust goes in front of, or behind, everybody in the room.
 air.sync(t,cam,depth=>{
  const all=[{far:depth(origin),size:9}]
  for(const {s,position:o} of rendered.values())if(s?.isSprite&&s.visible)all.push({far:depth({x:o.x+s.position.x,y:o.y+s.position.y,z:o.z+s.position.z}),size:s.scale.y})
  return all
 })
 renderer.render(scene,cam)
 if(!approach)viewWeapon(renderer,g,cam.aspect)
 lens(renderer,look(g,onScreen));hold()
}
const abs=Math.abs
export function trace(g,x,y,z,color,bolt=false){
 const ttl=bolt?.135:g.gun?.079:.058,width=bolt?.061:g.gun?.019:.013
 let {p}=g,src=new T.Vector3(p.x+sin(p.a)*.44+cos(p.a)*.064,p.y+.77+p.pitch*.43,p.z-cos(p.a)*.44+sin(p.a)*.064),target=new T.Vector3(x,y,z)
 g.fx.push({line:true,width,target,pos:src.clone().lerp(target,.5),len:src.distanceTo(target),color,ttl,life:ttl})
}
