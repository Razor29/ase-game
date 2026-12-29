import {Score} from './score.js'
import {MouseLook} from './mouse.js'
import {inPounce,pounceProgress} from './jesse.js'
import {tour,names} from './lore.js'
import {acts,reels} from './skits.js'
import {Run,angle,delta,inside} from './combat.js'
import {alignedDisc} from './frisbee.js'
import {radar,rushLines} from './radar.js'
import {trickShot} from './volley.js'
import {facing} from './arena.js'
import {drawImpact} from './impact.js'
import {setup,render,ready,drawReel,halfFov,speechPosition} from './scene.js'
const el=s=>document.getElementById(s),{min,max,sin,cos,round,floor,PI}=Math
let menu=el('menu'),hud=el('hud'),content=el('content'),world=el('world')
let screen='home',game,playing=false,level=0,quick=false,reel=null
const touchOnly=matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches
let touch=touchOnly
hud.classList.toggle('touch',touch)
// A laptop can have both a touchscreen and a mouse. Use the device that
// actually chose Fight or Resume rather than the number of touch points.
document.addEventListener('pointerdown',e=>{
 if(playing||!e.pointerType)return
 touch=touchOnly||e.pointerType!=='mouse'
 hud.classList.toggle('touch',touch)
},true)
const title=n=>n[0].toUpperCase()+n.slice(1)
const memory=new Map()
let ctx,fxBus,muted=false,score,scoreOwner,sounds={},read=(key,d)=>{if(memory.has(key))return memory.get(key);try{return JSON.parse(localStorage.getItem('ase-'+key))??d}catch{return d}}
function store(key,val){memory.set(key,val);try{localStorage.setItem('ase-'+key,JSON.stringify(val))}catch{}}

