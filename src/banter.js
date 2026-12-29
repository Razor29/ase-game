// One short comic beat between attacks. Leave windups clear for the controls.
const replies={
 gal:{
  stamp:['That includes\nworking from home.','Who approved\nthat dodge?'],
  soda:['Free refills.\nMandatory refills.','I approve my own\nexpense reports.'],
  saucers:['They came for Earth.\nI sent them to Elad.','Even the aliens\nasked to work remote.'],
  burst:['You’re on mute.\nI checked.','Can you all\nsee my scope?'],
  sweep:['Forwarding you\nto HR.','I’ll just send\nthe recording.']
 },
 elad:{
  ruler:['See? You felt\nthe edge.','Nice try, NASA.'],
  discs:['It’s a double-sided\nplanet.','Those were my\nonly two copies.'],
  horizon:['Told you\nthere’s an edge.','You jumped off\nthe planet.'],
  refund:['Who turned\ngravity on?!','That’s a return\nflight. Explain it.']
 },
 michael:{
  clinch:['That’s one way\nto cut weight.','Stand still.\nI’m on zero carbs.'],
  bread:['Enjoy your\ncheat day.','Even the crumbs\ncount.']
 },
 sean:{
  hatch:['That’s coming\nout of your budget.','I paid $50K\nfor that egg.'],
  prompt:['Billed per hit.','It charges for\nmisses too.']
 },
 daniel:{
  riff:['That was just\nthe soundcheck.','You’re not ready\nfor my B-side.'],
  fill:['That’s called\na breakdown.','You’re rushing.'],
  solo:['I can go on\nfor hours.','Who unplugged\nmy toaster?'],
  encore:['How do you like\nyour toast?','Tough crowd.']
 },
 yehuda:{
  papers:['That was just\nthe cover letter.','You missed a page.\nAll 613 of them.'],
  signed:['The cow signed it?!\nWho witnessed it?','The cow signed it?!\nWho witnessed it?'],
  scan:['State the cow’s\nmaiden name.','Where was this\nsteak last Shabbat?'],
  cross:['Two signatures.\nBoth from the cow.','I see a gap in\nthe marinade.'],
  steak:['Now show me\nthe cow’s ID.','Who inspected\nthe inspector?']
 },
 tal:{
  carpet:['That carpet is\nhandwoven.','Economy’s\nthe other way.'],
  fizz:['That was a ’96.','I have a guy\nfor the stains.']
 },
 yaron:{
  rally:['Loser pays for Lux.','Can I review that\nwith VAR?'],
  serve:['Eleven–zero.\nYou owe me Lux.','That was\na practice ball.'],
  smash:['That’s table tennis.','The lighting\nis terrible here.']
 },
 amir:{
  hallucinate:['Great question!','You’re absolutely\nright to dodge.'],
  paperJam:['Tray two\nis empty now.','Have you tried\nturning me off?'],
  sync:['I’ve summarised\nyour defeat.','I made that up.']
 },
 yariv:{
  sync:['I can see your\ncalendar is free.','Who gave you\ndecline rights?'],
  fetch:['Good catch.\nWrong dog.','Jesse would have\ncaught that.'],
  replyAll:['Please stop\nreplying all.','I said REPLY\nTO ME ONLY.']
 }
}
export function react(g,id,hit){
 const entry=replies[g.boss.type]?.[id]
 if(!entry||g.result||g.cutIn||g.said.has(id))return
 if(id!=='refund'&&id!=='signed'&&g.time<g.talkAfter)return
 g.said.add(id)
 g.talker=g.boss;g.banter=entry[hit?0:1];g.talk=1.69;g.talkAfter=g.time+3.65
}
