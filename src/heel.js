// Everyone has a weak spot. Yariv's is the traditional one. All of this is for
// show: it never gets in the way of an attack you need to read.
import {dust,sparks} from './sparks.js'
const {sin,PI,min,max,floor,abs}=Math
// How long the last hit of a fight is worth watching, and when they land.
export const curtain={yariv:{ends:6,lands:.98},tal:{ends:2.3,lands:.545},anyone:{ends:1.55,lands:.545}}
const cries=['My heel!','Same heel!','Not the\nAchilles!','It went\n“pop”.']
export function ouch(g,e,hard){
 e.heel=(hard?1.05:.72)*(e.enraged?1.3:1);e.heelLock=e.enraged?2.1:3
 g.audio('snap',hard?.6:.36,hard?1:1.25)
 const n=e.cries=(e.cries||0)+1
 if(n%2===0||g.talk||g.cutIn||g.result||g.time<g.talkAfter)return
 g.talker=e;g.banter=cries[(n>>1)%4];g.talk=1.1;g.talkAfter=g.time+2.4
}
// [picture, height off the floor, tilt] while he hops it off.
export function hopping(e){
 const left=e.heel
 if(left<.2)return [0,0,0]
 const beat=(left*3.1)%1,up=abs(sin(beat*PI))
 return [up>.55?3:1,.3*up,.09*sin(left*9.7)]
}
// The long goodbye. Something went "pop". He looks. It is the heel.
// Then the bandage arrives. Left leg, toes to hip, and a pair of crutches.
// If the meeting goes on without him he stays on the floor with them.
export function collapse(t,alone=true){
 if(t<.34)return [2,0,.03*sin(t*70)]
 if(t<.8){const k=(t-.34)/.46;return [3,.86*sin(PI*k),-.3*k]}
 if(t<.98){const k=(t-.8)/.18;return [4,.1*(1-k),.1-.35*k]}
 if(t<1.4){const k=(t-.98)/.42;return [5,.16*max(0,sin(PI*min(1,k*1.6))),0]}
 // Rolling around, taking his time. Everybody has seen this on television.
 if(t<2.2)return floor((t-1.4)/.28)%2?[5,0,.05*sin(t*21)]:[6,.03*abs(sin(t*21)),0]
 if(t<2.95)return [8,.05*abs(sin(t*26)),.05*sin(t*26)]
 if(t<3.6||!alone)return [9,0,.02*sin(t*4)]
 if(t<4){const k=(t-3.6)/.4;return [10,0,-.12*(1-k)+.03*sin(t*60)*(1-k)]}
 if(t<4.6){const k=(t-4)/.6;return [11,.1*(1-k)*abs(sin(k*PI*2)),.05*sin(k*PI*3)*(1-k)]}
 // Nearly.
 if(t<5.05){const k=(t-4.6)/.45;return [14,.16*sin(PI*k),-.2*sin(PI*k)]}
 const wait=(t-5.05)%5.2
 return wait<1.9?[12,0,.018*sin(t*2.4)]:wait<2.5?[13,.13*abs(sin((wait-1.9)/.6*PI)),0]:[15,0,.018*sin(t*2.4)]
}
export const limping=n=>n<8?'heel'+n:'crutch'+(n-8)
// What the treatment sounds like.
const care=[[2.2,'whiff',.6,1.2],[2.42,'whiff',.55,1.45],[2.64,'whiff',.5,1.7],[2.95,'rack',.6,1.3],[3.6,'step',.6,.8],[4.02,'step',.7,1.1],[4.62,'whiff',.5,.8],[5,'clink',.5,.7]]
export function treat(g,e,dt){
 if(e.type!=='yariv')return
 const t=g.time-e.downAt,at=when=>t-dt<when&&t>=when
 for(const [when,...sound] of care)if(at(when)&&(g.result||when<3))g.audio(...sound)
 if(at(2.2)){dust(g,e,1.7);sparks(g,e,18,{y:.5,speed:2.2,up:2.8,color:0x7dff3a,size:.06,ttl:.8})}
 if(at(2.95))dust(g,e,1.1)
}