let records=read('duels',{}),checkpoint=read('round',0),sensitivity=read('sensitivity',1)
muted=read('mute',false)
let musicLevel=read('music',80)
const musicLabel=()=>muted?'Sound off':'Music '+musicLevel+'%'
function art(n){return '<img class="figure" src="gifs/'+n+'.gif" alt="'+title(n)+'">'}
function button(label,cmd,cl='btn'){return '<button class="'+cl+'" data-cmd="'+cmd+'">'+label+'</button>'}
function label(t){return '<div class="kicker">'+t+'</div>'}
function volumeIcon(){el('audio').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg>';el('audio').title=muted?'Unmute':'Mute'}
volumeIcon()
const loading=new Map()
function loadSound(name){
 if(sounds[name])return Promise.resolve(sounds[name])
 if(!loading.has(name))loading.set(name,fetchSound(name).finally(()=>loading.delete(name)))
 return loading.get(name)
}
async function fetchSound(name){
 for(let attempt=0;attempt<3;attempt++){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7500)
  try{
   const r=await fetch('assets/'+name+'.mp3',{signal:controller.signal,cache:attempt?'reload':'default'})
   if(!r.ok)throw new Error('Audio response '+r.status)
   const buffer=await ctx.decodeAudioData(await r.arrayBuffer())
   sounds[name]=buffer
   return buffer
  }catch{
   if(attempt<2)await new Promise(r=>setTimeout(r,350*(attempt+1)))
  }finally{clearTimeout(timeout)}
 }
}
function soundOn(){
 if(!ctx||ctx.state==='closed'){
  try{ctx=new AudioContext()}catch{return}
  const mix=ctx.createDynamicsCompressor()
  mix.threshold.value=-6;mix.knee.value=6;mix.ratio.value=8
  mix.attack.value=.003;mix.release.value=.14;mix.connect(ctx.destination)
  fxBus=ctx.createGain();fxBus.gain.value=.72;fxBus.connect(mix)
  score=new Score(ctx,mix,loadSound)
  loadSound('standup')
  for(const n of ['pew','jesse','upgrade','toast','crash','blam','rack','orbit','royal','riff','kit','crashkit','paddle','hen','perfect','bottle'])loadSound(n)
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function wakeSound(){
 if(!playing||muted)return
 if(!ctx||ctx.state!=='running'){soundOn();song()}
 else if(!score.current&&!loading.size)song()
}
function tone(f,q,d,type='triangle',vol=.12){
 if(!ctx||muted)return
 let osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
 osc.type=type;osc.frequency.value=f;osc.frequency.exponentialRampToValueAtTime(q,t+d)
 gain.gain.value=vol;gain.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.connect(gain).connect(fxBus);osc.start(t);osc.stop(t+d+.01)
}
function play(n,level=.65,rate=1,loop=false){
 if(!ctx||muted)return
 if(n==='hop'){tone(106,410,.2,'triangle',.27);tone(69,42,.1,'sine',.28);return}
 if(n==='land'){tone(118,34,.19,'sine',level);tone(309,46,.086,'triangle',level*.53);return}
 if(n==='launch'){tone(99,780,.47,'triangle',.29);tone(295,1260,.37,'sine',.126);return}
 if(n==='call'){tone(720,1230,.22,'sine',.19);tone(1080,1845,.29,'sine',.13);return}
 if(n==='clink'){
  tone(1950*rate,635*rate,.073,'sine',level*.57)
  tone(611*rate,96,.052,'triangle',level*.44);return
 }
 if(n==='scan'){
  tone(1250,1350,.104,'square',level*.25);tone(2540,2090,.15,'sine',level*.34);return
 }
 if(n==='ping'){
  tone(984*rate,618*rate,.077,'sine',level*.37)
  tone(1230*rate,985*rate,.035,'triangle',level*.24)
  n='paddle'
 }
 if(n==='chirp')n='hen'
 if(n==='parry'){tone(85,41,.33,'sine',.42);n='perfect';level=.87}
 if(n==='warn')return tone(338*rate,190*rate,.34,'triangle',.21)
 if(n==='dash'){tone(130,990,.18,'sine',.22);tone(190,53,.16,'triangle',.28);return}
 if(n==='pew'&&level>=.3){tone(176,39,.137,'sine',.33);tone(720,110,.06,'triangle',.17)}
 if(n==='toast'&&level===.7&&rate<1.2){tone(115,31,.255,'sine',.46);tone(268,52,.124,'triangle',.29)}
 if(n==='hurt')return tone(115,42,.27,'sawtooth',.18)
 if(!sounds[n])return
 const b=ctx.createBufferSource(),gain=ctx.createGain();b.buffer=sounds[n];b.loop=loop;b.playbackRate.value=rate
 gain.gain.value=level;b.connect(gain).connect(fxBus);b.start()
 return b
}
function stop(){score?.stop()}
function song(){
 if(!ctx||muted||!musicLevel){stop();return}
 if(playing)score.play(game.data.id,game.boss.enraged,.0065*musicLevel,scoreOwner)
 else if(screen==='intro')score.play(tour[level].id,false,.0039*musicLevel,scoreOwner)
}
function toggleSound(){
 soundOn();muted=!muted;store('mute',muted);volumeIcon()
 if(!muted)tone(350,770,.16)
 song()
 const musicButton=content.querySelector('[data-cmd=music]')
 if(musicButton)put(musicButton,musicLabel())
}
el('audio').onclick=toggleSound
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}}
if(!document.fullscreenEnabled)el('full').hidden=true
for(let i=0;i<38;i++){let d=document.createElement('i');d.style.cssText='left:'+(17+Math.random()*83)+'%;animation-duration:'+(3+Math.random()*6)+'s;animation-delay:-'+Math.random()*9+'s';el('sparks').append(d)}
function view(key,html,foot,stamp){
 screen=key;playing=false;reel=null;stop();resetInput()
 if(document.pointerLockElement)document.exitPointerLock()
 menu.hidden=false;hud.hidden=true;menu.className=key
 content.innerHTML=html;el('foot').textContent=foot||'ASE  /  TEL AVIV';el('stamp').textContent=stamp||'BOSS RUSH'
 content.getAnimations().forEach(a=>{a.cancel();a.play()})
}

const num=i=>String(i+1).padStart(2,'0')
const nav=(label,cmd='home')=>button(label,cmd,'link')
const seconds=time=>time.toFixed(1)+'s'
const download=(h)=>'<a class="link" download="ASE-'+h+'.gif" href="clips/'+h+'.gif">Save GIF</a>'
const count=()=>names.filter(n=>records[n]).length

