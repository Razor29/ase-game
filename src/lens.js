import * as T from 'three'
// The camera itself. Bright things glow, explosions bend the picture, a hit
// splits the colours, and the lights go down for a knockout. The room is
// drawn exactly as before; this happens to the finished frame.
const {min,max,round}=Math
const square='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
const pass=(uniforms,fragmentShader)=>new T.ShaderMaterial({uniforms,vertexShader:square,fragmentShader,depthTest:false,depthWrite:false})
const box=()=>new T.WebGLRenderTarget(4,4,{depthBuffer:false})
let rig,off=false,slow=0,last=0
function build(){
 const u=v=>({value:v})
 const bright=pass({map:u(null),px:u(new T.Vector2())},`varying vec2 v;uniform sampler2D map;uniform vec2 px;
 vec3 take(vec2 o){vec3 c=texture2D(map,v+o*px).rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));
  // Neon glows. White paper mostly does not.
  return c*smoothstep(.72,1.,hi)*(.1+.9*smoothstep(.3,.85,hi-lo));}
 void main(){gl_FragColor=vec4((take(vec2(-1.,-1.))+take(vec2(1.,-1.))+take(vec2(-1.,1.))+take(vec2(1.,1.)))*.25,1.);}`)
 const blur=pass({map:u(null),step:u(new T.Vector2())},`varying vec2 v;uniform sampler2D map;uniform vec2 step;
 void main(){vec3 c=texture2D(map,v).rgb*.227;
  c+=(texture2D(map,v+step*1.385).rgb+texture2D(map,v-step*1.385).rgb)*.316;
  c+=(texture2D(map,v+step*3.231).rgb+texture2D(map,v-step*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`)
 const final=pass({map:u(null),near:u(null),far:u(null),glow:u(1),aspect:u(1),wave:u(new T.Vector4()),split:u(0),spot:u(new T.Vector4()),edge:u(new T.Vector4())},`varying vec2 v;
 uniform sampler2D map,near,far;uniform float glow,aspect,split;uniform vec4 wave,spot,edge;
 void main(){
  vec2 at=v,d=(v-wave.xy)*vec2(aspect,1.);float r=length(d),k=(r-wave.z)/.075;
  at-=d/max(r,.001)/vec2(aspect,1.)*wave.w*exp(-k*k);
  vec2 out2=(v-.5)*split*dot(v-.5,v-.5);
  // Three looks at the picture only while the colours are actually apart.
  vec3 c=texture2D(map,at).rgb;
  if(split!=0.){c.r=texture2D(map,at+out2).r;c.b=texture2D(map,at-out2).b;}
  // Lift the dark parts, leave the bright ones alone.
  vec3 g=(texture2D(near,at).rgb*.6+texture2D(far,at).rgb*.8)*glow;c+=g*(1.-.75*c);
  float rim=smoothstep(.34,.92,length((v-.5)*vec2(min(aspect,1.5),1.)));
  c*=1.-.3*rim;c+=edge.rgb*edge.a*rim;
  float s=smoothstep(spot.z,spot.z*2.5,length((v-spot.xy)*vec2(aspect,1.)));
  c*=1.-spot.w*s;
  gl_FragColor=vec4(c,1.);}`)
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2));mesh.frustumCulled=false
 const scene=new T.Scene();scene.add(mesh)
 rig={bright,blur,final,mesh,scene,eye:new T.Camera(),a:box(),b:box(),c:box(),d:box(),w:0,h:0,frame:null,size:new T.Vector2()}
}
function run(renderer,material,target){
 rig.mesh.material=material;renderer.setRenderTarget(target);renderer.render(rig.scene,rig.eye)
}
function fit(w,h){
 rig.w=w;rig.h=h;rig.frame?.dispose();rig.frame=new T.FramebufferTexture(w,h)
 rig.frame.minFilter=rig.frame.magFilter=T.LinearFilter
 for(const [k,n] of [['a',4],['b',4],['c',12],['d',12]])rig[k].setSize(max(2,round(w/n)),max(2,round(h/n)))
}
// Anything that cannot keep up goes back to the plain picture by itself.
function keepingUp(){
 const now=performance.now(),ms=now-last;last=now
 if(ms<120)slow=max(0,slow+(ms>24?1:-1.5))
 if(slow>110)off=true
 return !off
}
export const lensOff=()=>off
export function lens(renderer,look){
 if(!keepingUp())return
 if(!rig)build()
 const {size}=rig;renderer.getDrawingBufferSize(size)
 if(size.x!==rig.w||size.y!==rig.h)fit(size.x,size.y)
 const {bright,blur,final,a,b,c,d,frame}=rig,clear=renderer.autoClear
 renderer.copyFramebufferToTexture(frame)
 renderer.autoClear=false
 bright.uniforms.map.value=frame;bright.uniforms.px.value.set(1/size.x,1/size.y);run(renderer,bright,a)
 const smear=(from,to,x,y)=>{blur.uniforms.map.value=from.texture;blur.uniforms.step.value.set(x/from.width,y/from.height);run(renderer,blur,to)}
 smear(a,b,1,0);smear(b,a,0,1);smear(a,c,1,0);smear(c,d,1.4,0);smear(d,c,0,1.4)
 const u=final.uniforms
 u.map.value=frame;u.near.value=a.texture;u.far.value=c.texture;u.aspect.value=size.x/size.y
 u.glow.value=look.glow;u.split.value=look.split;u.wave.value.set(...look.wave);u.spot.value.set(...look.spot);u.edge.value.set(...look.edge)
 run(renderer,final,null);renderer.autoClear=clear
}
// What the lens should be doing right now.
const still=globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches
export function look(g,project){
 const e=g.boss,k=min(1,g.impact/.45),hurt=min(1,g.stinger/.49)
 const out={glow:.6+.4*k,split:0,wave:[.5,.5,9,0],spot:[.5,.5,9,0],edge:[1,.05,.12,0]}
 const boom=g.fx.findLast(b=>b.shock&&!b.small)
 if(boom&&!still){
  const at=project(boom.x,(boom.y||0)+.7,boom.z),t=1-boom.ttl/boom.life
  if(at){out.wave=[at.x,at.y,.05+t*.75/max(1,at.far*.16),.032*(1-t)**1.4/max(1,at.far*.2)];out.glow+=.5*(1-t)}
 }
 if(!still)out.split=.05*hurt**2+.09*k**2+.035*min(1,g.rush/.235)
 if(hurt)out.edge[3]=.38*hurt**1.5
 else if(g.hp>0&&g.hp<=g.maxHP*.25&&!g.result)out.edge[3]=still?.2:.16+.13*Math.sin(g.time*6.5)**8
 const a=g.arrival
 if(a&&!still)out.split=max(out.split,a.split||0)
 if(a?.dark>.01){
  const at=project(a.spot.x,a.spot.y,a.spot.z)
  if(at)out.spot=[at.x,at.y,a.spot.r,a.dark]
 }
 const fall=e.hp<=0&&g.result==='win'?min(1,(g.time-(e.downAt??g.time))*3):0
 if(fall||e.burnt>0){
  const at=project(e.x,e.y+.7,e.z)
  if(at)out.spot=[at.x,at.y,min(.6,1.5/at.far+.05),fall?.62*fall:.34*min(1,e.burnt*3)]
 }
 return out
}
