import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {names} from './lore.js'
const {min,max,cos,sin,floor,PI}=Math
const H=1.38,white=0xffffff
const loader=new T.TextureLoader(),maps={},rendered=new Map(),labels=new Map()
let scene,renderer,cam,surface=[],materials=[],textures=[],batches,shadows,playerLight
const img=name=>'assets/'+name+'.webp'
function normal(t){t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=2;t.needsUpdate=true;return t}
function canvas(w,h,fn){
 const el=document.createElement('canvas');el.width=w;el.height=h
 fn(el.getContext('2d'),w,h)
 const tex=normal(new T.CanvasTexture(el));textures.push(tex);return tex
}
function sub(t,x,y,w,h){
 const copy=t.clone();copy.repeat.set(w,h);copy.offset.set(x,1-y-h);return normal(copy)
}
async function texture(name){
 for(let attempt=0;attempt<3;attempt++){
  try{return await loader.loadAsync(img(name))}
  catch(error){if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)))}
 }
}
export const ready=Promise.all([...names,'jesse','invite','toastbot','monitor','copier','loot','walls'].map(async n=>{
 const t=normal(await texture(n))
 if(names.includes(n)||n==='jesse')for(let i=0;i<6;i++)maps[n+i]=sub(t,(i%3)/3+.001,floor(i/3)*.5+.001,1/3-.002,.498)
 else if(n==='loot')for(let i=0;i<16;i++)maps[i]=sub(t,i%4*.25+.002,floor(i/4)*.25+.002,.246,.246)
 else if(n==='walls')for(let i=0;i<9;i++)maps['wall'+i]=sub(t,i%3/3+.004,floor(i/3)/3+.004,1/3-.008,1/3-.008)
 else maps[n]=t
})).then(()=>true).catch(()=>false)
function mat(opts){
 const m=new T.MeshBasicMaterial(opts);materials.push(m);return m
}
function batch(m,geo,x,y,z,angle=0){
 geo.rotateY(angle);geo.translate(x,y,z)
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(geo)
}
function block(m,x,y,z,w,h,d){
 batch(m,new T.BoxGeometry(w,h,d),x,y,z)
}
function place(m,x,y,z,w,h,a){
 batch(m,new T.PlaneGeometry(w,h),x,y,z,a)
}
function sign(txt,color){
 let [big,small]=txt.split('|')
 return mat({map:canvas(512,178,c=>{
  c.fillStyle='#060e22';c.fillRect(0,0,512,178)
  c.fillStyle=color;c.fillRect(0,0,12,178);c.fillRect(26,110,459,4)
  c.fillStyle='#fff3dc';c.font='74px Impactful';c.fillText(big,27,92,460)
  c.fillStyle=color;c.font='33px Display';c.fillText(small,28,155,452)
 })})
}
function build(g){
 const {map,level:l}=g,theme=g.data.color,signs=g.data.signs.map(s=>sign(s,theme))
 const end=sign(l===3?'DOG OPS|DINNER SERVICE':'LIFT 0'+(l+2)+'|CLEAR THE FLOOR TO ENTER','#63fcba')
 const walls=Array.from({length:9},(_,i)=>[1,.78,.59].map(b=>mat({map:maps['wall'+i],color:new T.Color(b,b,b)})))
 const W=map[0].length,D=map.length,roof=l===2
 const floorMap=canvas(256,256,(c,w)=>{
   c.fillStyle=['#293e55','#694636','#644033','#383953'][l];c.fillRect(0,0,w,w)
   let wood=l===1||roof
   for(let i=0;i<6800;i++){
     c.fillStyle=i%2?'#c5dcff0b':'#0002111f';c.fillRect(Math.random()*w,Math.random()*w,wood?22:2,1)
   }
   for(let i=0;i<256;i+=wood?32:128){
    c.fillStyle='#02092055';c.fillRect(0,i,w,2);if(!wood)c.fillRect(i,0,2,w);else c.fillRect(i*3%256,i,2,32)
    c.fillStyle='#b6cfff22';c.fillRect(0,i+2,w,1)
   }
   const a=c.createRadialGradient(128,128,0,128,128,175);a.addColorStop(0,theme+'26');a.addColorStop(1,'#01071c55');c.fillStyle=a;c.fillRect(0,0,w,w)
 })
 const ceilMap=canvas(256,256,(c,w)=>{
   c.fillStyle='#0c1527';c.fillRect(0,0,w,w)
   c.lineWidth=4;c.strokeStyle='#162338';for(let x=0;x<256;x+=64)for(let y=0;y<256;y+=128)c.strokeRect(x,y,64,128)
   c.fillStyle='#325266';c.fillRect(110,45,36,166)
   c.fillStyle='#a4eeff';for(let i of [116,132])c.fillRect(i,52,8,152)
   const a=c.createRadialGradient(128,128,0,128,128,130);a.addColorStop(0,'#98f6ff66');a.addColorStop(1,'#2288ff00');c.fillStyle=a;c.fillRect(0,0,w,w)
 })
 for(const [t,y,r] of [[floorMap,0,-1],[ceilMap,H,1]]){
  if(y&&roof)continue
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(W/(y?2.15:1.4),D/(y?2:1.4))
  batch(mat({map:t}),new T.PlaneGeometry(W,D).rotateX(r*PI/2),W/2,y,D/2)
 }
 if(roof){
  const sky=canvas(3072,640,(c,w,h)=>{
    let a=c.createLinearGradient(0,0,0,h)
    for(let [t,k] of [[0,'#141750'],[.16,'#624884'],[.33,'#fa7161'],[.41,'#ffc363'],[.48,'#cb5465'],[.56,'#432c5a'],[1,'#1a1535']])a.addColorStop(t,k)
    c.fillStyle=a;c.fillRect(0,0,w,h)
    c.fillStyle='#ffe97e';c.beginPath();c.arc(535,225,46,0,2*PI);c.fill()
    for(let i=0;i<200;i++){
      c.fillStyle='#ffbea936';c.fillRect(Math.random()*w,90+Math.random()*175,30+Math.random()*100,1+Math.random()*3)
    }
    for(let layer=0;layer<3;layer++){
      for(let x=0;x<w;){
       let width=10+floor(Math.random()*23)+layer*4,y=295+layer*38-floor(Math.pow(Math.random(),2)*108)
       c.fillStyle=['#9e4566','#573052','#231d42'][layer];c.fillRect(x,y,width,400)
       c.fillRect(x+width*.3,y-6,width*.45,12)
       if(y<260)c.fillRect(x+width*.45,y-26,2,26)
       c.fillStyle=['#ffa675','#e98879','#e4b18b'][layer]
       for(let yy=y+5;yy<390;yy+=7)for(let xx=x+3;xx<x+width-2;xx+=5)if(Math.random()<.35)c.fillRect(xx,yy,2,3)
       x+=width+1
      }
    }
  })
  batch(mat({map:sky,side:T.BackSide,fog:false}),new T.CylinderGeometry(31,31,40,96,1,true),W/2,0,D/2)
  batch(mat({color:0x141750,side:T.BackSide,fog:false}),new T.SphereGeometry(42,16,16),W/2,0,D/2)
 }
 const steel=mat({color:0x142237}),trim=mat({color:0x31425a}),wood=mat({color:0xac7350}),edge=mat({color:theme}),glow=mat({color:0x74e9fa}),glass=mat({color:0x0d172e})
 const screen=mat({map:canvas(128,72,c=>{c.fillStyle='#05213f';c.fillRect(0,0,128,72);c.font='13px Code';c.fillStyle='#5df6cd';c.fillText('> build',6,19);c.fillStyle='#ff795c';c.fillText('LIMIT 429',6,40);c.fillRect(6,54,108,6)})})
 let signN=0
 const plant=mat({map:maps[15],alphaTest:.5,side:T.DoubleSide})
 for(let z=0;z<D;z++)for(let x=0;x<W;x++){
  let char=map[z][x],u=x+.5,v=z+.5
  if(char==='#'||char==='X'){
   for(let [dx,dz,rot] of [[1,0,PI/2],[0,1,0],[-1,0,-PI/2],[0,-1,PI]]){
    if(!map[z+dz]?.[x+dx]||'#X'.includes(map[z+dz][x+dx]))continue
    let n=(x*23+z*17+abs(dx)*2)%9,outer=x===0||z===0||x===W-1||z===D-1
    let i=outer?(n%4!==0?3:[2,4,3,5][l]):[[6,6,1,1,0,2,1,5,8],[4,4,4,2,1,0,6,2,8],[2,4,4,2,8,1,2,4,0],[5,8,1,5,1,8,5,6,2]][l][n]
    if(char==='X')i=7
    let a=u+dx*.5,b=v+dz*.5
    if(roof&&outer&&char!=='X'){
      block(steel,a,.145,b,dx?.07:1,.29,dz?.07:1)
      block(edge,a,.29,b,dx?.088:1,.017,dz?.088:1)
      continue
    }
    if(!roof&&outer&&i===3&&(x+z)%2===0)i=2
    place(walls[i][char==='X'?0:dx!==0?1:0],a,H/2,b,1,H,rot)
    if(char==='X'||(n%3===0&&i!==3)||(!outer&&n===5)){
      place(char==='X'?end:signs[signN++%6],a+dx*.012,char==='X'?1.215:.91,b+dz*.012,.87,.295,rot)
    }
    if(i!==3&&i!==7)place(n%2?edge:trim,a+dx*.003,.055,b+dz*.003,1,.021,rot)
    if(roof)block(steel,a,.02,b,dx?.055:1,.04,dz?.055:1)
   }
  }else if(char==='t'){
    block(steel,u,.145,v,.8,.29,.44);block(wood,u,.31,v,.97,.05,.68);block(trim,u,.345,v+.15,.34,.015,.12)
    block(steel,u,.46,v-.07,.04,.25,.04);block(steel,u,.59,v-.07,.49,.30,.036)
    place(screen,u,.59,v-.048,.45,.255,0);place(glass,u,.59,v-.09,.46,.27,PI)
    block(edge,u,.289,v+.345,.91,.013,.013)
  }else if(char==='P'){
    place(plant,u,.407,v,.68,.82,.67);place(plant,u,.407,v,.68,.82,-.9)
  }else if(char==='B'){
    block(trim,u,.54,v,.72,1.08,.66);block(glow,u,.7,v,.735,.06,.675)
  }
 }
 function abs(a){return Math.abs(a)}
 for(const [m,geos] of batches){
  let geom=mergeGeometries(geos),mesh=new T.Mesh(geom,m);scene.add(mesh);surface.push(geom);for(let gm of geos)gm.dispose()
 }
 batches.clear()
}

