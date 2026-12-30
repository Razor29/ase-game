import * as T from 'three'
// The dust in the air: 88 small sprites that used to be 88 separate drawings.
// Same shader as a normal sprite, so they look the same. They are drawn in a
// few slices by distance, because dust behind somebody has to stay behind.
const vertexShader=`attribute vec4 mote;
uniform float time;uniform vec2 slice;uniform vec3 stretch;varying vec2 at;varying float see;
#include <common>
#include <fog_pars_vertex>
void main(){
 float i=mote.w;bool low=i<15.5;
 vec3 spot=vec3(mote.x,low?.25:mod(time*.26+i*.851,3.8),mote.y)*stretch;
 see=(.62+sin(i*7.+time*(low?3.:1.9))*.27)*(low?.36:.88);at=uv;
 vec4 mvPosition=viewMatrix*vec4(spot,1.);
 // Not in this slice: shrink to nothing.
 float far=-mvPosition.z,mine=far>=slice.x&&far<slice.y?1.:0.;
 mvPosition.xy+=position.xy*mote.z*stretch.xy*mine;
 gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`
const fragmentShader=`uniform sampler2D map;uniform vec3 diffuse;varying vec2 at;varying float see;
#include <common>
#include <fog_pars_fragment>
void main(){
 vec4 diffuseColor=vec4(diffuse,see)*texture2D(map,at);vec3 outgoingLight=diffuseColor.rgb;
 #include <opaque_fragment>
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`
const slices=8
let paints
// Where to cut the air: at everybody in it, the biggest ones if it is a crowd.
export function cuts(crowd,most=slices-1){
 const at=[...crowd].filter(o=>o.far>.05).sort((a,b)=>b.size-a.size).slice(0,most).map(o=>o.far).sort((a,b)=>a-b)
 return [0,...at,1e4]
}
export function motes(map,color,list,stretch){
 paints??=Array.from({length:slices},()=>new T.ShaderMaterial({
  uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{map:{value:null},diffuse:{value:new T.Color()},time:{value:0},slice:{value:new T.Vector2()},stretch:{value:new T.Vector3()}}]),
  vertexShader,fragmentShader,fog:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 const geometry=new T.InstancedBufferGeometry(),plane=new T.PlaneGeometry(1,1),group=new T.Group(),ahead=new T.Vector3()
 geometry.index=plane.index;geometry.setAttribute('position',plane.attributes.position);geometry.setAttribute('uv',plane.attributes.uv)
 geometry.setAttribute('mote',new T.InstancedBufferAttribute(new Float32Array(list.flatMap(([x,z,size],i)=>[x,z,size,i])),4))
 geometry.instanceCount=list.length
 for(const m of paints){
  const o=new T.Mesh(geometry,m),u=m.uniforms
  o.frustumCulled=false;group.add(o);u.map.value=map;u.diffuse.value.set(color);u.stretch.value.copy(stretch)
 }
 return {group,geometry,sync(t,cam,crowd){
  cam.getWorldDirection(ahead)
  const from=cam.position,at=cuts(crowd(p=>(p.x-from.x)*ahead.x+(p.y-from.y)*ahead.y+(p.z-from.z)*ahead.z))
  group.children.forEach((o,i)=>{
   o.visible=i<at.length-1
   if(!o.visible)return
   const u=o.material.uniforms;u.time.value=t;u.slice.value.set(at[i],at[i+1])
   // Only its place in the queue, just behind whoever is in front of it. The
   // shader knows where the dust itself is.
   o.position.copy(from).addScaledVector(ahead,at[i]+.002)
  })
 }}
}
