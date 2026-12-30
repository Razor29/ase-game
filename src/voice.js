// A.M.I.R. talks. A made-up robot, generated on a laptop and run through a
// vocoder: one sound file and a table of [starts, lasts, words].
export const lines={
 hello:[.15,2.606,'Hello! I have read\nall of you.'],noraise:[2.906,1.349,'NO RAISE\nFOR YOU.'],ase:[4.405,2.234,'ASE\nCAN DO IT!'],
 quick:[6.789,2.363,'Quick task.\nVery quick.'],yesterday:[9.302,1.563,'This was due\nyesterday.'],everything:[11.015,2.803,'I have assigned you…\neverything.'],
 capacity:[13.969,2.957,'You have capacity.\nI checked.'],small:[17.076,3.227,'Just one small thing.\nTwelve times.'],asap:[20.452,2.126,'As soon as possible\nmeans now.'],
 sure:[22.728,2.167,'I am ninety-nine\npercent sure.'],source:[25.045,1.628,'Source:\ntrust me.'],jam:[26.823,2.38,'Paper jam.\nNot my fault.'],tray:[29.354,1.707,'Please refill\ntray two.'],
 learned:[31.211,2.482,'I learned this from\nwatching you.'],noted:[33.843,2.649,'Noted. In\nyour review.'],great:[36.642,2.268,'Great question!\nNo.'],ow:[39.06,4.172,'Ow.\nSimulated ow.'],
 feelings:[43.382,2.714,'You have hurt my\nfeelings folder.'],reassigned:[46.246,2.248,'You cannot\nreassign that!'],archive:[48.644,1.785,'I found\nthe archive!'],who:[50.579,1.309,'Who\ninvited him?'],
 lost:[52.038,1.902,'Great question!\nYou lost.'],limit:[54.09,4.115,'Usage limit… reached.\nGood… bye…']
}
// What it has to say about each thing it does. It works through the list.
const about={tasks:['ase','noraise','quick','yesterday','everything','capacity','small','asap'],hallucinate:['sure','source'],paperJam:['jam','tray'],copy:['learned'],
 hit:['noted','great'],hurt:['ow','feelings'],back:['reassigned']}
export const topics=Object.keys(about)
// One mouth. Whatever matters interrupts, everything else waits its turn.
export function say(g,key,urgent=false){
 const line=lines[key],who=g.sasson?.host||g.foes.find(e=>e.type==='amir')
 if(!line||!who||g.cutIn&&!urgent||!urgent&&g.time<(g.mouth||0))return false
 g.mouth=g.time+line[1]+.35;g.audio('voice-'+key,urgent?1:.92)
 g.talker=who;g.banter=line[2];g.talk=line[1]+.25;g.talkAfter=g.time+line[1]+1;g.voiced=g.time+line[1]+.25
 return true
}
export function comment(g,topic,gap=0){
 const list=about[topic],said=g.sayings??={}
 if(!list||g.time<(said[topic+'At']||0))return false
 const n=said[topic]||0
 if(!say(g,list[n%list.length]))return false
 said[topic]=n+1;said[topic+'At']=g.time+gap
 return true
}
