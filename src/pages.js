import {escape,tabs} from './board.js'
import {roster,tour} from './lore.js'
import {conditions,difficulties,perks} from './tune.js'
import {pairs,stars,grades} from './modes.js'
// Markup for every screen outside the campaign. Strings in, strings out.
export const nf=n=>Math.round(n).toLocaleString('en-US')
export const roman=i=>['I','II','III','IV','V','VI','VII','VIII','IX','X'][i]
export const nameOf=id=>id==='amir'?'A.M.I.R.':id[0].toUpperCase()+id.slice(1)
export const vs=foes=>foes.map(nameOf).join(' + ')
export const figure=(id,pose='')=>'<img class="figure" src="gifs/'+id+pose+'.gif" alt="'+nameOf(id)+'">'
export const button=(label,cmd,cl='btn')=>'<button class="'+cl+'" data-cmd="'+cmd+'">'+label+'</button>'
export const nav=(label,cmd='home')=>button(label,cmd,'link')
export const kicker=t=>'<div class="kicker">'+t+'</div>'
export const icon=n=>'<i class="loot" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*100/3+'%"></i>'
export const chip=id=>'<span class="chip">'+icon(conditions[id].icon)+conditions[id].name+'</span>'
export const rate=n=>'<span class="stars" aria-label="'+n+' of 5">'+'★'.repeat(n)+'<s>'+'★'.repeat(5-n)+'</s></span>'
export const arena=id=>'--arena:url(assets/level-'+id+'.webp);--color:'+roster.find(d=>d.id===id).color
export const poster=foes=>'<div class="poster n'+foes.length+'" style="'+arena(foes[0])+'">'+foes.map(id=>figure(id)).join('')+'</div>'
const head=(title,back)=>'<div class="hline"><h2>'+title+'</h2>'+back+'</div>'

