function I0(n){return n==="gal"?"standup":n==="yariv"?"overage":"score-"+n}var ka=class{constructor(e,t,i){this.ctx=e,this.bus=t,this.load=i}play(e,t,i,s){let r=I0(e);if(this.current&&this.request?.owner===s&&this.request.phase===t){this.request.volume=i,this.current?.gain.gain.setTargetAtTime(i,this.ctx.currentTime,.03);return}this.stop();let o=this.request={name:r,phase:t,volume:i,owner:s},a=(c,u)=>{if(!c||o!==this.request||this.current&&u!==r)return;this.fade();let h=this.ctx,f=h.createBufferSource(),d=h.createGain(),x=t?1.065:1;f.buffer=c,f.loop=!0,f.playbackRate.value=x,f.connect(d).connect(this.bus);let y=h.currentTime;d.gain.value=0,d.gain.linearRampToValueAtTime(o.volume,y+.06);let p=this.saved,m=p?.owner===s&&p.phase===t&&p.name===u?p.offset:t?c.duration/2:0;f.start(y,m),this.current={owner:s,phase:t,source:f,gain:d,name:u,time:y,offset:m,rate:x}},l=()=>{if(this.request===o&&!this.current){let c=r==="standup"?"overage":"standup";this.load(c).then(u=>a(u,c))}};this.timer=setTimeout(l,750),this.load(r).then(c=>{o===this.request&&(clearTimeout(this.timer),c?a(c,r):l())})}fade(){let e=this.current;if(!e)return;let t=this.ctx.currentTime,i=e.gain.gain;this.saved={owner:e.owner,phase:e.phase,name:e.name,offset:(e.offset+(t-e.time)*e.rate)%e.source.buffer.duration},i.cancelScheduledValues(t),i.setTargetAtTime(0,t,.012),e.source.stop(t+.065),this.current=null}stop(){clearTimeout(this.timer),this.request=null,this.fade()}};var Ga=class{constructor(){this.reset()}reset(){this.first=!0,this.dx=this.dy=0}move(e,t){let i=this.first?112:224;this.first=!1,!(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)>i)&&(this.dx+=e,this.dy+=t)}flush(e,t){let i=this.dx*.00238*t,s=this.dy*.00165*t,r=Math.max(1,Math.hypot(i,s)/.45);e.mx+=i/r,e.my+=s/r,this.dx=this.dy=0}};function Jf(n){let e=[],t=[],i=[];function s(h,f,d,x,y,p="deck",m=""){let S=m.endsWith("x"),R=m.startsWith("-")?1:-1;e.push({x:h,z:f,rx:d/2,rz:x/2,height:y,style:p,solid:!0,ax:m&&S?y*R/d:0,az:m&&!S?y*R/x:0})}let r=(h,f,d,x,y,p)=>s(h,f,d,x,y,"ramp",p),o=(h,f,d=1.16,x=5.85)=>s(h,f,d,d,x,"post"),a=(h,f)=>t.push({x:h,z:f}),l=(h,f)=>i.push({x:h,z:f,wait:0}),c,u;switch(n){case"gal":c=12.2,u=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),l(0,-9.3);for(let h of[-1,1])s(7.95*h,-3.9,3.9,13.6,1.5),r(7.95*h,4.65,3.9,3.5,1.5,"z"),o(5.25*h,-3.93),o(5.43*h,5.96,1.37),a(4.62*h,-.9),l(7.96*h,.65);s(0,9,8,2.8,1.15);break;case"elad":c=11.6,u=13.1;for(let h of[-1,1])s(h*7.9,h*.75,3.8,13,1.34),r(h*7.9,h*9.05,3.8,3.6,1.34,h>0?"z":"-z"),s(h*3.8,h*9.5,4.4,3.8,1.4),s(h*6.45,-h*6.83,5,2.16,2.58),l(h*6.45,-h*6.78),a(h*4.87,-h*3.4),o(-h*3.92,h*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":c=11.1,u=10.15;for(let h of[-1,1]){s(0,h*7.47,8,2.94,1.3),l(0,h*7.28),r(0,h*5,3.8,2,1.3,h<0?"z":"-z");for(let f of[-1,1])o(4.88*h,4.84*f,.94,4.22),s(h*7.7,4.63*f,3.28,4.6,1.15);a(h*4.85,0),s(h*7.7,0,3.28,4.66,2.45)}break;case"sean":c=13.55,u=11.45;for(let h of[-1,1]){for(let f of[-1,1])o(6.66*h,4.55*f,1.51,5.85),o(10.98*h,1.55*f,1.37,4.65);s(6.66*h,0,1.51,7.6,1.22),s(9.13*h,0,3.42,11.2,2.55),l(9.13*h,0),r(9.13*h,7.7*h,3.42,4.2,2.55,h>0?"z":"-z"),a(5.32*h,2.62*h),s(1.9*h,-8.13*h,6.65,2.8,1.48)}break;case"daniel":c=13.9,u=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),l(0,-8.81);for(let h of[-1,1])o(h*6.14,-2.63,1.39,5.84),o(h*6.14,4.64,1.39,5.84),s(h*9.28,.06,4.9,3.25,1.33),r(h*9.28,3.4,4.9,3.43,1.33,"z"),l(h*9.28,0),a(h*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":c=10.9,u=14.85;for(let h of[-1,1])s(h*6.83,-3.2*h,2.8,11.2,1.4),r(h*6.83,3.91*h,2.8,3.02,1.4,h>0?"z":"-z"),o(4.21*h,-4.12*h,1.22),o(4.21*h,-8.15*h,1.22),s(2.82*h,10.89*h,9.3,4,1.39),r(1.2*h,7.41*h,3.1,2.96,1.39,h>0?"-z":"z"),s(6.73*h,-7.33*h,3.14,2.94,2.6),l(6.73*h,-7.33*h),a(4.13*h,-6.08*h);break;case"tal":c=11.28,u=14.5;for(let h of[-1,1]){s(0,h*10.39,12.52,5.42,1.55),s(0,h*11.68,6.16,2.82,2.65),l(0,h*11.68),a(0,h*6.42);for(let f of[-1,1])r(f*4.65,h*5.99,3.04,3.38,1.55,h>0?"-z":"z"),o(f*5.65,h*2.52,.94,6.37);s(8.03*h,0,3.44,12.54,1.22)}break;case"yaron":c=14.15,u=10.62;for(let h of[-1,1]){s(h*9.33,0,6.72,12.36,1.18),s(h*11.21,0,2.96,12.36,2.32),l(h*11,0),a(h*4.58,0),r(h*7.85,7.4*h,3.76,2.44,1.18,h>0?"z":"-z");for(let f of[-1,1])o(h*4.85,f*4.68,.9,4.8);s(0,h*7.88,6.9,2.36,1.4)}break;case"yariv":c=13.85,u=13.65;for(let h of[-1,1])for(let f of[-1,1])s(8.12*h,8.12*f,7,6.78,1.34),s(9.68*h,9.64*f,3.88,3.74,2.4),o(6.38*h,6.64*f,.95,5.3),l(9.23*h,9.27*f),h===f?(r(8.25*h,3.02*f,3.15,3.42,1.34,f>0?"-z":"z"),a(3.23*h,6*f)):(r(2.94*h,8.39*f,3.36,3.2,1.34,h>0?"-x":"x"),a(6*h,3.16*f));break}return{w:c,h:u,x:c-.94,z:u-.94,terrain:e,pads:t,prizes:i}}function Es(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function Wt(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=Es(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var P0={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:$i,min:So,max:ji,sin:Kf,cos:$f,hypot:jf}=Math;function Qf(n){let e=Jf(n);e.blocks=P0[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:ji(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=Wt(e,t.x,t.z);return e}function Va(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let l=null;for(let c of n.solids){if(!c.solid&&!c.hp)continue;let u=c.x-e.x,h=c.z-e.z,f=c.rx+r,d=c.rz+r,x=0,y=s;if($i(t)<1e-7){if($i(u)>f)continue}else{let S=u/t,R=f/$i(t);x=ji(x,S-R),y=So(y,S+R)}if($i(i)<1e-7){if($i(h)>d)continue}else{let S=h/i,R=d/$i(i);x=ji(x,S-R),y=So(y,S+R)}if(x>y||y<1e-4)continue;let p=a+x*o,m=Es(c,e.x+x*t,e.z+x*i);if(p>m){let S=(c.ax||0)*t+(c.az||0)*i-o;if(S<=0||(x+=(p-m)/S,x>y||a+o*x>c.height+.001))continue}a+x*o<0||(l=c,s=x)}return l?{block:l,range:s}:null}function an(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return Va(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}function Rs(n){let{p:e,room:t}=n;return Va(t,e,Kf(e.a),-$f(e.a),48,0,Math.tan(e.pitch))}function Pi(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=ji(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365}),!n.result&&jf(n.boss.x-e.x,n.boss.z-e.z)<2.28&&(n.hurt(36,!0),n.boss.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u221236",.72)),n.audio("crash",.42,1.37),n.burst(e,null,10,e.height*.6,e.loot?3668479:16741964);for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*Kf(r),vz:o*$f(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=ji(.038,n.shake)}}function Mo(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let l=So(s[r],ji(-s[r],e[r]+o));for(let c of s.solids){if(!c.solid&&!c.hp)continue;let u=c["r"+r]+.29;if($i(e[a]-c[a])>=c["r"+a]+.29||$i(l-c[r])>=u)continue;let h=Es(c,r==="x"?l:e.x,r==="z"?l:e.z,.29);if(e.y>=h-(e.grounded&&c.solid?.21:.01))continue;if(n.rush&&!c.solid){Pi(n,c,3,e);continue}let f=c[r]-Math.sign(o)*(u+1e-5);l=o>0?ji(e[r],f):So(e[r],f)}e[r]=l}}function ed(n,e){for(let t of n.room.blocks)if(t.flash=ji(0,t.flash-e),!(n.p.y>1.12||!t.drop||jf(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<100){let i=So(24,100-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{abs:Th,atan2:L0,sin:D0,cos:N0,min:bh,max:bo,hypot:U0}=Math,fr=(n,e)=>U0(n.x-e.x,n.z-e.z),wh=({x:n,y:e,z:t})=>({x:n,y:e,z:t}),Ah=.82,dr=(n,e,t)=>an(n,e,t,.16,3,3);function td(n){let{room:e,boss:t}=n;n.queued=[],n.shots=[],n.zones=[],t.wind=t.rush=t.recover=t.strike=t.speed=0,t.move="",t.echo=null,t.summon=1.65,n.banter=`Jesse, fetch
their badge!`,n.talk=1.37;let i=t.x;dr(e,t,t)&&(i-=Math.sign(i)*1.45);let s=n.jesse={x:i,z:t.z,y:Wt(e,i,t.z),side:-1,mark:null};Eh(n,s)}function Eh({room:n,p:e,boss:t},i){let s=L0(t.x-e.x,e.z-t.z),r;for(let o of[.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){let a=s+i.side*o,l=e.x+D0(a)*3.8,c=e.z-N0(a)*3.8;if(Th(l)>n.x||Th(c)>n.z)continue;let u={x:l,z:c,y:Wt(n,l,c)};if(!(dr(n,u,e)||dr(n,i,u))){r=u;break}}r||(r=[{x:0,z:i.z},{x:i.x,z:0},{x:0,z:0}].filter(o=>fr(o,i)>1&&!dr(n,i,o)).sort((o,a)=>fr(o,e)-fr(a,e))[0]||wh(i),r.y=Wt(n,r.x,r.z)),i.from=wh(i),i.to=r,i.mode="run",i.t=0,i.duration=bo(.55,fr(i,r)/8.3)}function F0(n,e){let{room:t,p:i}=n,s=fr(e,i);if(s>6.3||s<1.85||dr(t,e,i))return Eh(n,e);e.mark={x:i.x,z:i.z,y:Wt(t,i.x,i.z,.29,i.y+.05),r:1.6},e.mode="warn",e.t=0,e.duration=Ah,e.airTime=.42+.037*s,n.audio("jesse",.64,1.05)}function Ha(n){return(n.mode==="warn"?Ah*(1-n.t)+n.airTime:n.airTime*(1-n.t))/(Ah+n.airTime)}function Rh(n){let e=n.jesse?.mark,t=n.p;return!!e&&fr(e,t)<e.r&&Th(t.y-e.y)<.88&&!dr(n.room,e,t)}function nd(n){n.mode="sit",n.mark=null,n.t=0}function Ch(n,e){let t=n.jesse,i=()=>Wt(n.room,t.x,t.z);if(t.mode==="sit"){t.y=bo(i(),t.y-6*e);return}t.t=bh(1,t.t+e/t.duration);let{t:s,mode:r,from:o,to:a}=t;if(t.mark&&(t.mark.y=Wt(n.room,t.mark.x,t.mark.z,.29,t.mark.y+.01)),r==="run"||r==="pounce"){t.x=o.x+(a.x-o.x)*s,t.z=o.z+(a.z-o.z)*s;let c=4*s*(1-s);if(r==="pounce")t.y=bo(i(),o.y+(a.y-o.y)*s+.81*c);else{let u=bh(1,s+.14/t.duration),h=Wt(n.room,o.x+(a.x-o.x)*u,o.z+(a.z-o.z)*u);t.y=bo(i(),t.y-6*e,bh(t.y+10*e,h))}}else t.y=bo(i(),t.y-6*e);if(s<1)return;if(r==="rest"){t.side*=-1,Eh(n,t);return}if(r==="run"){F0(n,t);return}if(r==="warn"){t.mode="pounce",t.from=wh(t),t.to=t.mark,t.duration=t.airTime,t.t=0,n.audio("hop",.39,1.35);return}let l=Rh(n)&&!n.shield&&!n.rush&&!n.protection;t.mark=null,t.mode="rest",t.t=0,t.duration=1.24,t.hug=l,n.burst(t,null,9,t.y+.14,16742075),n.audio("land",.34,1.47),l&&(n.damage(12,!1,o),n.result||n.pop("MANDATORY CUDDLE!",.89))}var Qi=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","discs","ruler","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Shoot the kosher certificates back at Yehuda. Jump the scanner beams and dodge the steaks.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["papers","scan","steak","cross"],enrage:"He needs the original. In triplicate."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. Watch for champagne charges between pours.",ko:"Tal accepted second place after confirming it comes with lounge access.",loss:"You have been upgraded to a later flight.",moves:["carpet","fizz","upgrade","fizz"],enrage:"He\u2019s buying the whole arena."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Five-Minute Sync",room:"Conference room 09",wall:7,color:"#61ffe2",base:"#173149",icon:"meeting",emblem:"meeting",line:"\u201CI booked an hour in case the five minutes run over.\u201D",tip:"Dodge the invites and reply-all volleys. Yariv also delegates attacks to his team.",ko:"Yariv left the meeting. Jesse made you the host.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","replyAll","sync"],enrage:"\u201CYou declined the invite. I\u2019ve sent Jesse in person.\u201D",phaseTip:"Dodge Jesse\u2019s pounce. Your shots pass right through her. Keep firing at Yariv!"}],ui=Qi.map(n=>n.id),id={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",papers:"\u05EA\u05E2\u05D5\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",carpet:"Red carpet",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",replyAll:"Reply all"};var pr={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv went for coffee. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Relax. Five minutes, tops.","Per slide.",-1,"THE QUICK SYNC","REPLY ALL"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function sd(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function rd(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,l="#42ffd1",c="#08142a",u="#fb3852",h="#ffd144",f="#fff4d6",d=(M,E=0,v=0,g=960,_=416)=>{n.fillStyle=M,n.fillRect(E,v,g,_)},x=(M,E,v,g,_=f,L=608,P="Display")=>{n.fillStyle=_,n.font=g+"px "+P,n.textAlign="center",n.fillText(M,E,v,L)},y=(M,E,v,g,_=0)=>{n.save(),n.translate(E,v),n.rotate(_),n.drawImage(t,M%3*320,Math.floor(M/3)*320,320,320,-g/2,-g/2,g,g),n.restore()},p=(M,E,v,g=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=M,n.lineWidth=E,n.moveTo(...v[0]);let _=Math.min(v.length-1,Math.max(0,g*(v.length-1)));for(let L=1;L<=Math.ceil(_);L++){let[P,T]=v[L-1],[C,A]=v[L],U=Math.min(1,_-L+1);n.lineTo(P+U*(C-P),T+U*(A-T))}n.stroke()},m=(M,E,v,g=313,_=u)=>{n.save(),n.translate(E,v),n.rotate(-.145),d(f,-g/2,-37,g,74),n.strokeStyle=_,n.lineWidth=7,n.strokeRect(-g/2,-37,g,74),x(M,0,21,56,_,g-22,"Impactful"),n.restore()};d(c);for(let M=0;M<960;M+=36)d("#112445",M,0,2,416);for(let M=0;M<416;M+=36)d("#112445",0,M,960,2);let S=a<2.4?pr[i][1]:pr[i][2];if(i==="elad"){d("#f4f2df");for(let g=0;g<960;g+=32)d("#c5d7d6",g,0,1,416);for(let g=0;g<416;g+=32)d("#c5d7d6",0,g,960,1);let M="#183991",E="#c32033",v=o?4:a;x("EARTH   /   SIDE VIEW",580,69,51,M,596),p(M,6,[[342,79],[805,76]],v*1.7),p(E,10,[[303,210],[454,209],[680,213],[890,211]],(v-.54)*1.6),p(E,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(v-1.12)*2.8),p(M,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(v-1.45)*2),p(M,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(v-1.75)*3),v>1.98&&x("TLV",759,143,35,M),v>2.3&&p(M,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(v-2.3)*2),v>2.75&&x("WHERE\u2019S THE CURVE?",577,360,56,E,659),o&&(p("#019b71",12,Array.from({length:42},(g,_)=>[292+_*15,225-117*Math.sin(_*Math.PI/41)]),r*2.5),r>.44&&m("BAD MARKER",604,274,368)),d("#466077",0,398,960,18),d("#de273f",500,383,92,15),d(M,602,383,61,15);return}d("#051022",0,0,960,73),x(i.toUpperCase()+"   /   "+pr[i][4],562,55,47,l,726,"Impactful");let R=620;if(i==="jesse"){x("DINNER   /   18:00",614,151,55,h),x(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,f,573,"Impactful");for(let M=0;M<5;M++){let E=o||s>1+M*.27,v=410+M*100,g=290+Math.sin(6*s+M)*5;n.fillStyle=E?h:"#3b4764";for(let _=0;_<4;_++)n.beginPath(),n.ellipse(v-21+_*14,g-12-10*Math.sin(_*Math.PI/3),5.5,8,(_-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(v,g+6,18,13,0,0,7),n.fill()}S=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")d(f,305,92,600,244),x("YARIV   /   COFFEE BREAK",606,145,43,c),x("ACTING TEAM LEAD",607,192,37,c),x("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&m(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&y(3,833,158+12*Math.sin(7*s),129,.18),S=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(d("#202c22",305,92,600,244),x("WEEK 2    /    MILUIM",605,144,42,h),x("ACTING TEAM LEAD",607,194,36,f),m("ALSO GAL",605,258,417,"#174c38"),S="New reporting line. Same guy.");else if(i==="sean")y(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),x("COST PER EGG",453,149,46,h,330),x("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,f,332,"Impactful"),o&&m("FREE TRIAL",542,270),S=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let M=o?300+Math.floor(r*60):Math.min(299,Math.floor(a*120)),E=String(Math.floor(M/60)).padStart(2,"0")+":"+String(M%60).padStart(2,"0");d("#142f4a",339,93,580,224),d(o?u:l,339,93,580,6),x(o?"OVERTIME":"ELAPSED",485,151,36,o?"#ff8291":l,229),x(E,485,243,84,f,233,"Impactful"),d("#476687",629,126,3,141),x("SLIDE",778,151,36,l),x(o?"1 / 614":"1 / ?",778,243,81,f,230,"Impactful"),d("#06162a",370,279,515,13),d(o?u:h,370,279,515*Math.min(1,M/300),13),o&&r>1.03&&m("51 HRS 10 MIN",486,207,296),S=o?"We\u2019re still on the title slide.":"Agenda item 1   /   Agree on the agenda."}else if(i==="yehuda")y(6,476,206,231,.08*Math.sin(s*4)),x("COW  0007",760,149,56,h,304),x("COUNTRY OF ORIGIN",760,206,38,f,306),x("\u201CMOO\u201D",760,287,70,l,300,"Impactful"),d("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&m("PLATE DENIED",667,251,398),S=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let M=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&y(5,o?535+r*665:538+M*95,210-35*M-(o?175*Math.sin(r*5):0),211,o?r*13:M*.45),x(o?"KO!":"VS",817,220,92,h,151,"Impactful"),x("1 CARB",816,282,38,f,173),S=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")y(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),x("ECONOMY",767,168,62,f,344,"Impactful"),x("Seat 38B",768,248,58,h,336),o&&m("BOUGHT AIRLINE",665,252,514),S=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")y(8,481,216,223,.21*Math.sin(s*9)),x("PING-PONG",766,168,56,h,328),p(u,11,[[602,167],[930,132]],a*2),x("TABLE TENNIS",764,263,62,f,340,"Impactful"),o&&m("LUX ON YOU",650,203,367),S=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let M=0;M<33;M++){let E=18+Math.pow(Math.sin(s*9+M*.56),4)*95;d(M%2?"#6a1843":"#84321e",329+M*19,338-E,13,E)}x("LEAD GUITAR",527,142,44,h),x("DANIEL",783,144,54,f,250,"Impactful"),x("DRUMS",527,216,44,h),x(o?"DANIEL":"???",783,218,54,f,250,"Impactful"),r>.77&&(y(1,660,266,168,.12*Math.sin(r*12)),m("SOLD OUT",778,276,271)),S=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}d(o?"#cb2946":"#24385a",0,338,960,78),x(S,R,392,43,f,646)}var es=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];var{max:Cs,min:Ih,hypot:mr,abs:To,sin:od,PI:ad}=Math;function ld(n,e){let t=n.p;n.land=Cs(0,n.land-e),n.padLock=Cs(0,n.padLock-e),n.jumpBuffer=Cs(0,n.jumpBuffer-e),n.high=Cs(0,n.high-e),n.grace=t.grounded?.095:Cs(0,n.grace-e);let i=n.room.pads.find(r=>mr(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:8.6,n.stuck=0,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function cd(n,e){let t=n.p,i=t.y;t.y+=t.vy*e-11*e*e,t.vy-=22*e;let s=Wt(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=s||t.grounded&&i-s<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",Ih(.42,-t.vy*.03))),t.y=s,t.vy=0,t.grounded=!0):t.grounded=!1;for(let r of n.room.prizes)r.wait=Cs(0,r.wait-e),!r.wait&&mr(t.x-r.x,t.z-r.z)<1.1&&To(t.y-r.y)<1.3&&(r.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(r,null,15,r.y+.89,16761397))}function Wa(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let l of s.prizes){let c=mr(l.x-t.x,l.z-t.z),u=To(c-8.4)+mr(l.x-i.x,l.z-i.z)*.23+To(l.x)*.47+(l.z>0?4:0);c>3&&u<r&&(r=u,o={x:l.x,z:l.z,y:l.y})}else for(let l=0;l<72;l++){let c=l<24?4:l<48?6.3:8.1,u=l*ad/12,h=t.x+Math.cos(u)*c,f=t.z+od(u)*c;if(To(h)>s.x-.42||To(f)>s.z-.42||Wt(s,h,f,.53))continue;let d=an(s,{x:h,z:f},t),x=mr(h-i.x,f-i.z)+2*(c-4)+(d?.block.solid?36:0);x<r&&(r=x,o={x:h,z:f,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=[],n.queued=[]);let a=i.obscured>1.9?Ih(1.55,Cs(.81,mr(o.x-i.x,o.z-i.z)/4.35)):.81;i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:a,retreat:e},n.audio("launch")}function Ph(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=Ih(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=od(o*ad)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,n.audio("land",.48),n.burst(t,null,14,t.y+.12,n.data.color))}var{sin:hd,cos:ud,tan:O0,abs:Lh,min:B0}=Math,fd=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function dd(n,e,t){let{room:i,p:s,boss:r,gun:o}=n,a=new Map,l=r.x-s.x,c=r.z-s.z,u=0,h=0,f;for(let[d,x]of o?fd:[fd[0]]){let y=s.a+d,p=O0(s.pitch+x),m=hd(y),S=-ud(y),R=l*ud(y)+c*hd(y),M=l*m+c*S,E=s.y-r.y+M*p,v=Va(i,s,m,S,48,0,p),g;if(e)g=Math.hypot(e.x-s.x,e.z-s.z);else if(M>.02&&Lh(R)<.49+M*.012&&E<.81&&E>-.85&&(!v||M<v.range))u++,E>.28&&h++,g=M;else if(v){g=v.range;let _=v.block;a.set(_,1+(a.get(_)||0))}else{let _=(i.x+.36-s.x*Math.sign(m))/(Lh(m)||1e-4),L=(i.z+.36-s.z*Math.sign(S))/(Lh(S)||1e-4);g=B0(_,L,p>0?(7.35-s.y)/p:p<0?(-.84-s.y)/p:48),f={x:s.x+m*g,z:s.z+S*g,y:s.y+.865+p*g}}n.traces.push({x:s.x+m*g,z:s.z+S*g,y:s.y+.865+p*g,color:t?15759615:o?16758592:6551039,bolt:t})}return{landed:u,crit:h>u/2,hits:a,wall:f}}var z0={gal:{stamp:[`That includes
working from home.`,`Who approved
that dodge?`],soda:[`Free refills.
Mandatory refills.`,`I approve my own
expense reports.`],saucers:[`They came for Earth.
I sent them to Elad.`,`Even the aliens
asked to work remote.`],burst:[`You\u2019re on mute.
I checked.`,`Can you all
see my scope?`],sweep:[`Forwarding you
to HR.`,`I\u2019ll just send
the recording.`]},elad:{ruler:[`See? You felt
the edge.`,"Nice try, NASA."],discs:[`It\u2019s a double-sided
planet.`,`Those were my
only two copies.`],refund:[`Who turned
gravity on?!`,`That\u2019s a return
flight. Explain it.`]},michael:{clinch:[`That\u2019s one way
to cut weight.`,`Stand still.
I\u2019m on zero carbs.`],bread:[`Enjoy your
cheat day.`,`Even the crumbs
count.`]},sean:{hatch:[`That\u2019s coming
out of your budget.`,`I paid $50K
for that egg.`],prompt:["Billed per hit.",`It charges for
misses too.`]},daniel:{riff:[`That was just
the soundcheck.`,`You\u2019re not ready
for my B-side.`],fill:[`That\u2019s called
a breakdown.`,"You\u2019re rushing."],solo:[`I can go on
for hours.`,`Who unplugged
my toaster?`],encore:[`How do you like
your toast?`,"Tough crowd."]},yehuda:{papers:["That was just\\nthe cover letter.","You missed a page.\\nAll 613 of them."],signed:["The cow signed it?!\\nWho witnessed it?","The cow signed it?!\\nWho witnessed it?"],scan:[`State the cow\u2019s
maiden name.`,`Where was this
steak last Shabbat?`],cross:[`Two signatures.
Both from the cow.`,`I see a gap in
the marinade.`],steak:[`Now show me
the cow\u2019s ID.`,`Who inspected
the inspector?`]},tal:{carpet:[`That carpet is
handwoven.`,`Economy\u2019s
the other way.`],fizz:["That was a \u201996.",`I have a guy
for the stains.`]},yaron:{rally:["Loser pays for Lux.",`Can I review that
with VAR?`],serve:[`Eleven\u2013zero.
You owe me Lux.`,`That was
a practice ball.`],smash:["That\u2019s table tennis.",`The lighting
is terrible here.`]},yariv:{sync:[`I can see your
calendar is free.`,`Who gave you
decline rights?`],replyAll:[`Please stop
replying all.`,`I said REPLY
TO ME ONLY.`]}};function Li(n,e,t){let i=z0[n.data.id]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&e!=="signed"&&n.time<n.talkAfter||(n.said.add(e),n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:k0,max:AS,hypot:pd}=Math,Xa=n=>n==="fill"||n==="encore",G0=n=>n==="riff"||n==="solo",Dh=n=>Xa(n)||G0(n);function md(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function gd(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,Xa(e.move)?(e.wind=e.delay=1.08,md(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function xd(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,Xa(e.move)){let l=n.zones[0],c=e.beatIndex===3;if(n.zones=[],l.life=l.ttl=.36,l.impact=!0,n.fx.push(l),n.burst(l,null,12,.14,c?16751679:15352575),n.audio(c?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=c?.064:.027,t.y<=l.y+.45&&pd(t.x-l.x,t.z-l.z)<l.r&&n.damage(c?19:12),n.result)return;if(!c){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,md(n);return}if(e.move==="encore")for(let u=0;u<6;u++)n.launch(e,e.aim+(u-2.5)*.355,3,3.56);Li(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=l=>{e.pulse=.31,e.beatIndex=l,n.audio("riff",.78,[1,.84,1.12,.75][l]),n.launch(e,e.aim+r[l]*e.turn,"chord"+l%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,l%2?4718591:16715635)};a(0);for(let l=1;l<s;l++)n.later(o*l,()=>a(l));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(k0(1.74,pd(t.x-e.x,t.z-e.z)/4.57+.27),()=>Li(n,e.move,n.hp<e.priorHP))}function _d(n,e){return(n.wind||n.recover)&&Xa(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function yd(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:ts,max:gr,abs:Di,sin:wo,cos:Ao,hypot:V0,atan2:CS,exp:H0,PI:W0}=Math,xr=(n,e,t)=>gr(e,ts(t,n)),$n=(n,e)=>V0(n,e),X0={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]]};function q0(n){let{p:e,boss:t}=n,[i,s,r,o]=X0[t.type],a=t.type==="michael",l=t.enraged,c=o[t.cycle%o.length],u=s*(l?1.12:1),h=gr(.36,t.cd-.13),f=ts(4.35,u*h*($n(e.x-t.x,e.z-t.z)>6?1.52:1.02)),d=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),x=t.x-e.x,y=t.z-e.z,p=gr(.1,$n(x,y)),m=-x/p,S=-y/p,R=p<2.55,M=Di(t.x)>n.room.x-1.5||Di(t.z)>n.room.z-1.5,E=m*n.pvz-S*n.pvx,v=xr(E*.32,-.72,.72),g=a?v+c*.68:c*r*(l?1.15:1)-v*.37,_=xr(p-d,-f,f),L=m*_-S*g,P=S*_+m*g,T=1/0,C;for(let k=0;k<=3;k++)for(let F=0;F<(k?24:1);F++){let V=F*W0/12,z=t.x+Ao(V)*f*k/3,q=t.z+wo(V)*f*k/3;if(Di(z)>n.room.x-.21||Di(q)>n.room.z-.21||an(n.room,t,{x:z,z:q},.405,.02,.02))continue;let oe=ts(n.room.x-Di(z),n.room.z-Di(q)),fe=$n(z-e.x,q-e.z);if(fe<ts(p,2.33)-.001)continue;let j=$n(z-t.x-L,q-t.z-P)*.84+Di(fe-d)*(R?1.5:.66)+gr(0,1.14-oe)**2*2.3-oe*(M?.37:.07)+(an(n.room,{x:z,z:q},e,.14)?4.6:0)+(fe<2.48?(2.48-fe)*4:0);j<T&&(T=j,C={x:z,z:q})}let A=C||t,U=$n(A.x-t.x,A.z-t.z),B=ts(h,gr(.37,U*1.44/u));t.route={x:t.x,z:t.z,dx:A.x-t.x,dz:A.z-t.z,seconds:B,time:0,travel:U},U>.1&&(t.turn=-S*(A.x-t.x)+m*(A.z-t.z)>0?1:-1)}function vd(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||q0(n);let s=t.route;s.time+=e;let r=ts(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,l=s.z+s.dz*o,c=a-t.x,u=l-t.z,h=$n(c,u);if(h<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(an(n.room,t,i,.12)||$n(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if($n(a-i.x,l-i.z)<2.05&&$n(a-i.x,l-i.z)<$n(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let f=ts(h,e*4.25);t.x+=c*f/h,t.z+=u*f/h,t.speed=f/e,t.stride+=f*.79;let d=c*Ao(i.a)+u*wo(i.a);Di(d)>h*.23&&(t.dir=d<0?-1:1)}function Sd(n,e,t,i){let s=1-H0(-i*6);n.pvx+=(xr((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(xr((n.p.z-t)/i,-3,3)-n.pvz)*s}function Md(n,e){let{boss:t,p:i}=n;t.rush=gr(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=xr(t.fromX+wo(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=xr(t.fromZ-Ao(t.aim)*r,-n.room.z+.21,n.room.z-.21),l=an(n.room,t,{x:o,z:a},.41,.02,.02);if(l){Pi(n,l.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=ts(4,t.echo.length)),t.x=o,t.z=a;let c=$n(i.x-t.x,i.z-t.z);if(c<1.92||!t.rush){if(Di((i.x-t.x)*Ao(t.aim)+(i.z-t.z)*wo(t.aim))<t.path.w*.5&&c<2.3&&i.y<t.y+1.32){let h=n.hp;n.damage(23),n.hp<h&&(n.knockX=wo(t.aim)*9.3,n.knockZ=-Ao(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:Qt,cos:Ni,hypot:Eo,min:qa,max:Y0,PI:Is,tan:Z0}=Math,Za=(n,e,t)=>Y0(e,qa(n,t)),Ya=(n,e)=>Za(n,-e-.13,e+.13),Ps=(n,e,t)=>n+(e-n)*t,bd=.865;function Td(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*Ni(i)+.17*Qt(i),o=t.z-.34*Qt(i)-.17*Ni(i),a=e?s*(e===1?1.22:-1.14):0,l=Ya(t.target.x+Ni(i)*a,n.room.x),c=Ya(t.target.z+Qt(i)*a,n.room.z),u=Eo(l-r,c-o),h=s*qa(1.18,.27*u);t.release=.27,n.shots.push({disc:!0,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:l,tz:c,age:0,trail:[],a:i,bend:h,yaw:i,bank:.66,side:s,travel:Za(u/(t.enraged?5.65:4.85),.65,1.36)}),n.audio("orbit",.66,1.17+.1*e)}function Ja(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*Qt(e.a)-o*Ni(e.a),l=r*Ni(e.a)+o*Qt(e.a),c=e.y+bd+a*Z0(e.pitch)-s.y,u=n.gun?.66:.49;a>.18&&a<i&&Eo(l,c*1.32)<u&&!an(n.room,e,s,0,e.y+bd,s.y)&&(t=s,i=a)}return t}function Ka(n,e){let t=n.boss;e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=Za(Eo(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function J0(n,e){if(n.shield||n.rush)return Ka(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=Qt(e.yaw),i=-Ni(e.yaw);return n.damage(19),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function wd(n,e,t){let i=n.boss,s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let l=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let u=qa(1,l),h=Qt(u*Is)*e.side*.4;if(e.x=Ps(e.sx,i.x,u)+Ni(e.a)*h,e.z=Ps(e.sz,i.z,u)+Qt(e.a)*h,e.y=Ps(e.sy,1.1+i.y,u)+Qt(u*Is)*.44,u>=1)return n.hurt(86,!0),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(Li(n,"refund",!0),i.exposed=.8,n.pop("FACT CHECKED!   \u221286",.83)),!1}else{let u=qa(1,l),h=Za((l-1)/1.25,0,1),f=e.bend*(Qt(Is*u)-1.48*Qt(Is*h)),d=Qt(Is*h)*1.1*(1-h);if(e.x=Ya(Ps(Ps(e.sx,e.tx,u),i.x,h*h)+Ni(e.a)*f+Qt(e.a)*d,n.room.x),e.z=Ya(Ps(Ps(e.sz,e.tz,u),i.z,h*h)+Qt(e.a)*f-Ni(e.a)*d,n.room.z),e.y=e.base+e.rise*u*(1-h)+.94+.18*Qt(Is*u)+.33*Qt(Is*h),h===1)return!1}let c=an(n.room,{x:r,z:o},e,.19,a,e.y);if(c&&(Pi(n,c.block,3,e),!e.reflected||c.block.solid))return!1;if(Eo(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*Qt(e.age*8)+.06*Qt(e.age*23),!e.reflected){let u=Eo(s.x-e.x,s.z-e.z);if(!e.near&&u<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),u<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return J0(n,e)}return!0}var{sin:Ls,cos:$a,hypot:Nh,abs:Ad,min:Ed,max:OS,PI:Rd}=Math;function ja(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch||r.paper)||r.back||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,l=o*Ls(e.a)-a*$a(e.a);if(l<.15||l>=s)continue;let c=o*$a(e.a)+a*Ls(e.a),u=e.y+.865+Math.tan(e.pitch)*l-r.y;Nh(c,u*.74)>(n.gun?.65:.41)||an(t,e,r,0,e.y+.865,r.y)||(s=l,i=r)}return i}function Uh(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,n.burst(e,null,8,e.y,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,n.pop(e.paper?"SIGNED BY THE COW!":e.ball?"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.65)}function K0(n,e,t,i){if(n.result||n.cutIn)return!n.result;if(e.disc)return wd(n,e,t);let{room:s,p:r,boss:o}=n;e.age+=t;let a={x:e.x,z:e.z,y:e.y},l=(e.base||0)+(e.lift||0)*Ed(1,e.age/(e.travel||1));if(e.back||(e.y+=l-(e.lastY??e.base??0)),e.lastY=l,e.back){let h=Nh(o.x-e.x,o.z-e.z);if(h<.44)return n.burst(e,null,12,e.y,5434623),n.hurt(e.paper?72:e.ball?54:38,!0),e.paper&&Li(n,"signed",!0),n.audio("blam",.49,1.34),n.shake=.041,o.exposed=.48,!1;e.vx=(o.x-e.x)*9/h,e.vz=(o.z-e.z)*9/h,e.y+=t*(o.y+1.16-e.y)*6}else if(e.paper)e.y=l+.86+.23*Ls(Rd*Ed(1,e.age/e.travel))+.045*$a(e.age*14+e.copy);else if(e.ball)e.y=l+.28+.68*Ad(Ls(e.age*5.1+1.1));else if(e.hatch)e.y=l+.75+.22*Ls(Rd*e.age/e.hatch);else if(e.gold)e.y=l+.71+.18*Ls(e.age*6+e.phase);else if(e.swing){let h=e.age*.75;e.vx=Ls(e.bearing+h*e.swing)*e.speed,e.vz=-$a(e.bearing+h*e.swing)*e.speed}e.x+=e.vx*t,e.z+=e.vz*t;let c=an(s,a,e,e.wave?.34:.08,a.y,e.y);if(c&&(Pi(n,c.block,e.wave||e.back?3:1,e),!e.back||c.block.solid))return!1;for(let h of["x","z"]){let f=s[h]+.29;if(!(Ad(e[h])<=f))if(e.bounce>0)e.bounce--,e["v"+h]*=-1,e[h]=Math.sign(e[h])*f,n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918);else return e.tracer&&n.burst(e,null,4,e.y,16757018),!1}if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;let u=Nh(e.x-r.x,e.z-r.z);if(!e.back&&e.y+.145>r.y&&e.y<r.y+1.79&&u<(e.wave?.61:.34)){if(n.rush&&(e.ball||e.hatch||e.paper))return Uh(n,e),n.perfect(),!0;let h=n.hp;return n.damage(e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),e.paper&&n.hp<h&&(n.denied=.57,n.paperStamp=!0,n.audio("royal",.7,1.14),n.burst(e,null,8,e.y,16766546)),!1}return e.age<4.8&&!n.result}function Cd(n,e){let t=[];if(n.shots=n.shots.filter(i=>K0(n,i,e,t)),n.result){n.shots=[];return}for(let i of t){let s=Math.atan2(n.p.x-i.x,i.z-n.p.z);n.audio("chirp",.16,1.4),n.launch(i,s,"gag0",3.36)}}var{min:ns,max:wt,abs:Qa,PI:Ro,sin:En,cos:Rn,hypot:Fh,floor:KS,atan2:Co,round:$0,random:Ds}=Math,Pn=(n,e)=>Co(e.x-n.x,n.z-e.z),Oh=n=>Co(En(n),Rn(n)),Gn=(n,e)=>Fh(n.x-e.x,n.z-e.z),Ns=(n,e,t)=>wt(e,ns(t,n)),Ui=(n,e,t)=>({x:n.x+En(e)*t,z:n.z-Rn(e)*t});function Bh(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return Gn(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return Qa(t*Rn(n.a)+i*En(n.a))<n.w*.5&&Qa(t*En(n.a)-i*Rn(n.a))<n.d*.5}var el=class{constructor(e,t){let i=Qi[e],s=880+e*62;if(!i)throw Error("Unknown arena");Object.assign(this,{level:e,events:t,data:i,room:Qf(i.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,hp:100,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,rush:0,dash:0,charge:0,parries:0,gun:0,cap:24,ammo:24,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],zones:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0},boss:{type:i.id,x:0,y:0,z:-.48,hp:s,max:s,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65,cycle:0,wind:0,rush:0,recover:0,enraged:!1,turn:1,route:null,flinch:0,flinchLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}})}audio(...e){this.events.play(...e)}later(e,t){this.queued.push({t:e,fn:t})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){for(let o=0;o<i;o++){let a=Ds()*Ro*2,l=.5+Ds()*1.5,c=(t?.54:.17)+Ds()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:En(a)*l,vz:Rn(a)*l,vy:Ds()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:c,ttl:c})}}word(e,t,i=.77){let s=Pn(this.p,e),r=.47;this.fx.push({...Ui(e,s+Ro*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time,this.slow=e?1.04:.63,this.queued=[],this.shots=[],this.zones=[],this.boss.wind=0,this.popTime=0,this.jesse&&nd(this.jesse),this.audio(e?"blam":"hurt",1,.8),e?(this.burst(this.boss,this.data.icon,22,this.boss.y+1.03),this.burst(this.boss,null,28),this.hitstop=.064,this.shake=.073):this.ouch=.6}hurt(e,t=!1){if(this.result)return;let i=this.boss;i.hp=wt(0,i.hp-e),i.hit=.089,this.hit=.105,this.streak++,this.streakTime=1.37,this.bestStreak=wt(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=wt(this.shake,.04),this.hitstop=wt(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let s=Pn(i,this.p),r=Ui(i,s,.25),o=Ns(this.p.y+.865+Math.tan(this.p.pitch)*Gn(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...r,y:o,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),this.burst({x:i.x+.26*(Ds()-.5),z:i.z},null,3,i.y+.65+.48*Ds()),!i.hp)return this.finish(!0);!i.enraged&&i.hp<=i.max*.5&&(i.enraged=!0,i.takeOff=!0,this.talk=0,this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85),this.burst(i,this.data.icon,7))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=wt(.54,this.protection),this.data.id==="yariv"&&td(this))}perfect(){this.focus||this.result||(this.perfects++,this.focus=.49,this.dash=.43,this.hitstop=.047,this.ammo=this.cap,this.reload=0,this.boss.exposed=wt(this.boss.exposed,1.02),this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95))}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}this.enemyBearing=Pn(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-En(this.enemyBearing)*2.34,this.knockZ=Rn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=wt(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),this.hp||this.finish(!1)}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=2.25,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y);if(e.length&&this.hurt(ns(65,e.length*12),!0),!this.result){this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&Ka(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=1.04,this.audio("rack",.78,1.07))}swap(){this.result||this.cutIn||(this.swapAt=this.time,this.gun=1-this.gun,this.fire=wt(this.fire,.19),this.audio("toast",.48,1.3),this.pop(this.gun?"PANINI  \u2022  GET CLOSE":"CC-9000  \u2022  FULL AUTO"))}onTarget(){let{p:e,boss:t}=this,i=Gn(e,t),s=e.y-t.y+Math.tan(e.pitch)*i,r=Rs(this);return r&&r.range<i?!1:Qa(Oh(Pn(e,t)-e.a))<Co(this.gun?.79:.49,i)+.012&&s<.81&&s>-.85}look(e){this.p.a+=e.mx||0,this.p.pitch=Ns(this.p.pitch-(e.my||0),-1.27,1.17),e.mx=e.my=0}trigger(e){this.result||this.cutIn||(e&&this.look(e),this.introTime=0,this.press=.145,this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,boss:t,gun:i}=this,s=Gn(e,t),r=Ja(this),o=ja(this),a=i?3:1;if(this.ammo<a)return this.refill();this.press=0,this.ammo-=a,this.rounds++,this.shotAt=this.time;let l=this.streak%8===7;l&&(this.bolt=.276,this.audio("blam",.47,1.49)),this.recoil=1,this.shake=i?.045:.014,this.fire=(i?.445:.129)*(this.boost?.63:1);let{landed:c,crit:u,hits:h,wall:f}=dd(this,r||o,l);this.audio(i?"toast":"pew",i?.7:.39,.98+Ds()*.075);for(let[d,x]of h){let y=d.solid?{...Ui(e,e.a,wt(0,(Rs(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(Rs(this)?.range??1)}:Ui(d,Pn(d,e),d.r+.13);if(Pi(this,d,l?3:x,y),this.result)return}if(r)Ka(this,r);else if(o)Uh(this,o);else if(c){let d=i?c*(s<3.05?8:s<4.6?6:5):9;t.exposed?d*=1.65:t.recover>.05&&(d*=1.32),d*=this.high?2:e.grounded?1:1.5;let x=$0(d*(u?1.4:1))+(l?24:0);this.hurt(x,u||l),!this.result&&!this.cutIn&&(this.streak%8===7&&this.audio("clink",.38,1.72),l&&(this.burst(t,null,13,t.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop("8 HITS   \u2022   POWER SHOT",.6))),!this.shield&&this.charge<10&&(this.charge=ns(10,this.charge+a*.5),this.charge===10&&this.audio("upgrade",.28,1.4))}!c&&!r&&!o&&(this.streak=0),f&&!c&&this.burst(f,null,3,f.y,i?16747048:4386559),this.ammo<a&&this.refill()}windup(){let{p:e,boss:t,data:i}=this,s=Pn(t,e),r=t.cycle++,o=t.enraged,a=i.moves[r%4];if(this.talk=0,t.delegate=null,t.route=null,t.reserve?a=r%2?"sweep":"burst":i.id==="gal"&&r%8===5&&(a="soda"),i.id==="yariv"&&(a==="handover"||o&&r%2===0)){let u=Qi[(r+(o?2:0))%8];a=u.moves[0],t.delegate=u.id,this.pop(u.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(t.move=a,t.label=id[a],t.wind=t.delay=(o?.87:1.12)+(this.level===0?.19:0),t.reserve&&(t.wind=t.delay=o?.78:1.01),t.aim=s,t.target={x:e.x,z:e.z,y:Wt(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,Dh(a)){gd(this);return}let l=(u,h,f)=>this.zones.push({y:t.target.y,x:Ns(u,-this.room.x,this.room.x),z:Ns(h,-this.room.z,this.room.z),r:f,id:a}),c=(u,h,f=0)=>this.zones.push({y:t.target.y,x:e.x+Rn(u)*f,z:e.z+En(u)*f,w:h,d:43,a:u,id:a});switch(a){case"stamp":case"sync":case"hatch":case"replyAll":if(l(e.x,e.z,a==="stamp"?1.86:1.5),o||a!=="stamp")for(let u of[-1,1]){let h=Ui(e,s+(a==="replyAll"?1.57:.71)*u,2.52);l(h.x,h.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":c(s,a==="carpet"?2.52:1.53);break;case"cross":c(s,1.24),c(s+1.57,1.24);break}this.audio("rack",.43,o?1.56:1.34),this.audio("warn",.1,o?1.2:1)}launch(e,t,i,s=3.55,r={}){let o=e.y??this.boss.y,a=this.boss.target,l=a?Gn(a,e):0;s*=Ns(1+(l-5)*.103,1,2.42),this.shots.push({x:e.x,z:e.z,icon:i,vx:En(t)*s,vz:-Rn(t)*s,age:0,damage:13,bounce:0,...r,y:o+(r.y??.78),base:o,lift:(a?.y??0)-o,travel:wt(.125,l/s)})}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged;if(Dh(s)){xd(this);return}let a=this.hp,l=i.length?.14:ns(1.42,Gn(t,t.target)/3.65+.14);t.reserve&&(l=.78),["clinch","smash","upgrade"].includes(s)&&(l=.51),this.later(l,()=>Li(this,s,this.hp<a)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-this.level*.022,t.route=null;let c=(f,d,x=.29,y=3.6,p={},m=0)=>{for(let S=0;S<f;S++)this.launch(t,r+m+(S-(f-1)/2)*x,d,y,p)},u=(f,d,x)=>{x(0);for(let y=1;y<f;y++)this.later(d*y,()=>x(y))},h=!t.perch&&["clinch","upgrade","smash"].includes(s);if(h)t.path=i[0],t.rush=.49,t.drive=Gn(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let f of i)f.life=f.ttl=s==="stamp"?.8:.44,f.impact=!0,this.fx.push(f),f.r&&this.burst(f,this.data.icon,8,.24);if(i.some(f=>Bh(f,e))){let f=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<f&&(this.denied=.57,this.paperStamp=!1,this.hitstop=.05)}if(this.result)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,h?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&c(2,"gag3",.95,2.96);break;case"saucers":for(let f of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+f*.54,"gag3",3.41,{swing:-.64*f,bearing:r+f*.54,speed:3.41});break;case"soda":u(5,.14,f=>c(1,4,0,3.91,{},(f-2)*t.turn*.17));break;case"ruler":case"discs":case"return":{let f=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(f-1)*.32,t.cd+=.28*(f-1),u(f,.34,d=>Td(this,d));break}case"burst":case"sweep":{let f=s==="burst"?3:5;t.recover=f*.135+.38,t.cd+=.19;let d=Ui(Ui(t,r,.17),r-Ro/2,.54);u(f,.135,x=>{let y=Ui(t.target,r+Ro/2,(x-(f-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(d,Pn(d,y),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(x%2))});break}case"bread":c(3,"gag5",.53,3.4),this.later(.32,()=>{t.strike=.21,c(o?4:2,11,.48,4.15),this.audio("blam",.41,1.25)});break;case"combo":t.recover=1.17,u(3,.32,f=>{t.strike=.22,this.audio("blam",.3,.95+.21*f);let d=Ui(t,r+Ro*.5,f%2?.4:-.4);this.launch(d,Pn(d,t.target),11,4.16+f*.62,{damage:f===2?21:12})});break;case"hatch":for(let f of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.launch(f,Pn(f,e),"gag0",2.87)});this.launch(t,r,2,2.86,{hatch:.93});break;case"eggs":case"prompt":c(5,2,.39,3.26,{hatch:s==="eggs"?1.07:.78}),this.audio("chirp",.33,1.22);break;case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>c(3,5,.69,3.38,{freeze:!0}));break;case"papers":{let f={x:t.x+.37*Rn(r)+.18*En(r),z:t.z+.37*En(r)-.18*Rn(r),y:t.y},d=Pn(f,t.target),x=wt(2,Gn(f,t.target)),y=o?[0,1,-1,2,-2]:[0,1,-1];t.recover=o?1.16:.94,u(y.length,.145,p=>{let m=y[p]*t.turn;t.strike=.12,this.audio("rack",.38,1.22+p*.135),p||this.audio("royal",.39,1.32),this.launch(f,d+Co(m*1.66,x),"certificate",o?4.05:3.57,{paper:!0,copy:m,y:.91,damage:15})});break}case"steak":t.recover=.99,u(3,.26,f=>{this.audio("scan",.22,1+.18*f),t.strike=.22,c(3,f===2?"gag6":5,.48,3.94,{freeze:!0},.17*f*t.turn)});break;case"carpet":this.audio("bottle",.83),c(2,"gag4",1.19,3.27);break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,u(6,.127,f=>{t.strike=.24,this.audio("bottle",.38,1.74-f*.12),c(2,9,.82,4.6-f*.12,{gold:!0,phase:f},t.turn*(f-2.5)*.207)});break;case"serve":case"rally":{let f=s==="serve"?2:3;t.recover=.42*f+.24,u(f,.375,d=>{t.strike=.265,this.audio("ping",.54,1+d*.12),c(d===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0},d?.21*t.turn:0)});break}case"sync":c(5,"meeting",.54,3.75,{bounce:1}),this.audio("call");break;case"replyAll":u(3,.31,f=>{this.audio("chirp",.2,1.08+.2*f),c(5,"envelope",.33,3.9,{},.23*f*t.turn)});break}}think(e){let t=this.boss;if(t.takeOff&&t.summon>0){t.summon=wt(0,t.summon-e),t.flight&&Ph(this,e);return}t.takeOff&&(t.takeOff=!1,Wa(this,!0));let i=!t.flight&&!t.perch&&an(this.room,t,this.p)?.block.solid;if(t.obscured=i?(t.obscured||0)+e:0,!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.length&&(Gn(this.p,t)>11.75||t.obscured>1.9)&&Wa(this,!1),t.flight){Ph(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.length&&(t.perch=!1,Wa(this,!1),t.flight))){if(t.wind>0){t.wind=wt(0,t.wind-e),t.wind||this.attack();return}if(t.rush>0){Md(this,e);return}if(t.change>0){let s=t.change;t.change=wt(0,t.change-e),s>.49&&t.change<=.49&&(t.reserve=!t.reserve,t.week++,this.burst(t,null,21,.88,t.reserve?15986061:5308415),this.audio("rack",.92,t.reserve?.83:1.25),this.pop(t.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15));return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0){this.windup();return}t.perch||vd(this,e)}}projectiles(e){Cd(this,e)}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=wt(0,this.introTime-e);return}if(this.result||this.look(t),this.hitstop>0){this.hitstop=wt(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=wt(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.time+=e,this.streakTime=wt(0,this.streakTime-e),this.streakTime||(this.streak=0);for(let h of["protection","dash","fire","shield","stuck","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[h]=wt(0,this[h]-e);for(let h of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock"])s[h]=wt(0,s[h]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(h=>(h.ttl-=e,h.vy!==void 0&&(h.y+=h.vy*e,h.x+=(h.vx||0)*e,h.z+=(h.vz||0)*e,h.word||(h.vy-=e*5)),h.ttl>0)),this.result){this.jesse&&Ch(this,e),s.flight&&(s.y=wt(Wt(this.room,s.x,s.z,0,s.y),s.y-7.5*e)),this.result==="win"&&!this.landed&&this.slow<=.495&&(this.landed=!0,this.burst(s,null,19,s.y+.23),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=wt(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=Ns(t.x,-1,1),o=Ns(t.y,-1,1),a=i.x,l=i.z;i.a+=e*(t.turn||0)*2.5,ld(this,e),t.doDash&&!this.dash&&(this.dash=1.12,this.rush=.235,this.stuck=0,this.audio("dash"),this.dir=i.a+Co(r||(o?0:1),o)),t.doDash=!1,this.walk+=(ns(1,Fh(r,o))-this.walk)*ns(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let c=e*(this.stuck?.85:i.grounded?4.64:5.22)/wt(1,Fh(r,o));this.rush?Mo(this,i,e*(9.9+9.35*this.rush/.235)*En(this.dir),-e*(9.9+9.35*this.rush/.235)*Rn(this.dir)):Mo(this,i,(Rn(i.a)*r+En(i.a)*o)*c,(En(i.a)*r-Rn(i.a)*o)*c),Mo(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9);let u=1.78-Gn(i,s);if(u>0&&Qa(i.y-s.y)<1.55){let h=Pn(s,i),f=ns(u,e*7.6);Mo(this,i,En(h)*f,-Rn(h)*f),Gn(i,s)<ns(1.775,Gn({x:a,z:l},s))&&(i.x=a,i.z=l)}this.result||this.cutIn||(cd(this,e),ed(this,e),Sd(this,a,l,e),this.queued=this.queued.filter(h=>(h.t-=e)<=0?(h.fn(),!1):!0),this.think(e),!(this.result||this.cutIn||this.hitstop)&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.jesse&&Ch(this,e),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e)))}};function _r(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.arc(0,0,.96,0,Math.PI*2),n.fillStyle="#ce115bc9",n.fill(),n.strokeStyle="#ffebfd",n.lineWidth=.065,n.stroke(),n.fillStyle="#fff";for(let s of[-1,1])n.beginPath(),n.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI),n.fill(),n.beginPath(),n.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI),n.fill();n.beginPath(),n.moveTo(0,-.12),n.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53),n.bezierCurveTo(-.31,.68,-.12,.53,0,.53),n.bezierCurveTo(.12,.53,.31,.68,.44,.53),n.bezierCurveTo(.62,.36,.26,-.12,0,-.12),n.fill(),n.restore()}var{sin:zh,cos:j0,PI:Fi,min:Id,max:Q0,hypot:eM}=Math;function Pd(n,e,t){let i=e.getContext("2d"),{p:s,room:r,boss:o}=n,a=81/Q0(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,Fi*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(a,a),i.strokeStyle="#ddddee",i.lineWidth=2/a,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let l of r.terrain)i.fillStyle=l.style==="post"?"#bbcbdd":l.style==="ramp"?"#87accd":"#5c668d",i.fillRect(l.x-l.rx,l.z-l.rz,2*l.rx,2*l.rz);for(let l of[...r.pads,...r.prizes])l.wait||(i.fillStyle=l.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(l.x,l.z,5.25/a,0,2*Fi),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-Fi/2+s.a-t,-Fi/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*zh(14*n.time))+")";for(let l of n.zones)i.save(),i.translate(l.x,l.z),l.r?(i.beginPath(),i.arc(0,0,l.r,0,Fi*2),i.fill()):(i.rotate(l.a),i.fillRect(-l.w/2,-l.d/2,l.w,l.d)),i.restore();for(let l of r.blocks)l.hp?(i.fillStyle="#adc2d3",i.fillRect(l.x-l.r,l.z-l.r,2*l.r,2*l.r)):l.drop&&(i.fillStyle=l.loot?"#51fbff":"#67ff80",i.fillRect(l.x-.21,l.z-.56,.42,1.12),i.fillRect(l.x-.56,l.z-.21,1.12,.42));for(let l of n.shots)i.fillStyle=l.back||l.reflected?"#67fff5":"#ffb330",i.beginPath(),i.arc(l.x,l.z,(l.disc?7:4.7)/a,0,2*Fi),i.fill();if(n.jesse){let{x:l,z:c,mark:u}=n.jesse;u&&(i.beginPath(),i.arc(u.x,u.z,u.r,0,2*Fi),i.fillStyle="#f73590aa",i.fill(),i.strokeStyle="#ff98da",i.lineWidth=2/a,i.stroke()),i.save(),i.translate(l,c),i.rotate(s.a),_r(i,0,0,10.5/a),i.restore()}o.hp&&(i.save(),i.translate(o.x,o.z),i.rotate(s.a+Fi/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/a,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore()),i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/a,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function Ld(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?Id(1,n.slow*2):n.focus?n.focus/.49:zh(n.rush/.235*Fi);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,l=(.56+a*.5)*Id(480/(.001+Math.abs(j0((o+1)*2.4))),270/(.001+Math.abs(zh((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(l,0),t.lineTo(l+270,2+o%7),t.lineTo(l+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function eg(n,e){for(let t of[-1,1]){let i=(e-(t>0?.072:0))/.52;if(i<0||i>=1)continue;n.save(),n.globalAlpha=.88*Math.min(1,(1-i)*2.7),n.translate(640+t*320,346+t*38+i*i*74),n.scale(1280/innerWidth,720/innerHeight);let s=Math.min(innerWidth,innerHeight)*(.075+.04*(1-i)**7);n.rotate(t*.32),_r(n,0,0,s),n.fillStyle="#ff8ac0";for(let r=0;r<3;r++)n.save(),n.translate((r-1)*s*(1+1.19*i),-s*(1.29+i*1.5+r%2*.47)),n.scale(s*.25,s*.25),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59),n.bezierCurveTo(.54,-1.56,2,-.27,0,1),n.fill(),n.restore();n.restore()}}function Dd(n,e,t){if(t.hidden=!n.denied,n.denied){let c=n.paperStamp?"\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3":"DENIED";t.textContent!==c&&(t.textContent=c,t.lang=n.paperStamp?"he":"en");let u=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*u**8)+")",t.style.opacity=Math.min(.95,3*u)}let i=n.jesse,s=i?.mode==="rest"&&i.hug&&i.t*i.duration<.6;if(e.hidden=!n.impact&&!n.stinger&&!s,e.hidden)return;let r=e.getContext("2d"),o=n.impact/.45,a=1-o;if(r.clearRect(0,0,1280,720),s&&eg(r,i.t*i.duration),n.stinger){let c=n.stinger/.49,u=n.enemyBearing-n.p.a;r.save(),r.translate(640,360),r.rotate(u-1.571),r.globalAlpha=Math.min(1,c*2.7);let h=95+24*c;r.beginPath(),r.arc(0,0,h,-.56,.56),r.lineTo(h+14,0),r.closePath(),r.fillStyle="#e70b36",r.strokeStyle="#480c24",r.lineWidth=4,r.stroke(),r.fill(),r.beginPath(),r.arc(0,0,h-9,-.36,.36),r.strokeStyle="#ff6553",r.lineWidth=4,r.stroke(),r.restore(),r.save(),r.globalAlpha=Math.min(1,2.4*c),r.textAlign="center",r.lineWidth=6,r.strokeStyle="#36061b",r.fillStyle="#ff675f",r.font="italic 38px Impactful";let f=552,d=440+36*(1-c);r.strokeText("\u2212"+n.hitScore,f,d),r.fillText("\u2212"+n.hitScore,f,d),r.restore()}if(!n.impact)return;r.save(),r.translate(640+n.thump*164,353);let l=r.createRadialGradient(0,0,10,0,0,565);l.addColorStop(0,"#fffef5"),l.addColorStop(.6,"#fee08c"),l.addColorStop(1,"#ff5f00"),r.fillStyle=l,r.globalAlpha=.5*o**9,r.fillRect(-840,-520,1680,1040);for(let c=0;c<33;c++){let u=c*2.4,h=170+Math.sin(9*c)*106+a*296;r.save(),r.rotate(u),r.globalAlpha=o*.92,r.fillStyle=c%3?"#fcf5bf":"#53f5ff",r.beginPath(),r.moveTo(h,0),r.lineTo(h+69,-13),r.lineTo(h+35,-3),r.lineTo(h+410,14),r.closePath(),r.fill(),r.restore()}for(let c=0;c<8;c++){r.save(),r.rotate(c*.79),r.globalAlpha=o**.9,r.strokeStyle="#fff6c9",r.lineWidth=2.6,r.beginPath(),r.moveTo(46,0);for(let u=1;u<8;u++){let h=49+u*69,f=Math.sin(u*4+c)*31;r.lineTo(h,f),u%2===1&&(r.lineTo(h+17,f+40),r.lineTo(h+66,f+53),r.moveTo(h,f))}r.stroke(),r.restore()}r.restore()}var hp=0,yu=1,up=2;var ra=1,fp=2,Qr=3,ds=0,wn=1,Yt=2,qs=0,eo=1,Et=2,vu=3,Su=4,dp=5;var Ys=100,pp=101,mp=102,gp=103,xp=104,_p=200,yp=201,vp=202,Sp=203,Mu=204,bu=205,Mp=206,bp=207,Tp=208,wp=209,Ap=210,Ep=211,Rp=212,Cp=213,Ip=214,Ll=0,Dl=1,Nl=2,Br=3,Ul=4,Fl=5,Ol=6,Bl=7,oa=0,Pp=1,Lp=2,Ti=0,Tu=1,wu=2,Au=3,Eu=4,Ru=5,Cu=6,Iu=7;var Pu=300,Wi=301,ps=302,aa=303,la=304,ks=1e3,pi=1001,zl=1002,bt=1003,lc=1004;var Lu=1005;var cn=1006,Dp=1007;var Xi=1008;var Cn=1009,Du=1010,Nu=1011,to=1012,cc=1013,ii=1014,In=1015,si=1016,hc=1017,uc=1018,Zs=1020,Uu=35902,Fu=35899,Ou=1021,Bu=1022,ri=1023,gi=1026,wi=1027,zu=1028,fc=1029,ms=1030,dc=1031;var pc=1033,ca=33776,ha=33777,ua=33778,fa=33779,mc=35840,gc=35841,xc=35842,_c=35843,yc=36196,vc=37492,Sc=37496,Mc=37488,bc=37489,da=37490,Tc=37491,wc=37808,Ac=37809,Ec=37810,Rc=37811,Cc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Nc=37817,Uc=37818,Fc=37819,Oc=37820,Bc=37821,zc=36492,kc=36494,Gc=36495,Vc=36283,Hc=36284,pa=36285,Wc=36286;var Oo=2300,kl=2301,Cl=2302,uu=2303,fu=2400,du=2401,pu=2402;var Np=3200;var ma=0,Up=1,qi="",ln="srgb",Bo="srgb-linear",zo="linear",dt="srgb";var Il=7680;var Fp=519,Op=512,Bp=513,zp=514,ku=515,kp=516,Gp=517,Gu=518,Vu=519,Hu=35044;var Wu="300 es",Hn=2e3,zr=2001;function tg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ng.Float16Array=Float16Array);function ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vp(){let n=kr("canvas");return n.style.display="block",n}var Nd={},Gr=null;function ko(...n){let e="THREE."+n.shift();Gr?Gr("log",e,...n):console.log(e,...n)}function Hp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Hp(n);let e="THREE."+n.shift();if(Gr)Gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Hp(n);let e="THREE."+n.shift();if(Gr)Gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mi(...n){let e=n.join(" ");e in Nd||(Nd[e]=!0,$e(...n))}function Wp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xp={[Ll]:Ll,[Nl]:Ol,[Ul]:Ul,[Br]:Fl,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Fl]:Br},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kh=Math.PI/180,Gl=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function sg(n,e){return(n%e+e)%e}function Gh(n,e,t){return(1-t)*n+t*e}function Xc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==x){let p=l*f+c*d+u*x+h*y;p<0&&(f=-f,d=-d,x=-x,y=-y,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),R=Math.sin(S);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R,l=l*m+f*a,c=c*m+d*a,u=u*m+x*a,h=h*m+y*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+x*a,h=h*m+y*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-a*d,e[t+2]=c*x+u*d+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new G,Ud=new _i,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],y=s[0],p=s[3],m=s[6],S=s[1],R=s[4],M=s[7],E=s[2],v=s[5],g=s[8];return r[0]=o*y+a*S+l*E,r[3]=o*p+a*R+l*v,r[6]=o*m+a*M+l*g,r[1]=c*y+u*S+h*E,r[4]=c*p+u*R+h*v,r[7]=c*m+u*M+h*g,r[2]=f*y+d*S+x*E,r[5]=f*p+d*R+x*v,r[8]=f*m+d*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,x=t*h+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new je,Fd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let n={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bo]:{primaries:e,whitePoint:i,transfer:zo,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var st=rg();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yr===void 0&&(yr=kr("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var ag=0,Xh=new G,xn=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=cn,o=Xi,a=ri,l=Cn,c=n.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Js(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Pu;xn.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,M=(d+1)/2,E=(m+1)/2,v=(u+f)/4,g=(h+y)/4,_=(x+p)/4;return R>M&&R>E?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=v/i,r=g/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=_/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=_/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-x)*(p-x)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,x,y,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,x,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,y=c*h;t[0]=f+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=x*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lg,e,cg)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),is.crossVectors(i,Ln),is.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),is.crossVectors(i,Ln)),is.normalize(),tl.crossVectors(Ln,is),s[0]=is.x,s[4]=tl.x,s[8]=Ln.x,s[1]=is.y,s[5]=tl.y,s[9]=Ln.y,s[2]=is.z,s[6]=tl.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],y=i[6],p=i[10],m=i[14],S=i[3],R=i[7],M=i[11],E=i[15],v=s[0],g=s[4],_=s[8],L=s[12],P=s[1],T=s[5],C=s[9],A=s[13],U=s[2],B=s[6],k=s[10],F=s[14],V=s[3],z=s[7],q=s[11],oe=s[15];return r[0]=o*v+a*P+l*U+c*V,r[4]=o*g+a*T+l*B+c*z,r[8]=o*_+a*C+l*k+c*q,r[12]=o*L+a*A+l*F+c*oe,r[1]=u*v+h*P+f*U+d*V,r[5]=u*g+h*T+f*B+d*z,r[9]=u*_+h*C+f*k+d*q,r[13]=u*L+h*A+f*F+d*oe,r[2]=x*v+y*P+p*U+m*V,r[6]=x*g+y*T+p*B+m*z,r[10]=x*_+y*C+p*k+m*q,r[14]=x*L+y*A+p*F+m*oe,r[3]=S*v+R*P+M*U+E*V,r[7]=S*g+R*T+M*B+E*z,r[11]=S*_+R*C+M*k+E*q,r[15]=S*L+R*A+M*F+E*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],y=e[7],p=e[11],m=e[15],S=l*d-c*f,R=a*d-c*h,M=a*f-l*h,E=o*d-c*u,v=o*f-l*u,g=o*h-a*u;return t*(y*S-p*R+m*M)-i*(x*S-p*E+m*v)+s*(x*R-y*E+m*g)-r*(x*M-y*v+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],y=e[13],p=e[14],m=e[15],S=t*a-i*o,R=t*l-s*o,M=t*c-r*o,E=i*l-s*a,v=i*c-r*a,g=s*c-r*l,_=u*y-h*x,L=u*p-f*x,P=u*m-d*x,T=h*p-f*y,C=h*m-d*y,A=f*m-d*p,U=S*A-R*C+M*T+E*P-v*L+g*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*A-l*C+c*T)*B,e[1]=(s*C-i*A-r*T)*B,e[2]=(y*g-p*v+m*E)*B,e[3]=(f*v-h*g-d*E)*B,e[4]=(l*P-o*A-c*L)*B,e[5]=(t*A-s*P+r*L)*B,e[6]=(p*M-x*g-m*R)*B,e[7]=(u*g-f*M+d*R)*B,e[8]=(o*C-a*P+c*_)*B,e[9]=(i*P-t*C-r*_)*B,e[10]=(x*v-y*M+m*S)*B,e[11]=(h*M-u*v-d*S)*B,e[12]=(a*L-o*T-l*_)*B,e[13]=(t*T-i*L+s*_)*B,e[14]=(y*R-x*E-p*S)*B,e[15]=(u*E-h*R+f*S)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,x=r*h,y=o*u,p=o*h,m=a*h,S=l*c,R=l*u,M=l*h,E=i.x,v=i.y,g=i.z;return s[0]=(1-(y+m))*E,s[1]=(d+M)*E,s[2]=(x-R)*E,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(f+m))*v,s[6]=(p+S)*v,s[7]=0,s[8]=(x+R)*g,s[9]=(p-S)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,u=1/a,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Hn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===Hn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===zr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===Hn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===zr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new G,jn=new Mt,lg=new G(0,0,0),cg=new G(1,1,1),is=new G,tl=new G,Ln=new G,Bd=new Mt,zd=new _i,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,kd=new G,Sr=new _i,Oi=new Mt,nl=new G,Io=new G,ug=new G,fg=new _i,Gd=new G(1,0,0),Vd=new G(0,1,0),Hd=new G(0,0,1),Wd={type:"added"},dg={type:"removed"},Mr={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,Zh=!0,Tn=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new yi,i=new _i,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new je}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=Zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nl.copy(e):nl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Io,nl,this.up):Oi.lookAt(nl,Io,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Oi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh=e}};Tn.DEFAULT_UP=new G(0,1,0);var gt=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Jh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=sg(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Jh(o,r,e+1/3),this.g=Jh(o,r,e),this.b=Jh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=Zp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return st.workingToColorSpace(gn.copy(this),e),Math.round(rt(gn.r*255,0,255))*65536+Math.round(rt(gn.g*255,0,255))*256+Math.round(rt(gn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=ln){st.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Us),Qn.s===0&&(Qn.h=Us.h),Us.s===0&&(Us.h=Qn.h);let i=Gh(Qn.h,Us.h,t),s=Gh(Qn.s,Us.s,t),r=Gh(Qn.l,Us.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qe;qe.NAMES=Zp;var Ho=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new G,Bi=new G,Kh=new G,zi=new G,br=new G,Tr=new G,Xd=new G,$h=new G,jh=new G,Qh=new G,eu=new xt,tu=new xt,nu=new xt,Wr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Bi.subVectors(i,t),Kh.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Bi),l=ei.dot(Kh),c=Bi.dot(Bi),u=Bi.dot(Kh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return eu.setScalar(0),tu.setScalar(0),nu.setScalar(0),eu.fromBufferAttribute(e,t),tu.fromBufferAttribute(e,i),nu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Bi.subVectors(e,t),ei.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ei.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,i),Tr.subVectors(r,i),$h.subVectors(e,i);let l=br.dot($h),c=Tr.dot($h);if(l<=0&&c<=0)return t.copy(i);jh.subVectors(e,s);let u=br.dot(jh),h=Tr.dot(jh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(br,o);Qh.subVectors(e,r);let d=br.dot(Qh),x=Tr.dot(Qh);if(x>=0&&d<=x)return t.copy(r);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Tr,a);let p=u*x-d*h;if(p<=0&&h-u>=0&&d-x>=0)return Xd.subVectors(r,s),a=(h-u)/(h-u+(d-x)),t.copy(s).addScaledVector(Xd,a);let m=1/(p+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(br,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Po),sl.subVectors(this.max,Po),wr.subVectors(e.a,Po),Ar.subVectors(e.b,Po),Er.subVectors(e.c,Po),!iu(mg,wr,Ar,Er,sl)))return!1;ss.subVectors(Ar,wr),rs.subVectors(Er,Ar),Fs.subVectors(wr,Er);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Fs.z,Fs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Fs.z,0,-Fs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Fs.y,Fs.x,0];return iu(t,wr,Ar,Er,sl)?(rl.crossVectors(ss,rs),t=[rl.x,rl.y,rl.z],iu(t,wr,Ar,Er,sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,il=new as,wr=new G,Ar=new G,Er=new G,ss=new G,rs=new G,Fs=new G,Po=new G,sl=new G,rl=new G,Os=new G,mg=[1,0,0,0,1,0,0,0,1];function iu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),u=i.dot(Os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zt=new G,ol=new He,gg=0,Xt=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yp(e,this.array)}};var Xr=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qr=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xg=new as,Lo=new G,su=new G,Yr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(su)),this.expandByPoint(Lo.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_g=0,Vn=new Mt,ru=new Tn,Rr=new G,Dn=new as,Do=new as,fi=new G,al=new G,ll=new G,qt=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,Dn.min),ll.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(al.addVectors(Dn.min,Do.min),ll.addVectors(Dn.max,Do.max),Dn.expandByPoint(al),Dn.expandByPoint(ll)):(Dn.expandByPoint(Do.min),Dn.expandByPoint(Do.max))}Dn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fi.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),fi.add(Rr)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new G,l[L]=new G;let u=new G,h=new G,f=new G,d=new He,x=new He,y=new He,p=new G,m=new G;function S(L,P,T){c[L]=c[P]=c[T]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,T),d.fromBufferAttribute(r,L),x.fromBufferAttribute(r,P),y.fromBufferAttribute(r,T),h.sub(u),f.sub(u),x.sub(d),y.sub(d);let C=1/(x.x*y.y-y.x*x.y);isFinite(C)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(f,-x.y).multiplyScalar(C),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(C),a[L].add(p),a[P].add(p),a[T].add(p),l[L].add(m),l[P].add(m),l[T].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let L=0,P=R.length;L<P;++L){let T=R[L],C=T.start,A=T.count;for(let U=C,B=Math.min(e.count,C+A);U<B;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new G,E=new G,v=new G,g=new G;function _(L){v.fromBufferAttribute(s,L),g.copy(v);let P=a[L];M.copy(P),M.sub(v.multiplyScalar(v.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),E.crossVectors(g,P);let C=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,P=i.count;L<P;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)f[x++]=c[d++]}return new Xt(f,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function qd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new G,Zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yp(e,this.data.array)}},ou=new G,yg=new G,vg=new je,ni=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ou.subVectors(i,t).cross(yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vg.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sg=0,vi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=eo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=bu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,No=new G,Ir=new G,Pr=new G,Lr=new He,Uo=new He,Jp=new Mt,cl=new G,Fo=new G,hl=new G,Yd=new He,au=new He,Zd=new He,Nt=class extends Tn{constructor(e=new Pt){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wo(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Zr(i,3,0,!1)),Cr.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),Jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ul(cl.set(-.5,-.5,0),Pr,o,Ir,s,r),ul(Fo.set(.5,-.5,0),Pr,o,Ir,s,r),ul(hl.set(.5,.5,0),Pr,o,Ir,s,r),Yd.set(0,0),au.set(1,0),Zd.set(1,1);let a=e.ray.intersectTriangle(cl,Fo,hl,!1,No);if(a===null&&(ul(Fo.set(-.5,.5,0),Pr,o,Ir,s,r),au.set(0,1),a=e.ray.intersectTriangle(cl,hl,Fo,!1,No),a===null))return;let l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||t.push({distance:l,point:No.clone(),uv:Wr.getInterpolation(No,cl,Fo,hl,Yd,au,Zd,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ul(n,e,t,i,s,r){Lr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Uo.x=r*Lr.x-s*Lr.y,Uo.y=s*Lr.x+r*Lr.y):Uo.copy(Lr),n.copy(e),n.x+=Uo.x,n.y+=Uo.y,n.applyMatrix4(Jp)}var Gi=new G,lu=new G,fl=new G,dl=new G,Xl=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lu.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fl),a=dl.dot(this.direction),l=-dl.dot(fl),c=dl.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lu).addScaledVector(fl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,x=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=i.x-o.x,S=i.y-o.y,R=i.z-o.z,M=Math.abs(l),E=Math.abs(c),v=Math.abs(u),g,_,L,P,T,C,A,U,B,k,F,V;if(M>=E&&M>=v?(L=l,C=h,B=x,V=m,l>=0?(g=c,_=u,P=f,T=d,A=y,U=p,k=S,F=R):(g=u,_=c,P=d,T=f,A=p,U=y,k=R,F=S)):E>=v?(L=c,C=f,B=y,V=S,c>=0?(g=u,_=l,P=d,T=h,A=p,U=x,k=R,F=m):(g=l,_=u,P=h,T=d,A=x,U=p,k=m,F=R)):(L=u,C=d,B=p,V=R,u>=0?(g=l,_=c,P=h,T=f,A=x,U=y,k=m,F=S):(g=c,_=l,P=f,T=h,A=y,U=x,k=S,F=m)),L===0)return null;let z=g/L,q=_/L,oe=1/L,fe=P-z*C,Ve=T-q*C,j=A-z*B,de=U-q*B,Se=k-z*V,Ue=F-q*V,ae=Se*de-Ue*j,ke=fe*Ue-Ve*Se,Be=j*Ve-de*fe;if(s){if(ae<0||ke<0||Be<0)return null}else if((ae<0||ke<0||Be<0)&&(ae>0||ke>0||Be>0))return null;let Q=ae+ke+Be;if(Q===0)return null;let ue=oe*(ae*C+ke*B+Be*V);return(Q>0?ue<0:ue>0)?null:this.at(ue/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jd=new Mt,Bs=new Xl,pl=new Yr,Kd=new G,ml=new G,gl=new G,xl=new G,$d=new G,jd=new G,Qd=new G,_l=new He,yl=new He,vl=new He,cu=new xt,Sl=new xt,ep=new G,Ml=new G,at=class extends Tn{constructor(e=new qt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Sl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(cu.fromBufferAttribute(o[c],t),a?Sl.addScaledVector(cu,h):Sl.addScaledVector(cu.sub(i),h))}i.add(Sl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(pl.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(pl,Kd)===null||Bs.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Jd),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let p=f[x],m=o[p.materialIndex],S=Math.max(p.start,d.start),R=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,E=R;M<E;M+=3){let v=a.getX(M),g=a.getX(M+1),_=a.getX(M+2);s=bl(this,m,e,i,c,u,h,v,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=x,m=y;p<m;p+=3){let S=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=bl(this,o,e,i,c,u,h,S,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let p=f[x],m=o[p.materialIndex],S=Math.max(p.start,d.start),R=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,E=R;M<E;M+=3){let v=M,g=M+1,_=M+2;s=bl(this,m,e,i,c,u,h,v,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=x,m=y;p<m;p+=3){let S=p,R=p+1,M=p+2;s=bl(this,o,e,i,c,u,h,S,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Mg(n,e,t,i,s,r,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ds,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:n}}function bl(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ml),n.getVertexAttribute("position",l,gl),n.getVertexAttribute("position",c,xl);let u=Mg(n,e,t,i,ml,gl,xl,ep);if(u){let h=new G;Wr.getBarycoord(ep,ml,gl,xl,h),s&&(n.getVertexAttribute("uv",a,_l),n.getVertexAttribute("uv",l,yl),n.getVertexAttribute("uv",c,vl),u.uv=new He().addScaledVector(_l,h.x).addScaledVector(yl,h.y).addScaledVector(vl,h.z)),r&&(n.getVertexAttribute("uv1",a,_l),n.getVertexAttribute("uv1",l,yl),n.getVertexAttribute("uv1",c,vl),u.uv1=new He().addScaledVector(_l,h.x).addScaledVector(yl,h.y).addScaledVector(vl,h.z)),o&&(n.getVertexAttribute("normal",a,$d),n.getVertexAttribute("normal",l,jd),n.getVertexAttribute("normal",c,Qd),u.normal=new G().addScaledVector($d,h.x).addScaledVector(jd,h.y).addScaledVector(Qd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Wr.getNormal(ml,gl,xl,f.normal),u.face=f,u.barycoord=h}return u}var ql=class extends xn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bt,u=bt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=new Yr,bg=new He(.5,.5),Tl=new G,ls=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],y=r[9],p=r[10],m=r[11],S=r[12],R=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,m-x,E-S).normalize(),s[1].setComponents(c+o,d+u,m+x,E+S).normalize(),s[2].setComponents(c+a,d+h,m+y,E+R).normalize(),s[3].setComponents(c-a,d-h,m-y,E-R).normalize(),i)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,E-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,E-M).normalize(),t===Hn)s[5].setComponents(c+l,d+f,m+p,E+M).normalize();else if(t===zr)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=bg.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new Mt,Yl=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ls),i[s].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xo=class extends xn{constructor(e=[],t=Wi,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vs=class extends xn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends xn{constructor(e,t,i=ii,s,r,o,a=bt,l=bt,c,u=gi,h=1){if(u!==gi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Hi{constructor(e,t=ii,i=Wi,s,r,o=bt,a=bt,l,c=gi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ft=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function x(y,p,m,S,R,M,E,v,g,_,L){let P=M/g,T=E/_,C=M/2,A=E/2,U=v/2,B=g+1,k=_+1,F=0,V=0,z=new G;for(let q=0;q<k;q++){let oe=q*T-A;for(let fe=0;fe<B;fe++){let Ve=fe*P-C;z[y]=Ve*S,z[p]=oe*R,z[m]=U,c.push(z.x,z.y,z.z),z[y]=0,z[p]=0,z[m]=v>0?1:-1,u.push(z.x,z.y,z.z),h.push(fe/g),h.push(1-q/_),F+=1}}for(let q=0;q<_;q++)for(let oe=0;oe<g;oe++){let fe=f+oe+B*q,Ve=f+oe+B*(q+1),j=f+(oe+1)+B*(q+1),de=f+(oe+1)+B*q;l.push(fe,Ve,de),l.push(Ve,j,de),V+=6}a.addGroup(d,V,L),d+=V,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Si=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,u=new He;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,y=[],p=i/2,m=0;S(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function S(){let M=new G,E=new G,v=0,g=(t-e)/i;for(let _=0;_<=r;_++){let L=[],P=_/r,T=P*(t-e)+e;for(let C=0;C<=s;C++){let A=C/s,U=A*l+a,B=Math.sin(U),k=Math.cos(U);E.x=T*B,E.y=-P*i+p,E.z=T*k,h.push(E.x,E.y,E.z),M.set(B,g,k).normalize(),f.push(M.x,M.y,M.z),d.push(A,1-P),L.push(x++)}y.push(L)}for(let _=0;_<s;_++)for(let L=0;L<r;L++){let P=y[L][_],T=y[L+1][_],C=y[L+1][_+1],A=y[L][_+1];(e>0||L!==0)&&(u.push(P,T,A),v+=3),(t>0||L!==r-1)&&(u.push(T,C,A),v+=3)}c.addGroup(m,v,0),m+=v}function R(M){let E=x,v=new He,g=new G,_=0,L=M===!0?e:t,P=M===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),x++;let T=x;for(let C=0;C<=s;C++){let U=C/s*l+a,B=Math.cos(U),k=Math.sin(U);g.x=L*k,g.y=p*P,g.z=L*B,h.push(g.x,g.y,g.z),f.push(0,P,0),v.x=B*.5+.5,v.y=k*.5*P+.5,d.push(v.x,v.y),x++}for(let C=0;C<s;C++){let A=E+C,U=T+C;M===!0?u.push(U,U+1,A):u.push(U+1,U,A),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class n extends At{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zo=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let R=new G,M=new G,E=new G;for(let v=0;v<t.length;v+=3)d(t[v+0],R),d(t[v+1],M),d(t[v+2],E),l(R,M,E,S)}function l(S,R,M,E){let v=E+1,g=[];for(let _=0;_<=v;_++){g[_]=[];let L=S.clone().lerp(M,_/v),P=R.clone().lerp(M,_/v),T=v-_;for(let C=0;C<=T;C++)C===0&&_===v?g[_][C]=L:g[_][C]=L.clone().lerp(P,C/T)}for(let _=0;_<v;_++)for(let L=0;L<2*(v-_)-1;L++){let P=Math.floor(L/2);L%2===0?(f(g[_][P+1]),f(g[_+1][P]),f(g[_][P])):(f(g[_][P+1]),f(g[_+1][P+1]),f(g[_+1][P]))}}function c(S){let R=new G;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(S),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function u(){let S=new G;for(let R=0;R<r.length;R+=3){S.x=r[R+0],S.y=r[R+1],S.z=r[R+2];let M=p(S)/2/Math.PI+.5,E=m(S)/Math.PI+.5;o.push(M,1-E)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let R=o[S+0],M=o[S+2],E=o[S+4],v=Math.max(R,M,E),g=Math.min(R,M,E);v>.9&&g<.1&&(R<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,R){let M=S*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function x(){let S=new G,R=new G,M=new G,E=new G,v=new He,g=new He,_=new He;for(let L=0,P=0;L<r.length;L+=9,P+=6){S.set(r[L+0],r[L+1],r[L+2]),R.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),v.set(o[P+0],o[P+1]),g.set(o[P+2],o[P+3]),_.set(o[P+4],o[P+5]),E.copy(S).add(R).add(M).divideScalar(3);let T=p(E);y(v,P+0,S,T),y(g,P+2,R,T),y(_,P+4,M,T)}}function y(S,R,M,E){E<0&&S.x===1&&(o[R]=S.x-1),M.x===0&&M.z===0&&(o[R]=E/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Jo=class n extends Zo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Jr=class n extends Zo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Tt=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],x=[],y=[],p=[];for(let m=0;m<u;m++){let S=m*f-o;for(let R=0;R<c;R++){let M=R*h-r;x.push(M,-S,0),y.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let R=S+c*m,M=S+c*(m+1),E=S+1+c*(m+1),v=S+1+c*m;d.push(R,M,v),d.push(M,E,v)}this.setIndex(d),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ko=class n extends qt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new G,x=new He;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let S=m+p,R=S,M=S+i+1,E=S+i+2,v=S+1;a.push(R,M,v),a.push(M,E,v)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $o=class n extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,f=new G,d=[],x=[],y=[],p=[];for(let m=0;m<=i;m++){let S=[],R=m/i,M=o+R*a,E=e*Math.cos(M),v=Math.sqrt(e*e-E*E),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let L=_/t,P=s+L*r;h.x=-v*Math.cos(P),h.y=E,h.z=v*Math.sin(P),x.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(L+g,1-R),S.push(c++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){let R=u[m][S+1],M=u[m][S],E=u[m+1][S],v=u[m+1][S+1];(m!==0||o>0)&&d.push(R,M,v),(m!==i-1||l<Math.PI)&&d.push(M,E,v)}this.setIndex(d),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class n extends qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new G,d=new G,x=new G;for(let y=0;y<=i;y++){let p=o+y/i*a;for(let m=0;m<=s;m++){let S=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(S),d.y=(e+t*Math.cos(p))*Math.sin(S),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),x.subVectors(d,f).normalize(),u.push(x.x,x.y,x.z),h.push(m/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,S=(s+1)*(y-1)+p-1,R=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,S,M),l.push(S,R,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(np(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Ks(n[t]);for(let s in i)e[s]=i[s]}return e}function np(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Kp={clone:Ks,merge:_n},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jo=class extends vi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=oa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qo=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=oa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-i;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=e,l=2*i-t;break;case pu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),y=x*x,p=y*x,m=-f*p+2*f*y-f*x,S=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*x+1,R=(-1-d)*p+(1.5+d)*y+.5*x,M=d*p-d*y;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+S*o[c+E]+R*o[l+E]+M*o[h+E];return r}},jl=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ql=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends cs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-t)/(s-t),y=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*x;return r}let f=a*2,d=e-1;for(let x=0;x!==a;++x){let y=o[c+x],p=o[l+x],m=d*f+x*2,S=h[m],R=h[m+1],M=e*f+x*2,E=u[M],v=u[M+1],g=Rg(i,t,S,E,s);r[x]=$p(g,y,R,v,p)}return r}};function $p(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Eg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Rg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=$p(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Eg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wl(e.settings)&&(i.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case uu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wl(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wl(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ig(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let y=t[h+x];if(y!==t[f+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ip(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=kl;var hs=class extends Un{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Oo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};tc.prototype.ValueTypeName="color";var nc=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)_i.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Un{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Oo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="vector";var Pl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(rp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!rp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function rp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jp=new rc,Kr=class{constructor(e){this.manager=e!==void 0?e:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,oc=class extends Kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Nr.get(o);h===void 0&&(h=[],Nr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=kr("img");function l(){u(),t&&t(this);let h=Nr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Pl.remove(`image:${e}`);let f=Nr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ta=class extends Kr{constructor(e){super(e)}load(e,t,i,s){let r=new xn,o=new oc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},$r=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ws=class extends $r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hu=new Mt,op=new G,ap=new G,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new G,El=new _i,di=new G,ia=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,El,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Al,El,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new G,lp=new He,cp=new He,en=class extends ia{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,lp,cp),t.subVectors(cp,lp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mu=class extends na{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends $r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sa=class extends ia{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends na{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=-90,Fr=1,jr=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new en(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new en(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new en(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let l=new en(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new en(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ac=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",Cg=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",Ig="[^"+qu.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Yu),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Ug=new RegExp("^"+Pg+Lg+Dg+Ng+"$"),Fg=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],xu=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(e){let t=Ug.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(i)||Rl.includes(t.objectIndex)||Rl.includes(s)||Rl.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=xu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sM=new Float32Array(1);var _u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Zu(n,e,t,i){let s=Og(i);switch(t){case Ou:return n*e;case zu:return n*e/s.components*s.byteLength;case fc:return n*e/s.components*s.byteLength;case ms:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case Bu:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case pc:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:case _c:return Math.max(n,16)*Math.max(e,8)/4;case mc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case yc:case vc:case Mc:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case da:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pa:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(n){switch(n){case Cn:case Du:return{byteLength:1,components:1};case to:case Nu:case si:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ii:case cc:case In:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wg(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let x=1;x<f.length;x++){let y=f[d],p=f[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let x=0,y=f.length;x<y;x++){let p=f[x];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,px=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Q_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ry=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,my=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,My=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:$g,aomap_pars_fragment:jg,batching_pars_vertex:Qg,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:fx,color_vertex:dx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:_x,emissivemap_pars_fragment:yx,colorspace_fragment:vx,colorspace_pars_fragment:Sx,envmap_fragment:Mx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Tx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ax,fog_vertex:Ex,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ux,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:zx,lights_phong_pars_fragment:kx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Hx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Kx,map_fragment:$x,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:x_,opaque_fragment:__,packing:y_,premultiplied_alpha_fragment:v_,project_vertex:S_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:E_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:I_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:N_,specularmap_pars_fragment:U_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:B_,transmission_pars_fragment:z_,uv_pars_fragment:k_,uv_pars_vertex:G_,uv_vertex:V_,worldpos_vertex:H_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:J_,depth_vert:K_,depth_frag:$_,distance_vert:j_,distance_frag:Q_,equirect_vert:ey,equirect_frag:ty,linedashed_vert:ny,linedashed_frag:iy,meshbasic_vert:sy,meshbasic_frag:ry,meshlambert_vert:oy,meshlambert_frag:ay,meshmatcap_vert:ly,meshmatcap_frag:cy,meshnormal_vert:hy,meshnormal_frag:uy,meshphong_vert:fy,meshphong_frag:dy,meshphysical_vert:py,meshphysical_frag:my,meshtoon_vert:gy,meshtoon_frag:xy,points_vert:_y,points_frag:yy,shadow_vert:vy,shadow_frag:Sy,sprite_vert:My,sprite_frag:by},_a=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ft(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:qs});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=cn),new jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new at(new ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wi||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(n,e,t){return new _a(n,{minFilter:Xi,generateMipmaps:e,type:si,colorSpace:Bo,depthBuffer:t})}function io(n,e,t){return new bi({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:wn,blending:qs,depthTest:!1,depthWrite:!1})}function Qp(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function em(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,tm=256,wy=512,$u=class{constructor(e){this._cubeMapGenerator=new Jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xc(6/r),16),Ty),a=Math.min(2*o,tm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kc(o,!1,!1),i.texture.minFilter=cn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ay());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xc(s),tm),wy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ay(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ei={basic:{uniforms:_n([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:_n([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:_n([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:_n([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:_n([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:_n([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:_n([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:_n([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:_n([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:_n([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:_n([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:_n([we.common,we.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:_n([we.lights,we.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ei.physical={uniforms:_n([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Yc={r:0,b:0,g:0},Ey=new Mt,Sm=new je;Sm.set(-1,0,0,0,1,0,0,0,1);function Ry(n,e,t,i,s,r){let o=new qe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,x=null;function y(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let g=v.mapping;(g===Wi||g===ps||g===aa||g===la)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(E):v=e.get(v)}return v}function p(E){let v=E.background,g=d.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(E,g));let _=E.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==_){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new $u(n)),g.renderTarget=x.fromTexture(v,_,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(E){let v=!1,g=y(E);g===null?R(o,a):g&&g.isColor&&(R(g,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(E,v){let g=y(v);g&&g.isCubeTexture?(c===void 0&&(c=new at(new ft(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ks(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sm),c.material.toneMapped=st.getTransfer(g.colorSpace)!==dt,(u!==g||h!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new at(new Tt(2,2),new bi({name:"BackgroundMaterial",uniforms:Ks(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function R(E,v){E.getRGB(Yc,Xu(n)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),a=v,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,R(o,a)},render:m,addToRenderList:S,dispose:M}}function Cy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,C,A,U,B){let k=!1,F=h(T,U,A,C);r!==F&&(r=F,c(r.object)),k=d(T,U,A,B),k&&x(T,U,A,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(T,C,A,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,C,A,U){let B=U.wireframe===!0,k=i[C.id];k===void 0&&(k={},i[C.id]=k);let F=T.isInstancedMesh===!0?T.id:0,V=k[F];V===void 0&&(V={},k[F]=V);let z=V[A.id];z===void 0&&(z={},V[A.id]=z);let q=z[B];return q===void 0&&(q=f(l()),z[B]=q),q}function f(T){let C=[],A=[],U=[];for(let B=0;B<t;B++)C[B]=0,A[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:U,object:T,attributes:{},index:null}}function d(T,C,A,U){let B=r.attributes,k=C.attributes,F=0,V=A.getAttributes();for(let z in V)if(V[z].location>=0){let oe=B[z],fe=k[z];if(fe===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function x(T,C,A,U){let B={},k=C.attributes,F=0,V=A.getAttributes();for(let z in V)if(V[z].location>=0){let oe=k[z];oe===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),B[z]=fe,F++}r.attributes=B,r.attributesNum=F,r.index=U}function y(){let T=r.newAttributes;for(let C=0,A=T.length;C<A;C++)T[C]=0}function p(T){m(T,0)}function m(T,C){let A=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;A[T]=1,U[T]===0&&(n.enableVertexAttribArray(T),U[T]=1),B[T]!==C&&(n.vertexAttribDivisor(T,C),B[T]=C)}function S(){let T=r.newAttributes,C=r.enabledAttributes;for(let A=0,U=C.length;A<U;A++)C[A]!==T[A]&&(n.disableVertexAttribArray(A),C[A]=0)}function R(T,C,A,U,B,k,F){F===!0?n.vertexAttribIPointer(T,C,A,B,k):n.vertexAttribPointer(T,C,A,U,B,k)}function M(T,C,A,U){y();let B=U.attributes,k=A.getAttributes(),F=C.defaultAttributeValues;for(let V in k){let z=k[V];if(z.location>=0){let q=B[V];if(q===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let oe=q.normalized,fe=q.itemSize,Ve=e.get(q);if(Ve===void 0)continue;let j=Ve.buffer,de=Ve.type,Se=Ve.bytesPerElement,Ue=de===n.INT||de===n.UNSIGNED_INT||q.gpuType===cc;if(q.isInterleavedBufferAttribute){let ae=q.data,ke=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Be=q.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q,ae.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Q=0;Q<z.locationSize;Q++)R(z.location+Q,fe/z.locationSize,de,oe,ke*Se,(Be+fe/z.locationSize*Q)*Se,Ue)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae,q.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<z.locationSize;ae++)R(z.location+ae,fe/z.locationSize,de,oe,fe*Se,fe/z.locationSize*ae*Se,Ue)}}else if(F!==void 0){let oe=F[V];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(z.location,oe);break;case 3:n.vertexAttrib3fv(z.location,oe);break;case 4:n.vertexAttrib4fv(z.location,oe);break;default:n.vertexAttrib1fv(z.location,oe)}}}}S()}function E(){L();for(let T in i){let C=i[T];for(let A in C){let U=C[A];for(let B in U){let k=U[B];for(let F in k)u(k[F].object),delete k[F];delete U[B]}}delete i[T]}}function v(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let A in C){let U=C[A];for(let B in U){let k=U[B];for(let F in k)u(k[F].object),delete k[F];delete U[B]}}delete i[T.id]}function g(T){for(let C in i){let A=i[C];for(let U in A){let B=A[U];if(B[T.id]===void 0)continue;let k=B[T.id];for(let F in k)u(k[F].object),delete k[F];delete B[T.id]}}}function _(T){for(let C in i){let A=i[C],U=T.isInstancedMesh===!0?T.id:0,B=A[U];if(B!==void 0){for(let k in B){let F=B[k];for(let V in F)u(F[V].object),delete F[V];delete B[k]}delete A[U],Object.keys(A).length===0&&delete i[C]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Iy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Py(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ri&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==In&&!_&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:M,maxSamples:E,samples:v}}function Ly(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let S=r?0:i,R=S*4,M=m.clippingState||null;l.value=M,M=u(x,f,R,d);for(let E=0;E!==R;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,x){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=d+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,M=d;R!==y;++R,M+=4)o.copy(h[R]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var nm=256,Dy=3,Ny=20,Mm=256,bm=16,Uy=3,Fy=new G,Oy=new qe,$c=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Oy));let p=new jr(i,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nm,Xc(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ps?this._setSize(e.image.length===0?nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kc(e,!1,!1),i=Math.log2(e)-Dy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=zy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Uy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Mm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ky());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function By(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zy(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ky(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===aa||d===la)if(e.has(f)){let x=e.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let y=new _a(x.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===aa||d===la,y=d===Wi||d===ps;if(x||y){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new $c(n)),p=x?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let S=f.image;return x&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new $c(n)),p=x?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===aa?f.mapping=Wi:d===la&&(f.mapping=ps),f}function l(f){let d=0,x=6;for(let y=0;y<x;y++)f[y]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function Hy(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function h(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,R=p.count>=65535?qr:Xr,M=new R(Math.ceil(S/3)*6,1),E=M.array;if(y!==null){let g=y.array;m=y.version;for(let _=0,L=0;_<S;_+=3){let P=g[_+0],T=g[_+1],C=g[_+2];E[L++]=P,E[L++]=T,E[L++]=T,E[L++]=C,E[L++]=C,E[L++]=P}}else{m=p.version;for(let g=0,_=0;g<S;g+=3){let L=g+0,P=g+1,T=g+2;E[_++]=L,E[_++]=P,E[_++]=P,E[_++]=T,E[_++]=T,E[_++]=L}}M.version=m;let v=r.get(x);v&&e.remove(v),r.set(x,M)}function f(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&h(x)}else h(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Wy(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qy(n,e,t){let i=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let L=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;d===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let M=a.attributes.position.count*R,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*E*4*h),g=new Go(v,M,E,h);g.type=In,g.needsUpdate=!0;let _=R*4;for(let P=0;P<h;P++){let T=p[P],C=m[P],A=S[P],U=M*E*4*P;for(let B=0;B<T.count;B++){let k=B*_;d===!0&&(s.fromBufferAttribute(T,B),v[U+k+0]=s.x,v[U+k+1]=s.y,v[U+k+2]=s.z,v[U+k+3]=0),x===!0&&(s.fromBufferAttribute(C,B),v[U+k+4]=s.x,v[U+k+5]=s.y,v[U+k+6]=s.z,v[U+k+7]=0),y===!0&&(s.fromBufferAttribute(A,B),v[U+k+8]=s.x,v[U+k+9]=s.y,v[U+k+10]=s.z,v[U+k+11]=A.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new He(M,E)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Yy(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Zy={[Tu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function Jy(n,e,t,i,s,r){let o=new Nn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let h=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new at(u,h),d=new sa(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,S=null,R=[],M=!1,E=performance.now();this.setSize=function(v,g){o.setSize(v,g),a!==null&&a.setSize(v,g),l!==null&&l.setSize(v,g);for(let _=0;_<R.length;_++){let L=R[_];L.setSize&&L.setSize(v,g)}},this.setEffects=function(v){R=v,M=R.length>0&&R[0].isRenderPass===!0;let g=o.width,_=o.height;R.length>0&&a===null&&(a=new Nn(g,_,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(g,_,{type:si,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(P=>P.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Hi(g,_),r===!0&&(c.format=wi,c.type=Zs)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let P=0;P<R.length;P++){let T=R[P];T.setSize&&T.setSize(g,_),L&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(v,g){if(p||v.toneMapping===Ti&&R.length===0)return!1;if(S=g,g!==null){let _=g.width,L=g.height;(o.width!==_||o.height!==L)&&this.setSize(_,L)}return M===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=Ti,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=m,p=!0;let g=performance.now(),_=(g-E)/1e3;E=g;let L=o,P=a;for(let T=0;T<R.length;T++){let C=R[T];C.enabled!==!1&&(C.render(v,P,L,_),C.needsSwap!==!1&&(L=P,P=P===a?l:a))}if(x!==v.outputColorSpace||y!==v.toneMapping){x=v.outputColorSpace,y=v.toneMapping,h.defines={},st.getTransfer(x)===dt&&(h.defines.SRGB_TRANSFER="");let T=Zy[y];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(S),v.render(f,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Tm=new xn,wm=new Hi(1,1),Am=new qo(1),Em=new Go,Rm=new Wl,Cm=new Xo,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qc(n,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;am.set(i),n.uniformMatrix2fv(this.addr,!1,am),Jt(t,i)}}function tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;om.set(i),n.uniformMatrix3fv(this.addr,!1,om),Jt(t,i)}}function nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;rm.set(i),n.uniformMatrix4fv(this.addr,!1,rm),Jt(t,i)}}function iv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function eh(n){return n.version===0&&(n.compareFunction=Vu,n.needsUpdate=!0),n}function uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=eh(wm):r=Tm,t.setTexture2D(e||r,s)}function fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rm,s)}function dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=eh(Am):r=Cm,t.setTextureCube(e||r,s)}function pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Em,s)}function mv(n){switch(n){case 5126:return Ky;case 35664:return $y;case 35665:return jy;case 35666:return Qy;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(n,e){n.uniform1fv(this.addr,e)}function xv(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function _v(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function yv(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function vv(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sv(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mv(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bv(n,e){n.uniform1iv(this.addr,e)}function Tv(n,e){n.uniform2iv(this.addr,e)}function wv(n,e){n.uniform3iv(this.addr,e)}function Av(n,e){n.uniform4iv(this.addr,e)}function Ev(n,e){n.uniform1uiv(this.addr,e)}function Rv(n,e){n.uniform2uiv(this.addr,e)}function Cv(n,e){n.uniform3uiv(this.addr,e)}function Iv(n,e){n.uniform4uiv(this.addr,e)}function Pv(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=eh(wm):o=Tm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lv(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rm,r[o])}function Dv(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=eh(Am):o=Cm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Nv(n,e,t){let i=this.cache,s=e.length,r=Qc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Uv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return _v;case 35666:return yv;case 35674:return vv;case 35675:return Sv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Tv;case 35668:case 35672:return wv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Rv;case 36295:return Cv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function lm(n,e){n.seq.push(e),n.map[e.id]=e}function Fv(n,e,t){let i=n.name,s=i.length;for(Ju.lastIndex=0;;){let r=Ju.exec(i),o=Ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lm(t,c===void 0?new ju(a,n,e):new Qu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ef(a),lm(t,h)),t=h}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Fv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ov=37297,Bv=0;function zv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hm=new je;function kv(n){st._getMatrix(hm,st.workingColorSpace,n);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case zo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function um(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zv(n.getShaderSource(e),a)}else return r}function Gv(n,e){let t=kv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[Tu]:"Linear",[wu]:"Reinhard",[Au]:"Cineon",[Eu]:"ACESFilmic",[Cu]:"AgX",[Iu]:"Neutral",[Ru]:"Custom"};function Hv(n,e){let t=Vv[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new G;function Wv(){st.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function qv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function fm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(Zv,Jv)}function Jv(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(n){return n.replace(Kv,$v)}function $v(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jv={[ra]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Qv(n){return jv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[ps]:"ENVMAP_MODE_REFRACTION"};function t1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n1={[oa]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function i1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n1[n.combine]||"ENVMAP_BLENDING_NONE"}function s1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t1(t),h=i1(t),f=Xv(t),d=qv(r),x=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xa).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(y=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ti?Hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=tf(o),o=fm(o,t),o=dm(o,t),a=tf(a),a=fm(a,t),a=dm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+y+o,R=m+p+a,M=cm(s,s.VERTEX_SHADER,S),E=cm(s,s.FRAGMENT_SHADER,R);s.attachShader(x,M),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(P){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(E)||"",U=T.trim(),B=C.trim(),k=A.trim(),F=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,E);else{let z=um(s,M,"vertex"),q=um(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+z+`
`+q)}else U!==""?$e("WebGLProgram: Program Info Log:",U):(B===""||k==="")&&(V=!1);V&&(P.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(E),g=new no(s,x),_=Yv(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let _;this.getAttributes=function(){return _===void 0&&v(this),_};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Ov)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var r1=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sf(e),t.set(e,i)),i}},sf=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function o1(n){return n===ms||n===da||n===pa}function a1(n,e,t,i,s,r){let o=new Vo,a=new nf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,L,P,T,C){let A=P.fog,U=T.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||B,k),V=f[g.type],z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=q!==void 0?q.length:0,fe=0;U.morphAttributes.position!==void 0&&(fe=1),U.morphAttributes.normal!==void 0&&(fe=2),U.morphAttributes.color!==void 0&&(fe=3);let Ve,j,de,Se;if(V){let Te=Ei[V];Ve=Te.vertexShader,j=Te.fragmentShader}else{Ve=g.vertexShader,j=g.fragmentShader;let Te=a.getVertexShaderStage(g),et=a.getFragmentShaderStage(g);a.update(g,Te,et),de=Te.id,Se=et.id}let Ue=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ke=T.isInstancedMesh===!0,Be=T.isBatchedMesh===!0,Q=!!g.map,ue=!!g.matcap,Re=!!F,le=Re&&F.isPMREMTexture===!0,Ie=!!g.aoMap,ze=!!g.lightMap,ot=!!g.bumpMap&&g.wireframe===!1,We=!!g.normalMap,Vt=!!g.displacementMap,Ft=!!g.emissiveMap,on=!!g.metalnessMap,An=!!g.roughnessMap,Y=g.anisotropy>0,D=g.clearcoat>0,pe=g.diffuseRoughness>0,ge=g.dispersion>0,ye=g.retroreflectivity>0,ee=g.iridescence>0,Xe=g.sheen>0,Ae=g.transmission>0,Ce=Y&&!!g.anisotropyMap,I=D&&!!g.clearcoatMap,b=D&&!!g.clearcoatNormalMap,H=D&&!!g.clearcoatRoughnessMap,ie=pe&&!!g.diffuseRoughnessMap,te=ee&&!!g.iridescenceMap,ce=ee&&!!g.iridescenceThicknessMap,ne=Xe&&!!g.sheenColorMap,J=Xe&&!!g.sheenRoughnessMap,K=!!g.specularMap,me=!!g.specularColorMap,Pe=!!g.specularIntensityMap,N=Ae&&!!g.transmissionMap,$=Ae&&!!g.thicknessMap,se=!!g.gradientMap,he=!!g.alphaMap,ve=g.alphaTest>0,be=!!g.alphaHash,Je=!!g.extensions,re=Ti;g.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(re=n.toneMapping);let Qe=le?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Oe={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:Ve,fragmentShader:j,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Be,batchingColor:Be&&T._colorsTexture!==null,instancing:ke,instancingColor:ke&&T.instanceColor!==null,instancingMorph:ke&&T.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Q,matcap:ue,envMap:Re,envMapMode:Re&&F.mapping,envMapPMREM:le,envMapMaxLod:le?Qe.length-1:null,envMapSize:le?Qe[0].width:null,aoMap:Ie,lightMap:ze,bumpMap:ot,normalMap:We,displacementMap:Vt,emissiveMap:Ft,normalMapObjectSpace:We&&g.normalMapType===Up,normalMapTangentSpace:We&&g.normalMapType===ma,packedNormalMap:We&&g.normalMapType===ma&&o1(g.normalMap.format),metalnessMap:on,roughnessMap:An,anisotropy:Y,anisotropyMap:Ce,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:pe,diffuseRoughnessMap:ie,dispersion:ge,retroreflection:ye,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Xe,sheenColorMap:ne,sheenRoughnessMap:J,specularMap:K,specularColorMap:me,specularIntensityMap:Pe,transmission:Ae,transmissionMap:N,thicknessMap:$,gradientMap:se,opaque:g.transparent===!1&&g.blending===eo&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:be,combine:g.combine,mapUv:Q&&d(g.map.channel),aoMapUv:Ie&&d(g.aoMap.channel),lightMapUv:ze&&d(g.lightMap.channel),bumpMapUv:ot&&d(g.bumpMap.channel),normalMapUv:We&&d(g.normalMap.channel),displacementMapUv:Vt&&d(g.displacementMap.channel),emissiveMapUv:Ft&&d(g.emissiveMap.channel),metalnessMapUv:on&&d(g.metalnessMap.channel),roughnessMapUv:An&&d(g.roughnessMap.channel),anisotropyMapUv:Ce&&d(g.anisotropyMap.channel),clearcoatMapUv:I&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:K&&d(g.specularMap.channel),specularColorMapUv:me&&d(g.specularColorMap.channel),specularIntensityMapUv:Pe&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:$&&d(g.thicknessMap.channel),alphaMapUv:he&&d(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(We||Y),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!U.attributes.uv&&(Q||he),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&We===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Q&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:Ft&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yt,flipSided:g.side===wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&g.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)_.push(L),_.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(p(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function S(g){let _=f[g.type],L;if(_){let P=Ei[_];L=Kp.clone(P.uniforms)}else L=g.uniforms;return L}function R(g,_){let L=u.get(_);return L!==void 0?++L.usedTimes:(L=new s1(n,_,g,s),c.push(L),u.set(_,L)),L}function M(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:R,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:v}}function l1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,x,y,p,m){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:x,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},n[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=x,S.materialVariant=o(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=p,S.group=m),e++,S}function l(f,d,x,y,p,m,S){S.reversedDepth===!0&&(p=-p);let R=a(f,d,x,y,p,m);x.transmission>0?i.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(f,d,x,y,p,m){let S=a(f,d,x,y,p,m);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,d){t.length>1&&t.sort(f||c1),i.length>1&&i.sort(d||gm),s.length>1&&s.sort(d||gm)}function h(){for(let f=e,d=n.length;f<d;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function h1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new xm,n.set(i,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new qe};break;case"SpotLight":t={position:new G,direction:new G,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function f1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d1=0;function p1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m1(n){let e=new u1,t=f1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Mt,o=new Mt;function a(c){let u=0,h=0,f=0,d=0,x=0,y=0,p=0,m=0,S=0,R=0,M=0,E=0,v=0,g=0,_=0,L=0;c.sort(p1);for(let T=0,C=c.length;T<C;T++){let A=c[T],U=A.color,B=A.intensity,k=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ms?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=U.r*B,h+=U.g*B,f+=U.b*B;else if(A.isSunLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,q=t.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=F;let oe=z.getViewportCount();for(let fe=0;fe<oe;fe++)i.sunShadowMatrix[y+fe]=z.getMatrix(fe),i.sunShadowCascade[y+fe]=z._cascadeData[fe];y+=oe,x++}i.sun[d]=V,d++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,q=t.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=A.shadow.matrix,E++}i.directional[p]=V,p++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(U).multiplyScalar(B),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,i.spot[S]=V;let z=A.shadow;if(A.map&&(i.spotLightMap[_]=A.map,_++,z.updateMatrices(A),A.castShadow&&L++),i.spotLightMatrix[S]=z.matrix,A.castShadow){let q=t.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=F,g++}S++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(U).multiplyScalar(B),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),i.rectArea[R]=V,R++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let z=A.shadow,q=t.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=V,m++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(B),V.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[M]=V,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==S||P.rectAreaLength!==R||P.hemiLength!==M||P.numSunShadows!==x||P.numDirectionalShadows!==E||P.numPointShadows!==v||P.numSpotShadows!==g||P.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=p,i.spot.length=S,i.rectArea.length=R,i.point.length=m,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-L,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=L,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=S,P.rectAreaLength=R,P.hemiLength=M,P.numSunShadows=x,P.numDirectionalShadows=E,P.numPointShadows=v,P.numSpotShadows=g,P.numSpotMaps=_,i.version=d1++)}function l(c,u){let h=0,f=0,d=0,x=0,y=0,p=0,m=u.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let M=c[S];if(M.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function _m(n){let e=new m1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _m(n),e.set(s,[a])):r>=o.length?(a=new _m(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],v1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ym=new Mt,ga=new G,Ku=new G;function S1(n,e,t){let i=new ls,s=new He,r=new He,o=new xt,a=new Jl,l=new Kl,c={},u=t.maxTextureSize,h={[ds]:wn,[wn]:ds,[Yt]:Yt},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:x1,fragmentShader:_1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new qt;x.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let m=this.type;this.render=function(v,g,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===fp&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let L=n.getRenderTarget(),P=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let A=m!==this.type;A&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=v.length;U<B;U++){let k=v[U],F=k.shadow;if(F===void 0){$e("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Qr){if(k.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Nn(s.x,s.y,{format:ms,type:si,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new Hi(s.x,s.y,In),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt}else k.isPointLight?(F.map=new _a(s.x),F.map.depthTexture=new qo(s.x,ii)):(F.map=new Nn(s.x,s.y),F.map.depthTexture=new Hi(s.x,s.y,ii)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=gi,this.type===ra?(F.map.depthTexture.compareFunction=z?Gu:ku,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,_);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let fe=0;fe<q;fe++){let Ve=F.getCamera(fe);if(k.isPointLight){let j=F.camera,de=F.matrix,Se=k.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),ga.setFromMatrixPosition(k.matrixWorld),j.position.copy(ga),Ku.copy(j.position),Ku.add(y1[fe]),j.up.copy(v1[fe]),j.lookAt(Ku),j.updateMatrixWorld(),de.makeTranslation(-ga.x,-ga.y,-ga.z),ym.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ym,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(fe);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),C.viewport(o)}i=F.getFrustum(fe),M(g,_,Ve,k,oe,this.type)}F.isPointLightShadow!==!0&&this.type===Qr&&S(F,_),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,P,T)};function S(v,g){let _=e.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Nn(s.x,s.y,{format:ms,type:si}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,_,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,_,d,y,null)}function R(v,g,_,L){let P=null,T=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)P=T;else if(P=_.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=P.uuid,A=g.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let B=U[A];B===void 0&&(B=P.clone(),U[A]=B,g.addEventListener("dispose",E)),P=B}if(P.visible=g.visible,P.wireframe=g.wireframe,L===Qr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:h[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=n.properties.get(P);C.light=_}return P}function M(v,g,_,L,P,T){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===Qr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let U=e.update(v),B=v.material;if(Array.isArray(B)){let k=U.groups;for(let F=0,V=k.length;F<V;F++){let z=k[F],q=B[z.materialIndex];if(q&&q.visible){let oe=R(v,q,L,T);v.onBeforeShadow(n,v,g,_,U,oe,z),n.renderBufferDirect(_,null,U,oe,v,z),v.onAfterShadow(n,v,g,_,U,oe,z)}}}else if(B.visible){let k=R(v,B,L,T);v.onBeforeShadow(n,v,g,_,U,k,null),n.renderBufferDirect(_,null,U,k,v,null),v.onAfterShadow(n,v,g,_,U,k,null)}}let A=v.children;for(let U=0,B=A.length;U<B;U++)M(A[U],g,_,L,P,T)}function E(v){v.target.removeEventListener("dispose",E);for(let _ in c){let L=c[_],P=v.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function M1(n,e){function t(){let N=!1,$=new xt,se=null,he=new xt(0,0,0,0);return{setMask:function(ve){se!==ve&&!N&&(n.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){N=ve},setClear:function(ve,be,Je,re,Qe){Qe===!0&&(ve*=re,be*=re,Je*=re),$.set(ve,be,Je,re),he.equals($)===!1&&(n.clearColor(ve,be,Je,re),he.copy($))},reset:function(){N=!1,se=null,he.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,se=null,he=null,ve=null;return{setReversed:function(be){if($!==be){let Je=e.get("EXT_clip_control");be?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),$=be;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(be){be?ae(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(be){se!==be&&!N&&(n.depthMask(be),se=be)},setFunc:function(be){if($&&(be=Xp[be]),he!==be){switch(be){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=be}},setLocked:function(be){N=be},setClear:function(be){ve!==be&&(ve=be,$&&(be=1-be),n.clearDepth(be))},reset:function(){N=!1,se=null,he=null,ve=null,$=!1}}}function s(){let N=!1,$=null,se=null,he=null,ve=null,be=null,Je=null,re=null,Qe=null;return{setTest:function(Oe){N||(Oe?ae(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Oe){$!==Oe&&!N&&(n.stencilMask(Oe),$=Oe)},setFunc:function(Oe,Te,et){(se!==Oe||he!==Te||ve!==et)&&(n.stencilFunc(Oe,Te,et),se=Oe,he=Te,ve=et)},setOp:function(Oe,Te,et){(be!==Oe||Je!==Te||re!==et)&&(n.stencilOp(Oe,Te,et),be=Oe,Je=Te,re=et)},setLocked:function(Oe){N=Oe},setClear:function(Oe){Qe!==Oe&&(n.clearStencil(Oe),Qe=Oe)},reset:function(){N=!1,$=null,se=null,he=null,ve=null,be=null,Je=null,re=null,Qe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,x=[],y=null,p=!1,m=null,S=null,R=null,M=null,E=null,v=null,g=null,_=new qe(0,0,0),L=0,P=!1,T=null,C=null,A=null,U=null,B=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=V>=2);let q=null,oe={},fe=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),j=new xt().fromArray(fe),de=new xt().fromArray(Ve);function Se(N,$,se,he){let ve=new Uint8Array(4),be=n.createTexture();n.bindTexture(N,be),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<se;Je++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D($+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return be}let Ue={};Ue[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Br),We(!1),Vt(yu),ae(n.CULL_FACE),ze(qs);function ae(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Be(N,$){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===$&&f[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),f[n.DRAW_FRAMEBUFFER]=$,f[n.READ_FRAMEBUFFER]=$,!0):f[N]===$?!1:(n.bindFramebuffer(N,$),f[N]=$,!0)}function Q(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function ue(N,$){let se=x,he=!1;if(N){se=d.get($),se===void 0&&(se=[],d.set($,se));let ve=N.textures;if(se.length!==ve.length||se[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Je=ve.length;be<Je;be++)se[be]=n.COLOR_ATTACHMENT0+be;se.length=ve.length,he=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,he=!0);he&&n.drawBuffers(se)}function Re(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let le={[Ys]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};le[gp]=n.MIN,le[xp]=n.MAX;let Ie={[_p]:n.ZERO,[yp]:n.ONE,[vp]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[bp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Rp]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Ip]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(N,$,se,he,ve,be,Je,re,Qe,Oe){if(N===qs){p===!0&&(ke(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),N!==dp){if(N!==m||Oe!==P){if((S!==Ys||E!==Ys)&&(n.blendEquation(n.FUNC_ADD),S=Ys,E=Ys),Oe)switch(N){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",N);break}else switch(N){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Et:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",N);break}R=null,M=null,v=null,g=null,_.set(0,0,0),L=0,m=N,P=Oe}return}ve=ve||$,be=be||se,Je=Je||he,($!==S||ve!==E)&&(n.blendEquationSeparate(le[$],le[ve]),S=$,E=ve),(se!==R||he!==M||be!==v||Je!==g)&&(n.blendFuncSeparate(Ie[se],Ie[he],Ie[be],Ie[Je]),R=se,M=he,v=be,g=Je),(re.equals(_)===!1||Qe!==L)&&(n.blendColor(re.r,re.g,re.b,Qe),_.copy(re),L=Qe),m=N,P=!1}function ot(N,$){N.side===Yt?ke(n.CULL_FACE):ae(n.CULL_FACE);let se=N.side===wn;$&&(se=!se),We(se),N.blending===eo&&N.transparent===!1?ze(qs):ze(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;a.setTest(he),he&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),on(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){T!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),T=N)}function Vt(N){N!==hp?(ae(n.CULL_FACE),N!==C&&(N===yu?n.cullFace(n.BACK):N===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),C=N}function Ft(N){N!==A&&(F&&n.lineWidth(N),A=N)}function on(N,$,se){N?(ae(n.POLYGON_OFFSET_FILL),(U!==$||B!==se)&&(U=$,B=se,o.getReversed()&&($=-$,se=-se),n.polygonOffset($,se))):ke(n.POLYGON_OFFSET_FILL)}function An(N){N?ae(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function Y(N){N===void 0&&(N=n.TEXTURE0+k-1),q!==N&&(n.activeTexture(N),q=N)}function D(N,$,se){se===void 0&&(q===null?se=n.TEXTURE0+k-1:se=q);let he=oe[se];he===void 0&&(he={type:void 0,texture:void 0},oe[se]=he),(he.type!==N||he.texture!==$)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(N,$||Ue[N]),he.type=N,he.texture=$)}function pe(){let N=oe[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ee(){try{n.texSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Xe(){try{n.texSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function I(){try{n.texStorage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ie(){try{n.texImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function ce(N,$){h[N]!==$&&(n.pixelStorei(N,$),h[N]=$)}function ne(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function J(N){de.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function K(N,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let he=se.get(N);he===void 0&&(he=n.getUniformBlockIndex($,N.name),n.uniformBlockBinding($,he,he),se.set(N,he))}function me(N,$,se){let ve=c.get($).get(N);l[ve]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,oe={},f={},l={},d=new WeakMap,x=[],y=null,p=!1,m=null,S=null,R=null,M=null,E=null,v=null,g=null,_=new qe(0,0,0),L=0,P=!1,T=null,C=null,A=null,U=null,B=null,j.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ke,bindFramebuffer:Be,getBoundFramebuffer:Q,drawBuffers:ue,useProgram:Re,setBlending:ze,setMaterial:ot,setFlipSided:We,setCullFace:Vt,setLineWidth:Ft,setPolygonOffset:on,setScissorTest:An,activeTexture:Y,bindTexture:D,unbindTexture:pe,compressedTexImage2D:ge,compressedTexImage3D:ye,texImage2D:H,texImage3D:ie,pixelStorei:ce,getParameter:te,updateUBOMapping:K,uniformBlockBinding:me,texStorage2D:I,texStorage3D:b,texSubImage2D:ee,texSubImage3D:Xe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ce,scissor:ne,viewport:J,reset:Pe}}function b1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h=new Set,f,d=new WeakMap,x=new Set,y=new FinalizationRegistry(I=>x.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return p?new OffscreenCanvas(I,b):kr("canvas")}function S(I,b,H){let ie=1,te=Ce(I);if((te.width>H||te.height>H)&&(ie=H/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(ie*te.width),ne=Math.floor(ie*te.height);f===void 0&&(f=m(ce,ne));let J=b?m(ce,ne):f;return J.width=ce,J.height=ne,J.getContext("2d").drawImage(I,0,0,ce,ne),$e("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ne+")."),J}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function R(I){return I.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,b,H,ie,te,ce=!1){if(I!==null){if(n[I]!==void 0)return n[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne;ie&&(ne=e.get("EXT_texture_norm16"),ne||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.R16_EXT),H===n.SHORT&&ne&&(J=ne.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),b===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RG16_EXT),H===n.SHORT&&ne&&(J=ne.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGB16_EXT),H===n.SHORT&&ne&&(J=ne.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let K=ce?zo:st.getTransfer(te);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGBA16_EXT),H===n.SHORT&&ne&&(J=ne.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(I,b){let H;return I?b===null||b===ii||b===Zs?H=n.DEPTH24_STENCIL8:b===In?H=n.DEPTH32F_STENCIL8:b===to&&(H=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===Zs?H=n.DEPTH_COMPONENT24:b===In?H=n.DEPTH_COMPONENT32F:b===to&&(H=n.DEPTH_COMPONENT16),H}function _(I,b){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==bt&&I.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function L(I){let b=new WeakRef(I);i.get(I).__ref=b,x.add(b),y.register(I,b,b)}function P(I){let b=i.get(I).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function T(I){A(I.target)}function C(I){U(I.target)}function A(I){I.removeEventListener("dispose",T),P(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function U(I){I.removeEventListener("dispose",C),P(I),V(I)}function B(){for(let I of x){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):A(b))}x.clear(),h.clear()}function k(I){let b=i.get(I);if(b.__webglInit===void 0)return;let H=I.source,ie=d.get(H);if(ie){let te=ie[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(I),Object.keys(ie).length===0&&d.delete(H)}i.remove(I)}function F(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let H=I.source,ie=d.get(H);delete ie[b.__cacheKey],o.memory.textures--}function V(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&A(H),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let ce=0;ce<b.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(b.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)n.deleteFramebuffer(b.__webglFramebuffer[te]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=I.textures;for(let te=0,ce=ie.length;te<ce;te++){let ne=i.get(ie[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(ie[te])}i.remove(I)}let z=0;function q(){z=0}function oe(){return z}function fe(I){z=I}function Ve(){let I=z;return I>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function j(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function de(I,b){let H=i.get(I);if(I.isVideoTexture&&Xe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ie=I.image;if(ie===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(H,I,b);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function Se(I,b){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ze(H,I,b);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Ue(I,b){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ze(H,I,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function ae(I,b){let H=i.get(I);if(I.version>0&&H.__version!==I.version){ot(H,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let ke={[ks]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Be={[bt]:n.NEAREST,[lc]:n.NEAREST_MIPMAP_NEAREST,[Lu]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Dp]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Q={[Op]:n.NEVER,[Vu]:n.ALWAYS,[Bp]:n.LESS,[ku]:n.LEQUAL,[zp]:n.EQUAL,[Gu]:n.GEQUAL,[kp]:n.GREATER,[Gp]:n.NOTEQUAL};function ue(I,b){let H=b.magFilter,ie=b.minFilter;if(b.type===In&&b.format!==gi&&b.format!==wi&&e.has("OES_texture_float_linear")===!1&&((H!==bt||ie!==bt&&ie!==lc)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=bt,ie=ie!==bt&&ie!==cn&&b.mipmaps.length>0?lc:bt),n.texParameteri(I,n.TEXTURE_WRAP_S,ke[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ke[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ke[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Be[H]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Be[ie]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==Lu&&b.minFilter!==Xi||b.type===In&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Re(I,b){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",T),L(b));let ie=b.source,te=d.get(ie);te===void 0&&(te={},d.set(ie,te));let ce=j(b);if(ce!==I.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[ce].usedTimes++;let ne=te[I.__cacheKey];ne!==void 0&&(te[I.__cacheKey].usedTimes--,ne.usedTimes===0&&F(b)),I.__cacheKey=ce,I.__webglTexture=te[ce].texture}return H}function le(I,b,H){return Math.floor(Math.floor(I/H)/b)}function Ie(I,b,H,ie){let ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ie,b.data);else{ce.sort((Pe,N)=>Pe.start-N.start);let ne=0;for(let Pe=1;Pe<ce.length;Pe++){let N=ce[ne],$=ce[Pe],se=N.start+N.count,he=le($.start,b.width,4),ve=le(N.start,b.width,4);$.start<=se+1&&he===ve&&le($.start+$.count-1,b.width,4)===he?N.count=Math.max(N.count,$.start+$.count-N.start):(++ne,ce[ne]=$)}ce.length=ne+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Pe=0,N=ce.length;Pe<N;Pe++){let $=ce[Pe],se=Math.floor($.start/4),he=Math.ceil($.count/4),ve=se%b.width,be=Math.floor(se/b.width),Je=he,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,ve,be,Je,re,H,ie,b.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function ze(I,b,H){let ie=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=n.TEXTURE_3D);let te=Re(I,b),ce=b.source;t.bindTexture(ie,I.__webglTexture,n.TEXTURE0+H);let ne=i.get(ce);if(ce.version!==ne.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=st.getPrimaries(st.workingColorSpace),Qe=b.colorSpace===qi?null:st.getPrimaries(b.colorSpace),Oe=b.colorSpace===qi||re===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=S(b.image,!1,s.maxTextureSize);K=Ae(b,K);let me=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),N=v(b.internalFormat,me,Pe,b.normalized,b.colorSpace,b.isVideoTexture);ue(ie,b);let $,se=b.mipmaps,he=b.isVideoTexture!==!0,ve=ne.__version===void 0||te===!0,be=ce.dataReady,Je=_(b,K);if(b.isDepthTexture)N=g(b.format===wi,b.type),ve&&(he?t.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,me,Pe,null));else if(b.isDataTexture)if(se.length>0){he&&ve&&t.texStorage2D(n.TEXTURE_2D,Je,N,se[0].width,se[0].height);for(let re=0,Qe=se.length;re<Qe;re++)$=se[re],he?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,me,Pe,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,me,Pe,$.data);b.generateMipmaps=!1}else he?(ve&&t.texStorage2D(n.TEXTURE_2D,Je,N,K.width,K.height),be&&Ie(b,K,me,Pe)):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,me,Pe,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,N,se[0].width,se[0].height,K.depth);for(let re=0,Qe=se.length;re<Qe;re++)if($=se[re],b.format!==ri)if(me!==null)if(he){if(be)if(b.layerUpdates.size>0){let Oe=Zu($.width,$.height,b.format,b.type);for(let Te of b.layerUpdates){let et=$.data.subarray(Te*Oe/$.data.BYTES_PER_ELEMENT,(Te+1)*Oe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Te,$.width,$.height,1,me,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,me,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,$.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,me,Pe,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,me,Pe,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{he&&ve&&t.texStorage2D(n.TEXTURE_2D,Je,N,se[0].width,se[0].height);for(let re=0,Qe=se.length;re<Qe;re++)$=se[re],b.format!==ri?me!==null?he?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,$.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,me,Pe,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,me,Pe,$.data)}else if(b.isDataArrayTexture)if(he){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,N,K.width,K.height,K.depth),be)if(b.layerUpdates.size>0){let re=Zu(K.width,K.height,b.format,b.type);for(let Qe of b.layerUpdates){let Oe=K.data.subarray(Qe*re/K.data.BYTES_PER_ELEMENT,(Qe+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,K.width,K.height,1,me,Pe,Oe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,Pe,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,me,Pe,K.data);else if(b.isData3DTexture)he?(ve&&t.texStorage3D(n.TEXTURE_3D,Je,N,K.width,K.height,K.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,Pe,K.data)):t.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,me,Pe,K.data);else if(b.isFramebufferTexture){if(ve)if(he)t.texStorage2D(n.TEXTURE_2D,Je,N,K.width,K.height);else{let re=K.width,Qe=K.height;for(let Oe=0;Oe<Je;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,N,re,Qe,0,me,Pe,null),re>>=1,Qe>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),h.add(b),re.onpaint=et=>{let Bt=et.changedElements;for(let Jn of h)Bt.includes(Jn.image)&&(Jn.needsUpdate=!0)},re.requestPaint();return}let Qe;try{Qe=re.getElementImageDefaultSize(K)}catch(et){if(et.name!=="InvalidStateError")throw et;re.requestPaint();return}let Oe=Math.ceil(Qe.width),Te=Math.ceil(Qe.height);if(Oe===0||Te===0)return;(ve||I.__width!==Oe||I.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Oe,I.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Oe,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&ve){let re=Ce(se[0]);t.texStorage2D(n.TEXTURE_2D,Je,N,re.width,re.height)}for(let re=0,Qe=se.length;re<Qe;re++)$=se[re],he?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,me,Pe,$):t.texImage2D(n.TEXTURE_2D,re,N,me,Pe,$);b.generateMipmaps=!1}else if(he){if(ve){let re=Ce(K);t.texStorage2D(n.TEXTURE_2D,Je,N,re.width,re.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Pe,K)}else t.texImage2D(n.TEXTURE_2D,0,N,me,Pe,K);R(b)&&b.mipmapsAutoUpdate===!0&&M(ie),ne.__version=ce.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ot(I,b,H){if(b.image.length!==6)return;let ie=Re(I,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let ce=i.get(te);if(te.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let ne=st.getPrimaries(st.workingColorSpace),J=b.colorSpace===qi?null:st.getPrimaries(b.colorSpace),K=b.colorSpace===qi||ne===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,Pe=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++)!me&&!Pe?N[Te]=S(b.image[Te],!0,s.maxCubemapSize):N[Te]=Pe?b.image[Te].image:b.image[Te],N[Te]=Ae(b,N[Te]);let $=N[0],se=r.convert(b.format,b.colorSpace),he=r.convert(b.type),ve=v(b.internalFormat,se,he,b.normalized,b.colorSpace),be=b.isVideoTexture!==!0,Je=ce.__version===void 0||ie===!0,re=te.dataReady,Qe=_(b,$);ue(n.TEXTURE_CUBE_MAP,b);let Oe;if(b.isDepthTexture){if(ve=g(b.format===wi,b.type),Je)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,$.width,$.height,0,se,he,null)}else if(me){be&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,ve,$.width,$.height);for(let Te=0;Te<6;Te++){Oe=N[Te].mipmaps;for(let et=0;et<Oe.length;et++){let Bt=Oe[et];b.format!==ri?se!==null?be?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,Bt.width,Bt.height,se,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,ve,Bt.width,Bt.height,0,Bt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,Bt.width,Bt.height,se,he,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,ve,Bt.width,Bt.height,0,se,he,Bt.data)}}}else{if(Oe=b.mipmaps,be&&Je){Oe.length>0&&Qe++;let Te=Ce(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Pe){be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,se,he,N[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,N[Te].width,N[Te].height,0,se,he,N[Te].data);for(let et=0;et<Oe.length;et++){let Jn=Oe[et].image[Te].image;be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,Jn.width,Jn.height,se,he,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,ve,Jn.width,Jn.height,0,se,he,Jn.data)}}else{be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,he,N[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,se,he,N[Te]);for(let et=0;et<Oe.length;et++){let Bt=Oe[et];be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,se,he,Bt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,ve,se,he,Bt.image[Te])}}}R(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=te.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function We(I,b,H,ie,te,ce){let ne=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=v(H.internalFormat,ne,J,H.normalized,H.colorSpace),me=i.get(b),Pe=i.get(H);if(Pe.__renderTarget=b,!me.__hasExternalTextures){let N=Math.max(1,b.width>>ce),$=Math.max(1,b.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,K,N,$,b.depth,0,ne,J,null):t.texImage2D(te,ce,K,N,$,0,ne,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,Pe.__webglTexture,0,ye(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,Pe.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(I,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let ie=b.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=g(b.stencilBuffer,te),ne=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(b),ce,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(b),ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ce,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,I)}else{let ie=b.textures;for(let te=0;te<ie.length;te++){let ce=ie[te],ne=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),K=v(ce.internalFormat,ne,J,ce.normalized,ce.colorSpace);ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(b),K,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(I,b,H){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(b.depthTexture);te.__renderTarget=b;let ce=ie?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),ie?ae(b.depthTexture,0):de(b.depthTexture,0);let ne=te.__webglTexture,J=ye(b),K=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,me=b.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,K,ne,0);else if(b.depthTexture.format===wi)ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,K,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(I){let b=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=ie}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Ft(b.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],I,0):Ft(b.__webglFramebuffer,I,0);else if(H){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=n.createRenderbuffer(),Vt(b.__webglDepthbuffer[ie],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Vt(b.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(I,b,H){let ie=i.get(I);b!==void 0&&We(ie.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&on(I)}function Y(I){let b=I.texture,H=i.get(I),ie=i.get(b);I.addEventListener("dispose",C),L(I);let te=I.textures,ce=I.isWebGLCubeRenderTarget===!0,ne=te.length>1;if(ne||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=b.version,o.memory.textures++),ce){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ne)for(let J=0,K=te.length;J<K;J++){let me=i.get(te[J]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ee(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let K=te[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let me=r.convert(K.format,K.colorSpace),Pe=r.convert(K.type),N=v(K.internalFormat,me,Pe,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),$=ye(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,N,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ue(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)We(H.__webglFramebuffer[J][K],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else We(H.__webglFramebuffer[J],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let J=0,K=te.length;J<K;J++){let me=te[J],Pe=i.get(me),N=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Pe.__webglTexture),ue(N,me),We(H.__webglFramebuffer,I,me,n.COLOR_ATTACHMENT0+J,N,0),R(me)&&M(N)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),ue(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)We(H.__webglFramebuffer[K],I,b,n.COLOR_ATTACHMENT0,J,K);else We(H.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,J,0);R(b)?M(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&on(I)}function D(I){let b=I.textures;for(let H=0,ie=b.length;H<ie;H++){let te=b[H];if(R(te)&&te.mipmapsAutoUpdate===!0){let ce=E(I),ne=i.get(te).__webglTexture;t.bindTexture(ce,ne),M(ce),t.unbindTexture()}}}let pe=[];function ge(I){if(I.samples>0){if(ee(I)===!1){let b=I.textures,H=I.width,ie=I.height,te=n.COLOR_BUFFER_BIT,ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(I),J=b.length>1;if(J)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let me=0;me<b.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);let Pe=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,te,n.NEAREST),l===!0&&(pe.length=0,pe.push(n.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&pe.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);let Pe=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function ee(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xe(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function Ae(I,b){let H=I.colorSpace,ie=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Bo&&H!==qi&&(st.getTransfer(H)===dt?(ie!==ri||te!==Cn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",H)),b}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=q,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=de,this.setTexture2DArray=Se,this.setTexture3D=Ue,this.setTextureCube=ae,this.rebindTextures=An,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=We,this.useMultisampledRTT=ee,this.dispose=B}function T1(n,e){function t(i,s=qi){let r,o=st.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===Bu)return n.RGB;if(i===ri)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===zu)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===vc||i===Sc||i===Mc||i===bc||i===da||i===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===vc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mc)return r.COMPRESSED_R11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Ac||i===Ec||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===kc||i===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Hc||i===pa||i===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:w1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Tt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,y=typeof XRWebGLBinding<"u",p=new rf,m={},S=t.getContextAttributes(),R=null,M=null,E=[],v=[],g=new He,_=null,L=null,P=new en;P.viewport=new xt;let T=new en;T.viewport=new xt;let C=[P,T],A=new ac,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=E[j];return de===void 0&&(de=new Hr,E[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=E[j];return de===void 0&&(de=new Hr,E[j]=de),de.getGripSpace()},this.getHand=function(j){let de=E[j];return de===void 0&&(de=new Hr,E[j]=de),de.getHandSpace()};function k(j){let de=v.indexOf(j.inputSource);if(de===-1)return;let Se=E[de];Se!==void 0&&(Se.update(j.inputSource,j.frame,c||o),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let j=0;j<E.length;j++){let de=v[j];de!==null&&(v[j]=null,E[j].disconnect(de))}U=null,B=null,p.reset();for(let j in m)delete m[j];if(e.setRenderTarget(R),d=null,f=null,h=null,s=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,ae=null;S.depth&&(ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?wi:gi,Ue=S.stencil?Zs:ii);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Nn(f.textureWidth,f.textureHeight,{format:ri,type:Cn,depthTexture:new Hi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(j){for(let de=0;de<j.removed.length;de++){let Se=j.removed[de],Ue=v.indexOf(Se);Ue>=0&&(v[Ue]=null,E[Ue].disconnect(Se))}for(let de=0;de<j.added.length;de++){let Se=j.added[de],Ue=v.indexOf(Se);if(Ue===-1){for(let ke=0;ke<E.length;ke++)if(ke>=v.length){v.push(Se),Ue=ke;break}else if(v[ke]===null){v[ke]=Se,Ue=ke;break}if(Ue===-1)break}let ae=E[Ue];ae&&ae.connect(Se)}}function z(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,Se=j.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),A.near=T.near=P.near=de,A.far=T.far=P.far=Se,(U!==A.near||B!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,B=A.far),A.layers.mask=j.layers.mask|6,P.layers.mask=A.layers.mask&-5,T.layers.mask=A.layers.mask&-3;let Ue=j.parent,ae=A.cameras;z(A,Ue);for(let ke=0;ke<ae.length;ke++)z(ae[ke],Ue);A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),q(j,A,Ue)};function q(j,de,Se){Se===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(j){return m[j]};let oe=null;function fe(j,de){if(u=de.getViewerPose(c||o),x=de,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ue=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,Ue=!0);for(let Q=0;Q<Se.length;Q++){let ue=Se[Q],Re=null;if(d!==null)Re=d.getViewport(ue);else{let Ie=h.getViewSubImage(f,ue);Re=Ie.viewport,Q===0&&(e.setRenderTargetTextures(M,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(M))}let le=C[Q];le===void 0&&(le=new en,le.layers.enable(Q),le.viewport=new xt,C[Q]=le),le.matrix.fromArray(ue.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ue.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Re.x,Re.y,Re.width,Re.height),Q===0&&(A.matrix.copy(le.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ue===!0&&A.cameras.push(le)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Q=h.getDepthInformation(Se[0]);Q&&Q.isValid&&Q.texture&&p.init(Q,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Q=0;Q<Se.length;Q++){let ue=Se[Q].camera;if(ue){let Re=m[ue];Re||(Re=new Yo,m[ue]=Re);let le=h.getCameraImage(ue);Re.sourceTexture=le}}}}for(let Se=0;Se<E.length;Se++){let Ue=v[Se],ae=E[Se];Ue!==null&&ae!==void 0&&ae.update(Ue,de,c||o)}oe&&oe(j,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),x=null}let Ve=new vm;Ve.setAnimationLoop(fe),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},E1=new Mt,Im=new je;Im.set(-1,0,0,0,1,0,0,0,1);function R1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Xu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),R=S.envMap,M=S.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Im),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C1(n,e,t,i){let s={},r={};function o(S,R){let M=R.program;i.uniformBlockBinding(S,M,s[S.id])}function a(S,R){let M=s[S.id];M===void 0&&(x(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let E=R.program;i.updateUBOMapping(S,E);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let R=n.createBuffer(),M=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],M=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let v=0,g=M.length;v<g;v++){let _=M[v];if(Array.isArray(_))for(let L=0,P=_.length;L<P;L++)u(_[L],v,L,E);else u(_,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,R,M,E){if(f(S,R,M,E)===!0){let v=S.__offset,g=S.value;if(Array.isArray(g)){let _=0;for(let L=0;L<g.length;L++){let P=g[L],T=y(P,!0);h(P,S.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,S.__data)}}function h(S,R,M){typeof S=="number"||typeof S=="boolean"?R[M]=S:S.isMatrix3?(R[M]=S.elements[0],R[M+1]=S.elements[1],R[M+2]=S.elements[2],R[M+3]=0,R[M+4]=S.elements[3],R[M+5]=S.elements[4],R[M+6]=S.elements[5],R[M+7]=0,R[M+8]=S.elements[6],R[M+9]=S.elements[7],R[M+10]=S.elements[8],R[M+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-M),M):S.toArray(R,M)}function f(S,R,M,E){let v=S.value,g=R+"_"+M;if(Array.isArray(v)){E[g]===void 0&&(E[g]=[]);let _=E[g],L=!1;for(let P=0;P<v.length;P++)d(v[P],_,P)===!0&&(L=!0);return L}return d(v,E,g)}function d(S,R,M){if(R[M]===void 0)return typeof S=="number"||typeof S=="boolean"?R[M]=S:ArrayBuffer.isView(S)?R[M]=S.slice():R[M]=S.clone(),!0;{let E=R[M];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return R[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function x(S){let R=S.uniforms,M=0,E=16;for(let g=0,_=R.length;g<_;g++){let L=Array.isArray(R[g])?R[g]:[R[g]];for(let P=0,T=L.length;P<T;P++){let C=L[P],A=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(R[g])||Array.isArray(C.value),B=M;for(let F=0,V=A.length;F<V;F++){let z=A[F],q=y(z,U),oe=M%E,fe=oe%q.boundary,Ve=oe+fe;M+=fe,Ve!==0&&E-Ve<q.storage&&(M+=E-Ve),F===0&&(B=M),M+=q.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((M-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let v=M%E;return v>0&&(M+=E-v),S.__size=M,S.__cache={},this}function y(S,R){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let R=S.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function P1(){return Ai===null&&(Ai=new ql(I1,16,16,ms,si),Ai.name="DFG_LUT",Ai.minFilter=cn,Ai.magFilter=cn,Ai.wrapS=pi,Ai.wrapT=pi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var jc=class{constructor(e={}){let{canvas:t=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=d,p=new Set([pc,dc,fc]),m=new Set([Cn,ii,to,Zs,hc,uc]),S=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,g=[],_=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,T=!1,C=null,A=null,U=null,B=null;this._outputColorSpace=ln;let k=0,F=0,V=null,z=-1,q=null,oe=new xt,fe=new xt,Ve=null,j=new qe(0),de=0,Se=t.width,Ue=t.height,ae=1,ke=null,Be=null,Q=new xt(0,0,Se,Ue),ue=new xt(0,0,Se,Ue),Re=!1,le=new ls,Ie=new Yl,ze=!1,ot=!1,We=new Mt,Vt=new G,Ft=new xt,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Y(){return V===null?ae:1}let D=i;function pe(w,O){return t.getContext(w,O)}let ge,ye,ee,Xe,Ae,Ce,I,b,H,ie,te,ce,ne,J,K,me,Pe,N,$,se,he,ve,be;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),D===null){let O="webgl2";if(D=pe(O,w),D===null)throw pe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+w.message),w}function Je(){ge=new Vy(D),ge.init(),he=new T1(D,ge),ye=new Py(D,ge,e,he),ee=new M1(D,ge),ye.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),A=D.createFramebuffer(),U=D.createFramebuffer(),B=D.createFramebuffer(),Xe=new Xy(D),Ae=new l1,Ce=new b1(D,ge,ee,Ae,ye,he,Xe),I=new Gy(P),b=new Wg(D),ve=new Cy(D,b),H=new Hy(D,b,Xe,ve),ie=new Yy(D,H,b,ve,Xe),N=new qy(D,ye,Ce),K=new Ly(Ae),te=new a1(P,I,ge,ye,ve,K),ce=new R1(P,Ae),ne=new h1,J=new g1(ge),Pe=new Ry(P,I,ee,ie,x,l),me=new S1(P,ie,ye),be=new C1(D,Xe,ye,ee),$=new Iy(D,ge,Xe),se=new Wy(D,ge,Xe),Xe.programs=te.programs,P.capabilities=ye,P.extensions=ge,P.properties=Ae,P.renderLists=ne,P.shadowMap=me,P.state=ee,P.info=Xe}y!==Cn&&(L=new Jy(y,t.width,t.height,a,s,r));let re=new of(P,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w===void 0||w===ae||(ae=w,this.setSize(Se,Ue,!1))},this.getSize=function(w){return w.set(Se,Ue)},this.setSize=function(w,O,Z=!0){if(re.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ue=O,t.width=Math.floor(w*ae),t.height=Math.floor(O*ae),Z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Se*ae,Ue*ae).floor()},this.setDrawingBufferSize=function(w,O,Z){Se=w,Ue=O,ae=Z,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(y===Cn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,O,Z,W){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,O,Z,W),ee.viewport(oe.copy(Q).multiplyScalar(Y()).round())},this.getScissor=function(w){return w.copy(ue)},this.setScissor=function(w,O,Z,W){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,O,Z,W),ee.scissor(fe.copy(ue).multiplyScalar(Y()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(w){ee.setScissorTest(Re=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let W=0;if(w){let X=!1;if(V!==null){let xe=V.texture.format;X=p.has(xe)}if(X){let xe=V.texture.type,De=m.has(xe),_e=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ge=_e.r,Ke=_e.g,it=_e.b;De?(S[0]=Ge,S[1]=Ke,S[2]=it,S[3]=Ee,D.clearBufferuiv(D.COLOR,0,S)):(R[0]=Ge,R[1]=Ke,R[2]=it,R[3]=Ee,D.clearBufferiv(D.COLOR,0,R))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),L!==null&&L.dispose(),Pe.dispose(),ne.dispose(),J.dispose(),Ce.dispose(),Ae.dispose(),I.dispose(),ie.dispose(),H.dispose(),ve.dispose(),be.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",zf),re.removeEventListener("sessionend",kf),Ts.stop()};function Qe(w){w.preventDefault(),ko("WebGLRenderer: Context Lost."),T=!0}function Oe(){ko("WebGLRenderer: Context Restored."),T=!1;let w=Xe.autoReset,O=me.enabled,Z=me.autoUpdate,W=me.needsUpdate,X=me.type;Je(),Xe.autoReset=w,me.enabled=O,me.autoUpdate=Z,me.needsUpdate=W,me.type=X}function Te(w){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let O=w.target;O.removeEventListener("dispose",et),Bt(O)}function Bt(w){Jn(w),Ae.remove(w)}function Jn(w){let O=Ae.get(w).programs;O!==void 0&&(O.forEach(function(Z){te.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,W,X,xe){O===null&&(O=on);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=E0(w,O,Z,W,X);ee.setMaterial(W,De);let Ee=Z.index,Ge=1;if(W.wireframe===!0){if(Ee=H.getWireframeAttribute(Z),Ee===void 0)return;Ge=2}let Ke=Z.drawRange,it=Z.attributes.position,Fe=Ke.start*Ge,nt=(Ke.start+Ke.count)*Ge;xe!==null&&(Fe=Math.max(Fe,xe.start*Ge),nt=Math.min(nt,(xe.start+xe.count)*Ge)),Ee!==null?(Fe=Math.max(Fe,0),nt=Math.min(nt,Ee.count)):it!=null&&(Fe=Math.max(Fe,0),nt=Math.min(nt,it.count));let Dt=nt-Fe;if(Dt<0||Dt===1/0)return;ve.setup(X,W,_e,Z,Ee);let _t,mt=$;if(Ee!==null&&(_t=b.get(Ee),mt=se,mt.setIndex(_t)),X.isMesh)W.wireframe===!0?(ee.setLineWidth(W.wireframeLinewidth*Y()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(X.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),ee.setLineWidth(dn*Y()),X.isLineSegments?mt.setMode(D.LINES):X.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else X.isPoints?mt.setMode(D.POINTS):X.isSprite&&mt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dn=X._multiDrawStarts,Ne=X._multiDrawCounts,Mn=X._multiDrawCount,ut=Ee?b.get(Ee).bytesPerElement:1,ws=Ae.get(W).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)ws.setValue(D,"_gl_DrawID",pn),mt.render(dn[pn]/ut,Ne[pn])}else if(X.isInstancedMesh)mt.renderInstances(Fe,Dt,X.count);else if(Z.isInstancedBufferGeometry){let dn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,dn);mt.renderInstances(Fe,Dt,Ne)}else mt.render(Fe,Dt)};function Bf(w,O,Z,W){C!==null&&w.isNodeMaterial&&C.setObject(W,w),ze===!0&&K.setState(w,Z,!1),w.transparent===!0&&w.side===Yt&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,vo(w,O,W),w.side=ds,w.needsUpdate=!0,vo(w,O,W),w.side=Yt):vo(w,O,W)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),C!==null&&C.renderStart(w,O,Z),v=J.get(Z),v.init(O),_.push(v),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),w!==Z&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),ot=this.localClippingEnabled,ze=K.init(this.clippingPlanes,ot),ze===!0&&K.setGlobalState(this.clippingPlanes,O),C!==null&&me.render(v.state.shadowsArray,Z,O);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){let _e=xe[De];Bf(_e,Z,O,X),W.add(_e)}else Bf(xe,Z,O,X),W.add(xe)}),v=_.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(w,O,Z=null){let W=this.compile(w,O,Z);return new Promise(X=>{function xe(){if(W.forEach(function(De){let Ee=Ae.get(De).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(De)}),W.size===0){X(w);return}setTimeout(xe,10)}ge.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Sh=null;function w0(w){Sh&&Sh(w)}function zf(){Ts.stop()}function kf(){Ts.start()}let Ts=new vm;Ts.setAnimationLoop(w0),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(w){Sh=w,re.setAnimationLoop(w),w===null?Ts.stop():Ts.start()},re.addEventListener("sessionstart",zf),re.addEventListener("sessionend",kf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(w,O);let Z=re.enabled===!0&&re.isPresenting===!0,W=L!==null&&(V===null||Z)&&L.begin(P,V);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,O,V),v=J.get(w,_.length),v.init(O),v.state.textureUnits=Ce.getTextureUnits(),_.push(v),We.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ie.setFromArrayCamera(O):le.setFromProjectionMatrix(We,Hn,O.reversedDepth),ot=this.localClippingEnabled,ze=K.init(this.clippingPlanes,ot),E=ne.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let De=P.xr.getDepthSensingMesh();De!==null&&Mh(De,O,-1/0,P.sortObjects)}Mh(w,O,0,P.sortObjects),E.finish(),C!==null&&C.updateLights(v.state.lightsArray),P.sortObjects===!0&&E.sort(ke,Be),An=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,An&&Pe.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ze===!0&&K.beginShadows();let X=v.state.shadowsArray;if(me.render(X,w,O),ze===!0&&K.endShadows(),(W&&L.hasRenderPass())===!1){let De=E.opaque,_e=E.transmissive;if(v.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(_e.length>0)for(let Ge=0,Ke=Ee.length;Ge<Ke;Ge++){let it=Ee[Ge];Vf(De,_e,w,it)}An&&Pe.render(w);for(let Ge=0,Ke=Ee.length;Ge<Ke;Ge++){let it=Ee[Ge];Gf(E,w,it,it.viewport)}}else _e.length>0&&Vf(De,_e,w,O),An&&Pe.render(w),Gf(E,w,O)}V!==null&&F===0&&(Ce.updateMultisampleRenderTarget(V),Ce.updateRenderTargetMipmap(V)),W&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,O),ve.resetDefaultState(),z=-1,q=null,_.pop(),_.length>0?(v=_[_.length-1],Ce.setTextureUnits(v.state.textureUnits),ze===!0&&K.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,C!==null&&C.renderEnd()};function Mh(w,O,Z,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let De=O.isArrayCamera?Ie:le;if(!w.frustumCulled||w.intersectsFrustum(De)){W&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(We);let _e=ie.update(w),Ee=w.material;Ee.visible&&E.push(w,_e,Ee,Z,Ft.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let De=O.isArrayCamera?Ie:le;if(!w.frustumCulled||w.intersectsFrustum(De)){let _e=ie.update(w),Ee=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ft.copy(_e.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(We)),Array.isArray(Ee)){let Ge=_e.groups;for(let Ke=0,it=Ge.length;Ke<it;Ke++){let Fe=Ge[Ke],nt=Ee[Fe.materialIndex];nt&&nt.visible&&E.push(w,_e,nt,Z,Ft.z,Fe,O)}}else Ee.visible&&E.push(w,_e,Ee,Z,Ft.z,null,O)}}}let xe=w.children;for(let De=0,_e=xe.length;De<_e;De++)Mh(xe[De],O,Z,W)}function Gf(w,O,Z,W){let{opaque:X,transmissive:xe,transparent:De}=w;v.setupLightsView(Z),ze===!0&&K.setGlobalState(P.clippingPlanes,Z),W&&ee.viewport(oe.copy(W)),X.length>0&&Ba(X,O,Z),xe.length>0&&Ba(xe,O,Z),De.length>0&&Ba(De,O,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Vf(w,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Fe=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Nn(1,1,{generateMipmaps:!0,type:Fe?si:Cn,minFilter:Xi,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let xe=v.state.transmissionRenderTarget[W.id],De=W.viewport||oe;xe.setSize(De.z*P.transmissionResolutionScale,De.w*P.transmissionResolutionScale);let _e=P.getRenderTarget(),Ee=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(j),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),An&&Pe.render(Z);let Ke=P.toneMapping;P.toneMapping=Ti;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),ze===!0&&K.setGlobalState(P.clippingPlanes,W),Ba(w,Z,W),Ce.updateMultisampleRenderTarget(xe),Ce.updateRenderTargetMipmap(xe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let nt=0,Dt=O.length;nt<Dt;nt++){let _t=O[nt],{object:mt,geometry:dn,material:Ne,group:Mn}=_t;if(Ne.side===Yt&&mt.layers.test(W.layers)){let ut=Ne.side;Ne.side=wn,Ne.needsUpdate=!0,Hf(mt,Z,W,dn,Ne,Mn),Ne.side=ut,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ce.updateMultisampleRenderTarget(xe),Ce.updateRenderTargetMipmap(xe))}P.setRenderTarget(_e,Ee,Ge),P.setClearColor(j,de),it!==void 0&&(W.viewport=it),P.toneMapping=Ke}function Ba(w,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,xe=w.length;X<xe;X++){let De=w[X],{object:_e,geometry:Ee,group:Ge}=De,Ke=De.material;Ke.allowOverride===!0&&W!==null&&(Ke=W),_e.layers.test(Z.layers)&&Hf(_e,O,Z,Ee,Ke,Ge)}}function Hf(w,O,Z,W,X,xe){C!==null&&X.isNodeMaterial&&C.setObject(w,X),w.onBeforeRender(P,O,Z,W,X,xe),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(P,O,Z,W,w,xe),X.transparent===!0&&X.side===Yt&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,P.renderBufferDirect(Z,O,W,X,w,xe),X.side=ds,X.needsUpdate=!0,P.renderBufferDirect(Z,O,W,X,w,xe),X.side=Yt):P.renderBufferDirect(Z,O,W,X,w,xe),w.onAfterRender(P,O,Z,W,X,xe)}function Wf(w){let O=0;for(let Z of w)Z.texture!==null&&O++;return O}function vo(w,O,Z){O.isScene!==!0&&(O=on);let W=Ae.get(w),X=v.state.lights,xe=v.state.shadowsArray,De=X.state.version,_e=te.getParameters(w,X.state,xe,O,Z,v.state.lightProbeGridArray),Ee=te.getProgramCacheKey(_e),Ge=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=I.get(w.envMap||W.environment,Ke),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",et),Ge=new Map,W.programs=Ge,W.programVariants=new Map);let it=Ge.get(Ee);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===De)return qf(w,_e),it}else _e.uniforms=te.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,Z,_e),w.onBeforeCompile(_e,P),it=te.acquireProgram(_e,Ee),Ge.set(Ee,it),W.uniforms=_e.uniforms;let Fe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=K.uniform),qf(w,_e),W.needsLights=C0(w),W.lightsStateVersion=De,W.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.sunLights.value=X.state.sun,Fe.sunLightShadows.value=X.state.sunShadow,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.sunShadowMatrix.value=X.state.sunShadowMatrix,Fe.sunShadowCascade.value=X.state.sunShadowCascade,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Wf(v.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function A0(w,O,Z,W,X){let xe=Ae.get(w),De=xe.currentProgram.id+","+W+","+X,_e=xe.programVariants.get(De);return _e===void 0?(_e=vo(w,O,Z),xe.programVariants.set(De,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=X),_e}function Xf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=no.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function qf(w,O){let Z=Ae.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function E0(w,O,Z,W,X){O.isScene!==!0&&(O=on),Ce.resetTextureUnits();let xe=O.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:st.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ge=I.get(W.envMap||De,Ee),Ke=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,Dt=!!Z.morphAttributes.color,_t=Ti;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_t=P.toneMapping);let mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dn=mt!==void 0?mt.length:0,Ne=Ae.get(W),Mn=v.state.lights;if(ze===!0&&(ot===!0||w!==q)){let vt=w===q&&W.id===z;K.setState(W,w,vt)}let ut=!1,ws=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Mn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ge||W.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==it||Ne.morphTargets!==Fe||Ne.morphNormals!==nt||Ne.morphColors!==Dt||Ne.morphTargetsCount!==dn||Ne.numLightProbeGrids!==Wf(v.state.lightProbeGridArray)?ut=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==_t)&&(ws=!0):(ut=!0,Ne.__version=W.version);let pn=Ne.currentProgram;(ut===!0||ws===!0)&&(pn=ws===!0?A0(W,O,X,_e,_t):vo(W,O,X),C&&W.isNodeMaterial&&C.onUpdateProgram(W,pn,Ne));let za=!1,Ki=!1,As=!1,lt=pn.getUniforms(),jt=Ne.uniforms;if(ee.useProgram(pn.program)&&(za=!0,Ki=!0,As=!0),W.id!==z&&(z=W.id,Ki=!0),za||q!==w){ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",w.projectionMatrix),lt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Ht=lt.map.cameraPosition;Ht!==void 0&&Ht.setValue(D,Vt.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,Ki=!0,As=!0)}if(Ne.needsLights&&(Mn.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",Mn.state.sunShadowMap,Ce),Mn.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",Mn.state.directionalShadowMap,Ce),Mn.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",Mn.state.spotShadowMap,Ce),Mn.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",Mn.state.pointShadowMap,Ce)),X.isSkinnedMesh){lt.setOptional(D,X,"bindMatrix"),lt.setOptional(D,X,"bindMatrixInverse");let vt=X.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),lt.setValue(D,"boneTexture",vt.boneTexture,Ce))}X.isBatchedMesh&&(lt.setOptional(D,X,"batchingTexture"),lt.setValue(D,"batchingTexture",X._matricesTexture,Ce),lt.setOptional(D,X,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",X._indirectTexture,Ce),lt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",X._colorsTexture,Ce));let Kn=Z.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&N.update(X,Z,pn),(Ki||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,lt.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(jt.envMapIntensity.value=O.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=P1()),Ki){if(lt.setValue(D,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&R0(jt,As),xe&&W.fog===!0&&ce.refreshFogUniforms(jt,xe),ce.refreshMaterialUniforms(jt,W,ae,Ue,v.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let vt=M,Ht=0;for(let hi of v.state.lightProbeGridArray)hi.texture!==null&&(vt.textures[Ht]=hi.texture,vt.min[Ht]=hi.boundingBox.min,vt.max[Ht]=hi.boundingBox.max,vt.resolution[Ht]=hi.resolution,vt.intensity[Ht]=hi.intensity,Ht++);for(let hi in vt)vt[hi].length=Ht;jt.probesSH.value=vt.textures,jt.probesMin.value=vt.min,jt.probesMax.value=vt.max,jt.probesResolution.value=vt.resolution,jt.probesIntensity.value=vt.intensity}no.upload(D,Xf(Ne),jt,Ce)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(no.upload(D,Xf(Ne),jt,Ce),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(D,"center",X.center),lt.setValue(D,"modelViewMatrix",X.modelViewMatrix),lt.setValue(D,"normalMatrix",X.normalMatrix),lt.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let vt=W.uniformsGroups;for(let Ht=0,hi=vt.length;Ht<hi;Ht++){let Zf=vt[Ht];be.update(Zf,pn),be.bind(Zf,pn)}}return pn}function R0(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function C0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,O,Z){let W=Ae.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ae.get(w.texture).__webglTexture=O,Ae.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=Ae.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){V=w,k=O,F=Z;let W=null,X=!1,xe=!1;if(w){let _e=Ae.get(w);if(_e.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(D.FRAMEBUFFER,_e.__webglFramebuffer),oe.copy(w.viewport),fe.copy(w.scissor),Ve=w.scissorTest,ee.viewport(oe),ee.scissor(fe),ee.setScissorTest(Ve),z=-1;return}else if(_e.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(_e.__hasExternalTextures)Ce.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(_e.__boundDepthTexture!==Ke){if(Ke!==null&&Ae.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let Ge=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?W=Ge[O][Z]:W=Ge[O],X=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?W=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[Z]:W=Ge,oe.copy(w.viewport),fe.copy(w.scissor),Ve=w.scissorTest}else oe.copy(Q).multiplyScalar(ae).round(),fe.copy(ue).multiplyScalar(ae).round(),Ve=Re;if(Z!==0&&(W=A),ee.bindFramebuffer(D.FRAMEBUFFER,W)&&ee.drawBuffers(w,W),ee.viewport(oe),ee.scissor(fe),ee.setScissorTest(Ve),X){let _e=Ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,Z)}else if(xe){let _e=O;for(let Ee=0;Ee<w.textures.length;Ee++){let Ge=Ae.get(w.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,Ge.__webglTexture,Z,_e)}}else if(w!==null&&Z!==0){let _e=Ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,Z)}z=-1};function Yf(w){let O=Ae.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ye.textureFormatReadable(w.format),O.__typeReadable=ye.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,W,X,xe,De,_e=0){if(!(w&&w.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ge=ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);try{let Ke=w.textures[_e],it=Ke.format,Fe=Ke.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let nt=Yf(Ke);if(nt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&Z>=0&&Z<=w.height-X&&D.readPixels(O,Z,W,X,he.convert(it),he.convert(Fe),xe)}finally{ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,W,X,xe,De,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=w.width-W&&Z>=0&&Z<=w.height-X){let Ge=ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);let Ke=w.textures[_e],it=Ke.format,Fe=Ke.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let nt=Yf(Ke);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),D.readPixels(O,Z,W,X,he.convert(it),he.convert(Fe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ge);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wp(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Dt),D.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(w.image.width*W),xe=Math.floor(w.image.height*W),De=O!==null?O.x:0,_e=O!==null?O.y:0;Ce.setTexture2D(w,0),ee.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,De,_e,X,xe),ee.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,W=null,X=0,xe=0){let De,_e,Ee,Ge,Ke,it,Fe,nt,Dt,_t=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(Z!==null)De=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,Ke=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let lt=Math.pow(2,-X);De=Math.floor(w.width*lt),_e=Math.floor(w.height*lt),w.isDataArrayTexture?Ee=_t.depth:w.isData3DTexture?Ee=Math.floor(_t.depth*lt):Ee=1,Ge=0,Ke=0,it=0}W!==null?(Fe=W.x,nt=W.y,Dt=W.z):(Fe=0,nt=0,Dt=0);let mt=he.convert(O.format),dn=he.convert(O.type),Ne;O.isData3DTexture?(Ce.setTexture3D(O,0),Ne=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ce.setTexture2DArray(O,0),Ne=D.TEXTURE_2D_ARRAY):(Ce.setTexture2D(O,0),Ne=D.TEXTURE_2D),ee.activeTexture(D.TEXTURE0),ee.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),ee.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ee.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Mn=ee.getParameter(D.UNPACK_ROW_LENGTH),ut=ee.getParameter(D.UNPACK_IMAGE_HEIGHT),ws=ee.getParameter(D.UNPACK_SKIP_PIXELS),pn=ee.getParameter(D.UNPACK_SKIP_ROWS),za=ee.getParameter(D.UNPACK_SKIP_IMAGES);ee.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),ee.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),ee.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),ee.pixelStorei(D.UNPACK_SKIP_IMAGES,it);let Ki=w.isDataArrayTexture||w.isData3DTexture,As=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let lt=Ae.get(w),jt=Ae.get(O),Kn=Ae.get(lt.__renderTarget),vt=Ae.get(jt.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)Ki&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,X,it+Ht),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(O).__webglTexture,xe,Dt+Ht)),D.blitFramebuffer(Ge,Ke,Ge+De,Ke+_e,Fe,nt,Fe+De,nt+_e,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ae.has(w)){let lt=Ae.get(w),jt=Ae.get(O);ee.bindFramebuffer(D.READ_FRAMEBUFFER,U),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let Kn=0;Kn<Ee;Kn++)Ki?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,X,it+Kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,X),As?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,xe,Dt+Kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,xe),X!==0?D.blitFramebuffer(Ge,Ke,Ge+De,Ke+_e,Fe,nt,Fe+De,nt+_e,D.COLOR_BUFFER_BIT,D.NEAREST):As?D.copyTexSubImage3D(Ne,xe,Fe,nt,Dt+Kn,Ge,Ke,De,_e):D.copyTexSubImage2D(Ne,xe,Fe,nt,Ge,Ke,De,_e);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else As?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ne,xe,Fe,nt,Dt,De,_e,Ee,mt,dn,_t.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ne,xe,Fe,nt,Dt,_t.width,_t.height,Ee,mt,_t.data):D.texSubImage3D(Ne,xe,Fe,nt,Dt,De,_e,Ee,mt,dn,_t):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Fe,nt,De,_e,mt,dn,_t.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Fe,nt,_t.width,_t.height,mt,_t.data):D.texSubImage2D(D.TEXTURE_2D,xe,Fe,nt,De,_e,mt,dn,_t);ee.pixelStorei(D.UNPACK_ROW_LENGTH,Mn),ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut),ee.pixelStorei(D.UNPACK_SKIP_PIXELS,ws),ee.pixelStorei(D.UNPACK_SKIP_ROWS,pn),ee.pixelStorei(D.UNPACK_SKIP_IMAGES,za),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Ne),ee.unbindTexture()},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){k=0,F=0,V=null,ee.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function ro(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);let x=Pm(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Pm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?In:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Xt(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){let y=u.getComponent(f,x);a.setComponent(f+h,x,y)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var L1=new Float64Array(1),yw=new Int32Array(L1.buffer);var{sin:Wn,cos:oo,PI:hn}=Math;function Lm(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:l,ao:c,pool:u,geo:h,material:f,mesh:d,scene:x,mat:y,maps:p,machines:m,light:S,add:R,color:M,edge:E,black:v,gold:g,ivory:_,blue:L,tint:P,decal:T,slogans:C}=e,{level:A,room:U}=n,{w:B,h:k}=U,F=A===0||A===6,V=A===2,z=P(M,.21),q=P(M,.67),oe=y({map:S,color:M,...R,opacity:.76}),fe=y({map:p[n.data.emblem],alphaTest:.18});for(let Be of U.terrain){if(Be.style!=="post")continue;let{x:Q,z:ue,height:Re,rx:le}=Be;if(l(u,Q,.019,ue,4.1,4.1),F){t(Q,Re/2,ue,.79*le,Re,v,!1,.68*le);for(let Ie=0;Ie<12;Ie++){let ze=Ie*hn/6;t(Q+oo(ze)*.74*le,Re*.53,ue+Wn(ze)*.74*le,.055,Re-.68,Ie%3===0?g:q,Ie%3===0,.042,7)}for(let Ie of[.14,.36,.69,Re-.89,Re-.63,Re-.26])t(Q,Ie,ue,le,.21,q,!1,le*.94),t(Q,Ie+.105,ue,le,.035,_,!0);t(Q,Re+.13,ue,le*1.24,.56,v,!1,le*1.38),t(Q,Re+.14,ue,le*1.28,.16,M,!0),t(Q,(Re+7.5)/2,ue,.36,7.5-Re,z)}else if(A===8){o(Q,Re*.5,ue,le*1.94,Re,le*1.94,v);for(let Ie of[-1,1]){for(let ze=0;ze<5;ze++){let ot=.58+ze*1.02;o(Q,ot,ue+Ie*.97*le,1.76*le,.955,.06,ze%2?1916246:3166832),o(Q,ot+.26,ue+Ie*(le+.03),.68,.087,.093,q),o(Q,ot+.29,ue+Ie*(le+.055),.63,.036,.065,_,!0),o(Q,ot-.17,ue+Ie*(le+.01),.61,.23,.041,ze===4?E:10076103);for(let We of[0,1])o(Q,ot-.13-.08*We,ue+Ie*(le+.034),We?.27:.44,.036,.013,v)}for(let ze of[-1,1])o(Q+ze*.92*le,Re*.5,ue+Ie*.96*le,.041,Re-.03,.08,M,!0);T(fe,Q+Ie*(le+.01),3.68,ue,1.36,1.36,Ie*hn/2)}o(Q,Re-.09,ue,2*le,.13,2*le,M,!0);for(let Ie=0;Ie<6;Ie++){let ze=Wn(Ie*1.5+Q+ue)*.24;o(Q,Re+.09+Ie*.173,ue,1.14,.155,.85,_,!1,ze),o(Q,Re+.166+Ie*.173,ue,1.18,.024,.92,Ie%2?E:q,!1,ze)}}else if(A===4||A===7){for(let Ie of[-1,1])for(let ze of[-1,1]){let ot=ze===1?0:hn/2;t(Q+Ie*le*.77,3.56,ue+ze*le*.77,.071,7.12,q);for(let We=0;We<8;We++)o(Q+Ie*Wn(ot)*le*.77,.45+.88*We,ue+Ie*oo(ot)*le*.77,Math.hypot(1.54*le,.89),.051,.051,We%2?M:z,!0,ot,We%2?.76:-.76)}if(A===4){o(Q,1.3,ue,2*le,2.6,2*le,v);for(let Ie of[-1,1])for(let ze of[.66,1.86])for(let ot=0;ot<4;ot++){let We=.58-.14*ot;i(ot===1?r:s,new At(We,We,.06,24).rotateX(hn/2),[3817819,E,1446696,5261147][ot],Q,ze,ue+Ie*(le+ot*.062))}}}else{t(Q,.5*Re,ue,le,Re,A===2?E:v,!1,le,10);for(let Ie of[.21,.44,2.75,3.09,Re-.44,Re-.09])t(Q,Ie,ue,le*1.1,.17,v),t(Q,Ie+.012,ue,le*1.13,.054,M,!0);for(let Ie of[-1,1])if(T(fe,Q,1.63,ue+Ie*(le+.016),le*1.46,le*1.46,Ie===1?0:hn),A===3||A===5)for(let ze=0;ze<11;ze++)o(Q+Ie*(le+.014),.59+ze*.174,ue,.034,.078,le*1.18,ze%4?M:E,!0),o(Q+Ie*le*.82,.59+ze*.174,ue+le*.64,.095,.081,.09,ze%3?E:_,!0)}a(M,Q,3.17,ue,2.53,.48)}let Ve=A===1?4.63:4.96,j=-k*.69,de=new gt;x.add(de),de.position.set(0,Ve,j);let Se=f({color:g,emissive:8406551,flatShading:!0}),Ue=y({color:_});function ae(Be,Q,ue=0,Re=0,le=0){return d(Q,h(Be),ue,Re,le,de)}function ke(Be,Q,ue){return ae(new Mi(Be,Q,8,48),ue)}if(A===0){ae(new At(1.14,1.04,.55,16),Se,0,-.29);for(let Be of[-.55,-.07])ke(1.11,.058,Ue).rotation.x=hn/2;for(let Be=0;Be<10;Be++){let Q=Be*hn/5,ue=Be%2?.64:1.12;ae(new Hs(.46,ue,4),Se,Wn(Q)*1.134,ue*.5-.12,oo(Q)*1.134).rotation.y=Q,ae(new Jr(.115),Ue,Wn(Q)*1.13,ue-.07,oo(Q)*1.13),ae(new Jr(.166),y({color:16719984}),Wn(Q)*1.14,-.3,oo(Q)*1.14)}de.rotation.x=.21}else if(A===1)ae(new At(1.72,1.72,.14,48),Se),ae(new Si(1.73,48),y({map:p.planet,side:Yt}),0,.079).rotation.x=-hn/2,ke(2.03,.031,Ue).rotation.x=hn/2,ke(2.24,.023,y({color:L})).rotation.x=1.29,ae(new Jo(.29,1),Se,2.04),de.rotation.x=.47;else if(A===3||A===7){let Be=ae(new $o(1,32,16),A===3?Se:Ue);Be.scale.y=A===3?1.33:1;for(let Q=0;Q<3;Q++)ke(1.53+Q*.23,.032,y({color:Q===1?E:M})).rotation.set(1.22,.6,Q*hn/3)}else if(A===8){let Be=y({color:529197}),Q=y({color:M});ae(new At(1.41,1.41,.23,48).rotateX(hn/2),Be),ke(1.41,.092,Se),ke(1.56,.026,Q);for(let We=0;We<12;We++){let Vt=We*hn/6;ae(new ft(We%3?.063:.13,We%3?.15:.26,.03),We%3?Ue:Q,1.18*Wn(Vt),1.18*oo(Vt),.136).rotation.z=-Vt}let ue=(We,Vt,Ft,on)=>ae(new ft(Vt,We,.04).translate(0,We*.5-.09,0),Ft,0,0,on),Re=ue(.81,.14,Ue,.18),le=ue(1.16,.094,Q,.23),Ie=ue(1.39,.037,y({color:16730692}),.28);ae(new At(.121,.121,.09,20).rotateX(hn/2),Se,0,0,.31);let ze=0,ot=0;m.push(We=>{ze+=Math.max(0,We-ot)*(n.boss.enraged?2:1),ot=We,Q.color.set(n.boss.enraged?16736399:M),Re.rotation.z=-hn*(9+ze/60)/6,le.rotation.z=-hn*ze/30,Ie.rotation.z=-hn*ze*2})}else ke(1.39,.094,Se),ke(1.58,.028,Ue),ae(new Si(1.38,48),y({color:v})),ae(new Tt(2.24,2.24),fe,0,0,.05);if(a(M,0,0,0,5.84,.38,de),m.push(Be=>{de.position.y=Ve+.17*Wn(Be*1.9),de.rotation.y=A===0||A===1||A===3||A===7?Be*.61:.38*Wn(Be*1.41),de.rotation.z=.132*Wn(Be*1.32)}),!V)for(let Be of[-1,1]){let Q=Be*k*.48;o(0,6.76,Q,1.85*B,.48,.67,v),o(0,6.52,Q,1.85*B,.072,.74,E,!0);for(let ue=-3;ue<=3;ue++){let Re=ue*B*.244;t(Re,6.23,Q,.37,.55,v,!1,.26),t(Re,5.99,Q,.345,.097,M,!0),T(oe,Re,5.97,Q+.33,2.74,2.74),l(u,Re,.018,Q,5.73,4.2)}}if(A===4)for(let Be of[-1,1])for(let Q=0;Q<11;Q++){let ue=Be*(2.56+Q*.52),Re=d(y({color:Q%3===0?E:M}),h(new ft(.34,1,.22)),ue,2.36,-8.6);m.push(le=>{let Ie=.37+(1+Wn(Q*.81+le*7))*(.46+n.boss.pulse*2.52);Re.scale.y=Ie,Re.position.y=1.4+Ie/2})}if(A===5||A===3)for(let Be of[-1,1]){let Q=Be*(A===3?6.66:4.21);o(Q,5.21,0,.45,.41,k*1.8,v),o(Q,5,0,.46,.073,k*1.8,M,!0);for(let ue=0;ue<5;ue++){let Re=k*(ue-2)*.335;t(Q,4.66,Re,.029,.79,_);let le=new Nt(new Pt({map:p[A===5?5:2],transparent:!0,depthWrite:!1}));x.add(le),e.surface.push(le.material),le.position.set(Q,3.93,Re),le.scale.setScalar(1.07),m.push(Ie=>{le.material.rotation=.14*Wn(Ie*2+ue)})}}for(let Be of[-1,1]){let Q=Be*(B-.49);o(Q,3.97,0,.15,1.04,8,v),T(C[Be<0?0:1],Q-Be*.085,3.97,0,7.68,.92,-Be*hn/2)}}var{PI:oi,sin:af,cos:D1,abs:ww,max:lf,min:N1}=Math,U1=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["ROOM 09   /   QUICK SYNC","SLIDE 1 OF 614   /   WELCOME"]];function Dm(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:l,data:c}=n,{w:u,h}=l,{color:f,base:d}=c,x=n.level,y=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45"][x],p="#5bffff",m="#fff4c4",S="#ffae30",R="#0c0c22",M=(Y,D)=>new qe(Y).multiplyScalar(D),E=new Map,v=(Y={})=>{let D=new Qo(Y);return r.push(D),D},g=v({vertexColors:!0,flatShading:!0}),_=t({vertexColors:!0});e.add(new Ws(13820415,14990335,1.41));let L=new fs(16772570,2.21);L.position.set(6,13,9),e.add(L);let P=new fs(f,1.64);P.position.set(-7,4,-5),e.add(P);let T=new Xs(16755298,0,5.25);e.add(T),o.push(Y=>{let D=n.p;T.position.set(D.x+af(D.a)*.9,D.y+.7,D.z-D1(D.a)*.9),T.intensity=lf(0,1-10*(Y-n.shotAt))*6});let C=Y=>(r.push(Y),Y);function A(Y,D,pe,ge,ye,ee=e){let Xe=new at(D,Y);return ee.add(Xe),Xe.position.set(pe,ge,ye),Xe}function U(Y,D,pe,ge,ye,ee,Xe=0){D.rotateY(Xe),D.translate(ge,ye,ee);let Ae=new qe(pe),Ce=D.attributes.position,I=new Xt(new Float32Array(3*Ce.count),3);for(let b=0;b<Ce.count;b++)I.setXYZ(b,Ae.r,Ae.g,Ae.b);D.setAttribute("color",I),E.has(Y)||E.set(Y,[]),E.get(Y).push(D)}function B(Y,D,pe,ge,ye,ee,Xe,Ae=!1,Ce=0,I=0){U(Ae?_:g,new ft(ge,ye,ee).rotateZ(I),Xe,Y,D,pe,Ce)}function k(Y,D,pe,ge,ye,ee,Xe=!1,Ae=ge,Ce=16){U(Xe?_:g,new At(Ae,ge,ye,Ce),ee,Y,D,pe)}function F(Y,D,pe,ge,ye,ee,Xe=0){U(Y,new Tt(ye,ee).rotateX(-oi/2),16777215,D,pe,ge,Xe)}function V(Y,D,pe,ge,ye,ee,Xe=0){U(Y,new Tt(ye,ee),16777215,D,pe,ge,Xe)}let z={transparent:!0,depthWrite:!1,blending:Et},q=s(128,128,Y=>{let D=Y.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#ffffffff"),D.addColorStop(.29,"#ffffff73"),D.addColorStop(.62,"#ffffff22"),D.addColorStop(1,"#ffffff00"),Y.fillStyle=D,Y.fillRect(0,0,128,128)}),oe=new Map;function fe(Y,D,pe,ge,ye,ee=.6,Xe=e){let Ae=Y+":"+ee;if(!oe.has(Ae)){let I=new Pt({map:q,color:Y,opacity:ee,...z});r.push(I),oe.set(Ae,I)}let Ce=new Nt(oe.get(Ae));return Ce.position.set(D,pe,ge),Ce.scale.setScalar(ye),Xe.add(Ce),Ce}let Ve=t({map:q,color:f,...z,opacity:.55}),j=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),de=t({map:q,color:p,...z,opacity:.7}),Se=s(512,512,(Y,D)=>{Y.fillStyle=R,Y.fillRect(0,0,D,D);for(let pe=0;pe<4;pe++)for(let ge=0;ge<4;ge++){let ye=pe*128,ee=ge*128;Y.fillStyle=d,Y.fillRect(ye+1,ee+1,126,126),Y.fillStyle=(pe+ge)%2?"#b9b5fa1a":"#15123738",Y.fillRect(ye+1,ee+1,126,126),Y.fillStyle="#fafaff40",Y.fillRect(ye+2,ee+2,124,2),Y.fillRect(ye+2,ee+2,2,124),Y.fillStyle="#00002175",Y.fillRect(ye+2,ee+123,124,3);for(let Xe=0;Xe<12;Xe++)Y.fillRect(ye+8+Xe*9,ee+106,5,5);Y.fillStyle=f+"60";for(let Xe of[8,116])for(let Ae of[8,116])Y.fillRect(ye+Xe,ee+Ae,4,4)}});Se.wrapS=Se.wrapT=ks,Se.anisotropy=8;let Ue=v({map:Se}),ae=s(512,256,Y=>{let D=Y.createLinearGradient(0,0,0,256);D.addColorStop(0,"#09091d"),D.addColorStop(.3,d),D.addColorStop(.75,"#131426"),D.addColorStop(1,"#000211"),Y.fillStyle=D,Y.fillRect(0,0,512,256),Y.lineWidth=6,Y.strokeStyle=R,Y.strokeRect(4,2,504,252),Y.strokeStyle=f+"72",Y.lineWidth=2,Y.strokeRect(24,38,464,184);for(let ye=0;ye<2;ye++){let ee=ye*398+30;Y.fillStyle="#000519",Y.fillRect(ee,48,55,148);for(let Xe=0;Xe<8;Xe++)Y.fillStyle="#384364",Y.fillRect(ee+2,53+Xe*18,51,8),Y.fillStyle="#73779c",Y.fillRect(ee+2,53+Xe*18,51,2)}for(let ye of[102,389])for(let ee of[51,169])Y.fillStyle="#737290",Y.fillRect(ye,ee,14,14);Y.fillStyle=f,Y.fillRect(29,14,451,5),Y.fillStyle=y,Y.fillRect(25,228,462,6),Y.save(),Y.translate(256,128);for(let ye=0;ye<4;ye++)Y.rotate(oi/2),Y.fillStyle=f+"70",Y.fillRect(-64,-64,105,4);let pe=i[c.emblem],ge=pe.image;Y.drawImage(ge,ge.width*pe.offset.x,ge.height*(1-pe.offset.y-pe.repeat.y),ge.width*pe.repeat.x,ge.height*pe.repeat.y,-52,-52,104,104),Y.restore()});ae.wrapS=ks,ae.anisotropy=4;let ke=v({map:ae}),Be=s(256,512,(Y,D,pe)=>{Y.fillStyle="#13152a",Y.fillRect(0,0,D,pe);for(let ge of[6,231]){Y.fillStyle=f,Y.fillRect(ge,0,19,pe),Y.fillStyle=R;for(let ye=0;ye<512;ye+=32)Y.fillRect(ge,ye,19,9)}for(let ge=8;ge<pe;ge+=32)Y.fillStyle="#343249",Y.fillRect(33,ge,190,8);for(let ge=0;ge<3;ge++)Y.strokeStyle=ge===1?"#fffdd1":f,Y.lineWidth=16,Y.beginPath(),Y.moveTo(63,ge*153+125),Y.lineTo(128,ge*153+66),Y.lineTo(193,ge*153+125),Y.stroke()});Be.anisotropy=8;let Q=t({map:Be});function ue(Y){let D=s(768,110,(pe,ge,ye)=>{pe.fillStyle="#08091b",pe.fillRect(0,0,ge,ye),pe.fillStyle=y,pe.fillRect(0,0,ge,6),pe.fillRect(0,104,ge,6),pe.font="67px Display",pe.textAlign="center",pe.fillStyle=m,pe.fillText(Y,384,79,705),pe.fillStyle=f;for(let ee of[7,748])pe.fillRect(ee,17,13,76)});return D.anisotropy=4,t({map:D})}let Re=U1[x].map(ue);for(let Y of l.terrain){let{x:D,z:pe,rx:ge,rz:ye,height:ee,style:Xe}=Y,Ae=ge*2,Ce=ye*2;if(F(j,D,.006,pe,Ae*1.83+1.5,Ce*1.83+1.5),Xe==="post")continue;let I=new ft(Ae,ee,Ce),b=I.attributes.position,H=I.attributes.uv;for(let ne=0;ne<b.count;ne++){let J=Es(Y,D+b.getX(ne),pe+b.getZ(ne));b.setY(ne,b.getY(ne)>0?lf(.002,J):0);let K=Math.floor(ne/4);H.setX(ne,H.getX(ne)*lf(1,Math.round((K<2?Ce:Ae)/2.48)))}I.computeVertexNormals(),U(ke,I,16777215,D,0,pe);let ie=new Tt(Ae+.012,Ce+.012).rotateX(-oi/2),te=ie.attributes.position,ce=ie.attributes.uv;for(let ne=0;ne<te.count;ne++){let J=ce.getX(ne),K=ce.getY(ne);te.setY(ne,Es(Y,D+te.getX(ne),pe+te.getZ(ne))+.009),Xe==="deck"?ce.setXY(ne,J*Ae/4,K*Ce/4):Y.az>0?ce.setXY(ne,1-J,1-K):Y.ax&&ce.setXY(ne,K,Y.ax>0?J:1-J)}if(ie.computeVertexNormals(),U(Xe==="deck"?Ue:Q,ie,16777215,D,0,pe),Xe!=="ramp"){for(let ne of[-1,1]){for(let[J,K,me]of[[ee-.12,.14,R],[ee-.057,.054,f],[.068,.048,y]])B(D,J,pe+ne*ye,Ae+.045,K,.035,me,!0),B(D+ne*ge,J,pe,.035,K,Ce+.045,me,!0);B(D,ee+.024,pe+ne*(ye-.108),Ae-.13,.018,.038,f,!0),B(D+ne*(ge-.108),ee+.024,pe,.038,.018,Ce-.13,f,!0),Ce>7&&Math.sign(D)!==ne&&V(Re[D<0?1:0],D+ne*(ge+.028),.68,pe,4.45,.61,ne*oi/2)}Ae>=5&&pe!==0&&V(Re[pe>0?1:0],D,ee*.51,pe-Math.sign(pe)*(ye+.031),N1(Ae-.6,5.2),.64,pe<0?0:oi)}}let le=s(384,384,Y=>{Y.translate(192,192);for(let[D,pe,ge]of[[182,8,p],[166,15,"#187dab"],[141,4,m]])Y.beginPath(),Y.arc(0,0,D,0,2*oi),Y.lineWidth=pe,Y.strokeStyle=ge,Y.stroke();for(let D=0;D<4;D++){Y.rotate(oi/2),Y.lineWidth=15,Y.strokeStyle=p;for(let pe of[84,120])Y.beginPath(),Y.moveTo(-46,pe-35),Y.lineTo(0,pe),Y.lineTo(46,pe-35),Y.stroke()}}),Ie=t({map:le,alphaTest:.4}),ze=t({color:p,...z}),ot=C(new Mi(.858,.018,5,32).rotateX(oi/2));for(let{x:Y,z:D}of l.pads){k(Y,.035,D,1,.07,R),k(Y,.047,D,1.018,.028,p,!0),F(Ie,Y,.076,D,1.97,1.97),F(de,Y,.081,D,3.6,3.6);let pe=A(ze,ot,Y,.2,D);fe(p,Y,.18,D,1.97,.58),o.push(ge=>{let ye=ge*1.32%1;pe.position.y=.12+.46*ye,pe.scale.setScalar(1-.32*ye),ze.opacity=.81*(1-ye)})}let We=s(192,192,(Y,D,pe)=>{Y.fillStyle=R,Y.beginPath(),Y.arc(96,96,92,0,2*oi),Y.fill(),Y.lineWidth=8,Y.strokeStyle=S,Y.stroke(),Y.fillStyle=m,Y.textAlign="center",Y.font="96px Impactful",Y.fillText("2\xD7",96,136)}),Vt=C(new Si(.435,32)),Ft=t({map:We}),on=C(new At(.46,.46,.125,24).rotateX(oi/2)),An=v({color:S,emissive:8139778,flatShading:!0});for(let Y of l.prizes){let{x:D,z:pe,y:ge}=Y,ye=new gt;e.add(ye),ye.position.set(D,0,pe),A(An,on,0,0,0,ye);for(let ee of[-1,1])A(Ft,Vt,0,0,.067*ee,ye).rotation.y=ee<0?oi:0;fe(S,0,0,0,2.66,.67,ye),F(Ve,D,ge+.032,pe,2.2,2.2),o.push(ee=>{ye.visible=!Y.wait&&Math.hypot(D-n.boss.x,pe-n.boss.z)>1.25,ye.position.y=ge+.87+.128*af(ee*3.82+D),ye.rotation.y=ee*2.14+D,ye.rotation.z=.145*af(3*ee)})}Lm(n,{surface:r,cylinder:k,stamp:U,painted:g,lit:_,box:B,glow:fe,flat:F,ao:j,pool:Ve,geo:C,material:v,mesh:A,scene:e,mat:t,maps:i,machines:o,light:q,add:z,color:f,edge:y,black:R,gold:S,ivory:m,blue:p,tint:M,decal:V,label:ue,slogans:Re});for(let[Y,D]of E){let pe=C(ro(D));A(Y,pe,0,0,0);for(let ge of D)ge.dispose()}}var ya=new G;function Xn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ya.copy(e),ya[i]=0,ya.normalize();let c=.5*o/(o+a),u=1-ya.angleTo(n)/l;return Math.sign(ya[t])===1?u*c:a/(o+a)+c+c*(1-u)}var th=class n extends ft{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,u=new G(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,y=new G,p=.5/o;for(let m=0,S=0;m<h.length;m+=3,S+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),d[S+0]=Xn(y,c,"z","y",r,i),d[S+1]=1-Xn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[S+0]=1-Xn(y,c,"z","y",r,i),d[S+1]=1-Xn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[S+0]=1-Xn(y,c,"x","z",r,e),d[S+1]=Xn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[S+0]=1-Xn(y,c,"x","z",r,e),d[S+1]=1-Xn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[S+0]=1-Xn(y,c,"x","y",r,e),d[S+1]=1-Xn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[S+0]=Xn(y,c,"x","y",r,e),d[S+1]=1-Xn(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:qn,sin:un,cos:cf,min:Ri,max:$s,exp:Nm,pow:F1}=Math,tn=1119012,ai=4542051,Qs=12176081,Ci=593176,km=16738828,ff=16758315,Um=34177,df=6422517,xs,Sa,ih,co,Ma,Fm,js=0,nh=0,Om=0,hf=0,uf=0,ao=0,va=0;function lo(n){let e=new gt;return n.add(e),e.userData.pieces=[[],[]],e}function pf(n,e,t,i,s,r,o=0,a=0,l=0,c=0){let u=e.index?e.toNonIndexed():e;u.rotateX(o),u.rotateY(a),u.rotateZ(l),u.translate(i,s,r);let h=new qe(t),f=new Float32Array(u.attributes.position.count*3);for(let d=0;d<f.length;d+=3)h.toArray(f,d);u.setAttribute("color",new Xt(f,3)),n.userData.pieces[c].push(u)}function pt(n,e,t,i,s,r,o,a,l=0,c=0,u=0){pf(n,l?new th(r,o,a,1,l):new ft(r,o,a),e,t,i,s,0,0,c,u)}function Rt(n,e,t,i,s,r,o,a=0,l=12){pf(n,new At(r,r,o,l),e,t,i,s,qn/2,0,0,a)}function Gm(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new Lt({vertexColors:!0}):new jo({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new at(ro(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function Bm(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new Vs(t);return i.colorSpace=ln,i.magFilter=bt,i}function zm(n){let e=lo(xs),t=lo(e),i=lo(e),s=lo(e),r=lo(e),o=n?Um:km,a=n?16766309:df,l=(...y)=>pt(e,...y);l(tn,0,-.042,0,.138,.178,.219,.021),l(ai,0,.003,0,.141,.124,.181,.019),l(o,0,.008,.014,.148,.122,.15,.018),l(Ci,0,.013,.076,.14,.112,.052,.013),l(Qs,0,.014,.094,.129,.097,.024,.012),l(tn,0,.015,.1,.121,.091,.02,.011),l(Ci,0,.019,.11,.108,.057,.009,.004),l(o,0,-.025,.101,.095,.01,.018,.003);for(let y of[-1,1]){let p=y*.073;l(tn,p,0,-.035,.018,.085,.206,.005),l(o,p,.009,-.034,.023,.072,.186,.006),l(ai,p,.046,-.044,.017,.012,.155,.004),l(Ci,p*1.16,.014,-.038,.005,.027,.113);for(let m=0;m<5;m++)l(a,p*1.198,.014,-.08+m*.021,.003,.014,.012,0,0,1);for(let m of[-.021,.053])Rt(e,ai,y*.053,m,.111,.005,.005,0,6),Rt(e,Ci,y*.053,m,.114,.002,.002,0,6);l(tn,y*.047,.074,-.036,.015,.034,.037,.004),l(a,y*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let y of[-1,1]){l(Ci,y*.063,.061,-.093,.024,.015,.077,.004);for(let p=0;p<5;p++)l(ff,y*.063,.069,-.122+p*.015,.023,.003,.008,0,0,1);Rt(e,Qs,y*.069,.053,.069,.012,.032,0,8),Rt(e,Ci,y*.069,.053,.087,.007,.006,0,6),l(ai,y*.047,.071,.026,.009,.007,.089),l(tn,y*.047,.071,.042,.014,.011,.016,.002)}l(ai,0,.053,-.152,.075,.016,.14,.003);for(let y=0;y<8;y++)l(tn,0,.065,-.212+.015*y,.071,.015,.009);pt(t,Ci,0,.062,.005,.076,.02,.158,.005),pt(t,o,0,.074,.009,.067,.017,.129,.005);for(let y=0;y<6;y++)pt(t,tn,0,.083,-.041+.016*y,.046,.004,.009);pt(t,a,0,.074,.075,.047,.007,.003,0,0,1),pt(s,tn,-.076,-.065,-.014,.066,.11,.129,.012),pt(s,ai,-.083,-.051,-.014,.068,.079,.112,.008),pt(s,Ci,-.09,-.049,-.014,.064,.058,.094,.006);for(let y=-1;y<=1;y++){let p=-.014+y*.03;pt(s,a,-.122,-.047,p,.01,.041,.02,.004,0,1),pt(s,Qs,-.121,-.021,p,.013,.01,.023,.003)}pt(s,o,-.088,-.093,-.014,.073,.021,.119,.004),Rt(r,tn,-.053,-.083,-.187,.043,.135),pf(r,new At(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),pt(r,ai,-.094,-.115,-.16,.072,.04,.091,.009,-.48),pt(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let y=0;y<4;y++)pt(r,tn,-.065,-.05,-.235+y*.025,.049,.068,.023,.01,-.2),pt(r,ai,-.083,-.04,-.235+y*.025,.016,.025,.021,.006,-.3);if(pt(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){pt(e,Um,0,-.01,-.202,.194,.143,.22,.024),pt(e,tn,0,.046,-.218,.176,.041,.176,.013);for(let y of[-1,1]){pt(e,Qs,.049*y,.058,-.216,.063,.024,.166,.006),pt(e,Ci,.049*y,.071,-.216,.042,.006,.148,.003),pt(i,10897176,.05*y,.067,-.213,.029,.112,.122,.011),pt(i,16758088,.05*y,.069,-.213,.031,.097,.11,.009),pt(i,13070630,.05*y,.113,-.213,.047,.023,.129,.011),pt(i,16762474,.05*y,.116,-.213,.039,.023,.116,.009);for(let p=-2;p<=2;p++)pt(i,11752733,.05*y,.127,-.213+.018*p,.026,.004,.007);for(let p=-1;p<=1;p++){let m=p*.049;Rt(r,tn,y*.049,m,-.375,.026,.162);for(let S=0;S<4;S++)Rt(r,16736790,y*.049,m,-.322-.022*S,.027,.01,1);Rt(r,ai,y*.049,m,-.425,.032,.042),Rt(r,ff,y*.049,m,-.438,.033,.011)}pt(e,Qs,y*.095,.006,-.187,.022,.106,.173,.008);for(let p=0;p<5;p++)pt(e,tn,y*.105,.01,-.253+p*.029,.009,.077,.018,.004)}}else{Rt(e,ai,0,0,-.165,.069,.099),Rt(e,tn,0,0,-.212,.075,.038),Rt(e,o,0,0,-.235,.073,.022),Rt(e,a,0,0,-.248,.067,.006,1);for(let y=0;y<6;y++){let p=un(qn*y/3)*.046,m=cf(qn*y/3)*.046;Rt(i,ai,p,m,-.363,.021,.213),Rt(i,tn,p,m,-.338,.017,.119),Rt(i,a,p,m,-.35,.018,.063,1);for(let S of[-.27,-.306,-.393,-.458])Rt(i,Qs,p,m,S,.022,.011)}for(let y of[-.28,-.42]){Rt(i,tn,0,0,y,.077,.042),Rt(i,o,0,0,y,.078,.024);for(let p=0;p<12;p++){let m=qn*p/6;pt(i,Ci,un(m)*.077,cf(m)*.077,y,.017,.006,.026,0,-m)}}Rt(i,tn,0,0,-.469,.072,.024),Rt(i,a,0,0,-.477,.073,.006,1)}for(let y of[e,i,s,t,r])Gm(y);let c=Bm(240,112),u=new at(new Tt(.094,.046),new Lt({map:c}));u.position.set(0,.018,.115),e.add(u);let h=Bm(256,256),f=h.image.getContext("2d");f.translate(128,128);let d=f.createRadialGradient(0,0,1,0,0,124);for(let[y,p]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])d.addColorStop(y,p);f.beginPath();for(let y=0;y<32;y++){let p=y*qn/16,m=y%2?29+y*57%17:83+y*39%42;f.lineTo(m*cf(p),m*un(p))}f.closePath(),f.fillStyle=d,f.fill(),f.globalAlpha=.4,f.fillRect(-128,-128,256,256);let x=new Nt(new Pt({map:h,depthTest:!1,depthWrite:!1,blending:Et}));return x.position.set(0,0,-.51),e.add(x),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:c,flash:x}}function O1(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%8===7,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":t?"#ffbd3e":"#5ffff0";o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":t?"PANINI":"CC-9000",126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let l=0;l<10;l++)o.fillStyle=l<e.charge?a:"#263441",o.fillRect(7+23*l,91,19,13);n.lcd.needsUpdate=!0}function B1(){xs=new Gs,Sa=new en(56,1,.012,4),ih=[zm(!1),zm(!0)],xs.add(new Ws(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new fs(n,e);r.position.set(t,i,s),xs.add(r)}co=new Xs(df,0,1.5),xs.add(co),Ma=Array.from({length:9},()=>{let n=lo(xs);return Rt(n,ff,0,0,0,.006,.026,0,7),Rt(n,tn,0,0,.005,.0063,.006),Rt(n,Qs,0,0,-.012,.0067,.004),Gm(n),n.visible=!1,n})}function Vm(n,e,t){if(e.result)return;xs||B1();let i=e.time,s=Ri(.08,$s(0,i-Om)),r=e.p;if(Fm!==e){Fm=e,js=0,nh=0,hf=r.a,uf=r.pitch,ao=va=0;for(let C of Ma)C.visible=!1}Om=i,Sa.aspect!==t&&(Sa.aspect=t,Sa.updateProjectionMatrix());let o=!!e.gun,a=i-e.shotAt,l=i-e.swapAt;(l>.075||e.recoil)&&(js=+o),ih[0].root.visible=!js,ih[1].root.visible=!!js;let c=ih[js],u=Ri(1,t*1.1),h=e.reload/1.04,f=un(qn*h),d=l<.18?un(l/.18*qn):0,x=e.bolt>.11,y=un(qn*e.rush/.235),p=un(Ri(qn,a*(o?20:38)))*Nm(-a*(o?8:13))*(x?1.28:1),m=un(e.stinger/.49*qn)*un(e.enemyBearing-r.a),S=o&&a<.43?$s(0,un((a-.115)*10)):0,R=un(a*32)*Nm(-a*8),M=r.grounded?e.walk:0,E=e.bob,v=$s(-1,Ri(1,r.vy*.12)),g=un(e.land*qn/.205),_=un(r.a-hf);ao+=($s(-.064,Ri(.064,_*.48))-ao)*Ri(1,s*17),va+=($s(-.035,Ri(.035,(r.pitch-uf)*.44))-va)*Ri(1,s*17),uf=r.pitch,hf=r.a;let L=(e.impact/.45)**2,P=-v*.136-L*e.thump*.38-f*.81+.048*un(E)*M+ao*1.8+R*.098-m*.34-.11*S-.24*y;c.root.scale.setScalar(.94*u),c.root.rotation.set(.082+p*(o?.27:.13)-f*.06+va,.171+f*.36+ao,P,"YXZ"),c.root.position.set((.158+.009*un(E)*M+ao*.52-f*.014+.03*m+.035*y)*u*Ri(1,t*1.12),-.185*u-.029*v-.048*g-.086*L-(1-u)*.155-.097*d-.018*f+.008*un(2*E)*M+.003*un(2.3*i)-va-.049*y+.004*R-.011*S,(-.483+p*(o?.058:.031))*$s(.82,u)),c.slide.position.z=p*.06+f*.055,c.feed.position.set(-f*.045,-F1(f,3)*.19,.016*f),c.arm.position.z=S*.092+f*.047,js?c.wheel.position.y=.061*R-f*.055:c.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*qn/3,O1(c,e,js);let T=$s(0,1-a/(o?.127:.086));if(co.intensity=T*(o?.76:.42),T&&(co.color.setHex(x?14032639:o?km:df),c.flash.material.color.setHex(x?16740858:16777215),c.flash.getWorldPosition(co.position),co.position.y+=.11,c.flash.material.rotation=i*21,c.flash.material.opacity=Ri(1,T*1.7),c.flash.scale.setScalar(u*(x?.57:o?.425:.262)*Math.sqrt(T))),c.flash.visible=T>0,nh!==e.rounds){nh=e.rounds;for(let C=0;C<(o?3:1);C++){let A=Ma[(nh*2+C)%Ma.length];A.visible=!0,A.at=i,A.v=.67+Math.random()*.4,A.side=C===1?1:-1,A.speed=.54+Math.random()*.57}}for(let C of Ma)if(C.visible){let A=i-C.at;if(A>.49){C.visible=!1;continue}C.position.set((.105+C.side*C.speed*A)*u,(-.127+C.v*A-3.3*A*A)*u,(-.52+A*.38)*u),C.rotation.set(A*22,A*17+C.speed,A*13)}n.autoClear=!1,n.clearDepth(),n.render(xs,Sa),n.autoClear=!0}var{sin:uo,cos:mf,PI:ho,min:sh}=Math;function gf(n,e){let t="#102b50",i="#d79028",s=e?"#007452":"#c41c28",r=n.createLinearGradient(0,0,230,480);r.addColorStop(0,"#fff9df"),r.addColorStop(.48,"#fffedc"),r.addColorStop(1,"#ffda8b"),n.fillStyle=t,n.fillRect(0,0,640,480),n.fillStyle=r,n.fillRect(8,8,624,464);for(let[o,a,l]of[[17,i,6],[26,t,3]])n.strokeStyle=a,n.lineWidth=l,n.strokeRect(o,o,640-2*o,480-2*o);n.fillStyle=t,n.fillRect(35,36,570,119),n.fillStyle="#fff8d9",n.textAlign="center",n.direction="rtl",n.font="bold 92px Hebrew, sans-serif",n.fillText("\u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",320,127,545),n.fillStyle=t,n.font="bold 46px Hebrew, sans-serif",n.fillText("\u05D1\u05E9\u05E8\u05D9",497,222),n.fillStyle=i;for(let o of[244,267,290])n.fillRect(400,o,183,7);n.save(),n.translate(201,269),n.rotate(-.24),n.fillStyle=t,n.beginPath(),n.ellipse(0,0,133,86,0,0,2*ho),n.fill(),n.fillStyle="#fff6d5",n.beginPath(),n.ellipse(0,-5,123,74,0,0,2*ho),n.fill(),n.fillStyle="#b72126",n.beginPath(),n.ellipse(-2,-6,110,60,0,0,2*ho),n.fill(),n.lineCap="round",n.lineWidth=11,n.strokeStyle="#ffb77b";for(let o of[-88,-49,-10])n.beginPath(),n.moveTo(o,-26),n.quadraticCurveTo(o+18,-21,o+30,28),n.stroke();n.lineWidth=13,n.strokeStyle="#fffde3",n.beginPath(),n.ellipse(61,-11,22,28,0,0,2*ho),n.stroke(),n.restore(),n.strokeStyle="#174a91",n.lineWidth=7,n.beginPath(),n.moveTo(112,418),n.bezierCurveTo(306,335,97,389,165,418),n.bezierCurveTo(211,437,232,349,214,404),n.lineTo(253,387),n.lineTo(235,413),n.lineTo(332,398),n.stroke(),n.save(),n.translate(477,368),n.rotate(-.16),n.fillStyle="#fff4cd",n.fillRect(-115,-51,230,102),n.lineWidth=10,n.strokeStyle=s,n.strokeRect(-115,-51,230,102),n.font="bold 77px Hebrew, sans-serif",n.fillStyle=s,n.fillText(e?"\u05DE\u05D0\u05D5\u05E9\u05E8":"\u05DB\u05E9\u05E8",0,24,208),n.restore()}function Hm(n,e,t,i){let s=e.move==="papers"&&e.wind>0;if(!s&&!n.copies)return;n.copies||(n.copies=[-1,1,0].map(()=>{let o=new Nt(new Pt({map:i.certificate,depthWrite:!1,transparent:!0}));return n.add(o),o.renderOrder=3,o}));let r=sh(1,t*1.55);n.copies.forEach((o,a)=>{if(o.visible=!!s,!s)return;let l=[-1,1,0][a],c=.47+r*(.19+.27*l),u=.32+.045*a,h=.13+.51*r;o.position.set(c*mf(e.aim)+u*uo(e.aim),.85+r*(.39+.065*a),c*uo(e.aim)-u*mf(e.aim)),o.material.rotation=l*r*.56+.115*uo(t*13),o.scale.set(h,h*.75,1)})}function Wm(n,e){let t=new gt,i=new at(new Tt(.92,.69,10,6),new Lt({map:n.certificate,side:Yt})),s=new Nt(new Pt({map:n.fire,color:4059135,transparent:!0,depthWrite:!1,blending:Et})),r=new at(new Tt(1.32,.83),new Lt({map:e,transparent:!0,depthWrite:!1}));r.rotation.x=-ho/2,t.add(i,s,r);let o=i.geometry.attributes.position;return t.sync=(a,l)=>{t.position.set(a.x,a.y,a.z);let c=sh(1,a.age/a.travel),u=(a.copy<0?-1:1)*2*ho;i.quaternion.copy(l.quaternion),i.rotateZ((a.back?-1:1)*u*sh(1,c*1.9)+.12*uo(a.age*11));let h=sh(1,.78*l.position.distanceTo(t.position));i.scale.setScalar(h),i.rotateX(.26*uo(a.age*12)),i.rotateY(.34*mf(8*a.age+a.copy)),i.material.map=a.back?n.approved:n.certificate;for(let f=0;f<o.count;f++){let d=o.getX(f),x=o.getY(f);o.setZ(f,.06*uo(x*8-d*5+a.age*19)+d*d*.25)}o.needsUpdate=!0,r.position.y=.02-a.y,s.scale.setScalar((a.back?1.97:1.46)*h),s.material.opacity=.26,s.material.color.setHex(a.back?2752417:3801087)},t}var{sin:xf,cos:Xm,PI:ba}=Math;function Yi(n,e,t,i={}){let s=new at(e,new Lt({color:t,...i}));return n.add(s),s}function z1(n,e){let t=new qt,i=new Xt(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=Yi(n,t,6815743,{side:Yt,transparent:!0,opacity:.68,blending:Et,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let l=a?o.trail[a-1]:o,c=o.trail[a]||l,u=l===c?o.yaw:Math.atan2(l.x-c.x,c.z-l.z),h=1-a/11,f=(e?.048:.31)*h,d=e*.386*h;i.setXYZ(a*2,l.x+Xm(u)*(d-f),l.y-.035-f*.45,l.z+xf(u)*(d-f)),i.setXYZ(a*2+1,l.x+Xm(u)*(d+f),l.y-.035+f*.45,l.z+xf(u)*(d+f))}i.needsUpdate=!0},r}function k1(n,e){let t=new gt,i=new gt;t.add(i);let s=Yi(i,new At(.469,.458,.09,48),1057619),r=Yi(i,new At(.479,.479,.032,48),16747308),o=[];for(let u of[-1,1]){let h=Yi(i,new Si(.459,56),16777215,{map:n.planet,side:Yt});h.position.y=.049*u,h.rotation.x=-ba/2;let f=Yi(i,new Mi(.463,.015,6,56),14483454);f.rotation.x=ba/2,f.position.y=.042*u,o.push(f)}let a=Yi(i,new Mi(.47,.016,5,14,.8),16777215);a.rotation.x=ba/2,a.position.y=.056;let l=Yi(t,new Tt(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});l.rotation.x=-ba/2;let c=[-1,0,1].map(u=>z1(t,u));return t.sync=u=>{i.position.set(u.x,u.y,u.z),i.rotation.set(u.bank,-u.yaw+ba,.25*u.side*xf(u.age*7),"YXZ");for(let h of i.children)(h.material.map||h===a)&&(h.rotation.z=u.side*u.age*(u.reflected?24:14));s.material.color.setHex(u.reflected?10238217:1057619),r.material.color.setHex(u.reflected?16777215:16749353);for(let h of o)h.material.color.setHex(u.reflected?16768050:10944511);l.position.set(u.x,.021,u.z);for(let h of c)h.redraw(u)},t}function G1(n){let e=new gt,t=Yi(e,new ft(.041,.041,.61),16776110);t.position.z=-.29;let i=Yi(e,new ft(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:Et});i.position.z=-.37;let s=new Nt(new Pt({map:n.fire,transparent:!0,depthWrite:!1,blending:Et}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function qm(n,e,t){return n.disc?k1(e,t):G1(e)}var{sin:li,cos:Ym,PI:er,min:V1,max:H1}=Math,rh=["michael","sean","yehuda","tal","yaron","yariv"];function Zm(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let l=i["case"+n.level],c=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),u=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),h=M=>(s.push(M),M),f=h(new Tt(1,1).rotateX(-er/2)),d=h(new ft(1,.028,1)),x=[16744514,5439481].map(M=>t({color:M}));function y(M,E,v,g,_,L){let P=new at(E,v);return M.add(P),P.position.set(g,_,L),P}let p=h(new ft),m=[];for(let M of[.55,.41,1,.32,.94,.77])for(let E of[1,1,.67,.67])m.push(M*E,M*E,M*E);p.setAttribute("color",new ct(m,3));let S=r(256,256,M=>{M.strokeStyle="#130a1c",M.lineWidth=7;for(let E=0;E<8;E++){M.beginPath(),M.moveTo(136,124);for(let v=1;v<=6;v++){let g=E*.785+li(E+v*3.8)*.16;M.lineTo(136+34*v*Ym(g),124+34*v*li(g))}M.stroke()}});for(let M of n.room.blocks){let E=new gt,v=M.r*2;e.add(E),E.position.set(M.x,0,M.z);let g=t({map:l,vertexColors:!0});y(E,p,g,0,M.height*.5,0).scale.set(v,M.height,v);let _=y(E,p,t({map:S,transparent:!0,depthWrite:!1}),0,M.height*.5,0);_.scale.set(v+.005,M.height+.006,v+.005),y(E,d,x[M.loot],0,.054,0).scale.set(v+.03,1,v+.03),y(E,f,c,0,.009,0).scale.setScalar(v*2.18),y(E,f,u,0,.012,0).scale.setScalar(v*2.54);let L=y(E,f,t({map:i.fire,color:x[M.loot].color,transparent:!0,depthWrite:!1,blending:Et,opacity:.45}),0,.019,0);L.scale.set(v*1.75,1,v*2.2),o.push(P=>{E.visible=M.hp>0,E.visible&&(g.color.setRGB(1+M.flash*24,1+M.flash*17,1+M.flash*13),L.material.opacity=.28+.1*li(P*4+M.x)+M.flash,E.rotation.z=M.flash*.14*li(P*85),_.visible=M.hp===1)})}if([0,4,6,7].includes(n.level)){let M=r(8,64,v=>{let g=v.createLinearGradient(0,0,0,64);g.addColorStop(0,"#ffffff"),g.addColorStop(.32,"#ffffff66"),g.addColorStop(1,"#ffffff00"),v.fillStyle=g,v.fillRect(0,0,8,64)}),E=h(new At(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let v of[-1,1]){let g=y(e,E,t({map:M,color:n.data.color,transparent:!0,depthWrite:!1,blending:Et}),v*n.room.w*.49,5.79,-n.room.h*.34);o.push(_=>{g.rotation.z=-v*(.39+li(_*.97)*.33),g.rotation.x=-.12*li(_*.84),g.material.opacity=.157+n.boss.pulse*.68})}}}function Jm(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*er/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(Ym(o)*a,li(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,er*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()})}function Km(n,e,t){e.meeting=n(256,256,i=>{i.translate(128,128),i.rotate(-.15),i.fillStyle="#141029",i.fillRect(-105,-95,210,190),i.fillStyle="#fff0ba",i.fillRect(-99,-88,198,176),i.fillStyle="#ee2e41",i.fillRect(-99,-88,198,57),i.textAlign="center",i.fillStyle="#fff",i.font="40px Display",i.fillText("DAILY",0,-46),i.fillStyle="#1a1238",i.font="80px Impactful",i.fillText("5 MIN",0,61,178);for(let s of[-68,68])i.fillRect(s,-108,14,32)}),e.envelope=n(256,256,i=>{let s=(r,o,a,l,c)=>{i.fillStyle=r,i.fillRect(o,a,l,c)};s("#101633",10,51,236,166),s("#74c8e1",20,61,216,146),i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#243868",i.beginPath(),i.moveTo(19,203),i.lineTo(128,113),i.lineTo(237,203),i.stroke(),i.beginPath(),i.moveTo(18,60),i.lineTo(128,151),i.lineTo(238,60),i.closePath(),i.fillStyle="#fff8d9",i.fill(),i.stroke(),i.beginPath(),i.arc(200,62,47,0,2*er),i.fillStyle="#ff304d",i.fill(),i.strokeStyle="#fff8d9",i.lineWidth=6,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.font="47px Impactful",i.fillText("99+",200,80,73)}),e["case"+t]=n(384,384,i=>{let s=(r,o,a,l,c)=>{i.fillStyle=r,i.fillRect(o,a,l,c)};s("#050d1d",0,0,384,384),s("#396584",6,6,372,372),s("#0e2038",14,14,356,356),s("#264463",24,24,336,336);for(let r=25;r<360;r+=8)s("#305072",24,r,336,2);for(let r of[8,334])for(let o of[8,334])s("#0a1025",r,o,42,42),s("#7ea6be",r+4,o+4,34,34),s("#1d2a44",r+13,o+13,16,16);for(let r of[30,342])s("#42eedc",r,70,12,243);for(let r of[30,342])s("#a5ccdc",72,r,240,9);s("#061129",59,58,266,268),s("#15233d",64,64,256,254),i.drawImage(e.envelope.image,84,62,216,216),i.fillStyle="#9ffff2",i.textAlign="center",i.font="53px Impactful",i.fillText("INBOX",192,304)})}function $m(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}function jm(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?li(er*n.rush/.49):0,a=r&&!s?i===3&&n.wind?H1(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,l=s?.029*Math.abs(li(n.stride*2*er)):.014*(1+li(t*4.9)),c=n.wind?-.038*li(er*e):n.strike*.14-n.hit*.31;return{up:l+a+o*.13,tilt:(s?-n.dir*.046*V1(1,n.speed/3):0)+n.hit*.62*n.turn,scale:c}}var{sin:fo,PI:Qm}=Math;function oh(n,e,t,i,s){let r=new at(new ft(e,t,i),new Lt({color:s,transparent:!0,depthWrite:!1,blending:Et}));return n.add(r),r}function e0(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=oh(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=oh(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=oh(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="replyAll"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:e.id==="replyAll"?"envelope":"meeting";n.holo=new Nt(new Pt({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function t0(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*fo(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*fo(i*Qm*4),e.laser.position.set(e.scanner.position.x,.62+.57*fo(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*fo(r*12),e.holo.material.rotation=.15*fo(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new at(new Ko(.941,1,44),new Lt({color:16772769,transparent:!0,depthWrite:!1,side:Yt})),e.clock.rotation.x=-Qm/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function n0(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function i0(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&s.move!=="papers"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=oh(e,.017,.017,1,16724002),e.source=new Nt(new Pt({map:i.fire,blending:Et,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),l=s.target.x-s.x-o,c=s.target.z-s.z-a;e.ray.position.set(o+.435*l,.99,a+.435*c),e.ray.scale.z=.87*Math.hypot(l,c),e.ray.rotation.y=Math.atan2(l,c),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*fo(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{min:sn,max:vs,cos:fn,sin:Ye,floor:It,PI:Ut}=Math,ah=16777215,W1=new ta,Le={},yn=new Map,lh=new Map,_f=[],ys=[],vn,tr,Ct,Ea=[],Aa=[],s0=[],po,mo,Ta,X1=n=>"assets/"+n+".webp";function yf(n){return n.colorSpace=ln,n.magFilter=cn,n.minFilter=Xi,n.anisotropy=2,n.needsUpdate=!0,n}function Kt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=yf(new Vs(i));return s0.push(s),s}function Yn(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),yf(r)}async function q1(n){for(let e=0;e<3;e++)try{return await W1.loadAsync(X1(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var r0=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E"].map(n=>"recoil"+n),...rh.map(n=>"act-"+n),...ui,"jesse",...[...ui,"jesse"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","side0","side1","side2","room09","loot"].map(async n=>{let e=yf(await q1(n));if(ui.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)Le[n+t]=Yn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)Le[n+t]=Yn(e,t%3/3+.001,It(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){Le.gagArt=e.image;for(let t=0;t<9;t++)Le["gag"+t]=Yn(e,t%3/3+.002,It(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="cases")for(let t=0;t<9;t++)Le["case"+t]=Yn(e,t%3/3+.001,It(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=It(t/4)*.5+.001;Le[n+t]=Yn(e,i,s,.248,.498),Le[n+t+"L"]=Yn(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)Le["wall"+(9+t)]=Yn(e,t%3/3+.004,It(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="room09")Le.conference=Yn(e,.002,.006,.996,.488),Le.skyline=Yn(e,.002,.506,.996,.488);else if(n==="loot")for(let t=0;t<16;t++)Le[t]=Yn(e,t%4*.25+.002,It(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)Le["vista"+(+n.slice(-1)*3+t)]=Yn(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)Le["wing"+(+n.slice(-1)*3+t)]=Yn(e,.002,t/3+.008,.996,1/3-.016);else Le[n]=e})).then(()=>!0).catch(()=>!1);function nn(n){let e=new Lt(n);return Aa.push(e),e}function wa(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),po.has(n)||po.set(n,[]),po.get(n).push(e)}function Y1(n,e,t,i,s,r,o){wa(n,new Tt(s,r),e,t,i,o)}function o0(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:sn(t,4.36),age:vs(0,t-s),activated:t>=s?1:-1};n.save(),rd(n,r,Le.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][It(t*4)%8]:sd(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][sn(9,It((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][sn(9,It((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let l=e==="daniel"?-8:e==="yariv"?0:-27,c=0;if(rh.includes(e)&&t>1.07){a="act-"+e;let y=[0,0,1,1,2,1,2,2,3,3,3,3],p=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?y[sn(11,It((t-1.07)*8))]:p[sn(25,It(r.age*8))],(e==="michael"||e==="yaron")&&(c=39*vs(0,Ye((t-s+.13)*5.2)),l+=c*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=It(t*13)%8,l=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][sn(5,It((1-i)*6))],c=39*Ye(Ut*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let y=0;y<3;y++)n.fillText("\u2665",57+y*92,106+19*Ye(8*i+y)-73*(1-i))}}let u=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,h=Le[a+o].image,f=h.width/u,d=h.height/2,x=e==="jesse"?338:e==="daniel"?345:e==="yariv"?354:378;n.imageSmoothingEnabled=!1,n.drawImage(h,o%u*f,It(o/u)*d,f,d,l,417-x-c-nr(Ye(t*(e==="jesse"?7:5)))*6,x,x),n.restore()}function Z1(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=nn({color:t}),l=nn({color:592664}),c=nn({color:16775124}),u=nn({color:i}),h=nn({color:new qe(t).multiplyScalar(.34)}),f=nn({color:3224650}),d=nn({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551][s]}),x=s===7?Le.conference:Le["vista"+s],y=Kt(2048,2048,(T,C)=>{let A=C/2;T.fillStyle=i,T.fillRect(0,0,C,C);let U=T.createRadialGradient(A,A,60,A,A,994);U.addColorStop(0,"#00001582"),U.addColorStop(.69,"#09081938"),U.addColorStop(.91,"#01061e84"),U.addColorStop(1,"#000011ee"),T.fillStyle=U,T.fillRect(0,0,C,C);let B=[0,2,6,7].includes(s);for(let V=0;V<C;V+=B?48:192)for(let z=B?V/48%3*128-384:0;z<C;z+=B?384:192){let q=B?48:192,oe=B?384:192;if(T.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",T.fillRect(z,V,oe,q),T.strokeStyle="#09081dba",T.lineWidth=3,T.strokeRect(z,V,oe,q),T.lineWidth=1,T.strokeStyle=t+"40",T.strokeRect(z+3,V+3,oe-6,q-6),!B)for(let fe of[8,184])for(let Ve of[8,184])T.fillStyle="#060817b0",T.fillRect(z+fe,V+Ve,5,5)}for(let V=0;V<51e3;V++)T.fillStyle=V%2?"#fffff408":"#00001714",T.fillRect(Math.random()*C,Math.random()*C,B?52:3,2);T.translate(A,A);for(let V=0;V<4;V++){T.rotate(Ut/2),T.save(),T.beginPath(),T.moveTo(-A,-A),T.lineTo(A,-A),T.lineTo(0,0),T.closePath(),T.clip();let z=x.image;T.globalAlpha=.17,T.drawImage(z,0,(1-x.offset.y-x.repeat.y)*z.height,z.width,x.repeat.y*z.height,-A,-90,C,-A+90),T.restore();for(let q of n.room.terrain){if(V||q.style!=="post")continue;let oe=q.x*A/n.room.w,fe=q.z*A/n.room.h,Ve=T.createRadialGradient(fe,-oe,0,fe,-oe,300);Ve.addColorStop(0,t+"85"),Ve.addColorStop(.32,t+"2a"),Ve.addColorStop(1,t+"00"),T.fillStyle=Ve,T.fillRect(fe-300,-oe-300,600,600)}for(let[q,oe]of[[655,5],[670,2],[729,9]])T.fillStyle=t+"b0",T.fillRect(-q,-q,2*q,oe);T.fillStyle=t+"80";for(let q=-590;q<620;q+=41)T.fillRect(q,-704,23,7);T.font="35px Code",T.fillStyle="#fff5ce8c",T.textAlign="center",T.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){T.fillStyle=s?"#68132dbc":"#400c61c4",T.fillRect(-198,-C,396,2*C);for(let V of[-1,1])T.fillStyle=t+"9b",T.fillRect(V*188,-C,4,2*C),T.fillRect(V*180,-C,2,2*C)}s===8&&(T.strokeStyle="#f5dfff95",T.lineWidth=5,T.strokeRect(-533,-582,1066,1164),T.fillRect(-2,-582,4,1164));for(let[V,z,q]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])T.globalAlpha=z,T.strokeStyle=t,T.lineWidth=q,T.setLineDash(V===405?[4,35.76]:[]),T.beginPath(),T.arc(0,0,V,0,2*Ut),T.stroke();let k=Le[r],F=k.image;T.globalAlpha=.43,T.drawImage(F,F.width*k.offset.x,F.height*(1-k.offset.y-k.repeat.y),F.width*k.repeat.x,F.height*k.repeat.y,-148,-148,296,296)});y.anisotropy=8;let p=nn({map:y});wa(p,new Tt(10,10).rotateX(-Ut/2),0,0,0);let m=s===4?Le.amp:x,S=nn({map:s===7?Le.skyline:Le["wing"+s],color:15130868}),R=nn({map:m}),M=s===2,E=Kt(128,300,T=>{let C=T.createLinearGradient(0,0,0,300);C.addColorStop(0,M?"#3aaefe":"#0a0816"),C.addColorStop(1,M?"#cdfaff":i),T.fillStyle=C,T.fillRect(0,0,128,300)}),v=nn({map:E});wa(v,new Tt(12,12).rotateX(Ut/2),0,4.42,0);let g=nn({map:Le[r],transparent:!0,alphaTest:.12});if(ys=[],s===0){let T=a.color.clone(),C=d.color.clone(),A=!1;ys.push(U=>{let B=n.boss.reserve;B!==A&&(A=B,R.map=B?Le.miluim:m,S.color.setHex(B?9350022:15130868),p.color.setHex(B?10010752:16777215),B?(a.color.setHex(16756023),d.color.setHex(15803938)):(a.color.copy(T),d.color.copy(C)));let k=1+Math.max(0,1-nr(n.boss.change-.49)*4)**2*.85;R.color.setScalar(k),B&&d.color.setRGB(.69+.3*Ye(U*11),.035,.02)})}if(s===4){let T=[-1,1].map(C=>{let A=[];for(let U=0;U<5;U++){let B=new at(new ft(.069,1,.046),nn({color:U%2?16759863:16724849}));B.position.set(C*(2.73+.106*U),.85,-4.71),Ea.push(B.geometry),e.add(B),A.push(B)}return A});ys.push(C=>{let A=(n.boss.pulse/.31)**1.7;R.color.setRGB(.8+.38*A,.71+.32*A,.77+.37*A),d.color.setRGB(1,.03+.36*A,.15+.66*A);for(let U of T)U.forEach((B,k)=>{let F=B.scale.y=.08+(.22+A*.66)*(.6+.4*Ye(C*10+k*2.1));B.position.y=.36+F*.5})})}let _=Kt(2048,72,()=>{});Ta={tex:_,last:""};let L=nn({map:_});for(let T=0;T<4;T++){let A=function(k,F,V,z,q,oe){Y1(k,F*fn(C)+z*Ye(C),V,-F*Ye(C)+z*fn(C),q,oe,C)},U=function(k,F,V,z,q,oe,fe){wa(k,new ft(q,oe,fe),F*fn(C)+z*Ye(C),V,-F*Ye(C)+z*fn(C),C)},B=function(k,F,V,z,q,oe,fe=q,Ve=12){wa(k,new At(fe,q,oe,Ve),F*fn(C)+z*Ye(C),V,-F*Ye(C)+z*fn(C),C)},C=T*Ut/2;A(T?S:R,0,2.15,-5,10,3.94),A(v,0,4.21,-5.01,10,.55),U(l,0,.138,-4.89,10,.32,.23),U(h,0,.285,-4.82,10,.045,.22),U(a,0,.175,-4.747,10,.032,.06),U(d,0,.045,-4.76,10,.045,.11),U(l,0,4.13,-4.91,10,.36,.29),U(h,0,3.96,-4.86,10,.07,.3),U(a,0,3.92,-4.735,10,.029,.07),A(L,0,4.142,-4.755,9.32,.295);for(let k of[-4.65,4.65]){U(l,k,2.12,-4.753,.51,4.24,.47),U(u,k,2.1,-4.706,.42,4.2,.49),U(h,k,2.1,-4.46,.27,4,.06),U(a,k,2.1,-4.42,.048,4,.03);for(let F of[.22,.59,3.67,4.03])U(h,k,F,-4.7,.62,.17,.66),U(a,k,F+.072,-4.69,.64,.017,.67)}if(T===2){let k=nn({map:Le["wall"+[9,11,17,11,16,15,12,10,17][s]]});U(l,0,1.58,-4.93,2.81,2.89,.19),A(k,0,1.61,-4.826,2.48,2.54);for(let F of[-1.29,1.29])U(a,F,1.61,-4.804,.054,2.65,.08);U(h,0,2.95,-4.806,2.82,.15,.08),U(a,0,2.96,-4.749,1.95,.04,.04)}if(T%2)for(let k of[-1,1]){let F=k*2.68;if(s===2){B(l,F,3.31,-4.73,.027,1.57),B(l,F,2.47,-4.73,.28,.19,.09),B(d,F,1.68,-4.73,.28,1.49);for(let V of[1.09,2.22])B(a,F,V,-4.73,.292,.07);A(g,F,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){B(h,F,.34,-4.74,.37,.68,.28),B(u,F,.93,-4.74,.28,.55,.38);for(let V of[.09,.67,1.21])B(a,F,V,-4.74,.402,.061);if(s===0||s===7)A(nn({map:Le[15],transparent:!0,alphaTest:.08}),F,1.88,-4.64,1.62,1.62);else for(let V=0;V<3;V++)for(let z=0;z<3-V;z++){let q=F+.22*(z-1+.5*V),oe=1.25+V*.25;B(c,q,oe+.065,-4.67,.014,.13),B(a,q,oe+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let z of[.22,.42,2.44,2.6])B(z===.42||z===2.44?a:h,F,z,-4.81,.46,.14);for(let z of[-.42,.42])U(f,F+z,1.42,-4.71,.064,2,.1);let V=new Nt(new Pt({map:Le[s===3?"gag0":10],transparent:!0}));Aa.push(V.material),e.add(V),V.scale.setScalar(.89),V.position.set(F*fn(C)-4.65*Ye(C),1.46,-F*Ye(C)-4.65*fn(C)),ys.push(z=>{V.position.y=1.46+.2*Ye(z*2.4+F),V.material.rotation=.14*Ye(z*3+C)})}else if(s===4||s===5){U(f,F,1.85,-4.85,.27,3.83,.31);for(let V of[.39,.65,2.9,3.5])U(l,F,V,-4.76,.38,.14,.39);U(a,F,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let k=0;k<3;k++)U([d,c,d][k],0,.43+.22*k,-4.55,9.36,.045,.045);if(s===4||s===5){U(l,0,.43,-4.76,9.55,.43,.49),U(a,0,.59,-4.498,9.55,.035,.024);for(let k=0;k<7;k++){let F=new Nt(new Pt({map:Le[s===4?3:5],transparent:!0}));Aa.push(F.material),e.add(F),F.scale.setScalar(.44),ys.push(V=>{let z=(k*1.19+V*.94)%8.33-4.165;F.position.set(z*fn(C)-4.67*Ye(C),.83+(s===4?vs(0,Ye(z*3))**6*.75:0),-z*Ye(C)-4.67*fn(C))})}}if(s===6||s===0)for(let k of[-3.74,3.74]){B(h,k,3.76,-4.59,.026,1.08);for(let F=0;F<3;F++)B(F===1?c:a,k,3.04-.12*F,-4.59,.22-.056*F,.13)}if(s===8)for(let k of[-3.95,-3.43,3.43,3.95]){U(d,k,2.16,-4.82,.057,3.26,.15);for(let F=0;F<7;F++)U(c,k,1+F*.39,-4.732,.08,.088,.04)}if(!M)for(let k of[-3.8,-1.72,1.72,3.8])U(l,k,4.26,-2.31,.35,.25,5.3),U(h,k,4.11,-2.31,.38,.09,5.3),U(a,k,4.05,-2.31,.108,.04,5.3)}let P=Kt(64,64,T=>{let C=T.createRadialGradient(32,32,0,32,32,32);C.addColorStop(0,"#ffffff"),C.addColorStop(.18,"#ffffff80"),C.addColorStop(1,"#ffffff00"),T.fillStyle=C,T.fillRect(0,0,64,64)});_f=[],delete Le.area,delete Le.mark,delete Le.lane;for(let T=0;T<88;T++){let C=T<16,A=new Nt(new Pt({map:P,color:t,blending:Et,transparent:!0,depthWrite:!1})),U=T*Ut/8,B=C?4.37*fn(U):Math.random()*9-4.5,k=C?4.37*Ye(U):Math.random()*9-4.5;Aa.push(A.material),e.add(A),A.position.set(B,0,k),A.scale.setScalar(C?.98:.02+Math.random()*.048),_f.push(A)}for(let[T,C]of po){let A=ro(C),U=new at(A,T);e.add(U),Ea.push(A);for(let B of C)B.dispose()}po.clear()}function a0(n){tr||(tr=new jc({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),tr.setPixelRatio(1)),J1(),vn=new Gs,vn.background=new qe(n.data.base),Ct=new en(67,1,.025,65),Ct.rotation.order="YXZ",l0(),n.data.id==="yariv"&&Km(Kt,Le,n.level);let e=new gt;po=new Map,Z1(n,e),vn.add(e),e.scale.set(n.room.w/5,1.83,n.room.h/5),vn.fog=new Ho(new qe(n.data.base).multiplyScalar(.47),8.4,38),mo=Kt(64,64,t=>{let i=t.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"#000118ed"),i.addColorStop(1,"#00011800"),t.fillStyle=i,t.fillRect(0,0,64,64)});for(let t=0;t<2;t++)Le["chord"+t]=Kt(512,224,i=>yd(i,t));Le.fire=Kt(64,64,t=>{let i=t.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"#ffffff"),i.addColorStop(.34,"#ffff9e"),i.addColorStop(.48,"#ff4d13"),i.addColorStop(1,"#ea0a0000"),t.fillStyle=i,t.fillRect(0,0,64,64)}),Le.ring=Kt(128,128,t=>{t.strokeStyle="#fff",t.lineWidth=5,t.beginPath(),t.arc(64,64,56,0,2*Ut),t.stroke()}),Jm(Kt,Le),n0(Kt,Le),n.data.id==="yariv"&&(Le.paw=Kt(256,256,t=>_r(t,128,128,127))),["yehuda","yariv"].includes(n.data.id)&&(Le.certificate=Kt(640,480,t=>gf(t,!1)),Le.approved=Kt(640,480,t=>gf(t,!0))),Dm(n,{scene:vn,mat:nn,maps:Le,surface:Ea,canvas:Kt,machines:ys,shadows:mo}),Zm(n,{scene:vn,mat:nn,maps:Le,surface:Ea,canvas:Kt,machines:ys,shadows:mo})}function J1(){if(vn){for(let n of yn.values())h0(n);yn.clear(),lh.clear();for(let n of[s0,Aa,Ea]){for(let e of n)e.dispose();n.length=0}vn.clear()}}function l0(){if(!tr)return;let n=innerWidth/innerHeight,e=sn(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*sn(1.6,devicePixelRatio)));tr.setSize(Math.round(e*n),e,!1),Ct.aspect=n,Ct.baseFov=Ct.fov=vs(59,sn(98,66*Math.pow(1.62/n,.5))),Ct.updateProjectionMatrix()}window.addEventListener("resize",l0);var K1=new G;function c0(n){return K1.set(n.x,n.y+1.63,n.z).project(Ct)}function hh(){return Math.atan(Math.tan(Ct.fov*Ut/360)*Ct.aspect)}function h0(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),vn.remove(n)}function ch(n,e){let t=new Nt(new Pt({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}function _s(n,e,t,i){let s=new at(new Tt(1,1),new Lt({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-Ut/2,n.add(s),s}function u0(n){return lh.has(n)||lh.set(n,Kt(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),lh.get(n)}function $1(n){let{boss:e,data:t,time:i}=n,s=e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=It(i*10);if(Ta.last===r)return;Ta.last=r;let o=Ta.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+t.id.toUpperCase()+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);Ta.tex.needsUpdate=!0}function j1(n){return Kt(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*Ut),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}function Q1(n,e){let{jesse:t,p:i,time:s}=n,{mark:r,mode:o,from:a,to:l,t:c}=t,u=o==="run",h=o==="pounce",f=o==="warn",d=(l.x-a.x)*fn(i.a)+(l.z-a.z)*Ye(i.a)<0,x=u?"run-jesse"+It(s*15)%8+(d?"L":""):f?"jesse1":h?c<.69?"jesse2":"jesse3":o==="sit"||c<.38?"jesse4":It(s*5)%2?"jesse0":"jesse5",y=u?1.43:h?1.13:1.15,p=Math.hypot(t.x-i.x,t.z-i.z),m=sn(1,vs(0,(p-.48)/1.05)),S=u?.04*nr(Ye(s*13)):f?.036*nr(Ye(c*Ut*3)):.014*Ye(s*7),R=e(t,x,t.y+y*(u?.37:.44)+S,y,{ground:!0,alpha:m,rot:h?.19*t.side*Ye(c*Ut):0});f&&(R.s.scale.y*=1-.12*c),h&&(R.s.scale.x*=1+.07*Ye(Ut*c));let M=Wt(n.room,t.x,t.z);R.sh.position.y=M+.021,R.sh.material.opacity=.74/(1+vs(0,t.y-M)),R.paw||(R.paw=_s(R,Le.paw,ah,.88),R.timer=_s(R,Le.ring,16759019,1),R.paw.renderOrder=1,R.timer.renderOrder=2,R.tag=ch(R,u0("JESSE")),R.tag.scale.set(.93,.31,1)),R.tag.visible=!h&&m>.68&&p>2,R.tag.position.y=t.y+1.24+S,R.paw.visible=R.timer.visible=!!r,r&&(R.paw.position.set(r.x-t.x,r.y+.047,r.z-t.z),R.paw.rotation.z=i.a,R.paw.scale.setScalar(r.r*2),R.timer.position.copy(R.paw.position),R.timer.position.y+=.01,R.timer.scale.setScalar(r.r*(2.25+.7*Ha(t))),R.paw.material.opacity=.77+.19*Ye(s*17))}function vf(n){let{p:e,time:t,boss:i}=n,s=n.shake*(Math.random()-.5),r=n.result==="win",o=r?1.04-n.slow:0,a=(n.impact/.45)**2,l=Ye(Ut*n.rush/.235),c=(n.introTime||0)/.86,u=c*c*(3-2*c),h=Ct.baseFov+u*9+l*7+a*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil;nr(Ct.fov-h)>.015&&(Ct.fov=h,Ct.updateProjectionMatrix()),Ct.position.set(e.x,e.y+.865,e.z),Ct.rotation.set(e.pitch,-e.a,s*.28+n.roll+.073*a*n.thump,"YXZ"),u&&(Ct.position.x-=1.55*u,Ct.position.y+=4.48*u,Ct.position.z+=5.12*u,Ct.rotation.x-=.47*u,Ct.rotation.y-=.15*u),Ct.updateMatrixWorld(),$1(n);for(let _ of ys)_(t);_f.forEach((_,L)=>{_.position.y=L<16?.25:(t*.26+L*.851)%3.8,_.material.opacity=(.62+Ye(L*7+t*(L<16?3:1.9))*.27)*(L<16?.36:.88)});for(let _ of n.traces)eS(n,_.x,_.y,_.z,_.color,_.bolt);n.traces.length=0;let f=new Set;function d(_,L,P,T,C={}){let A=yn.get(_);return A||(A=new gt,yn.set(_,A),vn.add(A),A.s=ch(A,Le[L]),C.ground&&(A.sh=_s(A,mo,ah,.78)),C.ring&&(A.ring=_s(A,Le.ring,C.ring,.95))),f.add(_),A.position.set(_.x,0,_.z),A.s.position.y=P,A.s.scale.setScalar(T),A.s.material.map=Le[L],A.s.material.rotation=C.rot||0,A.sh&&(A.sh.position.y=.007,A.sh.scale.set(T*.84,T*.52,1)),A.ring&&(A.ring.position.y=.014,A.ring.scale.setScalar(T*(1+.06*Ye(t*6)))),A.s.material.color.set(C.color||ah),A.s.material.opacity=C.alpha??1,A}function x(_,L,P){let T=yn.get(_);if(!T){T=new gt,vn.add(T),yn.set(_,T);let C=_.r?"mark":"lane";if(Le[C]||(Le[C]=j1(_.r)),T.base=_s(T,Le[C],ah,.85),T.base.scale.set(_.r?_.r*2:_.w,_.r?_.r*2:_.d,1),_.r){if(T.flash=_s(T,Le.ring,16771728,.9),_.id!=="stamp"&&(Le.area||(Le.area=Kt(256,256,A=>{A.fillStyle="#ff1739b0",A.strokeStyle="#ffa987",A.lineWidth=8,A.beginPath(),A.arc(128,128,123,0,2*Ut),A.fill(),A.stroke()})),T.base.material.map=Le.area),_.id==="stamp"){T.plunger=[];for(let[A,U,B,k,F]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let V=new at(new At(U,A,k,20),new Lt({color:F}));V.userData.height=B,T.add(V),T.plunger.push(V)}}}else T.rotation.y=-_.a;T.position.set(_.x,.034+(_.y||0),_.z),e0(T,_,Le)}if(f.add(_),t0(n,T,_,L,P),T.plunger){let C=Math.hypot(_.x-n.p.x,_.z-n.p.z);for(let A of T.plunger)A.position.y=A.userData.height+(P?(1-L)**2*13:L**1.8*64),A.visible=C>1.56&&A.position.y<4.2}T.base.material.opacity=P?L:.77+.21*Ye(t*23),P&&(T.base.position.y=(1-L)*.27,T.base.material.blending=Et),T.flash&&(T.flash.scale.setScalar(_.r*(P?3.8-L:2.24)),T.flash.position.y=P?.15:.39,T.flash.material.opacity=P?L:.59+.27*Ye(12*t))}for(let _ of n.room.blocks)if(_.drop){let L=t-_.at,P=d(_,_.loot,.52+.075*Ye(L*4.7)+.51*Ye(Ut*sn(1,L*2)),.62,{rot:.11*Ye(L*3),ground:!0,ring:_.loot?5701631:16736330});P.s.renderOrder=3}for(let _ of n.zones)x(_,i.wind/i.delay,!1);let y=2.04,p=1-(i.wind/i.delay||0),m=i.type,S=i.anim>0?sn(5,2+It((.69-i.anim)*6.1)):i.wind>0?It(p*2.88):0;if(i.type==="gal"?(i.change?(m="callgal",S=(i.change>.49?i.reserve:!i.reserve)?[7,6,5,4,3,2,1,0][sn(7,It((1.26-i.change)*5.18)+(i.change<=.49?1:0))]:i.change>.49?i.change>1.04?0:i.change>.73?1:i.change>.61?2:3:i.change>.355?4:i.change>.225?5:i.change>.116?6:7):i.reserve?(m="reserve",S=i.muzzle?3:i.wind?p>.44?2:1:i.recover>.28?2:i.recover?1:0):i.move==="stamp"||!i.move?(m="stampgal",S=i.wind?p<.18?0:p<.34?1:p<.51?2:p<.923?3:4:i.anim>.599?5:i.anim>.382?6:i.anim?7:0,S===3&&(y*=1.14)):S=i.wind?p>.6?2:1:i.anim?i.anim>.41?3:4:0,i.change&&(y*=1+.12*Math.exp(-((i.change-.49)**2)/.008))):i.type==="daniel"?(m="band",S=_d(i,p),S>=4&&(y*=1.12),y+=i.pulse*.18):i.type==="elad"?(m="fling",i.wind?S=p<.16?0:p<.44?1:p<.89?2:3:i.release?S=i.release>.17?4:i.release>.079?5:6:i.recover>.58?S=3:S=i.recover||n.shots.some(_=>_.disc)?7:0):rh.includes(i.type)&&(m="act-"+i.type,S=$m(i,p)),i.flight&&!r)m="run-"+i.type+(i.reserve?6:2)+(i.dir<0?"L":"");else if(!i.wind&&!i.recover&&!i.change&&i.speed>.4){let _=i.type==="gal"?It(i.stride*7)%4+(i.reserve?4:0):It(i.stride*8)%8;m="run-"+i.type+_+(i.dir<0?"L":"")}else m+=S;i.wind>0&&(y*=1+.064*p);let R=jm(i,p,t,S),M=i.flinch>0&&!i.wind&&!i.change&&!i.rush&&!i.muzzle&&!i.strike&&!i.release&&!i.pulse&&!(i.type==="daniel"&&i.recover);if(r||M){let _=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv"].indexOf(i.reserve?"reserve":i.type),L=r?o<.09?0:o<.23?1:o<.545?2:3:i.flinch>.126?1:0;m="recoil"+"ABCDE"[It(_/2)]+(_%2*4+L),y=1.91*(r?1+.068*Ye(sn(1,o*3.5)*Ut)-.13*o:1)}let E=r?.61*vs(0,Ye(sn(1,o/.545)*Ut))+.073*vs(0,Ye((o-.545)*17))*(o>.545?1:0):R.up,v=d(i,m,y*.478+E,y,{ground:!0,ring:i.enraged?16723798:16760146,rot:r?.125*Ye(o*11)*i.turn:R.tilt,alpha:1});if(v.position.y=i.y,i.flight){let _=Wt(n.room,i.x,i.z,0,i.y)-i.y;v.sh.position.y=_+.02,v.ring.position.y=_+.025,v.s.material.rotation=.18*Ye(Ut*2*i.flight.t)}else v.sh.position.y=.018,v.ring.position.y=.021;let g=i.hit/.089;if(v.s.material.color.setRGB(1+g*1.98,1-g*.21,1-g*.31),r||(v.s.scale.y*=1+R.scale,v.s.scale.x*=1-R.scale*.59),v.ring.material.color.setHex(i.exposed?4653047:i.wind?16201767:i.enraged?16723798:16760146),i.wind&&v.ring.scale.setScalar(y*(1.44-.59*p)),!r&&i.echo)for(let _ of i.echo){let L=1-(t-_.at)/.165;if(L<=0)continue;let P=d(_,m,v.s.position.y,y*(.86+L*.12),{alpha:L*.34,color:16742208});P.s.renderOrder=0}if(v.s.renderOrder=1,i.rush&&!r&&v.s.scale.multiplyScalar(1.05),r&&(v.ring.visible=!1),i.change&&!r?(v.wipe||(v.wipe=_s(v,Le.ring,16768359,.92),v.wipe.scale.setScalar(1.85)),v.wipe.visible=i.change<.87,v.wipe.position.y=(.87-i.change)*2.32,v.wipe.material.opacity=sn(1,i.change*4)):v.wipe&&(v.wipe.visible=!1),i0(n,v,p,Le),(i.move==="papers"||v.copies)&&Hm(v,i,p,Le),i.reserve&&(i.wind||i.muzzle)&&!n.result){v.sight||(v.sight=new at(new ft(.014,.014,1),new Lt({color:16725296,transparent:!0,depthWrite:!1})),v.add(v.sight),v.flash=ch(v,Le.fire),v.flash.renderOrder=3);let _=-.54*fn(i.aim)+.17*Ye(i.aim),L=-.54*Ye(i.aim)-.17*fn(i.aim),P=i.target.x-i.x-_,T=i.target.z-i.z-L,C=v.sight;C.visible=!!i.wind&&p>.44,C.position.set(_+P*.44,1,L+T*.44),C.scale.z=.88*Math.hypot(P,T),C.rotation.y=Math.atan2(P,T),C.material.opacity=.4+.25*Ye(t*32)+.26*p,v.flash.visible=!0,v.flash.position.set(_,1.04,L),v.flash.scale.setScalar(i.muzzle?.57:.16+.085*p)}else v.sight&&(v.sight.visible=v.flash.visible=!1);n.jesse&&Q1(n,d);for(let _ of n.shots){if(_.wave){let C=d(_,_.icon,_.y+.055*Ye(t*12),1.44,{rot:.125*Ye(_.age*8),ground:!0});C.s.scale.y*=.46,C.s.renderOrder=3;continue}if(_.paper||_.disc||_.tracer){let C=yn.get(_);C||(C=_.paper?Wm(Le,mo):qm(_,Le,mo),vn.add(C),yn.set(_,C)),f.add(_),C.sync(_,Ct);continue}let L=_.ball||_.hatch||_.back,P=_.ball?.34:_.hatch?.52:_.icon===11?.65:_.gold?.37:_.icon==="envelope"?.64:.5,T=d(_,_.icon,_.y+(L?0:.078*Ye(_.age*8)),P,{rot:_.icon===5?_.age*8:Ye(t*7)*.23,ground:!0,ring:L?3538938:16719936});if(_.ball||_.gold||_.hatch||_.swing){T.streak||(T.streak=new at(new Hs(.091,1,7).rotateX(-Ut/2),new Lt({color:_.ball?16725076:_.gold?16764465:5570549,blending:Et,transparent:!0,opacity:.73,depthWrite:!1})),T.add(T.streak));let C=T.streak;C.scale.z=sn(_.ball?.96:.65,_.age*6);let A=Math.atan2(_.vx,_.vz);C.rotation.y=A,C.position.set(-Ye(A)*C.scale.z*.5,_.y,-fn(A)*C.scale.z*.5)}T.s.renderOrder=3,T.glow||(T.glow=ch(T,Le.fire),T.glow.scale.setScalar(.68),T.glow.material.opacity=.78,T.glow.renderOrder=2),T.glow.position.y=T.s.position.y,L&&(T.glow.material.color.setHex(2555903),T.glow.scale.setScalar(P*2.17))}for(let _ of n.fx){let L=_.ttl/_.life,P=sn(1,L*2);if(_.impact)x(_,L,!0);else if(_.star){let T=d(_,"spark",_.y,_.size*(.4+Ye(Ut*L)),{alpha:P,rot:L*.56,color:_.crit?16763986:16774337});T.s.renderOrder=4}else if(_.shock){let T=yn.get(_);if(!T){T=new gt;for(let C=0;C<2;C++){let A=_s(T,Le.ring,C?16760373:16773090,1);A.material.blending=Et}vn.add(T),yn.set(_,T),T.position.set(_.x,0,_.z)}for(let[C,A]of T.children.entries())A.position.y=.12+.38*L*(1+C),A.scale.setScalar((1-.8*L**2)*(C?4.65:5.21)),A.material.opacity=P;f.add(_)}else if(_.chip){let T=yn.get(_);if(!T){let C=new ft(.155,.19,.12);for(let A=0;A<C.attributes.uv.count;A++){let U=C.attributes.uv;U.setXY(A,U.getX(A)*.29+nr(_.vx%1)*.67,U.getY(A)*.3+nr(_.vy%1)*.7)}T=new at(C,new Lt({map:Le["case"+n.level]})),vn.add(T),yn.set(_,T)}f.add(_),T.position.set(_.x,_.y,_.z),T.scale.setScalar(P),T.rotation.set(L*13,_.vy*6,L*9)}else if(_.word){let T=d(_,"ring",_.y,_.size,{alpha:P,rot:.12});T.s.material.map=u0(_.word),T.s.scale.y*=.34,T.s.renderOrder=4}else if(_.line){let T=yn.get(_);if(!T){T=new gt,vn.add(T),yn.set(_,T);let C=new at(new ft(_.width,_.width,_.len),new Lt({color:_.color,transparent:!0,depthWrite:!1}));T.add(C),T.position.copy(_.pos),T.lookAt(_.target)}T.children[0].material.opacity=P,T.children[0].scale.x=T.children[0].scale.y=.3+L*.7,f.add(_)}else d(_,_.icon??"fire",_.y,_.size*(.55+.45*L),{color:_.color,alpha:P,rot:_.ttl*9})}for(let[_,L]of yn)f.has(_)||(h0(L),yn.delete(_));tr.render(vn,Ct),u||Vm(tr,n,Ct.aspect)}var nr=Math.abs;function eS(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:l}=n,c=new G(l.x+Ye(l.a)*.44+fn(l.a)*.064,l.y+.77+l.pitch*.43,l.z-fn(l.a)*.44+Ye(l.a)*.064),u=new G(e,t,i);n.fx.push({line:!0,width:a,target:u,pos:c.clone().lerp(u,.5),len:c.distanceTo(u),color:s,ttl:o,life:o})}var Me=n=>document.getElementById(n),{min:Ca,max:_o,sin:l2,cos:c2,round:Ef,floor:f0,PI:h2}=Math,Mf=Me("menu"),Zn=Me("hud"),Ii=Me("content"),rr=Me("world"),On="home",ht,Sn=!1,Bn=0,or=!1,Ss=null,Rf=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,$t=Rf;Zn.classList.toggle("touch",$t);document.addEventListener("pointerdown",n=>{Sn||!n.pointerType||($t=Rf||n.pointerType!=="mouse",Zn.classList.toggle("touch",$t))},!0);var Cf=n=>n[0].toUpperCase()+n.slice(1),bf=new Map,kt,Ia,zn=!1,Pa,dh,La={},Ua=(n,e)=>{if(bf.has(n))return bf.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function Da(n,e){bf.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var ar=Ua("duels",{}),ir=Ua("round",0),Ji=Ua("sensitivity",1);zn=Ua("mute",!1);var lr=Ua("music",80),If=()=>zn?"Sound off":"Music "+lr+"%";function xo(n){return'<img class="figure" src="gifs/'+n+'.gif" alt="'+Cf(n)+'">'}function kn(n,e,t="btn"){return'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>"}function Pf(n){return'<div class="kicker">'+n+"</div>"}function d0(){Me("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(zn?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',Me("audio").title=zn?"Unmute":"Mute"}d0();var Ra=new Map;function Sf(n){return La[n]?Promise.resolve(La[n]):(Ra.has(n)||Ra.set(n,tS(n).finally(()=>Ra.delete(n))),Ra.get(n))}async function tS(n){for(let e=0;e<3;e++){let t=new AbortController,i=setTimeout(()=>t.abort(),7500);try{let s=await fetch("assets/"+n+".mp3",{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw new Error("Audio response "+s.status);let r=await kt.decodeAudioData(await s.arrayBuffer());return La[n]=r,r}catch{e<2&&await new Promise(s=>setTimeout(s,350*(e+1)))}finally{clearTimeout(i)}}}function gh(){if(!kt||kt.state==="closed"){try{kt=new AudioContext}catch{return}let n=kt.createDynamicsCompressor();n.threshold.value=-6,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.14,n.connect(kt.destination),Ia=kt.createGain(),Ia.gain.value=.72,Ia.connect(n),Pa=new ka(kt,n,Sf),Sf("standup");for(let e of["pew","jesse","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])Sf(e)}kt.state!=="running"&&kt.resume().catch(()=>{})}function p0(){!Sn||zn||(!kt||kt.state!=="running"?(gh(),Na()):!Pa.current&&!Ra.size&&Na())}function yt(n,e,t,i="triangle",s=.12){if(!kt||zn)return;let r=kt.createOscillator(),o=kt.createGain(),a=kt.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(Ia),r.start(a),r.stop(a+t+.01)}function ci(n,e=.65,t=1,i=!1){if(!kt||zn)return;if(n==="hop"){yt(106,410,.2,"triangle",.27),yt(69,42,.1,"sine",.28);return}if(n==="land"){yt(118,34,.19,"sine",e),yt(309,46,.086,"triangle",e*.53);return}if(n==="launch"){yt(99,780,.47,"triangle",.29),yt(295,1260,.37,"sine",.126);return}if(n==="call"){yt(720,1230,.22,"sine",.19),yt(1080,1845,.29,"sine",.13);return}if(n==="clink"){yt(1950*t,635*t,.073,"sine",e*.57),yt(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){yt(1250,1350,.104,"square",e*.25),yt(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(yt(984*t,618*t,.077,"sine",e*.37),yt(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="parry"&&(yt(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return yt(338*t,190*t,.34,"triangle",.21);if(n==="dash"){yt(130,990,.18,"sine",.22),yt(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(yt(176,39,.137,"sine",.33),yt(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(yt(115,31,.255,"sine",.46),yt(268,52,.124,"triangle",.29)),n==="hurt")return yt(115,42,.27,"sawtooth",.18);if(!La[n])return;let s=kt.createBufferSource(),r=kt.createGain();return s.buffer=La[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(Ia),s.start(),s}function Lf(){Pa?.stop()}function Na(){if(!kt||zn||!lr){Lf();return}Sn?Pa.play(ht.data.id,ht.boss.enraged,.0065*lr,dh):On==="intro"&&Pa.play(Qi[Bn].id,!1,.0039*lr,dh)}function m0(){gh(),zn=!zn,Da("mute",zn),d0(),zn||yt(350,770,.16),Na();let n=Ii.querySelector("[data-cmd=music]");n&&Ot(n,If())}Me("audio").onclick=m0;Me("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(Me("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",Me("sparks").append(e)}function bs(n,e,t,i){On=n,Sn=!1,Ss=null,Lf(),yh(),document.pointerLockElement&&document.exitPointerLock(),Mf.hidden=!1,Zn.hidden=!0,Mf.className=n,Ii.innerHTML=e,Me("foot").textContent=t||"ASE  /  TEL AVIV",Me("stamp").textContent=i||"BOSS RUSH",Ii.getAnimations().forEach(s=>{s.cancel(),s.play()})}var hr=n=>String(n+1).padStart(2,"0"),rn=(n,e="home")=>kn(n,e,"link"),cr=n=>n.toFixed(1)+"s",g0=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',ph=()=>ui.filter(n=>ar[n]).length;function Df(){let n=ir>0&&ir<9;bs("home",'<section class="hero"><h1>OUT OF<b>OFFICE</b></h1><div class="ribbon">BOSS RUSH</div><p>Take down all nine coworkers.<br>One boss per arena.</p>'+kn(n?"Continue \u2022 "+hr(ir):ir===9?"Play again":"Start game",n?"continue":"start")+kn("Level select","choose","btn levels")+'<div class="actions">'+(n?rn("Restart","start"):"")+rn("Office Cam","reels")+"</div></section>","ASE   /   TEL AVIV",ph()?ph()+" / 9   DEFEATED":"SOLO   //   01 \u2013 09")}function x0(){let e=On==="pause"?rn("\u2039 Resume","resume"):rn("\u2039 Menu");bs("choose",'<section class="pick"><div class="hline"><h2>Level <span>select</span></h2>'+e+'</div><div class="rivals">'+Qi.map((t,i)=>{let s=ar[t.id];return'<button class="rival" data-cmd="duel-'+i+'" aria-label="Level '+hr(i)+" \xB7 "+Cf(t.id)+" \xB7 "+t.room+(s?" \xB7 Best "+cr(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+hr(i)+"</small>"+(s?"<strong>\u2713 "+cr(s)+"</strong>":"")+xo(t.id)+"<div><h3>"+t.id+"</h3><p>"+t.room+"</p></div></button>"}).join("")+"</div></section>",$t?"Campaign progress stays saved":"1 \u2013 9  /  Choose a level   \u2022   Campaign progress stays saved",ph()+" of 9 beaten")}function Nf(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function Uf(n){Ss={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:Me("reel").getContext("2d"),frame:-1},_0(0)}function _0(n){let e=Ss,t=e.time+=n;if(e.pet&&(e.pet=_o(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),f0(t*16)!==e.frame){if(e.frame=f0(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&ci(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&ci("hen",.45,1.17),e.h==="tal"&&ci("bottle",.88,1),e.h==="yaron"&&ci("ping",.48,1),e.h==="yehuda"&&ci("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&ci(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,ci("call")),o0(e.ctx,e.h,t,e.pet),Me("caption").textContent="\u201C"+pr[e.h][e.impact?2:1]+"\u201D",Me("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function Tf(n){let e=es[(n+es.length)%es.length];bs("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+rn("\u2039 Menu")+"</div>"+Nf()+'<div class="row">'+rn("\u2039 Prev","prev")+g0(e)+(e==="jesse"?kn("Pet Jesse","pet"):kn("Fight "+e,"duel-"+ui.indexOf(e)))+rn("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+pr[e][4],hr(es.indexOf(e))+" / 10"),Uf(e)}function y0(){return'<div class="keys">'+($t?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash")+'</div><p class="fine">'+($t?"Swipe to look":"\u2190 \u2192 turn")+" &nbsp; / &nbsp; "+($t?"Swap for shotgun &nbsp; / &nbsp; Shield when full":"E swap gun &nbsp; / &nbsp; Q shield when full")+"</p>"}function go(n,e=!1){Bn=n,or=e;let t=Qi[Bn];bs("intro",'<section class="brief"><div class="reelwrap">'+Nf()+'</div><div class="info">'+Pf("Level "+hr(Bn)+" / 09  \u2022  "+t.room)+"<h2>"+t.id+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+kn("Fight "+t.id,"go")+rn("Back",or?"choose":"home")+'</div></div><div class="instructions">'+y0()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",ar[t.id]?"Best   "+cr(ar[t.id]):""),Uf(t.id),dh={},Na()}function nS(n){let e=ht.data,t=e.id,i=ht.endTime,s=ar[t];n&&((!s||s>i)&&(ar[t]=i,Da("duels",ar)),or||(ir=Bn+1,Da("round",ir))),ci(n?"upgrade":"crash",.75);let r=Bn<8?kn("Next \u2022 "+Cf(ui[Bn+1]),"nextboss"):or?kn("Level select","choose"):kn("Jesse\u2019s review","review");bs(n?"victory":"loss",'<section class="result"><div class="spot">'+xo(t)+"</div><div>"+Pf("Level "+hr(Bn)+" / 09   \u2022   "+e.room)+"<h2>"+t+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+cr(i)+"   \u2022   "+ht.hp+" HP left   \u2022   "+ht.parries+" counters   \u2022   "+ht.bestStreak+" hit streak":e.tip)+'</p><div class="row">'+(n?r:kn("Retry","retry"))+rn(n?"Rematch":"See intro",n?"retry":"intro")+(n&&or&&Bn===8?"":rn("Level select","choose"))+rn("Menu")+"</div></div></section>",n?"Rival defeated":"Move sideways to dodge",ph()+" / 9   DEFEATED")}function iS(){bs("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+kn("Pet Jesse","pet")+"</div>"+Nf()+'<div class="row">'+rn("Main menu")+rn("Fight again","start")+g0("jesse")+"</div></section>","Jesse   /   Canine Resources","Campaign complete"),Uf("jesse"),ci("jesse",.83)}function Fa(){!Sn||ht.result||bs("pause",'<div class="paused">'+Pf("Round paused  /  "+ht.data.room)+"<h2>Beat <span>"+ht.data.id+'</span></h2><p class="tip">'+ht.data.tip+"</p>"+y0()+'<div class="row">'+kn("Resume","resume")+rn("Sensitivity "+Ef(Ji*100)+"%","sensitivity")+rn(If(),"music")+rn("Retry","retry")+rn("Level select","choose")+rn("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function wf(n=!1){if(!n)try{On!=="intro"&&(dh={}),ht=new el(Bn,{play:ci,finish:nS}),$t&&On==="intro"&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(ht.introTime=.86),a0(ht),vf(ht)}catch(e){console.error(e),bs("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+kn("Menu","home")+"</div>");return}if(yh(),$t||v0(),Ss=null,Mf.hidden=!0,Zn.hidden=!1,On="game",Sn=!0,!n){let e=ht.data,t=e.id==="yariv"?'<span class="duo">'+xo("yariv")+xo("jesse")+"</span>":xo(e.id);Me("reveal").innerHTML=t+"<div><b>"+e.id+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+e.enrage+'</h3><p id="punchline">'+(e.phaseTip||e.line)+"</p></div>"}Me("stage").innerHTML="Level "+hr(Bn)+" / 09<span>"+ht.data.room+"</span>",n||(Me("lastHP").style.transition="none",Zi(Me("lastHP"),1)),Na(),b0(),Af=performance.now()}function fh(n){if(!n)return;gh(),yt(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":go(0);break;case"continue":go(ir);break;case"choose":x0();break;case"reels":Tf(0);break;case"next":case"prev":Tf(es.indexOf(Ss.h)+(e==="next"?1:-1));break;case"pet":Ss&&(Ss.pet=1),ci("jesse",.9),Me("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":go(+t,!0);break;case"nextboss":go(Bn+1,or);break;case"intro":go(Bn,or);break;case"review":iS();break;case"go":case"retry":wf();break;case"resume":wf(!0);break;case"music":{if(zn)m0();else{let i=[0,25,50,80,100];lr=i[(i.indexOf(lr)+1)%i.length],Da("music",lr),Ot(Ii.querySelector("[data-cmd=music]"),If())}break}case"sensitivity":{let i=[.35,.5,.7,1,1.35,1.7];Ji=i[(i.indexOf(Ji)+1)%i.length],Da("sensitivity",Ji),Ot(Ii.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+Ef(Ji*100)+"%");break}default:Df()}}Ii.addEventListener("click",n=>fh(n.target.closest("[data-cmd]")?.dataset.cmd));var Fn={},Gt={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},yo=new Ga,sr=!1,uh=!1;function v0(){if(!rr.requestPointerLock||document.pointerLockElement||sr)return;sr=!0;let n=e=>{if(Sn&&!$t&&e?.name==="NotSupportedError")try{rr.requestPointerLock()?.catch(()=>{sr=!1});return}catch{}sr=!1};try{rr.requestPointerLock({unadjustedMovement:!0})?.catch(n)}catch(e){n(e)}}function Ff(){yo.flush(Gt,Ji),ht.trigger(Gt)}var Oa=!1,Ms=null,ur=null,xh=0,_h=0;function yh(){yo.reset(),Object.keys(Fn).forEach(n=>delete Fn[n]),Oa=!1,Ms=ur=null,xh=_h=0,Gt.mx=Gt.my=0,Gt.doDash=Gt.doJump=!1,Me("stick").firstChild.style.transform=""}function sS(){On="intermission",Sn=!1,Lf(),yh(),document.pointerLockElement&&document.exitPointerLock(),Me("advance").focus({preventScroll:!0})}function S0(){On!=="intermission"||!ht.cutIn||(yh(),ht.continueFight(),gh(),yt(275,640,.092,"square",.037),wf(!0))}Me("advance").onclick=S0;Me("pause").onclick=Fa;document.addEventListener("keydown",n=>{if(n.code==="KeyV"&&!n.repeat){Me("audio").click();return}if(On==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&S0();return}if(!Sn){if(n.repeat)return;if(On==="choose"){if(/^[1-9]$/.test(n.key)){fh("duel-"+(Number(n.key)-1));return}let e={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[n.code];if(e){n.preventDefault();let t=[...Ii.querySelectorAll(".rival")],i=t.indexOf(document.activeElement);t[i<0?0:(i+e+9)%9].focus();return}}n.code==="Escape"?On==="pause"||On==="choose"&&Ii.querySelector("[data-cmd=resume]")?fh("resume"):Df():On==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?fh(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&Ii.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(p0(),Fn[n.code]=!0,n.code){case"Escape":case"KeyP":Fa();break;case"ShiftLeft":case"ShiftRight":Gt.doDash=!0;break;case"Space":case"KeyJ":Gt.doJump=!0;break;case"KeyF":Ff();break;case"KeyQ":ht.ability();break;case"KeyE":ht.swap();break;case"KeyR":ht.refill();break;case"Digit1":case"Digit2":ht.gun!==Number(n.key)-1&&ht.swap();break}});document.addEventListener("keyup",n=>delete Fn[n.code]);document.addEventListener("pointerlockerror",()=>{sr=!1});document.addEventListener("pointerlockchange",()=>{let n=uh;sr=!1,uh=document.pointerLockElement===rr,yo.reset(),Gt.mx=Gt.my=0,uh&&(!Sn||$t)?document.exitPointerLock():n&&!uh&&Sn&&!$t&&Fa()});document.addEventListener("visibilitychange",()=>{document.hidden&&Fa()});window.addEventListener("blur",()=>Fa());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});rr.oncontextmenu=n=>n.preventDefault();document.addEventListener("pointerdown",p0,!0);rr.onpointerdown=n=>{Sn&&(n.pointerType==="mouse"&&!Rf?(n.button===2&&ht.swap(),n.button===0&&(Oa=!0,Ff()),$t&&($t=!1,Zn.classList.remove("touch")),v0()):(n.clientX<innerWidth*.42&&Ms==null?(Ms=n.pointerId,Of(n)):ur=n.pointerId,rr.setPointerCapture(n.pointerId)))};var mh={};function Of(n){let e=Me("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=_o(1,Math.hypot(t,i)/(.38*e.width));xh=t/s/(.38*e.width),_h=-i/s/(.38*e.width),Me("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{mh[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(Sn){if(n.pointerType==="mouse"){if($t||sr&&!document.pointerLockElement)return;let e=n.getCoalescedEvents?.();if(e?.length)for(let t of e)yo.move(t.movementX,t.movementY);else yo.move(n.movementX,n.movementY)}else if(Ms===n.pointerId)Of(n);else if(ur===n.pointerId){let e=mh[n.pointerId];if(!e)return;Gt.mx+=(n.clientX-e[0])*3.6*Ji/_o(innerWidth,innerHeight*.71),Gt.my+=(n.clientY-e[1])*1.18*Ji/innerHeight,mh[n.pointerId]=[n.clientX,n.clientY]}}});function M0(n){delete mh[n.pointerId],(n.pointerType==="mouse"||n.target===Me("blast"))&&(Oa=!1),Ms===n.pointerId&&(Ms=null,xh=_h=0,Me("stick").firstChild.style.transform=""),ur===n.pointerId&&(ur=null)}document.addEventListener("pointerup",M0);document.addEventListener("pointercancel",M0);Me("stick").onpointerdown=n=>{Ms=n.pointerId,n.target.setPointerCapture(Ms),Of(n)};Me("blast").onpointerdown=n=>{ur==null&&n.pointerType!=="mouse"&&(ur=n.pointerId),n.target.setPointerCapture(n.pointerId),Oa=!0,Ff()};Me("jump").onpointerdown=()=>Gt.doJump=!0;Me("dash").onpointerdown=()=>Gt.doDash=!0;Me("power").onpointerdown=()=>ht.ability();Me("swap").onpointerdown=()=>ht.swap();function Ot(n,e){n.textContent!==e&&(n.textContent=e)}var vh=n=>Me(n).querySelector(".meter i"),rS=vh("vitals"),oS=vh("boss"),aS=vh("skill"),lS=vh("gun"),Zi=(n,e)=>n.style.transform="scaleX("+e+")";function b0(){let n=ht,e=n.boss,t=n.data,i=n.cutIn;Me("rage").hidden===i&&(Me("rage").hidden=!i,Zn.classList.toggle("intermission",i),i&&sS()),n.jesse&&Ot(Me("stage").firstElementChild,"Dodge Jesse  /  Hit Yariv"),e.type==="gal"&&Ot(Me("stage").firstElementChild,"Week "+e.week+"  /  "+(e.reserve?"On base":"In office"));let s=Math.ceil(100*e.hp/e.max),r=e.wind>0,o=n.zones.some(y=>Bh(y,n.p));Ot(Me("bossName"),t.id+(t.id==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+s+"%"),Dd(n,Me("cracks"),Me("denied")),Ld(n,Me("sprint")),Pd(n,Me("radar"),hh()),n.time>.025&&(Me("lastHP").style.transition=""),Zi(Me("lastHP"),e.hp/e.max);let a=n.boost>0;Zn.classList.toggle("approach",!!n.introTime),Zn.classList.toggle("boosted",a),Zn.classList.toggle("knockout",n.result==="win"),Zn.classList.toggle("focus",n.focus>0),Zn.classList.toggle("critical",!!n.crit),Zn.classList.toggle("chargedShot",n.streak%8===7),Me("runner").classList.toggle("empty",!!n.dash),Zi(Me("runner").querySelector("i"),1-n.dash/1.12),Ot(Me("dashStatus"),n.dash?"Dash "+cr(n.dash):$t?"Dash ready":"Shift  /  Dash"),Ot(Me("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+cr(n.high):n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),Ot(Me("chain"),!n.result&&n.streak>=3?n.streak%8===7?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),Me("chain").style.opacity=Ca(1,n.streakTime*4),Me("chain").style.transform="skew(-8deg) scale("+(1+e.hit*.85)+")",Zi(oS,e.hp/e.max),Zi(rS,n.hp/100),Zi(aS,n.charge/10),Zi(lS,n.ammo/n.cap),Me("boss").classList.toggle("mad",e.enraged),Me("hit").hidden=!n.hit,Me("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let l=Ja(n)||ja(n);Me("target").style.color=l?"#70fff6":n.onTarget()?"#ffdf42":"#fff";let c=Me("warning");if(c.hidden=!r,r){Ot(c.firstChild,e.label),c.dataset.caller!==(e.delegate||"")&&(c.dataset.caller=e.delegate||"",c.querySelector("img")?.remove(),e.delegate&&c.insertAdjacentHTML("beforeend",xo(e.delegate)));let y=n.zones.length?o?e.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":"Dodge the volley";["ruler","discs","return"].includes(e.move)&&(y="Shoot it back!"),["serve","rally"].includes(e.move)&&(y="Shoot it back!"),["eggs","prompt"].includes(e.move)&&(y="Shoot the eggs!"),e.move==="papers"&&(y="Shoot the papers back!");let p=e.move==="papers"?"he":"en";c.firstChild.lang!==p&&(c.firstChild.lang=p),(e.reserve||e.move==="riff"||e.move==="solo")&&(y="Jump or strafe"),(e.move==="fill"||e.move==="encore")&&(y=o?"Keep moving":"Clear!"),Ot(c.children[1],y),c.classList.toggle("clear",y==="Clear!"),Zi(c.children[2],e.wind/e.delay)}let u=Oh(Pn(n.p,e)-n.p.a),h=Me("bubble");if(h.hidden=!n.talk||!!e.wind||Math.abs(u)>hh()*.95,!h.hidden){Ot(h,n.banter);let y=c0(e),p=y.x<-.12?1:-1,m=innerWidth<=innerHeight,S=m?12:Math.min(23,14*innerHeight/innerWidth+5),R=50+50*y.x+S*p;h.classList.toggle("right",p>0),h.style.left=_o(20,Ca(80,R))+"%",h.style.top=_o(23,Ca(41,50-50*y.y-(m?6:1)))+"%"}let f=Me("behind");Ot(f,Math.abs(u)>hh()&&!n.result?u<0?"\u25C0  "+t.id:t.id+"  \u25B6":""),f.classList.toggle("left",u<0),Me("blood").style.color=n.ouch?"#ff2025":"#39faf0",Me("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:o?.18:0,o&&!n.shield&&!n.rush&&(Me("blood").style.color="#ff2840"),Ot(Me("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let d=n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&n.time<5?$t?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":l?"Fire to return!":Rs(n)&&!n.onTarget()?Rs(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":n.time<6&&!r?$t?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"",x=Me("pounce");if(x.hidden=!n.jesse?.mark,!x.hidden){let y=!Rh(n);x.classList.toggle("clear",y),Ot(x.querySelector("span"),y?"Clear!":"Pounce \u2022 Dodge!"),Zi(x.querySelector("i"),Ha(n.jesse))}Ot(Me("hint"),n.result||r||n.popTime||!x.hidden?"":d),Ot(Me("hp"),n.hp+" HP"),Ot(Me("gunname"),a?"Rapid "+Math.ceil(n.boost)+"s":n.gun?"Panini":"CC-9000"),Ot(Me("ammo"),n.ammo+" / "+n.cap),Ot(Me("ability"),n.shield?"Shield active":n.charge===10?$t?"Tap shield":"Q   \u2022   Shield ready":"Shield"),Ot(Me("skill").children[1],n.shield?cr(n.shield):Ef(n.charge*10)+"%"),Me("skill").classList.toggle("charged",n.charge===10||n.shield>0),Me("vitals").classList.toggle("low",n.hp<34),Me("power").style.opacity=n.charge===10?1:.52,Me("dash").style.opacity=n.dash?.48:1}var Af=0;function T0(n){requestAnimationFrame(T0);let e=Ca(.1,_o(1e-4,(n-Af)/1e3));if(Af=n,Ss&&_0(e),!!Sn){for(yo.flush(Gt,Ji),Gt.x=+!!Fn.KeyD-+!!Fn.KeyA+xh,Gt.y=+!!(Fn.KeyW||Fn.ArrowUp)-+!!(Fn.KeyS||Fn.ArrowDown)+_h,Gt.turn=+!!Fn.ArrowRight-+!!Fn.ArrowLeft,Gt.fire=!!(Oa||Fn.KeyF);Sn&&e>0;){let t=Ca(e,.02);ht.step(t,Gt),e-=t}Sn&&((!ht.cutIn||Me("rage").hidden)&&vf(ht),b0())}}Promise.all([r0,document.fonts.load("32px Impactful"),document.fonts.load("24px Display"),document.fonts.load("48px Hebrew","\u05DB\u05E9\u05E8\u05D5\u05EA")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");es.includes(t)?Tf(es.indexOf(t)):e.has("levels")?x0():ui.includes(e.get("boss"))?go(ui.indexOf(e.get("boss")),!0):Df(),requestAnimationFrame(T0)}).catch(n=>{console.error(n),Ii.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
