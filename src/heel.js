// Everyone has a weak spot. Yariv's is the traditional one. All of this is for
// show: it never gets in the way of an attack you need to read.
const {sin,PI,min,max,floor,abs}=Math
// How long the last hit of a fight is worth watching, and when they land.
export const curtain={yariv:{ends:3.1,lands:.98},tal:{ends:2.3,lands:.545},anyone:{ends:1.55,lands:.545}}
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
export function collapse(t){
 if(t<.34)return [2,0,.03*sin(t*70)]
 if(t<.8){const k=(t-.34)/.46;return [3,.86*sin(PI*k),-.3*k]}
 if(t<.98){const k=(t-.8)/.18;return [4,.1*(1-k),.1-.35*k]}
 if(t<1.4){const k=(t-.98)/.42;return [5,.16*max(0,sin(PI*min(1,k*1.6))),0]}
 // Rolling around, taking his time. Everybody has seen this on television.
 if(t<2.5)return floor((t-1.4)/.28)%2?[5,0,.05*sin(t*21)]:[6,.03*abs(sin(t*21)),0]
 return [7,0,.035*sin(t*5)]
}
