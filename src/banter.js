// One short comic beat between attacks. Leave windups clear for the controls.
const replies={
 gal:{
  stamp:['That includes\nworking from home.','Who approved\nthat dodge?'],
  burst:['You’re on mute.\nI checked.','Can you all\nsee my scope?'],
  sweep:['Forwarding you\nto HR.','I’ll just send\nthe recording.']
 },
 elad:{
  ruler:['See? You felt\nthe edge.','Nice try, NASA.'],
  discs:['It’s a double-sided\nplanet.','Those were my\nonly two copies.'],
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
  scan:['State the cow’s\nmaiden name.','Where was this\nsteak last Shabbat?'],
  steak:['Now show me\nthe cow’s ID.','Who inspected\nthe inspector?']
 },
 tal:{
  carpet:['That carpet is\nhandwoven.','Economy’s\nthe other way.'],
  fizz:['That was a ’96.','I have a guy\nfor the stains.']
 },
 yaron:{
  serve:['Eleven–zero.\nYou owe me Lux.','That was\na practice ball.'],
  smash:['That’s table tennis.','The lighting\nis terrible here.']
 },
 yariv:{
  sync:['Same time\nevery morning.','Attendance\nis optional.*'],
  pto:['Adding you to\nthe handover.','You read all\n614 pages?']
 }
}
export function react(g,id,hit){
 const entry=replies[g.data.id]?.[id]
 if(!entry||g.result||g.cutIn||g.said.has(id))return
 if(id!=='refund'&&g.time<g.talkAfter)return
 g.said.add(id)
 g.banter=entry[hit?0:1];g.talk=1.69;g.talkAfter=g.time+3.65
}
