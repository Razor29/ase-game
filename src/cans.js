import {floorAt} from './layout.js'
// Tal's zero-sugar cola. Loose cans fall, bounce and roll, and never hurt
// anyone. The ones he throws on purpose are shots, and live in volley.js.
const {sin,cos,PI,abs,hypot,random}=Math
export function spill(g,o,n,{y=1,tall=0,up=2,out=1.7,way=0,wide=2*PI,ttl=3.2}={}){
 for(let i=0;i<n;i++){
  const a=way+(random()-.5)*wide,v=out*(.4+random()*.9),life=ttl*(.75+random()*.25)
  g.fx.push({can:true,icon:i%6===5?'can3':i%3?'can1':'can0',x:o.x+(random()-.5)*.3,z:o.z+(random()-.5)*.2,y:(o.y||0)+y+random()*tall,
   vx:sin(a)*v,vz:-cos(a)*v,vy:up*random(),rot:random()*6,size:.3+random()*.05,life,ttl:life})
 }
 g.audio('cans',.5)
}
// One step of falling, bouncing and rolling to a stop.
export function tumble(g,b,dt){
 const {room}=g
 b.vy-=9.5*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt
 for(const i of ['x','z'])if(abs(b[i])>room[i]){b[i]=Math.sign(b[i])*room[i];b['v'+i]*=-.5}
 const floor=floorAt(room,b.x,b.z,0,b.y+.2)+b.size*.33
 b.rot-=hypot(b.vx,b.vz)*(Math.sign(b.vx)||1)*dt*(b.y>floor+.02?4:7)
 if(b.y>floor)return
 b.y=floor;b.icon=b.icon==='can0'?'can1':b.icon
 if(b.vy<-1.6&&(g.clatter??-1)<g.time-.07){g.clatter=g.time;g.audio('clink',.1,.8+random()*.7)}
 b.vy=b.vy<-.8?-b.vy*.42:0
 const grip=b.vy?.82:Math.exp(-dt*1.1);b.vx*=grip;b.vz*=grip
}
// Out of the car, one armful at a time. The last one always takes a while.
export const pours=[[0,9],[.14,7],[.28,6],[.44,5],[.66,3],[1.25,1]]
export const pour=(g,a,n)=>spill(g,{x:a.x+.24,z:a.z-.8},n,{y:.42,tall:.65,up:2.4,out:n>1?2.1:1.2,way:PI,wide:2.3,ttl:n>1?3.6:3})
