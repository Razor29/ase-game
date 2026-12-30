// A.M.I.R. talks. A made-up robot, generated on a laptop and run through a
// vocoder: one sound file and a table of [starts, lasts, words].
export const lines={
 hello:[.15,2.606,'Hello! I have read\nall of you.'],noraise:[2.906,1.349,'NO RAISE\nFOR YOU.'],ase:[4.405,2.234,'ASE\nCAN DO IT!'],
 quick:[6.789,2.363,'Quick task.\nVery quick.'],yesterday:[9.302,1.563,'This was due\nyesterday.'],everything:[11.015,2.803,'I have assigned you…\neverything.'],
 capacity:[13.969,2.957,'You have capacity.\nI checked.'],small:[17.076,3.227,'Just one small thing.\nTwelve times.'],asap:[20.452,2.126,'As soon as possible\nmeans now.'],
 sure:[22.728,2.167,'I am ninety-nine\npercent sure.'],source:[25.045,1.628,'Source:\ntrust me.'],jam:[26.823,2.38,'Paper jam.\nNot my fault.'],tray:[29.354,1.707,'Please refill\ntray two.'],
 learned:[31.211,2.482,'I learned this from\nwatching you.'],noted:[33.843,2.649,'Noted. In\nyour review.'],great:[36.642,2.268,'Great question!\nNo.'],ow:[39.06,4.172,'Ow.\nSimulated ow.'],
 feelings:[43.382,2.714,'You have hurt my\nfeelings folder.'],reassigned:[46.246,2.248,'You cannot\nreassign that!'],archive:[48.644,1.785,'I found\nthe archive!'],who:[50.579,1.309,'Who\ninvited him?'],
 lost:[52.038,1.902,'Great question!\nYou lost.'],limit:[54.09,4.115,'Usage limit… reached.\nGood… bye…'],
 cape:[58.355,1.573,'Cape…\ninstalled.'],final:[60.078,4.829,'Final version. Final final.\nVersion two.'],hired:[65.057,2.277,'I have hired\nmy own agents.'],
 iknow:[67.484,1.935,'Thank you.\nI know.'],prototype:[69.569,2.356,'Sasson was\na prototype.'],
 // The other one. Also invented on a laptop, by asking for the most
 // confident man at a technology conference. He has his own file.
 's-iam':[.15,4.667,'I… am\nSASSON AI!'],'s-amazing':[4.967,2.644,'Amir!\nYou are AMAZING!'],'s-redteam':[7.761,2.398,'Let’s run a\nred teaming attack!'],'s-agents':[10.31,4.18,'I have ten agents.\nThey are all me.'],
 's-agentic':[14.64,1.917,'It is fully\nAGENTIC!'],'s-demo':[16.706,3.08,'Live demo!\nWhat could go wrong?'],'s-trust':[19.937,3.885,'Trust me. I am basically\na frontier lab.'],'s-tokens':[23.971,1.645,'I need\nmore TOKENS!'],
 's-vibe':[25.766,2.438,'I vibe coded\nthis chair!'],'s-shirt':[28.354,2.473,'Shirt off!\nAgents on!'],'s-slide':[30.977,2.219,'Next slide,\nplease!'],'s-guard':[33.347,2.513,'Your guardrails\nare adorable.'],
 's-ow':[36.01,2.452,'Ow! That was\na feature!'],'s-pivot':[38.612,3.434,'Okay! New strategy!\nWe PIVOT!'],'s-genius':[42.197,3.809,'Amir, GENIUS!\nDo it again!'],'s-out':[46.156,4.551,'My context window\nis… closing…'],
 's-sherlock':[50.857,3.828,'I am… the DIGITAL\nSHERLOCK HOLMES!'],'s-award':[54.835,4.541,'Three-time award recipient!\nMilitary-grade excellence!'],'s-deduce':[59.526,3.481,'Elementary,\nmy dear Amir!'],
 's-clue':[63.157,4.547,'Aha! A clue!\nIt is… a cookie.'],'s-case':[67.853,4.005,'Case closed! Wrong building,\nbut closed!'],'s-dns':[72.008,3.783,'I deduce…\nit was DNS!'],
 's-breath':[75.942,4.434,'One moment… hero pose…\nis loading…'],'s-medal':[80.525,2.481,'Careful! I gave myself\nthat medal!'],'s-solved':[83.157,2.705,'I solved it\nbefore it happened!']
}
export const tape=key=>key.startsWith('s-')?'sasson-voice':'amir-voice'
// What it has to say about each thing it does. It works through the list.
const about={tasks:['ase','noraise','quick','yesterday','everything','capacity','small','asap'],hallucinate:['sure','source'],paperJam:['jam','tray'],copy:['learned'],redteam:['hired','prototype'],overload:['asap','everything'],context:['capacity','small'],
 hit:['noted','great'],hurt:['ow','feelings'],back:['reassigned']}
export const topics=Object.keys(about)
// One mouth. Whatever matters interrupts, everything else waits its turn.
export function say(g,key,urgent=false){
 const line=lines[key],who=key.startsWith('s-')?g.sasson:g.sasson?.host||g.foes.find(e=>e.type==='amir')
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
