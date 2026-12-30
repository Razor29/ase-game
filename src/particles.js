import * as T from 'three'
// Everything small and bright, drawn from one picture: a layer behind the
// fighters and a layer in front. Each particle decides for itself how much it
// glows (add) and how much it covers.
const {sin,cos,PI,floor,min,max,hypot,atan2}=Math
const cell=192,cols=8,rows=5,most=420
const sheets={flame:0,blast:1,zap:2,dust:3}
const singles={glint:0,cloud:1,smoke:2,streak:3,pixel:4,ring:5,note:6,flare:7}
export function atlas(image){
 const el=document.createElement('canvas');el.width=cell*cols;el.height=cell*rows
 const c=el.getContext('2d');c.drawImage(image,0,0,cell*cols,cell*4)
 const draw=(i,fn)=>{c.save();c.translate(i*cell+cell/2,4.5*cell);c.beginPath();c.rect(-cell/2+2,-cell/2+2,cell-4,cell-4);c.clip();fn();c.restore()}
 const glow=(r,stops)=>{const g=c.createRadialGradient(0,0,0,0,0,r);stops.forEach(([k,s])=>g.addColorStop(k,s));c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)}
 draw(0,()=>glow(90,[[0,'#fff'],[.16,'#ffffffcc'],[.45,'#ffffff44'],[1,'#ffffff00']]))
 // Smoke is drawn small and blown up, so it has pixels like everything else.
 for(const k of [1,2])draw(k,()=>{
  const s=document.createElement('canvas');s.width=s.height=46;const q=s.getContext('2d')
  for(let i=0;i<22;i++){
   const a=i*2.4+k,r=2.9*Math.sqrt(i),d=9.4-i*.19
   q.fillStyle=i%3?'#ffffff40':k>1?'#c9c2dc55':'#ffffff55';q.beginPath();q.arc(23+cos(a)*r,23+sin(a)*r,d,0,2*PI);q.fill()
  }
  c.imageSmoothingEnabled=false;c.drawImage(s,-92,-92,184,184)
 })
 draw(3,()=>{const g=c.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#ffffff00');g.addColorStop(.75,'#fff');g.addColorStop(1,'#ffffffaa');c.fillStyle=g;c.beginPath();c.moveTo(-90,0);c.lineTo(66,-44);c.lineTo(90,0);c.lineTo(66,44);c.fill()})
 draw(4,()=>{c.fillStyle='#fff';c.fillRect(-88,-88,176,176)})
 draw(5,()=>{c.strokeStyle='#fff';c.lineWidth=13;c.beginPath();c.arc(0,0,78,0,2*PI);c.stroke()})
 draw(6,()=>{c.fillStyle='#fff';c.strokeStyle='#1c0b26';c.lineWidth=12;for(const f of ['stroke','fill']){c.beginPath();c.ellipse(-28,48,30,22,-.4,0,2*PI);c.rect(-6,-66,13,112);c.moveTo(7,-66);c.quadraticCurveTo(58,-48,40,4);c.quadraticCurveTo(38,-24,7,-30);c[f]()}})
 draw(7,()=>{glow(48,[[0,'#fff'],[1,'#ffffff00']]);c.fillStyle='#fff';for(let i=0;i<4;i++){c.rotate(PI/2);c.beginPath();c.moveTo(-9,0);c.lineTo(0,-91);c.lineTo(9,0);c.fill()}c.rotate(PI/4);for(let i=0;i<4;i++){c.rotate(PI/2);c.beginPath();c.moveTo(-6,0);c.lineTo(0,-44);c.lineTo(6,0);c.fill()}})
 const map=new T.CanvasTexture(el);map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 return map
}
function layer(map,order){
 const geo=new T.InstancedBufferGeometry(),plane=new T.PlaneGeometry(1,1)
 geo.index=plane.index;geo.setAttribute('position',plane.attributes.position);geo.setAttribute('uv',plane.attributes.uv)
 // All thirteen numbers of a particle side by side, so they travel in one trip.
 const data=new Float32Array(most*13),all=new T.InstancedInterleavedBuffer(data,13);all.setUsage(T.DynamicDrawUsage)
 for(const [name,n,from] of [['at',3,0],['how',4,3],['what',3,7],['tint',3,10]])geo.setAttribute(name,new T.InterleavedBufferAttribute(all,n,from))
 const mat=new T.ShaderMaterial({uniforms:{map:{value:map}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec3 at,what,tint;attribute vec4 how;varying vec2 u;varying vec4 c;varying float add;
  void main(){
   vec4 m=viewMatrix*vec4(at,1.);float s=sin(how.z),k=cos(how.z);vec2 p=position.xy*how.xy;
   m.xy+=vec2(p.x*k-p.y*s,p.x*s+p.y*k);gl_Position=projectionMatrix*m;
   u=vec2((what.x+uv.x*.98+.01)/${cols}.,1.-(what.y+1.-(uv.y*.98+.01))/${rows}.);
   // Nothing is allowed to fill your eye.
   c=vec4(tint,how.w*smoothstep(.2,1.1,-m.z));add=what.z;
  }`,
  fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;varying float add;
  void main(){vec4 t=texture2D(map,u);float a=t.a*c.a;if(a<.004)discard;gl_FragColor=vec4(t.rgb*c.rgb*a,a*(1.-add));}`})
 const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=order;mesh.visible=false
 return {mesh,geo,list:[],write(){
  const l=this.list,n=min(most,l.length);mesh.visible=n>0;geo.instanceCount=n
  if(!n)return
  l.sort((a,b)=>b.far-a.far)
  for(let i=0;i<n;i++){
   const b=l[i],k=i*13
   data[k]=b.x;data[k+1]=b.y;data[k+2]=b.z;data[k+3]=b.w;data[k+4]=b.h;data[k+5]=b.rot;data[k+6]=b.alpha;data[k+7]=b.col;data[k+8]=b.row;data[k+9]=b.add
   data[k+10]=(b.color>>16&255)/255*b.lit;data[k+11]=(b.color>>8&255)/255*b.lit;data[k+12]=(b.color&255)/255*b.lit
  }
  all.clearUpdateRanges();all.addUpdateRange(0,n*13);all.needsUpdate=true
  l.length=0
 }}
}
// The same two layers move from room to room.
let layers
export function particles(scene,map){
 const [back,front]=layers??=[layer(map,.5),layer(map,3.5)]
 for(const l of layers){l.list.length=0;l.mesh.visible=false;scene.add(l.mesh)}
 let eye={x:0,z:0,a:0},depth=99
 return {
  // Anything further away than the fighter goes behind the fighter.
  begin(p,e){eye=p;depth=e?hypot(e.x-p.x,e.z-p.z)+.02:99},
  add(b){
   if(b.wait>0)return
   const age=b.life?1-b.ttl/b.life:0,sheet=sheets[b.mote]
   let col,row=4,fade=1
   if(sheet!==undefined){
    row=sheet;const loops=b.mote==='flame'||b.mote==='zap'
    col=loops?floor((b.seed||0)+(b.clock??(b.life-b.ttl))*(b.fps||14))%8:min(7,floor(age*8))
    if(loops)fade=min(1,(1-age)*5)
   }else{
    col=singles[b.mote]??0
    fade=b.mote==='smoke'||b.mote==='cloud'?min(1,age*7)*(1-age)**.8:b.mote==='glint'||b.mote==='flare'||b.mote==='ring'?1-age:min(1,(1-age)*3)
   }
   let w=b.w??b.size,h=b.h??b.size,rot=b.rot||0
   if(b.long){
    const v=b.vx*cos(eye.a)+b.vz*sin(eye.a);rot=atan2(b.vy,v);w=b.size*2+b.long*hypot(v,b.vy)*1.5
   }
   if(b.flip)h*=max(.12,Math.abs(sin((b.life-b.ttl)*b.flip)))
   if(b.wave&&b.add)fade*=.6+.4*sin(b.ttl*17*b.wave)
   const far=hypot(b.x-eye.x,b.z-eye.z),to=(b.layer??(far>depth?-1:1))<0?back:front
   to.list.push({x:b.x+(b.wave?.09*sin(b.ttl*b.wave*2.4):0),y:b.y,z:b.z,w:b.mirror?-w:w,h,rot,alpha:(b.alpha??1)*fade,col,row,add:b.add||0,color:b.color??0xffffff,lit:b.lit||1,far})
  },
  end(){back.write();front.write()},
  leave(){for(const l of layers)scene.remove(l.mesh)}
 }
}
