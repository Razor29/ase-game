import {tour,names} from './lore.js'
import {acts,reels} from './skits.js'
import {Run,angle,delta,inside} from './combat.js'
import {setup,render,ready,drawReel} from './scene.js'
const el=s=>document.getElementById(s),{min,max,sin,cos,round,floor,PI}=Math
let menu=el('menu'),hud=el('hud'),content=el('content'),world=el('world')
let screen='home',game,playing=false,level=0,quick=false,reel=null
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
if(touch)hud.classList.add('touch')
const title=n=>n[0].toUpperCase()+n.slice(1)
const memory=new Map()
let ctx,muted=false,music,beat=0,sounds={},read=(key,d)=>{if(memory.has(key))return memory.get(key);try{return JSON.parse(localStorage.getItem('ase-'+key))??d}catch{return d}}
function store(key,val){memory.set(key,val);try{localStorage.setItem('ase-'+key,JSON.stringify(val))}catch{}}

let records=read('duels',{}),checkpoint=read('round',0),manual=read('manual',false)
muted=read('mute',false)
function art(n){return '<img class="figure" src="gifs/'+n+'.gif" alt="'+title(n)+'">'}
function button(label,cmd,cl='btn'){return '<button class="'+cl+'" data-cmd="'+cmd+'">'+label+'</button>'}
function label(t){return '<div class="kicker">'+t+'</div>'}
function volumeIcon(){el('audio').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg>';el('audio').title=muted?'Unmute':'Mute'}
volumeIcon()
const loadedAudio=new Map()
async function loadSound(name){
 for(let attempt=0;attempt<3;attempt++){
  try{
   const r=await fetch('assets/'+name+'.mp3',{cache:attempt?'reload':'default'})
   if(!r.ok)throw new Error('Audio response '+r.status)
   sounds[name]=await ctx.decodeAudioData(await r.arrayBuffer())
   return
  }catch{
   if(attempt<2)await new Promise(r=>setTimeout(r,450*(attempt+1)))
  }
 }
}
function soundOn(){
 if(!ctx){
  try{ctx=new AudioContext()}catch{return}
  for(let n of ['pew','standup','jesse','overage','upgrade','toast','crash','blam','rack']){
   loadedAudio.set(n,loadSound(n))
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
 if(n==='warn')return tone(338*rate,190*rate,.34,'triangle',.21)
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
 '<div class="actions">'+(more?nav('Restart','start'):'')+nav('Pick a boss','choose')+nav('Office Cam','reels')+'</div></section>',
 'ASE   /   TEL AVIV',count()?count()+' / 9   DEFEATED':'SOLO   //   01 – 09')
}
function choose(){
 view('choose','<section class="pick"><div class="hline"><h2>Pick a <span>boss</span></h2>'+nav('‹ Menu')+'</div><div class="rivals">'+tour.map((d,i)=>
 '<button class="rival" data-cmd="duel-'+i+'" style="--color:'+d.color+';--arena:url(assets/arena'+floor(d.wall/3)+'.webp);--pos:'+d.wall%3*50+'%">'+art(d.id)+
 '<div><small>'+(records[d.id]?'✓ '+seconds(records[d.id]):'0'+(i+1))+'</small><h3>'+d.id+'</h3><p>'+d.title+'</p></div></button>').join('')+
 '</div></section>','Single fight   /   Campaign stays saved',count()+' of 9 beaten')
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
 if(t>r.hit+3.13){r.time=t=0;r.impact=false}
 if(floor(t*16)===r.frame)return
 r.frame=floor(t*16)
 if(t>=r.hit&&!r.impact){
  r.impact=true;play(r.h==='jesse'?'jesse':r.h==='gal'||r.h==='michael'?'blam':'rack',.43,1.13)
 }
 drawReel(r.ctx,r.h,t)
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
 return '<div class="keys">'+(touch?'<b>Hold Fire</b> to shoot &nbsp; <b>Stick</b> to move &nbsp; <b>Dash</b> to dodge':
 '<b>Hold Space</b> or click to fire &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash')+
 '</div><p class="fine">'+(manual?(touch?'Drag to aim':'Mouse to aim'):'Auto aim on')+' &nbsp; / &nbsp; '+(touch?'Swap for shotgun &nbsp; / &nbsp; Shield when full':'E swap gun &nbsp; / &nbsp; Q shield when full')+'</p>'
}
function intro(i,one=false){
 level=i;quick=one
 let d=tour[level]
 view('intro','<section class="brief"><div class="reelwrap">'+film()+'</div><div class="info">'+label((quick?'Single fight':'Boss '+num(level)+' / 09')+'  •  '+d.room)+
 '<h2>'+d.id+'</h2><h3>'+d.title+'</h3><p class="tip">'+d.tip+'</p><div class="row">'+button('Fight '+d.id,'go')+nav('Back',quick?'choose':'home')+'</div></div>'+
 '<div class="instructions">'+guide()+'</div></section>','Shoot '+d.id+' until the red bar is empty.',records[d.id]?'Best   '+seconds(records[d.id]):'')
 cue(d.id)
}
function finish(won){
 const d=game.data,n=d.id,t=game.endTime,best=records[n]
 if(won){
  if(!best||best>t){records[n]=t;store('duels',records)}
  if(!quick){checkpoint=level+1;store('round',checkpoint)}
 }
 play(won?'upgrade':'crash',.75)
 const next=quick?button('Pick a boss','choose'):level===8?button('Meet Jesse','review'):button('Next • '+title(names[level+1]),'nextboss')
 view(won?'victory':'loss','<section class="result"><div class="spot">'+art(n)+'</div><div>'+
 label((quick?'Single fight':'Boss '+num(level)+' / 09')+'   •   '+d.room)+
 '<h2>'+n+(won?' <span>KO!</span>':' wins')+'</h2><p class="quip">'+(won?d.ko:d.loss)+'</p>'+
 '<p class="fine">'+(won?(best&&best>t?'Personal best   /   ':'')+seconds(t)+'   •   '+game.hp+' HP left   •   '+game.parries+' counters':d.tip)+'</p>'+
 '<div class="row">'+(won?next:button('Retry','retry'))+nav(won?'Rematch':'See intro',won?'retry':'intro')+nav('Menu')+'</div></div></section>',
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
 '<p class="tip">'+game.data.tip+'</p>'+guide()+'<div class="row">'+button('Resume','resume')+nav('Auto aim '+(manual?'off':'on'),'aim')+nav('Retry','retry')+nav('Menu')+'</div></div>','Reload is automatic. Shield blocks attacks and clears shots.')
}
function go(resume=false){
 if(!resume)try{
  game=new Run(level,{play,song,finish},manual);setup(game);render(game)
 }catch(err){
  console.error(err);view('error','<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+button('Menu','home')+'</div>');return
 }
 if(!touch&&manual&&world.requestPointerLock)try{world.requestPointerLock()?.catch(()=>{})}catch{}
 reel=null;menu.hidden=true;hud.hidden=false;screen='game';playing=true
 if(!resume){
  let d=game.data
  el('rage').innerHTML='<div class="slash">'+art(d.id)+'<div><b>'+d.id+' &nbsp; / &nbsp; PHASE 2</b><h3>'+d.enrage+'</h3><p>'+d.line+'</p></div></div>'
 }
 el('stage').innerHTML=(quick?'DUEL':num(level)+' / 09')+'<span>'+game.data.room+'</span>'
 song(+game.boss.enraged);updateHUD();prev=performance.now()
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
 case 'pet':play('jesse',.9);el('foot').textContent='JESSE APPROVES   /   +1 GOOD HUMAN';break
 case 'duel':intro(+v,true);break
 case 'nextboss':intro(level+1);break
 case 'intro':intro(level,quick);break
 case 'review':review();break
 case 'go':case 'retry':go();break
 case 'resume':go(true);break
 case 'aim':manual=!manual;store('manual',manual);game.manual=manual;game.p.pitch=0;playing=true;pause();break
 default:home()
 }
}
content.addEventListener('click',e=>cmd(e.target.closest('[data-cmd]')?.dataset.cmd))
const held={},input={x:0,y:0,mx:0,my:0,turn:0,fire:false,doDash:false}
let pressing=false,stick=null,look=null,joyX=0,joyY=0
function resetInput(){Object.keys(held).forEach(k=>delete held[k]);pressing=false;stick=look=null;joyX=joyY=0;input.mx=input.my=0;input.doDash=false;el('stick').firstChild.style.transform=''}

el('pause').onclick=pause
document.addEventListener('keydown',e=>{
 if(e.code==='KeyV'&&!e.repeat){el('audio').click();return}
 if(!playing){
  if(e.repeat)return
  if(e.code==='Escape'){if(screen==='pause')cmd('resume');else home()}
  else if(screen==='gallery'&&['ArrowLeft','ArrowRight'].includes(e.code))cmd(e.code==='ArrowLeft'?'prev':'next')
  else if(e.code==='Enter'&&e.target.tagName!=='BUTTON')content.querySelector('.btn,.rival')?.click()
  return
 }
 if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 held[e.code]=true
 switch(e.code){
 case 'Escape':case 'KeyP':pause();break
 case 'ShiftLeft':case 'ShiftRight':input.doDash=true;break
 case 'KeyQ':game.ability();break
 case 'KeyE':game.swap();break
 case 'KeyR':game.refill();break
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
 if(e.pointerType==='mouse'){
  if(e.button===2)game.swap()
  if(e.button===0){pressing=true;game.shoot()}
  if(manual&&!document.pointerLockElement)world.requestPointerLock?.()?.catch(()=>{})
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
  if(manual&&(document.pointerLockElement||pressing)){input.mx+=e.movementX*.00275;input.my+=e.movementY*.00145}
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
el('stick').onpointerdown=e=>{stick=e.pointerId;e.target.setPointerCapture(stick);moveStick(e)}
el('blast').onpointerdown=e=>{if(look==null&&e.pointerType!=='mouse')look=e.pointerId;e.target.setPointerCapture(e.pointerId);pressing=true;game.shoot()}
el('dash').onpointerdown=()=>input.doDash=true
el('power').onpointerdown=()=>game.ability()
el('swap').onpointerdown=()=>game.swap()


function put(element,text){if(element.textContent!==text)element.textContent=text}
const meter=key=>el(key).querySelector('.meter i'),life=meter('vitals'),health=meter('boss'),charge=meter('skill'),ammo=meter('gun')
const scale=(node,k)=>node.style.transform='scaleX('+k+')'
function updateHUD(){
 const g=game,e=g.boss,data=g.data
 const intermission=g.cutIn>0
 if(el('rage').hidden===intermission){
  el('rage').hidden=!intermission;hud.classList.toggle('intermission',intermission)
 }
 const hp=Math.ceil(100*e.hp/e.max),telegraph=e.wind>0,insideZone=g.zones.some(z=>inside(z,g.p))
 put(el('bossName'),data.id+'   /   '+hp+'%')
 scale(health,e.hp/e.max);scale(life,g.hp/100);scale(charge,g.charge/10);scale(ammo,g.ammo/g.cap)
 el('boss').classList.toggle('mad',e.enraged)
 el('hit').hidden=!g.hit;el('target').style.transform='translate(-50%,-50%) scale('+(1+g.recoil*(g.gun?.81:.31))+')'
 el('target').style.color=g.onTarget()?'#fff':'#ff8858'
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
  put(warning.children[1],avoid);warning.classList.toggle('clear',avoid==='Clear!')
  scale(warning.children[2],e.wind/e.delay)
 }
 let off=delta(angle(g.p,e)-g.p.a)
 put(el('behind'),g.manual&&Math.abs(off)>.6?(off<0?'◀  '+data.id:data.id+'  ▶'):'')
 el('blood').style.color=g.ouch?'#ff2025':'#39faf0';el('blood').style.opacity=g.ouch?g.ouch*2.4:g.shield?.33:g.rush?.25:insideZone?.18:0
 if(insideZone&&!g.shield&&!g.rush)el('blood').style.color='#ff2840'
 put(el('pop'),g.result?(g.result==='win'?'K.O.!':'DOWN!'):g.popTime>0?g.banner:'')
 let tip=!g.rounds?(touch?'Hold Fire to shoot ':'Hold Space to shoot ')+title(data.id):
  g.reload?'Reloading…':g.time<6&&!telegraph?(touch?'Use the stick to dodge':'A / D   •   Dodge sideways'):''
 put(el('hint'),g.result||telegraph&&g.rounds?'':tip)
 put(el('hp'),g.hp+' HP');put(el('gunname'),g.gun?'Panini':'CC-9000');put(el('ammo'),g.ammo+' / '+g.cap)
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
 input.x=Number(!!(held.KeyD||!manual&&held.ArrowRight))-Number(!!(held.KeyA||!manual&&held.ArrowLeft))+joyX
 input.y=Number(!!(held.KeyW||held.ArrowUp))-Number(!!(held.KeyS||held.ArrowDown))+joyY
 input.turn=Number(!!held.ArrowRight)-Number(!!held.ArrowLeft)
 input.fire=!!(pressing||held.Space)
 while(playing&&dt>0){let slice=min(dt,.02);game.step(slice,input);dt-=slice}
 if(playing){if(!game.cutIn||el('rage').hidden)render(game);updateHUD()}
}
Promise.all([ready,document.fonts.load('32px Impactful'),document.fonts.load('24px Display')]).then(([ok])=>{
 if(!ok)throw new Error('Texture missing')
 const spotlight=new URLSearchParams(location.search).get('cam')
 if(reels.includes(spotlight))gallery(reels.indexOf(spotlight))
 else if(names.includes(new URLSearchParams(location.search).get('boss')))intro(names.indexOf(new URLSearchParams(location.search).get('boss')),true)
 else home()
 requestAnimationFrame(loop)
}).catch(err=>{console.error(err);content.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'})
