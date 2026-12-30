import {floorAt} from './layout.js'
import {pour,pours} from './cans.js'
import {say} from './voice.js'
// Nobody just stands there when the doors open. Everyone arrives from
// wherever they really were, says one thing about it, and then it starts.
const {sin,cos,PI,min,max,abs,atan2}=Math
export const arrivals={
 gal:{ride:'jeep',title:'BACK FROM MILUIM',line:'I was gone a week.\nWho’s in my chair?'},
 elad:{door:'bathroom',title:'BACK FROM THE BATHROOM',line:'Just did a\nFIRE hit!'},
 michael:{door:'scales',title:'STRAIGHT FROM THE WEIGH-IN',line:'Made weight.\nZero carbs.'},
 sean:{ride:'ev',title:'THE XPENG IS AT 100%',line:'I forgot to\nunplug it.'},
 daniel:{ride:'bike',title:'BIKED TO WORK',line:'Zero emissions.\nMaximum volume.'},
 yehuda:{door:'books',sign:'מנחה',title:'BACK FROM MINCHA',line:'Mincha’s done.\nNow, about the cow.'},
 tal:{ride:'limo',title:'THE ROLLS HAS ARRIVED',line:'Keep the engine warm\nand the Coke Zero cold.'},
 yaron:{door:'restaurant',sign:'LUX',title:'STRAIGHT OUT OF LUX',line:'Lovely lunch.\nYou’re paying.'},
 yariv:{ride:'jesse',title:'BACK FROM WALKING JESSE',line:'A five-minute walk.\nIt ran over.'},
 amir:{door:'rack',title:'NOW BOOTING: A.M.I.R.',line:'Hello! I have read\nall of you.'}
}
// Seconds. in: the scenery is in place. out: they step into the open.
// here: they are in position. leave: the scenery goes. end: fight.
export const beats={in:.5,out:1.05,here:1.95,leave:2.75,end:3.7}
const back=1.45
const smooth=(a,b,t)=>{const k=min(1,max(0,(t-a)/(b-a)));return k*k*(3-2*k)}
export function arrive(g){
 const e=g.boss,act=arrivals[e.type]
 if(!act)return
 e.ghost=true
 g.arrival={...act,id:e.type,t:0,x:e.x,z:e.z,armed:false,prop:{},extra:{}}
 if(e.type==='gal')Object.assign(e,{reserve:true,week:0})
}
// Where the car, or the dog, is right now. They all drive in from the right.
export function rolling(a){
 const {t}=a,stop=a.ride==='limo'?-.95:a.ride==='jeep'?-.2:a.ride==='ev'?-.35:0
 if(a.ride==='jesse')return {x:a.x-1.25+6.4*(1-smooth(0,beats.here,t))-9*smooth(beats.leave-.4,beats.end,t)**2,moving:t<beats.here||t>beats.leave-.4}
 const enter=min(1,t/beats.out),go=max(0,t-beats.leave+.35)
 return {x:a.x+stop+9*(1-enter)**2.2-7*go**2.1,moving:enter<1||go>0}
}
const cues=[
 [.05,(g,a)=>g.audio(a.ride==='bike'?'bell':a.ride==='jesse'?'jesse':a.ride==='ev'?'hum':a.ride?'engine':a.door==='bathroom'?'flush':a.door==='rack'?'upgrade':'toast',.5,a.ride==='limo'?.7:1)],
 [beats.in,(g,a)=>{if(a.door){g.audio('blam',.4,1.3);g.shake=max(g.shake,.03)}if(a.id==='yaron')g.audio('ping',.4)}],
 [beats.out,(g,a)=>{
  if(a.ride!=='bike')g.boss.ghost=false
  if(a.door==='bathroom'){g.audio('blam',.45,1.7);for(let i=0;i<3;i++)g.burst({x:a.x,z:a.z-back+.2},null,9,.5+.6*i,0xbdf5d6)}
  if(a.door==='rack'){g.audio('royal',.5,.6);g.shake=.06;g.burst({x:a.x,z:a.z-back},null,22,1.2,0xffa53a)}
  if(a.ride==='limo')g.audio('bottle',.9,1)
  if(a.ride==='bike')g.audio('bell',.6)
 }],
 [beats.here,(g,a)=>{
  if(a.ride==='bike'){g.boss.ghost=false;g.burst(a,null,14,.9,0xffb347)}
  g.pop(a.title,1.5);g.talker=g.boss;g.banter=a.line;g.talk=beats.end-beats.here
  g.audio('rack',.7,1);if(a.id==='gal')g.boss.change=1.26
  if(a.id==='amir')say(g,'hello',true)
 }],
 ...pours.map(([t,n])=>[beats.out+t,(g,a)=>{if(a.ride==='limo')pour(g,a,n)}]),
 [beats.leave-.35,(g,a)=>{if(a.ride&&a.ride!=='bike')g.audio(a.ride==='jesse'?'jesse':a.ride==='ev'?'hum':'engine',.4,a.ride==='limo'?.8:1.15)}],
 [beats.leave,(g,a)=>{if(a.door||a.ride==='bike'){g.burst({x:a.x,z:a.z-back},null,18,.9,0xfff0c8);g.audio('whiff',.4,.7)}}]
]
function done(g){
 const a=g.arrival,e=g.boss
 Object.assign(e,{x:a.x,z:a.z,ghost:false,speed:0,change:0})
 if(a.id==='gal')Object.assign(e,{reserve:false,week:1})
 e.y=floorAt(g.room,e.x,e.z,0,.1)
 g.arrival=null;g.began=g.time;g.talk=min(g.talk,.5)
}
export function stepArrival(g,dt,wants){
 const a=g.arrival,e=g.boss,was=a.t
 // The click that started the fight does not also skip the entrance.
 if(!wants)a.armed=true
 else if(a.armed&&a.t>.25){done(g);return}
 a.t+=dt
 for(const [at,fn] of cues)if(was<at&&a.t>=at)fn(g,a)
 const x=e.x,z=e.z,k=smooth(beats.out,beats.here,a.t)
 if(a.ride==='jesse'){e.ghost=a.t<.1;e.x=a.x+7*(1-smooth(0,beats.here,a.t));e.z=a.z-.35*(1-k)}
 else{
  const from=a.ride==='limo'?.75:a.ride==='jeep'?.35:0
  e.x=a.x+from*(1-k);e.z=a.z-(a.ride==='bike'?0:a.ride?.75:back-.12)*(1-k)
 }
 const step=Math.hypot(e.x-x,e.z-z)
 e.speed=step/dt;e.stride+=step*(a.ride==='jesse'?.36:.85);e.dir=e.x<x-.001?-1:1
 if(e.change>0)g.uniform(e,dt)
 if(a.t>=beats.end)done(g)
}
