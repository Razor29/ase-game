import {blocked,smash} from './arena.js'
// Select a firing position once per exchange, then commit to it.
// The player's view direction never enters the planner.
const {min,max,abs,sin,cos,hypot,atan2,exp,PI}=Math
const clamp=(n,a,b)=>max(a,min(b,n))
const range=(x,z)=>hypot(x,z)
const styles={
 // distance, speed, preferred lateral displacement, beats (cut, hold, backstep)
 gal:    [3.9,2.3,1.28,[1,0,-1,-1,1]],
 elad:   [4.4,2.25,1.47,[0,1,-1,0,-1]],
 michael:[2.5,3.6,1.03,[-1,1,1,-1]],
 sean:   [4.8,2.8,1.58,[-1,0,1,-1]],
 daniel: [3.4,2.4,1.34,[1,-1,0,-1]],
 yehuda: [3.95,2.05,1.11,[0,1,1,-1]],
 tal:    [4.5,2.58,1.48,[-1,1,0,1]],
 yaron:  [4.25,3.45,1.91,[1,-1,-1,1]],
 yariv:  [4.15,3.1,1.75,[1,0,-1,1,-1]],
 amir:    [4.9,2.9,1.8,[1,-1,0,1,-1]]
}
// Does a stand in the way when you are looking at b?
export const gap=(p,a,b)=>{const d=atan2(a.x-p.x,p.z-a.z)-atan2(b.x-p.x,p.z-b.z);return atan2(sin(d),cos(d))}
export const eclipses=(p,a,b,wide=.36)=>range(a.x-p.x,a.z-p.z)<range(b.x-p.x,b.z-p.z)+.4&&abs(gap(p,a,b))<wide
function plan(g){
 const {p,boss:e}=g,star=g.sasson?.mode==='fight'&&g.sasson
 const [optimal,sprint,shift,beats]=styles[e.type]
 const advance=e.type==='michael',fast=e.enraged
 const turn=beats[e.cycle%beats.length],speed=sprint*(fast?1.12:1)
 const windTime=max(.36,e.cd-.13),reach=min(4.35,speed*windTime*(range(p.x-e.x,p.z-e.z)>6?1.52:1.02))
 const rangeTarget=e.reserve?4.7:optimal+(advance&&e.cycle%2?.58:0)+(star?1.5:0)
 const dx=e.x-p.x,dz=e.z-p.z,d=max(.1,range(dx,dz)),fx=-dx/d,fz=-dz/d
 const close=d<2.55,edge=abs(e.x)>g.room.x-1.5||abs(e.z)>g.room.z-1.5
 const lateral=fx*g.pvz-fz*g.pvx
 const lead=clamp(lateral*.32,-.72,.72)
 // A boxer cuts across the player's path. Ranged fighters try to open a new angle.
 const offset=advance?lead+turn*.68:turn*shift*(fast?1.15:1)-lead*.37
 const wanted=clamp(d-rangeTarget,-reach,reach)
 const targetX=fx*wanted-fz*offset,targetZ=fz*wanted+fx*offset
 let score=Infinity,best
 for(let n=0;n<=3;n++)for(let j=0;j<(n?24:1);j++){
  const a=j*PI/12,x=e.x+cos(a)*reach*n/3,z=e.z+sin(a)*reach*n/3
  if(abs(x)>g.room.x-.21||abs(z)>g.room.z-.21||blocked(g.room,e,{x,z},.405,.02,.02))continue
  const wall=min(g.room.x-abs(x),g.room.z-abs(z)),space=range(x-p.x,z-p.z)
  if(space<min(d,2.33)-.001)continue
  // Do not cross the player, crowd the near plane, or back into a corner.
  const width=range(x-e.x-targetX,z-e.z-targetZ)
  const cost=width*.84+abs(space-rangeTarget)*(close?1.5:.66)
    +max(0,1.14-wall)**2*2.3-wall*(edge?.37:.07)
    +(blocked(g.room,{x,z},p,.14)?4.6:0)
    +(space<2.48?(2.48-space)*4:0)
    // The big one does not block the view of the small one.
    +(star&&eclipses(p,{x,z},star,.42)?5:0)
    +g.living.reduce((n,o)=>n+(o===e?0:max(0,2.6-range(x-o.x,z-o.z))*3.2),0)
  if(cost<score){score=cost;best={x,z}}
 }
 const end=best||e,travel=range(end.x-e.x,end.z-e.z)
 const seconds=min(windTime,max(.37,travel*1.44/speed))
 e.route={x:e.x,z:e.z,dx:end.x-e.x,dz:end.z-e.z,seconds,time:0,travel}
 if(travel>.1)e.turn=(-fz*(end.x-e.x)+fx*(end.z-e.z))>0?1:-1
}
export function footwork(g,dt){
 const {boss:e,p}=g
 if(e.recover>0||e.cd<=.07){e.speed=0;return}
 if(!e.route)plan(g)
 const r=e.route
 r.time+=dt
 const t=min(1,r.time/r.seconds)
 const blend=t*t*(3-2*t)
 const x=r.x+r.dx*blend,z=r.z+r.dz*blend
 const dx=x-e.x,dz=z-e.z,step=range(dx,dz)
 if(step<.00001||r.travel<.2){
  e.speed=0
  if(e.cd>.42&&r.time>.23&&(blocked(g.room,e,p,.12)||range(e.x-p.x,e.z-p.z)>6.1))e.route=null
  return
 }
 if(range(x-p.x,z-p.z)<2.05&&range(x-p.x,z-p.z)<range(e.x-p.x,e.z-p.z)){
  e.speed=0;r.travel=0;return
 }
 // A pace covers a fixed world distance so the feet don't run during a hold.
 const amount=min(step,dt*4.25)
 e.x+=dx*amount/step;e.z+=dz*amount/step
 e.speed=amount/dt;e.stride+=amount*.79
 const right=dx*cos(p.a)+dz*sin(p.a)
 if(abs(right)>step*.23)e.dir=right<0?-1:1
}
export function readMovement(g,x,z,dt){
 let w=1-exp(-dt*6)
 g.pvx+=(clamp((g.p.x-x)/dt,-3,3)-g.pvx)*w
 g.pvz+=(clamp((g.p.z-z)/dt,-3,3)-g.pvz)*w
}
export function charge(g,dt){
 const {boss:e,p}=g
 e.rush=max(0,e.rush-dt)
 const t=1-e.rush/.49
 const run=t*(2-t)*e.drive
 const x=clamp(e.fromX+sin(e.aim)*run,-g.room.x+.21,g.room.x-.21)
 const z=clamp(e.fromZ-cos(e.aim)*run,-g.room.z+.21,g.room.z-.21)
 const cover=blocked(g.room,e,{x,z},.41,.02,.02)
 if(cover){
  smash(g,cover.block,3,e)
  e.rush=0;e.exposed=1.2;e.recover=.92;e.route=null
  g.pop('CRASH!   •   SHOOT NOW');g.audio('blam',.54,.78)
  return
 }
 if(!e.echo||e.echo[0]?.at<g.time-.042){
  e.echo??=[];e.echo.unshift({x:e.x,z:e.z,at:g.time});e.echo.length=min(4,e.echo.length)
 }
 e.x=x;e.z=z
 const d=range(p.x-e.x,p.z-e.z)
 if(d<1.92||!e.rush){
  const flank=abs((p.x-e.x)*cos(e.aim)+(p.z-e.z)*sin(e.aim))
  if(flank<e.path.w*.5&&d<2.3&&p.y<e.y+1.32){
   const prior=g.hp
   g.damage(23,false,e)
   if(g.hp<prior){
    g.knockX=sin(e.aim)*9.3;g.knockZ=-cos(e.aim)*9.3
    g.hitstop=.064;g.shake=.106;g.audio('blam',.75,.78);g.thump=e.turn;g.impact=.32
   }
  }
  else{g.pop('WHIFF!   •   SHOOT NOW',.7);e.exposed=.96}
  e.rush=0;e.anim=.56;g.burst(e,null,10);e.route=null
 }
}