function home(){
 const more=checkpoint>0&&checkpoint<9
 view('home','<section class="hero"><h1>OUT OF<b>OFFICE</b></h1><div class="ribbon">BOSS RUSH</div>'+
 '<p>Take down all nine coworkers.<br>One boss per arena.</p>'+
 button(more?'Continue • '+num(checkpoint):checkpoint===9?'Play again':'Start game',more?'continue':'start')+
 button('Level select','choose','btn levels')+
 '<div class="actions">'+(more?nav('Restart','start'):'')+nav('Office Cam','reels')+'</div></section>',
 'ASE   /   TEL AVIV',count()?count()+' / 9   DEFEATED':'SOLO   //   01 – 09')
}
function choose(){
 const paused=screen==='pause'
 const back=paused?nav('‹ Resume','resume'):nav('‹ Menu')
 view('choose','<section class="pick"><div class="hline"><h2>Level <span>select</span></h2>'+back+'</div><div class="rivals">'+tour.map((d,i)=>{
  const best=records[d.id]
  return '<button class="rival" data-cmd="duel-'+i+'" aria-label="Level '+num(i)+' · '+title(d.id)+' · '+d.room+(best?' · Best '+seconds(best):'')+'" style="--color:'+d.color+';--arena:url(assets/level-'+d.id+'.webp)">'+
   '<small>'+num(i)+'</small>'+(best?'<strong>✓ '+seconds(best)+'</strong>':'')+art(d.id)+
   '<div><h3>'+d.id+'</h3><p>'+d.room+'</p></div></button>'
 }).join('')+'</div></section>',touch?'Campaign progress stays saved':'1 – 9  /  Choose a level   •   Campaign progress stays saved',count()+' of 9 beaten')
}
function film(){
 return '<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'
}
function cue(h){
 reel={h,hit:h==='elad'?3.2:2.58,time:0,ctx:el('reel').getContext('2d'),frame:-1}
 runReel(0)
}
function runReel(dt){
 let r=reel,t=r.time+=dt
 if(r.pet)r.pet=max(0,r.pet-dt)
 if(t>r.hit+3.13){r.time=t=0;r.impact=false}
 if(floor(t*16)===r.frame)return
 r.frame=floor(t*16)
 if(t>=r.hit&&!r.impact){
  r.impact=true;if(r.h!=='daniel')play(r.h==='jesse'?'jesse':r.h==='gal'?'royal':r.h==='michael'?'blam':'rack',.43,1.13)
 }
 if(r.impact&&!r.effect){
  r.effect=true
  if(r.h==='sean')play('hen',.45,1.17)
  if(r.h==='tal')play('bottle',.88,1)
  if(r.h==='yaron')play('ping',.48,1)
  if(r.h==='yehuda')play('scan',.29)
 }
 if(!r.impact)r.effect=false
 if(r.h==='daniel'){
  const hits=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78]
  const i=hits.findLastIndex(at=>t>=at)
  if(i>=0&&i!==r.note)play(i<3?'riff':i===7||i===10?'crashkit':'kit',.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][i])
  r.note=i
 }
 if(r.h==='gal'&&t<r.hit+.57)r.rang=false
 if(r.h==='gal'&&t>=r.hit+.57&&!r.rang){r.rang=true;play('call')}
 drawReel(r.ctx,r.h,t,r.pet)
 el('caption').textContent='“'+acts[r.h][r.impact?2:1]+'”'
 el('progress').style.transform='scaleX('+t/(r.hit+3.13)+')'
}
function gallery(i){
 const h=reels[(i+reels.length)%reels.length]
 view('gallery','<section class="cinema"><div class="hline"><h2>'+h+' <span>/ Office Cam</span></h2>'+nav('‹ Menu')+'</div>'+film()+
 '<div class="row">'+nav('‹ Prev','prev')+download(h)+(h==='jesse'?button('Pet Jesse','pet'):button('Fight '+h,'duel-'+names.indexOf(h)))+nav('Next ›','next')+'</div></section>',
 'OFFICE CAM   /   '+acts[h][4],num(reels.indexOf(h))+' / 10')
 cue(h)
}
function guide(){
 return '<div class="keys">'+(touch?'<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault':
 '<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash')+
 '</div><p class="fine">'+(touch?'Swipe to look':'← → turn')+' &nbsp; / &nbsp; '+(touch?'Swap for shotgun &nbsp; / &nbsp; Shield when full':'E swap gun &nbsp; / &nbsp; Q shield when full')+'</p>'
}
function intro(i,one=false){
 level=i;quick=one
 let d=tour[level]
 view('intro','<section class="brief"><div class="reelwrap">'+film()+'</div><div class="info">'+label(('Level '+num(level)+' / 09')+'  •  '+d.room)+
 '<h2>'+d.id+'</h2><h3>'+d.title+'</h3><p class="tip">'+d.tip+'</p><div class="row">'+button('Fight '+d.id,'go')+nav('Back',quick?'choose':'home')+'</div></div>'+
 '<div class="instructions">'+guide()+'</div></section>','Jump over shots. Land an airborne hit for 50% more damage.',records[d.id]?'Best   '+seconds(records[d.id]):'')
 cue(d.id)
 scoreOwner={}
 song()
}
function finish(won){
 const d=game.data,n=d.id,t=game.endTime,best=records[n]
 if(won){
  if(!best||best>t){records[n]=t;store('duels',records)}
  if(!quick){checkpoint=level+1;store('round',checkpoint)}
 }
 play(won?'upgrade':'crash',.75)
 const next=level<8?button('Next • '+title(names[level+1]),'nextboss'):quick?button('Level select','choose'):button('Jesse’s review','review')
 view(won?'victory':'loss','<section class="result"><div class="spot">'+art(n)+'</div><div>'+
 label(('Level '+num(level)+' / 09')+'   •   '+d.room)+
 '<h2>'+n+(won?' <span>KO!</span>':' wins')+'</h2><p class="quip">'+(won?d.ko:d.loss)+'</p>'+
 '<p class="fine">'+(won?(best&&best>t?'Personal best   /   ':'')+seconds(t)+'   •   '+game.hp+' HP left   •   '+game.parries+' counters   •   '+game.bestStreak+' hit streak':d.tip)+'</p>'+
 '<div class="row">'+(won?next:button('Retry','retry'))+nav(won?'Rematch':'See intro',won?'retry':'intro')+(won&&quick&&level===8?'':nav('Level select','choose'))+nav('Menu')+'</div></div></section>',
 won?'Rival defeated':'Move sideways to dodge',count()+' / 9   DEFEATED')
}
function review(){
 view('review','<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+button('Pet Jesse','pet')+'</div>'+film()+'<div class="row">'+nav('Main menu')+nav('Fight again','start')+download('jesse')+'</div></section>',
 'Jesse   /   Canine Resources','Campaign complete')
 cue('jesse');play('jesse',.83)
}
function pause(){
 if(!playing||game.result)return
 view('pause','<div class="paused">'+label('Round paused  /  '+game.data.room)+'<h2>Beat <span>'+game.data.id+'</span></h2>'+
 '<p class="tip">'+game.data.tip+'</p>'+guide()+'<div class="row">'+button('Resume','resume')+nav('Sensitivity '+round(sensitivity*100)+'%','sensitivity')+nav(musicLabel(),'music')+nav('Retry','retry')+nav('Level select','choose')+nav('Menu')+'</div></div>','Blue pads launch you. Gold pickups double damage for 6 seconds.')
}
function go(resume=false){
 if(!resume)try{
  if(screen!=='intro')scoreOwner={}
  game=new Run(level,{play,finish})
  if(touch&&screen==='intro'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)game.introTime=.86
  setup(game);render(game)
 }catch(err){
  console.error(err);view('error','<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+button('Menu','home')+'</div>');return
 }
 resetInput()
 if(!touch)captureMouse()
 reel=null;menu.hidden=true;hud.hidden=false;screen='game';playing=true
 if(!resume){
  let d=game.data
  const portrait=d.id==='yariv'?'<span class="duo">'+art('yariv')+art('jesse')+'</span>':art(d.id)
  el('reveal').innerHTML=portrait+'<div><b>'+d.id+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+d.enrage+'</h3><p id="punchline">'+(d.phaseTip||d.line)+'</p></div>'
 }
 el('stage').innerHTML=('Level '+num(level)+' / 09')+'<span>'+game.data.room+'</span>'
 if(!resume){el('lastHP').style.transition='none';scale(el('lastHP'),1)}
 song();updateHUD();prev=performance.now()
}
function cmd(s){
 if(!s)return
 soundOn();tone(275,640,.092,'square',.037)
 let [a,v]=s.split('-')
 switch(a){
 case 'start':intro(0);break
 case 'continue':intro(checkpoint);break
 case 'choose':choose();break
 case 'reels':gallery(0);break
 case 'next':case 'prev':gallery(reels.indexOf(reel.h)+(a==='next'?1:-1));break
 case 'pet':if(reel)reel.pet=1;play('jesse',.9);el('foot').textContent='JESSE APPROVES   /   +1 GOOD HUMAN';break
 case 'duel':intro(+v,true);break
 case 'nextboss':intro(level+1,quick);break
 case 'intro':intro(level,quick);break
 case 'review':review();break
 case 'go':case 'retry':go();break
 case 'resume':go(true);break
 case 'music':{
  if(muted)toggleSound()
  else{
   const volumes=[0,25,50,80,100]
   musicLevel=volumes[(volumes.indexOf(musicLevel)+1)%volumes.length]
   store('music',musicLevel)
   put(content.querySelector('[data-cmd=music]'),musicLabel())
  }
  break
 }
 case 'sensitivity':{
  const options=[.35,.5,.7,1,1.35,1.7]
  sensitivity=options[(options.indexOf(sensitivity)+1)%options.length]
  store('sensitivity',sensitivity)
  put(content.querySelector('[data-cmd=sensitivity]'),'Sensitivity '+round(sensitivity*100)+'%')
  break
 }
 default:home()
 }
}
content.addEventListener('click',e=>cmd(e.target.closest('[data-cmd]')?.dataset.cmd))
const held={},input={x:0,y:0,mx:0,my:0,turn:0,fire:false,doDash:false}
const mouse=new MouseLook()
let lockPending=false,locked=false
function captureMouse(){
 if(!world.requestPointerLock||document.pointerLockElement||lockPending)return
 lockPending=true
 const retry=err=>{
  if(playing&&!touch&&err?.name==='NotSupportedError'){
   try{world.requestPointerLock()?.catch(()=>{lockPending=false});return}catch{}
  }
  lockPending=false
 }
 try{world.requestPointerLock({unadjustedMovement:true})?.catch(retry)}catch(err){retry(err)}
}
function fireNow(){
 mouse.flush(input,sensitivity)
 game.trigger(input)
}
let pressing=false,stick=null,look=null,joyX=0,joyY=0
function resetInput(){mouse.reset();Object.keys(held).forEach(k=>delete held[k]);pressing=false;stick=look=null;joyX=joyY=0;input.mx=input.my=0;input.doDash=input.doJump=false;el('stick').firstChild.style.transform=''}

// Release the mouse while the punchline is up. Only a fresh Continue
// action can return to play, including after a tab switch or a long hold.
function showJoke(){
 screen='intermission';playing=false;stop();resetInput()
 if(document.pointerLockElement)document.exitPointerLock()
 el('advance').focus({preventScroll:true})
}
function advance(){
 if(screen!=='intermission'||!game.cutIn)return
 resetInput();game.continueFight()
 soundOn();tone(275,640,.092,'square',.037)
 go(true)
}
el('advance').onclick=advance
el('pause').onclick=pause
document.addEventListener('keydown',e=>{
 if(e.code==='KeyV'&&!e.repeat){el('audio').click();return}
 if(screen==='intermission'){
  if(['Enter','NumpadEnter','Space','Tab'].includes(e.code))e.preventDefault()
  if(!e.repeat&&(e.code==='Enter'||e.code==='NumpadEnter'))advance()
  return
 }
 if(!playing){
  if(e.repeat)return
  if(screen==='choose'){
   if(/^[1-9]$/.test(e.key)){cmd('duel-'+(Number(e.key)-1));return}
   const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[e.code]
   if(dir){
    e.preventDefault()
    const options=[...content.querySelectorAll('.rival')],i=options.indexOf(document.activeElement)
    options[i<0?0:(i+dir+9)%9].focus();return
   }
  }
  if(e.code==='Escape'){if(screen==='pause'||screen==='choose'&&content.querySelector('[data-cmd=resume]'))cmd('resume');else home()}
  else if(screen==='gallery'&&['ArrowLeft','ArrowRight'].includes(e.code))cmd(e.code==='ArrowLeft'?'prev':'next')
  else if(e.code==='Enter'&&e.target.tagName!=='BUTTON')content.querySelector('.btn,.rival')?.click()
  return
 }
 if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 wakeSound()
 held[e.code]=true
 switch(e.code){
 case 'Escape':case 'KeyP':pause();break
 case 'ShiftLeft':case 'ShiftRight':input.doDash=true;break
 case 'Space':case 'KeyJ':input.doJump=true;break
 case 'KeyF':fireNow();break
 case 'KeyQ':game.ability();break
 case 'KeyE':game.swap();break
 case 'KeyR':game.refill();break
 case 'Digit1':case 'Digit2':if(game.gun!==Number(e.key)-1)game.swap();break
 }
})
document.addEventListener('keyup',e=>delete held[e.code])
document.addEventListener('pointerlockerror',()=>{lockPending=false})
document.addEventListener('pointerlockchange',()=>{
 const previous=locked
 lockPending=false;locked=document.pointerLockElement===world
 mouse.reset();input.mx=input.my=0
 if(locked&&(!playing||touch))document.exitPointerLock()
 else if(previous&&!locked&&playing&&!touch)pause()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('blur',()=>pause())
if('serviceWorker' in navigator&&!location.hostname.startsWith('127.0.0.1'))window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})})
world.oncontextmenu=e=>e.preventDefault()
document.addEventListener('pointerdown',wakeSound,true)
world.onpointerdown=e=>{
 if(!playing)return
 if(e.pointerType==='mouse'&&!touchOnly){
  if(e.button===2)game.swap()
  if(e.button===0){pressing=true;fireNow()}
  if(touch){touch=false;hud.classList.remove('touch')}
  captureMouse()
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
  if(touch||lockPending&&!document.pointerLockElement)return
  // Process each hardware report once. If capture was denied, keep aiming
  // available even with the fire button up.
  const reports=e.getCoalescedEvents?.()
  if(reports?.length)for(const sample of reports)mouse.move(sample.movementX,sample.movementY)
  else mouse.move(e.movementX,e.movementY)
 }else if(stick===e.pointerId)moveStick(e)
 else if(look===e.pointerId){
  const prev=lastTouch[e.pointerId];if(!prev)return
  input.mx+=(e.clientX-prev[0])*3.6*sensitivity/max(innerWidth,innerHeight*.71);input.my+=(e.clientY-prev[1])*1.18*sensitivity/innerHeight;lastTouch[e.pointerId]=[e.clientX,e.clientY]
 }
})
function release(e){
 delete lastTouch[e.pointerId]
 if(e.pointerType==='mouse'||e.target===el('blast'))pressing=false
 if(stick===e.pointerId){stick=null;joyX=joyY=0;el('stick').firstChild.style.transform=''}
 if(look===e.pointerId)look=null
}
document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release)
el('stick').onpointerdown=e=>{stick=e.pointerId;e.target.setPointerCapture(stick);moveStick(e)}
el('blast').onpointerdown=e=>{if(look==null&&e.pointerType!=='mouse')look=e.pointerId;e.target.setPointerCapture(e.pointerId);pressing=true;fireNow()}
el('jump').onpointerdown=()=>input.doJump=true
el('dash').onpointerdown=()=>input.doDash=true
el('power').onpointerdown=()=>game.ability()
el('swap').onpointerdown=()=>game.swap()


