// Fire, smoke, sparks, dust and lightning. This half only moves them around,
// so it runs without a screen. particles.js draws the lot in two calls.
const {sin,cos,PI,random,exp,min,round}=Math
const crowd=520,near=(a,b)=>a+(b-a)*random()
export function mote(g,kind,o,opts={}){
 if(g.fx.length>crowd)return
 const ttl=opts.ttl??.6
 const b={mote:kind,x:o.x,y:(o.y||0)+(opts.y||0),z:o.z,vx:0,vy:0,vz:0,g:0,drag:0,size:.3,grow:0,rot:0,spin:0,color:0xffffff,alpha:1,add:0,seed:random()*8,...opts,life:ttl,ttl}
 b.y=(o.y||0)+(opts.y||0);g.fx.push(b);return b
}
export function drift(b,dt){
 const k=b.drag?exp(-b.drag*dt):1
 b.vy-=b.g*dt;b.vx*=k;b.vy*=k;b.vz*=k
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.rot+=b.spin*dt;b.size+=b.grow*dt
 if(b.floor!==undefined&&b.y<b.floor&&b.vy<0){b.y=b.floor;b.vy*=-.38;b.vx*=.6;b.vz*=.6;b.spin*=.4}
}
// White hot, falling, bouncing. `way` is where they fly, `wide` how sloppily.
export function sparks(g,o,n,{y=.1,speed=3,up=2.4,way=0,wide=2*PI,color=0xffc24a,size=.05,ttl=.55}={}){
 for(let i=0;i<n;i++){
  const a=way+(random()-.5)*wide,v=speed*near(.3,1)
  mote(g,'streak',o,{y,vx:sin(a)*v,vz:-cos(a)*v,vy:up*near(.2,1.1),g:8.5,floor:.02+(o.y||0),size:size*near(.7,1.4),long:.05,color:i%4?color:0xfffbe0,add:1,ttl:ttl*near(.5,1.1)})
 }
}
// Whatever is left of a fire, on its way to the ceiling.
export function embers(g,o,n,{y=.2,wide=.7,rise=1.2,tall=.4,color=0xffa02e,ttl=1.5,size=.035}={}){
 for(let i=0;i<n;i++)mote(g,'pixel',{x:o.x+near(-wide,wide),y:o.y,z:o.z+near(-.25,.35)},{y:y+random()*tall,vx:near(-.5,.5),vz:near(-.3,.6),vy:rise*near(.5,1.5),g:-.25,drag:.6,wave:near(1,3),size:size*near(.6,1.6),spin:near(-4,4),color:i%5?color:0xffec9a,add:1,ttl:ttl*near(.5,1.1)})
}
export function smoke(g,o,n,{y=.3,wide=.4,tall=.3,rise=.7,out=.5,color=0x57506a,alpha=.62,size=.6,grow=.9,ttl=1.3,add=0,z=.2}={}){
 for(let i=0;i<n;i++){
  const a=random()*2*PI
  mote(g,i%2?'smoke':'cloud',{x:o.x+near(-wide,wide),y:o.y,z:o.z+near(-z,z)},{y:y+random()*tall,vx:sin(a)*out*random(),vz:cos(a)*out*.6*random(),vy:rise*near(.5,1.3),drag:1.1,size:size*near(.6,1.25),grow:grow*near(.6,1.2),rot:random()*6,spin:near(-.7,.7),color,alpha:alpha*near(.7,1),add,ttl:ttl*near(.6,1.1)})
 }
}
// Something heavy met the floor.
export function dust(g,o,size=1,color=0xffffff){
 mote(g,'dust',o,{y:size*.47,size:size*1.05,ttl:.5+.12*size,color})
 for(let i=0;i<round(4*size);i++){
  const side=i%2?1:-1
  mote(g,'smoke',o,{y:.1*size,vx:side*near(.6,2.2)*size,vz:near(-.4,.6),vy:near(.1,.5),drag:3.2,size:.24*size*near(.7,1.3),grow:.55*size,rot:random()*6,color:0xcdb28d,alpha:.5,ttl:near(.4,.75)})
 }
}
export function boom(g,o,{y=.9,size=2.4,ring=true,hot=0xffb24a}={}){
 mote(g,'blast',o,{y,size,rot:near(-.3,.3),ttl:.62})
 mote(g,'glint',o,{y,size:size*1.9,grow:size*2,color:0xffe3a6,add:1,ttl:.2})
 for(let i=0;i<3;i++){
  const a=i*2.1+random(),r=size*.3
  mote(g,'blast',{x:o.x+cos(a)*r,y:o.y,z:o.z+.05},{y:y+sin(a)*r*.8,size:size*near(.4,.62),rot:random()*6,ttl:near(.42,.7),wait:.05+i*.06})
 }
 sparks(g,o,round(12*size),{y,speed:4.6,up:4.4,color:hot,size:.06,ttl:.8})
 smoke(g,o,round(3*size),{y:y*.8,wide:size*.25,size:size*.34,rise:.9,out:1.4,ttl:1.25,color:0x3b3444})
 embers(g,o,round(7*size),{y:y*.6,wide:size*.35,tall:size*.4,ttl:1.7})
 if(ring&&g.fx.length<=crowd)g.fx.push({shock:true,small:size*.8,x:o.x,z:o.z,y:o.y||0,life:.365,ttl:.365})
}
export function zap(g,o,{y=.9,size=1.7,n=1,color=0xffffff}={}){
 for(let i=0;i<n;i++)mote(g,'zap',{x:o.x+near(-.12,.12)*size,y:o.y,z:o.z+.04},{y:y+near(-.1,.1)*size,size:size*near(.75,1.15),rot:random()*6,color,ttl:near(.07,.15),fps:26})
 mote(g,'glint',o,{y,size:size*1.25,color:0x7fdcff,alpha:.55,add:1,ttl:.09})
}
// A camera somewhere went off.
export function snapshot(g,o){
 mote(g,'flare',o,{size:.95,spin:2,color:0xf3fbff,add:1,ttl:.17});mote(g,'glint',o,{size:1.7,color:0xcfe9ff,alpha:.8,add:1,ttl:.12})
}
export function confetti(g,o,n,{y=1.6,colors=[0xffd23f,0xff4f8b,0x4fe3ff,0xfff6d6],up=2.6,out=1.8}={}){
 for(let i=0;i<n;i++){
  const a=random()*2*PI,v=out*near(.3,1)
  mote(g,'pixel',o,{y,vx:sin(a)*v,vz:cos(a)*v*.6,vy:up*near(.3,1.2),g:3.4,drag:1.1,flip:near(8,17),size:near(.05,.1),spin:near(-7,7),color:colors[i%colors.length],floor:.03+(o.y||0),ttl:near(1,2)})
 }
}
// A steady trickle: calls fn about `rate` times a second.
export function trickle(a,id,rate,dt,fn){
 const pot=a.pots??={};pot[id]=min(6,(pot[id]||0)+rate*dt)
 for(;pot[id]>=1;pot[id]--)fn()
}
