// In-world comedy scenes. The board and the actor share a clock.
// [interaction, first line, follow-up, prop, postcard title, impact]
export const acts={
 jesse:['Pet Jesse','I reviewed all 614 pages.','You missed one thing. Second dinner.',-1,'PERFORMANCE REVIEW','GOOD HUMAN'],
 gal:['Approve early leave','Yariv’s plane left the gate. I’m in charge.','Do aliens count toward team outing headcount?',3,'MINISTRY OF GAL','EARLY LEAVE'],
 yariv:['Join quick sync','Why is nobody online?','My background? No, the office is the fake one.',7,'MANDATORY BEACH CALL','PTO GRANTED'],
 elad:['Draw a curve','If Earth spins, why is the marker still here?','I need to speak to whoever made this whiteboard.',3,'THE HORIZON INCIDENT','MAP FLATTENED'],
 sean:['Run one more prompt','It said the egg would be free range.','It meant the price range.',0,'THE GOLDEN INVOICE','TOKENS REFUNDED'],
 yehuda:['Scan cow passport','There’s a gap in her CV.','Three months in a field. Which field?',6,'PASSPORT CONTROL','STEAK CLEARED'],
 michael:['Ring the bell','Phuket. Round one. Me versus one carb.','The bread came out swinging.',5,'CRUMB FIGHT','KETO KO'],
 tal:['Downgrade Tal','My luggage flies business.','It knows what it did.',4,'BOARDING DENIED','UPGRADE FEE'],
 yaron:['Call it ping-pong','I’m here for serious table tennis training.','We’re going to settle this at Lux.',8,'DISCIPLINARY HEARING','MATCH POINT'],
 daniel:['Ship hotfix','I need to squeeze in one tiny feature.','It’s on fire. That’s the hot part.',1,'TOAST IN PRODUCTION','DEPLOYED']
}
export const rooms=[['gal','yariv'],['elad','sean'],['yehuda','michael'],['tal','yaron']]
export function offices(g,actor){
 g.rooms=[];g.souvenirs=0
 if(!g.endless&&g.level===3)g.finale={h:'jesse',x:9.5,z:1.05,actor:actor('jesse',[8.61,1.42],0),start:0,clock:0,activated:-1,age:0}
 if(g.endless)return
 let seats=rooms[g.level].map((h,i)=>[h,i?16.5:2.5,1.04])
 if(!g.level)seats.push(['daniel',9.5,6.05])
 for(let [h,x,z] of seats){
  let a=actor(h,[x-.87,z+.39],g.staff.length)
  a.room={h,x,z,actor:a,start:-1,activated:-1,clock:0,age:0}
  a.action=acts[h][0]
  if(h==='daniel'){
   // Daniel's extra station is an unattended build until his colleague arrives.
   a.room.auto=true
  }else g.staff.push(a)
  g.rooms.push(a.room)
 }
}
// Time slows briefly when you first turn to watch a skit. You can walk or shoot out of it.
export function watch(g,dt,input){
 g.watching=null
 let p=g.p,closest=6
 for(let s of g.rooms){
  let dx=s.x-p.x,dz=s.z-p.z,d=Math.hypot(dx,dz)
  const forward=(dx*Math.sin(p.a)-dz*Math.cos(p.a))/Math.max(.001,d)
  if(s.start>=0)s.clock=g.time-s.start
  if(s.activated>=0)s.age=g.time-s.activated
  if(d>=closest||forward<.73||dz>=0||!g.see(p,{x:s.x,z:s.z+.11}))continue
  closest=d
  if(s.start<0){s.start=g.time;s.clock=0}
  if(s.activated<0||s.age<1.7)g.watching=s
 }
 let scene=g.watching
 if(scene&&scene.activated<0&&!input.fire&&scene.clock<4.5&&g.time-g.shotAt>.33&&g.phase==='fetch'){
  g.protection=Math.max(g.protection,.14)
  g.freeze=Math.max(g.freeze,.05)
 }
}
export function act(g,s){
 if(!s||s.activated>=0)return
 s.activated=g.time;s.age=0
 const who=s.h
 g.souvenirs++;g.score+=750
 g.audio('rack',.68,1.8);g.protection=Math.max(1.7,g.protection)
 if(who==='gal'){
  // Gal signs the nearest three machines out of work before the shift ends.
  let dist=a=>Math.hypot(a.x-s.x,a.z-s.z)
  for(const m of g.enemies.filter(e=>!e.boss).sort((a,b)=>dist(a)-dist(b)).slice(0,3)){
   g.hurt(m,m.hp);g.score+=120
  }
  g.shots.length=0
 }
 if(who==='daniel'){g.toast=12;g.ammo=g.cap;g.reload=0}
 if(who==='tal'||who==='michael'){g.hp=g.maxhp}
 if(who==='yehuda'||who==='yariv'){g.skill=0}
 if(who==='yaron'||who==='sean')g.charge=10
 g.speak([who,acts[who][2]],true)
 g.popTime=0
 g.burst({x:s.x,z:s.z+.51},'gag'+acts[who][3],7)
 film(g,s)
}
export function sceneFrame(s){
 const t=s.clock%4.5
 if(s.h==='elad')return s.activated>=0?5:t<.33?0:t<.88?1:t<1.29?2:t<1.62?3:t<1.89?2:t<2.45?3:t<2.9?4:5
 if(s.h==='gal')return s.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(s.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(t/4.5*11)]
 return Math.floor(s.clock*(s.h==='michael'?7:3.1))%6
}
export function board(c,s,art){
 const {h,clock:t,age:a}=s,on=s.activated>=0,v=t%4.5
 const teal='#42ffd1',navy='#08142a',red='#fb3852',sun='#ffd144',cream='#fff4d6'
 const fill=(col,x=0,y=0,w=960,d=416)=>{c.fillStyle=col;c.fillRect(x,y,w,d)}
 const write=(text,x,y,size,color=cream,w=608,font='Display')=>{
  c.fillStyle=color;c.font=size+'px '+font;c.textAlign='center';c.fillText(text,x,y,w)
 }
 const icon=(idx,x,y,w,angle=0)=>{
  c.save();c.translate(x,y);c.rotate(angle)
  c.drawImage(art,idx%3*320,Math.floor(idx/3)*320,320,320,-w/2,-w/2,w,w);c.restore()
 }
 const line=(color,width,points,ratio=1)=>{
  c.lineJoin='round';c.lineCap='round';c.beginPath();c.strokeStyle=color;c.lineWidth=width
  c.moveTo(...points[0])
  let n=Math.min(points.length-1,Math.max(0,ratio*(points.length-1)))
  for(let i=1;i<=Math.ceil(n);i++){
   const [x,y]=points[i-1],[xx,yy]=points[i],f=Math.min(1,n-i+1)
   c.lineTo(x+f*(xx-x),y+f*(yy-y))
  }
  c.stroke()
 }
 const seal=(text,x,y,w=313,color=red)=>{
  c.save();c.translate(x,y);c.rotate(-.145);fill(cream,-w/2,-37,w,74)
  c.strokeStyle=color;c.lineWidth=7;c.strokeRect(-w/2,-37,w,74)
  write(text,0,21,56,color,w-22,'Impactful');c.restore()
 }
 fill(navy)
 for(let i=0;i<960;i+=36)fill('#112445',i,0,2,416)
 for(let i=0;i<416;i+=36)fill('#112445',0,i,960,2)
 let text=(v<2.4?acts[h][1]:acts[h][2])
 if(h==='elad'){
  fill('#f4f2df')
  for(let i=0;i<960;i+=32)fill('#c5d7d6',i,0,1,416)
  for(let i=0;i<416;i+=32)fill('#c5d7d6',0,i,960,1)
  const pen='#183991',ink='#c32033',u=on?4:v
  write('EARTH   /   SIDE VIEW',580,69,51,pen,596)
  line(pen,6,[[342,79],[805,76]],u*1.7)
  line(ink,10,[[303,210],[454,209],[680,213],[890,211]],(u-.54)*1.6)
  line(ink,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(u-1.12)*2.8)
  line(pen,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(u-1.45)*2)
  line(pen,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(u-1.75)*3)
  if(u>1.98)write('TLV',759,143,35,pen)
  if(u>2.3)line(pen,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(u-2.3)*2)
  if(u>2.75)write('WHERE’S THE CURVE?',577,360,56,ink,659)
  if(on){
   line('#019b71',12,Array.from({length:42},(_,i)=>[292+i*15,225-117*Math.sin(i*Math.PI/41)]),a*2.5)
   if(a>.44)seal('BAD MARKER',604,274,368)
  }
  fill('#466077',0,398,960,18);fill('#de273f',500,383,92,15);fill(pen,602,383,61,15)
  return
 }
 fill('#051022',0,0,960,73)
 write(h.toUpperCase()+'   /   '+acts[h][4],562,55,47,teal,726,'Impactful')
 let x=620
 if(h==='jesse'){
  write('DINNER   /   18:00',614,151,55,sun)
  write(on?'GOOD HUMAN':'UNDER REVIEW',614,231,73,cream,573,'Impactful')
  for(let i=0;i<5;i++){
   const lit=on||t>1+i*.27,px=410+i*100,py=290+Math.sin(6*t+i)*5
   c.fillStyle=lit?sun:'#3b4764'
   for(let j=0;j<4;j++){
    c.beginPath();c.ellipse(px-21+j*14,py-12-10*Math.sin(j*Math.PI/3),5.5,8,(j-1.5)*.33,0,7);c.fill()
   }
   c.beginPath();c.ellipse(px,py+6,18,13,0,0,7);c.fill()
  }
  text=on?'Promotion approved. Bring snacks.':'Supervisor   /   Jesse from Canine Resources'
 }else if(h==='gal'){
  fill(cream,305,92,600,244)
  write('YARIV   ✈   OFFLINE',606,145,43,navy)
  write('ACTING TEAM LEAD',607,192,37,navy)
  write('GAL',610,289,102,'#6942ae',300,'Impactful')
  if(v>2.05||on)seal(on?'ALL GO HOME':'APPROVED BY GAL',626,249,on?428:505)
  if(on||v>2.8)icon(3,833,158+12*Math.sin(7*t),129,.18)
  text=on?'Even the machines got the afternoon off.':'First order of business. Promote Gal.'
 }else if(h==='sean'){
  icon(0,776,209+Math.sin(t*8)*20,234+15*Math.sin(19*t))
  write('COST PER EGG',453,149,46,sun,330)
  write('$'+(on?'0':Math.floor(50000+1729*t).toLocaleString('en-US')),455,254,84,cream,332,'Impactful')
  if(on)seal('FREE TRIAL',542,270)
  text=on?'The chicken is now a paid contractor.':'Prompt 1 of 50,000   /   Boil an egg.'
 }else if(h==='yariv'){
  let r=on?1:Math.sin(t*2)
  icon(7,471,211,253,.057*r)
  write('QUICK SYNC',749,153,47,sun,310)
  write(on?'DECLINED':'06:'+(10+Math.floor(t)%50)+':00',749,243,72,cream,316,'Impactful')
  text=on?'Host left the meeting. Host is still typing.':'You’re on mute. I can still hear the sea.'
 }else if(h==='yehuda'){
  icon(6,476,206,231,.08*Math.sin(t*4))
  write('COW  0007',760,149,56,sun,304)
  write('COUNTRY OF ORIGIN',760,206,38,cream,306)
  write('“MOO”',760,287,70,teal,300,'Impactful')
  fill('#56ffbb',347,105+188*Math.abs(Math.sin(t*2)),256,6)
  if(on)seal('PLATE DENIED',667,251,398)
  text=on?'Steak cleared. Plate held for questioning.':'I asked for the original. This is a photocow.'
 }else if(h==='michael'){
  let punch=Math.max(0,Math.sin(t*3.24))**4
  if(!on||a<.7)icon(5,on?535+a*665:538+punch*95,210-35*punch-(on?175*Math.sin(a*5):0),211,on?a*13:punch*.45)
  write(on?'KO!':'VS',817,220,92,sun,151,'Impactful')
  write('1 CARB',816,282,38,cream,173)
  text=on?'The gluten has left the building.':'Phuket fight night   /   The weigh-in was in grams.'
 }else if(h==='tal'){
  icon(4,484,206+8*Math.sin(t*5),220,.11*Math.sin(t*2))
  write('ECONOMY',767,168,62,cream,344,'Impactful')
  write('Seat 38B',768,248,58,sun,336)
  if(on)seal('BOUGHT AIRLINE',665,252,514)
  text=on?'It was cheaper than changing the ticket.':'I paid for the window. Why is there a wing?'
 }else if(h==='yaron'){
  icon(8,481,216,223,.21*Math.sin(t*9))
  write('PING-PONG',766,168,56,sun,328)
  line(red,11,[[602,167],[930,132]],v*2)
  write('TABLE TENNIS',764,263,62,cream,340,'Impactful')
  if(on)seal('LUX ON YOU',650,203,367)
  text=on?'Menash, make that a table for three.':'One more word and you’re paying for lunch.'
 }else{
  icon(1,435,214,205+Math.sin(12*t)*10)
  write('FEATURES',729,163,51,sun)
  write(on?'7 / 6':'6 / 6',731,286,119,on?red:cream,420,'Impactful')
  text=on?'Deployment successful. Kitchen unavailable.':'Daniel says there’s room for one more.'
 }
 fill(on?'#cb2946':'#24385a',0,338,960,78)
 write(text,x,392,43,cream,646)
}

