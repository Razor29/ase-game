import {Score,screenTrack} from './score.js'
import {MouseLook} from './mouse.js'
import {inPounce,pounceProgress} from './jesse.js'
import {tour,names,roster,resume} from './lore.js'
import {cue as bow} from './sasson.js'
import {tune,difficulties,perks} from './tune.js'
import {saga,isSaga,episodeTune,levelOf,pairs,shift,shiftTune,offers,pairTune,daily,tally,stars,shareDaily,shareInvite,readInvite} from './modes.js'
import {ranks,rank,multiplier} from './style.js'
import {nf,roman,nameOf,vs,chip,icon,button,nav,kicker as label,figure as art,poster,modeGrid,pairGrid,brief,builder,perkPick,scorecard,crawl,ladder,signup} from './pages.js'
import {acts,reels} from './skits.js'
import {Run,angle,delta,inside} from './combat.js'
import {alignedDisc} from './frisbee.js'
import {radar,rushLines,threats} from './radar.js'
import {trickShot} from './volley.js'
import {facing} from './arena.js'
import {drawImpact} from './impact.js'
import {Board,tabs,cleanName} from './board.js'
import {opening as premiere,preload} from './opening.js'
import {lines,tape} from './voice.js'
import {workload} from './burnout.js'
import {setup,render,ready,progress,prepare,summon,drawReel,halfFov,speechPosition} from './scene.js'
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
const memory=new Map()
let ctx,fxBus,muted=false,score,scoreOwner,sounds={},read=(key,d)=>{if(memory.has(key))return memory.get(key);try{return JSON.parse(localStorage.getItem('ase-'+key))??d}catch{return d}}
function store(key,val){memory.set(key,val);try{localStorage.setItem('ase-'+key,JSON.stringify(val))}catch{}}

