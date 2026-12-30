import * as T from 'three'
import {toneOf} from './telegraph.js'
// Whatever is about to hurt you lights up the room on its way. A handful of
// real lamps, always on the brightest things nearby.
const {hypot,min,max,sin}=Math
const warm=0xffa040,amber=0xff9a2e,ice=0x46fff7,alarm=0xff2038
export function lampsFor(g){
 const {p,time:t}=g,all=[]
 const add=(on,x,y,z,color,power,reach)=>all.push({on,x,y,z,color,power,reach,rank:power/(1+.12*hypot(x-p.x,z-p.z)**2)})
 for(const s of g.shots){
  if(s.gone||s.fake)continue
  if(s.ring){add(s,p.x+(s.x-p.x)*.5,s.y+.5,p.z+(s.z-p.z)*.5,0xffc629,3,7);continue}
  add(s,s.x,s.y+.15,s.z,toneOf(s),3.4+4*min(1,s.size||.5),4.6)
 }
 for(const b of g.fx)if(b.shock)add(b,b.x,(b.y||0)+.9,b.z,warm,30*(b.ttl/b.life)**1.5*(b.small?.4:1),9.5)
 if(g.arrival)for(const l of g.arrival.lights)add(l.on,l.x,l.y,l.z,l.color,l.power,l.reach)
 for(const r of g.rockets)add(r,r.x,r.y,r.z,warm,5,4.5)
 for(const e of g.foes){
  if(e.burnt>0)add(e,e.x,e.y+1.7,e.z,amber,7+2*sin(t*9),6)
  else if(e.exposed>0)add(e,e.x,e.y+1.3,e.z,ice,4.5,5)
  else if(e.wind>0)add(e,e.x,e.y+1.2,e.z,alarm,2+8*(1-e.wind/(e.delay||1)),6)
 }
 return all.sort((a,b)=>b.rank-a.rank)
}
export function lamps(scene,many){
 const slots=Array.from({length:many},()=>{const o=new T.PointLight(0xffffff,0,5);scene.add(o);return {o,on:null}})
 return g=>{
  const want=lampsFor(g).slice(0,many),free=[]
  for(const s of slots){
   const now=want.find(w=>w.on===s.on)
   if(now)shine(s,now);else{s.on=null;free.push(s)}
  }
  for(const w of want)if(!slots.some(s=>s.on===w.on)){const s=free.pop();if(s){s.on=w.on;shine(s,w)}}
  for(const s of free)s.o.intensity*=.72
 }
}
function shine({o},w){
 o.position.set(w.x,w.y,w.z);o.color.setHex(w.color);o.distance=w.reach
 o.intensity+=(w.power-o.intensity)*.45
}
