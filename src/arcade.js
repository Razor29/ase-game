import {names,crew,levels,perks,bosses,pings,overtime} from './lore.js'
import {film,acts,reels,rooms} from './skits.js'
import {badge} from './crew.js'
import {Run,angle,dist,delta} from './combat.js'
import {setup,render,ready} from './scene.js'
const el=s=>document.getElementById(s),{min,max,sin,cos,round,floor,PI}=Math
let menu=el('menu'),hud=el('hud'),content=el('content'),world=el('world')
let screen='home',selection='tal',game,mode=1,start=0,playing=false,unlocked=0,save,lastRun,high=0,busy=false
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
if(touch)hud.classList.add('touch')
const str=n=>Math.floor(n).toLocaleString('en-US'),title=n=>n[0].toUpperCase()+n.slice(1)
const memory=new Map()
let ctx,muted=false,music,beat=0,sounds={},read=(key,d)=>{if(memory.has(key))return memory.get(key);try{return JSON.parse(localStorage.getItem('ase-'+key))??d}catch{return d}}
function store(key,val){memory.set(key,val);try{localStorage.setItem('ase-'+key,JSON.stringify(val))}catch{}}
high=read('best',0);muted=read('mute',false);unlocked=read('open',0);save=read('run',null);selection=save?.hero||'tal'
function icon(k){return '<i class="loot" style="background-position:'+((k%4)*100/3)+'% '+floor(k/4)*100/3+'%"></i>'}
function art(n){return '<img class="figure" src="gifs/'+n+'.gif" alt="'+title(n)+'">'}
function button(label,cmd,cl='btn'){return '<button class="'+cl+'" data-cmd="'+cmd+'">'+label+'</button>'}
function label(t){return '<div class="kicker">'+t+'</div>'}
function volumeIcon(){el('audio').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg>';el('audio').title=muted?'Unmute':'Mute'}
volumeIcon()
const loadedAudio=new Map()
function soundOn(){
 if(!ctx){
  try{ctx=new AudioContext()}catch{return}
  for(let n of ['pew','standup','jesse','overage','upgrade','toast','crash','blam','rack']){
   let load=fetch('assets/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buf=>{sounds[n]=buf}).catch(()=>{})
   loadedAudio.set(n,load)
  }
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function tone(f,q,d,type='triangle',vol=.12){
 if(!ctx||muted)return
 let osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
 osc.type=type;osc.frequency.value=f;osc.frequency.exponentialRampToValueAtTime(q,t+d)
 gain.gain.value=vol;gain.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.connect(gain).connect(ctx.destination);osc.start(t);osc.stop(t+d+.01)
}
function play(n,level=.65,rate=1,loop=false){
 if(!ctx||muted)return
 if(n==='dash')return tone(130,990,.18,'sine',.22)
 if(n==='pew'&&level>=.3){tone(176,39,.137,'sine',.33);tone(720,110,.06,'triangle',.17)}
 if(n==='toast'&&level===.7&&rate<1.2){tone(115,31,.255,'sine',.46);tone(268,52,.124,'triangle',.29)}
 if(n==='hurt')return tone(115,42,.27,'sawtooth',.18)
 if(!sounds[n])return
 const b=ctx.createBufferSource(),gain=ctx.createGain();b.buffer=sounds[n];b.loop=loop;b.playbackRate.value=rate
 gain.gain.value=level;b.connect(gain).connect(ctx.destination);b.start()
 return b
}
function stop(){if(music){music.stop();music=null}}
function song(i){
 if(beat===i&&music)return
 stop();beat=i
 if(muted||!ctx||!playing)return
 const n=i?'overage':'standup'
 if(sounds[n])music=play(n,i?.178:.205,1,true)
 else loadedAudio.get(n)?.then(()=>{if(playing&&beat===i&&sounds[n])song(i)})
}
el('audio').onclick=()=>{soundOn();muted=!muted;store('mute',muted);volumeIcon();if(muted)stop();else{tone(350,770,.16);song(beat)}}
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}}
if(!document.fullscreenEnabled)el('full').hidden=true
for(let i=0;i<38;i++){let d=document.createElement('i');d.style.cssText='left:'+(17+Math.random()*83)+'%;animation-duration:'+(3+Math.random()*6)+'s;animation-delay:-'+Math.random()*9+'s';el('sparks').append(d)}
function view(key,html,foot,stamp){
 screen=key;playing=false;el('cam').hidden=true;stop();resetInput()
 if(document.pointerLockElement)document.exitPointerLock()
 menu.hidden=false;hud.hidden=true;menu.className=key
 content.innerHTML=html;el('foot').textContent=foot||'ASE  /  TEL AVIV';el('stamp').textContent=stamp||'HIGH SCORE   '+str(high)
 content.getAnimations().forEach(a=>{a.cancel();a.play()})
}
function home(){
 save=read('run',null)
 view('home','<section class="hero"><h1>OUT OF<b>OFFICE</b></h1><p>The team went rogue.<br>Feed Jesse by <b>18:00.</b></p>'+
 button(save?'Continue':'Start game',save?'continue':'choose')+'<div class="actions">'+
 (save?button('New run','choose','link'):'')+button('The crew','crew','link')+button('Office cam','reels','link gold')+button('How to play','how','link')+(hasOvertime()?button('Overtime','endless','link gold'):'')+'</div></section>',
 'TEL AVIV   /   17:42',high?'BEST   '+str(high):'ASE   //   VOL. 01')
}
const dog=['Chief Bark Officer','Executive immunity','Invincible. Immune to meeting invites.','Yariv’s dog. The only member of management whose deadlines are non-negotiable. Has never once asked you to circle back.']
function choose(gallery=false){
 if(selection==='jesse'&&!gallery)selection='tal'
 let team=gallery?[...names,'jesse']:names,info=crew[selection]||dog
 view(gallery?'crew':'selecting','<div class="wrap">'+label(gallery?'Employee directory  /  10 files':'01  /  02    •    Select your engineer')+'<h2>'+(gallery?'Meet the <span>crew</span>':'Pick your <span>problem</span>')+'</h2><section class="select"><div class="grid">'+team.map(n=>'<button class="'+(selection===n?'active':'')+'" data-cmd="pick-'+n+'"><div class="face" style="background-image:url(assets/'+n+'.webp)"></div><span>'+n+'</span></button>').join('')+'</div><div class="bio">'+art(selection)+'<div>'+label(info[0])+'<h3>'+selection+'</h3><p>'+info[3]+'</p><div class="skill"><b>'+info[1]+'</b><p>'+info[2]+'</p></div>'+
 (gallery?(selection==='jesse'?button('Pet Jesse','pet'):button('Play as '+selection,'mission')):button('Next','mission'))+
 '</div></div></section><div class="actions">'+button('‹ Main menu','home','link small')+(gallery?'<a class="link small" download href="gifs/'+selection+'.gif">SAVE GIF ↓</a>':'')+'</div></div>',gallery?'CHOOSE A PORTRAIT':'YOUR COPY WILL STILL TRY TO KILL YOU')
}
const modes=['Intern','Engineer','On call']
const hasOvertime=()=>read('cleared',false)
function mission(){
 if(start>unlocked)start=0
 view('mission','<section class="wrap">'+label('02  /  02    •    '+selection+'    /    '+crew[selection][1])+'<h2>Clock <span>in</span></h2><div class="levels">'+levels.map((l,i)=>'<button data-cmd="level-'+i+'" class="tile '+(i===start?'active':'')+'" '+(i>unlocked?'disabled':'')+'><span>0'+(i+1)+'  /  '+l.time+'</span><strong>'+l.title+'</strong><span>'+(i>unlocked?'LOCKED':l.room)+'</span></button>').join('')+'</div><div class="actions">'+modes.map((m,i)=>button(m,'mode-'+i,'link '+(i===mode?'active':''))).join('')+'</div><p class="note">'+['Extra health, generous aim assist and softer hits.','The regular shift. Dash when copies wind up.','Tougher copies, faster projectiles. Nobody answers Slack.'][mode]+'</p><div class="row">'+button('‹ Back','choose','link')+(hasOvertime()?button('Overtime','endless','link gold'):'')+button('Start shift','brief')+'</div></section>','Unlock floors as you play')
}
function brief(){
 let l=levels[lastRun.level]
 if(lastRun.endless){
  view('briefing','<div class="wrap brief"><div>'+label('18:01  /  SURVIVAL   •   '+selection)+'<h2>Over<span>time</span></h2><p class="copy summary">Jesse’s asleep. Somebody left the copier on. Every wave prints another boss, more machines and a new office rule.</p><p class="note">Stay alive. No checkpoints. Your campaign save is safe.</p><div class="row left">'+button('Clock back in','go')+button('Change player','choose','link')+'</div></div>'+art('jesse')+'</div>',modes[lastRun.mode]+'   //   '+lastRun.hero,'OVERTIME BEST   '+str(read('ot',0)))
  return
 }
 view('briefing','<div class="wrap brief"><div>'+label('0'+(lastRun.level+1)+' / 04   •   '+l.room+'   /   '+l.time)+'<h2>'+l.title+'</h2><p class="copy summary">'+l.story+'</p><p class="note">'+l.brief+'</p><div class="row left">'+button('Go in','go')+button('Controls','controls','link')+'</div></div>'+art(l.cast[0])+'</div>',modes[lastRun.mode]+'   //   '+lastRun.hero,touch?'Slide to move  /  swipe to aim':'WASD move   /   F recruit   /   Q skill   /   Shift dash')
}
function how(back='home'){
 const rows=touch?[['Move','Left stick'],['Turn','Swipe right half'],['Shoot','Hold FIRE and drag'],['Swap weapon','⇄'],['Special','Q'],['Evade','DASH'],['Map','Tap map'],['Pause','Ⅱ']]:[['Move','W A S D'],['Aim','Mouse / ← →'],['Fire','Click / Space'],['Swap weapon','E / Right click'],['Hero skill','Q'],['Dash','Shift'],['Reload','R'],['Floor map','M / Tab'],['Sound','V'],['Pause','Esc / P']]
 view('help','<div class="wrap">'+label('Employee onboarding')+'<h2>How to <span>play</span></h2><p class="copy summary">Yellow marks items. Pink ! marks skits. Approach teammates or '+(touch?'tap Recruit':'press F')+' to get backup. Land ten automatic hits to unleash Reply All. Recycle red copies to open the lift.</p><section class="controls">'+rows.map(r=>'<div>'+r[0]+'<kbd>'+r[1]+'</kbd></div>').join('')+'</section>'+button('Got it',back)+'</div>','Vertical aim is assisted  •  weapons reload automatically')
}
function vote(){
 const l=pings[game.level]
 tone(560,1040,.26,'sine',.28)
 view('vote','<div class="wrap poll">'+label('ASE  /  GROUP CHAT   •   4 NEW MESSAGES')+'<h2>'+l.subject+'</h2><div class="thread">'+l.log.map(([name,line])=>'<div class="msg"><i style="background-image:url(assets/'+name+'.webp)"></i><b>'+name+'</b><span>'+line+'</span></div>').join('')+'</div><div class="answers">'+l.choice.map(([txt,desc],i)=>button('<b>'+(i+1)+' &nbsp; '+txt+'</b><span>'+desc+'</span>','reply-'+i,'reply')).join('')+'</div></div>', 'Choose a reply to resume', 'LOCAL GAME   /   FICTIONAL CHAT')
}
function finish(win){
 let g=game,l=g.data
 if(g.endless){
  const best=max(read('ot',0),g.score);store('ot',best);play('crash')
  view('lost','<div class="wrap brief"><div>'+label('Overtime  //  '+g.hero)+'<h2>Clocked <span>out.</span></h2><p class="copy summary">HR found your timesheet. You’ve been awarded one complimentary AAA battery.</p><p class="note">Wave '+g.wave+'   /   '+g.kill+' recycled   /   '+str(g.score)+' points</p><div class="row left">'+button('Try again','go')+button('Menu','home','link')+'</div></div>'+art('yariv')+'</div>', 'Overtime','OVERTIME BEST   '+str(best))
  return
 }
 let bonus=win?round(g.hp*4+max(0,145-g.time)*7):0
 if(win)g.score+=bonus
 high=max(high,g.score);store('best',high)
 let final=win&&g.level===3,head=win?(final?'Jesse <span>fed!</span>':'Floor <span>clear</span>'):'You got <span>CC’d.</span>'
 if(win){unlocked=max(unlocked,min(3,g.level+1));store('open',unlocked)}
 let tally='<div class="stats">'+[['Recycled',g.kill],['Time',floor(g.time/60)+':'+String(floor(g.time%60)).padStart(2,'0')],['Office cam',g.souvenirs+' / '+(g.level===0?3:2)],['Score',str(g.score)]].map(([k,v])=>'<div><span class="meta">'+k+'</span><strong>'+v+'</strong></div>').join('')+'</div>'
 if(final){store('cleared',true);store('run',null);play('jesse',1)}
 else if(win){play('upgrade');store('run',{...lastRun,upgrading:true,score:g.score})}
 else play('crash')
 view(win?'clear':'lost','<div class="wrap brief"><div>'+label(final?'18:00   /   Deadline met':'Floor 0'+(g.level+1)+'    /    '+l.title)+'<h2>'+head+'</h2><p class="copy summary">'+(win?l.end:'Your work has been redistributed to a toaster. HR would like the stapler back. Jesse is fine.')+'</p>'+tally+
 '<div class="row left">'+button(final?'Overtime unlocked':win?'Pick a perk':'Retry floor',final?'endless':win?'perks':'go')+button('Menu','home','link')+'</div>'+(final?'<div class="actions">'+button('Pet Jesse','pet','link')+'</div>':'')+'</div>'+art(final?'jesse':win?lastRun.hero:g.boss?.type&&crew[g.boss.type]?g.boss.type:'sean')+'</div>',win?'+ '+str(bonus)+'   TIME & HEALTH BONUS':'Tip   /   Use Q early and often. Dash through projectiles.')
}
function upgrade(){
 let run=read('run',null)
 if(!run?.upgrading)return home()
 view('perks','<section class="wrap">'+label('Benefits enrollment   /   choose one permanent perk')+'<h2>Expense <span>it</span></h2><div class="cards">'+perks.slice(run.level*3,run.level*3+3).map(([t,k,d,j],i)=>'<button class="tile" data-cmd="perk-'+(i+run.level*3)+'">'+icon(k)+'<strong>'+t+'</strong><p class="copy">'+d+'</p><p class="note">'+j+'</p></button>').join('')+'</div></section>', 'Next   /   '+levels[run.level+1].title)
}
function pause(){
 if(screen==='films'){home();return}
 if(!playing)return
 view('pause','<div class="wrap">'+label('BREAK   /   '+game.data.title)+'<h2>On <span>mute</span></h2><p class="copy summary">“Sorry, I was talking for ten minutes.”</p><p class="note">'+task()+'</p><div class="row left">'+button('Resume','resume')+button('Controls','help','link')+'</div><div class="actions">'+button('Restart floor','go','link')+button('Main menu','home','link')+'</div></div>', game.endless?'Overtime   /   No checkpoints':'Progress is saved at the start of each floor.')
}
function go(resume=false){
 if(busy)return
 if(!touch&&world.requestPointerLock){try{let req=world.requestPointerLock();req?.catch(()=>{})}catch{}}
 if(!resume){
  try{
   game=new Run(lastRun,{finish,play,song,vote});setup(game);render(game);if(!game.endless)store('run',lastRun)
  }catch(err){console.error(err);view('error','<div>'+label('Graphics unavailable')+'<h2>Renderer offline</h2><p class="note">Enable WebGL 2 in your browser and reload the page.</p>'+button('Back','home')+'</div>');return}
 }
 menu.hidden=true;hud.hidden=false;playing=true;screen='game';prev=performance.now()
 el('map').classList.remove('big');song(game.boss?1:0)
 hud.style.setProperty('--tone',game.data.color);el('who').textContent=game.hero
 el('portrait').style.backgroundImage='url(assets/'+game.hero+'.webp)'
 el('stage').textContent=game.endless?'18:01    /    OVERTIME':'0'+(game.level+1)+'   /   '+game.data.time+'   '+game.data.room
 el('ability').textContent='Q  '+crew[game.hero][1]
 updateHUD()
}
function cmd(s){
 if(!s||busy)return
 soundOn();tone(275,640,.092,'square',.037)
 let [a,v]=s.split('-')
 switch(a){
  case 'reels':showReel(0);break
 case 'continue':lastRun=read('run',null);if(lastRun){selection=lastRun.hero;mode=lastRun.mode;start=lastRun.level}if(lastRun?.upgrading)upgrade();else if(lastRun)brief();else home();break
  case 'choose':start=0;choose();break
  case 'crew':choose(true);break
  case 'pet':play('jesse',1);el('foot').textContent='JESSE LIKES THIS   +1 GOOD HUMAN';break
  case 'pick':selection=v;choose(screen==='crew');break
  case 'mission':mission();break
  case 'mode':mode=+v;mission();break
  case 'level':if(+v<=unlocked)start=+v;mission();break
  case 'endless':if(!hasOvertime())return;if(selection==='jesse')selection='tal';lastRun={hero:selection,level:start,mode,score:0,mods:[],endless:true};brief();break
  case 'reply':if(screen==='vote'){game.decide(+v);go(true)}break
  case 'brief':lastRun={hero:selection,level:start,mode,score:0,mods:[]};brief();break
  case 'controls':how('return');break
  case 'return':brief();break
  case 'how':how();break
  case 'help':how('pause');break
  case 'pause':playing=true;pause();break
  case 'go':go();break
  case 'resume':go(true);break
  case 'perks':upgrade();break
  case 'perk':{
   let run=read('run',null);if(!run?.upgrading)return home()
   lastRun={...run,level:run.level+1,mods:[...run.mods,+v],upgrading:false}
   store('run',lastRun);brief();break}
  default:home()
 }
}
content.addEventListener('click',e=>cmd(e.target.closest('[data-cmd]')?.dataset.cmd))
const held={},input={x:0,y:0,mx:0,my:0,turn:0,fire:false,doDash:false}
let pressing=false,stick=null,look=null,joyX=0,joyY=0
function resetInput(){Object.keys(held).forEach(k=>delete held[k]);pressing=false;stick=look=null;joyX=joyY=0;input.mx=input.my=0;input.doDash=false;el('stick').firstChild.style.transform=''}
let reelIndex=0
function showReel(idx){
 reelIndex=(idx+reels.length)%reels.length
 let h=reels[reelIndex],level=h==='jesse'?3:max(0,rooms.findIndex(r=>r.includes(h)))
 resetInput()
 game=new Run({hero:'michael',level,score:0,mode:1,mods:[]},{play,song,next:()=>showReel(reelIndex+1)})
 const s=h==='jesse'?game.finale:game.rooms.find(q=>q.h===h)
 el('saveCam').href='clips/'+h+'.gif'
 el('saveCam').download='ASE-'+h+'.gif'
 film(game,s,true);setup(game)
 screen='films';playing=true;menu.hidden=true;prev=performance.now()
 render(game);updateHUD();song(0)
}
el('closeCam').onclick=home
el('nextCam').onclick=()=>game.cut?.preview?showReel(reelIndex+1):game.call()
el('prevCam').onclick=()=>showReel(reelIndex-1)
function mapToggle(){el('map').classList.toggle('big')}
el('map').onclick=mapToggle;el('pause').onclick=pause
document.addEventListener('keydown',e=>{
 if(e.code==='KeyV'&&!e.repeat){el('audio').click();return}
 if(playing&&game?.cut){
  e.preventDefault()
  if(e.repeat)return
  if(game.cut.preview){
   if(e.code==='Escape')home()
   else if(e.code==='ArrowLeft')showReel(reelIndex-1)
   else if(['ArrowRight','KeyF','Enter','Space'].includes(e.code))showReel(reelIndex+1)
  }else if(['KeyF','Space','Enter','Escape'].includes(e.code))game.call()
  return
 }
 if(!playing){
  if(screen==='vote'){if(!e.repeat&&['Digit1','Digit2'].includes(e.code))cmd('reply-'+(Number(e.key)-1));return}
  if(e.code==='Escape'&&!e.repeat){if(screen==='pause')cmd('resume');else if(screen==='help')content.querySelector('.btn').click();else home()}
  else if(e.code==='Enter'&&e.target.tagName!=='BUTTON'&&!e.repeat)content.querySelector('.btn,.cards button')?.click()
  return
 }
 if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 held[e.code]=true
 switch(e.code){
 case 'Escape':case 'KeyP':pause();break
 case 'ShiftLeft':case 'ShiftRight':input.doDash=true;break
 case 'KeyF':game.call();break
 case 'KeyQ':game.ability();break
 case 'KeyE':game.swap();break
 case 'KeyR':game.refill();break
 case 'KeyM':case 'Tab':mapToggle();break
 case 'Digit1':case 'Digit2':if(game.gun!==Number(e.key)-1)game.swap();break
 }
})
document.addEventListener('keyup',e=>delete held[e.code])
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing&&!touch)pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('blur',()=>pause())
if('serviceWorker' in navigator&&!location.hostname.startsWith('127.0.0.1'))window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})})
world.oncontextmenu=e=>e.preventDefault()
world.onpointerdown=e=>{
 if(!playing)return
 if(game.cut){if(!game.cut.preview)game.call();return}
 if(e.pointerType==='mouse'){
  if(e.button===2)game.swap()
  if(e.button===0){pressing=true;game.shoot()}
  if(!document.pointerLockElement)world.requestPointerLock?.()?.catch(()=>{})
 }else{
  if(e.clientX<innerWidth*.42&&stick==null){stick=e.pointerId;moveStick(e)}
  else look=e.pointerId
  world.setPointerCapture(e.pointerId)
 }
}
let lastTouch={}
function moveStick(e){
 const r=el('stick').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=max(1,Math.hypot(x,y)/(.38*r.width))
 joyX=x/d/(.38*r.width);joyY=-y/d/(.38*r.width)
 el('stick').firstChild.style.transform='translate('+x/d+'px,'+y/d+'px)'
}
document.addEventListener('pointerdown',e=>{lastTouch[e.pointerId]=[e.clientX,e.clientY]},{capture:true})
document.addEventListener('pointermove',e=>{
 if(!playing)return
 if(e.pointerType==='mouse'){
  if(document.pointerLockElement||pressing){input.mx+=e.movementX*.00275;input.my+=e.movementY*.00145}
 }else if(stick===e.pointerId)moveStick(e)
 else if(look===e.pointerId){
  const prev=lastTouch[e.pointerId];if(!prev)return
  input.mx+=(e.clientX-prev[0])*4.7/innerWidth;input.my+=(e.clientY-prev[1])*1.05/innerHeight;lastTouch[e.pointerId]=[e.clientX,e.clientY]
 }
})
function release(e){
 delete lastTouch[e.pointerId]
 if(e.pointerType==='mouse'||e.target===el('blast'))pressing=false
 if(stick===e.pointerId){stick=null;joyX=joyY=0;el('stick').firstChild.style.transform=''}
 if(look===e.pointerId)look=null
}
document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release)
el('call').onpointerdown=e=>{e.stopPropagation();if(playing)game.call()}
el('stick').onpointerdown=e=>{stick=e.pointerId;e.target.setPointerCapture(stick);moveStick(e)}
el('blast').onpointerdown=e=>{if(look==null&&e.pointerType!=='mouse')look=e.pointerId;e.target.setPointerCapture(e.pointerId);pressing=true;game.shoot()}
el('dash').onpointerdown=()=>input.doDash=true
el('power').onpointerdown=()=>game.ability()
el('swap').onpointerdown=()=>game.swap()

