// Every number that a difficulty, a perk or a condition may touch. Combat
// reads these and nothing else, so a new mode is just a different mix.
export const baseline=()=>({
 // Them
 foeHP:1,foeTime:1,shotSpeed:1,hurt:1,lead:.55,combo:false,bounce:0,size:1,spam:0,haze:false,jesse:false,noCover:false,
 // You
 maxHP:100,power:1,panini:1,rate:1,cap:24,reload:1.04,run:1,dash:1.12,gravity:22,jump:8.6,
 charge:1,shieldTime:2.25,shieldStart:0,bolt:8,leech:0,regen:0,returns:1,reach:1,revive:0,dashHit:0,
 vacuum:0,pierce:false,fetch:0,onlyPanini:false
})
export const difficulties={
 casual:{name:'Casual Friday',blurb:'Slower shots, softer hits. Nobody aims ahead of you.',
  set(t){t.hurt*=.6;t.shotSpeed*=.84;t.foeTime*=1.16;t.foeHP*=.85;t.lead=0}},
 full:{name:'Full-time',blurb:'The way it was meant to be suffered.',set(){}},
 oncall:{name:'On call',blurb:'They aim where you’re going to be. It’s 03:00.',
  set(t){t.hurt*=1.3;t.shotSpeed*=1.17;t.foeTime*=.84;t.foeHP*=1.12;t.lead=1}}
}
// One rule changes at a time. [icon in the loot atlas]
export const conditions={
 gravity:{icon:10,name:'Imaginary gravity',blurb:'Somebody proved it isn’t real. You float.',set(t){t.gravity*=.42}},
 dome:{icon:8,name:'The dome',blurb:'There’s a dome. Every shot bounces off it.',set(t){t.bounce+=2}},
 espresso:{icon:13,name:'Double espresso',blurb:'Everyone is 25% faster. Including you.',set(t){t.shotSpeed*=1.25;t.foeTime*=.78;t.run*=1.2;t.dash*=.8;t.rate*=.86}},
 strike:{icon:0,name:'One strike',blurb:'One hit and you’re out. Nothing personal.',set(t){t.maxHP=1;t.leech=t.regen=0}},
 glass:{icon:9,name:'Glass ceiling',blurb:'Everybody deals double damage.',set(t){t.hurt*=2;t.power*=2}},
 hotdesk:{icon:14,name:'Hot desking',blurb:'No crates. No cover. No assigned seating.',set(t){t.noCover=true}},
 panini:{icon:3,name:'Carbs only',blurb:'You get the Panini. Just the Panini.',set(t){t.onlyPanini=true;t.panini*=1.12}},
 dog:{icon:6,name:'Bring your dog',blurb:'Jesse joins the fight. She picks nobody’s side.',set(t){t.jesse=true}},
 daniels:{icon:5,name:'Three Daniels tall',blurb:'Bosses are huge. Easier to hit, harder to finish.',set(t){t.size*=1.45;t.foeHP*=1.3}},
 haze:{icon:12,name:'Somebody sprayed',blurb:'You can’t see the far wall. That’s what they want.',set(t){t.haze=true}},
 atall:{icon:4,name:'@all',blurb:'Every attack tags everyone. The tags home in.',set(t){t.spam+=1}},
 tokens:{icon:1,name:'Token limit',blurb:'Half the magazine, 40% more damage.',set(t){t.cap=12;t.power*=1.4}}
}
export const perks={
 sick:{icon:0,name:'Sick day',blurb:'+20 max HP and a proper lie-down.',set(t){t.maxHP+=20},heal:45},
 battery:{icon:1,name:'AAA batteries',blurb:'+10 magazine, 35% faster reload. The whole bag is batteries.',set(t){t.cap+=10;t.reload*=.65}},
 prompt:{icon:2,name:'Golden prompt',blurb:'Power shot every 5 hits instead of 8.',set(t){t.bolt=5}},
 panini:{icon:3,name:'Extra filling',blurb:'The Panini deals 35% more damage.',set(t){t.panini*=1.35}},
 soda:{icon:4,name:'Soda tap',blurb:'Damage you deal heals you. Finally, in the kitchen.',set(t){t.leech+=.014}},
 steak:{icon:5,name:'5 kg entrecôte',blurb:'+25% damage. You run 6% slower.',set(t){t.power*=1.25;t.run*=.94}},
 fetch:{icon:6,name:'Good girl',blurb:'Jesse runs down a boss every 9 seconds.',set(t){t.fetch=t.fetch?t.fetch*.6:9}},
 paddle:{icon:7,name:'It’s table tennis',blurb:'Returned shots hit 60% harder and are easier to catch.',set(t){t.returns*=1.6;t.reach*=1.35}},
 island:{icon:8,name:'Auto-reply',blurb:'Survive one knockout. “I am out of the office.”',set(t){t.revive++}},
 bubbly:{icon:9,name:'Business class',blurb:'Board every fight with a full shield. It lasts longer too.',set(t){t.shieldStart=10;t.shieldTime+=.9}},
 flat:{icon:10,name:'No curvature',blurb:'Your shots fly straight through crates.',set(t){t.pierce=true}},
 trainer:{icon:11,name:'Tiny Thai trainer',blurb:'Dash into a boss for 45 damage.',set(t){t.dashHit+=45}},
 vacuum:{icon:12,name:'Vacuum 3000',blurb:'Dashing sucks up every shot around you.',set(t){t.vacuum=max(t.vacuum,2.1)}},
 coffee:{icon:13,name:'Coffee run',blurb:'Move 14% faster and dash 30% sooner.',set(t){t.run*=1.14;t.dash*=.7}},
 admin:{icon:14,name:'Admin rights',blurb:'Shield charges 70% faster.',set(t){t.charge*=1.7}},
 plant:{icon:15,name:'Office plant',blurb:'Slowly regrow HP. Nobody has ever watered it.',set(t){t.regen+=.62}}
}
const {max}=Math
export function tune({difficulty='full',conditions:rules=[],perks:owned=[]}={}){
 const t=baseline()
 ;(difficulties[difficulty]||difficulties.full).set(t)
 // Conditions go last. One strike means one strike, however many sick days.
 for(const id of owned)perks[id]?.set(t)
 for(const id of rules)conditions[id]?.set(t)
 return t
}
