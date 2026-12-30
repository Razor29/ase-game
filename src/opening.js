// A long time ago, on a canvas far, far away. The stars move, the logo lands
// like a filing cabinet, and somebody is being chased by a printer.
const {sin,cos,min,max,PI,hypot,random}=Math
// Cut to the music: the big chords are at 3.3, 32 and 37 seconds.
export const beats={slam:3.3,text:6.4,end:30.4,chase:30.5,boss:32,jump:36.45,out:37.8}
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const between=(t,a,b)=>ease((t-a)/(b-a))
// How fast the stars go by. Everything in this scene hangs off it.
export function warp(t){
 return .035+2.6*Math.exp(-Math.max(0,t-beats.slam)*1.9)*(t>=beats.slam?1:0)+.5*between(t,2.7,beats.slam)*(t<beats.slam?1:0)+5*between(t,beats.jump,beats.jump+.7)**2
}
// The camera ends the crawl looking down at whatever is below.
export const pan=t=>between(t,beats.end-1.1,beats.chase+.9)
const art=name=>{const i=new Image();i.src='assets/'+name+'.webp';return i}
let ships
export function preload(){return ships??={cruiser:art('cruiser'),chair:art('chair'),station:art('station')}}
function clouds(){
 const o=document.createElement('canvas');o.width=960;o.height=640;const c=o.getContext('2d')
 c.globalCompositeOperation='lighter'
 // Long soft filaments instead of round blobs.
 for(let band=0;band<5;band++){
  const y=120+band*110,tilt=-.35+.12*band,hue=[265,205,318,28,225][band]
  for(let i=0;i<46;i++){
   const u=i/45,x=u*1100-70,yy=y+tilt*(x-480)*.5+60*sin(u*7+band*2)+(random()-.5)*70,r=40+random()*120
   const g=c.createRadialGradient(x,yy,0,x,yy,r);g.addColorStop(0,'hsla('+(hue+random()*24)+',85%,55%,.085)');g.addColorStop(1,'hsla('+hue+',85%,30%,0)')
   c.fillStyle=g;c.fillRect(x-r,yy-r,2*r,2*r)
  }
 }
 return o
}
// `cue` plays a sound, `done` moves on. Returns a function that stops it.
export function opening(canvas,{cue,done,still=false,clock=()=>performance.now()}){
 const c=canvas.getContext('2d'),{cruiser,chair,station}=preload(),sky=clouds(),began=clock(),heard=new Set()
 let W=0,H=0,last=0,id=0,over=false
 const stars=Array.from({length:900},()=>({x:random()*2-1,y:random()*2-1,z:random(),s:.5+random()**4*2.2,c:['#fff','#fff','#cfe4ff','#ffe7b0','#ffc9e6'][random()*5|0]}))
 const bolts=[],sparks=[]
 const once=(key,t,at,...sound)=>{if(t>=at&&!heard.has(key)){heard.add(key);if(t<at+.6)cue(...sound);return true}}
 function size(){
  const k=min(1.5,devicePixelRatio||1),w=Math.round(innerWidth*k),h=Math.round(innerHeight*k),fit=min(1,1700/max(w,h))
  if(canvas.width!==Math.round(w*fit)||canvas.height!==Math.round(h*fit)){canvas.width=Math.round(w*fit);canvas.height=Math.round(h*fit)}
  W=canvas.width;H=canvas.height
 }
 function glow(x,y,r,color,a){
  if(r<=0||a<=0)return
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
  c.globalAlpha=min(1,a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1
 }
 // The cheapest lens flare money can buy.
 function flare(x,y,a,hue='#9fd8ff'){
  if(a<=.01)return
  const u=min(W,H)
  c.globalCompositeOperation='lighter'
  glow(x,y,u*.3*a,'#ffffff',a);glow(x,y,u*.75,hue,.5*a)
  c.globalAlpha=min(1,a);const g=c.createLinearGradient(x-W*.7,0,x+W*.7,0)
  g.addColorStop(0,'transparent');g.addColorStop(.5,hue);g.addColorStop(1,'transparent')
  c.fillStyle=g;c.fillRect(x-W*.7,y-u*.004,W*1.4,u*.008);c.fillRect(x-W*.35,y-u*.0015,W*.7,u*.003)
  for(const [k,r,col] of [[.45,.05,'#6affd0'],[.8,.09,'#ff9b5e'],[1.35,.035,'#8f8bff'],[1.7,.13,'#4fb6ff']]){
   const gx=x+(W/2-x)*k,gy=y+(H/2-y)*k;c.globalAlpha=.13*a;c.fillStyle=col;c.beginPath();c.arc(gx,gy,u*r,0,2*PI);c.fill()
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
 }
 function picture(img,x,y,w,rot=0,a=1){
  if(!img.complete||!img.naturalWidth)return
  c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);const h=w*img.naturalHeight/img.naturalWidth
  c.drawImage(img,-w/2,-h/2,w,h);c.restore()
 }
 function draw(t,dt){
  const u=min(W,H),v=still?0:warp(t),look=pan(t),lift=-look*H*.55
  const shake=still?0:.02*Math.exp(-(t-beats.slam)*5)*(t>=beats.slam)+.007*between(t,beats.boss,beats.boss+1)*(1-between(t,beats.jump,beats.jump+.4))
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#02010a';c.fillRect(0,0,W,H)
  c.translate((random()-.5)*shake*u,(random()-.5)*shake*u)
  // Clouds
  const dawn=still?.6:between(t,beats.slam-.2,beats.slam+1.6)
  if(dawn){const k=1.25+.012*t;c.globalAlpha=.85*dawn;c.drawImage(sky,W/2-W*k/2+sin(t*.05)*W*.04,H/2-H*k*.75+lift*.4,W*k,H*k*1.5);c.globalAlpha=1}
  // Stars, as lines when they are in a hurry
  const cx=W/2,cy=H*.42+lift*.6,f=max(W,H)*.62
  c.lineCap='round'
  for(const s of stars){
   s.z-=v*dt*.34;if(s.z<=.03){s.z=1;s.x=random()*2-1;s.y=random()*2-1}
   const x=cx+s.x/s.z*f*.8,y=cy+s.y/s.z*f*.8
   if(x<-80||x>W+80||y<-H||y>H*2){if(v>.3)s.z=1;continue}
   const back=min(1,s.z+min(.35,v*.055)),bx=cx+s.x/back*f*.8,by=cy+s.y/back*f*.8,near=1-s.z
   c.globalAlpha=min(1,(.42+near*.9)*(still?1:min(1,.25+t*.5))*(.8+.2*sin(t*3+s.x*40)));c.strokeStyle=s.c;c.lineWidth=max(1,s.s*(.7+near)*u/700)
   c.beginPath();c.moveTo(x,y);c.lineTo(hypot(x-bx,y-by)<1?x+.6:bx,by);c.stroke()
  }
  c.globalAlpha=1
  // That is not a moon. It is a speakerphone.
  const far=still?1:between(t,8,15)
  if(far){const r=u*(.24+.05*between(t,8,34)),x=W*(.86-.05*between(t,8,34)),y=H*.2+lift*.75
   c.globalCompositeOperation='lighter';glow(x-r*.35,y-r*.35,r*1.35,'#4a7dff',.35*far);c.globalCompositeOperation='source-over'
   picture(station,x,y,r,.05*sin(t*.1),far)
   if(!still&&t%6.5<.5)flare(x-r*.18,y-r*.2,.4*sin(t%6.5/.5*PI),'#ff5a5a')}
  if(still)return
  // The logo lands
  const hit=t-beats.slam
  if(hit>=0&&hit<2.4){
   c.globalCompositeOperation='lighter'
   for(let i=0;i<3;i++){const k=hit*1.15-i*.13;if(k<=0||k>1)continue
    c.globalAlpha=(1-k)**1.5*.9;c.strokeStyle=['#fff3c0','#ffb021','#4fd5ff'][i];c.lineWidth=u*.03*(1-k)+1;c.beginPath();c.ellipse(cx,H/2,k*W*.85,k*W*.85*.42,-.12,0,2*PI);c.stroke()}
   c.globalAlpha=1;c.globalCompositeOperation='source-over';flare(cx,H/2,Math.exp(-hit*2.1),'#ffc861')
  }
  // The world below, and the chase
  if(look>0){
   const R=max(W,H)*1.35,py=H*(1.62-.86*look)+R,hx=W*.42
   c.globalCompositeOperation='lighter';glow(hx,py,R*1.13,'#37a6ff',.9*look);c.globalCompositeOperation='source-over'
   const g=c.createRadialGradient(hx-R*.28,py-R*.86,R*.02,hx,py,R);g.addColorStop(0,'#7fe0ff');g.addColorStop(.16,'#2878c8');g.addColorStop(.42,'#142a6b');g.addColorStop(1,'#050720')
   c.fillStyle=g;c.beginPath();c.arc(hx,py,R,0,2*PI);c.fill()
   // Weather, in long soft strokes
   c.save();c.clip();c.strokeStyle='#cdefff'
   for(let i=0;i<26;i++){const far=i/26,x0=hx+(((i*.37+t*.004*(1+far))%1)*2-1)*W*.9,y0=py-R*.992+far*far*u*.5,wide=W*(.05+.13*((i*7)%5)/5)*(1+far)
    for(const [k,a] of [[2.6,.05],[1.4,.08],[.6,.13]]){c.globalAlpha=a;c.lineWidth=u*(.006+.014*far)*k;c.beginPath();c.moveTo(x0-wide,y0+u*.006);c.quadraticCurveTo(x0,y0-u*.012,x0+wide,y0+u*.004);c.stroke()}}
   c.restore();c.globalAlpha=1
   c.globalCompositeOperation='lighter';c.strokeStyle='#bff2ff';c.lineWidth=u*.006;c.globalAlpha=.8*look;c.beginPath();c.arc(hx,py,R,-PI*.9,-PI*.1);c.stroke();c.globalAlpha=1;c.globalCompositeOperation='source-over'
  }
  const run=(t-beats.chase)/(beats.jump-beats.chase)
  if(run>0){
   const away=between(t,beats.jump,beats.jump+.55),size=u*.42*(1-.5*min(1,run))*(1-away*.92)
   const x=W*(1.12-.78*min(1,run)**.8)-away*W*.2,y=H*(.12+.42*min(1,run)**.9)+sin(t*6)*u*.012-away*H*.13,long=max(W,H*1.25)*1.12,pass=max(0,min(1,(t-beats.boss)/(beats.jump+1.2-beats.boss)))**.8,bx=W*.97+long*(.5-.8*pass),by=H*(.52-.32*pass)
   // One very large printer
   if(t>beats.boss){c.globalCompositeOperation='lighter';glow(bx+W*.36,by+u*.2,u*.8,'#23d9ff',.5);c.globalCompositeOperation='source-over';picture(cruiser,bx,by,long,.02*sin(t))}
   c.globalCompositeOperation='lighter';glow(x+size*.24,y+size*.3,size*.62,'#ff8a24',.75+.2*sin(t*40));c.globalCompositeOperation='source-over'
   for(let i=0;i<2;i++)sparks.push({x:x+size*.24,y:y+size*.32,vx:(.25+random()*.5)*u,vy:(.1+random()*.5)*u,t:.5})
   picture(chair,x,y,size,.12*sin(t*5)+away*.4)
   // Red paper-cutter fire, all of it missing
   if(t>beats.boss+.5&&t<beats.jump&&random()<dt*7){
    const tx=x+(random()-.5)*u*.5,ty=y+(random()-.35)*u*.5,sx=bx-W*.18,sy=by+u*.1,d=hypot(tx-sx,ty-sy)||1
    bolts.push({x:sx,y:sy,vx:(tx-sx)/d*u*2.4,vy:(ty-sy)/d*u*2.4,t:d/u/2.4,end:[tx,ty]});cue('pew',.2,.55+random()*.25)
   }
   flare(x+size*.24,y+size*.3,.34*(1-away)+1.2*away*(1-away),'#ffb861')
  }
  c.globalCompositeOperation='lighter'
  for(const b of bolts){
   b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt
   if(b.t<=0&&!b.gone){b.gone=true;for(let i=0;i<14;i++){const a=random()*2*PI;sparks.push({x:b.x,y:b.y,vx:cos(a)*u*.4*random(),vy:sin(a)*u*.4*random(),t:.45,big:true})}}
   if(b.gone)continue
   for(const [w,col] of [[.017,'#ff1f3c'],[.006,'#ffe9e2']]){c.strokeStyle=col;c.lineWidth=u*w;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-b.vx*.04,b.y-b.vy*.04);c.stroke()}
  }
  for(const s of sparks){s.t-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.t>0)glow(s.x,s.y,u*(s.big?.03:.022)*s.t*2,s.big?'#ffd27a':'#ff7a1e',s.t*2)}
  c.globalCompositeOperation='source-over'
  for(const list of [bolts,sparks])for(let i=list.length;i--;)if(list[i].gone||list[i].t<=0)list.splice(i,1)
  // Flashes: the landing, and the way out
  const white=max(hit>=0?.95*Math.exp(-hit*7):0,between(t,beats.jump+.4,beats.jump+.85))
  if(white>.01){c.setTransform(1,0,0,1,0,0);c.globalAlpha=white;c.fillStyle='#fff8e6';c.fillRect(0,0,W,H);c.globalAlpha=1}
 }
 function frame(){
  if(over)return
  const t=(clock()-began)/1000,dt=min(.05,max(0,t-last));last=t
  size();draw(t,dt)
  if(still)return
  once('rise',t,beats.slam-.62,'dash',.5,.55);once('slam',t,beats.slam,'blam',.95,.6);once('slam2',t,beats.slam+.02,'crash',.35,.6)
  once('chair',t,beats.chase+.1,'launch',.55,.9);once('boss',t,beats.boss,'orbit',.55,.45);once('hyper',t,beats.jump,'dash',.9,.42);once('bang',t,beats.jump+.55,'blam',.7,1.1)
  if(t>=beats.out){over=true;done();return}
  id=requestAnimationFrame(frame)
 }
 const again=()=>{if(still&&!over){size();draw(20,0)}}
 if(still){size();draw(20,0);station.addEventListener('load',again);addEventListener('resize',again)}
 else frame()
 return()=>{over=true;cancelAnimationFrame(id);removeEventListener('resize',again)}
}
