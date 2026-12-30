import * as T from 'three'
// None of this changes the picture. Making a material costs far more than
// drawing with one, so used ones go on a shelf and come back as good as new.
const shelves=new Map(),kept=new Map()
function lease(key,make,look){
 let shelf=shelves.get(key)
 if(!shelf)shelves.set(key,shelf=[])
 const m=shelf.pop()||make()
 m.shelf=shelf;m.resting=false
 m.map=look.map||null;m.color.set(look.color??0xffffff);m.opacity=look.opacity??1;m.blending=look.blending??T.NormalBlending
 return m
}
// See-through paint for flat things and boxes. Both sides go in one pass: by
// default they are drawn twice, which only matters for shapes with an inside.
export const film=(look={})=>{
 const side=look.side??T.FrontSide
 return lease('film'+side+!!look.map,()=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,side,forceSinglePass:side===T.DoubleSide}),look)
}
// The same for anything that always faces you.
export const veil=(look={})=>{
 const m=lease('veil'+!!look.map+(look.alphaTest>0),()=>new T.SpriteMaterial({transparent:true,depthWrite:false}),look)
 m.alphaTest=look.alphaTest||0;m.rotation=0;return m
}
// One copy of every shape that never changes.
export function shape(key,make){
 let s=kept.get(key)
 if(!s){kept.set(key,s=make());s.kept=true}
 return s
}
export const quad=()=>shape('quad',()=>new T.PlaneGeometry(1,1))
export function scrap(o){
 o.traverse(m=>{
  const k=m.material
  if(k?.map?.twin)k.map.dispose()
  if(k?.shelf){
   if(!k.resting){k.resting=true;k.map=null;k.shelf.push(k)}
  }else if(!k?.kept)k?.dispose()
  if(!m.isSprite&&m.geometry&&!m.geometry.kept)m.geometry.dispose()
 })
}
// One of everything a fight can throw at you, so that nothing has to be
// compiled in the frame where it first explodes.
export function samples(){
 const all=new T.Group(),map=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1),box=new T.BoxGeometry()
 map.needsUpdate=true
 for(const blending of [T.NormalBlending,T.AdditiveBlending])for(const depthWrite of [false,true]){
  for(const alphaTest of [0,.045])for(const depthTest of [false,true])all.add(new T.Sprite(new T.SpriteMaterial({map,transparent:true,alphaTest,blending,depthWrite,depthTest})))
  for(const side of [T.FrontSide,T.DoubleSide])for(const m of [null,map])for(const depthTest of [false,true])
   all.add(new T.Mesh(box,new T.MeshBasicMaterial({map:m,transparent:true,side,blending,depthWrite,depthTest,forceSinglePass:true})))
 }
 for(const side of [T.FrontSide,T.DoubleSide])for(const m of [null,map])all.add(new T.Mesh(box,new T.MeshBasicMaterial({map:m,side})))
 // Flight paths and tennis rackets are shapes without normals, which is yet another shader.
 const bare=new T.BoxGeometry();bare.deleteAttribute('normal')
 for(const m of [null,map])for(const blending of [T.NormalBlending,T.AdditiveBlending])all.add(new T.Mesh(bare,new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,blending,side:T.DoubleSide,forceSinglePass:true})))
 all.children.forEach(o=>{o.frustumCulled=false;o.scale.setScalar(.01)})
 return all
}