export const reels=['gal','elad','michael','yehuda','tal','yariv','sean','daniel','yaron','jesse']
export function film(g,s,preview=false){
 if(!s||g.cut)return
 g.cut={s,t:0,hit:s.h==='elad'?3.2:2.58,preview,done:false}
 s.clock=0;s.age=0;s.activated=-1
}
export function advance(g,dt,skip=false){
 const cut=g.cut
 if(!cut)return
 cut.t+=dt
 const {t,hit,s,preview}=cut
 s.clock=Math.min(t,4.36)
 if(t>=hit&&!cut.done){
  cut.done=true;s.activated=g.time
  g.audio(s.h==='jesse'?'jesse':s.h==='gal'||s.h==='michael'?'blam':'rack',.55,s.h==='gal'?1.44:1.12)
 }
 if(cut.done)s.age=t-hit
 if(skip||t>=hit+2.48){
  if(preview){g.events.next();return}
  s.activated=g.time-1.55;s.age=1.55
  g.cut=null;g.contact=null;g.watching=null
  if(s.h==='jesse'){g.done=true;g.events.finish(true);return}
  g.shots=g.shots.filter(b=>Math.hypot(b.x-g.p.x,b.z-g.p.z)>1.28)
  g.protection=Math.max(g.protection,1.45)
 }
}
