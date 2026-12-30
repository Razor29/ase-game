// Picture sheets are small to download and big to unpack. Unpacking one in the
// middle of a fight stops the game for a frame or two, so it happens ahead of
// time, away from the game, one sheet after the other.
const how={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}
const sheets=new Map()
export const file=name=>'assets/'+name+'.webp'
export function shelve(name,texture){sheets.set(name,{name,texture,parts:[texture]})}
// Remember who borrows from a sheet, to be able to put it away again.
export function borrow(texture,copy){
 for(const s of sheets.values())if(s.texture===texture)s.parts.push(copy)
 return copy
}
// Another cut of the same picture. Plain clone() marks the picture as changed,
// and then all of it travels to the graphics card again.
export function twin(texture){
 const {source}=texture,{version}=source,copy=texture.clone()
 source.version=version;copy.twin=true
 return copy
}
const extras={gal:['callgal','reserve','stampgal','miluim'],elad:['fling','planet'],daniel:['band'],yehuda:[],tal:['cola','cans','cooler'],yariv:['heel','crutch','jesse','run-jesse','planet'],amir:['cans','planet','red','cape']}
const entrances={sean:['ev','rides'],tal:['rides','cans'],daniel:['bike'],gal:['rides','callgal','reserve']}
const pairs=['gal','reserve','elad','daniel','michael','sean','yehuda','tal','yaron','yariv','amir']
const hurt=id=>'recoil'+'ABCDEF'[Math.floor(pairs.indexOf(id)/2)]
// Everything a fight is going to show, in the order it is likely to show it.
export function packing({wall:n,foes,arrival}){
 const room=n===7?['room09']:n===9?['arena3','case9']:['arena'+Math.floor(n/3),'side'+Math.floor(n/3),'cases',...n===4?['amp']:[],...n===1?['planet']:[]]
 const list=[...room,'loot','gags',...foes,...arrival?['sets','doors',...foes.flatMap(id=>entrances[id]||[])]:[],
  'shots','tlv',...foes.flatMap(id=>['act-'+id,...extras[id]||[],'run-'+id,...id==='yariv'?[]:[hurt(id)]]),...foes.includes('gal')?[hurt('reserve')]:[],'sasson']
 return [...new Set(list)].filter(name=>sheets.has(name))
}
// Browsers disagree about the small print of createImageBitmap. Send the same
// four pixels both ways, and only use it when they arrive the same.
let trusted
function trust(){
 return trusted??=(async()=>{
  try{
   const c=document.createElement('canvas'),d=c.getContext('2d');c.width=c.height=2
   d.putImageData(new ImageData(new Uint8ClampedArray([250,10,60,255,20,200,90,128,90,30,240,255,240,220,30,64]),2,2),0,0)
   const blob=await new Promise(done=>c.toBlob(done)),url=URL.createObjectURL(blob),image=new Image();image.src=url;await image.decode()
   const bitmap=await createImageBitmap(blob,how),gl=document.createElement('canvas').getContext('webgl2')
   gl.bindFramebuffer(gl.FRAMEBUFFER,gl.createFramebuffer())
   const read=(source,flip)=>{
    const px=new Uint8Array(16);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,flip);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,flip?gl.NONE:gl.BROWSER_DEFAULT_WEBGL)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,source)
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,gl.getParameter(gl.TEXTURE_BINDING_2D),0)
    gl.readPixels(0,0,2,2,gl.RGBA,gl.UNSIGNED_BYTE,px);return px.join()
   }
   const same=read(image,true)===read(bitmap,false)
   bitmap.close();URL.revokeObjectURL(url);gl.getExtension('WEBGL_lose_context')?.loseContext()
   return same
  }catch{return false}
 })()
}
let turn=0
const there=(renderer,s)=>s.parts.some(p=>renderer.properties.get(p).__webglTexture)
// Bring in what this fight needs and put away what it does not.
export async function stock(renderer,names){
 const mine=++turn
 for(const s of sheets.values())if(!names.includes(s.name))for(const p of s.parts)p.dispose()
 for(const name of names){
  const s=sheets.get(name)
  if(!s||there(renderer,s))continue
  let bitmap
  if(await trust())try{bitmap=await createImageBitmap(await (await fetch(file(name),{cache:'force-cache'})).blob(),how)}catch{}
  if(mine!==turn)return bitmap?.close()
  if(!there(renderer,s)){
   const {source}=s.texture,picture=source.data
   if(bitmap?.width===picture.width&&bitmap.height===picture.height)source.data=bitmap
   try{renderer.initTexture(s.texture)}finally{source.data=picture}
  }
  bitmap?.close()
  await new Promise(done=>setTimeout(done))
 }
}
