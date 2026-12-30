import {mote,boom,sparks,embers,smoke,dust,zap,snapshot,confetti,trickle} from './sparks.js'
import {spill} from './cans.js'
import {say} from './voice.js'
// Ten walk-ons, one scene each. A scene is told where the clock is and says
// what the stage looks like right now, so it can be filmed at any speed.
const {sin,cos,PI,min,max,abs,floor,exp,random,atan2,hypot}=Math
// Seconds. in: the scenery is up. out: something happens. here: they are on
// their mark, and the name goes up. leave: the scenery goes. end: fight.
export const beats={in:.55,out:1.55,here:2.9,leave:4.15,end:5.2}
// The scenes are drawn against that clock, and the clock runs a little slow:
// slower still while the name is up, so there is time to take it all in.
export const tempo=t=>t>=beats.here&&t<beats.leave?.62:.8
export const runtime=(from=0,to=beats.end)=>{let s=0;for(let t=from;t<to;t+=.01)s+=.01/tempo(t);return s}
export const back=1.45
const part=(a,b,t)=>min(1,max(0,(t-a)/(b-a)))
export const ease=(a,b,t)=>{const k=part(a,b,t);return k*k*(3-2*k)}
const rush=(a,b,t)=>1-(1-part(a,b,t))**3
const over=(a,b,t)=>{const k=part(a,b,t)-1;return 1+2.7*k**3+1.7*k*k}
const arc=k=>4*k*(1-k)
const mix=(a,b,k)=>a+(b-a)*k
const thud=(t,at,force=1)=>t<at?0:force*exp(-(t-at)*9)*sin((t-at)*46)
export function director(g,dt,was){
 const a=g.arrival,e=g.boss,t=a.t;a.set=[];a.lights=[];a.spot=null;a.dark=0
 const s={g,a,e,t,dt,x:a.x,z:a.z,
  at:when=>was<when&&t>=when,
  during:(from,to)=>t>=from&&t<to,
  prop(id,key,x,y,z,w,h=w,o){a.set.push({id,key,x,y,z,w,h,...o})},
  floor(id,flat,x,z,w,d,o){a.set.push({id,flat,x,y:.02,z,w,d,...o})},
  rope(id,from,to,color,o){a.set.push({id,rope:true,from,to,color,...o})},
  glow(x,y,z,size,color,alpha=.6,o){a.set.push({mote:'glint',x,y,z,size,color,alpha,add:1,...o})},
  fire(x,y,z,w,h,seed=0,o){a.set.push({mote:'flame',x,y:y+h*.48,z,w,h,seed,clock:t,lit:1.08,...o})},
  light(id,x,y,z,color,power,reach=7){a.lights.push({on:a.cast['lamp'+id]??={},x,y,z,color,power,reach})},
  dim(k,x=a.x,y=1,z=a.z,r=.3){a.dark=k;a.spot={x,y,z,r}},
  // One of the eight drawings, or a frame from the running sheet.
  pose(f,o={}){
   const key=typeof f==='string'?f:'enter-'+a.id+f
   if(key!==a.pose?.key&&!o.loop)a.snap=t
   const k=t-(a.snap??t),jolt=o.loop?0:.13*exp(-k*11)*cos(k*25)
   a.pose={key,up:0,rot:0,...o,sx:(o.sx||1)*(1-jolt*.7),sy:(o.sy||1)*(1+jolt)}
   e.ghost=false
  },
  stand(x,z){e.x=x;e.z=z},
  shake(n){g.shake=max(g.shake,n)},
  sound:(...n)=>g.audio(...n),
  every:(id,rate,fn)=>trickle(a,id,rate,dt,fn)
 }
 return s
}
// Up through the floor like stage scenery, with a bounce, and down again.
function scenery(s,key,{w=2.95,h=w,rot=0,tint,leave=beats.leave,x=0,flip=1}={}){
 const {t}=s,z=s.z-back,gone=ease(leave,leave+.42,t)**2,k=max(.001,over(0,beats.in,t)*(1-gone))
 if(s.at(.3)){dust(s.g,{x:s.x+x,z:z+.1},1.5);s.sound('blam',.4,1.25);s.shake(.035)}
 if(s.at(leave+.12)){dust(s.g,{x:s.x+x,z:z+.1},1.7);s.sound('whiff',.4,.6)}
 if(k>.01)s.prop('door',key,s.x+x,h*k/2-.02,z,w*flip*(1+.22*(1-k)*(1-gone)),h*k,{rot,tint,order:0,shadow:1})
 return k
}
function sign(s,word,color,k,{high,wide,w=2.95,x=0,rot=0,alpha=1}){
 if(k>.02)s.prop('sign','plate:'+word+':'+color,s.x+x,w*k*high,s.z-back+.01,w*wide,w*wide*.375*k,{rot,alpha,order:1})
}
// Feet on the floor: a puff and a step for every other drawing.
function steps(s,n,size=.35){
 if(n===s.a.foot)return
 s.a.foot=n;dust(s.g,{x:s.e.x,z:s.e.z+.05},size);s.sound('step',.5,.9+random()*.25)
}
const land=(s,size=1.1,force=.07)=>{dust(s.g,{x:s.e.x,z:s.e.z+.06},size);s.sound('land',.6);s.shake(force)}
const beam=(s,id,x,swing,color,alpha=.3)=>s.prop('beam'+id,'cone',s.x+x+swing*1.15,2.35,s.z-back-.12,2.3,4.7,{rot:-swing*.46,tint:color,alpha,add:1,order:0})