function task(){
 let g=game
 if(g.endless)return g.wave?'Wave '+g.wave+'  /  '+overtime[g.rule][1]:'Overtime begins…'
 switch(g.phase){
  case 'fetch':return g.data.mission+'   '+g.found+' / 3'
  case 'tap':return g.data.task
  case 'exit':return 'Return to the green lift'
  case 'dinner':return 'Serve Jesse her dinner'
  case 'duel':return g.boss?'Recycle '+(g.boss.type==='copier'?'the copier':g.boss.type+'’s copy'):'Printing next assignment…'
 }
}
const mini=el('map').getContext('2d')
function radar(g){
 const c=mini,p=g.p,s=14
 c.clearRect(0,0,266,238)
 g.map.forEach((row,z)=>{for(let x=0;x<row.length;x++){
   let t=row[x]
   c.fillStyle=t==='#'?'#465970':t==='X'?'#58e8c7':'PtB'.includes(t)?'#2e4055':'#111c30'
   c.fillRect(x*s,z*s,s,s)
 }})
 if(g.route.length){
  c.strokeStyle='#ffcb35';c.lineWidth=3;c.beginPath();c.moveTo(p.x*s,p.z*s)
  for(let i=g.route.length-1;i>=0;i--)c.lineTo(g.route[i].x*s,g.route[i].z*s)
  c.stroke()
 }
 function dot(o,r,hue){
  c.fillStyle=hue;c.beginPath();c.arc(o.x*s,o.z*s,r,0,2*PI);c.fill()
 }
 for(let i of g.items)if(i.kind==='goal')dot(i,6,g.phase==='exit'?'#55ff95':'#ffd328');else if(i.kind==='hp')dot(i,3.8,'#61fef6')
 for(let s of g.rooms)if(s.activated<0){c.fillStyle='#ff70df';c.font='bold 15px monospace';c.fillText('!',s.x*14-4,s.z*14+13)}
 for(let a of g.staff)if(!a.joined||a===g.buddy)dot(a,a===g.buddy?5:4,'#41ffac')
 for(let e of g.enemies)dot(e,e.boss?8:4,e.boss?'#ff2d56':'#ff785f')
 c.save();c.translate(p.x*s,p.z*s);c.rotate(p.a)
 c.beginPath();c.moveTo(0,-14);c.lineTo(9,8);c.lineTo(0,4);c.lineTo(-9,8);c.closePath()
 c.fillStyle='#fff';c.strokeStyle='#001024';c.lineWidth=4;c.stroke();c.fill();c.restore()
}
const hpBar=document.querySelector('#vitals i'),skillBar=document.querySelector('#skill i'),bossBar=document.querySelector('#boss i'),bossName=document.querySelector('#boss span'),skillTime=document.querySelector('#skill b'),chargeBar=document.querySelector('#charge i')
function put(e,value){
 const n=typeof e==='string'?el(e):e
 if(n.textContent!==String(value))n.textContent=value
}
const scale=(e,v)=>e.style.transform='scaleX('+v+')'
const compass=['↑','↗','→','↘','↓','↙','←','↖']
function updateHUD(){
 let g=game,p=g.p,b=g.boss
 const filmstrip=el('cam'),cut=g.cut
 filmstrip.hidden=!cut;hud.hidden=!!cut
 if(cut){
  let {s,preview,t,hit}=cut,a=acts[s.h]
  put(el('filmTitle').lastChild,'CAM '+String(1+reels.indexOf(s.h)).padStart(2,'0')+'   /   '+s.h+'   •   '+a[4])
  put('subtitle',t<hit?a[1]:a[2])
  el('subtitle').classList.toggle('answer',t>=hit)
  el('saveCam').hidden=el('prevCam').hidden=el('closeCam').hidden=!preview
  put('nextCam',preview?'Next ›':touch?'Skip ›':'F  Skip ›')
  scale(el('progress'),t/(hit+2.48));return
 }
 hud.classList.toggle('chatting',!!g.staff.length&&!b&&g.phase!=='dinner')
 radar(g)
 put('task',task())
 hud.classList.toggle('theatre',!!g.watching)
 el('boss').hidden=!b
 if(b){put(bossName,bosses[b.type][2]);scale(bossBar,max(0,b.hp/b.max))}
 let ptr=g.marker?delta(angle(p,g.marker)-p.a):0,arrow=compass[(8+round(ptr*4/PI))%8]
 put('hint',!touch&&!g.endless&&g.time<5&&g.level===0&&!g.rounds?'WASD move  •  Click fire  •  M map':g.marker&&(!b||Math.abs(ptr)>.8||!g.see(p,b))?arrow+' '+(b?b.type:g.phase==='tap'?'Soda':g.phase==='exit'?'Lift':g.phase==='dinner'?'Bowl':['Egg','AAA','Ribeye','Pass'][g.level])+' '+max(1,round(g.route.length*1.6))+' m':'')
 el('target').style.color=g.aim().length?'#78ff62':'white'
 el('hit').hidden=!g.hits
 el('blood').style.opacity=g.rush?.3:g.ouch*1.8
 el('blood').style.color=g.rush?'#00d8ff':'#ff2d19'
 const peace=g.phase==='dinner',dog=peace&&g.staff[0]
 const call=el('call'),nearDog=dog&&dist(p,dog)<3.3&&g.see(p,dog)
 hud.classList.toggle('peace',peace)
 call.hidden=!nearDog&&!g.contact
 if(!call.hidden)put(call,(touch?'':'F   •   ')+(nearDog?'Pet Jesse':g.contact.action||'Recruit '+title(g.contact.type)))
 put('support',g.rescue>0&&g.help?title(g.help)+'  /  '+badge(g)+'  '+Math.ceil(g.rescue)+'s':!peace&&g.helped&&g.staff.length?'Crew  '+g.helped+' / '+g.staff.length:'')
 scale(chargeBar,g.charge/10)
 el('gun').classList.toggle('primed',g.charge>=10)
 el('target').style.transform='translate(-50%,-50%) scale('+(1+g.recoil*(g.gun?.91:.45))+')'
 let useToast=g.gun||g.active&&g.hero==='daniel'
 el('comms').hidden=!(g.clock>0)||(!g.awake&&g.time<7.75)||touch&&g.staff.some(a=>a.talk&&dist(p,a)<4&&g.see(p,a))
 if(g.clock>0){put('speaker',g.radio[0]+'   //   ASE');put('bubble',g.radio[1])}
 put('pop',g.popTime>0?g.banner:'');put('streak',g.chainT&&g.chain>1?min(5,g.chain)+'× COMBO':'')
 put('hp',g.hp+' HP');scale(hpBar,g.hp/g.maxhp)
 put(skillTime,g.active?'ACTIVE '+Math.ceil(g.active)+'s':g.skill?Math.ceil(g.skill)+'s':'READY')
 scale(skillBar,1-g.skill/g.cooldown)
 put('gunname',g.reload?'RELOADING':g.charge>=10?'REPLY ALL':useToast?'PANINI':'CC-9000')
 put('ammo',g.unlimited()?'∞':g.ammo+' / '+g.cap);put('points',(g.challenge?'2×  ':'')+str(g.score)+' PTS')
 el('power').style.opacity=g.skill?.42:1;el('dash').style.opacity=g.dash?.4:1
 el('portrait').style.backgroundPositionX=(g.active?50:g.ouch?89.2:10.8)+'%'
}
let prev=0
function loop(now){
 requestAnimationFrame(loop)
 if(!playing)return
 let dt=min(.1,max(.0001,(now-prev)/1000));prev=now
 input.x=Number(!!held.KeyD)-Number(!!held.KeyA)+joyX
 input.y=Number(!!(held.KeyW||held.ArrowUp))-Number(!!(held.KeyS||held.ArrowDown))+joyY
 input.turn=Number(!!held.ArrowRight)-Number(!!held.ArrowLeft)
 input.fire=!!(pressing||held.Space)
 while(playing&&dt>0){let slice=min(dt,.02);game.step(slice,input);dt-=slice}
 if(playing){render(game);updateHUD()}
}
Promise.all([ready,document.fonts.load('32px Impactful'),document.fonts.load('24px Display')]).then(([ok])=>{
 if(!ok)throw new Error('Texture missing')
 const spotlight=new URLSearchParams(location.search).get('cam')
 if(reels.includes(spotlight))showReel(reels.indexOf(spotlight))
 else home()
 requestAnimationFrame(loop)
}).catch(err=>{console.error(err);content.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'})
