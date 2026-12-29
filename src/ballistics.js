import {ray} from './arena.js'
const {sin,cos,tan,abs,min}=Math
// Six independently tested pellets in a fixed pattern. One central pellet
// rewards exact aim. A burst is resolved against cover before any of it breaks.
const pattern=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]]
export function volleyPath(g,returnTarget,power){
 const {room,p,boss:e,gun}=g,hits=new Map()
 const ex=e.x-p.x,ez=e.z-p.z
 let landed=0,high=0,wall
 for(const [dx,dy] of gun?pattern:[pattern[0]]){
  const a=p.a+dx,slope=tan(p.pitch+dy),x=sin(a),z=-cos(a)
  const side=ex*cos(a)+ez*sin(a),front=ex*x+ez*z,y=p.y-e.y+front*slope
  const barrier=ray(room,p,x,z,48,0,slope)
  let length
  if(returnTarget){
   length=Math.hypot(returnTarget.x-p.x,returnTarget.z-p.z)
  }else if(front>.02&&abs(side)<.49+front*.012&&y<.81&&y>-.85&&(!barrier||front<barrier.range)){
   landed++
   if(y>.28)high++
   length=front
  }else if(barrier){
   length=barrier.range
   const b=barrier.block
   hits.set(b,1+(hits.get(b)||0))
  }else{
   const vx=(room.x+.36-p.x*Math.sign(x))/(abs(x)||.0001)
   const vz=(room.z+.36-p.z*Math.sign(z))/(abs(z)||.0001)
   length=min(vx,vz,slope>0?(7.35-p.y)/slope:slope<0?(-.84-p.y)/slope:48)
   wall={x:p.x+x*length,z:p.z+z*length,y:p.y+.865+slope*length}
  }
  g.traces.push({x:p.x+x*length,z:p.z+z*length,y:p.y+.865+slope*length,color:power?0xf078ff:gun?0xffb740:0x63f5ff,bolt:power})
 }
 return {landed,crit:high>landed/2,hits,wall}
}