let records=read('duels',{}),checkpoint=read('round',0),order=read('order',null),chapter=0,sensitivity=read('sensitivity',1)
muted=read('mute',false)
let musicLevel=read('music',80)
const musicLabel=()=>muted?'Sound off':'Music '+musicLevel+'%'
// What the next Run is made of. The campaign is just the plainest plan.
let plan={mode:'story'},difficulty=difficulties[read('difficulty')]?read('difficulty'):'full'
let draft={foes:['gal'],rules:[],difficulty:'full'},openInvite=null
// Anyone halfway through an old save keeps the old order.
if(!isSaga(order))order=roster.map((d,i)=>i)
const open=()=>read('secret',false)||checkpoint>=9||names.every(n=>records[n])
const pace=()=>nav('Pace: '+difficulties[difficulty].name,'pace')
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
  loadSound('standup');loadSound('score-menu').then(()=>{if(screen==='home')loadSound('score-crawl')})
  for(const n of ['pew','jesse','upgrade','toast','crash','blam','rack','orbit','royal','riff','kit','crashkit','paddle','hen','perfect','bottle'])loadSound(n)
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function wakeSound(){
 if(muted)return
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
// Filtered noise that slides from one pitch to another: water, tyres, steam.
function hiss(from,to,d,vol){
 const n=ctx.sampleRate*d|0,buffer=ctx.createBuffer(1,n,ctx.sampleRate),data=buffer.getChannelData(0)
 for(let i=0;i<n;i++)data[i]=Math.random()*2-1
 const b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime
 b.buffer=buffer;f.type='bandpass';f.Q.value=1.1;f.frequency.value=from;f.frequency.exponentialRampToValueAtTime(to,t+d)
 gain.gain.value=vol;gain.gain.setValueAtTime(vol,t+d*.55);gain.gain.exponentialRampToValueAtTime(.0001,t+d)
 b.connect(f).connect(gain).connect(fxBus);b.start()
}
function play(n,level=.65,rate=1,loop=false){
 if(!ctx||muted)return
 if(n==='flush'){hiss(2600,240,1.25,.5);tone(260,70,.9,'sine',.16);return}
 if(n==='boom'){hiss(1500*rate,70,.95,level);tone(120*rate,24,.8,'sine',level*.75);tone(64*rate,30,.42,'square',level*.13);setTimeout(()=>hiss(420,110,1.1,level*.3),120);return}
 if(n==='roar'){hiss(520,250,2.3,level*.3);for(let i=0;i<16;i++)setTimeout(()=>hiss(2600+Math.random()*2600,900,.05,level*.35),Math.random()*2100);return}
 if(n==='knock'){tone(150*rate,48,.16,'sine',level*.6);tone(310*rate,90,.07,'square',level*.12);hiss(900*rate,240,.09,level*.3);return}
 if(n==='clang'){for(const f of [523,1187,1741,2613])tone(f*rate,f*rate*.985,.55,'triangle',level*.13);hiss(3200,900,.12,level*.4);return}
 if(n==='skid'){hiss(1900*rate,900*rate,.5,level*.34);tone(1240*rate,760*rate,.42,'sawtooth',level*.035);return}
 if(n==='whoosh'){hiss(260*rate,2300*rate,.36,level*.5);return}
 if(n==='puff'){hiss(1700,380,.24,level*.4);return}
 if(n==='pat'){hiss(760,320,.08,level*.6);tone(170,80,.06,'sine',level*.35);return}
 if(n==='steam'){hiss(5200,2600,.7,level*.42);return}
 if(n==='sizzle'){hiss(6800*rate,4700*rate,1.5,level*.17);for(let i=0;i<12;i++)setTimeout(()=>hiss(5200+Math.random()*2600,3400,.04,level*.24),Math.random()*1300);return}
 if(n==='snapshot'){tone(3900,1500,.03,'square',level*.12);hiss(7600,3600,.16,level*.34);return}
 if(n==='zap'){for(let i=0;i<9;i++)setTimeout(()=>{const f=(180+Math.random()*1900)*rate;tone(f,f*(.4+Math.random()*1.4),.05,'sawtooth',level*.12);hiss(3000+Math.random()*4000,900,.05,level*.34)},i*42);return}
 if(n==='step'){tone(104*rate,46,.085,'sine',level*.42);hiss(700*rate,240,.055,level*.24);return}
 if(n==='creak'){tone(210*rate,345*rate,.3,'sawtooth',level*.09);tone(318*rate,262*rate,.34,'triangle',level*.12);return}
 if(n==='boing'){tone(140,520,.12,'triangle',level*.6);setTimeout(()=>{for(let i=0;i<5;i++)setTimeout(()=>tone(430-i*36,300-i*30,.1,'triangle',level*.34/(1+i*.4)),i*74)},90);return}
 if(n==='neon'){tone(118*rate,121*rate,.19,'sawtooth',level*.14);tone(1900,2300,.05,'square',level*.05);return}
 if(n==='printer'){for(let i=0;i<11;i++)setTimeout(()=>{tone(620+90*(i%3),700,.035,'square',level*.09);hiss(2600,1700,.035,level*.24)},i*58);return}
 if(n==='boot'){tone(620*rate,625*rate,.055,'square',level*.16);return}
 if(n==='gulp'){tone(250*rate,118*rate,.11,'sine',level*.7);return}
 if(n==='crush'){hiss(3400,700,.17,level*.7);for(let i=0;i<4;i++)setTimeout(()=>tone(900+Math.random()*900,380,.045,'triangle',level*.3),i*34);return}
 if(n==='sniff'){hiss(1500,3300,.17,level*.3);setTimeout(()=>hiss(1500,3900,.24,level*.36),215);return}
 if(n==='fizz'){tone(1700*rate,420,.045,'square',level*.2);hiss(7200*rate,3100,.46,level*.42);return}
 if(n==='cans'){for(let i=0;i<7;i++)setTimeout(()=>{const f=1000+Math.random()*1500;tone(f,f*.62,.07,'triangle',level*.3);tone(f*2.4,f*2,.03,'sine',level*.16)},i*52+Math.random()*34);return}
 if(n==='snap'){tone(900,90,.06,'square',level*.3);tone(230,58,.5,'triangle',level*.4);setTimeout(()=>tone(120,330,.24,'triangle',level*.22),90);return}
 if(n==='engine'){tone(62*rate,128*rate,.95,'sawtooth',.13);tone(41*rate,86*rate,1,'square',.07);hiss(300,900,.8,.1);return}
 if(n==='hum'){tone(180,840,.95,'sine',.12);tone(271,1270,.95,'sine',.06);return}
 if(n==='bell'){for(const [i,f] of [2093,2637,2093,2637].entries())setTimeout(()=>tone(f,f*.995,.42,'sine',.11),i*85);return}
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
 if(n==='whiff'){tone(1500*rate,340*rate,.13,'sine',level*.5);tone(240*rate,520*rate,.1,'triangle',level*.3);return}
 if(n==='parry'){tone(85,41,.33,'sine',.42);n='perfect';level=.87}
 if(n==='warn')return tone(338*rate,190*rate,.34,'triangle',.21)
 if(n==='dash'){tone(130,990,.18,'sine',.22);tone(190,53,.16,'triangle',.28);return}
 if(n==='pew'&&level>=.3){tone(176,39,.137,'sine',.33);tone(720,110,.06,'triangle',.17)}
 if(n==='toast'&&level===.7&&rate<1.2){tone(115,31,.255,'sine',.46);tone(268,52,.124,'triangle',.29)}
 if(n==='hurt')return tone(115,42,.27,'sawtooth',.18)
 if(n.startsWith('voice-'))return speak(n.slice(6),level)
 if(!sounds[n])return
 const b=ctx.createBufferSource(),gain=ctx.createGain();b.buffer=sounds[n];b.loop=loop;b.playbackRate.value=rate
 gain.gain.value=level;b.connect(gain).connect(fxBus);b.start()
 return b
}
// One robot, one mouth: a new line cuts the old one off.
let speaking=null
function speak(key,level){
 const [at,long]=lines[key],buffer=sounds[tape(key)]
 try{speaking?.stop()}catch{}
 speaking=null
 if(!buffer){loadSound(tape(key));return}
 const b=ctx.createBufferSource(),gain=ctx.createGain();b.buffer=buffer;gain.gain.value=level*1.15
 b.connect(gain).connect(fxBus);b.start(0,at,long+.08);speaking=b;score?.duck?.(long)
}
function stop(){score?.stop()}
const hot=()=>game.director?game.director.wave>4:game.foes.some(e=>e.enraged)
let crawlAt=0
function song(){
 if(!ctx||muted||!musicLevel||document.hidden){stop();return}
 const quiet=screenTrack(screen)
 if(playing)score.play(game.data.id,hot(),.0065*musicLevel,scoreOwner)
 else if(screen==='intro'||screen==='briefing')score.play(roster[level].id,false,.0039*musicLevel,scoreOwner)
 else if(quiet==='crawl')score.play(quiet,false,.0065*musicLevel,quiet,{since:ctx.currentTime-(performance.now()-crawlAt)/1000,backup:false})
 // The track name is the owner, so walking between menus never restarts it.
 else if(quiet)score.play(quiet,false,.0036*musicLevel,quiet,{backup:false})
 else stop()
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
 cut?.();cut=null
 screen=key;playing=false;reel=null;resetInput()
 if(document.pointerLockElement)document.exitPointerLock()
 menu.hidden=false;hud.hidden=true;menu.className=key
 content.innerHTML=html;el('foot').textContent=foot||'ASE WARS  /  TEL AVIV';el('stamp').textContent=stamp||''
 content.getAnimations().forEach(a=>{a.cancel();a.play()})
 song()
 if(key==='intro'||key==='briefing')warm()
}

const num=i=>String(i+1).padStart(2,'0')
const seconds=time=>time.toFixed(1)+'s'
const download=(h)=>'<a class="link" download="ASE-'+h+'.gif" href="clips/'+h+'.gif">Save GIF</a>'
const count=()=>names.filter(n=>records[n]).length

function home(){
 preload();ledger.catchUp()
 const more=checkpoint>0&&checkpoint<10
 plan={mode:'story'}
 view('home','<section class="hero"><h1>ASE<b>WARS</b></h1><div class="ribbon">EPISODES I – IX</div>'+
 '<p>Nine coworkers went to the dark side.<br>HR is not coming.</p>'+
 button(more?'Continue • '+roman(checkpoint):checkpoint===10?'Play again':'Start campaign',more?'continue':'start')+
 button('Game modes','modes','btn levels')+
 '<div class="actions">'+(more?nav('Restart','start'):'')+nav('Episodes','choose')+nav('Daily','mode-daily')+nav('Office Cam','reels')+(ledger.on?nav('High scores','scores'):'')+'</div></section>',
 'ASE WARS   /   TEL AVIV',count()?count()+' / 9   DEFEATED':'SIX MODES   //   TEN BOSSES')
}
function choose(){
 const paused=screen==='pause'
 const back='<div class="ends">'+(paused?'':pace())+(paused?nav('‹ Resume','resume'):nav('‹ Menu'))+'</div>'
 view('choose','<section class="pick"><div class="hline"><h2>Pick an <span>episode</span></h2>'+back+'</div><div class="rivals">'+roster.map((d,i)=>{
  const best=records[d.id],locked=i===9&&!open()
  return '<button class="rival tile'+(i===9?' secret':'')+(locked?' locked':'')+'" data-cmd="duel-'+i+'"'+(locked?' disabled':'')+' aria-label="Episode '+roman(i)+' · '+(locked?'Locked':nameOf(d.id)+' · '+d.room)+(best?' · Best '+seconds(best):'')+'" style="--color:'+d.color+';--arena:url(assets/level-'+d.id+'.webp)">'+
   '<small>'+roman(i)+'</small>'+(best?'<strong>✓ '+seconds(best)+'</strong>':'')+art(d.id)+
   '<div><h3>'+(locked?'???':nameOf(d.id))+'</h3><p>'+(locked?'Finish the campaign':d.room)+'</p></div></button>'
 }).join('')+'</div></section>',touch?'Campaign progress stays saved':'1 – 9, 0  /  Pick an episode   •   Campaign progress stays saved',count()+' of 9 beaten')
}
// The menu opens at once. Only a reel or a fight has to wait for the pictures.
let stocked=false
const jam=()=>view('hold','<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>')
function hold(then){
 if(stocked)return false
 const from=screen;view('hold','<div class="loading"></div>')
 const line=content.querySelector('.loading'),show=()=>{line.textContent='LOADING THE BOSSES… '+floor(progress()*100)+'%'}
 show();const beat=setInterval(show,120)
 ready.then(ok=>{
  clearInterval(beat)
  if(!line.isConnected)return
  if(!ok)return jam()
  stocked=true;screen=from;then()
 })
 return true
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
 if(hold(()=>gallery(i)))return
 const h=reels[(i+reels.length)%reels.length]
 view('gallery','<section class="cinema"><div class="hline"><h2>'+h+' <span>/ Office Cam</span></h2>'+nav('‹ Menu')+'</div>'+film()+
 '<div class="row">'+nav('‹ Prev','prev')+download(h)+(h==='jesse'?button('Pet Jesse','pet'):button('Fight '+h,'duel-'+names.indexOf(h)))+nav('Next ›','next')+'</div></section>',
 'OFFICE CAM   /   '+acts[h][4],num(reels.indexOf(h))+' / 10')
 cue(h)
}
function guide(){
 return '<div class="keys">'+(touch?'<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault &nbsp; <b>Swap</b> 3 guns':
 '<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>1 2 3</b> guns &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash &nbsp; <b>Q</b> shield')+
 '</div><p class="fine tones"><span style="--c:#ff3048">Red path hits you</span><span style="--c:#3dffb0">Green path misses</span>'+[['#35fffa','Shoot it back'],['#c168ff','Shoot it down'],['#ffc629','Jump over it']].map(([c,t])=>'<span style="--c:'+c+'">'+t+'</span>').join('')+'</p>'
}
const episode=i=>'Episode '+roman(i)
// In the campaign the number is the round. Anywhere else it is the boss.
const stageNo=()=>quick?level:chapter
const start=()=>{
 store('campaign',{})
 if(open())store('secret',true)
 order=saga(Math.random()*1e9>>>0);checkpoint=0
 store('order',order);store('round',0);opening()
}
const enter=n=>{chapter=n;intro(order[n])}
function intro(i,one=false){
 if(hold(()=>intro(i,one)))return
 summon([roster[i].id])
 level=i;quick=one;plan={mode:'story'};scoreOwner={}
 let d=roster[level]
 view('intro','<section class="brief"><div class="reelwrap">'+(i===9?poster(['amir']):film())+'</div><div class="info">'+label(episode(stageNo())+'  •  '+d.room)+
 '<h2>'+nameOf(d.id)+'</h2><h3>'+d.title+'</h3><p class="tip">'+d.tip+'</p><div class="row">'+button('Fight '+nameOf(d.id),'go')+pace()+nav('Back',quick?'choose':'home')+'</div></div>'+
 '<div class="instructions">'+guide()+'</div></section>','Jump over shots. Land an airborne hit for 50% more damage.',records[d.id]?'Best   '+seconds(records[d.id]):'')
 if(i<9)cue(d.id)
}
// ---- The shared board
const ledger=new Board({read,store})
let posting=0
// Goes under a result. Asks for a name once, then posts by itself.
function report(id,score,detail){
 if(!ledger.on||!(score>0))return
 const at=++posting,slot=document.createElement('div');slot.className='post'
 content.querySelector('.row').before(slot)
 const live=()=>at===posting&&slot.isConnected
 const go=async()=>{
  slot.textContent='Filing your score…'
  try{
   const r=await ledger.post(id,score,detail)
   if(!live()||!r)return
   slot.innerHTML=(r.rank?'<b>#'+r.rank+'</b> on the shared board'+(r.best>score?' with your best, '+nf(r.best):''):'Not in the top 25 yet')+nav('See the board','scores-'+id.split('-')[0])
   if(r.rank===1&&r.best===Math.floor(score))play('royal',.8,1.2)
  }catch{if(live())slot.textContent='The board is out of office. Your score is saved and will be sent later.'}
 }
 if(ledger.name.length>1)return go()
 slot.innerHTML=signup()
 slot.firstChild.onsubmit=e=>{e.preventDefault();ledger.name=slot.querySelector('input').value;if(ledger.name.length>1)go();else slot.querySelector('input').focus()}
}
async function scores(tab='campaign'){
 if(!tabs[tab])tab='campaign'
 const at=++posting,id=tab==='daily'?'daily-'+daily().number:tab
 const show=(list,note)=>{
  view('scores',ladder({tab,list,note,name:ledger.name}),'Your best run in each mode','')
 }
 show(null,'Asking the database nicely…')
 let list=null,note='Nobody yet. This could be you.'
 try{list=await ledger.top(id)}catch{note='The board is out of office. Try again in a minute.'}
 if(at===posting&&screen==='scores')show(list,note)
}
const paceNote=()=>difficulties[difficulty].name
// ---- The other five modes
const saved=key=>read(key,{})
function hub(){
 const day=daily(),d=saved('daily'),o=saved('overtime'),m=saved('inbox'),p=Object.keys(saved('pairs')).length
 view('modes',modeGrid({campaign:count()?count()+' / 9':'',overtime:o.n?'Shift '+o.n:'',pairs:p?p+' / '+pairs.length:'',inbox:m.n?'Wave '+m.n:'',
  daily:d.key===day.key?'✓ '+nf(d.score):'#'+day.number},pace()),touch?'':'1 – 6  /  Pick a mode','')
}
function openMode(id){
 if(id==='campaign')return checkpoint>0&&checkpoint<10?enter(checkpoint):start()
 if(id==='pairs')return view('pairs',pairGrid(saved('pairs'),pace()),'Hit one and the other keeps talking','')
 if(id==='custom')return custom()
 if(id==='daily')return standup()
 plan={mode:id,seed:Math.random()*1e9>>>0,n:1,owned:[],score:0,carry:null}
 id==='inbox'?mailroom():clockIn()
}
function board(options,foot,stamp){
 level=options.level??levelOf(options.foes[0]);scoreOwner={}
 view('briefing',brief({guide:guide(),...options}),foot,stamp)
}
function clockIn(){
 const b=saved('overtime'),first=shift(plan.seed,1)
 board({art:0,level:levelOf(first.foes[0]),over:'Overtime  •  Endless',name:'One more <span>shift</span>',sub:'It’s 17:59',
  tip:'Your health carries over. Win a shift, pick a perk. Every fourth shift is double-booked, and every tenth goes to A.M.I.R.',
  buttons:button('Clock in','go')+pace()+nav('Back','modes')},'First up: '+vs(first.foes),b.n?'Best   Shift '+b.n+'   /   '+nf(b.score):'')
}
function mailroom(){
 const b=saved('inbox')
 board({art:2,level:8,over:'Inbox Zero  •  Survival',name:'99+ <span>unread</span>',sub:'All of it marked urgent',
  tip:'Shoot the mail before it reaches you. Leave the green phishing mail alone and let it drift past. A perk every third wave.',
  buttons:button('Open inbox','go')+pace()+nav('Back','modes')},'The PDF-614 clears a crowd. Aim it at your feet to jump higher.',b.n?'Best   Wave '+b.n+'   /   '+nf(b.score):'')
}
function match(i){
 const m=pairs[i]
 plan={mode:'pairs',foes:m.foes,rules:[],pair:i}
 board({foes:m.foes,over:'Double-booked  •  '+(i+1)+' of '+pairs.length,name:m.name,sub:vs(m.foes),tip:m.line+' They take turns attacking. Knock one out and the other gets angry.',
  buttons:button('Fight','go')+pace()+nav('Back','mode-pairs')},'Your shots go to whoever you’re aiming at',saved('pairs')[i]?'Best   '+nf(saved('pairs')[i]):'')
}
function standup(){
 const day=daily(),d=saved('daily'),done=d.key===day.key,streak=saved('attendance')
 plan={mode:'daily',foes:day.foes,rules:day.rules,day,difficulty:'full'}
 board({foes:day.foes,over:'Daily stand-up  •  #'+day.number,name:vs(day.foes),rules:day.rules,
  tip:done?'You already attended. Your best today is '+nf(d.score)+'. Try to look better.':'Everyone on the team gets this exact fight until midnight. Best score counts.',
  buttons:button(done?'Try again':'Attend','go')+(done?nav('Share','share'):'')+nav('Back','modes')},
  'Same fight, same rules, full-time pace for everyone',streak.n>1?streak.n+' days in a row':'')
}
function custom(refresh){
 const note=(draft.foes.length?vs(draft.foes):'Nobody invited yet')+(draft.rules.length?'  •  '+draft.rules.length+(draft.rules.length>1?' conditions':' condition'):'  •  No conditions')
 const html=builder(draft,open()||draft.foes.includes('amir'),note)
 if(!refresh)return view('custom',html,'Copy the link and send it to someone who deserves it','')
 const focus=document.activeElement?.dataset?.cmd
 content.innerHTML=html;content.querySelector('[data-cmd="'+focus+'"]')?.focus()
}
function invited(){
 const v=openInvite
 plan={mode:'invite',foes:v.foes,rules:v.rules,difficulty:v.difficulty,beat:v.beat}
 board({foes:v.foes,over:'You’re invited  •  Attendance required',name:vs(v.foes),rules:v.rules,
  tip:v.beat?'Whoever sent this scored '+nf(v.beat)+'. Your calendar shows you’re free.':'A colleague set this up especially for you. Your calendar shows you’re free.',
  buttons:button('Accept','go')+nav('Decline')},difficulties[v.difficulty].name+' pace',v.beat?'Score to beat   '+nf(v.beat):'')
}
function toss(list,id,most){
 const at=list.indexOf(id)
 if(at>=0)list.splice(at,1)
 else{list.push(id);if(list.length>most)list.shift()}
}
async function send(text,node){
 try{
  if(touchOnly&&navigator.share)await navigator.share({text})
  else{await navigator.clipboard.writeText(text);put(node,'Copied!')}
 }catch(err){
  if(err?.name==='AbortError')return
  // No clipboard permission. Show it, selected, instead of failing quietly.
  const box=document.createElement('textarea');box.className='copy';box.readOnly=true;box.value=text
  node.after(box);box.focus();box.select()
 }
}
function perkScreen(over,name,next){
 const mail=plan.mode==='inbox',n=mail?game.director.wave:plan.n
 view('perks',perkPick(offers(plan.seed,n,plan.owned,mail),{over,name,next,owned:plan.owned}),touch?'':'1 – 3  /  Pick one','')
}
function takePerk(id){
 if(screen!=='perks'||!perks[id])return
 plan.owned.push(id);play('upgrade',.6,1.2)
 if(plan.mode==='inbox'){
  const g=game,t=g.tune
  perks[id].set(t)
  g.maxHP=t.maxHP;g.cap=t.cap;g.ammo=g.cap;g.hp=min(g.maxHP,g.hp+(perks[id].heal||0))
  if(id==='bubbly')g.charge=10
  if(id==='fetch')g.fetchIn=1
  return go(true)
 }
 plan.carry.hp+=perks[id].heal||0
 plan.n++;go()
}
const share=()=>plan.mode==='daily'?shareDaily(plan.day,plan.last?.g||saved('daily'),plan.last?.total||saved('daily').score):
 shareInvite({foes:plan.foes,rules:plan.rules||[],difficulty:plan.difficulty||difficulty},plan.last?.total)
function results(won){
 const g=game,{parts,total}=tally(g),m=plan.mode
 play(won?'upgrade':'crash',.75)
 if(m==='overtime'&&won){
  plan.score+=total
  const next=shift(plan.seed,plan.n+1)
  // A short break is still a break.
  plan.carry={hp:min(g.maxHP,g.hp+14),charge:g.charge}
  return perkScreen('Shift '+plan.n+' done  •  +'+nf(total),'Pick a <span>perk</span>','<b>Next, shift '+next.n+':</b> '+vs(next.foes)+' '+next.rules.map(chip).join(''))
 }
 if(m==='overtime'||m==='inbox'){
  const n=m==='inbox'?g.director.wave:plan.n,score=plan.score+(m==='inbox'?round(g.points):total),old=saved(m)
  const record=old.score&&score>old.score
  if(!(old.score>=score))store(m,{n,score})
  plan.last={g,total:score}
  const fun=m==='inbox'?[['Reached wave',n],['Mail handled',g.director.read],['Best streak',g.bestStreak],['Perks',plan.owned.length]]:[['Reached shift',n],['Shifts finished',n-1],['Perks',plan.owned.length],['Near misses',g.grazes]]
  view('loss over',scorecard({art:m==='inbox'?2:0,over:m==='inbox'?'Inbox Zero':'Overtime',title:m==='inbox'?'Marked as <span>unread</span>':'Clocked <span>out</span>',
   quip:m==='inbox'?'You were removed from the thread. The thread continues.':roster[levelOf(g.boss.type)].loss,parts:fun,total:score,record,scale:min(5,floor(n/(m==='inbox'?3:2))),
   buttons:button('Go again','mode-'+m)+nav('Modes','modes')+nav('Menu')}),'',old.n?'Best   '+(m==='inbox'?'Wave ':'Shift ')+max(old.n,n):'')
  return report(m,score,(m==='inbox'?'Wave ':'Shift ')+n+' • '+paceNote())
 }
 plan.last={g,total}
 let record=false
 if(m==='pairs'){
  const all=saved('pairs'),old=all[plan.pair]||0
  record=old>0&&total>old
  if(won&&total>old)store('pairs',{...all,[plan.pair]:total})
 }
 if(m==='daily'){
  const {day}=plan,old=saved('daily')
  record=old.key===day.key&&total>old.score
  if(old.key!==day.key||record)store('daily',{key:day.key,score:total,result:g.result,endTime:g.endTime,hp:g.hp})
  const a=saved('attendance')
  if(won&&a.last!==day.number)store('attendance',{last:day.number,n:a.last===day.number-1?a.n+1:1})
 }
 const again=m==='pairs'&&won&&plan.pair<pairs.length-1?button('Next match','pair-'+(plan.pair+1))+nav('Rematch','retry'):button(won?'Rematch':'Retry','retry')
 view((won?'victory':'loss')+' over',scorecard({foes:plan.foes,over:m==='daily'?'Daily stand-up  •  #'+plan.day.number:m==='pairs'?'Double-booked':'Custom invite',
  title:won?'Meeting <span>adjourned</span>':'Motion <span>denied</span>',quip:won?roster[levelOf(g.boss.type)].ko:roster[levelOf(g.boss.type)].loss,parts,total,record,beat:plan.beat,
  buttons:again+nav(m==='daily'?'Share result':'Challenge a colleague','share')+nav(m==='pairs'?'Matches':'Modes',m==='pairs'?'mode-pairs':'modes')+nav('Menu')}),
  won?'KO in '+seconds(g.endTime)+'   •   '+g.grazes+' near misses':'Move sideways to dodge',ranks[min(5,floor(g.promotions?5:g.style))])
 if(m==='daily')report('daily-'+plan.day.number,total,won?'KO in '+seconds(g.endTime):'Did not survive')
}
function finish(won){
 if(plan.mode!=='story')return results(won)
 const d=game.data,n=d.id,t=game.endTime,best=records[n]
 if(won){
  if(!best||best>t){records[n]=t;store('duels',records)}
  if(!quick){
   checkpoint=chapter+1;store('round',checkpoint)
   // One best score per round, so a rematch cannot be farmed.
   const all=saved('campaign');all[chapter]=max(all[chapter]||0,tally(game).total);store('campaign',all)
  }
  if(level===8||checkpoint>=9)store('secret',true)
 }
 play(won?'upgrade':'crash',.75)
 const after=quick?level<8?level+1:-1:chapter<8?order[chapter+1]:-1
 const next=after>=0?button('Next • '+nameOf(roster[after].id),'nextboss'):level===9?button('Game modes','modes'):quick?button('Episodes','choose'):button('Jesse’s review','review')
 view(won?'victory':'loss','<section class="result"><div class="spot">'+art(n,won?'-ko':'')+'</div><div>'+
 label(episode(stageNo())+'   •   '+d.room)+
 '<h2>'+nameOf(n)+(won?' <span>KO!</span>':' wins')+'</h2><p class="quip">'+(won?d.ko:d.loss)+'</p>'+
 '<p class="fine">'+(won?(best&&best>t?'Personal best   /   ':'')+seconds(t)+'   •   '+game.hp+' HP left   •   '+game.parries+' counters   •   '+game.grazes+' near misses   •   '+nf(tally(game).total)+' points':d.tip)+'</p>'+
 '<div class="row">'+(won?next:button('Retry','retry'))+nav(won?'Rematch':'See intro',won?'retry':'intro')+(won?'':pace())+(won&&quick&&level===8?'':nav('Episodes','choose'))+nav('Menu')+'</div></div></section>',
 won?!quick&&chapter===9?'Campaign complete. The next one is in a different order':'Rival defeated':'Move sideways to dodge',count()+' / 9   DEFEATED')
 if(won&&!quick){const all=Object.values(saved('campaign'));report('campaign',all.reduce((a,b)=>a+b,0),all.length+(all.length>1?' bosses':' boss')+' • '+paceNote())}
}
function review(){
 view('review','<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+button('Episode X',quick?'duel-9':'nextboss')+'</div>'+film()+'<div class="row">'+nav('Main menu')+nav('Pet Jesse','pet')+nav('Game modes','modes')+download('jesse')+'</div></section>',
 'Unlocked   /   Episode X: something in the server room woke up',quick?'':'One to go')
 cue('jesse');play('jesse',.83)
}
// The yellow text. It can be skipped at any point, and stands still for
// anyone who asked their device for less motion.
let cut=null
function opening(){
 crawlAt=performance.now()
 view('crawl',crawl,'','')
 cut=premiere(content.querySelector('canvas'),{cue:play,still:matchMedia('(prefers-reduced-motion:reduce)').matches,done(){if(screen==='crawl')enter(0)}})
}
function pause(){
 if(!playing||game.result)return
 const g=game,endless=plan.mode==='overtime'||plan.mode==='inbox',story=plan.mode==='story'
 const who=g.director?'the inbox':vs(g.living.map(e=>e.type))
 view('pause','<div class="paused">'+label('On hold  /  '+g.data.room)+'<h2>Beat <span>'+who+'</span></h2>'+
 '<p class="tip">'+(g.director?'Green mail on a hook is phishing. Let it go past. Everything else, shoot.':g.boss.data.tip)+'</p>'+guide()+'<div class="row">'+button('Resume','resume')+nav('Sensitivity '+round(sensitivity*100)+'%','sensitivity')+nav(musicLabel(),'music')+
 (endless?nav('Clock out','quit'):nav('Retry','retry'))+(story?nav('Episodes','choose'):'')+nav('Menu')+'</div></div>','Blue pads launch you. Gold pickups double damage for 6 seconds.')
}
// Nobody should have to sit through that introduction twice.
let introduced=false
function recruit(again=false){
 const events={play,finish},m=plan.mode
 if(m==='story')return new Run(level,events,{tune:episodeTune(stageNo(),difficulty,roster[level].id),round:stageNo(),entrance:!again,met:introduced})
 if(m==='inbox')return new Run(levelOf('yariv'),events,{foes:['yariv'],mode:m,seed:plan.seed,tune:tune({difficulty})})
 if(m==='overtime'){
  const s=plan.shift=shift(plan.seed,plan.n)
  return new Run(levelOf(s.foes[0]),events,{foes:s.foes,mode:m,tune:shiftTune(s,plan.owned,difficulty),carry:plan.carry||{}})
 }
 return new Run(levelOf(plan.foes[0]),events,{foes:plan.foes,mode:m,tune:pairTune(plan.foes,plan.difficulty||difficulty,plan.rules)})
}
const banner=()=>{
 const m=plan.mode,r=m==='overtime'?plan.shift.rules:plan.rules||[]
 return [m==='story'?episode(stageNo()):m==='overtime'?'Overtime  /  Shift '+plan.n:m==='inbox'?'Inbox Zero':m==='daily'?'Daily  #'+plan.day.number:m==='pairs'?'Double-booked':'Custom invite',r]
}
// Once is a grand entrance. After a loss it is a queue.
function go(resume=false,again=false){
 if(hold(()=>go(resume,again)))return
 warmed=true
 if(!resume)try{
  if(screen!=='intro'&&screen!=='briefing')scoreOwner={}
  game=recruit(again);level=game.level
  if(touch&&(screen==='intro'||screen==='briefing')&&!game.director&&!matchMedia('(prefers-reduced-motion:reduce)').matches)game.introTime=.86
  if(plan.mode==='overtime')game.pop('SHIFT '+plan.n+'   /   '+vs(game.foes.map(e=>e.type)).toUpperCase(),1.6)
  setup(game);render(game)
 }catch(err){
  console.error(err);view('error','<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+button('Menu','home')+'</div>');return
 }
 if(ctx&&game.foes.some(e=>e.type==='amir'))for(const n of ['amir-voice','sasson-voice'])loadSound(n)
 resetInput()
 if(!touch)captureMouse()
 reel=null;menu.hidden=true;hud.hidden=false;screen='game';playing=true
 if(!resume){
  let d=game.data
  const portrait=d.id==='yariv'?'<span class="duo">'+art('yariv')+art('jesse')+'</span>':art(d.id)
  const last=game.foes.length===1&&d.finale
  el('reveal').innerHTML=portrait+'<div><b>'+nameOf(d.id)+' &nbsp; / &nbsp; '+(last?last.label:'PHASE 2')+'</b><h3 id="joke">'+(last?last.joke:d.enrage)+'</h3><p id="punchline">'+(last?last.tip:d.phaseTip||d.line)+'</p></div>'
  attendance()
 }
 const [where,rules]=banner()
 el('stage').innerHTML=where+'<span>'+game.data.room+'</span>'
 el('rules').innerHTML=rules.map(chip).join('')+(plan.owned||[]).map(id=>'<span class="chip own" title="'+perks[id].name+'">'+icon(perks[id].icon)+'</span>').join('')
 hud.classList.toggle('mail',!!game.director)
 if(!resume){set(el('lastHP'),'transition','none');scale(el('lastHP'),1);heat=false}
 song();updateHUD();prev=performance.now()
}
let heat=false
// Unpack the pictures of the next fight behind its briefing. The very first
// room is also drawn there once, because that is when the shaders compile.
let warmed=false
function warm(){
 const waiting=()=>!playing&&['intro','briefing'].includes(screen)
 setTimeout(async()=>{
  if(!stocked||!waiting())return
  try{
   const g=recruit();await prepare(g)
   if(!warmed&&waiting()){warmed=true;setup(g);render(g)}
  }catch{}
 },420)
}
function cmd(s){
 if(!s)return
 soundOn();tone(275,640,.092,'square',.037)
 let [a,v]=s.split('-')
 switch(a){
 case 'start':start();break
 case 'skip':enter(0);break
 case 'modes':hub();break
 case 'scores':scores(v);break
 case 'rename':{
  const slot=document.createElement('div');slot.className='post';slot.innerHTML=signup(ledger.name,'New name, from your next score');slot.querySelector('.btn').textContent='Save'
  content.querySelector('.post')?.remove();content.querySelector('.row').before(slot);slot.querySelector('input').select()
  slot.firstChild.onsubmit=e=>{e.preventDefault();const n=slot.querySelector('input').value;if(cleanName(n).length>1){ledger.name=n;scores(content.querySelector('.tabs .on').dataset.cmd.slice(7))}}
  break
 }
 case 'mode':openMode(v);break
 case 'pair':match(+v);break
 case 'perk':takePerk(v);break
 case 'face':toss(draft.foes,v,3);custom(true);break
 case 'rule':toss(draft.rules,v,12);custom(true);break
 case 'tempo':draft.difficulty=v;custom(true);break
 case 'play':
  if(!draft.foes.length)break
  plan={mode:'invite',foes:draft.foes.slice(),rules:draft.rules.slice(),difficulty:draft.difficulty};go();break
 case 'copyinvite':if(draft.foes.length)send(shareInvite(draft),content.querySelector('[data-cmd=copyinvite]'));break
 case 'share':send(share(),content.querySelector('[data-cmd=share]'));break
 case 'quit':game.result='lose';game.endTime=game.time;finish(false);break
 case 'pace':{
  const list=Object.keys(difficulties)
  difficulty=list[(list.indexOf(difficulty)+1)%list.length];store('difficulty',difficulty)
  put(content.querySelector('[data-cmd=pace]'),'Pace: '+difficulties[difficulty].name)
  el('foot').textContent=difficulties[difficulty].blurb
  break
 }
 case 'continue':enter(checkpoint);break
 case 'choose':choose();break
 case 'reels':gallery(0);break
 case 'next':case 'prev':gallery(reels.indexOf(reel.h)+(a==='next'?1:-1));break
 case 'pet':if(reel)reel.pet=1;play('jesse',.9);el('foot').textContent='JESSE APPROVES   /   +1 GOOD HUMAN';break
 case 'duel':if(+v<9||open())intro(+v,true);break
 case 'nextboss':quick?intro(level+1,true):enter(min(9,chapter+1));break
 case 'intro':intro(level,quick);break
 case 'review':review();break
 case 'go':go();break
 case 'retry':go(false,true);break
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
 // Somebody is typing their name. V is a letter now.
 if(e.target.matches?.('input'))return
 if(e.code==='KeyV'&&!e.repeat){el('audio').click();return}
 if(screen==='intermission'){
  if(['Enter','NumpadEnter','Space','Tab'].includes(e.code))e.preventDefault()
  if(!e.repeat&&(e.code==='Enter'||e.code==='NumpadEnter'))advance()
  return
 }
 if(!playing){
  if(e.repeat)return
  // Any wall of tiles: a number picks one, the arrows walk the grid.
  const tiles=[...content.querySelectorAll('.tile:not(:disabled)')]
  if(tiles.length){
   if(/^[0-9]$/.test(e.key)){tiles[(Number(e.key)+9)%10]?.click();return}
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code]
   if(dir){
    e.preventDefault()
    if(!tiles.includes(document.activeElement)){tiles[0].focus();return}
    const at=document.activeElement.getBoundingClientRect()
    let near=Infinity,to=null
    for(const tile of tiles){
     const r=tile.getBoundingClientRect(),dx=r.x+r.width/2-at.x-at.width/2,dy=r.y+r.height/2-at.y-at.height/2
     const ahead=dx*dir[0]+dy*dir[1],off=Math.abs(dx*dir[1]+dy*dir[0])
     if(ahead>9&&ahead+off*3<near){near=ahead+off*3;to=tile}
    }
    to?.focus();return
   }
  }
  if(screen==='crawl'&&['Enter','Space','Escape'].includes(e.code)){e.preventDefault();cmd('skip');return}
  if(e.code==='Escape'){if(['pairs','custom','briefing'].includes(screen))screen==='briefing'&&plan.mode==='pairs'?openMode('pairs'):hub();else if(screen==='perks')return;else if(screen==='pause'||screen==='choose'&&content.querySelector('[data-cmd=resume]'))cmd('resume');else home()}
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
 case 'Digit1':case 'Digit2':case 'Digit3':game.equip(Number(e.key)-1);break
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
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();song()})
window.addEventListener('blur',()=>pause())
if('serviceWorker' in navigator&&!location.hostname.startsWith('127.0.0.1'))ready.then(()=>setTimeout(()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}),1500))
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
// Sixty times a second is a lot of mail for a page that mostly gets the same
// answer. It only hears about what changed.
function set(node,key,value){
 const told=node.told??={}
 if(told[key]!==value){told[key]=value;node.style[key]=value}
}
const flag=(node,name,on)=>{if(node.classList.contains(name)!==!!on)node.classList.toggle(name,!!on)}
const hide=(node,on)=>{if(node.hidden!==!!on)node.hidden=!!on}
const scale=(node,k)=>set(node,'transform','scaleX('+k+')')
// Everybody in the meeting gets a bar. Somebody may join late.
function attendance(){
 const {foes}=game,crowd=foes.length>1,who=crowd?foes.map(e=>e.type).join():''
 flag(hud,'crowd',crowd)
 if(el('others').dataset.who===who)return
 el('others').dataset.who=who
 el('others').innerHTML=crowd?foes.map(e=>'<div style="--color:'+e.data.color+'"><span>'+nameOf(e.type)+'</span><i></i></div>').join(''):''
}
function updateHUD(){
 const g=game,e=g.boss,mail=g.director,crowd=g.foes.length>1
 attendance()
 const intermission=g.cutIn
 if(el('rage').hidden===intermission){
  el('rage').hidden=!intermission;flag(hud,'intermission',intermission)
  if(intermission)showJoke()
 }
 // Nobody pauses for the punchline outside the campaign, so the music has to
 // notice the mood on its own.
 if(plan.mode!=='story'&&hot()!==heat){heat=hot();song()}
 const room=el('stage').firstElementChild
 if(mail)put(room,mail.rest>0&&mail.wave?'Coffee break':mail.left+' unread')
 else if(!crowd&&g.jesse)put(room,e.type==='yariv'?'Dodge Jesse  /  Hit Yariv':'Dodge Jesse too')
 else if(!crowd&&e.type==='gal')put(room,'Week '+max(1,e.week)+'  /  '+(e.reserve?'On base':'In office'))
 const caller=g.foes.find(f=>f.wind>0&&!f.downAt),telegraph=!!caller,zones=g.foes.flatMap(f=>f.zones),insideZone=zones.some(z=>inside(z,g.p))
 const share=mail?mail.size?mail.left/mail.size:0:e.hp/e.max
 put(el('bossName'),mail?mail.wave?'Wave '+mail.wave+'   /   '+mail.title:'Checking for new mail…':
  e.ghost&&(g.arrival||e.mode==='entrance')?'? ? ?':nameOf(e.type)+(e.type==='gal'?'  •  '+(e.reserve?'MILUIM':'OFFICE'):'')+'   /   '+Math.ceil(100*share)+'%')
 if(crowd)[...el('others').children].forEach((node,i)=>{
  const f=g.foes[i]
  scale(node.lastElementChild,f.hp/f.max);{const now=f.downAt?'out':f===e?'on':'';if(node.className!==now)node.className=now}
 })
 drawImpact(g,el('cracks'),el('denied'))
 rushLines(g,el('sprint'))
 radar(g,el('radar'),halfFov());threats(g,el('threats'),halfFov())
 if(g.time>.025)set(el('lastHP'),'transition','')
 scale(el('burn').firstElementChild,workload(e));flag(el('burn'),'out',e.burnt>0);hide(el('burn'),mail||e.small)
 scale(el('lastHP'),min(1,share))
 const burst=g.boost>0,bolt=g.tune.bolt,charged=g.streak%bolt===bolt-1
 flag(hud,'approach',!!g.introTime)
 flag(hud,'boosted',burst)
 flag(hud,'knockout',g.result==='win')
 flag(hud,'focus',g.focus>0)
 flag(hud,'critical',!!g.crit)
 flag(hud,'chargedShot',charged)
 flag(el('runner'),'empty',!!g.dash)
 scale(el('runner').querySelector('i'),1-min(1,g.dash/g.tune.dash))
 put(el('dashStatus'),g.dash?'Dash '+seconds(g.dash):touch?'Dash ready':'Shift  /  Dash')
 put(el('altitude'),g.result?'':g.high?'2× DAMAGE   /   '+seconds(g.high):g.sticky?'STICKY FLOOR':!g.p.grounded?'AIRBORNE   /   +50%':g.p.y>1?'HIGH GROUND':'')
 put(el('chain'),!g.result&&g.streak>=3?charged?'POWER SHOT READY':g.streak+'×   HIT STREAK':'')
 set(el('chain'),'opacity',min(1,g.streakTime*4))
 set(el('chain'),'transform','skew(-8deg) scale('+(1+(e.hit||0)*.85)+')')
 const r=rank(g)
 put(el('rank'),ranks[r]);put(el('points'),nf(g.points+(plan.score||0)));put(el('times'),'x'+multiplier(g).toFixed(2).replace(/0$/,''))
 scale(el('flair').querySelector('i'),g.promoted?g.promoted/5:g.style-r)
 if(el('flair').dataset.rank!==String(r))el('flair').dataset.rank=r
 set(el('flair'),'scale',1+g.rankUp*.4)
 scale(health,min(1,share));scale(life,g.hp/g.maxHP);scale(charge,g.charge/10);scale(ammo,g.ammo/g.cap)
 flag(el('boss'),'mad',!mail&&e.enraged)
 hide(el('hit'),!g.hit);set(el('target'),'transform','translate(-50%,-50%) scale('+(1+g.recoil*(g.gun?.81:.31))+')')
 const returning=alignedDisc(g)||trickShot(g)
 set(el('target'),'color',returning?'#70fff6':g.onTarget()?'#ffdf42':'#fff')
 flag(el('target'),'lob',g.gun===2)
 let warning=el('warning')
 hide(warning,!telegraph)
 if(telegraph){
  const w=caller
  put(warning.firstChild,(crowd?nameOf(w.type)+'  •  ':'')+w.label)
  if(warning.dataset.caller!==(w.delegate||'')){
   warning.dataset.caller=w.delegate||''
   warning.querySelector('img')?.remove()
   if(w.delegate)warning.insertAdjacentHTML('beforeend',art(w.delegate))
  }
  let avoid=w.zones.length?(insideZone?(w.move==='cross'?'Dodge diagonally':'Move sideways'):'Clear!'):w.locked?'Now!':'Dodge the volley'
  if(['ruler','discs','return','serve','rally'].includes(w.move))avoid='Shoot it back!'
  if(w.move==='eggs')avoid='Shoot the eggs!'
  if(w.move==='papers')avoid='Shoot the papers back!'
  if(w.move==='prompt')avoid='Keep strafing'
  if(w.move==='horizon')avoid='Jump the edge!'
  if(['soda','bread','fetch'].includes(w.move))avoid='Leave the circles'
  if(w.move==='paperJam')avoid='Slip between the pages'
  if(w.move==='cans')avoid='Keep moving'
  if(w.move==='tasks')avoid='Shoot the blue ones back!'
  if(w.move==='hallucinate')avoid='Dodge the solid ones'
  if(w.move==='chairs')avoid='Shoot the chairs!'
  if(w.move==='stomp')avoid='Jump!'
  if(w.move==='redteam')avoid='Shoot the red robots!'
  if(w.move==='demo')avoid='Leave the circles'
  if(w.move==='hype')avoid='Shoot Sasson. Quickly!'
  if(w.move==='deduce')avoid=insideZone?'Get out of the sunlight!':'Elementary. Keep moving.'
  if(w.move==='awards')avoid='Shoot the middle one back!'
  if(w.move==='pose')avoid='Wait for it…'
  if(w.move==='flop')avoid=insideZone?'He’s aiming at you!':'Now jump the wave!'
  if(w.move==='overload')avoid='Run. Keep running.'
  if(w.move==='context'&&insideZone)avoid='Step between the lines'
  const language=w.move==='papers'?'he':'en'
  if(warning.firstChild.lang!==language)warning.firstChild.lang=language
  if(w.reserve||w.move==='riff'||w.move==='solo')avoid='Jump or strafe'
  if(w.move==='fill'||w.move==='encore')avoid=insideZone?'Keep moving':'Clear!'
  put(warning.children[1],avoid);flag(warning,'clear',avoid==='Clear!');flag(warning,'now',!!w.locked)
  scale(warning.children[2],w.wind/w.delay)
 }
 const talker=g.talker||e,side=delta(angle(g.p,talker)-g.p.a)
 const bubble=el('bubble')
 hide(bubble,!g.talk||!!talker.wind&&!(g.voiced>g.time)||!!talker.downAt||Math.abs(side)>halfFov()*.95)
 if(!bubble.hidden){
  put(bubble,g.banter)
  const anchor=speechPosition(talker)
  const dir=anchor.x<-.12?1:-1
  const portrait=innerWidth<=innerHeight
  const dx=portrait?12:Math.min(23,14*innerHeight/innerWidth+5)
  const at=50+50*anchor.x+dx*dir
  flag(bubble,'right',dir>0)
  set(bubble,'left',max(20,min(80,at))+'%')
  set(bubble,'top',max(23,min(41,50-50*anchor.y-(portrait?6:1)))+'%')
 }
 // Point at whoever is about to attack from behind, or else at the target.
 const lost=caller||e,off=delta(angle(g.p,lost)-g.p.a),edge=el('behind')
 const whom=lost.ghost&&!(lost.final>=0)?'? ? ?':nameOf(lost.type)
 put(edge,!mail&&Math.abs(off)>halfFov()&&!g.result?(off<0?'◀  '+whom:whom+'  ▶'):'')
 flag(edge,'left',off<0)
 // The glow around the edge: what is wrong with you, or what is right.
 set(el('blood'),'color',insideZone&&!g.shield&&!g.rush?'#ff2840':g.ouch?'#ff2025':g.high?'#ffc21f':'#39faf0')
 set(el('blood'),'opacity',g.ouch?g.ouch*2.4:g.shield?.33:g.rush?.25:insideZone?.18:g.high?.12:0)
 put(el('pop'),g.result?(g.result==='win'?'K.O.!':'DOWN!'):g.popTime>0?g.banner:'')
 const clock=g.time-g.began
 let tip=g.arrival?touch?'Press fire to skip':'Click to skip':g.introTime?'Blue pads launch   •   Gold tokens double damage':!g.rounds&&clock<5?(touch?'Drag Fire to aim and shoot':'Aim with mouse   •   Click to fire'):
  g.reload?'Reloading…':returning?'Fire to return!':!mail&&facing(g)&&!g.onTarget()?facing(g)?.block.solid?'Jump to climb   /   Dash to flank':'Break cover for supplies':
  clock<6&&!telegraph?(touch?'Jump over shots   /   Dash to counter':'Space   •   Jump      /      Shift   •   Dash'):''
 const pounce=el('pounce')
 hide(pounce,!g.jesse?.mark)
 if(!pounce.hidden){
  const clear=!inPounce(g)
  flag(pounce,'clear',clear)
  put(pounce.querySelector('span'),clear?'Clear!':'Pounce • Dodge!')
  scale(pounce.querySelector('i'),pounceProgress(g.jesse))
 }
 const opening=g.boss===g.sasson&&g.sasson.mode==='entrance'&&!g.result
 if(opening&&g.sasson.t>bow.fight-1)introduced=true
 // Name, rank and excuse, on a slab that slides in from the side.
 const card=el('card'),named=!!g.arrival?.named
 if(named&&card.hidden){card.className='';card.style.setProperty('--color',e.data.color);card.innerHTML='<small>'+g.data.title+'</small><b>'+nameOf(e.type)+'</b><span>'+g.arrival.title+'</span>'}
 const guru=opening&&g.sasson.t>bow.reveal+.2
 if(guru&&card.hidden){card.className='guru';card.style.setProperty('--color','#ffd24a');card.innerHTML='<small>He would like to introduce himself</small><b>Sasson</b><span>Digital Sherlock Holmes</span><ol>'+resume.map((s,i)=>'<li style="animation-delay:'+(1.15+i*.62-i*i*.045).toFixed(2)+'s">'+s+'</li>').join('')+'</ol>'}
 if(card.hidden===(named||guru))card.hidden=!(named||guru)
 flag(hud,'opening',opening);flag(hud,'arriving',!!g.arrival)
 flag(el('pop'),'title',opening&&g.banner[1]===' '||g.banner==='FINAL FORM')
 put(el('hint'),opening||g.result||telegraph||g.popTime||!pounce.hidden?'':tip)
 put(el('hp'),g.hp+' HP');put(el('gunname'),burst?'Rapid '+Math.ceil(g.boost)+'s':['CC-9000','Panini','PDF-614'][g.gun]);put(el('ammo'),g.ammo+' / '+g.cap)
 put(el('ability'),g.shield?'Shield active':g.charge===10?(touch?'Tap shield':'Q   •   Shield ready'):'Shield')
 put(el('skill').children[1],g.shield?seconds(g.shield):round(g.charge*10)+'%')
 flag(el('skill'),'charged',g.charge===10||g.shield>0)
 flag(el('vitals'),'low',g.hp<g.maxHP*.34)
 set(el('power'),'opacity',g.charge===10?1:.52);set(el('dash'),'opacity',g.dash?.48:1)
 if(g.perkDue&&!g.result&&playing){
  g.perkDue=false
  perkScreen('Wave '+mail.wave+' cleared','Pick a <span>perk</span>','<b>'+nf(g.points)+'</b> points so far')
 }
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
ready.then(ok=>{stocked=ok})
Promise.all([document.fonts.load('32px Impactful'),document.fonts.load('24px Display'),document.fonts.load('48px Hebrew','כשרות')]).then(()=>{
 const params=new URLSearchParams(location.search),spotlight=params.get('cam')
 if(reels.includes(spotlight))gallery(reels.indexOf(spotlight))
 else if((openInvite=readInvite(params)))invited()
 else if(params.has('daily'))standup()
 else if(params.has('modes'))hub()
 else if(['overtime','inbox','pairs','custom'].includes(params.get('mode')))openMode(params.get('mode'))
 else if(params.has('levels'))choose()
 else if(names.includes(params.get('boss')))intro(names.indexOf(params.get('boss')),true)
 else if(params.get('boss')==='amir'&&open())intro(9,true)
 else home()
 requestAnimationFrame(loop)
}).catch(err=>{console.error(err);jam()})