export const modes=[
 {id:'campaign',art:5,name:'Campaign',line:'Nine episodes. Nine coworkers. One way out.'},
 {id:'overtime',art:0,name:'Overtime',line:'Endless shifts on one health bar. Pick a perk after each.'},
 {id:'pairs',art:1,name:'Double-booked',line:'Two or three bosses in the same room at the same time.'},
 {id:'inbox',art:2,name:'Inbox Zero',line:'No bosses. Just mail, from every direction, forever.'},
 {id:'daily',art:3,name:'Daily stand-up',line:'One fight a day. The whole team gets the same one.'},
 {id:'custom',art:4,name:'Custom invite',line:'Build an unfair fight and send it to a colleague.'}
]
export function modeGrid(best,pace){
 return '<section class="pick modes">'+head('Game <span>modes</span>','<div class="ends">'+pace+nav('‹ Menu')+'</div>')+'<div class="grid">'+modes.map((m,i)=>
  '<button class="tile mode" data-cmd="mode-'+m.id+'" style="--at:'+(m.art%2*100)+'% '+Math.floor(m.art/2)*50+'%">'+
  '<small>'+(i+1)+'</small>'+(best[m.id]?'<strong>'+best[m.id]+'</strong>':'')+'<div><h3>'+m.name+'</h3><p>'+m.line+'</p></div></button>').join('')+'</div></section>'
}
export function pairGrid(best,pace){
 return '<section class="pick pairs">'+head('Double-<span>booked</span>','<div class="ends">'+pace+nav('‹ Modes','modes')+'</div>')+'<div class="grid">'+pairs.map((m,i)=>
  '<button class="tile duel n'+m.foes.length+'" data-cmd="pair-'+i+'" style="'+arena(m.foes[0])+'"><small>'+(i+1)+'</small>'+(best[i]?'<strong>'+rate(stars(best[i]))+'</strong>':'')+
  '<span class="cast">'+m.foes.map(id=>figure(id)).join('')+'</span><div><h3>'+m.name+'</h3><p>'+m.line+'</p></div></button>').join('')+'</div></section>'
}
export function brief({foes,art,over,name,sub='',tip,rules=[],extra='',buttons,guide}){
 return '<section class="brief"><div class="reelwrap">'+(art===undefined?poster(foes):'<div class="poster art" style="--at:'+(art%2*100)+'% '+Math.floor(art/2)*50+'%"></div>')+'</div>'+
  '<div class="info">'+kicker(over)+'<h2 class="long">'+name+'</h2>'+(sub?'<h3>'+sub+'</h3>':'')+'<p class="tip">'+tip+'</p>'+
  (rules.length?'<ul class="terms">'+rules.map(id=>'<li>'+icon(conditions[id].icon)+'<b>'+conditions[id].name+'</b> '+conditions[id].blurb+'</li>').join('')+'</ul>':'')+
  extra+'<div class="row">'+buttons+'</div></div><div class="instructions">'+guide+'</div></section>'
}
export function builder(draft,open,note){
 const on=v=>' aria-pressed="'+!!v+'"'
 return '<section class="pick build">'+head('Custom <span>invite</span>',nav('‹ Modes','modes'))+
  '<h4>Required attendees <em>up to three</em></h4><div class="faces">'+roster.map(d=>{
   const locked=d.id==='amir'&&!open
   return '<button class="face" data-cmd="face-'+d.id+'"'+on(draft.foes.includes(d.id))+(locked?' disabled':'')+' style="--color:'+d.color+'">'+figure(d.id)+'<b>'+(locked?'???':nameOf(d.id))+'</b></button>'
  }).join('')+'</div>'+
  '<h4>Agenda <em>as unfair as you like</em></h4><div class="toggles">'+Object.entries(conditions).map(([id,c])=>
   '<button class="toggle" data-cmd="rule-'+id+'" title="'+c.blurb+'"'+on(draft.rules.includes(id))+'>'+icon(c.icon)+c.name+'</button>').join('')+'</div>'+
  '<h4>Pace</h4><div class="toggles">'+Object.entries(difficulties).map(([id,d])=>
   '<button class="toggle" data-cmd="tempo-'+id+'"'+on(draft.difficulty===id)+'>'+d.name+'</button>').join('')+'</div>'+
  '<p class="tip">'+note+'</p><div class="row">'+button('Start meeting','play')+nav('Copy invite link','copyinvite')+'</div></section>'
}
export function perkPick(ids,{over,name,owned,next}){
 return '<section class="pick perks">'+kicker(over)+'<h2>'+name+'</h2><div class="grid">'+ids.map((id,i)=>
  '<button class="tile perk" data-cmd="perk-'+id+'"><small>'+(i+1)+'</small>'+icon(perks[id].icon)+'<h3>'+perks[id].name+'</h3><p>'+perks[id].blurb+'</p></button>').join('')+'</div>'+
  '<div class="foot"><span class="owned">'+(owned.length?owned.map(id=>'<span title="'+perks[id].name+'">'+icon(perks[id].icon)+'</span>').join(''):'No perks yet')+'</span><span>'+next+'</span></div></section>'
}
export function scorecard({foes,art,won,over,title,quip,parts,total,record,beat,buttons,scale}){
 const n=scale??stars(total)
 return '<section class="result card"><div>'+(art===undefined?poster(foes):'<div class="poster art" style="--at:'+(art%2*100)+'% '+Math.floor(art/2)*50+'%"></div>')+'</div><div>'+
  kicker(over)+'<h2 class="long">'+title+'</h2><p class="quip">'+quip+'</p>'+
  '<dl>'+parts.map(([k,v],i)=>'<div style="--i:'+i+'"><dt>'+k+'</dt><dd>'+(typeof v==='number'?nf(v):v)+'</dd></div>').join('')+'</dl>'+
  '<div class="total">'+rate(n)+'<b>'+nf(total)+'</b><em>'+grades[n]+'</em></div>'+
  (beat?'<p class="fine">'+(total>beat?'You beat the invite by '+nf(total-beat)+'. Send it back.':nf(beat-total)+' short of the score in the invite.')+'</p>':record?'<p class="fine">New personal best</p>':'')+
  '<div class="row">'+buttons+'</div></div></section>'
}
// Names on here were typed by other people, so nothing goes in unescaped.
export function ladder({tab,list,name,note}){
 return '<section class="ladder"><div class="hline"><h2>High <span>scores</span></h2><p class="fine">'+(name?'You are <b>'+escape(name)+'</b>':'Finish a run to put your name here')+'</p></div>'+
  '<div class="tabs">'+Object.entries(tabs).map(([id,label])=>'<button data-cmd="scores-'+id+'"'+(id===tab?' class="on" aria-current="true"':'')+'>'+label+'</button>').join('')+'</div>'+
  (list?.length?'<ol>'+list.map((e,i)=>'<li'+(e.mine?' class="me"':'')+' style="--i:'+i+'"><i>'+(i+1)+'</i><b><bdi>'+escape(e.name)+'</bdi></b><small>'+escape(e.detail)+'</small><em>'+nf(e.score)+'</em></li>').join('')+'</ol>':'<p class="empty">'+note+'</p>')+
  '<div class="row">'+(name?nav('Change name','rename'):'')+nav('Modes','modes')+nav('Menu')+'</div></section>'
}
export const signup=(name='',label='Put it on the shared board as')=>'<form class="signup"><label>'+label+'<input name="n" maxlength="14" autocomplete="nickname" spellcheck="false" placeholder="Nickname" value="'+escape(name)+'"></label><button class="btn">Post it</button><small>Anyone with the link to the game can see it.</small></form>'
export const crawl='<div class="sky"><canvas width="1600" height="900"></canvas></div><p class="once">A long time ago, in a calendar far, far away…</p>'+
 '<div class="logo"><i>ASE<b>WARS</b></i><i>ASE<b>WARS</b></i><span>ASE<b>WARS</b></span></div><div class="tilt"><div class="scroll"><h3>Episode I</h3><h2>The Acting Manager</h2>'+
 '<p>It is a time of recurring meetings. The rightful manager has stepped out for coffee, and GAL has seized the throne room, promoted himself, and approved the promotion.</p>'+
 '<p>Across the open space, order collapses. One coworker has flattened the EARTH. Another has declared war on BREAD. A third has spent fifty thousand dollars looking for an egg.</p>'+
 '<p>Now a lone employee, armed with a borrowed stapler and a very hot sandwich, must fight through nine desks to reach CONFERENCE ROOM 09 and end the five-minute sync that has kept the galaxy waiting…</p></div></div>'+
 '<button class="btn skip" data-cmd="skip">Skip intro</button>'
export const bosses=tour.length