export const acts={
 // The bathroom had a good run.
 elad(s){
  const {g,t,x,z,at}=s,zb=z-back,bang=beats.out,open=t>=bang
  const heat=ease(.6,bang,t),jolt=[.75,1.02,1.22,1.38,1.47].reduce((n,b)=>n+thud(t,b,1),0)
  if(at(.08))s.sound('flush',.5)
  for(const b of [.75,1.02,1.22,1.38,1.47])if(at(b)){s.sound('knock',.5+b*.3,1.1-b*.3);s.shake(.03+.03*b);smoke(g,{x,z:zb+.12},4,{y:.05,wide:.55,tall:.1,rise:.25,out:1,color:0xa38b9c,size:.35});sparks(g,{x,z:zb+.1},4,{y:.05,wide:2,way:PI,speed:2})}
  if(!open){
   const k=scenery(s,'door0',{rot:jolt*.028,tint:[1+.5*heat,1-.12*heat,1-.35*heat]})
   sign(s,'WC','#063a55',k,{high:.872,wide:.42,rot:jolt*.05})
   // It is leaking light, and it should not be.
   if(heat>.05){
    s.glow(x-.02,.12,zb+.06,2.2*heat,0xff8a1e,.85*heat,{h:.55*heat,layer:1})
    s.glow(x-.02,1.05,zb+.05,2.6,0xff5a14,.28*heat*(1+.4*sin(t*31)),{layer:1})
    s.every('leak',26*heat,()=>smoke(g,{x,z:zb+.1},1,{y:.08,wide:.55,rise:.5,size:.3,color:0x9c8791}))
   }
   s.light('fire',x,.5,zb+.6,0xff8a2a,12*heat,6);s.dim(.42*heat,x,1,zb,.34)
   return
  }
  const age=t-bang,k=scenery(s,'set0',{w:3.08,rot:thud(t,bang,.05)}),swing=thud(t,bang,.5)*exp(-age)
 sign(s,'WC','#0a4a66',k,{high:.752,wide:.36,w:3.08,x:-.02,rot:-.27+swing*.2})
  if(at(bang)){
   boom(g,{x,z:zb+.35},{y:1.15,size:2.9});s.sound('boom',1);s.sound('roar',.5);s.shake(.17)
   embers(g,{x,z:zb+.5},26,{y:.4,wide:1.5,tall:1.7,rise:1.5,ttl:2.3});confetti(g,{x,z:zb+.4},16,{y:1.2,colors:[0xd9cfe8,0xb9aecb,0x14a08d],up:3.4,out:3})
  }
  // Then the fire comes out to see who did that.
  if(age<.5)s.every('gush',42,()=>{const w=(random()-.5)*2.4;mote(g,'flame',{x:x+w*.3,z:zb+.35},{y:.7+random()*1.1,vx:w*1.7,vy:.5+random(),vz:2+random()*2.2,drag:2.2,size:.75,grow:1.5,rot:-w*.5,ttl:.4+random()*.25,fps:22,add:.35})})
  // The door leaves first.
  if(age<.62){
   const q=age/.62,y=1.1+.75*arc(q)*.8
   s.prop('leaf','set1',x-2.15*q**1.4,y,zb+.3+4.6*q**1.25,2.35,2.35,{rot:-age*9.5,order:4})
   s.every('leaf',60,()=>smoke(g,{x:x-2.15*q**1.4,z:zb+.2+4.6*q**1.25},1,{y,wide:.2,size:.34,rise:.1,ttl:.6}))
  }
  if(at(bang+.66)){s.sound('clang',.6);s.shake(.05)}
  if(k>.05){
   // The furnace. It breathes.
   const lick=.12*sin(t*13)+.07*sin(t*29),big=k*(1+.9*exp(-age*5)+(t>beats.leave-.3?.5*ease(beats.leave-.3,beats.leave,t):0))
   for(const [i,dx] of [-.42,.05,.44].entries())s.fire(x+dx,.02,zb+.04+i*.01,1.3*big,(2.15+lick+.35*(i%2))*big,i*2.7,{layer:-1})
   s.fire(x-.95,2.4*k,zb+.03,.8*big,1.05*big,3,{layer:-1});s.fire(x+1.02,2.45*k,zb+.03,.7*big,.95*big,6,{layer:-1})
   for(const side of [-1,1])s.fire(x+side*1.12,0,zb+.05,.8*big,(1.15+lick)*big,side*2+4,{layer:-1})
   s.glow(x,1.1,zb+.02,4.6+lick*2,0xff6a12,.5*k,{layer:-1})
   s.every('ember',24,()=>embers(g,{x,z:zb+.3},1,{y:.2,wide:.9,tall:1.6,rise:1.4,ttl:2}))
   s.every('soot',9,()=>smoke(g,{x,z:zb},1,{y:2.5,wide:.7,rise:1.1,size:.8,color:0x2e2838,ttl:1.7}))
   s.light('fire',x,1.2,zb+.9,0xff7a22,(17+5*lick*8)*k,8)
  }
  s.dim(.52*k*(1-ease(3.6,4.6,t)),x,1.1,z,.36)
  // He is not in a hurry. Every step leaves a little one burning.
  const go=ease(1.8,beats.here,t)
  s.stand(x,mix(zb-.1,z,go))
  for(let i=0;i<8;i++){
   const zf=mix(zb+.25,z+.25,i/7),lit=part(1.95+i*.13,2.2+i*.13,t)*(1-ease(3.9+i*.05,4.4+i*.05,t))
   if(lit>0)for(const side of [-1,1])s.fire(x+side*(.78+.07*sin(i*5)),0,zf,.42*lit,(.52+.12*sin(t*15+i*2))*lit,i*1.7+side)
  }
  if(t<1.72)return
  if(t<beats.here){
   const pace=(t-1.8)*4.6,f=floor(max(0,pace))%4,lit=ease(1.9,2.7,t);steps(s,floor(pace),.4)
   s.pose(f,{loop:true,up:.045*abs(sin(pace*PI)),rot:.028*sin(pace*PI/2),tint:[.1+.9*lit,.05+.95*lit,.08+.92*lit]})
  }else if(t<3.35){s.pose(4);s.every('roll',20,()=>embers(g,{x:x-.72,z:z+.05},1,{y:1.55,wide:.1,ttl:.7}))}
  else if(t<3.78){s.pose(5,{rot:.02*sin(t*26)});s.every('fan',22,()=>smoke(g,{x:x+.6,z:z+.1},1,{y:1.5,wide:.12,rise:.5,out:1.6,size:.35,color:0xb7aebf}))}
  else if(t<4.24){
   s.pose(6);s.glow(x+.62,1.62,z+.05,.7,0xffa733,t<4.04?.8:0)
   if(at(4.04)){smoke(g,{x:x+.62,z:z+.1},6,{y:1.62,wide:.05,rise:.5,size:.28,color:0xd9d2e2});s.sound('puff',.5)}
  }else s.pose(7,{rot:.012*sin(t*9)})
  // And that is the end of the bathroom.
  if(at(4.2)){boom(g,{x,z:zb+.1},{y:1.3,size:2.5});s.sound('boom',.8,1.2);s.shake(.12);embers(g,{x,z:zb+.6},24,{y:.5,wide:1.9,tall:1.8,ttl:1.9})}
 },
 // One week away. He counts from the moment the wheels stop.
 gal(s){
  const {g,t,x,z,at,e}=s,zr=z-1.2,stop=1.28,inn=rush(0,stop,t),off=max(0,t-3.15)
  const jx=x-.35+9.4*(1-inn)-7.4*off**2,brake=thud(t,stop-.12,.05)+.05*(inn>.86&&inn<1?1:0),rolling=inn<.995||off>0
  if(at(.03))s.sound('engine',.5);if(at(.78)){s.sound('skid',.6);s.shake(.04)}if(at(3.1))s.sound('engine',.45,1.15)
  if(jx>x-9){
   s.prop('ride','ride2',jx,.96+(rolling?.035*abs(sin(t*29)):0),zr,3.45,2.07,{rot:brake+(off?-.05*min(1,off*4):0),order:0,shadow:1})
   for(const d of [-1.32,-1.18])s.glow(jx+d,.92,zr+.06,.75,0xfff0b0,.75);s.light('lamps',jx-2,.9,zr+.8,0xffe2a0,7,6)
   s.glow(jx-2.6,.75,zr+.05,3.2,0xffe7a8,.22,{h:.9})
   if(rolling)s.every('tyres',34,()=>smoke(g,{x:jx+(random()<.5?-1:1.15),z:zr+.15},1,{y:.12,wide:.2,rise:.35,out:.9,size:.42,color:0xc9ac82,alpha:.6,ttl:.95}))
  }
  if(at(stop-.05)){dust(g,{x:jx-1,z:zr+.2},1.7);dust(g,{x:jx+1.1,z:zr+.2},1.4);s.shake(.08);s.sound('land',.7)}
  const seat=[jx+.32,.98,zr+.02]
  if(t<stop+.06){s.stand(seat[0],seat[2]);s.pose(0,{up:seat[1]+.03*abs(sin(t*29)),rot:brake*2.2-.05*(1-inn)});return}
  if(t<1.52){s.stand(seat[0],seat[2]);const k=part(stop+.06,1.52,t);s.pose(1,{up:seat[1]-.05*arc(k),sy:1-.07*sin(k*PI)});if(at(1.36))s.sound('hop');return}
  if(t<2.1){
   const k=part(1.52,2.1,t);s.stand(mix(x-.03,x,k),mix(seat[2],z,k))
   s.pose(2,{up:mix(seat[1],0,k)+1.05*arc(k),rot:-.16+.3*k,sy:1+.06*(1-2*k)**2});s.every('air',30,()=>smoke(g,{x:e.x,z:e.z},1,{y:mix(seat[1],0,k)+1.05*arc(k)+.3,size:.24,rise:0,color:0xd8c29a,alpha:.4,ttl:.5}));return
  }
  s.stand(x,z)
  if(at(2.1)){land(s,2,.15);s.sound('boom',.55,1.5);g.fx.push({shock:true,small:1.6,x,z:z+.05,y:0,life:.365,ttl:.365});sparks(g,{x,z:z+.1},16,{y:.06,speed:4,up:1.4})}
  if(at(2.62)){s.sound('scan',.25);mote(g,'flare',{x:x-.3,z:z+.05},{y:1.15,size:.75,spin:3,add:1,ttl:.34,color:0xd8f8ff})}
  if(t<2.55)s.pose(3,{sy:1-.1*exp(-(t-2.1)*8)});else if(t<beats.here)s.pose(4)
  else if(t<3.42){s.pose(5);if(at(2.94))s.sound('rack',.8,1.1)}
  else if(t<3.6)s.pose(6,{rot:-.05+.16*part(3.5,3.6,t)})
  else if(!e.change&&t<3.93)s.pose(7)
  // The bag knows where it lives.
  const q=part(3.6,4.02,t)
  if(q>0&&t<4.7){
   const bx=mix(x+.8,x+1.85,q),bz=mix(z+.05,z-.5,q),by=.34+.75*arc(q)+(1-q)*.62,sink=ease(4.35,4.7,t)
   s.prop('bag','set5',bx,by*(1-sink)-.1*sink,bz,.95*(1-.5*sink),.95*(1-sink)*(1-.18*exp(-max(0,t-4.02)*9)*(q>=1?1:0)),{rot:(1-q)*-4.6,order:0,shadow:.7})
   if(at(4.02)){dust(g,{x:bx,z:bz+.05},1.1);s.sound('land',.55);s.shake(.045)}
  }
  if(at(3.93)){e.change=1.26;s.a.pose=null}
  if(e.change>0||t>4)s.a.pose=null
  if(at(4.7))confetti(g,{x,z:z+.1},20,{y:1.1,colors:[0xffd23f,0x50ffff,0xfff6d6],up:2,out:2.2})
 },
 // Zero carbs. The scale has never seen anything like it.
 michael(s){
  const {g,t,x,z,at,e}=s,zb=z-back,k=scenery(s,'door4',{w:3.1,rot:thud(t,1.42,.012)+thud(t,2.1,.02)})
  const px=x-.5,plate=.36,show=ease(.5,1.1,t)*(1-ease(4.1,4.6,t))
  beam(s,1,-1.25,.62+.3*sin(t*2.1),0xffd488,.34*show);beam(s,2,1.25,-.62+.3*sin(t*1.7+1),0xff8d5a,.34*show);s.dim(.34*show,x,1.1,z,.36)
  // It goes round a few times and gives up.
  if(k>.5){
   const spin=t<1.42?0:t<2.1?-(t-1.42)*24:-2*PI*2+.5*thud(t,2.1,2.4),cx=x-.09,cy=3.1*k*.796,r=.24
   s.prop('needle','blank',cx+sin(-spin)*r*.5,cy+cos(spin)*r*.5,zb+.03,.05,r,{rot:spin,tint:[1,.12,.12],order:1})
  }
  if(t<1.12){
   if(t<.45)return
   const q=part(.45,1.12,t),n=floor((t-.45)*15);s.stand(mix(x-4.4,px-.42,q),zb+.35);steps(s,floor(n/4),.3);s.pose('run-michael'+n%8,{loop:true,up:.03*abs(sin(n))});return
  }
  if(t<1.42){const q=part(1.12,1.42,t);s.stand(mix(px-.42,px,q),zb+.2);s.pose(0,{up:plate*q+.16*arc(q)});return}
  if(t<2.1){
   if(at(1.42)){s.sound('clang',.4,.8);s.shake(.04)}
   s.every('tick',18,()=>s.sound('clink',.12,1.4+random()));s.stand(px+.006*sin(t*90),zb+.2);s.pose(1,{up:plate,sy:1+.035*ease(1.42,2,t),sx:1-.03*ease(1.42,2,t)});return
  }
  if(t<2.6){
   if(at(2.1)){s.sound('bell',.6);confetti(g,{x:px,z:zb+.3},26,{y:1.9,colors:[0xffc540,0xfff3c4,0xff7a3a]})}
   for(const [b,dx,y] of [[2.12,-1.5,1.5],[2.22,1.6,1.2],[2.33,-.9,2.2],[2.42,1.1,1.9],[2.52,-1.8,.9]])if(at(b)){snapshot(g,{x:x+dx,y,z:z+.3});s.sound('snapshot',.4);s.flash=1}
   s.stand(px,zb+.2);s.pose(2,{up:plate,sy:1+.02*sin(t*30)});s.light('flash',x,1.8,z+1,0xeaf6ff,14*abs(sin(t*21)),7);return
  }
  if(t<beats.here){const q=part(2.6,beats.here,t);s.stand(mix(px,x,q),mix(zb+.2,z,q));s.pose(0,{up:plate*(1-q)+.72*arc(q),rot:-.12*arc(q)});if(at(2.62))s.sound('hop');return}
  s.stand(x,z);if(at(beats.here))land(s,1.6,.1)
  if(t<3.28)s.pose(3);else if(t<3.62)s.pose(4,{rot:.03})
  // A loaf of bread would like a word. It gets one.
  const hit=3.86,q=part(3.02,3.7,t),gone=max(0,t-hit)
  if(t>3.02&&gone<.75){
   const hops=abs(sin(q*PI*3)),lx=gone?x+1.02+gone*7.5:mix(x+3.1,x+1.02,q),ly=gone?.55+gone*6.2-gone*gone*6:.42+.3*hops+(t>3.7?.05*abs(sin(t*30)):0)
   s.prop('bread','gag5',lx,ly,z+.04-gone*3,.92*(gone?1+.5*exp(-gone*14):1),.92*(gone?1-.35*exp(-gone*14):1-.1*(1-hops)*(q<1?1:0)),{rot:gone?-gone*21:.08*sin(t*22),order:2,shadow:.7})
   if(gone)s.every('crumbs',55,()=>mote(g,'pixel',{x:lx,z:z-gone*3},{y:ly,vx:(random()-.5)*2,vy:random(),g:5,size:.05+.05*random(),spin:6,flip:9,color:random()<.5?0xe7b266:0xb9742c,floor:.03,ttl:.9}))
  }
  for(const b of [3.25,3.47,3.7])if(at(b)){s.sound('step',.6,1.3);dust(g,{x:mix(x+3.1,x+1.02,part(3.02,3.7,t)),z:z+.1},.4)}
  if(t>=3.62&&t<4.26)s.pose(5,{rot:t<hit?-.05*part(3.62,hit,t):.05*exp(-(t-hit)*8)})
  if(at(hit)){
   g.fx.push({star:true,crit:true,x:x+.92,y:.95,z:z+.14,size:1.5,ttl:.2,life:.2});mote(g,'ring',{x:x+.92,z:z+.14},{y:.95,size:.7,grow:7,color:0xffe9b8,add:1,ttl:.24});confetti(g,{x:x+.85,z:z+.1},34,{y:.95,colors:[0xe7b266,0xffdf9c,0xb9742c],up:3,out:3.2});sparks(g,{x:x+.85,z:z+.1},14,{y:.95,speed:4,way:PI/2,wide:1.6})
   s.sound('blam',.9,1.1);s.sound('crash',.4,1.3);s.shake(.13);g.word({x:x+.7,z},'NO CARBS!',1.3)
  }
  if(t>=4.26&&t<4.72){s.pose(6,{sx:1+.03*sin(t*50)});if(at(4.28)){sparks(g,{x,z:z+.15},14,{y:1.02,speed:2.6});s.sound('rack',.7,.9);s.shake(.04)}}
  if(t>=4.72)s.pose(7,{loop:true,up:.05*abs(sin((t-4.72)*13)),rot:.03*sin((t-4.72)*13)})
 },
 // He did unplug it. In a way.
 sean(s){
  const {g,t,x,z,at,e}=s,zr=z-1.25,stop=1.45,inn=rush(0,stop,t),off=max(0,t-4.02)
  const cx=x-.45+9.6*(1-inn)-8.5*off**2,rolling=inn<.99||off>.01
  // The post is still attached, and it was attached to the car park.
  const drag=t<stop?cx+2.75+.35*(1-inn):off?cx+2.75+.5*min(1,off*2.4):mix(x+2.3,x+1.92,over(stop,stop+.25,t)),hop=rolling?.13*abs(sin(t*17)):.0
  if(at(.03))s.sound('hum',.5);if(at(.5))s.sound('skid',.4,1.3);if(at(4))s.sound('hum',.45)
  if(cx>x-9.5){
   s.prop('ride','ev',cx,.985+(rolling?.012*sin(t*37):0),zr,3.75,2.25,{rot:-.02*thud(t,stop,1)+(off?.02:0),order:0,shadow:1})
   for(const d of [-1.72])s.glow(cx+d,.93,zr+.05,.95,0x7ffcff,.8);s.glow(cx,.12,zr+.05,4.4,0x2ff0ff,.35,{h:.5});s.light('car',cx-1.4,.6,zr+.9,0x5ff4ff,8,6)
   s.rope('cable',[cx+1.42,.97,zr+.05],[drag-.12,.82+hop,zr+.12],0x1c1a26,{width:.055,sag:.22})
   s.prop('post','set4',drag,.86+hop,zr+.1,1.75,1.75,{rot:(rolling?-.16+.1*sin(t*17):thud(t,stop+.2,.14)),order:0,shadow:.7})
   if(rolling){
    s.every('scrape',46,()=>sparks(g,{x:drag-.1,z:zr+.2},1,{y:.06,speed:4,up:2.6,way:PI/2,wide:1.3,color:0xffe36a}))
    s.every('rubble',16,()=>smoke(g,{x:drag,z:zr+.15},1,{y:.1,rise:.4,size:.4,color:0x9a8f86,ttl:.9}))
   }
   if(t<3.3||t>4)s.every('live',5,()=>zap(g,{x:drag+.42,z:zr+.15},{y:.85+hop,size:.55}))
  }
  if(at(stop+.2)){s.sound('clang',.6,.8);s.shake(.07);dust(g,{x:x+1.9,z:zr+.2},1);boom(g,{x:x+1.7,z:zr+.2},{y:.5,size:.7,ring:false})}
  if(t<1.62){return}
  const walk=ease(1.62,2.5,t)
  if(t<2.5){const n=(t-1.62)*4.4;s.stand(mix(x-1.75,x,walk),mix(zr+.3,z,walk));steps(s,floor(n),.25);s.pose(0,{loop:true,up:.05*abs(sin(n*PI)),rot:.035*sin(n*PI)});return}
  s.stand(x,z)
  if(t<beats.here){s.pose(1);if(at(2.5)){s.sound('warn');g.word({x:x+.2,z},'!?',1)}return}
  if(t<3.34){
   if(at(beats.here))s.sound('creak',.4)
   s.pose(2,{rot:-.03-.05*ease(3,3.3,t)+.012*sin(t*70)*ease(3,3.3,t),sx:1+.03*ease(3,3.3,t)});if(t>3.1)s.every('arcs',16,()=>zap(g,{x:x+.75,z:z+.1},{y:1.05,size:.5}));return
  }
  // It was off, he said. It was not off.
  if(t<4.02){
   if(at(3.34)){s.sound('zap',.7);s.shake(.12)}if(at(3.64)){s.sound('zap',.7,1.2);s.shake(.1)}
   const bones=floor(t*15)%2;s.stand(x+.05*sin(t*97),z);s.pose(bones?4:3,{loop:true,up:.16+.05*sin(t*60),sx:1.05,sy:1.05})
   s.every('bolt',15,()=>zap(g,{x:x+(random()-.5)*.7,z:z-.12},{y:.6+random()*.9,size:2.5}));s.every('front',5,()=>zap(g,{x:x+(random()<.5?-.7:.7),z:z+.1},{y:.5+random(),size:.95}));s.every('sp',40,()=>sparks(g,{x,z:z+.1},1,{y:1,speed:4,color:0x8df3ff}))
   s.glow(x,1,z-.05,4.6,0x42c8ff,.4+.35*bones,{layer:-1});s.light('zap',x,1.3,z+.7,0x7fe6ff,bones?26:8,9);s.dim(.6,x,1,z,.34);s.split=.05;return
  }
  if(at(4.02)){boom(g,{x,z:z-.15},{y:1,size:1.7});smoke(g,{x,z:z+.1},7,{y:.5,wide:.4,tall:.8,rise:1.1,size:.4,color:0x3c3646,ttl:.9});s.sound('boom',.6,1.5);s.shake(.1)}
  if(t<4.46){s.pose(5);s.every('hair',26,()=>smoke(g,{x,z:z+.03},1,{y:1.75,wide:.18,rise:1,size:.3,color:0x4a4452,ttl:1.1}))}
  else if(t<4.78){s.pose(6,{rot:.07*sin(t*64)});if(at(4.47))s.sound('whiff',.4,1.5);s.every('ash',40,()=>confetti(g,{x,z:z+.1},1,{y:1.1,colors:[0x3a3440,0x5b5262],up:1,out:2}))}
  else{s.pose(7);if(at(4.8)){s.sound('ping',.5);mote(g,'flare',{x:x+.62,z:z+.1},{y:1.42,size:.9,spin:2,add:1,ttl:.36})}}
 },
 // Soundcheck.
 daniel(s){
  const {g,t,x,z,at,e}=s,zr=z-.55,jump=1.36,inn=rush(0,1.5,t),bx=x+1.15+8.6*(1-inn)
  const lights=ease(1.9,2.3,t)*(1-ease(4.4,5,t))
  if(at(.03))s.sound('bell',.5);if(at(.55))s.sound('bell',.4);if(at(1.05))s.sound('skid',.5,1.4)
  if(t<jump){
   const f=t<1.02?floor(t*14)%6:6;s.a.pose=null;e.ghost=true;s.stand(bx,zr)
   s.prop('ride','bike'+f,bx,.97,zr,2,2,{rot:f===6?.05:0,order:1,shadow:.8});s.glow(bx-.85,.95,zr+.05,.8,0xfff2ba,.7);s.light('lamp',bx-1.4,.9,zr+.4,0xffe7a8,6,5)
   if(t>1.02)s.every('skid',44,()=>smoke(g,{x:bx+.55,z:zr+.1},1,{y:.08,rise:.3,out:.8,size:.36,color:0xbdb2a6,ttl:.8}))
   return
  }
  // The bicycle was not told about this part.
  const q=t-jump,rx=bx-6.2*q
  if(q<1.1)s.prop('ride','ride3',rx,.58+.05*abs(sin(t*20)),zr-.1,1.95,1.17,{rot:.12*sin(t*9)+q*.1,order:0,shadow:.8})
  if(at(jump+.95)){s.sound('crashkit',.5);s.sound('bell',.35);s.shake(.05)}
  if(at(jump))s.sound('hop')
  const top=2.12
  beam(s,1,-1.7,.75+.35*sin(t*4),0xff4fd0,.36*lights);beam(s,2,1.7,-.75+.35*sin(t*4.4),0x4fd8ff,.36*lights);beam(s,3,0,.3*sin(t*3),0xffb03a,.3*lights);s.dim(.42*lights,x,1.1,z,.38)
  if(t<top){
   const k=part(jump,top,t);s.stand(mix(bx,x+.1,k),mix(zr,z-.75,k));s.pose(k<.36?0:1,{up:.5*(1-k)+1.25*arc(k),rot:k<.36?-.12:.03*sin(t*30)})
   if(at(1.76)){snapshot(g,{x:e.x,y:2,z:e.z+.1});s.sound('riff',.4,1.2)}return
  }
  if(t<beats.here){
   const k=rush(top,beats.here,t);if(at(top)){land(s,1.5,.1);s.sound('skid',.5,.9)}
   s.stand(x,mix(z-.75,z,k));s.pose(floor(t*13)%2?3:2,{loop:true,rot:-.1*(1-k),up:.012*sin(t*60)})
   s.every('knees',60*(1-k)+4,()=>sparks(g,{x:x+(random()<.5?-.25:.3),z:e.z},1,{y:.04,speed:4.5,up:1.8,way:0,wide:2.4}));return
  }
  s.stand(x,z)
  // Power chord. The fire department has been told.
  for(const [i,b] of [3.14,3.72].entries())if(at(b)){
   s.sound('riff',.8,i?1.12:.9);s.sound('boom',.6,1.4);s.shake(.13);g.fx.push({shock:true,small:1.9,x,z:z+.05,y:0,life:.4,ttl:.4});zap(g,{x:x-.15,z:z+.1},{y:.8,size:1.7,n:3});sparks(g,{x:x-.15,z:z+.1},20,{y:.8,speed:4})
   for(const side of [-1,1]){boom(g,{x:x+side*1.75,z:z-.5},{y:.4,size:1.1,ring:false});embers(g,{x:x+side*1.75,z:z-.5},12,{y:.6,wide:.3,tall:1.6,rise:2,ttl:1.4})}
   for(let n=0;n<6;n++)mote(g,'note',{x:x-.1,z:z+.15},{y:.9,vx:(n-2.5)*.75,vy:1.3+random(),g:-.2,drag:.5,size:.24+.1*random(),spin:(n-2.5)*.5,color:[0xffa742,0xff4fd0,0x4fd8ff][n%3],ttl:1.25,wave:2})
  }
  for(const b of [3.14,3.72]){
   const jet=max(0,1-abs((t-b-.16)/.3))
   if(jet>0)for(const side of [-1,1]){s.fire(x+side*1.75,0,z-.5,.95*jet,3*jet,side+3,{lit:1.2});s.light('jet'+side,x+side*1.75,1.4,z-.1,0xff8a2a,20*jet,7)}
  }
  if(t<3.14)s.pose(4,{sy:1+.05*part(2.9,3.14,t)});else if(t<3.5)s.pose(5,{sx:1.04});else if(t<3.72)s.pose(4);else if(t<4.08)s.pose(5,{sx:1.04})
  else if(t<4.66){s.pose(6,{up:.03*abs(sin(t*18))});if(at(4.1))s.sound('riff',.5,1.5);s.every('fall',50,()=>sparks(g,{x:x+(random()<.5?-1.75:1.75),z:z-.5},1,{y:2.6,speed:.7,up:1.2,ttl:.9}));s.every('shine',8,()=>mote(g,'flare',{x:x-.1+random()*.6,z:z+.1},{y:1.85+random()*.2,size:.5,spin:2,add:1,ttl:.2}))}
  else s.pose(7)
 },
 // Mincha is quiet. Then the smell reaches him.
 yehuda(s){
  const {g,t,x,z,at,e}=s,zb=z-back,turn=part(2.42,2.72,t),grill=turn>=.5
  const k=scenery(s,grill?'set2':'door3',{w:grill?3.05:2.95,flip:max(.03,abs(cos(turn*PI))),rot:thud(t,2.72,.02)})
  const cold=ease(.7,1.3,t)*(1-turn),hot=(grill?1:0)*k
  if(turn<.35)sign(s,'מנחה','#ffe2a0',k,{high:.84,wide:.3});else if(turn>.65)sign(s,'על האש','#fff3c9',k,{high:.835,wide:.3,w:3.05})
  s.glow(x+.42,1.55,zb+.05,2.3,0xffdf9c,.38*cold);s.light('lamp',x+.4,1.7,zb+.9,0xffd79a,8*cold,6);s.dim(.3*cold+.2*hot,x,1.2,z,.36)
  s.every('motes',7*cold,()=>embers(g,{x,z:zb+.6},1,{y:.5,wide:1.1,tall:1.4,rise:.15,color:0xffeec2,ttl:2,size:.022}))
  if(at(2.42)){s.sound('creak',.6);s.shake(.05)}
  if(at(2.6)){s.sound('sizzle',.7);s.sound('roar',.35);dust(g,{x,z:zb+.2},1.6);embers(g,{x,z:zb+.4},22,{y:.9,wide:.9,tall:.6});s.shake(.06)}
  if(hot>0){
   const flare=1+.6*max(0,thud(t,3.52,1))+(t>3.5&&t<3.85?.7:0)
   for(const [i,dx] of [-.55,-.18,.2,.55].entries())s.fire(x+dx,.98*k,zb+.03,.42*k*flare,(.5+.13*sin(t*14+i*2))*k*flare,i*2.1,{layer:-1})
   s.glow(x,1.15,zb+.04,3,0xff7a26,.4*k,{layer:-1});s.light('grill',x,1.4,zb+.8,0xff8a34,(13+3*sin(t*23))*k,7)
   s.every('steam',12,()=>smoke(g,{x,z:zb+.1},1,{y:1.3,wide:.6,rise:1,size:.5,color:0xb7aeb8,alpha:.45}))
  }
  if(t<.95)return
  if(t<1.72){const n=(t-.95)*2.7,q=ease(.95,1.72,t);s.stand(mix(x-.42,x-.3,q),mix(zb+.05,z-.62,q));steps(s,floor(n),.22);s.pose(0,{loop:true,up:.035*abs(sin(n*PI)),rot:.02*sin(n*PI),tint:[.3+.7*q,.28+.72*q,.35+.65*q]});return}
  if(t<2.05){s.stand(x-.3,z-.62);s.pose(1);if(at(1.74)){s.sound('knock',.5,1.5);smoke(g,{x:x-.2,z:z-.55},5,{y:1.1,wide:.1,rise:.2,size:.22,color:0xd9cdb4})}return}
  // A smell has a shape, if you are hungry enough.
  if(t<3.12)for(let i=0;i<9;i++){
   const w=part(2+i*.03,2.2+i*.03,t)*(1-ease(2.95,3.12,t)),u=i/8
   s.a.set.push({mote:'cloud',life:1,ttl:.8,x:mix(x+1.05,e.x+.5,u)+.05*sin(t*7+i),y:mix(1.15,1.5,u)+.17*sin(t*6-i*1.1),z:mix(zb+.3,e.z+.1,u),size:.42+.07*sin(i*3),rot:i+t,color:0xffd9a0,add:.45,alpha:w})
  }
  if(t<2.42){s.stand(x-.3,z-.62);s.pose(2,{sy:1+.03*sin(part(2.05,2.42,t)*PI)});if(at(2.08))s.sound('sniff',.5);return}
  if(t<3.1){const q=ease(2.42,3.1,t);s.stand(x-.3*(1-q)+.34*sin(q*PI),mix(z-.62,z,q));s.pose(3,{up:.34*arc(min(1,q*1.05))+.04*sin(t*9),rot:.05*sin(t*5)});return}
  s.stand(x,z);if(at(3.1)){land(s,1,.04)}
  if(t<3.52){s.pose(4,{up:.05*abs(sin((t-3.1)*15))});if(at(3.12)){s.sound('perfect',.5);for(let i=0;i<5;i++)mote(g,'flare',{x:x+(i-2)*.3,z:z+.1},{y:1.55+.2*sin(i*2),size:.5,vy:.4,spin:2,color:0xffe14c,add:1,ttl:.4+i*.05})}}
  else if(t<3.95){s.pose(5,{rot:.03*sin(t*11)});if(at(3.52)){s.sound('sizzle',.6,1.2);embers(g,{x:x+.72,z:z+.05},10,{y:1.6,wide:.15,rise:1.3})}s.every('meat',14,()=>smoke(g,{x:x+.72,z:z+.05},1,{y:1.75,wide:.1,rise:.8,size:.22,color:0xe9dfd2,alpha:.5}))}
  else if(t<4.5){s.pose(6,{loop:floor(t*9)%2===1,rot:.02*sin(t*22)});s.every('spin',13,()=>s.sound('whiff',.12,1.5))}
  else{s.pose(7);for(const b of [4.55,4.72])if(at(b)){s.sound('clink',.6,1.2);sparks(g,{x:x-.72,z:z+.1},7,{y:1.35,speed:2})}}
 },
 // The carpet is hired. The cans are not.
 tal(s){
  const {g,t,x,z,at,e}=s,zr=z-1.25,stop=1.4,inn=rush(0,stop,t),off=max(0,t-3.55),rolling=inn<.99||off>0
  const cx=x-.98+9.8*(1-inn)-6.4*off**2,dx=x+.2
  if(at(.03))s.sound('engine',.4,.7);if(at(3.5))s.sound('engine',.4,.8)
  if(cx>x-9.5){
   s.prop('ride','ride0',cx,1.53*.99+(rolling?.014*sin(t*27):0)-.02,zr,5.3,3.18,{rot:.01*thud(t,stop,1),order:0,shadow:1})
   s.glow(cx-2.35,.86,zr+.05,1.1,0xfff0c0,.85);s.glow(cx-3.4,.7,zr+.04,3.2,0xffeab8,.26,{h:1});s.light('lamps',cx-2.6,.9,zr+.8,0xffe6b0,7,6);s.light('cabin',cx+1.2,1,zr+.8,0xffc36a,5,4)
  }
  // Red carpet, out of the car and up to your shoes.
  const roll=rush(1.3,1.95,t)*(1-ease(4.3,4.8,t)),far=2.9*roll
  if(roll>.01){
   s.floor('carpet','carpet',dx,zr+.35+far/2,1.02,far,{print:far/2.9,order:0});if(t<2)s.prop('roll','carpetroll',dx,.02+.12*(1.3-roll*.85),zr+.35+far,1.08,.24*(1.3-roll*.85),{order:1,shadow:.6})
   if(at(1.32))s.sound('whoosh',.35)
  }
  for(const [b,fx,y] of [[1.7,-1.6,1.3],[1.82,1.7,1.7],[1.95,-1,2.1],[2.06,1.3,1],[2.2,-1.75,1.8],[3.05,1.7,1.6],[4.62,-1.6,1.5],[4.78,1.5,2]])if(at(b)){snapshot(g,{x:x+fx,y,z:z+.35});s.sound('snapshot',.35)}
  if(t<1.55)return
  if(t<1.92){const q=ease(1.55,1.92,t);s.stand(dx,mix(zr+.12,z-.7,q));s.pose(0,{up:.16*arc(q)+.12*(1-q)});if(at(1.56))s.sound('bottle',.8,1);return}
  s.stand(mix(dx,x,ease(2.36,2.86,t)),mix(z-.7,z,ease(2.36,2.86,t)))
  if(t<2.36){if(at(1.92))land(s,.6,.02);s.pose(1);if(at(2.02)){s.sound('scan',.22);mote(g,'flare',{x:e.x-.1,z:e.z+.1},{y:1.55,size:.8,spin:3,add:1,ttl:.3})}return}
  // The door was load-bearing.
  for(const [b,n] of [[2.36,9],[2.48,8],[2.6,7],[2.76,5],[2.98,3],[3.5,1]])if(at(b))spill(g,{x:dx+.1,z:zr+.25},n,{y:.42,tall:.75,up:2.8,out:n>1?2.3:1.2,way:PI,wide:2.3,ttl:n>1?3.6:3})
  if(t<beats.here){s.pose(2,{rot:.09*sin(t*21),up:.05*abs(sin(t*17))});if(at(2.38))s.shake(.05);return}
  if(t<3.24){s.pose(3);if(at(beats.here)){s.sound('clink',.6);mote(g,'flare',{x:x-.72,z:z+.1},{y:1.02,size:.7,spin:2,add:1,ttl:.3})}}
  else if(t<3.72){
   s.pose(4,{rot:.03*sin(t*60)});if(at(3.25)){s.sound('fizz',.9);s.sound('snap',.3);s.shake(.03)}
   s.every('spray',120,()=>mote(g,'pixel',{x:x-.2,z:z+.12},{y:.98,vx:(random()-.6)*1.3,vy:3.1+random()*1.4,vz:random()*.7,g:7,size:.03+.04*random(),color:random()<.6?0xf8efe0:0x8a4a2a,alpha:.95,spin:5,floor:.03,ttl:.9}))
   s.every('foam',30,()=>mote(g,'cloud',{x:x-.2,z:z+.1},{y:1.05,vx:(random()-.5)*.6,vy:2.2,g:2.5,size:.16,grow:.5,color:0xfff8ea,alpha:.9,ttl:.45}))
  }else if(t<4.18){s.pose(5,{rot:.03+.03*sin(t*12)});for(const b of [3.8,3.95,4.09])if(at(b))s.sound('gulp',.4,.9+random()*.2)}
  else if(t<4.54){s.pose(6,{sx:1+.02*sin(t*80)});if(at(4.3)){s.sound('crush',.6);sparks(g,{x:x-.2,z:z+.1},8,{y:1.62,speed:2,color:0xe8ecf4});s.shake(.03)}}
  else{s.pose(7);if(at(4.56)){confetti(g,{x,z:z+.1},46,{y:1.9,colors:[0xffe29a,0xffc23a,0xfffbe8,0xe0483a],up:3,out:2.6});s.sound('royal',.35,1.3)}}
 },
 // He left a tip. It was "good luck".
 yaron(s){
  const {g,t,x,z,at,e}=s,zb=z-back,k=scenery(s,'door2',{w:3.05}),on=t>.62&&(t>1.12||floor(t*27)%3!==0)
  if(at(.62))s.sound('neon',.4);if(at(.86))s.sound('neon',.3,1.2);if(at(1.12))s.sound('neon',.4,.9)
  sign(s,'LUX',on?'#ff2f6e':'#6d2036',k,{high:.74,wide:.4,w:3.05,alpha:on?1:.7})
  if(on&&k>.4){s.glow(x,2.33*k,zb+.05,2.5,0xff3f86,.5*k,{h:1.1});s.glow(x,1.1,zb+.04,2.7,0xffc46a,.34*k,{layer:-1});s.light('neon',x,2.3,zb+.9,0xff5a98,8*k,6);s.light('hall',x,1,zb+.9,0xffbd62,8*k,6)}
  s.dim(.26*k*ease(.5,1,t),x,1.2,z,.38)
  // The bill comes after him, and it is longer than the room.
  const out=rush(1.72,2.7,t),kept=1-part(3.18,3.42,t),far=3.7*out
  if(out>0&&kept>0){
   s.floor('bill','bill',x+.42,zb+.35+far/2,.62,far*kept,{print:far/3.7,order:0});s.prop('billroll','billroll',x+.42,.1*(1.4-out*.85),zb+.35+far,.66,.2*(1.4-out*.85),{order:out<.95?1:2,shadow:.4,alpha:kept})
   if(at(1.74))s.sound('printer',.5)
  }
  if(t<.95)return
  if(t<1.5){const q=ease(.95,1.5,t);s.stand(x,mix(zb+.02,zb+.2,q));s.pose(0,{tint:[.35+.65*q,.3+.7*q,.3+.7*q],rot:.02*sin(t*8)});return}
  if(t<2.12){s.stand(x-.05,zb+.22);s.pose(1,{rot:.05*sin(t*17)});if(at(1.52))s.sound('toast',.3,1.4);return}
  if(t<2.62){
   const q=part(2.12,2.62,t);if(at(2.12))s.sound('hop');s.stand(mix(x-.05,x,q),mix(zb+.22,z,q));s.pose(2,{up:1.1*arc(q),rot:.12-.25*q});return
  }
  s.stand(x,z);if(at(2.62))land(s,1.4,.08)
  if(t<3.16)s.pose(3,{sy:1-.04*sin(part(2.62,3.16,t)*PI)})
  else if(t<3.66){
   s.pose(4,{rot:-.03});if(at(3.18)){s.sound('whoosh',.5,1.2);s.shake(.03)}
   s.every('paper',46*(t<3.45?1:0),()=>mote(g,'pixel',{x:x+.6+random()*.4,z:z+.1},{y:.6+random()*1.3,vx:.6+random()*2.4,vy:1+random()*2,vz:(random()-.3)*1.6,g:1.6,drag:1,size:.1+.09*random(),flip:7+random()*8,spin:3,color:random()<.8?0xfffdf2:0xff87ce,floor:.03,ttl:1.8}))
  }else if(t<4.04){s.pose(5);if(at(3.68)){s.sound('rack',.6,1.3);mote(g,'flare',{x:x-.12,z:z+.12},{y:1,size:1.1,spin:3,add:1,ttl:.36})}}
  else if(t<4.72){
   const n=(t-4.04)*3;s.pose(6,{rot:.015*sin(n*PI*2)});if(floor(n)!==s.a.taps){s.a.taps=floor(n);s.sound('ping',.4,1+.12*floor(n))}
   s.prop('ball','ball',x+.63,1.12+.55*arc(n%1),z+.08,.13,.13,{order:3})
  }else{s.pose(7,{loop:true,rot:.02*sin((t-4.72)*16),up:.02*abs(sin((t-4.72)*16))});if(at(4.73))s.sound('step',.6)}
 },
 // Who walked whom.
 yariv(s){
  const {g,t,x,z,at,e}=s,brake=1.5,run=t<brake,jx=x-1.5+(run?7.4*(1-t/brake)**1.25:0),gone=max(0,t-4.1)
  const dogx=jx-7.5*gone**1.5,zj=z-.35,frame=run||gone>.12?'run-jesse'+floor(t*(run?19:15))%8+'L':t<brake+.3?'jesse4':t<3.6?(floor(t*5)%2?'jesse0':'jesse5'):'jesse1'
  if(at(.05))s.sound('jesse',.6,1.1);if(at(.6))s.sound('skid',.4,1.2);if(at(brake)){s.sound('skid',.6,1.5);dust(g,{x:jx-.3,z:zj+.1},1.3);s.shake(.05)}if(at(3.62))s.sound('jesse',.5);if(at(4.12))s.sound('jesse',.4,1.2)
  if(dogx>x-7)s.prop('dog',frame,dogx,.5+(run?.05*abs(sin(t*19)):0),zj,1.35,1.35,{rot:t>brake&&t<brake+.25?-.12:0,order:t>brake?0:1,shadow:.8})
  const leash=(px,py,sag,pz=z-.24)=>s.rope('leash',[jx+.18,.66,zj+.03],[px,py,pz],0xff4f8b,{width:.03,sag})
  if(run){
   // Heels down, leaning back, no effect whatsoever.
   const hop=.2*max(0,sin(t*11)),px=jx+1.9;s.stand(px,z-.3);s.pose(floor(t*7)%3===2?1:0,{loop:true,up:.03+hop,rot:.05*sin(t*13)});leash(px-.72,.98+hop,.03)
   s.every('ski',46,()=>smoke(g,{x:px-.35,z:z-.15},1,{y:.08,rise:.55,out:.5,wide:.15,size:.42,color:0xcbb48e,alpha:.62,ttl:.9}));s.every('soles',34,()=>sparks(g,{x:px-.5,z:z-.15},1,{y:.04,way:PI/2,wide:1,speed:3,up:1.7}));return
  }
  // She stopped. He did not, until the leash did.
  const fly=part(brake,1.86,t),roll=part(1.86,2.62,t)
  if(fly<1){const px=mix(jx+1.9,x-1.25,rush(0,1,fly)),up=.35+.95*arc(fly*.85+.08);s.stand(px,mix(z-.3,z,fly));s.pose(2,{up,rot:-.16+.34*fly,sx:1.05});leash(px-.75,up+.72,.12*(1-fly));if(at(brake+.02))s.sound('whoosh',.5);return}
  if(at(1.86)){s.sound('boing',.6);s.shake(.05);g.word({x:x-1.1,z},'BOING',1.1);mote(g,'flare',{x:x-1.6,z:z+.1},{y:1.1,size:.8,spin:3,add:1,ttl:.2})}
  if(roll<1){
   const hop=abs(cos(roll*PI*1.5))*(1-roll)*.95;s.stand(mix(x-1.25,x,roll*(2-roll)),z);if(at(2.12)){land(s,1.4,.1);s.sound('blam',.45,.9)}if(at(2.42))land(s,1,.06)
   s.pose(3,{loop:true,up:hop+.08,rot:-roll*PI*3,sx:1.02});s.every('tumble',24*(1-roll),()=>dust(g,{x:e.x,z:z+.05},.4));return
  }
  s.stand(x,z);if(at(2.62)){land(s,1.2,.06);s.sound('knock',.5,.8)}
  if(t<3.36){
   s.pose(4,{rot:.05*sin(t*5),sy:1-.12*exp(-(t-2.62)*8)})
   for(let i=0;i<4;i++){const r=t*5+i*PI/2;s.a.set.push({mote:'flare',x:x-.05+.45*cos(r),y:1.52+.05*sin(t*7+i),z:z+.4*sin(r),size:.34,rot:r,color:0xffe14c,add:.6,alpha:.95})}
  }else if(t<3.8){s.pose(5);if(at(3.38))s.sound('creak',.25,1.3)}
  else if(t<4.42){s.pose(6,{rot:.03*sin(t*24)});for(const b of [3.86,4.04,4.22])if(at(b)){smoke(g,{x:x+.1,z:z+.12},5,{y:.55,wide:.3,rise:.25,out:1.3,size:.2,grow:.5,color:0xcbb48e,alpha:.5,ttl:.6});s.sound('pat',.4)}}
  else s.pose(7,{sy:1+.012*sin(t*4)})
 },
 // Have you tried turning it off.
 amir(s){
  const {g,t,x,z,at,e}=s,zb=z-back,fall=min(1,t/.34)**2,open=1.5,lit=t>=open
  // It is delivered from above, without asking.
  if(at(.34)){s.sound('boom',.8,.9);s.shake(.16);dust(g,{x,z:zb+.2},2.3);sparks(g,{x,z:zb+.3},18,{y:.05,speed:5,up:1.6});g.fx.push({shock:true,small:1.9,x,z:zb+.2,y:0,life:.4,ttl:.4})}
  const night=ease(.2,.7,t)*(1-ease(2.7,4.2,t)),gone=ease(beats.leave,beats.leave+.42,t)**2,k=1-gone,jolt=[.98,1.14,1.28,1.4].reduce((n,b)=>n+thud(t,b),0)
  s.dim(.66*night,x,1.2,zb+.4,.33)
  if(k>.01){
   const squash=1-.1*max(0,thud(t,.34,1.4))
   s.prop('door',lit?'door5':'set3',x,3.2*k*squash/2-.02+6*(1-fall),zb,3.2*(2-squash),3.2*k*squash,{rot:jolt*.03,order:0,shadow:1})
  }
  if(at(beats.leave+.12)){dust(g,{x,z:zb+.1},1.8);s.sound('whiff',.4,.6)}
  if(!lit&&t>.55){
   // Row by row. Every one of them is a server somebody forgot about.
   for(let r=0;r<8;r++)if(t>.58+r*.1)for(const side of [-1,1])for(let c=0;c<2;c++){
    const busy=sin(t*(17+r*3+c*7)+r*2.3+side)>-.4
    s.a.set.push({mote:'pixel',x:x+side*(1.02+c*.14),y:.62+r*.24,z:zb+.05,size:.07,color:r%3===2?0xff9a3d:0x5ffcff,add:.7,alpha:busy?1:.25})
   }
   for(let r=0;r<8;r++)if(at(.58+r*.1))s.sound('boot',.35,1+r*.11)
   s.glow(x,1.1,zb+.04,3.6*ease(.7,1.6,t),0x5a4cff,.3*ease(.7,1.6,t));s.light('rack',x,1.4,zb+.9,0x4fd8ff,9*ease(.6,1.5,t),6)
   for(const b of [.98,1.14,1.28,1.4])if(at(b)){s.sound('knock',.7,.7);s.sound('zap',.3);s.shake(.05+.02*b);zap(g,{x:x+(random()-.5)*1.6,z:zb+.2},{y:.8+random()*1.4,size:1.5,n:2});smoke(g,{x,z:zb+.15},6,{y:.1,wide:1.1,rise:.6,out:1.2,size:.5,color:0x9fb6d8})}
  }
  if(at(open)){boom(g,{x,z:zb+.02},{y:1.3,size:2.7,hot:0x8df3ff});s.sound('boom',1,.8);s.sound('royal',.5,.6);s.shake(.18);zap(g,{x,z:zb+.05},{y:1.4,size:3.4,n:5});smoke(g,{x,z:zb+.4},16,{y:.05,wide:1.5,tall:.1,rise:.25,out:2.6,size:.7,color:0x9db3dc,ttl:1.7})}
  if(!lit)return
  if(k>.1){
   s.glow(x,1.2,zb+.03,4.2,0x9a4cff,.5*k,{layer:-1});s.light('rack',x,1.4,zb+1,0xa45cff,15*k,8);s.every('cold',15,()=>smoke(g,{x,z:zb+.35},1,{y:.08,wide:1.4,rise:.2,out:1.2,size:.6,color:0xa9bde6,alpha:.5}))
   s.every('stray',4,()=>zap(g,{x:x+(random()<.5?-1:1)*1.25,z:zb+.12},{y:.6+random()*1.8,size:.8}))
  }
  const eyes=(on,color=0xff2a3c)=>{if(on){s.glow(e.x+.02,1.42+(s.a.pose?.up||0),e.z+.05,1.3,color,.55+.2*sin(t*19));s.light('eyes',e.x,1.5,e.z+.7,color,9,5)}}
  if(t<1.86){s.stand(x,zb+.1);s.pose(0,{tint:[.2,.17,.36]});return}
  if(t<2.12){s.stand(x,zb+.1);const on=floor(t*31)%3>0;s.pose(on?1:0,{loop:true,tint:on?[.7,.7,.9]:[.3,.28,.45]});if(at(1.86))s.sound('boot',.5,.7);if(at(1.99))s.sound('boot',.5,1.4);return}
  if(t<2.32){s.stand(x,zb+.1);s.pose(2);eyes(true);if(at(2.12)){s.sound('steam',.6);for(const side of [-1,1])smoke(g,{x:x+side*.42,z:zb+.15},9,{y:1.75,wide:.06,rise:1.5,out:.8,size:.3,color:0xe4ecff,ttl:.9})}return}
  // Three steps. The floor files a ticket about each one.
  if(t<beats.here+.02){
   const q=(t-2.32)/.2,n=min(2,floor(q)),u=min(1,q-n);s.stand(x+(n%2?-.05:.05)*sin(u*PI),mix(zb+.1,z,min(1,(n+ease(0,1,u))/3)))
   s.pose(n%2?4:3,{up:.2*sin(u*PI),rot:(n%2?-1:1)*.06*sin(u*PI)});eyes(true)
   for(const [i,b] of [2.52,2.72,2.92].entries())if(at(b-.005)){s.sound('boom',.55,1.3+.1*i);s.shake(.12+.02*i);dust(g,{x:x+(i%2?-.3:.3),z:e.z+.15},1.2);sparks(g,{x:x+(i%2?-.3:.3),z:e.z+.15},10,{y:.05,speed:3.4,up:1.5});g.fx.push({shock:true,small:1.1,x,z:e.z+.05,y:0,life:.3,ttl:.3})}
   return
  }
  s.stand(x,z)
  if(t<3.24){s.pose(2);eyes(true)}
  else if(t<3.96){
   // Reading you. All of you.
   const q=part(3.24,3.9,t),sweep=mix(z+.4,z+3.9,q);s.pose(5,{rot:.012*sin(t*40)});if(at(3.24))s.sound('scan',.6,.7);s.every('read',17,()=>s.sound('boot',.12,1.6+random()))
   s.floor('scan','scan',x,sweep,4.4,.9,{color:0x46fff7,alpha:.85*sin(min(1,q*1.05)*PI),add:1});s.floor('scan2','scan',x,sweep-.7,3.6,.7,{color:0x46fff7,alpha:.35*sin(q*PI),add:1});s.light('scan',x,.9,sweep,0x46fff7,14,5);s.split=.012
  }else if(t<4.5){
   s.pose(6,{rot:.03*sin(t*30)});if(at(3.98))s.sound('printer',.6)
   s.every('sheets',40,()=>mote(g,'pixel',{x:x+(random()-.5)*.6,z:z+.1},{y:1.1,vx:(random()-.5)*4,vy:2+random()*2.4,vz:random()*1.6,g:2.6,drag:.9,w:.17,h:.22,size:.2,flip:5+random()*7,spin:(random()-.5)*7,color:0xf7fbff,floor:.03,ttl:1.9}))
  }else{s.pose(7);if(at(4.5)){s.sound('zap',.5);zap(g,{x,z:z-.12},{y:1.5,size:3,n:4});mote(g,'ring',{x,z:z+.1},{y:1.1,size:.8,grow:8,color:0x5ffcff,add:1,ttl:.3})}s.every('crown',10,()=>zap(g,{x:x+(random()<.5?-.5:.5),z:z+.05},{y:1.75,size:.7}));eyes(true,0x46fff7)}
 }
}
// What it sounds like when the line is spoken, for the one who speaks.
export const speak=g=>{if(g.arrival.id==='amir')say(g,'hello',true)}
