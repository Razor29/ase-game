import {ray,barriers} from './arena.js'
const {sin,cos,tan,abs,min,hypot}=Math
// Six independently tested pellets in a fixed pattern. One central pellet
// rewards exact aim. A burst is resolved against cover before any of it breaks.
const pattern=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]]
export function volleyPath(g,returnTarget,power){
 const {room,p,gun}=g,shotgun=gun===1,hits=new Map(),foes=new Map(),popped=new Map(),big=g.tune.size,space=barriers(g)
 let wall
 for(const [dx,dy] of shotgun?pattern:[pattern[0]]){
  const a=p.a+dx,slope=tan(p.pitch+dy),x=sin(a),z=-cos(a)
  const barrier=ray(space,p,x,z,48,0,slope)
  let length=barrier?barrier.range:Infinity,foe=null,shot=null
  if(returnTarget)length=hypot(returnTarget.x-p.x,returnTarget.z-p.z)
  else{
   for(const e of g.living){
    const ex=e.x-p.x,ez=e.z-p.z,side=ex*cos(a)+ez*sin(a),front=ex*x+ez*z,y=p.y-e.y+front*slope
    // Sasson is half the size of a boss, but a level shot still finds him.
    if(front>.02&&front<length&&abs(side)<.49*(e.small?1.04:big)+front*.012&&y<(e.small?.66:.81+1.75*(big-1))&&y>-.85){foe=e;length=front;foe.aimed=y>(e.small?-.22:.28+1.4*(big-1))}
   }
   // Tags, chicks and mail can be shot out of the air.
   for(const s of g.shots){
    if(!(s.hp>0)||s.back||s.gone||s.age<.05)continue
    const ex=s.x-p.x,ez=s.z-p.z,front=ex*x+ez*z
    if(front<.1||front>=length)continue
    const side=ex*cos(a)+ez*sin(a),y=p.y+.865+front*slope-s.y
    if(hypot(side,y)<.14+(s.size||.5)*.46+front*.008){shot=s;foe=null;length=front}
   }
  }
  if(shot)popped.set(shot,1+(popped.get(shot)||0))
  else if(foe){
   const f=foes.get(foe)||{landed:0,high:0}
   f.landed++;if(foe.aimed)f.high++
   foes.set(foe,f)
  }else if(!returnTarget){
   if(barrier)hits.set(barrier.block,1+(hits.get(barrier.block)||0))
   else{
    const vx=(room.x+.36-p.x*Math.sign(x))/(abs(x)||.0001)
    const vz=(room.z+.36-p.z*Math.sign(z))/(abs(z)||.0001)
    length=min(vx,vz,slope>0?(7.35-p.y)/slope:slope<0?(-.84-p.y)/slope:48)
    wall={x:p.x+x*length,z:p.z+z*length,y:p.y+.865+slope*length}
   }
  }
  g.traces.push({x:p.x+x*length,z:p.z+z*length,y:p.y+.865+slope*length,color:power?0xf078ff:shotgun?0xffb740:0x63f5ff,bolt:power})
 }
 return {foes,hits,wall,popped}
}