export function setup(g){
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas:document.querySelector('#world'),antialias:false,alpha:false,powerPreference:'high-performance'})
  renderer.setPixelRatio(1)
 }
 disposeScene()
 scene=new T.Scene()
 const fog=[0x142b46,0x342033,0x834237,0x1e1535][g.level]
 scene.background=new T.Color(fog);scene.fog=new T.FogExp2(fog,.071)
 cam=new T.PerspectiveCamera(67,1,.025,65);cam.rotation.order='YXZ'
 resize()
 batches=new Map();build(g)
 shadows=canvas(64,64,c=>{let a=c.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#000118ed');a.addColorStop(1,'#00011800');c.fillStyle=a;c.fillRect(0,0,64,64)})
 maps.fire=canvas(64,64,c=>{let a=c.createRadialGradient(32,32,2,32,32,31);a.addColorStop(0,'#ffffff');a.addColorStop(.34,'#ffff9e');a.addColorStop(.48,'#ff4d13');a.addColorStop(1,'#ea0a0000');c.fillStyle=a;c.fillRect(0,0,64,64)})
 maps.ring=canvas(128,128,c=>{c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(64,64,56,0,2*PI);c.stroke()})
}
function disposeScene(){
 if(!scene)return
 for(let o of rendered.values())remove(o)
 rendered.clear();labels.clear()
 for(let a of [textures,materials,surface]){for(let i of a)i.dispose();a.length=0}
 scene.clear()
}
export function resize(){
 if(!renderer)return
 let ratio=innerWidth/innerHeight
 let h=min(810,Math.round(innerHeight*min(1.5,devicePixelRatio)))
 renderer.setSize(Math.round(h*ratio),h,false);cam.aspect=ratio
 cam.fov=max(58,min(90,68*Math.pow(1.62/ratio,.5)));cam.updateProjectionMatrix()
}
window.addEventListener('resize',resize)
function remove(o){
 for(let m of o.children){m.material.dispose();if(!m.isSprite)m.geometry.dispose()}
 scene.remove(o)
}
function billboard(group,map){
 let s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,alphaTest:.045}));group.add(s);return s
}
function flat(group,t,color,alpha){
 const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,transparent:true,opacity:alpha,depthWrite:false,color}))
 s.rotation.x=-PI/2;group.add(s);return s
}
function tag(txt,friendly){
 const id=txt+friendly
 if(!labels.has(id))labels.set(id,canvas(384,68,c=>{c.fillStyle='#060b1bf2';c.fillRect(0,0,384,68);c.fillStyle=friendly?'#ffde50':'#ff6048';c.fillRect(0,0,8,68);c.textAlign='center';c.font='49px Display';c.fillText(txt.toUpperCase(),192,51,357)}))
 return labels.get(id)
}
export function render(g){
 let {p,time:t}=g
 let shake=g.shake*(Math.random()-.5)
 cam.position.set(p.x,.555+sin(g.bob*2)*.012*g.walk+shake*.3,p.z)
 cam.rotation.set(p.pitch+g.recoil*.019+shake*.21,-p.a,shake*.4+g.roll,'YXZ')
 let wanted=new Set()
 function put(obj,key,y,size,options={}){
   let o=rendered.get(obj)
   if(!o){
    o=new T.Group();rendered.set(obj,o);scene.add(o)
    o.s=billboard(o,maps[key])
    if(options.ground)o.sh=flat(o,shadows,white,.78)
    if(options.ring)o.ring=flat(o,maps.ring,options.ring,.95)
    if(options.name)o.label=billboard(o,tag(options.name,!!options.good))
   }
   wanted.add(obj);o.position.set(obj.x,0,obj.z)
   o.s.position.y=y;o.s.scale.setScalar(size);o.s.material.map=maps[key];o.s.material.rotation=options.rot||0
   if(o.sh){o.sh.position.y=.007;o.sh.scale.set(size*.84,size*.52,1)}
   if(o.label){o.label.position.y=y+.53*size+.035;o.label.scale.set(min(size*1.14,.84),min(size*1.14,.84)*.177,1)}
   if(o.ring){o.ring.position.y=.014;o.ring.scale.setScalar(size*(1+.06*sin(t*6)))}
   o.s.material.color.set(options.color||white)
   o.s.material.opacity=options.alpha??1
   return o
 }
 for(let e of g.enemies){
  const boss=e.boss,copy=boss&&e.type!=='copier',floating=e.type==='invite'||e.type==='monitor'
  const size=copy?1.01:boss?1.28:floating?.62:.56
  const rise=floating?.55+.07*sin(t*5+e.id):size*.5+.018*abs(sin(t*9+e.id))
  let frame=e.type==='gal'?floor(t*9)%6:e.anim>0?min(5,floor((1.05-e.anim)*6)):floor((t+e.id)*1.6)%2
  let model=put(e,copy?e.type+frame:e.type,rise,size,{ground:true,name:boss?e.type+' // COPY':'',ring:boss?0xff4934:null,rot:floating?.12*sin(t*6+e.id):0,color:e.hit>0?0xff6030:g.freeze>0?0x46d6ff:e.wind>0?0xffb360:white})
  if(boss&&e.type==='copier')model.label.visible=false
  if(e.wind>0)model.s.scale.multiplyScalar(1.13)
 }
 for(let b of g.shots)put(b,b.icon??'fire',b.y,b.size||.19,{rot:t*5,color:b.reflected?0x57ffff:white})
 for(let i of g.items){
   const goal=i.kind==='goal'
   put(i,i.icon,.32+.05*sin(t*3+i.x),goal?.49:.31,{ground:true,ring:goal?0xffd137:0x43eacc,name:goal?i.title:'',good:true})
 }
 for(let b of g.fx){
  let k=b.ttl/b.life,alpha=min(1,k*2)
  if(b.line){
   let node=rendered.get(b)
   if(!node){
    node=new T.Group();scene.add(node);rendered.set(b,node)
    let ray=new T.Mesh(new T.BoxGeometry(.011,.011,b.len),new T.MeshBasicMaterial({color:b.color,transparent:true,depthWrite:false}));node.add(ray);node.position.copy(b.pos);node.lookAt(b.target)
   }
   node.children[0].material.opacity=alpha;wanted.add(b)
  }else put(b,b.icon??'fire',b.y,b.size*(.55+.45*k),{color:b.color,alpha,rot:b.ttl*9})
 }
 for(const [o,node]of rendered)if(!wanted.has(o)){remove(node);rendered.delete(o)}
 renderer.render(scene,cam)
}
const abs=Math.abs
export function trace(g,x,y,z,color){
 let {p}=g,src=new T.Vector3(p.x+sin(p.a)*.3+cos(p.a)*.09,.46+p.pitch*.25,p.z-cos(p.a)*.3+sin(p.a)*.09),target=new T.Vector3(x,y,z)
 g.fx.push({line:true,target,pos:src.clone().lerp(target,.5),len:src.distanceTo(target),color,ttl:.066,life:.066})
}
