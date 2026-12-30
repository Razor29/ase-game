import {tour,secret,roster} from './lore.js'
import {tune,conditions,perks} from './tune.js'
const {floor,max,round,min}=Math
// Same seed, same shift. The daily has to be identical on every phone.
export function dice(seed){
 let s=seed>>>0
 const roll=()=>{
  s=s+0x6D2B79F5>>>0
  let t=s
  t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61)
  return ((t^t>>>14)>>>0)/4294967296
 }
 roll.pick=list=>list[floor(roll()*list.length)]
 roll.deal=(list,n)=>{
  const deck=list.slice(),hand=[]
  while(hand.length<n&&deck.length)hand.push(deck.splice(floor(roll()*deck.length),1)[0])
  return hand
 }
 return roll
}
export const levelOf=id=>roster.findIndex(d=>d.id===id)
// ---- The campaign: eight desks, shuffled every time. Yariv chairs the last
// meeting, and A.M.I.R. (with company) comes after that.
export const encore=9
export function saga(seed){
 return [...dice(seed).deal(tour.map(d=>d.id).filter(id=>id!=='yariv'),8),'yariv',secret.id].map(levelOf)
}
export const isSaga=list=>Array.isArray(list)&&list.length===10&&list[8]===levelOf('yariv')&&list[9]===levelOf(secret.id)&&new Set(list).size===10&&list.every(i=>roster[i])
// Anyone can be first now, so nobody gets to be the easy one.
// [health, time between attacks, damage]
const handicap={gal:[1,1,1],elad:[1.16,1,.95],michael:[1.12,.97,1.06],sean:[1.06,1.06,.9],daniel:[1,1.04,.92],yehuda:[1.16,.95,1.07],tal:[1.02,.98,1],yaron:[1.3,.74,1.38],
 yariv:[1,1.03,.92],amir:[.9,.97,1.02]}
