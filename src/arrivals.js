import {floorAt} from './layout.js'
import {acts,beats,back,director,speak,tempo,runtime} from './acts.js'
export {beats,runtime}
// Nobody just stands there when the doors open. Everyone arrives from
// wherever they really were, says one thing about it, and then it starts.
const {hypot,min,max}=Math
export const arrivals={
 gal:{title:'BACK FROM MILUIM',line:'I was gone a week.\nWho’s in my chair?'},
 elad:{title:'BACK FROM THE BATHROOM',line:'Just did a\nFIRE hit!'},
 michael:{title:'STRAIGHT FROM THE WEIGH-IN',line:'Made weight.\nZero carbs.'},
 sean:{title:'THE XPENG IS AT 100%',line:'I forgot to\nunplug it.'},
 daniel:{title:'BIKED TO WORK',line:'Zero emissions.\nMaximum volume.'},
 yehuda:{title:'BACK FROM MINCHA',line:'Mincha’s done.\nNow, about the cow.'},
 tal:{title:'THE ROLLS HAS ARRIVED',line:'Keep the engine warm\nand the Coke Zero cold.'},
 yaron:{title:'STRAIGHT OUT OF LUX',line:'Lovely lunch.\nYou’re paying.'},
 yariv:{title:'BACK FROM WALKING JESSE',line:'A five-minute walk.\nIt ran over.'},
 amir:{title:'NOW BOOTING: A.M.I.R.',line:'Hello! I have read\nall of you.'}
}
export function arrive(g){
 const e=g.boss,act=arrivals[e.type]
 if(!act)return
 e.ghost=true
 g.arrival={...act,id:e.type,t:0,x:e.x,z:e.z,armed:false,named:false,cast:{},set:[],lights:[],pose:null,dark:0,spot:null}
 if(e.type==='gal')Object.assign(e,{reserve:true,week:0})
}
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
 const beat=dt*tempo(a.t)
 a.t+=beat
 if(was<beats.here&&a.t>=beats.here){
  a.named=true;g.talker=e;g.banter=a.line;g.talk=runtime(beats.here);g.audio('rack',.7,1);speak(g)
 }
 const x=e.x,z=e.z,s=director(g,beat,was)
 if(a.t<beats.out+.4){e.x=a.x;e.z=a.z-back}
 acts[a.id](s);a.split=s.split||0
 const step=hypot(e.x-x,e.z-z)
 e.speed=min(9,step/dt);e.stride+=min(.2,step)*.85;e.dir=e.x<x-.001?-1:1
 // Pushed in slowly, then let go.
 a.zoom=max(0,min(1,(a.t-beats.out)/1.6))*max(0,min(1,(beats.end-a.t)/.5))
 if(e.change>0)g.uniform(e,beat)
 if(a.t>=beats.end)done(g)
}