function put(element,text){if(element.textContent!==text)element.textContent=text}
const meter=key=>el(key).querySelector('.meter i'),life=meter('vitals'),health=meter('boss'),charge=meter('skill'),ammo=meter('gun')
const scale=(node,k)=>node.style.transform='scaleX('+k+')'
function updateHUD(){
 const g=game,e=g.boss,data=g.data
 const intermission=g.cutIn
 if(el('rage').hidden===intermission){
  el('rage').hidden=!intermission;hud.classList.toggle('intermission',intermission)
  if(intermission)showJoke()
 }
 if(g.jesse)put(el('stage').firstElementChild,'Dodge Jesse  /  Hit Yariv')
 if(e.type==='gal')put(el('stage').firstElementChild,'Week '+e.week+'  /  '+(e.reserve?'On base':'In office'))
 const hp=Math.ceil(100*e.hp/e.max),telegraph=e.wind>0,insideZone=g.zones.some(z=>inside(z,g.p))
 put(el('bossName'),data.id+(data.id==='gal'?'  •  '+(e.reserve?'MILUIM':'OFFICE'):'')+'   /   '+hp+'%')
 drawImpact(g,el('cracks'),el('denied'))
 rushLines(g,el('sprint'))
 radar(g,el('radar'),halfFov())
 if(g.time>.025)el('lastHP').style.transition=''
 scale(el('lastHP'),e.hp/e.max)
 const burst=g.boost>0
 hud.classList.toggle('approach',!!g.introTime)
 hud.classList.toggle('boosted',burst)
 hud.classList.toggle('knockout',g.result==='win')
 hud.classList.toggle('focus',g.focus>0)
 hud.classList.toggle('critical',!!g.crit)
 hud.classList.toggle('chargedShot',g.streak%8===7)
 el('runner').classList.toggle('empty',!!g.dash)
 scale(el('runner').querySelector('i'),1-g.dash/1.12)
 put(el('dashStatus'),g.dash?'Dash '+seconds(g.dash):touch?'Dash ready':'Shift  /  Dash')
 put(el('altitude'),g.result?'':g.high?'2× DAMAGE   /   '+seconds(g.high):!g.p.grounded?'AIRBORNE   /   +50%':g.p.y>1?'HIGH GROUND':'')
 put(el('chain'),!g.result&&g.streak>=3?g.streak%8===7?'POWER SHOT READY':g.streak+'×   HIT STREAK':'')
 el('chain').style.opacity=min(1,g.streakTime*4)
 el('chain').style.transform='skew(-8deg) scale('+(1+e.hit*.85)+')'
 scale(health,e.hp/e.max);scale(life,g.hp/100);scale(charge,g.charge/10);scale(ammo,g.ammo/g.cap)
 el('boss').classList.toggle('mad',e.enraged)
 el('hit').hidden=!g.hit;el('target').style.transform='translate(-50%,-50%) scale('+(1+g.recoil*(g.gun?.81:.31))+')'
 const returning=alignedDisc(g)||trickShot(g)
 el('target').style.color=returning?'#70fff6':g.onTarget()?'#ffdf42':'#fff'
 let warning=el('warning')
 warning.hidden=!telegraph
 if(telegraph){
  put(warning.firstChild,e.label)
  if(warning.dataset.caller!==(e.delegate||'')){
   warning.dataset.caller=e.delegate||''
   warning.querySelector('img')?.remove()
   if(e.delegate)warning.insertAdjacentHTML('beforeend',art(e.delegate))
  }
  let avoid=g.zones.length?(insideZone?(e.move==='cross'?'Dodge diagonally':'Move sideways'):'Clear!'):'Dodge the volley'
  if(['ruler','discs','return'].includes(e.move))avoid='Shoot it back!'
  if(['serve','rally'].includes(e.move))avoid='Shoot it back!'
  if(['eggs','prompt'].includes(e.move))avoid='Shoot the eggs!'
  if(e.move==='papers')avoid='Shoot the papers back!'
  const language=e.move==='papers'?'he':'en'
  if(warning.firstChild.lang!==language)warning.firstChild.lang=language
  if(e.reserve||e.move==='riff'||e.move==='solo')avoid='Jump or strafe'
  if(e.move==='fill'||e.move==='encore')avoid=insideZone?'Keep moving':'Clear!'
  put(warning.children[1],avoid);warning.classList.toggle('clear',avoid==='Clear!')
  scale(warning.children[2],e.wind/e.delay)
 }
 let off=delta(angle(g.p,e)-g.p.a)
 const bubble=el('bubble')
 bubble.hidden=!g.talk||!!e.wind||Math.abs(off)>halfFov()*.95
 if(!bubble.hidden){
  put(bubble,g.banter)
  const anchor=speechPosition(e)
  const dir=anchor.x<-.12?1:-1
  const portrait=innerWidth<=innerHeight
  const dx=portrait?12:Math.min(23,14*innerHeight/innerWidth+5)
  const at=50+50*anchor.x+dx*dir
  bubble.classList.toggle('right',dir>0)
  bubble.style.left=max(20,min(80,at))+'%'
  bubble.style.top=max(23,min(41,50-50*anchor.y-(portrait?6:1)))+'%'
 }
 const edge=el('behind')
 put(edge,Math.abs(off)>halfFov()&&!g.result?(off<0?'◀  '+data.id:data.id+'  ▶'):'')
 edge.classList.toggle('left',off<0)
 el('blood').style.color=g.ouch?'#ff2025':'#39faf0';el('blood').style.opacity=g.ouch?g.ouch*2.4:g.shield?.33:g.rush?.25:insideZone?.18:0
 if(insideZone&&!g.shield&&!g.rush)el('blood').style.color='#ff2840'
 put(el('pop'),g.result?(g.result==='win'?'K.O.!':'DOWN!'):g.popTime>0?g.banner:'')
 let tip=g.introTime?'Blue pads launch   •   Gold tokens double damage':!g.rounds&&g.time<5?(touch?'Drag Fire to aim and shoot':'Aim with mouse   •   Click to fire'):
  g.reload?'Reloading…':returning?'Fire to return!':facing(g)&&!g.onTarget()?facing(g)?.block.solid?'Jump to climb   /   Dash to flank':'Break cover for supplies':
  g.time<6&&!telegraph?(touch?'Jump over shots   /   Dash to counter':'Space   •   Jump      /      Shift   •   Dash'):''
 const pounce=el('pounce')
 pounce.hidden=!g.jesse?.mark
 if(!pounce.hidden){
  const clear=!inPounce(g)
  pounce.classList.toggle('clear',clear)
  put(pounce.querySelector('span'),clear?'Clear!':'Pounce • Dodge!')
  scale(pounce.querySelector('i'),pounceProgress(g.jesse))
 }
 put(el('hint'),g.result||telegraph||g.popTime||!pounce.hidden?'':tip)
 put(el('hp'),g.hp+' HP');put(el('gunname'),burst?'Rapid '+Math.ceil(g.boost)+'s':g.gun?'Panini':'CC-9000');put(el('ammo'),g.ammo+' / '+g.cap)
 put(el('ability'),g.shield?'Shield active':g.charge===10?(touch?'Tap shield':'Q   •   Shield ready'):'Shield')
 put(el('skill').children[1],g.shield?seconds(g.shield):round(g.charge*10)+'%')
 el('skill').classList.toggle('charged',g.charge===10||g.shield>0)
 el('vitals').classList.toggle('low',g.hp<34)
 el('power').style.opacity=g.charge===10?1:.52;el('dash').style.opacity=g.dash?.48:1
}
let prev=0
function loop(now){
 requestAnimationFrame(loop)
 let dt=min(.1,max(.0001,(now-prev)/1000));prev=now
 if(reel)runReel(dt)
 if(!playing)return
 mouse.flush(input,sensitivity)
 input.x=Number(!!held.KeyD)-Number(!!held.KeyA)+joyX
 input.y=Number(!!(held.KeyW||held.ArrowUp))-Number(!!(held.KeyS||held.ArrowDown))+joyY
 input.turn=Number(!!held.ArrowRight)-Number(!!held.ArrowLeft)
 input.fire=!!(pressing||held.KeyF)
 while(playing&&dt>0){let slice=min(dt,.02);game.step(slice,input);dt-=slice}
 if(playing){if(!game.cutIn||el('rage').hidden)render(game);updateHUD()}
}
Promise.all([ready,document.fonts.load('32px Impactful'),document.fonts.load('24px Display'),document.fonts.load('48px Hebrew','כשרות')]).then(([ok])=>{
 if(!ok)throw new Error('Texture missing')
 const params=new URLSearchParams(location.search),spotlight=params.get('cam')
 if(reels.includes(spotlight))gallery(reels.indexOf(spotlight))
 else if(params.has('levels'))choose()
 else if(names.includes(params.get('boss')))intro(names.indexOf(params.get('boss')),true)
 else home()
 requestAnimationFrame(loop)
}).catch(err=>{console.error(err);content.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'})