// Everybody has read your last fight. It gets harder by position, not by name.
export function episodeTune(round,difficulty,id){
 const t=tune({difficulty}),k=min(1,round/7),[hp,time,hurt]=handicap[id]||[1,1,1]
 t.foeHP*=(1.18+.04*k)*hp;t.foeTime*=(.88-.1*k)*time;t.shotSpeed*=1.08+.07*k;t.hurt*=(1.12+.16*k)*hurt
 if(difficulty==='oncall')t.hurt*=.88
 if(difficulty!=='casual'){t.lead=max(t.lead,.72+.13*k);t.combo=round>2}
 return t
}
// Matchups with a reason to be in the same meeting.
export const pairs=[
 {foes:['daniel','daniel'],name:'Creative differences',line:'Both members of the band showed up.'},
 {foes:['gal','gal'],name:'Reporting line',line:'Gal reports to Gal. Gal is on reserve duty.'},
 {foes:['elad','yaron'],name:'Return policy',line:'Everything they throw can be sent back.'},
 {foes:['michael','yehuda'],name:'Surf, turf & paperwork',line:'One brought the steak. One wants to see its ID.'},
 {foes:['yariv','sean'],name:'Agentic meeting',line:'614 slides. All of them generated.'},
 {foes:['tal','elad'],name:'Flight risk',line:'Seat 1A versus the edge of the map.'},
 {foes:['yaron','michael'],name:'Contact sports',line:'Don’t call either of them a hobby.'},
 {foes:['gal','yariv','sean'],name:'Steering committee',line:'Three bosses. Zero decisions.'}
]
// ---- Overtime: endless shifts, one health bar, a perk after every win.
export function shift(seed,n){
 const cycle=floor((n-1)/9),order=dice(seed+cycle*977).deal(tour.map(d=>d.id),9)
 const roll=dice(seed*31+n*7919),lead=order[(n-1)%9]
 const foes=[lead]
 if(n===10||n>10&&n%10===0)foes[0]=secret.id
 else if(n%4===0)foes.push(roll.pick(tour.map(d=>d.id).filter(id=>id!==lead)))
 const rules=n<3?[]:roll.deal(safe,min(3,n<6?+(n%2>0):1+floor((n-6)/6)))
 // Perks pile up, so past the second week every shift has to outgrow them.
 const late=max(0,n-12)
 return {n,foes,rules,scale:(foes.length>1?.38:.52)+.045*n+.004*late**2,pace:max(.6,1.04-.018*n),
  hurt:.8+.03*n+.005*late**2}
}
// Rules that make a run meaner without ending it on the spot.
const safe=['gravity','dome','espresso','hotdesk','dog','daniels','haze','atall','tokens']
export function shiftTune(s,owned,difficulty){
 const t=tune({difficulty,perks:owned,conditions:s.rules})
 t.foeHP*=s.scale;t.foeTime*=s.pace;t.hurt*=s.hurt
 return t
}
const stackable=new Set(['sick','soda','steak','panini','fetch','island','trainer','coffee','plant'])
// Nothing that needs a boss, or a shot to send back, helps with email.
const bossOnly=new Set(['panini','soda','steak','fetch','paddle','trainer'])
export function offers(seed,n,owned,mail=false){
 return dice(seed*17+n*104729).deal(Object.keys(perks).filter(id=>!(mail&&bossOnly.has(id))&&(stackable.has(id)||!owned.includes(id))),3)
}
export const pairTune=(foes,difficulty,rules=[])=>{
 const t=tune({difficulty,conditions:rules})
 t.foeHP*=[0,1,.62,.5][foes.length];t.hurt*=foes.length>1?.85:1
 return t
}
// ---- Daily stand-up: a boss, two conditions, the same for the whole team.
const clash=[['strike','dog'],['hotdesk','strike'],['glass','strike'],['espresso','strike'],['tokens','panini']]
export function daily(date=new Date()){
 const y=date.getFullYear(),m=date.getMonth(),d=date.getDate()
 const number=round((Date.UTC(y,m,d)-Date.UTC(2026,11,28))/864e5)
 const roll=dice(y*10000+(m+1)*100+d)
 const foes=number%7===0?[secret.id]:number%5===0?roll.pick(pairs.slice(0,7)).foes.slice():[roll.pick(tour).id]
 let rules
 do rules=roll.deal(Object.keys(conditions),2)
 while(clash.some(c=>c.every(id=>rules.includes(id))))
 return {number,foes,rules,key:y+'-'+(m+1)+'-'+d}
}
// ---- Score, shared by every mode with a leaderboard.
export function tally(g){
 const won=g.result==='win'
 const parts=[['Fight',round(g.points)]]
 if(won){
  parts.push(['Early finish',max(0,round(((g.sasson?175:95)-g.endTime)*32))])
  parts.push(['Health left',round(1500*g.hp/g.maxHP)])
  if(!g.hitsTaken)parts.push(['Not a scratch',2500])
 }
 return {parts,total:parts.reduce((n,[,v])=>n+v,0)}
}
export function stars(total){return total>=14000?5:total>=10500?4:total>=7500?3:total>=4500?2:total>=1500?1:0}
export const grades=['Needs improvement','Meets some expectations','Meets expectations','Exceeds expectations','Promoted','Self-promoted']
const nf=n=>n.toLocaleString('en-US')
export const home='https://razor29.github.io/ase-game/'
export function shareDaily(day,g,total){
 const n=stars(total)
 return 'ASE WARS   Daily stand-up #'+day.number+'\n'+
  day.foes.map(title).join(' + ')+'  •  '+day.rules.map(id=>conditions[id].name).join(' + ')+'\n'+
  '🟩'.repeat(n)+'⬛'.repeat(5-n)+'  '+nf(total)+'\n'+
  (g.result==='win'?'KO in '+g.endTime.toFixed(1)+'s, '+g.hp+' HP left':'Knocked out after '+g.endTime.toFixed(1)+'s')+'\n'+home+'?daily'
}
export function shareInvite(invite,total){
 return 'ASE WARS   You’re invited: '+invite.foes.map(title).join(' + ')+
  (invite.rules.length?'  •  '+invite.rules.map(id=>conditions[id].name).join(' + '):'')+
  (total?'\nI scored '+nf(total)+'. Your calendar shows you’re free.':'')+'\n'+inviteLink(invite,total)
}
const title=id=>id==='amir'?'A.M.I.R.':id[0].toUpperCase()+id.slice(1)
export function inviteLink({foes,rules,difficulty},beat){
 const q=new URLSearchParams({invite:foes.join('.')})
 if(rules.length)q.set('rules',rules.join('.'))
 if(difficulty&&difficulty!=='full')q.set('pace',difficulty)
 if(beat)q.set('beat',beat)
 return home+'?'+q
}
// A link is something a stranger can write. Keep only names we know.
export function readInvite(params){
 const list=(key,known,most)=>(params.get(key)||'').split('.').filter(id=>known.includes(id)).slice(0,most)
 const foes=list('invite',roster.map(d=>d.id),3)
 if(!foes.length)return null
 const pace=params.get('pace'),beat=floor(Number(params.get('beat')))
 return {foes,rules:[...new Set(list('rules',Object.keys(conditions),12))],
  difficulty:pace==='casual'||pace==='oncall'?pace:'full',beat:beat>0&&beat<1e6?beat:0}
}
