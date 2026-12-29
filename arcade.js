function ey(n){return n==="gal"?"standup":n==="yariv"?"overage":"score-"+n}var ty={home:"menu",choose:"menu",review:"menu",crawl:"crawl",modes:"cantina",pairs:"cantina",custom:"cantina",perks:"cantina"};function lm(n){return ty[n]||(n.startsWith("victory")?"menu":n.startsWith("loss")?"cantina":"")}var nc=class{constructor(e,t,i){this.ctx=e,this.bus=t,this.load=i}play(e,t,i,s,{since:r=null,backup:o=!0}={}){let a=ey(e);if(this.current&&this.request?.owner===s&&this.request.phase===t){this.request.volume=i,this.current?.gain.gain.setTargetAtTime(i,this.ctx.currentTime,.03);return}this.stop();let l=this.request={name:a,phase:t,volume:i,owner:s},h=(u,d)=>{if(!u||l!==this.request||this.current&&d!==a)return;this.fade();let g=this.ctx,c=g.createBufferSource(),x=g.createGain(),m=t?1.065:1,p=r===null?0:g.currentTime-r;if(p>u.duration-1)return;c.buffer=u,c.loop=r===null,c.playbackRate.value=m,c.connect(x).connect(this.bus);let v=g.currentTime;x.gain.value=0,x.gain.linearRampToValueAtTime(l.volume,v+.06);let S=this.saved,_=r!==null?p:S?.owner===s&&S.phase===t&&S.name===d?S.offset:t?u.duration/2:0;c.start(v,_),this.current={owner:s,phase:t,source:c,gain:x,name:d,time:v,offset:_,rate:m}},f=()=>{if(o&&this.request===l&&!this.current){let u=a==="standup"?"overage":"standup";this.load(u).then(d=>h(d,u))}};this.timer=setTimeout(f,750),this.load(a).then(u=>{l===this.request&&(clearTimeout(this.timer),u?h(u,a):f())})}fade(){let e=this.current;if(!e)return;let t=this.ctx.currentTime,i=e.gain.gain;this.saved={owner:e.owner,phase:e.phase,name:e.name,offset:(e.offset+(t-e.time)*e.rate)%e.source.buffer.duration},i.cancelScheduledValues(t),i.setTargetAtTime(0,t,.012),e.source.stop(t+.065),this.current=null}stop(){clearTimeout(this.timer),this.request=null,this.fade()}};var ic=class{constructor(){this.reset()}reset(){this.first=!0,this.dx=this.dy=0}move(e,t){let i=this.first?112:224;this.first=!1,!(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)>i)&&(this.dx+=e,this.dy+=t)}flush(e,t){let i=this.dx*.00238*t,s=this.dy*.00165*t,r=Math.max(1,Math.hypot(i,s)/.45);e.mx+=i/r,e.my+=s/r,this.dx=this.dy=0}};function cm(n){let e=[],t=[],i=[];function s(u,d,g,c,x,m="deck",p=""){let v=p.endsWith("x"),S=p.startsWith("-")?1:-1;e.push({x:u,z:d,rx:g/2,rz:c/2,height:x,style:m,solid:!0,ax:p&&v?x*S/g:0,az:p&&!v?x*S/c:0})}let r=(u,d,g,c,x,m)=>s(u,d,g,c,x,"ramp",m),o=(u,d,g=1.16,c=5.85)=>s(u,d,g,g,c,"post"),a=(u,d)=>t.push({x:u,z:d}),l=(u,d)=>i.push({x:u,z:d,wait:0}),h,f;switch(n){case"gal":h=12.2,f=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),l(0,-9.3);for(let u of[-1,1])s(7.95*u,-3.9,3.9,13.6,1.5),r(7.95*u,4.65,3.9,3.5,1.5,"z"),o(5.25*u,-3.93),o(5.43*u,5.96,1.37),a(4.62*u,-.9),l(7.96*u,.65);s(0,9,8,2.8,1.15);break;case"elad":h=11.6,f=13.1;for(let u of[-1,1])s(u*7.9,u*.75,3.8,13,1.34),r(u*7.9,u*9.05,3.8,3.6,1.34,u>0?"z":"-z"),s(u*3.8,u*9.5,4.4,3.8,1.4),s(u*6.45,-u*6.83,5,2.16,2.58),l(u*6.45,-u*6.78),a(u*4.87,-u*3.4),o(-u*3.92,u*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":h=11.1,f=10.15;for(let u of[-1,1]){s(0,u*7.47,8,2.94,1.3),l(0,u*7.28),r(0,u*5,3.8,2,1.3,u<0?"z":"-z");for(let d of[-1,1])o(4.88*u,4.84*d,.94,4.22),s(u*7.7,4.63*d,3.28,4.6,1.15);a(u*4.85,0),s(u*7.7,0,3.28,4.66,2.45)}break;case"sean":h=13.55,f=11.45;for(let u of[-1,1]){for(let d of[-1,1])o(6.66*u,4.55*d,1.51,5.85),o(10.98*u,1.55*d,1.37,4.65);s(6.66*u,0,1.51,7.6,1.22),s(9.13*u,0,3.42,11.2,2.55),l(9.13*u,0),r(9.13*u,7.7*u,3.42,4.2,2.55,u>0?"z":"-z"),a(5.32*u,2.62*u),s(1.9*u,-8.13*u,6.65,2.8,1.48)}break;case"daniel":h=13.9,f=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),l(0,-8.81);for(let u of[-1,1])o(u*6.14,-2.63,1.39,5.84),o(u*6.14,4.64,1.39,5.84),s(u*9.28,.06,4.9,3.25,1.33),r(u*9.28,3.4,4.9,3.43,1.33,"z"),l(u*9.28,0),a(u*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":h=10.9,f=14.85;for(let u of[-1,1])s(u*6.83,-3.2*u,2.8,11.2,1.4),r(u*6.83,3.91*u,2.8,3.02,1.4,u>0?"z":"-z"),o(4.21*u,-4.12*u,1.22),o(4.21*u,-8.15*u,1.22),s(2.82*u,10.89*u,9.3,4,1.39),r(1.2*u,7.41*u,3.1,2.96,1.39,u>0?"-z":"z"),s(6.73*u,-7.33*u,3.14,2.94,2.6),l(6.73*u,-7.33*u),a(4.13*u,-6.08*u);break;case"tal":h=11.28,f=14.5;for(let u of[-1,1]){s(0,u*10.39,12.52,5.42,1.55),s(0,u*11.68,6.16,2.82,2.65),l(0,u*11.68),a(0,u*6.42);for(let d of[-1,1])r(d*4.65,u*5.99,3.04,3.38,1.55,u>0?"-z":"z"),o(d*5.65,u*2.52,.94,6.37);s(8.03*u,0,3.44,12.54,1.22)}break;case"yaron":h=14.15,f=10.62;for(let u of[-1,1]){s(u*9.33,0,6.72,12.36,1.18),s(u*11.21,0,2.96,12.36,2.32),l(u*11,0),a(u*4.58,0),r(u*7.85,7.4*u,3.76,2.44,1.18,u>0?"z":"-z");for(let d of[-1,1])o(u*4.85,d*4.68,.9,4.8);s(0,u*7.88,6.9,2.36,1.4)}break;case"amir":h=14.2,f=14.2,s(0,-9.6,7.6,5,1.45),r(0,-5.75,4,2.7,1.45,"z"),s(0,-10.6,4,2.7,2.7),l(0,-10.5);for(let u of[-1,1])s(u*10.1,0,4.4,9.4,1.4),r(u*10.1,6.35,4.4,3.3,1.4,"z"),s(u*11.3,-1.6,2.1,3.2,2.6),l(u*11.3,-1.6),o(u*5.6,-6.7,1.3,5.85),o(u*5.6,6.7,1.3,5.85),a(u*5.7,0),a(u*8.4,-9),s(u*5.4,11,5,3.6,1.3);break;case"yariv":h=13.85,f=13.65;for(let u of[-1,1])for(let d of[-1,1])s(8.12*u,8.12*d,7,6.78,1.34),s(9.68*u,9.64*d,3.88,3.74,2.4),o(6.38*u,6.64*d,.95,5.3),l(9.23*u,9.27*d),u===d?(r(8.25*u,3.02*d,3.15,3.42,1.34,d>0?"-z":"z"),a(3.23*u,6*d)):(r(2.94*u,8.39*d,3.36,3.2,1.34,u>0?"-x":"x"),a(6*u,3.16*d));break}return{w:h,h:f,x:h-.94,z:f-.94,terrain:e,pads:t,prizes:i}}function xr(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function et(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=xr(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var ny={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],amir:[[-2.6,-.3,1.3],[2.6,-.3,1.3],[-4.7,3.1,1.2],[4.7,3.1,1.2],[-2.2,-4.4,1.25],[2.2,-4.4,1.25],[0,5.4,1.2]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:ks,min:wa,max:zs,sin:hm,cos:um,hypot:fm}=Math;function dm(n){let e=cm(n);e.blocks=ny[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:zs(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=et(e,t.x,t.z);return e}function sc(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let l=null;for(let h of n.solids){if(!h.solid&&!h.hp)continue;let f=h.x-e.x,u=h.z-e.z,d=h.rx+r,g=h.rz+r,c=0,x=s;if(ks(t)<1e-7){if(ks(f)>d)continue}else{let v=f/t,S=d/ks(t);c=zs(c,v-S),x=wa(x,v+S)}if(ks(i)<1e-7){if(ks(u)>g)continue}else{let v=u/i,S=g/ks(i);c=zs(c,v-S),x=wa(x,v+S)}if(c>x||x<1e-4)continue;let m=a+c*o,p=xr(h,e.x+c*t,e.z+c*i);if(m>p){let v=(h.ax||0)*t+(h.az||0)*i-o;if(v<=0||(c+=(m-p)/v,c>x||a+o*c>h.height+.001))continue}a+c*o<0||(l=h,s=c)}return l?{block:l,range:s}:null}function zt(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return sc(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}var lf=n=>n.tune.pierce?{solids:n.room.terrain}:n.room;function yr(n){let{p:e}=n;return sc(lf(n),e,hm(e.a),-um(e.a),48,0,Math.tan(e.pitch))}function Yi(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=zs(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365});for(let s of n.living)n.result||fm(s.x-e.x,s.z-e.z)>=2.28||(n.hurt(36*n.tune.power,!0,s),s.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u2212"+Math.round(36*n.tune.power),.72));n.audio("crash",.42,1.37),n.burst(e,null,10,e.height*.6,e.loot?3668479:16741964);for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*hm(r),vz:o*um(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=zs(.038,n.shake)}}function vr(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let l=wa(s[r],zs(-s[r],e[r]+o));for(let h of s.solids){if(!h.solid&&!h.hp)continue;let f=h["r"+r]+.29;if(ks(e[a]-h[a])>=h["r"+a]+.29||ks(l-h[r])>=f)continue;let u=xr(h,r==="x"?l:e.x,r==="z"?l:e.z,.29);if(e.y>=u-(e.grounded&&h.solid?.21:.01))continue;if(n.rush&&!h.solid){Yi(n,h,3,e);continue}let d=h[r]-Math.sign(o)*(f+1e-5);l=o>0?zs(e[r],d):wa(e[r],d)}e[r]=l}}function pm(n,e){for(let t of n.room.blocks)if(t.flash=zs(0,t.flash-e),!(n.p.y>1.12||!t.drop||fm(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<n.maxHP){let i=wa(24,n.maxHP-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{abs:hf,atan2:iy,sin:sy,cos:ry,min:cf,max:Ta,hypot:oy}=Math,ro=(n,e)=>oy(n.x-e.x,n.z-e.z),uf=({x:n,y:e,z:t})=>({x:n,y:e,z:t}),ff=.82,oo=(n,e,t)=>zt(n,e,t,.16,3,3);function rc(n){let{room:e,boss:t}=n;n.queued=[],n.shots=[],n.zones=[],t.preview=null,t.wind=t.rush=t.recover=t.strike=t.speed=0,t.move="",t.echo=null,t.summon=1.65,n.talker=t,n.banter=`Jesse, fetch
their badge!`,n.talk=1.37;let i=t.x;oo(e,t,t)&&(i-=Math.sign(i)*1.45);let s=n.jesse={x:i,z:t.z,y:et(e,i,t.z),side:-1,mark:null};df(n,s)}function df({room:n,p:e,boss:t},i){let s=iy(t.x-e.x,e.z-t.z),r;for(let o of[.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){let a=s+i.side*o,l=e.x+sy(a)*3.8,h=e.z-ry(a)*3.8;if(hf(l)>n.x||hf(h)>n.z)continue;let f={x:l,z:h,y:et(n,l,h)};if(!(oo(n,f,e)||oo(n,i,f))){r=f;break}}r||(r=[{x:0,z:i.z},{x:i.x,z:0},{x:0,z:0}].filter(o=>ro(o,i)>1&&!oo(n,i,o)).sort((o,a)=>ro(o,e)-ro(a,e))[0]||uf(i),r.y=et(n,r.x,r.z)),i.from=uf(i),i.to=r,i.mode="run",i.t=0,i.duration=Ta(.55,ro(i,r)/8.3)}function ay(n,e){let{room:t,p:i}=n,s=ro(e,i);if(s>6.3||s<1.85||oo(t,e,i))return df(n,e);e.mark={x:i.x,z:i.z,y:et(t,i.x,i.z,.29,i.y+.05),r:1.6},e.mode="warn",e.t=0,e.duration=ff,e.airTime=.42+.037*s,n.audio("jesse",.64,1.05)}function oc(n){return(n.mode==="warn"?ff*(1-n.t)+n.airTime:n.airTime*(1-n.t))/(ff+n.airTime)}function pf(n){let e=n.jesse?.mark,t=n.p;return!!e&&ro(e,t)<e.r&&hf(t.y-e.y)<.88&&!oo(n.room,e,t)}function mm(n){n.mode="sit",n.mark=null,n.t=0}function mf(n,e){let t=n.jesse,i=()=>et(n.room,t.x,t.z);if(t.mode==="sit"){t.y=Ta(i(),t.y-6*e);return}t.t=cf(1,t.t+e/t.duration);let{t:s,mode:r,from:o,to:a}=t;if(t.mark&&(t.mark.y=et(n.room,t.mark.x,t.mark.z,.29,t.mark.y+.01)),r==="run"||r==="pounce"){t.x=o.x+(a.x-o.x)*s,t.z=o.z+(a.z-o.z)*s;let h=4*s*(1-s);if(r==="pounce")t.y=Ta(i(),o.y+(a.y-o.y)*s+.81*h);else{let f=cf(1,s+.14/t.duration),u=et(n.room,o.x+(a.x-o.x)*f,o.z+(a.z-o.z)*f);t.y=Ta(i(),t.y-6*e,cf(t.y+10*e,u))}}else t.y=Ta(i(),t.y-6*e);if(s<1)return;if(r==="rest"){t.side*=-1,df(n,t);return}if(r==="run"){ay(n,t);return}if(r==="warn"){t.mode="pounce",t.from=uf(t),t.to=t.mark,t.duration=t.airTime,t.t=0,n.audio("hop",.39,1.35);return}let l=pf(n)&&!n.shield&&!n.rush&&!n.protection;t.mark=null,t.mode="rest",t.t=0,t.duration=1.24,t.hug=l,n.burst(t,null,9,t.y+.14,16742075),n.audio("land",.34,1.47),l&&(n.damage(12,!1,o),n.result||n.pop("MANDATORY CUDDLE!",.89))}var gi=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","horizon","discs","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Shoot the kosher certificates back at Yehuda. Jump the scanner beams and dodge the steaks.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["papers","scan","steak","cross"],enrage:"He needs the original. In triplicate."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. Watch for champagne charges between pours.",ko:"Tal accepted second place after confirming it comes with lounge access.",loss:"You have been upgraded to a later flight.",moves:["carpet","fizz","upgrade","fizz"],enrage:"He\u2019s buying the whole arena."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Five-Minute Sync",room:"Conference room 09",wall:7,color:"#61ffe2",base:"#173149",icon:"meeting",emblem:"meeting",line:"\u201CI booked an hour in case the five minutes run over.\u201D",tip:"Dodge the invites and reply-all volleys. Yariv also delegates attacks to his team.",ko:"Yariv left the meeting. Jesse made you the host.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","replyAll","monologue"],enrage:"\u201CYou declined the invite. I\u2019ve sent Jesse in person.\u201D",phaseTip:"Dodge Jesse\u2019s pounce. Your shots pass right through her. Keep firing at Yariv!"}],ao={id:"amir",title:"Autonomous Machine for Imaginary Results",room:"The server cathedral",wall:9,color:"#ff9a3d",base:"#1c1440",icon:"s2",emblem:"s14",line:"\u201CI read the whole group chat. I have some feedback.\u201D",tip:"It copies everyone\u2019s attacks. When it hallucinates, only three of the seven shots are real.",ko:"A.M.I.R. has reached its usage limit. It resets when the hair does.",loss:"Great question! You lost. Would you like me to do that again?",moves:["hallucinate","copy","monologue","copy"],enrage:"It found the archive.",phaseTip:"It copies faster now. Solid shots hurt. See-through ones are made up."},tn=[...gi,ao],Zi=gi.map(n=>n.id),gm={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",papers:"\u05EA\u05E2\u05D5\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",carpet:"Red carpet",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",replyAll:"Reply all",monologue:"Circular monologue",horizon:"The edge",hallucinate:"Hallucination",copy:"Training data"};var ly=()=>({foeHP:1,foeTime:1,shotSpeed:1,hurt:1,lead:.55,combo:!1,bounce:0,size:1,spam:0,haze:!1,jesse:!1,noCover:!1,maxHP:100,power:1,panini:1,rate:1,cap:24,reload:1.04,run:1,dash:1.12,gravity:22,jump:8.6,charge:1,shieldTime:2.25,shieldStart:0,bolt:8,leech:0,regen:0,returns:1,reach:1,revive:0,dashHit:0,vacuum:0,pierce:!1,fetch:0,onlyPanini:!1}),Ri={casual:{name:"Casual Friday",blurb:"Slower shots, softer hits. Nobody aims ahead of you.",set(n){n.hurt*=.6,n.shotSpeed*=.84,n.foeTime*=1.16,n.foeHP*=.85,n.lead=0}},full:{name:"Full-time",blurb:"The way it was meant to be suffered.",set(){}},oncall:{name:"On call",blurb:"They aim where you\u2019re going to be. It\u2019s 03:00.",set(n){n.hurt*=1.3,n.shotSpeed*=1.17,n.foeTime*=.84,n.foeHP*=1.12,n.lead=1}}},si={gravity:{icon:10,name:"Imaginary gravity",blurb:"Somebody proved it isn\u2019t real. You float.",set(n){n.gravity*=.42}},dome:{icon:8,name:"The dome",blurb:"There\u2019s a dome. Every shot bounces off it.",set(n){n.bounce+=2}},espresso:{icon:13,name:"Double espresso",blurb:"Everyone is 25% faster. Including you.",set(n){n.shotSpeed*=1.25,n.foeTime*=.78,n.run*=1.2,n.dash*=.8,n.rate*=.86}},strike:{icon:0,name:"One strike",blurb:"One hit and you\u2019re out. Nothing personal.",set(n){n.maxHP=1,n.leech=n.regen=0}},glass:{icon:9,name:"Glass ceiling",blurb:"Everybody deals double damage.",set(n){n.hurt*=2,n.power*=2}},hotdesk:{icon:14,name:"Hot desking",blurb:"No crates. No cover. No assigned seating.",set(n){n.noCover=!0}},panini:{icon:3,name:"Carbs only",blurb:"You get the Panini. Just the Panini.",set(n){n.onlyPanini=!0,n.panini*=1.12}},dog:{icon:6,name:"Bring your dog",blurb:"Jesse joins the fight. She picks nobody\u2019s side.",set(n){n.jesse=!0}},daniels:{icon:5,name:"Three Daniels tall",blurb:"Bosses are huge. Easier to hit, harder to finish.",set(n){n.size*=1.45,n.foeHP*=1.3}},haze:{icon:12,name:"Somebody sprayed",blurb:"You can\u2019t see the far wall. That\u2019s what they want.",set(n){n.haze=!0}},atall:{icon:4,name:"@all",blurb:"Every attack tags everyone. The tags home in.",set(n){n.spam+=1}},tokens:{icon:1,name:"Token limit",blurb:"Half the magazine, 40% more damage.",set(n){n.cap=12,n.power*=1.4}}},Pn={sick:{icon:0,name:"Sick day",blurb:"+20 max HP and a proper lie-down.",set(n){n.maxHP+=20},heal:45},battery:{icon:1,name:"AAA batteries",blurb:"+10 magazine, 35% faster reload. The whole bag is batteries.",set(n){n.cap+=10,n.reload*=.65}},prompt:{icon:2,name:"Golden prompt",blurb:"Power shot every 5 hits instead of 8.",set(n){n.bolt=5}},panini:{icon:3,name:"Extra filling",blurb:"The Panini deals 35% more damage.",set(n){n.panini*=1.35}},soda:{icon:4,name:"Soda tap",blurb:"Damage you deal heals you. Finally, in the kitchen.",set(n){n.leech+=.014}},steak:{icon:5,name:"5 kg entrec\xF4te",blurb:"+25% damage. You run 6% slower.",set(n){n.power*=1.25,n.run*=.94}},fetch:{icon:6,name:"Good girl",blurb:"Jesse runs down a boss every 9 seconds.",set(n){n.fetch=n.fetch?n.fetch*.6:9}},paddle:{icon:7,name:"It\u2019s table tennis",blurb:"Returned shots hit 60% harder and are easier to catch.",set(n){n.returns*=1.6,n.reach*=1.35}},island:{icon:8,name:"Auto-reply",blurb:"Survive one knockout. \u201CI am out of the office.\u201D",set(n){n.revive++}},bubbly:{icon:9,name:"Business class",blurb:"Board every fight with a full shield. It lasts longer too.",set(n){n.shieldStart=10,n.shieldTime+=.9}},flat:{icon:10,name:"No curvature",blurb:"Your shots fly straight through crates.",set(n){n.pierce=!0}},trainer:{icon:11,name:"Tiny Thai trainer",blurb:"Dash into a boss for 45 damage.",set(n){n.dashHit+=45}},vacuum:{icon:12,name:"Vacuum 3000",blurb:"Dashing sucks up every shot around you.",set(n){n.vacuum=cy(n.vacuum,2.1)}},coffee:{icon:13,name:"Coffee run",blurb:"Move 14% faster and dash 30% sooner.",set(n){n.run*=1.14,n.dash*=.7}},admin:{icon:14,name:"Admin rights",blurb:"Shield charges 70% faster.",set(n){n.charge*=1.7}},plant:{icon:15,name:"Office plant",blurb:"Slowly regrow HP. Nobody has ever watered it.",set(n){n.regen+=.62}}},{max:cy}=Math;function Bs({difficulty:n="full",conditions:e=[],perks:t=[]}={}){let i=ly();(Ri[n]||Ri.full).set(i);for(let s of t)Pn[s]?.set(i);for(let s of e)si[s]?.set(i);return i}var{floor:Aa,max:lc,round:ac,min:xm}=Math;function _r(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.pick=i=>i[Aa(t()*i.length)],t.deal=(i,s)=>{let r=i.slice(),o=[];for(;o.length<s&&r.length;)o.push(r.splice(Aa(t()*r.length),1)[0]);return o},t}var xi=n=>tn.findIndex(e=>e.id===n);function ym(n){return[..._r(n).deal(gi.map(e=>e.id).filter(e=>e!=="yariv"),8),"yariv",ao.id].map(xi)}var vm=n=>Array.isArray(n)&&n.length===10&&n[8]===xi("yariv")&&n[9]===xi(ao.id)&&new Set(n).size===10&&n.every(e=>tn[e]),hy={gal:[.94,1,1],elad:[1.12,1,.94],michael:[1.04,1,1],sean:[1,1.12,.84],daniel:[.96,1.08,.88],yehuda:[1.12,.95,1.05],tal:[1,1.04,.95],yaron:[1.22,.72,1.4],yariv:[.96,1.05,.9],amir:[.86,1.05,.9]};function _m(n,e,t){let i=Bs({difficulty:e}),s=xm(1,n/7),[r,o,a]=hy[t]||[1,1,1];return i.foeHP*=(1.18+.04*s)*r,i.foeTime*=(.88-.1*s)*o,i.shotSpeed*=1.08+.07*s,i.hurt*=(1.12+.16*s)*a,e==="oncall"&&(i.hurt*=.88),e!=="casual"&&(i.lead=lc(i.lead,.72+.13*s),i.combo=n>2),i}var Gs=[{foes:["daniel","daniel"],name:"Creative differences",line:"Both members of the band showed up."},{foes:["gal","gal"],name:"Reporting line",line:"Gal reports to Gal. Gal is on reserve duty."},{foes:["elad","yaron"],name:"Return policy",line:"Everything they throw can be sent back."},{foes:["michael","yehuda"],name:"Surf, turf & paperwork",line:"One brought the steak. One wants to see its ID."},{foes:["yariv","sean"],name:"Agentic meeting",line:"614 slides. All of them generated."},{foes:["tal","elad"],name:"Flight risk",line:"Seat 1A versus the edge of the map."},{foes:["yaron","michael"],name:"Contact sports",line:"Don\u2019t call either of them a hobby."},{foes:["gal","yariv","sean"],name:"Steering committee",line:"Three bosses. Zero decisions."}];function cc(n,e){let t=Aa((e-1)/9),i=_r(n+t*977).deal(gi.map(h=>h.id),9),s=_r(n*31+e*7919),r=i[(e-1)%9],o=[r];e===10||e>10&&e%10===0?o[0]=ao.id:e%4===0&&o.push(s.pick(gi.map(h=>h.id).filter(h=>h!==r)));let a=e<3?[]:s.deal(uy,xm(3,e<6?+(e%2>0):1+Aa((e-6)/6))),l=lc(0,e-12);return{n:e,foes:o,rules:a,scale:(o.length>1?.38:.52)+.045*e+.004*l**2,pace:lc(.6,1.04-.018*e),hurt:.8+.03*e+.005*l**2}}var uy=["gravity","dome","espresso","hotdesk","dog","daniels","haze","atall","tokens"];function bm(n,e,t){let i=Bs({difficulty:t,perks:e,conditions:n.rules});return i.foeHP*=n.scale,i.foeTime*=n.pace,i.hurt*=n.hurt,i}var fy=new Set(["sick","soda","steak","panini","fetch","island","trainer","coffee","plant"]),dy=new Set(["panini","soda","steak","fetch","paddle","trainer"]);function Sm(n,e,t,i=!1){return _r(n*17+e*104729).deal(Object.keys(Pn).filter(s=>!(i&&dy.has(s))&&(fy.has(s)||!t.includes(s))),3)}var Mm=(n,e,t=[])=>{let i=Bs({difficulty:e,conditions:t});return i.foeHP*=[0,1,.62,.5][n.length],i.hurt*=n.length>1?.85:1,i},py=[["strike","dog"],["hotdesk","strike"],["glass","strike"],["espresso","strike"],["tokens","panini"]];function gf(n=new Date){let e=n.getFullYear(),t=n.getMonth(),i=n.getDate(),s=ac((Date.UTC(e,t,i)-Date.UTC(2026,11,28))/864e5),r=_r(e*1e4+(t+1)*100+i),o=s%7===0?[ao.id]:s%5===0?r.pick(Gs.slice(0,7)).foes.slice():[r.pick(gi).id],a;do a=r.deal(Object.keys(si),2);while(py.some(l=>l.every(h=>a.includes(h))));return{number:s,foes:o,rules:a,key:e+"-"+(t+1)+"-"+i}}function xf(n){let e=n.result==="win",t=[["Fight",ac(n.points)]];return e&&(t.push(["Early finish",lc(0,ac((95-n.endTime)*32))]),t.push(["Health left",ac(1500*n.hp/n.maxHP)]),n.hitsTaken||t.push(["Not a scratch",2500])),{parts:t,total:t.reduce((i,[,s])=>i+s,0)}}function hc(n){return n>=14e3?5:n>=10500?4:n>=7500?3:n>=4500?2:n>=1500?1:0}var wm=["Needs improvement","Meets some expectations","Meets expectations","Exceeds expectations","Promoted","Self-promoted"],Tm=n=>n.toLocaleString("en-US"),Am="https://razor29.github.io/ase-game/";function Em(n,e,t){let i=hc(t);return"ASE WARS   Daily stand-up #"+n.number+`
`+n.foes.map(Rm).join(" + ")+"  \u2022  "+n.rules.map(s=>si[s].name).join(" + ")+`
`+"\u{1F7E9}".repeat(i)+"\u2B1B".repeat(5-i)+"  "+Tm(t)+`
`+(e.result==="win"?"KO in "+e.endTime.toFixed(1)+"s, "+e.hp+" HP left":"Knocked out after "+e.endTime.toFixed(1)+"s")+`
`+Am+"?daily"}function yf(n,e){return"ASE WARS   You\u2019re invited: "+n.foes.map(Rm).join(" + ")+(n.rules.length?"  \u2022  "+n.rules.map(t=>si[t].name).join(" + "):"")+(e?`
I scored `+Tm(e)+". Your calendar shows you\u2019re free.":"")+`
`+my(n,e)}var Rm=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1);function my({foes:n,rules:e,difficulty:t},i){let s=new URLSearchParams({invite:n.join(".")});return e.length&&s.set("rules",e.join(".")),t&&t!=="full"&&s.set("pace",t),i&&s.set("beat",i),Am+"?"+s}function Cm(n){let e=(r,o,a)=>(n.get(r)||"").split(".").filter(l=>o.includes(l)).slice(0,a),t=e("invite",tn.map(r=>r.id),3);if(!t.length)return null;let i=n.get("pace"),s=Aa(Number(n.get("beat")));return{foes:t,rules:[...new Set(e("rules",Object.keys(si),12))],difficulty:i==="casual"||i==="oncall"?i:"full",beat:s>0&&s<1e6?s:0}}var vf=["Intern","Junior","Senior","Team lead","VP","Acting Gal"],{min:Im,max:Ea,floor:gy}=Math,br=n=>Im(5,gy(n.style)),_f=n=>1+br(n)*.25;function Ln(n,e,t=0){if(n.result)return;let i=br(n);n.idle=0,n.promoted||(n.style=Im(5,n.style+e*(n.p.grounded?1:1.35))),n.points+=t*_f(n),!(br(n)<=i)&&(n.rankUp=.6,br(n)===5&&!n.promoted?(n.promoted=5,n.high=Ea(n.high,5),n.audio("upgrade",.6,1.52),n.pop("SELF-PROMOTED   /   DOUBLE DAMAGE",1.2),n.promotions=(n.promotions||0)+1):n.audio("clink",.3,1+.16*br(n)))}function Pm(n){n.style=Ea(0,n.style-1.35),n.promoted=0}function Lm(n,e){if(n.rankUp=Ea(0,n.rankUp-e),n.promoted){n.promoted=Ea(0,n.promoted-e),n.promoted||(n.style=2.6);return}n.idle+=e,n.idle>1.5&&(n.style=Ea(0,n.style-e*(.2+.07*n.style)))}var Dn=n=>Math.round(n).toLocaleString("en-US"),Ra=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n],Hn=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1),ms=n=>n.map(Hn).join(" + "),Ji=n=>'<img class="figure" src="gifs/'+n+'.gif" alt="'+Hn(n)+'">',Xt=(n,e,t="btn")=>'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>",rt=(n,e="home")=>Xt(n,e,"link"),Mr=n=>'<div class="kicker">'+n+"</div>",Sr=n=>'<i class="loot" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>',bf=n=>'<span class="chip">'+Sr(si[n].icon)+si[n].name+"</span>",Dm=n=>'<span class="stars" aria-label="'+n+' of 5">'+"\u2605".repeat(n)+"<s>"+"\u2605".repeat(5-n)+"</s></span>",Nm=n=>"--arena:url(assets/level-"+n+".webp);--color:"+tn.find(e=>e.id===n).color,uc=n=>'<div class="poster n'+n.length+'" style="'+Nm(n[0])+'">'+n.map(Ji).join("")+"</div>",Sf=(n,e)=>'<div class="hline"><h2>'+n+"</h2>"+e+"</div>",xy=[{id:"campaign",art:5,name:"Campaign",line:"Nine episodes. Nine coworkers. One way out."},{id:"overtime",art:0,name:"Overtime",line:"Endless shifts on one health bar. Pick a perk after each."},{id:"pairs",art:1,name:"Double-booked",line:"Two or three bosses in the same room at the same time."},{id:"inbox",art:2,name:"Inbox Zero",line:"No bosses. Just mail, from every direction, forever."},{id:"daily",art:3,name:"Daily stand-up",line:"One fight a day. The whole team gets the same one."},{id:"custom",art:4,name:"Custom invite",line:"Build an unfair fight and send it to a colleague."}];function Um(n,e){return'<section class="pick modes">'+Sf("Game <span>modes</span>",'<div class="ends">'+e+rt("\u2039 Menu")+"</div>")+'<div class="grid">'+xy.map((t,i)=>'<button class="tile mode" data-cmd="mode-'+t.id+'" style="--at:'+t.art%2*100+"% "+Math.floor(t.art/2)*50+'%"><small>'+(i+1)+"</small>"+(n[t.id]?"<strong>"+n[t.id]+"</strong>":"")+"<div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function Om(n,e){return'<section class="pick pairs">'+Sf("Double-<span>booked</span>",'<div class="ends">'+e+rt("\u2039 Modes","modes")+"</div>")+'<div class="grid">'+Gs.map((t,i)=>'<button class="tile duel n'+t.foes.length+'" data-cmd="pair-'+i+'" style="'+Nm(t.foes[0])+'"><small>'+(i+1)+"</small>"+(n[i]?"<strong>"+Dm(hc(n[i]))+"</strong>":"")+'<span class="cast">'+t.foes.map(Ji).join("")+"</span><div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function Fm({foes:n,art:e,over:t,name:i,sub:s="",tip:r,rules:o=[],extra:a="",buttons:l,guide:h}){return'<section class="brief"><div class="reelwrap">'+(e===void 0?uc(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+'</div><div class="info">'+Mr(t)+'<h2 class="long">'+i+"</h2>"+(s?"<h3>"+s+"</h3>":"")+'<p class="tip">'+r+"</p>"+(o.length?'<ul class="terms">'+o.map(f=>"<li>"+Sr(si[f].icon)+"<b>"+si[f].name+"</b> "+si[f].blurb+"</li>").join("")+"</ul>":"")+a+'<div class="row">'+l+'</div></div><div class="instructions">'+h+"</div></section>"}function km(n,e,t){let i=s=>' aria-pressed="'+!!s+'"';return'<section class="pick build">'+Sf("Custom <span>invite</span>",rt("\u2039 Modes","modes"))+'<h4>Required attendees <em>up to three</em></h4><div class="faces">'+tn.map(s=>{let r=s.id==="amir"&&!e;return'<button class="face" data-cmd="face-'+s.id+'"'+i(n.foes.includes(s.id))+(r?" disabled":"")+' style="--color:'+s.color+'">'+Ji(s.id)+"<b>"+(r?"???":Hn(s.id))+"</b></button>"}).join("")+'</div><h4>Agenda <em>as unfair as you like</em></h4><div class="toggles">'+Object.entries(si).map(([s,r])=>'<button class="toggle" data-cmd="rule-'+s+'" title="'+r.blurb+'"'+i(n.rules.includes(s))+">"+Sr(r.icon)+r.name+"</button>").join("")+'</div><h4>Pace</h4><div class="toggles">'+Object.entries(Ri).map(([s,r])=>'<button class="toggle" data-cmd="tempo-'+s+'"'+i(n.difficulty===s)+">"+r.name+"</button>").join("")+'</div><p class="tip">'+t+'</p><div class="row">'+Xt("Start meeting","play")+rt("Copy invite link","copyinvite")+"</div></section>"}function zm(n,{over:e,name:t,owned:i,next:s}){return'<section class="pick perks">'+Mr(e)+"<h2>"+t+'</h2><div class="grid">'+n.map((r,o)=>'<button class="tile perk" data-cmd="perk-'+r+'"><small>'+(o+1)+"</small>"+Sr(Pn[r].icon)+"<h3>"+Pn[r].name+"</h3><p>"+Pn[r].blurb+"</p></button>").join("")+'</div><div class="foot"><span class="owned">'+(i.length?i.map(r=>'<span title="'+Pn[r].name+'">'+Sr(Pn[r].icon)+"</span>").join(""):"No perks yet")+"</span><span>"+s+"</span></div></section>"}function Mf({foes:n,art:e,won:t,over:i,title:s,quip:r,parts:o,total:a,record:l,beat:h,buttons:f,scale:u}){let d=u??hc(a);return'<section class="result card"><div>'+(e===void 0?uc(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+"</div><div>"+Mr(i)+'<h2 class="long">'+s+'</h2><p class="quip">'+r+"</p><dl>"+o.map(([g,c],x)=>'<div style="--i:'+x+'"><dt>'+g+"</dt><dd>"+(typeof c=="number"?Dn(c):c)+"</dd></div>").join("")+'</dl><div class="total">'+Dm(d)+"<b>"+Dn(a)+"</b><em>"+wm[d]+"</em></div>"+(h?'<p class="fine">'+(a>h?"You beat the invite by "+Dn(a-h)+". Send it back.":Dn(h-a)+" short of the score in the invite.")+"</p>":l?'<p class="fine">New personal best</p>':"")+'<div class="row">'+f+"</div></div></section>"}var Bm='<div class="sky"><canvas width="1600" height="900"></canvas></div><p class="once">A long time ago, in a calendar far, far away\u2026</p><div class="logo">ASE<b>WARS</b></div><div class="tilt"><div class="scroll"><h3>Episode I</h3><h2>The Acting Manager</h2><p>It is a time of recurring meetings. The rightful manager has stepped out for coffee, and GAL has seized the throne room, promoted himself, and approved the promotion.</p><p>Across the open space, order collapses. One coworker has flattened the EARTH. Another has declared war on BREAD. A third has spent fifty thousand dollars looking for an egg.</p><p>Now a lone employee, armed with a borrowed stapler and a very hot sandwich, must fight through nine desks to reach CONFERENCE ROOM 09 and end the five-minute sync that has kept the galaxy waiting\u2026</p></div></div><button class="btn skip" data-cmd="skip">Skip intro</button>',jw=gi.length;var lo={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv went for coffee. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Relax. Five minutes, tops.","Per slide.",-1,"THE QUICK SYNC","REPLY ALL"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function Gm(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function Hm(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,l="#42ffd1",h="#08142a",f="#fb3852",u="#ffd144",d="#fff4d6",g=(_,T=0,M=0,y=960,b=416)=>{n.fillStyle=_,n.fillRect(T,M,y,b)},c=(_,T,M,y,b=d,N=608,R="Display")=>{n.fillStyle=b,n.font=y+"px "+R,n.textAlign="center",n.fillText(_,T,M,N)},x=(_,T,M,y,b=0)=>{n.save(),n.translate(T,M),n.rotate(b),n.drawImage(t,_%3*320,Math.floor(_/3)*320,320,320,-y/2,-y/2,y,y),n.restore()},m=(_,T,M,y=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=_,n.lineWidth=T,n.moveTo(...M[0]);let b=Math.min(M.length-1,Math.max(0,y*(M.length-1)));for(let N=1;N<=Math.ceil(b);N++){let[R,I]=M[N-1],[C,E]=M[N],D=Math.min(1,b-N+1);n.lineTo(R+D*(C-R),I+D*(E-I))}n.stroke()},p=(_,T,M,y=313,b=f)=>{n.save(),n.translate(T,M),n.rotate(-.145),g(d,-y/2,-37,y,74),n.strokeStyle=b,n.lineWidth=7,n.strokeRect(-y/2,-37,y,74),c(_,0,21,56,b,y-22,"Impactful"),n.restore()};g(h);for(let _=0;_<960;_+=36)g("#112445",_,0,2,416);for(let _=0;_<416;_+=36)g("#112445",0,_,960,2);let v=a<2.4?lo[i][1]:lo[i][2];if(i==="elad"){g("#f4f2df");for(let y=0;y<960;y+=32)g("#c5d7d6",y,0,1,416);for(let y=0;y<416;y+=32)g("#c5d7d6",0,y,960,1);let _="#183991",T="#c32033",M=o?4:a;c("EARTH   /   SIDE VIEW",580,69,51,_,596),m(_,6,[[342,79],[805,76]],M*1.7),m(T,10,[[303,210],[454,209],[680,213],[890,211]],(M-.54)*1.6),m(T,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(M-1.12)*2.8),m(_,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(M-1.45)*2),m(_,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(M-1.75)*3),M>1.98&&c("TLV",759,143,35,_),M>2.3&&m(_,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(M-2.3)*2),M>2.75&&c("WHERE\u2019S THE CURVE?",577,360,56,T,659),o&&(m("#019b71",12,Array.from({length:42},(y,b)=>[292+b*15,225-117*Math.sin(b*Math.PI/41)]),r*2.5),r>.44&&p("BAD MARKER",604,274,368)),g("#466077",0,398,960,18),g("#de273f",500,383,92,15),g(_,602,383,61,15);return}g("#051022",0,0,960,73),c(i.toUpperCase()+"   /   "+lo[i][4],562,55,47,l,726,"Impactful");let S=620;if(i==="jesse"){c("DINNER   /   18:00",614,151,55,u),c(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,d,573,"Impactful");for(let _=0;_<5;_++){let T=o||s>1+_*.27,M=410+_*100,y=290+Math.sin(6*s+_)*5;n.fillStyle=T?u:"#3b4764";for(let b=0;b<4;b++)n.beginPath(),n.ellipse(M-21+b*14,y-12-10*Math.sin(b*Math.PI/3),5.5,8,(b-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(M,y+6,18,13,0,0,7),n.fill()}v=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")g(d,305,92,600,244),c("YARIV   /   COFFEE BREAK",606,145,43,h),c("ACTING TEAM LEAD",607,192,37,h),c("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&p(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&x(3,833,158+12*Math.sin(7*s),129,.18),v=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(g("#202c22",305,92,600,244),c("WEEK 2    /    MILUIM",605,144,42,u),c("ACTING TEAM LEAD",607,194,36,d),p("ALSO GAL",605,258,417,"#174c38"),v="New reporting line. Same guy.");else if(i==="sean")x(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),c("COST PER EGG",453,149,46,u,330),c("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,d,332,"Impactful"),o&&p("FREE TRIAL",542,270),v=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let _=o?300+Math.floor(r*60):Math.min(299,Math.floor(a*120)),T=String(Math.floor(_/60)).padStart(2,"0")+":"+String(_%60).padStart(2,"0");g("#142f4a",339,93,580,224),g(o?f:l,339,93,580,6),c(o?"OVERTIME":"ELAPSED",485,151,36,o?"#ff8291":l,229),c(T,485,243,84,d,233,"Impactful"),g("#476687",629,126,3,141),c("SLIDE",778,151,36,l),c(o?"1 / 614":"1 / ?",778,243,81,d,230,"Impactful"),g("#06162a",370,279,515,13),g(o?f:u,370,279,515*Math.min(1,_/300),13),o&&r>1.03&&p("51 HRS 10 MIN",486,207,296),v=o?"We\u2019re still on the title slide.":"Agenda item 1   /   Agree on the agenda."}else if(i==="yehuda")x(6,476,206,231,.08*Math.sin(s*4)),c("COW  0007",760,149,56,u,304),c("COUNTRY OF ORIGIN",760,206,38,d,306),c("\u201CMOO\u201D",760,287,70,l,300,"Impactful"),g("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&p("PLATE DENIED",667,251,398),v=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let _=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&x(5,o?535+r*665:538+_*95,210-35*_-(o?175*Math.sin(r*5):0),211,o?r*13:_*.45),c(o?"KO!":"VS",817,220,92,u,151,"Impactful"),c("1 CARB",816,282,38,d,173),v=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")x(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),c("ECONOMY",767,168,62,d,344,"Impactful"),c("Seat 38B",768,248,58,u,336),o&&p("BOUGHT AIRLINE",665,252,514),v=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")x(8,481,216,223,.21*Math.sin(s*9)),c("PING-PONG",766,168,56,u,328),m(f,11,[[602,167],[930,132]],a*2),c("TABLE TENNIS",764,263,62,d,340,"Impactful"),o&&p("LUX ON YOU",650,203,367),v=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let _=0;_<33;_++){let T=18+Math.pow(Math.sin(s*9+_*.56),4)*95;g(_%2?"#6a1843":"#84321e",329+_*19,338-T,13,T)}c("LEAD GUITAR",527,142,44,u),c("DANIEL",783,144,54,d,250,"Impactful"),c("DRUMS",527,216,44,u),c(o?"DANIEL":"???",783,218,54,d,250,"Impactful"),r>.77&&(x(1,660,266,168,.12*Math.sin(r*12)),p("SOLD OUT",778,276,271)),v=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}g(o?"#cb2946":"#24385a",0,338,960,78),c(v,S,392,43,d,646)}var Hs=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];var{max:wr,min:fc,hypot:Tr,abs:Ca,sin:Vm,PI:Wm}=Math;function Xm(n,e){let t=n.p;n.land=wr(0,n.land-e),n.padLock=wr(0,n.padLock-e),n.jumpBuffer=wr(0,n.jumpBuffer-e),n.high=wr(0,n.high-e),n.grace=t.grounded?.095:wr(0,n.grace-e);let i=n.room.pads.find(r=>Tr(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:n.tune.jump,n.stuck=0,n.jumps++,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function qm(n,e){let t=n.p,i=t.y,s=n.tune.gravity;t.y+=t.vy*e-s*.5*e*e,t.vy-=s*e,t.y>5.9&&(t.y=5.9,t.vy=fc(0,t.vy));let r=et(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=r||t.grounded&&i-r<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",fc(.42,-t.vy*.03))),t.y=r,t.vy=0,t.grounded=!0):t.grounded=!1;for(let o of n.room.prizes)o.wait=wr(0,o.wait-e),!o.wait&&Tr(t.x-o.x,t.z-o.z)<1.1&&Ca(t.y-o.y)<1.3&&(o.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(o,null,15,o.y+.89,16761397))}function dc(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let l of s.prizes){let h=Tr(l.x-t.x,l.z-t.z),f=Ca(h-8.4)+Tr(l.x-i.x,l.z-i.z)*.23+Ca(l.x)*.47+(l.z>0?4:0);h>3&&f<r&&(r=f,o={x:l.x,z:l.z,y:l.y})}else for(let l=0;l<72;l++){let h=l<24?4:l<48?6.3:8.1,f=l*Wm/12,u=t.x+Math.cos(f)*h,d=t.z+Vm(f)*h;if(Ca(u)>s.x-.42||Ca(d)>s.z-.42||et(s,u,d,.53)||n.living.some(x=>x!==i&&Tr(x.x-u,x.z-d)<1.8))continue;let g=zt(s,{x:u,z:d},t),c=Tr(u-i.x,d-i.z)+2*(h-4)+(g?.block.solid?36:0);c<r&&(r=c,o={x:u,z:d,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=n.shots.filter(l=>l.owner!==i),n.queued=n.queued.filter(l=>l.owner!==i)),i.preview=null;let a=i.obscured>1.9?fc(1.55,wr(.81,Tr(o.x-i.x,o.z-i.z)/4.35)):.81;i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:a,retreat:e},n.audio("launch")}function wf(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=fc(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=Vm(o*Wm)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,n.audio("land",.48),n.burst(t,null,14,t.y+.12,t.data.color))}var{atan2:yy,sin:Km,cos:Af,min:Ef,max:co,abs:Tf,hypot:$m,ceil:Ym,round:vy}=Math,Rf=(n,e)=>yy(e.x-n.x,n.z-e.z),ho=(n,e)=>$m(n.x-e.x,n.z-e.z),Et={smoke:1.15,booms:[2,2.7,3.4],shrink:4.75,reveal:5.35,hello:6,fight:7.5},Zm=.28,Jm=1.7;function jm(n,e,t){let i=n.sasson;return e===i?(i.look==="sweater"?i.hp<=i.max*.5&&(i.hp=Ym(i.max*.5),Ty(n,i)):i.hp||Ay(n,i),!0):e.type!=="amir"||i||!e.enraged||n.foes.length>1||t>=e.max||e.hp>e.max*Zm?!1:(e.hp=Ym(e.max*Zm),_y(n,e),!0)}var pc=n=>{n.queued=[],n.shots=[],n.hazards=[]};function _y(n,e){pc(n),n.zones=[],Object.assign(e,{preview:null,echo:null,flight:null,perch:!1,takeOff:!1,route:null,move:"",wind:0,rush:0,recover:0,strike:0,speed:0,anim:0,hit:0,flinch:0}),e.y=et(n.room,e.x,e.z,0,e.y+.05);let t=vy(e.max*.2),{x:i,z:s}=e0(n),r=n.sasson={type:"sasson",small:!0,ghost:!0,enraged:!0,look:"sweater",mode:"entrance",host:e,show:{},t:0,data:{...e.data,icon:"s12",color:"#ffd24a",tip:"He is small and he throws chairs. Shoot them down, and jump when he stomps."},index:0,slot:0,zones:[],preview:null,x:i,y:et(n.room,i,s),z:s,grounded:!0,hp:t,max:t,side:1,stuck:0,tries:0,leap:null,detour:0,stride:0,speed:0,cycle:0,cd:.7,turn:1,anim:0,wind:0,rush:0,recover:0,flinch:0,flinchLock:0,hit:0,exposed:0,strike:0,muzzle:0,release:0,pulse:0,change:0,move:""};n.foes=[r],n.boss=r,n.talker=e,n.banter=`You leave me
no choice.`,n.talk=1.1,n.pop("RELEASE THE SECRET WEAPON!",1.7),n.audio("upgrade",.6,.5)}function Qm(n,{x:e,z:t},i=.7){let s=et(n,e,t);return[[i,0],[-i,0],[0,i],[0,-i]].every(([r,o])=>Tf(et(n,e+r,t+o)-s)<.02)?s:NaN}function e0({room:n,p:e}){let t={x:0,z:-n.z*.6},i=-1/0;for(let s=-10;s<=10;s++)for(let r=-10;r<=10;r++){let o={x:(n.x-1.6)*s/10,z:(n.z-1.6)*r/10},a=ho(e,o),l=Qm(n,o);if(a<3.5||!(l<=1.7))continue;let h=!zt(n,e,o,.3,.865+e.y,l+.3)&&!zt(n,e,o,.3,.865+e.y,l+1),f=1.3*Ef(a,10.5)-.8*co(0,a-10.5)+6*Af(Rf(e,o)-e.a)+(h?12:0)+(h&&l>.4?1:0);f>i&&(i=f,t=o)}return t}function t0(n,e){let t=n.sasson,i=t.t;t.t+=e;let s=o=>i<o&&t.t>=o;if(t.leap?My(n,t,e):t.y=co(et(n.room,t.x,t.z,0,t.y+.3),t.y-6*e),t.mode==="entrance"){pc(n),s(Et.smoke)&&(n.burst(t.host,null,26,1),n.audio("crash",.6,.5),n.shake=.05);for(let[o,a]of Et.booms.entries())s(a)&&(n.audio("blam",.62+.16*o,.5-.06*o),n.shake=.05+.02*o,o===2&&n.pop("S  A  S  S  O  N",1.5));s(Et.shrink)&&n.audio("whiff",.8,.5),s(Et.reveal)&&n.audio("hop",.6,1.9),s(Et.hello)&&(n.talker=t,n.banter=`Hi. Sorry.
Parking was terrible.`,n.talk=1.6),s(Et.fight)&&(n.began+=Et.fight,t.mode="fight",t.ghost=!1,n.pop("SASSON   \u2022   SECRET WEAPON",1.2),n.audio("royal",.6,1.3));return}if(t.mode==="strip"){s(Jm*.5)&&(t.look="gold",n.audio("royal",.9,1.05),n.audio("blam",.5,1.2),n.shake=.06,n.fx.push({x:t.x,y:t.y+.9,z:t.z,vx:.5,vz:0,vy:5.4,sweater:!0,size:1.25,life:1.9,ttl:1.9}),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.burst(t,null,30,t.y+.7,16766023),n.pop("THE SWEATER IS OFF!",1.3)),s(Jm)&&(t.mode="fight",t.ghost=!1,t.cd=.5,n.talker=t,n.banter=`I dressed
for the occasion.`,n.talk=1.3);return}if(t.leap)return;if(t.wind>0){t.wind=co(0,t.wind-e),t.wind||wy(n,t);return}if(t.speed=0,t.recover>0)return;t.cd-=e;let r=zt(n.room,t,n.p,0,t.y+.6,.6+n.p.y);if(t.cd<=0&&(!r||t.cd<-1.6)){t.move=t.look==="gold"&&t.cycle++%2===0?"stomp":"chairs",t.label=t.move==="stomp"?"Tiny stomp":"Office chairs",t.wind=t.delay=(t.move==="stomp"?.82:.92)*n.tune.foeTime,n.audio(t.move==="stomp"?"hop":"clink",.4,1.5);return}by(n,t,e)}function by(n,e,t){let i=e.look==="gold"?3:2.05,s=ho(e,n.p);e.detour=co(0,e.detour-t);let r=co(.12,Ef(2.5,2.5-(s-3.2)*.72)),o=Rf(e,n.p)+e.side*(e.detour?1.7:r),a=e.x,l=e.z;vr({room:n.room,rush:0},e,Km(o)*i*t,-Af(o)*i*t);let h=$m(e.x-a,e.z-l);e.speed=h/t,e.stride+=h*2.1,e.from??={x:a,z:l},e.stuck+=t,e.stuck>.45&&(ho(e,e.from)<i*.45*.45?(e.side*=-1,e.detour=.95,++e.tries>1&&Sy(n,e)):e.tries=0,e.stuck=0,e.from={x:e.x,z:e.z})}function Sy(n,e){let{room:t,p:i}=n,s,r=1/0;for(let o=0;o<32;o++){let a=o*.3927,l=o<16?4.7:6.2,h={x:i.x+Km(a)*l,z:i.z-Af(a)*l},f=ho(e,h);if(f<1.6||f>=r||Tf(h.x)>t.x-.8||Tf(h.z)>t.z-.8)continue;let u=Qm(t,h,.45);!(u<=2.4)||zt(t,h,i,.2,u+.6,i.y+.6)||(r=f,s={...h,y:u})}e.tries=0,s&&(e.leap={from:{x:e.x,y:e.y,z:e.z},to:s,t:0,time:.55+.05*r},n.audio("hop",.5,1.7))}function My(n,e,t){let{from:i,to:s}=e.leap,r=e.leap.t=Ef(1,e.leap.t+t/e.leap.time);e.x=i.x+(s.x-i.x)*r,e.z=i.z+(s.z-i.z)*r,e.y=i.y+(s.y-i.y)*r+4*r*(1-r)*1.9,!(r<1)&&(e.y=s.y,e.leap=null,e.from=null,e.stuck=0,n.burst(e,null,7,e.y+.1,16769184),n.audio("land",.3,1.6))}function wy(n,e){if(e.anim=.5,e.recover=.5,e.cd=(e.look==="gold"?1:1.35)*n.tune.foeTime,e.move==="stomp"){n.shake=co(n.shake,.05),n.ring(e,5.4),n.later(.62,()=>{e.mode==="fight"&&n.ring(e,6)});return}e.target=n.ahead(e);let t=e.look==="gold"?3:e.throws?2:1;e.throws=1;for(let i=0;i<t;i++)n.launch(e,Rf(e,e.target)+(i-(t-1)/2)*.34,"s12",3.5,{hp:3,full:3,size:1,damage:12,y:.6});n.audio("toast",.6,.8)}function Ty(n,e){pc(n),Object.assign(e,{mode:"strip",t:0,leap:null,ghost:!0,wind:0,recover:0,speed:0,flinch:0}),n.audio("upgrade",.6,1.1),n.talk=0}function Ay(n,e){let{host:t,x:i,z:s,y:r}=e;pc(n),Object.assign(e,{mode:"out",leap:null,y:et(n.room,i,s,0,r+.1),ghost:!0,wind:0,hit:0,zones:[],outAt:n.time});let o={x:0,z:-.48};(ho(o,n.p)<2.6||ho(o,e)<1.4)&&Object.assign(o,e0(n)),Object.assign(t,o,{y:et(n.room,o.x,o.z),exposed:2.6,cd:2.2,flinch:0}),n.foes=[t],n.boss=t,n.burst({x:i,z:s},null,24,r+.6,16766023),n.burst(t,null,22,t.y+1),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.heal(20),n.audio("blam",.8,.9),n.shake=.05,n.hitstop=.05,n.talker=t,n.banter=`That was my
only weapon.`,n.talk=1.6,n.pop("SASSON IS OUT   \u2022   HE LEFT YOU A SNACK   +20 HP",1.9)}var{sin:lT,cos:cT,PI:hT,min:Cf,max:If,abs:uT,atan2:fT}=Math,Ey={gal:{ride:"jeep",title:"BACK FROM MILUIM",line:`I was gone a week.
Who\u2019s in my chair?`},elad:{door:"bathroom",title:"BACK FROM THE BATHROOM",line:`Just did a
FIRE hit!`},michael:{door:"scales",title:"STRAIGHT FROM THE WEIGH-IN",line:`Made weight.
Zero carbs.`},sean:{ride:"ev",title:"THE XPENG IS AT 100%",line:`I forgot to
unplug it.`},daniel:{ride:"bike",title:"BIKED TO WORK",line:`Zero emissions.
Maximum volume.`},yehuda:{door:"books",sign:"\u05DE\u05E0\u05D7\u05D4",title:"BACK FROM MINCHA",line:`Mincha\u2019s done.
Now, about the cow.`},tal:{ride:"limo",title:"THE ROLLS HAS ARRIVED",line:`Keep the engine warm
and the bubbly cold.`},yaron:{door:"restaurant",sign:"LUX",title:"STRAIGHT OUT OF LUX",line:`Lovely lunch.
You\u2019re paying.`},yariv:{ride:"jesse",title:"BACK FROM WALKING JESSE",line:`A five-minute walk.
It ran over.`},amir:{door:"rack",title:"NOW BOOTING: A.M.I.R.",line:`Hello! I have read
all of you.`}},qt={in:.5,out:1.05,here:1.95,leave:2.75,end:3.7},mc=1.45,gc=(n,e,t)=>{let i=Cf(1,If(0,(t-n)/(e-n)));return i*i*(3-2*i)};function i0(n){let e=n.boss,t=Ey[e.type];t&&(e.ghost=!0,n.arrival={...t,id:e.type,t:0,x:e.x,z:e.z,armed:!1,prop:{},extra:{}},e.type==="gal"&&Object.assign(e,{reserve:!0,week:0}))}function s0(n){let{t:e}=n,t=n.ride==="limo"?-.95:n.ride==="jeep"?-.2:n.ride==="ev"?-.35:0;if(n.ride==="jesse")return{x:n.x-1.25+6.4*(1-gc(0,qt.here,e))-9*gc(qt.leave-.4,qt.end,e)**2,moving:e<qt.here||e>qt.leave-.4};let i=Cf(1,e/qt.out),s=If(0,e-qt.leave+.35);return{x:n.x+t+9*(1-i)**2.2-7*s**2.1,moving:i<1||s>0}}var Ry=[[.05,(n,e)=>n.audio(e.ride==="bike"?"bell":e.ride==="jesse"?"jesse":e.ride==="ev"?"hum":e.ride?"engine":e.door==="bathroom"?"flush":e.door==="rack"?"upgrade":"toast",.5,e.ride==="limo"?.7:1)],[qt.in,(n,e)=>{e.door&&(n.audio("blam",.4,1.3),n.shake=If(n.shake,.03)),e.id==="yaron"&&n.audio("ping",.4)}],[qt.out,(n,e)=>{if(e.ride!=="bike"&&(n.boss.ghost=!1),e.door==="bathroom"){n.audio("blam",.45,1.7);for(let t=0;t<3;t++)n.burst({x:e.x,z:e.z-mc+.2},null,9,.5+.6*t,12449238)}e.door==="rack"&&(n.audio("royal",.5,.6),n.shake=.06,n.burst({x:e.x,z:e.z-mc},null,22,1.2,16753978)),e.ride==="limo"&&n.audio("bottle",.9,1),e.ride==="bike"&&n.audio("bell",.6)}],[qt.here,(n,e)=>{e.ride==="bike"&&(n.boss.ghost=!1,n.burst(e,null,14,.9,16757575)),n.pop(e.title,1.5),n.talker=n.boss,n.banter=e.line,n.talk=qt.end-qt.here,n.audio("rack",.7,1),e.id==="gal"&&(n.boss.change=1.26)}],[qt.leave-.35,(n,e)=>{e.ride&&e.ride!=="bike"&&n.audio(e.ride==="jesse"?"jesse":e.ride==="ev"?"hum":"engine",.4,e.ride==="limo"?.8:1.15)}],[qt.leave,(n,e)=>{(e.door||e.ride==="bike")&&(n.burst({x:e.x,z:e.z-mc},null,18,.9,16773320),n.audio("whiff",.4,.7))}]];function n0(n){let e=n.arrival,t=n.boss;Object.assign(t,{x:e.x,z:e.z,ghost:!1,speed:0,change:0}),e.id==="gal"&&Object.assign(t,{reserve:!1,week:1}),t.y=et(n.room,t.x,t.z,0,.1),n.arrival=null,n.began=n.time,n.talk=Cf(n.talk,.5)}function r0(n,e,t){let i=n.arrival,s=n.boss,r=i.t;if(!t)i.armed=!0;else if(i.armed&&i.t>.25){n0(n);return}i.t+=e;for(let[f,u]of Ry)r<f&&i.t>=f&&u(n,i);let o=s.x,a=s.z,l=gc(qt.out,qt.here,i.t);if(i.ride==="jesse")s.ghost=i.t<.1,s.x=i.x+7*(1-gc(0,qt.here,i.t)),s.z=i.z-.35*(1-l);else{let f=i.ride==="limo"?.75:i.ride==="jeep"?.35:0;s.x=i.x+f*(1-l),s.z=i.z-(i.ride==="bike"?0:i.ride?.75:mc-.12)*(1-l)}let h=Math.hypot(s.x-o,s.z-a);s.speed=h/e,s.stride+=h*(i.ride==="jesse"?.36:.85),s.dir=s.x<o-.001?-1:1,s.change>0&&n.uniform(s,e),i.t>=qt.end&&n0(n)}var{sin:Pf,cos:Lf,tan:Cy,abs:Df,min:Iy,hypot:o0}=Math,a0=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function l0(n,e,t){let{room:i,p:s,gun:r}=n,o=r===1,a=new Map,l=new Map,h=new Map,f=n.tune.size,u=lf(n),d;for(let[g,c]of o?a0:[a0[0]]){let x=s.a+g,m=Cy(s.pitch+c),p=Pf(x),v=-Lf(x),S=sc(u,s,p,v,48,0,m),_=S?S.range:1/0,T=null,M=null;if(e)_=o0(e.x-s.x,e.z-s.z);else{for(let y of n.living){let b=y.x-s.x,N=y.z-s.z,R=b*Lf(x)+N*Pf(x),I=b*p+N*v,C=s.y-y.y+I*m;I>.02&&I<_&&Df(R)<.49*(y.small?.82:f)+I*.012&&C<(y.small?.24:.81+1.75*(f-1))&&C>-.85&&(T=y,_=I,T.aimed=C>(y.small?-.22:.28+1.4*(f-1)))}for(let y of n.shots){if(!(y.hp>0)||y.back||y.gone||y.age<.05)continue;let b=y.x-s.x,N=y.z-s.z,R=b*p+N*v;if(R<.1||R>=_)continue;let I=b*Lf(x)+N*Pf(x),C=s.y+.865+R*m-y.y;o0(I,C)<.14+(y.size||.5)*.46+R*.008&&(M=y,T=null,_=R)}}if(M)h.set(M,1+(h.get(M)||0));else if(T){let y=l.get(T)||{landed:0,high:0};y.landed++,T.aimed&&y.high++,l.set(T,y)}else if(!e)if(S)a.set(S.block,1+(a.get(S.block)||0));else{let y=(i.x+.36-s.x*Math.sign(p))/(Df(p)||1e-4),b=(i.z+.36-s.z*Math.sign(v))/(Df(v)||1e-4);_=Iy(y,b,m>0?(7.35-s.y)/m:m<0?(-.84-s.y)/m:48),d={x:s.x+p*_,z:s.z+v*_,y:s.y+.865+m*_}}n.traces.push({x:s.x+p*_,z:s.z+v*_,y:s.y+.865+m*_,color:t?15759615:o?16758592:6551039,bolt:t})}return{foes:l,hits:a,wall:d,popped:h}}var Py={gal:{stamp:[`That includes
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
only two copies.`],horizon:[`Told you
there\u2019s an edge.`,`You jumped off
the planet.`],refund:[`Who turned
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
your toast?`,"Tough crowd."]},yehuda:{papers:[`That was just
the cover letter.`,`You missed a page.
All 613 of them.`],signed:[`The cow signed it?!
Who witnessed it?`,`The cow signed it?!
Who witnessed it?`],scan:[`State the cow\u2019s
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
is terrible here.`]},amir:{hallucinate:["Great question!",`You\u2019re absolutely
right to dodge.`],sync:[`I\u2019ve summarised
your defeat.`,"I made that up."]},yariv:{sync:[`I can see your
calendar is free.`,`Who gave you
decline rights?`],monologue:[`Those who understand,
understand.`,`You skipped
the important part.`],replyAll:[`Please stop
replying all.`,`I said REPLY
TO ME ONLY.`]}};function gs(n,e,t){let i=Py[n.boss.type]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&e!=="signed"&&n.time<n.talkAfter||(n.said.add(e),n.talker=n.boss,n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:Ly,max:yT,hypot:c0}=Math,xc=n=>n==="fill"||n==="encore",Dy=n=>n==="riff"||n==="solo",Nf=n=>xc(n)||Dy(n);function h0(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function u0(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,xc(e.move)?(e.wind=e.delay=1.08,h0(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function f0(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,xc(e.move)){let l=n.zones[0],h=e.beatIndex===3;if(n.zones=[],l.life=l.ttl=.36,l.impact=!0,n.fx.push(l),n.burst(l,null,12,.14,h?16751679:15352575),n.audio(h?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=h?.064:.027,t.y<=l.y+.45&&c0(t.x-l.x,t.z-l.z)<l.r&&n.damage(h?19:12,!1,e),n.result||e.downAt)return;if(!h){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,h0(n);return}if(e.move==="encore")for(let f=0;f<6;f++)n.launch(e,e.aim+(f-2.5)*.355,3,3.56);gs(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=l=>{l&&(e.target=n.ahead(e),e.aim=Math.atan2(e.target.x-e.x,e.z-e.target.z)),e.pulse=.31,e.beatIndex=l,n.audio("riff",.78,[1,.84,1.12,.75][l]),n.launch(e,e.aim+r[l]*e.turn,"chord"+l%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,l%2?4718591:16715635)};a(0);for(let l=1;l<s;l++)n.later(o*l,()=>a(l));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(Ly(1.74,c0(t.x-e.x,t.z-e.z)/5.6+.27),()=>gs(n,e.move,n.hp<e.priorHP))}function d0(n,e){return(n.wind||n.recover)&&xc(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function p0(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:Vs,max:Ar,abs:xs,sin:Ia,cos:Pa,hypot:Ny,atan2:bT,exp:Uy,PI:Oy}=Math,uo=(n,e,t)=>Ar(e,Vs(t,n)),yi=(n,e)=>Ny(n,e),Fy={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]],amir:[4.9,2.9,1.8,[1,-1,0,1,-1]]};function ky(n){let{p:e,boss:t}=n,[i,s,r,o]=Fy[t.type],a=t.type==="michael",l=t.enraged,h=o[t.cycle%o.length],f=s*(l?1.12:1),u=Ar(.36,t.cd-.13),d=Vs(4.35,f*u*(yi(e.x-t.x,e.z-t.z)>6?1.52:1.02)),g=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),c=t.x-e.x,x=t.z-e.z,m=Ar(.1,yi(c,x)),p=-c/m,v=-x/m,S=m<2.55,_=xs(t.x)>n.room.x-1.5||xs(t.z)>n.room.z-1.5,T=p*n.pvz-v*n.pvx,M=uo(T*.32,-.72,.72),y=a?M+h*.68:h*r*(l?1.15:1)-M*.37,b=uo(m-g,-d,d),N=p*b-v*y,R=v*b+p*y,I=1/0,C;for(let z=0;z<=3;z++)for(let O=0;O<(z?24:1);O++){let H=O*Oy/12,B=t.x+Pa(H)*d*z/3,q=t.z+Ia(H)*d*z/3;if(xs(B)>n.room.x-.21||xs(q)>n.room.z-.21||zt(n.room,t,{x:B,z:q},.405,.02,.02))continue;let oe=Vs(n.room.x-xs(B),n.room.z-xs(q)),pe=yi(B-e.x,q-e.z);if(pe<Vs(m,2.33)-.001)continue;let j=yi(B-t.x-N,q-t.z-R)*.84+xs(pe-g)*(S?1.5:.66)+Ar(0,1.14-oe)**2*2.3-oe*(_?.37:.07)+(zt(n.room,{x:B,z:q},e,.14)?4.6:0)+(pe<2.48?(2.48-pe)*4:0)+n.living.reduce((fe,ve)=>fe+(ve===t?0:Ar(0,2.6-yi(B-ve.x,q-ve.z))*3.2),0);j<I&&(I=j,C={x:B,z:q})}let E=C||t,D=yi(E.x-t.x,E.z-t.z),k=Vs(u,Ar(.37,D*1.44/f));t.route={x:t.x,z:t.z,dx:E.x-t.x,dz:E.z-t.z,seconds:k,time:0,travel:D},D>.1&&(t.turn=-v*(E.x-t.x)+p*(E.z-t.z)>0?1:-1)}function m0(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||ky(n);let s=t.route;s.time+=e;let r=Vs(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,l=s.z+s.dz*o,h=a-t.x,f=l-t.z,u=yi(h,f);if(u<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(zt(n.room,t,i,.12)||yi(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if(yi(a-i.x,l-i.z)<2.05&&yi(a-i.x,l-i.z)<yi(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let d=Vs(u,e*4.25);t.x+=h*d/u,t.z+=f*d/u,t.speed=d/e,t.stride+=d*.79;let g=h*Pa(i.a)+f*Ia(i.a);xs(g)>u*.23&&(t.dir=g<0?-1:1)}function g0(n,e,t,i){let s=1-Uy(-i*6);n.pvx+=(uo((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(uo((n.p.z-t)/i,-3,3)-n.pvz)*s}function x0(n,e){let{boss:t,p:i}=n;t.rush=Ar(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=uo(t.fromX+Ia(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=uo(t.fromZ-Pa(t.aim)*r,-n.room.z+.21,n.room.z-.21),l=zt(n.room,t,{x:o,z:a},.41,.02,.02);if(l){Yi(n,l.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=Vs(4,t.echo.length)),t.x=o,t.z=a;let h=yi(i.x-t.x,i.z-t.z);if(h<1.92||!t.rush){if(xs((i.x-t.x)*Pa(t.aim)+(i.z-t.z)*Ia(t.aim))<t.path.w*.5&&h<2.3&&i.y<t.y+1.32){let u=n.hp;n.damage(23,!1,t),n.hp<u&&(n.knockX=Ia(t.aim)*9.3,n.knockZ=-Pa(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:gn,cos:ys,hypot:La,min:vc,max:zy,PI:Er,tan:By}=Math,_c=(n,e,t)=>zy(e,vc(n,t)),yc=(n,e)=>_c(n,-e-.13,e+.13),Rr=(n,e,t)=>n+(e-n)*t,y0=.865;function Uf(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*ys(i)+.17*gn(i),o=t.z-.34*gn(i)-.17*ys(i),a=e?s*(e===1?1.22:-1.14):0,l=yc(t.target.x+ys(i)*a,n.room.x),h=yc(t.target.z+gn(i)*a,n.room.z),f=La(l-r,h-o),u=s*vc(1.18,.27*f);t.release=.27,n.shots.push({disc:!0,owner:t,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:l,tz:h,age:0,trail:[],a:i,bend:u,yaw:i,bank:.66,side:s,travel:_c(f/((t.enraged?6.6:5.5)*n.tune.shotSpeed),.52,1.3)}),n.audio("orbit",.66,1.17+.1*e)}function bc(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*gn(e.a)-o*ys(e.a),l=r*ys(e.a)+o*gn(e.a),h=e.y+y0+a*By(e.pitch)-s.y,f=(n.gun?.66:.49)*n.tune.reach;a>.18&&a<i&&La(l,h*1.32)<f&&!zt(n.room,e,s,0,e.y+y0,s.y)&&(t=s,i=a)}return t}var v0=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function Sc(n,e){let t=e.owner=v0(n,e);Ln(n,.5,200),e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=_c(La(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function Gy(n,e){if(n.shield||n.rush)return Sc(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=gn(e.yaw),i=-ys(e.yaw);return n.damage(19,!1,e),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function Of(n,e,t){let i=e.age/e.travel,s=vc(1,i),r=_c((i-1)/1.25,0,1),o=e.bend*(gn(Er*s)-1.48*gn(Er*r)),a=gn(Er*r)*1.1*(1-r);return e.x=yc(Rr(Rr(e.sx,e.tx,s),t.x,r*r)+ys(e.a)*o+gn(e.a)*a,n.x),e.z=yc(Rr(Rr(e.sz,e.tz,s),t.z,r*r)+gn(e.a)*o-ys(e.a)*a,n.z),e.y=e.base+e.rise*s*(1-r)+.94+.18*gn(Er*s)+.33*gn(Er*r),r<1}function _0(n,e,t){let i=e.owner=v0(n,e),s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let l=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let f=vc(1,l),u=gn(f*Er)*e.side*.4;if(e.x=Rr(e.sx,i.x,f)+ys(e.a)*u,e.z=Rr(e.sz,i.z,f)+gn(e.a)*u,e.y=Rr(e.sy,1.1+i.y,f)+gn(f*Er)*.44,f>=1)return n.hurt(86*n.tune.returns*n.tune.power,!0,i),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(n.as(i,()=>gs(n,"refund",!0)),i.exposed=.8,n.pop("FACT CHECKED!   \u2212"+Math.round(86*n.tune.returns*n.tune.power),.83)),!1}else if(!Of(n.room,e,i))return!1;let h=zt(n.room,{x:r,z:o},e,.19,a,e.y);if(h&&(Yi(n,h.block,3,e),!e.reflected||h.block.solid))return!1;if(La(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*gn(e.age*8)+.06*gn(e.age*23),!e.reflected){let f=La(s.x-e.x,s.z-e.z);if(!e.near&&f<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),f<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return Gy(n,e)}return!0}var{sin:Cr,cos:Mc,hypot:wc,abs:Tc,min:Ac,max:Da,atan2:zf,PI:b0}=Math,M0=(n,e,t)=>Da(e,Ac(t,n)),Hy=n=>zf(Cr(n),Mc(n)),Bf=n=>n.disc?.59:n.wave?.6:n.wall!==void 0?.5:n.size?.2+n.size*.26:.34;function Gf(n,e,t){e.age+=t;let i=(e.base||0)+(e.lift||0)*Ac(1,e.age/(e.travel||1));if(e.back||(e.y+=i-(e.lastY??e.base??0)),e.lastY=i,!e.back){if(e.paper)e.y=i+.86+.23*Cr(b0*Ac(1,e.age/e.travel))+.045*Mc(e.age*14+e.copy);else if(e.ball)e.y=i+.28+.68*Tc(Cr(e.age*5.1+1.1));else if(e.hatch)e.y=i+.75+.22*Cr(b0*e.age/e.hatch);else if(e.gold)e.y=i+.71+.18*Cr(e.age*6+e.phase);else if(e.swing){let s=e.age*.95;e.vx=Cr(e.bearing+s*e.swing)*e.speed,e.vz=-Mc(e.bearing+s*e.swing)*e.speed}if(e.homing&&e.age<e.until){let s=zf(e.vx,-e.vz),r=Hy(zf(n.x-e.x,e.z-n.z)-s);if(Tc(r)<1.5){let o=s+M0(r,-e.homing*t,e.homing*t),a=wc(e.vx,e.vz);e.vx=Cr(o)*a,e.vz=-Mc(o)*a}}}}function Hf(n,e){let t=n.back||n.tracer||n.wall!==void 0?1:Ac(1,.45+3.4*n.age);n.x+=n.vx*e*t,n.z+=n.vz*e*t}function Vf(n,e,t){for(let i of["x","z"]){let s=n[i]+.29;if(!(Tc(e[i])<=s)){if(!(e.bounce>0))return!1;e.bounce--,e["v"+i]*=-1,e[i]=Math.sign(e[i])*s,e.swing=0,t?.()}}return!0}function Wf(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s,o=r?M0(((t.x-n.x)*i+(t.z-n.z)*s)/r,0,1):0;return{near:wc(n.x+i*o-t.x,n.z+s*o-t.z),y:n.y+(e.y-n.y)*o,t:o}}var Vy=(n,e,t)=>n.disc?t<e+.1&&t+1.77>e:e+.13>t&&e-.13<t+1.32,Ff=1/60;function Wy(n,e){let{room:t}=n,i={x:n.p.x,z:n.p.z},s={...e},r=[{x:e.x,y:e.y,z:e.z,t:0}],o=e.age,a=()=>r.push({x:s.x,y:s.y,z:s.z,t:s.age-o});if(e.lob){for(let l=1;l<=14;l++){let h=e.age+(e.travel-e.age)*l/14,f=h/e.travel;r.push({x:e.sx+(e.tx-e.sx)*f,y:e.sy+(e.ty+.12-e.sy)*f+e.apex*4*f*(1-f),z:e.sz+(e.tz-e.sz)*f,t:h-e.age})}return r}for(let l=1;l<360;l++){let h={x:s.x,y:s.y,z:s.z};if(e.disc){if(s.age+=Ff,!Of(t,s,e.owner))break;if(zt(t,h,s,.19,h.y,s.y)){a();break}}else if(Gf(i,s,Ff),Hf(s,Ff),zt(t,h,s,s.wave?.34:.08,h.y,s.y)||!Vf(t,s)||s.hatch&&s.age>s.hatch||s.age>=(s.brief||5.2)){a();break}l%3===0&&a()}return r}function kf(n,e){let{p:t}=n;return t.grounded?t.y:Da(et(n.room,t.x,t.z,.29,t.y+.02),t.y+(t.vy||0)*e-.5*n.tune.gravity*e*e)}var Xy=n=>n.room.blocks.reduce((e,t)=>e*4+t.hp,0),S0=new WeakMap;function fo(n,e){if(e.gone||e.fake||e.mail||e.back||e.reflected)return null;let t=S0.get(e);if(t?.now===n.time&&t.x===n.p.x&&t.z===n.p.z)return t;if(e.ring){let i=wc(n.p.x-e.x,n.p.z-e.z),s=(i-e.r)/e.speed;t={path:null,t:s,hit:!e.spent&&i>=e.r-.12&&kf(n,Da(0,s))<e.y+.42&&n.p.y>e.y-.6}}else if(e.hang!==void 0)t={path:null,hit:!1,t:9,aiming:!0};else{let i=Xy(n);(!t?.path||t.broken!==i||t.owner!==e.owner||t.vx!==e.vx&&t.vz!==e.vz&&!e.swing&&!e.disc||e.age-t.age>(e.homing&&e.age<e.until||e.disc?.07:9))&&(t={path:Wy(n,e),age:e.age,broken:i,owner:e.owner,vx:e.vx,vz:e.vz,version:(t?.version||0)+1});let s=e.age-t.age,r=Bf(e);if(t.hit=!1,t.t=9,t.past=s,e.lob)t.t=e.travel-e.age,t.hit=wc(n.p.x-e.tx,n.p.z-e.tz)<e.r&&Tc(kf(n,t.t)-e.ty)<.85;else for(let o=1;o<t.path.length;o++){let a=t.path[o-1],l=t.path[o];if(l.t<s)continue;let{near:h,y:f,t:u}=Wf(a,l,n.p),d=a.t+(l.t-a.t)*u-s;if(h<r&&d>-.03&&Vy(e,f,kf(n,Da(0,d)))){t.hit=!0,t.t=Da(0,d);break}}}return t.now=n.time,t.x=n.p.x,t.z=n.p.z,S0.set(e,t),t}var{sin:po,cos:mo,hypot:Vn,abs:Ua,min:A0,max:Ws,atan2:w0,PI:qy,round:E0,random:Yy}=Math,T0=(n,e,t)=>Ws(e,A0(t,n)),Xf=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function Ec(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch||r.paper)||r.back||r.gone||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,l=o*po(e.a)-a*mo(e.a);if(l<.15||l>=s)continue;let h=o*mo(e.a)+a*po(e.a),f=e.y+.865+Math.tan(e.pitch)*l-r.y;Vn(h,f*.74)>(n.gun?.65:.44)*n.tune.reach||zt(t,e,r,0,e.y+.865,r.y)||(s=l,i=r)}return i}function qf(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,e.returns=(e.returns||0)+1,n.burst(e,null,8,e.y,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,Ln(n,.45+.2*e.returns,200*e.returns),n.pop(e.paper?"SIGNED BY THE COW!":e.ball?e.returns>1?"RALLY  \xD7"+e.returns:"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.65)}function Rc(n,e,t=!1){if(!e.gone){if(e.gone=!0,n.burst(e,null,6,e.y,e.mail?16766044:13077503),e.mail){n.director.popped(e);return}t||(n.audio("ping",.3,1.7),n.hit=.09),Ln(n,.09,50),n.power(.2)}}function Yf(n,e){e.grazed=!0,!(n.whiff>.2)&&(n.whiff=.32,n.grazes++,n.whiffSide=Math.sign((e.x-n.p.x)*mo(n.p.a)+(e.z-n.p.z)*po(n.p.a))||1,n.audio("whiff",.3,.9+Yy()*.3),Ln(n,.24,75),n.power(.55))}function R0(n,e,t){let{p:i}=n;if(e.fake)return n.burst(e,null,9,e.y,10906623),!1;if(n.rush&&(e.ball||e.hatch||e.paper))return qf(n,e),n.perfect(),!0;let s=n.hp;return n.damage(t??e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),e.paper&&n.hp<s&&(n.denied=.57,n.paperStamp=!0,n.audio("royal",.7,1.14),n.burst(e,null,8,e.y,16766546)),!1}function Zy(n,e,t){let{p:i,room:s}=n,r=e.r;e.age+=t,e.r+=e.speed*t;let o=Vn(i.x-e.x,i.z-e.z);return o>=r-.12&&o<=e.r+.12&&!e.spent&&(i.y<e.y+.42&&i.y>e.y-.6?(e.spent=!0,n.protection||n.as(e.owner,()=>n.damage(e.damage,!1,e))):i.y>=e.y+.42&&i.y<e.y+2.4&&!i.grounded&&!e.grazed&&Yf(n,e)),e.r<Ws(s.x,s.z)*1.9&&!n.result}function Jy(n,e,t){let{p:i}=n;e.age+=t;let s=A0(1,e.age/e.travel),r=e.x,o=e.z;if(e.x=e.sx+(e.tx-e.sx)*s,e.z=e.sz+(e.tz-e.sz)*s,e.y=e.sy+(e.ty+.12-e.sy)*s+e.apex*4*s*(1-s),e.vx=(e.x-r)/t,e.vz=(e.z-o)/t,s<1)return!0;n.fx.push({shock:!0,small:e.r,x:e.x,z:e.z,y:e.ty,life:.3,ttl:.3}),n.burst({x:e.tx,z:e.tz},null,9,e.ty+.25,e.puddle?8381695:16757588),n.audio(e.puddle?"bottle":"crash",.34,e.puddle?.8:1.6);let a=Vn(i.x-e.tx,i.z-e.tz);return a<e.r&&Ua(i.y-e.ty)<.85?R0(n,e):a<e.r+.55&&Ua(i.y-e.ty)<.85&&Yf(n,e),n.result||n.cutIn||(e.puddle&&n.hazards.push({x:e.tx,z:e.tz,y:e.ty,r:e.r*1.04,ttl:3.4,life:3.4}),e.crumbs&&n.as(Xf(n,e),()=>{for(let l=0;l<e.crumbs;l++)n.launch({x:e.tx,z:e.tz,y:e.ty},l*2*qy/e.crumbs+e.tx,"s11",2.3,{y:.42,damage:8,size:.4,brief:1.5})})),!1}function Ky(n,e,t,i){if(e.gone)return!1;if(n.result||n.cutIn)return!n.result;if(e.disc)return _0(n,e,t);if(e.ring)return Zy(n,e,t);if(e.lob)return Jy(n,e,t);if(e.mail)return n.director.fly(e,t);let{room:s,p:r}=n;if(e.flash=Ws(0,(e.flash||0)-t),e.hang!==void 0){if(e.hang>0)e.hang-=t;else if(e.wait>0){if(e.wait-=t,e.wait<=0){let l=n.ahead(e,6.6),h=w0(l.x-e.x,e.z-l.z),f=6.6*n.tune.shotSpeed,u=Vn(l.x-e.x,l.z-e.z);e.vx=po(h)*f,e.vz=-mo(h)*f,e.base=e.y-.78,e.lift=l.y-e.base,e.lastY=void 0,e.age=.2,e.travel=.2+u/f,e.hang=void 0,n.audio("pew",.2,1.5)}return!0}}let o={x:e.x,z:e.z,y:e.y};if(Gf(r,e,t),e.back){let l=e.owner=Xf(n,e),h=Vn(l.x-e.x,l.z-e.z);if(h<.44){if(e.ball&&e.rally>0&&!l.rush&&!l.exposed){e.rally--,e.back=!1,e.age=0,e.grazed=!1,e.closest=9,e.bounce=1,l.strike=.265,l.anim=.4,l.turn*=-1;let d=n.ahead(l,8),g=w0(d.x-e.x,e.z-d.z),c=(7.2+1.7*e.returns)*n.tune.shotSpeed,x=Vn(d.x-e.x,d.z-e.z);return e.vx=po(g)*c,e.vz=-mo(g)*c,e.base=l.y,e.lift=d.y-l.y,e.travel=Ws(.12,x/c),e.y=l.y+.9,e.lastY=l.y,n.audio("ping",.7,1.15+.2*e.returns),n.burst(e,null,6,e.y,16771918),n.pop("HE GOT TO IT!",.5),!0}let u=E0((e.paper?72:e.ball?54+36*(e.returns-1):38)*n.tune.returns*n.tune.power);return n.burst(e,null,12,e.y,5434623),n.hurt(u,!0,l),e.paper&&n.as(l,()=>gs(n,"signed",!0)),e.returns>1&&!n.result&&n.pop("MATCH POINT   \u2212"+u,.9),n.audio("blam",.49,1.34),n.shake=.041,l.exposed=Ws(l.exposed,.48),!1}let f=9+3*((e.returns||1)-1);e.vx=(l.x-e.x)*f/h,e.vz=(l.z-e.z)*f/h,e.y+=t*(l.y+1.16-e.y)*6}Hf(e,t);let a=zt(s,o,e,e.wave?.34:.08,o.y,e.y);if(a&&(Yi(n,a.block,e.wave||e.back?3:1,e),n.result||n.cutIn||!e.back||a.block.solid))return!1;if(!Vf(s,e,()=>{n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918)}))return e.tracer&&n.burst(e,null,4,e.y,16757018),!1;if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;if(!e.back){let{near:l,y:h}=Wf(o,e,r),f=h+.13>r.y&&h-.13<r.y+1.32;if(f&&l<Bf(e))return R0(n,e);l<e.closest?e.closest=l:!e.grazed&&!e.fake&&l>e.closest+.08&&e.closest<.95&&(f||h<r.y+.2)&&!n.shield&&Yf(n,e)}return e.age<(e.brief||5.2)&&!n.result}function C0(n,e){let t=[],i=n.shots;n.shots=[];let s=i.filter(r=>Ky(n,r,e,t));if(n.shots=s.concat(n.shots),n.result){n.shots=[];return}for(let r of t)n.as(Xf(n,r),()=>{n.audio("chirp",.16,1.4),n.chick({x:r.x,z:r.z,y:r.lastY||0})})}function Na(n,e,t){let{x:i,y:s,z:r}=e,o=n.tune,{p:a}=n;n.fx.push({shock:!0,x:i,z:r,y:et(n.room,i,r,0,s+.2),life:.365,ttl:.365}),n.burst({x:i,z:r},null,16,s+.2,16766834);for(let f=0;f<9;f++)n.fx.push({sheet:!0,x:i,y:s+.3,z:r,vx:po(f*2.4)*(1.2+f%3),vz:mo(f*2.4)*(1.2+f%3),vy:2+f%4*.7,life:.8,ttl:.8});n.audio("crash",.6,.9),n.audio("blam",.62,.82),n.shake=Ws(n.shake,.075);let l=o.power*(n.high?2:a.grounded?1:1.5);for(let f of n.living){let u=Vn(f.x-i,f.z-r,(f.y+.8-s)*.7);if(f!==t&&u>2.3)continue;let d=(f===t?68:50*(1-u/3.4))*(f.exposed?1.65:f.recover>.05?1.32:1);if(n.boss=f,n.hurt(d*l,f===t,f),n.result||n.cutIn)return;n.power(f===t?3:1.5)}for(let f of n.room.blocks)if(f.hp&&Vn(f.x-i,f.z-r)<f.r+1.1&&(Yi(n,f,3,f),n.result||n.cutIn))return;let h=0;for(let f of n.shots)!f.disc&&!f.ring&&!f.back&&!f.gone&&Vn(f.x-i,f.z-r)<2.5&&Ua(f.y-s)<2.6&&(f.hp>3?f.hp-=3:(Rc(n,f,!0),h++));h>2&&n.pop("INBOX CLEARED   \xD7"+h,.7),Vn(a.x-i,a.z-r)<2&&s<a.y+.9&&s>a.y-1.4&&(a.vy=Ws(a.vy,10.2),a.grounded=!1,n.grace=0,n.audio("launch",.3),Ln(n,.35,150),n.pop("PAPER JUMP!",.6))}function I0(n,e){if(n.result||n.cutIn){n.result&&(n.rockets=[]);return}n.rockets=n.rockets.filter(t=>{if(n.result||n.cutIn)return!1;t.age+=e;let{room:i}=n,s={...t};if(t.dog){let a=n.living.reduce((h,f)=>!h||Vn(f.x-t.x,f.z-t.z)<Vn(h.x-t.x,h.z-t.z)?f:h,null);if(!a)return!1;let l=Vn(a.x-t.x,a.z-t.z);return t.vx=(a.x-t.x)/l*9.5,t.vz=(a.z-t.z)/l*9.5,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=T0(a.y-t.y,-7*e,7*e),l<.8?(n.hurt(45*n.tune.power,!0,a),a.exposed=Ws(a.exposed,.9),n.burst(t,null,12,t.y+.7,16742075),n.result||n.pop("GOOD GIRL!   \u2212"+E0(45*n.tune.power),.7),!1):t.age<4}t.vy-=2.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;for(let a of n.living){let l=t.x-s.x,h=t.z-s.z,f=T0(((a.x-s.x)*l+(a.z-s.z)*h)/(l*l+h*h||1),0,1),u=n.tune.size,d=s.y+(t.y-s.y)*f;if(Vn(s.x+l*f-a.x,s.z+h*f-a.z)<.62*u&&d>a.y-.2&&d<a.y+1.85*u)return Na(n,{x:s.x+l*f,y:d,z:s.z+h*f},a),!1}for(let a of n.shots)if(a.mail&&!a.gone&&Vn(a.x-t.x,a.y-t.y,a.z-t.z)<.9)return Na(n,t),!1;let r=zt(i,s,t,.05,s.y,t.y);if(r)return Na(n,{x:s.x+(t.x-s.x)*r.range*.95,y:t.y,z:s.z+(t.z-s.z)*r.range*.95}),!1;let o=et(i,t.x,t.z,0,s.y+.05);return t.y<=o+.04?(Na(n,{x:t.x,y:o+.05,z:t.z}),!1):Ua(t.x)>i.x+.4||Ua(t.z)>i.z+.4||t.y>7.2?(Na(n,t),!1):t.age<4})}var{sin:Ki,cos:Ir,hypot:Cc,min:Pr,max:vs,atan2:Zf,PI:P0,round:$y,floor:GT,abs:L0}=Math,Oa=(n,e,t)=>vs(e,Pr(t,n));var Ic={news:{icon:"s6",name:"Newsletter",tip:"Slow. Endless. You never signed up.",hp:1,speed:3.9,damage:7,size:.86,points:80,color:16767386},reply:{icon:"envelope",name:"Reply all",tip:"Shoot it and two more people reply.",hp:1,speed:3.5,damage:8,size:.92,points:110,color:8381695},urgent:{icon:"s5",name:"URGENT!!",tip:"Waits, then comes straight at you. Sidestep it.",hp:1,speed:12.5,damage:12,size:.86,points:170,color:16734780},question:{icon:"s4",name:"\u201CA friend is asking\u2026\u201D",tip:"Weaves about. Takes two hits.",hp:2,speed:3,damage:9,size:1,points:150,color:12880895},tag:{icon:"s9",name:"@all",tip:"Fast and clingy. Shoot it first.",hp:1,speed:5.4,damage:8,size:.72,points:130,color:5552383},phish:{icon:"s7",name:"Phishing",tip:"It\u2019s on a hook. Do NOT shoot. Let it go by.",hp:1,speed:3.7,damage:0,size:.96,points:0,color:9306010},invite:{icon:"meeting",name:"5-minute sync",tip:"Six hits. Runs over.",hp:6,speed:2.1,damage:18,size:1.35,points:320,color:16731491},chair:{icon:"s12",name:"The good chair",tip:"There is no good chair. Fourteen hits.",hp:14,speed:1.75,damage:26,size:1.95,points:900,color:14148338},gold:{icon:"s8",name:"Approved leave",tip:"Shoot it for double damage and a refill.",hp:2,speed:4.6,damage:0,size:.95,points:400,color:16765500}},D0=["Good morning, team","Per my last email","Quick question","Adding a few people","Yariv replied all","Mandatory security training","Friendly reminder","Moving this to a call","Looping in legal","The good chairs are gone","Circling back","Sorry for the double send","Please ignore my last email","Who has AAA batteries?","Yariv replied all. Again."],N0=[["news"],["news","news","urgent"],["news","question","question"],["reply","reply","news"],["reply","tag","envelope"],["phish","news","urgent","phish"],["question","tag","urgent"],["invite","news","reply","tag"],["phish","urgent","question","reply"],["invite","tag","urgent","reply"]],Pc=class{constructor(e,t=1){Object.assign(e.boss,{ghost:!0,hp:1,max:1,y:-60,x:0,z:0}),this.g=e,this.roll=_r(t),this.wave=0,this.rest=1.7,this.queue=[],this.clock=0,this.sent=0,this.read=0}get open(){return this.g.shots.reduce((e,t)=>e+(t.mail&&t.mail!=="phish"&&t.mail!=="gold"&&!t.gone?1:0),0)}get left(){return this.open+this.queue.filter(e=>e.kind!=="phish"&&e.kind!=="gold").length}start(){let e=++this.wave,{roll:t}=this,i=this.g;this.title=D0[(e-1)%D0.length];let s=e%5===0,r=N0[Pr(e-1,N0.length-1)].filter(h=>Ic[h]),o=$y(6+e*1.75+(s?5:0)),a=vs(.24,1.02-.052*e)*(s?.62:1),l=e<3?.62:e<6?1.25:e<9?2.1:P0;this.queue=[];for(let h=0;h<o;h++)this.queue.push({at:.35+h*a,kind:s&&h%2?"reply":t.pick(r),off:(t()*2-1)*l});e%5===0&&this.queue.push({at:.35+o*a*.4,kind:"chair",off:(t()-.5)*.5}),e%3===2&&this.queue.push({at:1+t()*o*a*.6,kind:"gold",off:.8}),this.queue.sort((h,f)=>h.at-f.at),this.size=this.queue.length,this.clock=0,i.pop("WAVE "+e+"   /   "+this.title.toUpperCase(),1.7),i.audio("call")}step(e){let t=this.g;if(this.rest>0){this.rest-=e,this.rest<=0&&this.start();return}for(this.clock+=e;this.queue.length&&this.queue[0].at<=this.clock;)this.send(this.queue.shift());if(this.queue.length&&!this.open&&this.queue[0].at-this.clock>.5&&(this.clock=this.queue[0].at-.5),!this.queue.length&&!this.left){this.rest=2.3;for(let s of t.shots)s.mail&&(s.gone=!0);let i=Pr(18,t.maxHP-t.hp);t.hp+=vs(0,i),Ln(t,.5,300+100*this.wave),t.audio("upgrade",.5,1.2),t.pop("INBOX ZERO"+(i>0?"   /   +"+i+" HP":""),1.3),this.wave%3===0&&(t.perkDue=!0)}}send({kind:e,off:t}){let{p:i,room:s}=this.g,r=i.a+t,o=13,a=Oa(i.x+Ki(r)*o,-s.x-.1,s.x+.1),l=Oa(i.z-Ir(r)*o,-s.z-.1,s.z+.1);Cc(a-i.x,l-i.z)<5&&(a=Oa(i.x-Ki(r)*o,-s.x,s.x),l=Oa(i.z+Ir(r)*o,-s.z,s.z)),this.post(e,a,2.7+this.roll()*1.5,l)}post(e,t,i,s,r={}){let o=Ic[e],a=this.g,l=o.speed*(1+Pr(.5,this.wave*.022))*a.tune.shotSpeed;a.shots.push({mail:e,icon:o.icon,x:t,y:i,z:s,vx:0,vz:0,hp:o.hp,full:o.hp,speed:l,damage:o.damage,size:o.size,age:0,bounce:0,closest:9,phase:this.sent*1.7,owner:a.boss,...e==="urgent"?{wait:.95}:{},...e==="gold"?{side:this.sent%2?1:-1}:{},...r}),this.sent++}fly(e,t){let i=this.g,{p:s,room:r}=i;e.age+=t,e.flash=vs(0,(e.flash||0)-t);let o=Cc(s.x-e.x,s.z-e.z),a=Zf(s.x-e.x,e.z-s.z);if(e.wait>0){if(e.wait-=t,e.y+=(s.y+1.9-e.y)*t*2,e.wait<=0){let g=i.ahead(e,e.speed),c=Zf(g.x-e.x,e.z-g.z);e.vx=Ki(c)*e.speed,e.vz=-Ir(c)*e.speed,e.dive=(s.y+.75-e.y)/vs(.1,Cc(g.x-e.x,g.z-e.z)/e.speed),i.audio("pew",.3,.7)}return!0}let l={x:e.x,y:e.y,z:e.z};if(e.mail==="urgent")e.y=vs(s.y+.3,e.y+e.dive*t);else if(e.mail==="gold")e.heading??=a+e.side*1.05,e.vx=Ki(e.heading)*e.speed,e.vz=-Ir(e.heading)*e.speed,e.y=s.y+1.7+.35*Ki(e.age*3);else{let g=e.mail==="question"?.95*Ir(e.age*2.6+e.phase):e.mail==="tag"?.5*Ki(e.age*5+e.phase):.18*Ki(e.age*2+e.phase),c=e.past?e.past:a+g*Pr(1,o/3);e.vx=Ki(c)*e.speed,e.vz=-Ir(c)*e.speed;let x=s.y+.8+Pr(2.2,vs(0,o-1.6)*.25);e.y+=(x-e.y)*Pr(1,t*3.2),e.mail==="phish"&&!e.past&&o<1.7&&(e.past=a+.55*(Ki(e.phase)<0?-1:1))}if(e.x+=e.vx*t,e.z+=e.vz*t,e.y=vs(e.y,et(r,e.x,e.z)+.42),e.mail==="phish"&&e.past&&o>3.2)return i.pop("REPORTED AS PHISHING   +250",.8),Ln(i,.35,250),i.power(1),this.read++,i.audio("ping",.4,1.2),!1;if(L0(e.x)>r.x+.8||L0(e.z)>r.z+.8)return!1;let h=e.x-l.x,f=e.z-l.z,u=Oa(((s.x-l.x)*h+(s.z-l.z)*f)/(h*h+f*f||1),0,1),d=Cc(l.x+h*u-s.x,l.z+f*u-s.z);return e.mail!=="phish"&&e.mail!=="gold"&&d<.24+e.size*.24&&e.y<s.y+1.6&&e.y>s.y-.5?i.protection&&!i.shield&&!i.rush?(i.burst(e,null,5,e.y),!1):i.shield||i.rush?(e.gone=!0,this.popped(e),i.parries++,i.rush&&i.perfect(),!1):(i.damage(e.damage,!1,l),i.burst(e,null,8,e.y,16734780),!1):e.age<26&&!i.result}popped(e){let t=this.g,i=Ic[e.mail];if(t.audio("ping",.42,1.1+.3*(e.phase*7%1)),t.hit=.12,e.mail==="phish"){t.hitsTaken++,t.audio("hurt"),t.streak=0,t.protection=0,t.damage(14,!1,e),t.result||t.pop("YOU CLICKED THE LINK",1.1);return}if(this.read++,Ln(t,.16+.02*i.hp,e.tiny?40:i.points),t.power(.3+.1*i.hp),t.streak++,t.streakTime=2.2,t.bestStreak=vs(t.bestStreak,t.streak),e.mail==="gold"&&(t.high=6,t.ammo=t.cap,t.reload=0,t.dash=0,t.audio("upgrade",.6,1.4),t.pop("LEAVE APPROVED   /   DOUBLE DAMAGE",1.1)),e.mail==="reply"&&!e.tiny)for(let s of[-1,1]){let r=Zf(e.x-t.p.x,t.p.z-e.z)+s*P0/2;this.post("reply",e.x+Ki(r)*.8,e.y+.3,e.z-Ir(r)*.8,{tiny:!0,size:.56,damage:5})}i.hp>4&&t.fx.push({shock:!0,x:e.x,z:e.z,y:et(t.room,e.x,e.z,0,e.y),life:.365,ttl:.365})}cleared(e){e.mail!=="phish"&&!e.gone&&(e.gone=!0,this.read++,Ln(this.g,.08,Ic[e.mail].points*.5))}};var{min:$n,max:Dt,abs:xo,PI:Xs,sin:un,cos:xn,hypot:Fa,floor:jy,atan2:ka,round:go,random:qs}=Math,Sn=(n,e)=>ka(e.x-n.x,n.z-e.z),Lc=n=>ka(un(n),xn(n)),jn=(n,e)=>Fa(n.x-e.x,n.z-e.z),Kn=(n,e,t)=>Dt(e,$n(t,n)),U0={saucers:[{a:-.54},{a:0},{a:.54}],ruler:[{a:0}],discs:[{a:0}],return:[{a:0}],combo:[{a:0}],eggs:[-2,-1,0,1,2].map(n=>({a:n*.39})),prompt:[{a:-.44},{a:.44}],steak:[{a:-.44},{a:0},{a:.44}],serve:[{a:0}],rally:[{a:0}],papers:[{a:0}],riff:[{a:0}],solo:[{a:0}],hallucinate:[-3,-2,-1,0,1,2,3].map(n=>({a:n*.27}))},vi=(n,e,t)=>({x:n.x+un(e)*t,z:n.z-xn(e)*t});function Jf(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return jn(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return xo(t*xn(n.a)+i*un(n.a))<n.w*.5&&xo(t*un(n.a)-i*xn(n.a))<n.d*.5}var Lr=class{constructor(e,t,i={}){let s=tn[e];if(!s)throw Error("Unknown arena");let r=i.tune||Bs(),o=i.foes||[s.id];if(Object.assign(this,{level:e,events:t,data:s,tune:r,mode:i.mode||"story",story:!i.foes,room:dm(s.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,maxHP:r.maxHP,hp:r.maxHP,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,sticky:0,rush:0,dash:0,charge:r.shieldStart,parries:0,grazes:0,hitsTaken:0,whiff:0,style:0,points:0,idle:0,promoted:0,rankUp:0,jumps:0,gun:r.onlyPanini?1:0,cap:r.cap,ammo:r.cap,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],rockets:[],hazards:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0}}),r.noCover)for(let l of this.room.blocks)l.hp=0;let a=o.length>1?[[-1.2,-.5],[1.2,-.7],[0,-2.4]]:[[0,-.48]];this.foes=o.map((l,h)=>{let f=tn.findIndex(c=>c.id===l),u=go((880+(i.round??f)*62)*r.foeHP),[d,g]=a[h];return{type:l,data:tn[f],index:f,slot:h,zones:[],preview:null,x:d,y:0,z:g,hp:u,max:u,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65*r.foeTime+h*.95,cycle:h*2,wind:0,rush:0,recover:0,enraged:!1,turn:h%2?-1:1,route:null,flinch:0,flinchLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}}),o.length>1&&o[0]===o[1]&&(o[1]==="gal"&&Object.assign(this.foes[1],{reserve:!0,switched:2}),o[1]==="daniel"&&(this.foes[1].cycle=1)),this.host=this.boss=this.foes[0],this.fetchIn=r.fetch,Object.assign(this,i.carry),this.hp=$n(this.hp,this.maxHP),this.mode==="inbox"?this.director=new Pc(this,i.seed):r.jesse&&rc(this),this.began=0,i.entrance&&i0(this)}get zones(){return this.boss.zones}set zones(e){this.boss.zones=e}get living(){return this.foes.filter(e=>!e.downAt&&!e.ghost)}as(e,t){let i=this.boss;this.boss=e;try{return t()}finally{this.boss===e&&(this.boss=i)}}audio(...e){this.events.play(...e)}later(e,t){let i=this.boss;this.queued.push({t:e,owner:i,fn:()=>this.as(i,t)})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){for(let o=0;o<i;o++){let a=qs()*Xs*2,l=.5+qs()*1.5,h=(t?.54:.17)+qs()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:un(a)*l,vz:xn(a)*l,vy:qs()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:h,ttl:h})}}word(e,t,i=.77){let s=Sn(this.p,e),r=.47;this.fx.push({...vi(e,s+Xs*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time-this.began,this.slow=e?1.04:.63,this.queued=[],this.shots=[],this.hazards=[],this.popTime=0;for(let t of this.foes)t.zones=[],t.wind=0,t.preview=null;if(this.jesse&&mm(this.jesse),this.sasson&&(this.boss=this.sasson.host),this.audio(e?"blam":"hurt",1,.8),e){let t=this.boss.data.icon;this.burst(this.boss,t,22,this.boss.y+1.03),this.burst(this.boss,null,28),this.hitstop=.064,this.shake=.073}else this.ouch=.6}fell(e){e.downAt=this.time||1e-4,e.zones=[],e.wind=e.rush=e.change=0,e.preview=null,this.queued=this.queued.filter(s=>s.owner!==e),Ln(this,1,1e3);let t=this.living;if(!t.length)return this.finish(!0);this.shots=this.shots.filter(s=>s.owner!==e),this.burst(e,e.data.icon,18,e.y+1),this.audio("blam",.9,.8),this.shake=.06,this.hitstop=.05,this.boss===e&&(this.boss=t[0]);let i=t[0];i.enraged||(i.enraged=!0,i.takeOff=!0),this.pop(e.type.toUpperCase()+" IS OUT   \u2022   "+i.type.toUpperCase()+" IS COVERING",1.5)}hurt(e,t=!1,i=this.boss){if(this.result||i.ghost||i.downAt||this.arrival)return;e=go(e);let s=$n(e,i.hp);i.hp=Dt(0,i.hp-e),i.hit=.089,this.hit=.105,Ln(this,s*.0052+(t?.1:0),s),this.tune.leech&&this.heal(s*this.tune.leech),this.streak++,this.streakTime=1.37,this.bestStreak=Dt(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=Dt(this.shake,.04),this.hitstop=Dt(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let r=Sn(i,this.p),o=vi(i,r,.25),a=Kn(this.p.y+.865+Math.tan(this.p.pitch)*jn(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...o,y:a,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),this.burst({x:i.x+.26*(qs()-.5),z:i.z},null,3,i.y+.65+.48*qs()),!jm(this,i,e)){if(!i.hp)return this.fell(i);if(!i.enraged&&i.hp<=i.max*.5){if(i.enraged=!0,i.takeOff=!0,this.talk=0,this.burst(i,i.data.icon,7),this.story){this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85);return}this.audio("upgrade",.56,.85),this.pop(i.data.enrage.toUpperCase(),1.6),i.type==="yariv"&&!this.jesse&&this.as(i,()=>rc(this))}}}heal(e){if(this.result||this.hp<=0)return;this.hpBank=(this.hpBank||0)+e;let t=jy(this.hpBank);t&&(this.hpBank-=t,this.hp=$n(this.maxHP,this.hp+t))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=Dt(.54,this.protection),this.data.id==="yariv"&&!this.jesse&&rc(this))}perfect(){if(!(this.focus||this.result)){this.perfects++,this.focus=.49,this.dash=$n(this.dash,.43),Ln(this,.75,250),this.hitstop=.047,this.ammo=this.cap,this.reload=0;for(let e of this.living)e.exposed=Dt(e.exposed,1.02);this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95)}}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45*this.tune.power,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}if(e=Dt(1,go(e*this.tune.hurt)),this.hitsTaken++,Pm(this),this.enemyBearing=Sn(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-un(this.enemyBearing)*2.34,this.knockZ=xn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=Dt(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),!this.hp){if(this.tune.revive>0){this.tune.revive--,this.hp=go(this.maxHP*.4),this.protection=1.9,this.stuck=0,this.shots=this.shots.filter(s=>s.back||s.reflected),this.audio("upgrade",.8,.7),this.shake=.09,this.fx.push({shock:!0,x:this.p.x,z:this.p.z,y:this.p.y,life:.365,ttl:.365}),this.pop("AUTO-REPLY   /   \u201CI AM OUT OF THE OFFICE\u201D",1.7);return}this.finish(!1)}}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=this.tune.shieldTime,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y),t.mail&&this.director.cleared(t);if(e.length&&this.hurt($n(65,e.length*12)*this.tune.power,!0),!this.result){this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&Sc(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=this.tune.reload,this.audio("rack",.78,1.07))}swap(){this.equip((this.gun+1)%3)}equip(e){if(!(this.result||this.cutIn||e===this.gun)){if(this.tune.onlyPanini){this.pop("CARBS ONLY");return}this.swapAt=this.time,this.gun=e,this.fire=Dt(this.fire,.19),this.audio("toast",.48,1.3),this.pop(["CC-9000  \u2022  FULL AUTO","PANINI  \u2022  GET CLOSE","PDF-614  \u2022  LEAD THE TARGET"][e])}}onTarget(){return!!this.targetFoe()}targetFoe(){let{p:e}=this,t=yr(this),i=this.tune.size,s=null,r=1/0;for(let o of this.living){let a=jn(e,o),l=e.y-o.y+Math.tan(e.pitch)*a;a>r||t&&t.range<a||xo(Lc(Sn(e,o)-e.a))<ka((this.gun===1?.79:.49)*(o.small?.82:i),a)+.012&&l<(o.small?.24:.81+1.75*(i-1))&&l>-.85&&(s=o,r=a)}return s}look(e){this.p.a+=e.mx||0,this.p.pitch=Kn(this.p.pitch-(e.my||0),-1.27,1.17),e.mx=e.my=0}trigger(e){this.result||this.cutIn||(e&&this.look(e),this.introTime=0,this.press=.145,this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,gun:t,tune:i}=this,s=bc(this),r=Ec(this),o=[1,3,8][t];if(this.ammo<$n(o,this.cap))return this.refill();if(this.press=0,this.ammo=Dt(0,this.ammo-o),this.rounds++,this.shotAt=this.time,this.recoil=1,this.shake=[.014,.045,.06][t],this.fire=[.129,.445,.74][t]*(this.boost?.63:1)*i.rate,t===2&&!s&&!r){this.audio("toast",.9,.62),this.audio("rack",.5,.8);let d=xn(e.pitch),g=15.5;this.rockets.push({x:e.x+un(e.a)*.45,y:e.y+.8+Math.sin(e.pitch)*.45,z:e.z-xn(e.a)*.45,vx:un(e.a)*d*g,vy:un(e.pitch)*g,vz:-xn(e.a)*d*g,age:0,spin:qs()*6}),this.ammo||this.refill();return}let a=this.streak%i.bolt===i.bolt-1;a&&(this.bolt=.276,this.audio("blam",.47,1.49));let{foes:l,hits:h,wall:f,popped:u}=l0(this,s||r,a);this.audio(t===1?"toast":"pew",t===1?.7:.39,.98+qs()*.075);for(let[d,g]of h){let c=d.solid?{...vi(e,e.a,Dt(0,(yr(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(yr(this)?.range??1)}:vi(d,Sn(d,e),d.r+.13);if(Yi(this,d,a?3:g,c),this.result)return}s?Sc(this,s):r&&qf(this,r);for(let[d,g]of u)if(d.hp-=a?3:g,d.flash=.09,d.hp<=0?Rc(this,d):(this.audio("clink",.22,1.3),this.hit=.08),this.result)return;if(!s&&!r)for(let[d,{landed:g,high:c}]of l){let x=jn(e,d),m=c>g/2,p=t===1?g*(x<3.05?8:x<4.6?6:5)*i.panini:9;d.exposed?p*=1.65:d.recover>.05&&(p*=1.32),p*=this.high?2:e.grounded?1:1.5;let v=go(p*i.power*(m?1.4:1))+(a?go(24*i.power):0);if(this.boss=d,this.hurt(v,m||a,d),this.result||this.cutIn)break;this.streak%i.bolt===i.bolt-1&&this.audio("clink",.38,1.72),a&&(this.burst(d,null,13,d.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop(i.bolt+" HITS   \u2022   POWER SHOT",.6)),this.power(o*.5)}!l.size&&!s&&!r&&!u.size&&(this.streak=0),f&&!l.size&&this.burst(f,null,3,f.y,t?16747048:4386559),this.ammo<o&&this.refill()}power(e){this.shield||this.charge>=10||this.result||(this.charge=$n(10,this.charge+e*this.tune.charge),this.charge===10&&this.audio("upgrade",.28,1.4))}windup(){let{p:e,boss:t}=this,i=t.data,s=this.tune,r=Sn(t,e),o=t.cycle++,a=t.enraged,l=i.moves[o%4];if(this.talk=0,t.delegate=null,t.route=null,t.preview=null,t.locked=!1,t.reserve?l=o%2?"sweep":"burst":t.type==="gal"&&o%8===5&&(l="soda"),t.type==="yariv"&&(l==="handover"||a&&o%2===0)){let u=gi[(o+(a?2:0))%8];l=u.moves[0],t.delegate=u.id,this.pop(u.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(l==="copy"){let u=gi[(o*2+(a?3:0))%9];l=u.moves[(o>>1)%u.moves.length],l==="handover"&&(l="replyAll"),t.delegate=u.id,this.pop("TRAINED ON "+u.id.toUpperCase(),1.1)}if(t.move=l,t.label=gm[l],t.wind=t.delay=((a?.87:1.12)+(t.type==="gal"&&!t.reserve?.19:0))*s.foeTime,t.reserve&&(t.wind=t.delay=(a?.78:1.01)*s.foeTime),t.aim=r,t.target={x:e.x,z:e.z,y:et(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,t.double&&(t.double=!1,t.wind=t.delay*=.8,this.pop("DOUBLE-BOOKED!",.6)),Nf(l)){u0(this),t.wind=t.delay*=s.foeTime,t.preview=U0[l]?.slice()||null;return}let h=(u,d,g)=>this.zones.push({y:t.target.y,x:Kn(u,-this.room.x,this.room.x),z:Kn(d,-this.room.z,this.room.z),r:g,id:l}),f=(u,d,g=0)=>this.zones.push({y:t.target.y,x:e.x+xn(u)*g,z:e.z+un(u)*g,w:d,d:43,a:u,id:l});switch(l){case"stamp":case"sync":case"hatch":case"replyAll":if(h(e.x,e.z,l==="stamp"?1.86:1.5),a||l!=="stamp")for(let u of[-1,1]){let d=vi(e,r+(l==="replyAll"?1.57:.71)*u,2.52);h(d.x,d.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":f(r,l==="carpet"?2.52:1.53);break;case"cross":f(r,1.24),f(r+1.57,1.24);break;case"monologue":t.gap=(o%4<2?-1:1)*(t.turn>0?1.7:1.15),t.wind=t.delay*=1.25,t.preview=[{gap:t.gap}];break;default:t.preview=U0[l]?.slice()||null}this.audio("rack",.43,a?1.56:1.34),this.audio("warn",.1,a?1.2:1)}ahead(e,t=5.4){let{p:i,room:s}=this,r=$n(1.05,jn(i,e)/t)*this.tune.lead*.6,o=Kn(i.x+Kn(this.pvx*r,-1.7,1.7),-s.x,s.x),a=Kn(i.z+Kn(this.pvz*r,-1.7,1.7),-s.z,s.z);return{x:o,z:a,y:et(s,i.x,i.z,.29,i.y+.02)}}track(e){if(!(e.zones.length||e.locked||e.move==="monologue"&&e.wind<e.delay*.62)){if(e.wind>e.delay*.3){let{p:t}=this;e.aim=Sn(e,t),e.target={x:t.x,z:t.z,y:et(this.room,t.x,t.z,.29,t.y+.02)};return}e.locked=!0,e.target=this.ahead(e),e.aim=Sn(e,e.target),this.audio("clink",.2,1.9)}}launch(e,t,i,s=3.55,r={}){let o=this.boss,a=e.y??o.y,l=o.target,h=l?jn(l,e):0;r.exact||(s*=Kn(1+(h-5)*.068,1,1.72)*(r.wave?1.24:r.tracer?1.3:1.5)),s*=this.tune.shotSpeed,r.swing&&(r.speed=s);let f={x:e.x,z:e.z,icon:i,vx:un(t)*s,vz:-xn(t)*s,age:0,damage:13,bounce:0,...r,owner:o,closest:9,y:a+(r.y??.78),base:a,lift:(l?.y??0)-a,travel:Dt(.125,h/s+(r.tracer?0:.075))};return f.bounce+=this.tune.bounce,this.shots.push(f),f}lob(e,t,i,s={}){let r=this.boss,o=jn(e,t),{room:a}=this,l=Kn(t.x,-a.x,a.x),h=Kn(t.z,-a.z,a.z),f=(e.y??r.y)+1.05;this.shots.push({lob:!0,x:e.x,z:e.z,y:f,sx:e.x,sz:e.z,sy:f,tx:l,tz:h,ty:et(a,l,h),icon:i,vx:0,vz:0,age:0,bounce:0,damage:15,r:1.12,closest:9,...s,owner:r,travel:Kn(.62+o*.052,.8,1.35)/this.tune.shotSpeed,apex:1.5+o*.13})}ring(e,t=6.1){this.shots.push({ring:!0,x:e.x,z:e.z,y:et(this.room,e.x,e.z,0,(e.y||0)+.1),r:.7,speed:t*this.tune.shotSpeed,vx:0,vz:0,age:0,damage:14,closest:9,owner:this.boss}),this.audio("blam",.42,.7)}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged,a=this.tune.foeTime;if(t.preview=null,Nf(s)){f0(this),this.tag(t);return}let l=this.hp,h=i.length?.14:$n(1.42,jn(t,t.target)/5+.14);t.reserve&&(h=.78),["clinch","smash","upgrade"].includes(s)&&(h=.51),this.later(h,()=>gs(this,s,this.hp<l)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-t.index*.022,t.route=null;let f=(c,x,m=.29,p=3.6,v={},S=0)=>{for(let _=0;_<c;_++)this.launch(t,t.aim+S+(_-(c-1)/2)*m,x,p,typeof v=="function"?v(_):{...v})},u=(c,x,m,p=!0)=>{m(0);for(let v=1;v<c;v++)this.later(x*v,()=>{p&&(t.target=this.ahead(t),t.aim=Sn(t,t.target)),m(v)})},d=(c,x,m)=>vi(t.target,r+c*2*Xs/x,m),g=!t.perch&&["clinch","upgrade","smash"].includes(s);if(g)t.path=i[0],t.rush=.49,t.drive=jn(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let c of i)c.life=c.ttl=s==="stamp"?.8:.44,c.impact=!0,this.fx.push(c),c.r&&this.burst(c,t.data.icon,8,.24);if(i.some(c=>Jf(c,e))){let c=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<c&&(this.denied=.57,this.paperStamp=!1,this.hitstop=.05)}if(this.result||t.downAt)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,g?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&(this.ring(t.target),f(2,"gag3",.95,2.96));break;case"saucers":for(let c of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+c*.54,"gag3",3.41,{swing:-.64*c,bearing:r+c*.54});break;case"soda":t.recover=o?1.22:.98,u(o?6:4,.2,c=>{t.strike=.16,this.audio("bottle",.4,1.5+.08*c),this.lob(t,c%2?d(c,5,1.75):t.target,"s0",{puddle:!0})});break;case"ruler":case"discs":case"return":{let c=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(c-1)*.32,t.cd+=.28*(c-1),u(c,.34,x=>Uf(this,x));break}case"horizon":t.recover=o?1.35:.95,u(o?3:2,.52,c=>{t.strike=.2,this.ring(t,5.7+c*.85)},!1),o&&this.later(.3,()=>Uf(this,0));break;case"burst":case"sweep":{let c=s==="burst"?3:5;t.recover=c*.135+.38,t.cd+=.19;let x=vi(vi(t,r,.17),r-Xs/2,.54);u(c,.135,m=>{let p=vi(t.target,r+Xs/2,(m-(c-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(x,Sn(x,p),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(m%2))},!1);break}case"bread":t.recover=1.02,u(o?4:3,.27,c=>{t.strike=.21,this.audio("blam",.36,1.25+.1*c),this.lob(t,c?d(c,3,1.5):t.target,"gag5",{crumbs:o?7:5,size:.78})});break;case"combo":t.recover=1.17,u(o?4:3,.32,c=>{t.strike=.22,this.audio("blam",.3,.95+.21*c);let x=vi(t,t.aim+Xs*.5,c%2?.4:-.4),m=c===(o?3:2);this.launch(x,Sn(x,t.target),11,4.16+c*.62,{damage:m?21:12,size:m?.95:.65})});break;case"hatch":for(let c of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.chick(c)});this.launch(t,r,2,2.86,{hatch:.72});break;case"eggs":f(5,2,.39,3.26,{hatch:.82}),this.audio("chirp",.33,1.22);break;case"prompt":{let c=o?15:11;t.recover=c*.088+.35,u(c,.088,x=>{t.strike=.1,x%2===0&&this.audio("ping",.16,1.3+x*.05),this.launch(t,t.aim+un(x*.72)*.44*t.turn,"s2",4.35,{bounce:1,damage:9,size:.4})});break}case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>f(3,5,.69,3.38,{freeze:!0}));break;case"papers":{let c={x:t.x+.37*xn(r)+.18*un(r),z:t.z+.37*un(r)-.18*xn(r),y:t.y},x=Sn(c,t.target),m=Dt(2,jn(c,t.target)),p=o?[0,1,-1,2,-2]:[0,1,-1];t.recover=o?1.16:.94,u(p.length,.145,v=>{let S=p[v]*t.turn;t.strike=.12,this.audio("rack",.38,1.22+v*.135),v||this.audio("royal",.39,1.32),this.launch(c,x+ka(S*1.66,m),"certificate",o?4.05:3.57,{paper:!0,copy:S,y:.91,damage:15})},!1);break}case"steak":t.recover=.99,u(3,.3,c=>{this.audio("scan",.22,1+.18*c),t.strike=.22,f(3,c===2?"gag6":"s13",.44,3.94,x=>({freeze:x===1&&c===2}))});break;case"carpet":if(this.audio("bottle",.83),f(2,"gag4",1.19,3.27),o)for(let c of[-1,1])this.lob(t,vi(t.target,r+Xs/2,c*1.9),"gag4",{puddle:!0});break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,u(6,.127,c=>{t.strike=.24,this.audio("bottle",.38,1.74-c*.12),f(2,"s1",.82,4.6-c*.12,{gold:!0,phase:c,bounce:1,damage:11,size:.5},t.turn*(c-2.5)*.207)},!1);break;case"serve":case"rally":{let c=s==="serve"?2:3;t.recover=.42*c+.24,u(c,.42,x=>{t.strike=.265,this.audio("ping",.54,1+x*.12),f(x===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0,rally:o?2:1},x?.21*t.turn:0)});break}case"sync":f(5,"meeting",.54,3.75,c=>({bounce:1,hang:.3,wait:.44+.09*c,hp:1})),this.audio("call");break;case"replyAll":u(3,.31,c=>{this.audio("chirp",.2,1.08+.2*c),f(5,"envelope",.33,3.9,x=>x===2?{homing:1.25,until:1.25,hp:1}:{},.23*c*t.turn)},!1);break;case"monologue":{let c=o?2:1;t.recover=.7+.75*(c-1),u(c,.8,x=>this.wall(t,(x?-1:1)*t.gap),!1),this.audio("call");break}case"hallucinate":{t.recover=o?1.2:.7,u(o?2:1,.5,c=>{let x=[[1,3,6],[0,3,4],[2,3,5]][(t.cycle+c)%3];f(7,"s14",.27,4.4,m=>({fake:!x.includes(m),damage:16,size:.72})),this.audio("orbit",.4,1.6)}),o&&this.later(.75,()=>this.ring(t));break}}t.cd=Dt(t.cd*a,t.recover+.32),this.tune.combo&&o&&t.cycle%3===0&&!g&&(t.cd=t.recover+.12,t.double=!0),this.tag(t)}tag(e){for(let t=0;t<this.tune.spam;t++)for(let i of[-1,1])this.launch(e,e.aim+i*(.9+.3*t),"s9",3,{homing:1.5,until:2.6,hp:1,damage:9,size:.62})}chick(e){this.result||this.launch(e,Sn(e,this.p),"s3",2.75,{homing:1.55,until:1.7,hp:1,y:.4,damage:10,size:.62,chick:!0})}wall(e,t){let i=e.aim,s=4.5;for(let r=-6;r<=6;r++){let o=r*.96;xo(o-t)<1.2||this.launch(vi(e,i+Xs/2,o),i,"wall",s,{exact:!0,wall:r+6,y:.95,damage:16})}}think(e){let t=this.boss;if(this.director){this.director.step(e);return}if(t===this.sasson){t0(this,e);return}if(t.takeOff&&t.summon>0){t.summon=Dt(0,t.summon-e),t.flight&&wf(this,e);return}t.takeOff&&(t.takeOff=!1,dc(this,!0));let i=!t.flight&&!t.perch&&zt(this.room,t,this.p)?.block.solid;if(t.obscured=i?(t.obscured||0)+e:0,!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.some(s=>s.owner===t)&&(jn(this.p,t)>11.75||t.obscured>1.9)&&dc(this,!1),t.flight){wf(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.some(s=>s.owner===t)&&(t.perch=!1,dc(this,!1),t.flight))){if(t.wind>0){t.wind=Dt(0,t.wind-e),this.track(t),t.wind||this.attack();return}if(t.rush>0){x0(this,e);return}if(t.change>0){this.uniform(t,e);return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0)if(this.living.some(s=>s!==t&&(s.wind>0||s.rush>0)))t.cd=.2;else{this.windup();return}t.perch||m0(this,e)}}uniform(e,t){let i=e.change;e.change=Dt(0,e.change-t),!(i<=.49||e.change>.49)&&(e.reserve=!e.reserve,e.week++,this.burst(e,null,21,.88,e.reserve?15986061:5308415),this.audio("rack",.92,e.reserve?.83:1.25),this.pop(e.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15))}projectiles(e){C0(this,e),I0(this,e)}drop(e){for(let t of this.foes)t.downAt&&!t.ghost&&(t.y=Dt(et(this.room,t.x,t.z,0,t.y+.01),t.y-7.5*e))}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=Dt(0,this.introTime-e);return}if(this.result||this.look(t),this.hitstop>0){this.hitstop=Dt(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=Dt(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.time+=e,this.streakTime=Dt(0,this.streakTime-e),this.streakTime||(this.streak=0),Lm(this,e),this.tune.regen&&this.heal(this.tune.regen*e);for(let u of["protection","dash","fire","shield","stuck","sticky","whiff","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[u]=Dt(0,this[u]-e);for(let u of this.foes)for(let d of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock"])u[d]=Dt(0,u[d]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(u=>(u.ttl-=e,u.vy!==void 0&&(u.y+=u.vy*e,u.x+=(u.vx||0)*e,u.z+=(u.vz||0)*e,u.word||(u.vy-=e*5)),u.ttl>0)),this.result){this.jesse&&mf(this,e),this.drop(e),this.result==="win"&&!this.landed&&this.slow<=.495&&(this.landed=!0,this.burst(s,null,19,s.y+.23),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=Dt(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=Kn(t.x,-1,1),o=Kn(t.y,-1,1),a=i.x,l=i.z;i.a+=e*(t.turn||0)*2.5,Xm(this,e),t.doDash&&!this.dash&&(this.dash=this.tune.dash,this.rush=.235,this.rammed=new Set,this.stuck=0,this.audio("dash"),this.dir=i.a+ka(r||(o?0:1),o)),t.doDash=!1,this.walk+=($n(1,Fa(r,o))-this.walk)*$n(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let h=e*(this.stuck?.85:i.grounded?this.sticky?2.7:4.64:5.22)*this.tune.run/Dt(1,Fa(r,o));this.rush?vr(this,i,e*(9.9+9.35*this.rush/.235)*un(this.dir),-e*(9.9+9.35*this.rush/.235)*xn(this.dir)):vr(this,i,(xn(i.a)*r+un(i.a)*o)*h,(un(i.a)*r-xn(i.a)*o)*h),vr(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9);for(let u of this.living){let d=1.78-jn(i,u);if(d<=0||xo(i.y-u.y)>=1.55)continue;if(this.rush&&this.tune.dashHit&&!this.rammed.has(u)&&(this.rammed.add(u),this.hurt(this.tune.dashHit*this.tune.power,!0,u),this.audio("blam",.5,1.1),this.result||this.cutIn))return;let g=Sn(u,i),c=$n(d,e*7.6);vr(this,i,un(g)*c,-xn(g)*c),jn(i,u)<$n(1.775,jn({x:a,z:l},u))&&(i.x=a,i.z=l)}if(this.rush&&this.tune.vacuum)for(let u of this.shots)!u.back&&!u.disc&&!u.ring&&!u.gone&&u.mail!=="phish"&&Fa(u.x-i.x,u.z-i.z)<this.tune.vacuum&&Rc(this,u,!0);if(this.result||this.cutIn)return;qm(this,e),pm(this,e),this.hazards=this.hazards.filter(u=>(i.grounded&&xo(i.y-u.y)<.3&&Fa(i.x-u.x,i.z-u.z)<u.r&&(this.sticky=.12),(u.ttl-=e)>0)),g0(this,a,l,e);let f=[];this.queued=this.queued.filter(u=>(u.t-=e)>0||(f.push(u),!1));for(let u of f)if(!u.owner.downAt&&!this.cutIn&&u.fn(),this.result)return;if(this.drop(e),this.arrival){let u=!!(t.fire||this.press);if(r0(this,e,u),this.press=0,this.arrival||u)return}for(let u of this.foes)if(!u.downAt&&(this.as(u,()=>this.think(e)),this.result||this.cutIn))return;this.tune.fetch&&(this.fetchIn-=e)<=0&&this.living.length&&(this.fetchIn=this.tune.fetch,this.audio("jesse",.5,1.1),this.pop("FETCH!",.6),this.rockets.push({dog:!0,x:i.x+xn(i.a)*.7,z:i.z+un(i.a)*.7,y:i.y,vx:0,vy:0,vz:0,age:0})),!this.hitstop&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.jesse&&mf(this,e),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e))}};function yo(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.arc(0,0,.96,0,Math.PI*2),n.fillStyle="#ce115bc9",n.fill(),n.strokeStyle="#ffebfd",n.lineWidth=.065,n.stroke(),n.fillStyle="#fff";for(let s of[-1,1])n.beginPath(),n.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI),n.fill(),n.beginPath(),n.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI),n.fill();n.beginPath(),n.moveTo(0,-.12),n.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53),n.bezierCurveTo(-.31,.68,-.12,.53,0,.53),n.bezierCurveTo(.12,.53,.31,.68,.44,.53),n.bezierCurveTo(.62,.36,.26,-.12,0,-.12),n.fill(),n.restore()}var fg=0,Cd=1,dg=2;var dl=1,pg=2,ea=3,sr=0,qn=1,Yt=2,Hr=0,ta=1,gt=2,Id=3,Pd=4,mg=5;var Vr=100,gg=101,xg=102,yg=103,vg=104,_g=200,bg=201,Sg=202,Mg=203,Ld=204,Dd=205,wg=206,Tg=207,Ag=208,Eg=209,Rg=210,Cg=211,Ig=212,Pg=213,Lg=214,hh=0,uh=1,fh=2,ko=3,dh=4,ph=5,mh=6,gh=7,pl=0,Dg=1,Ng=2,ls=0,Nd=1,Ud=2,Od=3,Fd=4,kd=5,zd=6,Bd=7;var Gd=300,Rs=301,rr=302,ml=303,gl=304,As=1e3,Qi=1001,xh=1002,Nt=1003,Bh=1004;var Hd=1005;var wn=1006,Ug=1007;var Cs=1008;var Qn=1009,Vd=1010,Wd=1011,na=1012,Gh=1013,Ni=1014,ei=1015,Ui=1016,Hh=1017,Vh=1018,Wr=1020,Xd=35902,qd=35899,Yd=1021,Zd=1022,Oi=1023,ts=1026,cs=1027,Jd=1028,Wh=1029,or=1030,Xh=1031;var qh=1033,xl=33776,yl=33777,vl=33778,_l=33779,Yh=35840,Zh=35841,Jh=35842,Kh=35843,$h=36196,jh=37492,Qh=37496,eu=37488,tu=37489,bl=37490,nu=37491,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,xu=36492,yu=36494,vu=36495,_u=36283,bu=36284,Sl=36285,Su=36286;var qa=2300,yh=2301,ah=2302,bd=2303,Sd=2400,Md=2401,wd=2402;var Og=3200;var Ml=0,Fg=1,Is="",Mn="srgb",Ya="srgb-linear",Za="linear",At="srgb";var lh=7680;var kg=519,zg=512,Bg=513,Gg=514,Kd=515,Hg=516,Vg=517,$d=518,jd=519,Qd=35044;var ep="300 es",bi=2e3,zo=2001;function Qy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ev={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ev.Float16Array=Float16Array);function tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wg(){let n=Bo("canvas");return n.style.display="block",n}var O0={},Go=null;function Ja(...n){let e="THREE."+n.shift();Go?Go("log",e,...n):console.log(e,...n)}function Xg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Xg(n);let e="THREE."+n.shift();if(Go)Go("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Xg(n);let e="THREE."+n.shift();if(Go)Go("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function es(...n){let e=n.join(" ");e in O0||(O0[e]=!0,je(...n))}function qg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yg={[hh]:hh,[fh]:mh,[dh]:dh,[ko]:ph,[uh]:uh,[mh]:fh,[gh]:gh,[ph]:ko},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kf=Math.PI/180,vh=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function nv(n,e){return(n%e+e)%e}function $f(n,e,t){return(1-t)*n+t*e}function Mu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},is=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],g=r[o+1],c=r[o+2],x=r[o+3];if(u!==x||l!==d||h!==g||f!==c){let m=l*d+h*g+f*c+u*x;m<0&&(d=-d,g=-g,c=-c,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+d*a,h=h*p+g*a,f=f*p+c*a,u=u*p+x*a}else{l=l*p+d*a,h=h*p+g*a,f=f*p+c*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=v,h*=v,f*=v,u*=v}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o],d=r[o+1],g=r[o+2],c=r[o+3];return e[t]=a*c+f*u+l*g-h*d,e[t+1]=l*c+f*d+h*u-a*g,e[t+2]=h*c+f*g+a*d-l*u,e[t+3]=f*c-a*u-l*d-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),f=a(s/2),u=a(r/2),d=l(i/2),g=l(s/2),c=l(r/2);switch(o){case"XYZ":this._x=d*f*u+h*g*c,this._y=h*g*u-d*f*c,this._z=h*f*c+d*g*u,this._w=h*f*u-d*g*c;break;case"YXZ":this._x=d*f*u+h*g*c,this._y=h*g*u-d*f*c,this._z=h*f*c-d*g*u,this._w=h*f*u+d*g*c;break;case"ZXY":this._x=d*f*u-h*g*c,this._y=h*g*u+d*f*c,this._z=h*f*c+d*g*u,this._w=h*f*u-d*g*c;break;case"ZYX":this._x=d*f*u-h*g*c,this._y=h*g*u+d*f*c,this._z=h*f*c-d*g*u,this._w=h*f*u+d*g*c;break;case"YZX":this._x=d*f*u+h*g*c,this._y=h*g*u+d*f*c,this._z=h*f*c-d*g*u,this._w=h*f*u-d*g*c;break;case"XZY":this._x=d*f*u-h*g*c,this._y=h*g*u-d*f*c,this._z=h*f*c+d*g*u,this._w=h*f*u+d*g*c;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(i>a&&i>u){let g=2*Math.sqrt(1+i-a-u);this._w=(f-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>u){let g=2*Math.sqrt(1+a-i-u);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+u-i-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+o*a+s*h-r*l,this._y=s*f+o*l+r*a-i*h,this._z=r*f+o*h+i*l-s*a,this._w=o*f-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*h+o*u-a*f,this.y=i+l*f+a*h-r*u,this.z=s+l*u+r*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jf=new G,F0=new is,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],g=i[5],c=i[8],x=s[0],m=s[3],p=s[6],v=s[1],S=s[4],_=s[7],T=s[2],M=s[5],y=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*S+l*M,r[6]=o*p+a*_+l*y,r[1]=h*x+f*v+u*T,r[4]=h*m+f*S+u*M,r[7]=h*p+f*_+u*y,r[2]=d*x+g*v+c*T,r[5]=d*m+g*S+c*M,r[8]=d*p+g*_+c*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-i*r*f+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=f*o-a*h,d=a*l-f*r,g=h*r-o*l,c=t*u+i*d+s*g;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/c;return e[0]=u*x,e[1]=(s*h-f*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=g*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qf.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qf.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qf=new tt,k0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iv(){let n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Fo(s.r),s.g=Fo(s.g),s.b=Fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:k0,fromXYZ:z0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:k0,fromXYZ:z0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var ut=iv();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vo,_h=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=Bo("canvas")),vo.width=e.width,vo.height=e.height;let s=vo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ts(t[i]/255)*255):t[i]=Ts(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sv=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ed(s[o].image)):r.push(ed(s[o]))}else r=ed(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ed(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var rv=0,td=new G,On=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=wn,o=Cs,a=Oi,l=Qn,h=n.DEFAULT_ANISOTROPY,f=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Xr(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case xh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case xh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Gd;On.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],f=l[4],u=l[8],d=l[1],g=l[5],c=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(c-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(c+m)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,_=(g+1)/2,T=(p+1)/2,M=(f+d)/4,y=(u+x)/4,b=(c+m)/4;return S>_&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=y/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=y/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-c)*(m-c)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(m-c)/v,this.y=(u-x)/v,this.z=(d-f)/v,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ka=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,h,f,u,d,g,c,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,f,u,d,g,c,x,m)}set(e,t,i,s,r,o,a,l,h,f,u,d,g,c,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=f,p[10]=u,p[14]=d,p[3]=g,p[7]=c,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_o.setFromMatrixColumn(e,0).length(),r=1/_o.setFromMatrixColumn(e,1).length(),o=1/_o.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*f,g=o*u,c=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=h,t[1]=g+c*h,t[5]=d-x*h,t[9]=-a*l,t[2]=x-d*h,t[6]=c+g*h,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,g=l*u,c=h*f,x=h*u;t[0]=d+x*a,t[4]=c*a-g,t[8]=o*h,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=g*a-c,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,g=l*u,c=h*f,x=h*u;t[0]=d-x*a,t[4]=-o*u,t[8]=c+g*a,t[1]=g+c*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,g=o*u,c=a*f,x=a*u;t[0]=l*f,t[4]=c*h-g,t[8]=d*h+x,t[1]=l*u,t[5]=x*h+d,t[9]=g*h-c,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,g=o*h,c=a*l,x=a*h;t[0]=l*f,t[4]=x-d*u,t[8]=c*u+g,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=g*u+c,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,g=o*h,c=a*l,x=a*h;t[0]=l*f,t[4]=-u,t[8]=h*f,t[1]=d*u+x,t[5]=o*f,t[9]=g*u-c,t[2]=c*u-g,t[6]=a*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ov,e,av)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ys.crossVectors(i,ri),Ys.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ys.crossVectors(i,ri)),Ys.normalize(),Dc.crossVectors(ri,Ys),s[0]=Ys.x,s[4]=Dc.x,s[8]=ri.x,s[1]=Ys.y,s[5]=Dc.y,s[9]=ri.y,s[2]=Ys.z,s[6]=Dc.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],g=i[13],c=i[2],x=i[6],m=i[10],p=i[14],v=i[3],S=i[7],_=i[11],T=i[15],M=s[0],y=s[4],b=s[8],N=s[12],R=s[1],I=s[5],C=s[9],E=s[13],D=s[2],k=s[6],z=s[10],O=s[14],H=s[3],B=s[7],q=s[11],oe=s[15];return r[0]=o*M+a*R+l*D+h*H,r[4]=o*y+a*I+l*k+h*B,r[8]=o*b+a*C+l*z+h*q,r[12]=o*N+a*E+l*O+h*oe,r[1]=f*M+u*R+d*D+g*H,r[5]=f*y+u*I+d*k+g*B,r[9]=f*b+u*C+d*z+g*q,r[13]=f*N+u*E+d*O+g*oe,r[2]=c*M+x*R+m*D+p*H,r[6]=c*y+x*I+m*k+p*B,r[10]=c*b+x*C+m*z+p*q,r[14]=c*N+x*E+m*O+p*oe,r[3]=v*M+S*R+_*D+T*H,r[7]=v*y+S*I+_*k+T*B,r[11]=v*b+S*C+_*z+T*q,r[15]=v*N+S*E+_*O+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],f=e[2],u=e[6],d=e[10],g=e[14],c=e[3],x=e[7],m=e[11],p=e[15],v=l*g-h*d,S=a*g-h*u,_=a*d-l*u,T=o*g-h*f,M=o*d-l*f,y=o*u-a*f;return t*(x*v-m*S+p*_)-i*(c*v-m*T+p*M)+s*(c*S-x*T+p*y)-r*(c*_-x*M+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],f=e[10];return t*(o*f-a*h)-i*(r*f-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=e[9],d=e[10],g=e[11],c=e[12],x=e[13],m=e[14],p=e[15],v=t*a-i*o,S=t*l-s*o,_=t*h-r*o,T=i*l-s*a,M=i*h-r*a,y=s*h-r*l,b=f*x-u*c,N=f*m-d*c,R=f*p-g*c,I=u*m-d*x,C=u*p-g*x,E=d*p-g*m,D=v*E-S*C+_*I+T*R-M*N+y*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*E-l*C+h*I)*k,e[1]=(s*C-i*E-r*I)*k,e[2]=(x*y-m*M+p*T)*k,e[3]=(d*M-u*y-g*T)*k,e[4]=(l*R-o*E-h*N)*k,e[5]=(t*E-s*R+r*N)*k,e[6]=(m*_-c*y-p*S)*k,e[7]=(f*y-d*_+g*S)*k,e[8]=(o*C-a*R+h*b)*k,e[9]=(i*R-t*C-r*b)*k,e[10]=(c*M-x*_+p*v)*k,e[11]=(u*_-f*M-g*v)*k,e[12]=(a*N-o*I-l*b)*k,e[13]=(t*I-i*N+s*b)*k,e[14]=(x*S-c*T-m*v)*k,e[15]=(f*T-u*S+d*v)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,f=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+i,f*l-s*o,0,h*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,f=o+o,u=a+a,d=r*h,g=r*f,c=r*u,x=o*f,m=o*u,p=a*u,v=l*h,S=l*f,_=l*u,T=i.x,M=i.y,y=i.z;return s[0]=(1-(x+p))*T,s[1]=(g+_)*T,s[2]=(c-S)*T,s[3]=0,s[4]=(g-_)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(c+S)*y,s[9]=(m-v)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),l=_o.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let h=1/o,f=1/a,u=1/l;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=bi,l=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),c,x;if(l)c=r/(o-r),x=o*r/(o-r);else if(a===bi)c=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zo)c=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=c,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=bi,l=!1){let h=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),c,x;if(l)c=1/(o-r),x=o/(o-r);else if(a===bi)c=-2/(o-r),x=-(o+r)/(o-r);else if(a===zo)c=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=c,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_o=new G,Ci=new Wt,ov=new G(0,0,0),av=new G(1,1,1),Ys=new G,Dc=new G,ri=new G,B0=new Wt,G0=new is,ss=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],f=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return B0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lv=0,H0=new G,bo=new is,_s=new Wt,Nc=new G,za=new G,cv=new G,hv=new is,V0=new G(1,0,0),W0=new G(0,1,0),X0=new G(0,0,1),q0={type:"added"},uv={type:"removed"},So={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,sd=!0,Xn=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ss,i=new is,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new tt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.multiply(bo),this}rotateOnWorldAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.premultiply(bo),this}rotateX(e){return this.rotateOnAxis(V0,e)}rotateY(e){return this.rotateOnAxis(W0,e)}rotateZ(e){return this.rotateOnAxis(X0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(V0,e)}translateY(e){return this.translateOnAxis(W0,e)}translateZ(e){return this.translateOnAxis(X0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nc.copy(e):Nc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(za,Nc,this.up):_s.lookAt(Nc,za,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(_s),this.quaternion.premultiply(bo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),So.child=e,this.dispatchEvent(So),So.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uv),nd.child=e,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),g=o(e.animations),c=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),c.length>0&&(i.nodes=c)}return i.object=s,i;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=e}};Xn.DEFAULT_UP=new G(0,1,0);var ct=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),g=.02,c=.005;h.inputState.pinching&&d>g+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=g-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=nv(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rd(o,r,e+1/3),this.g=rd(o,r,e),this.b=rd(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=Kg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ut.workingToColorSpace(Un.copy(this),e),Math.round(ft(Un.r*255,0,255))*65536+Math.round(ft(Un.g*255,0,255))*256+Math.round(ft(Un.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Mn){ut.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Dr),Ii.s===0&&(Ii.h=Dr.h),Dr.s===0&&(Dr.h=Ii.h);let i=$f(Ii.h,Dr.h,t),s=$f(Ii.s,Dr.s,t),r=$f(Ii.l,Dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ze;Ze.NAMES=Kg;var Wo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new G,bs=new G,od=new G,Ss=new G,Mo=new G,wo=new G,Y0=new G,ad=new G,ld=new G,cd=new G,hd=new Ut,ud=new Ut,fd=new Ut,Xo=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pi.subVectors(s,t),bs.subVectors(i,t),od.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(bs),l=Pi.dot(od),h=bs.dot(bs),f=bs.dot(od),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(h*l-a*f)*d,c=(o*f-a*l)*d;return r.set(1-g-c,c,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return hd.setScalar(0),ud.setScalar(0),fd.setScalar(0),hd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,i),fd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(ud,r.y),o.addScaledVector(fd,r.z),o}static isFrontFacing(e,t,i,s){return Pi.subVectors(i,t),bs.subVectors(e,t),Pi.cross(bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Pi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Mo.subVectors(s,i),wo.subVectors(r,i),ad.subVectors(e,i);let l=Mo.dot(ad),h=wo.dot(ad);if(l<=0&&h<=0)return t.copy(i);ld.subVectors(e,s);let f=Mo.dot(ld),u=wo.dot(ld);if(f>=0&&u<=f)return t.copy(s);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(Mo,o);cd.subVectors(e,r);let g=Mo.dot(cd),c=wo.dot(cd);if(c>=0&&g<=c)return t.copy(r);let x=g*h-l*c;if(x<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(i).addScaledVector(wo,a);let m=f*c-g*u;if(m<=0&&u-f>=0&&g-c>=0)return Y0.subVectors(r,s),a=(u-f)/(u-f+(g-c)),t.copy(s).addScaledVector(Y0,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Mo,o).addScaledVector(wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$s=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),Oc.subVectors(this.max,Ba),To.subVectors(e.a,Ba),Ao.subVectors(e.b,Ba),Eo.subVectors(e.c,Ba),!dd(dv,To,Ao,Eo,Oc)))return!1;Zs.subVectors(Ao,To),Js.subVectors(Eo,Ao),Nr.subVectors(To,Eo);let t=[0,-Zs.z,Zs.y,0,-Js.z,Js.y,0,-Nr.z,Nr.y,Zs.z,0,-Zs.x,Js.z,0,-Js.x,Nr.z,0,-Nr.x,-Zs.y,Zs.x,0,-Js.y,Js.x,0,-Nr.y,Nr.x,0];return dd(t,To,Ao,Eo,Oc)?(Fc.crossVectors(Zs,Js),t=[Fc.x,Fc.y,Fc.z],dd(t,To,Ao,Eo,Oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new G,new G,new G,new G,new G,new G,new G,new G],Li=new G,Uc=new $s,To=new G,Ao=new G,Eo=new G,Zs=new G,Js=new G,Nr=new G,Ba=new G,Oc=new G,Fc=new G,Ur=new G,dv=[1,0,0,0,1,0,0,0,1];function dd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ur.fromArray(n,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),h=t.dot(Ur),f=i.dot(Ur);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var rn=new G,kc=new Xe,pv=0,Qt=class extends ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qd,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.array)}};var qo=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yo=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mv=new $s,Ga=new G,pd=new G,Zo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(pd)),this.expandByPoint(Ga.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gv=0,_i=new Wt,md=new Xn,Ro=new G,oi=new $s,Ha=new $s,$i=new G,zc=new G,Bc=new G,nn=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qy(e)?Yo:qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(zc.addVectors(this.boundingBox.min,oi.min),Bc.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(zc),this.boundingBox.expandByPoint(Bc)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(zc.addVectors(oi.min,Ha.min),Bc.addVectors(oi.max,Ha.max),oi.expandByPoint(zc),oi.expandByPoint(Bc)):(oi.expandByPoint(Ha.min),oi.expandByPoint(Ha.max))}oi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$i.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)$i.fromBufferAttribute(a,h),l&&(Ro.fromBufferAttribute(e,h),$i.add(Ro)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new G,l[N]=new G;let f=new G,u=new G,d=new G,g=new Xe,c=new Xe,x=new Xe,m=new G,p=new G;function v(N,R,I){h[N]=h[R]=h[I]=1,f.fromBufferAttribute(i,N),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),g.fromBufferAttribute(r,N),c.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),u.sub(f),d.sub(f),c.sub(g),x.sub(g);let C=1/(c.x*x.y-x.x*c.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-c.y).multiplyScalar(C),p.copy(d).multiplyScalar(c.x).addScaledVector(u,-x.x).multiplyScalar(C),a[N].add(m),a[R].add(m),a[I].add(m),l[N].add(p),l[R].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,R=S.length;N<R;++N){let I=S[N],C=I.start,E=I.count;for(let D=C,k=Math.min(e.count,C+E);D<k;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new G,T=new G,M=new G,y=new G;function b(N){M.fromBufferAttribute(s,N),y.copy(M);let R=a[N];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),T.crossVectors(y,R);let C=T.dot(l[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,C)}for(let N=0,R=i.count;N<R;++N)h[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,h=new G,f=new G,u=new G;if(e)for(let d=0,g=e.count;d<g;d+=3){let c=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,c),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,c),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(f),l.add(f),h.add(f),i.setXYZ(c,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(a,l){let h=a.array,f=a.itemSize,u=a.normalized,d=new h.constructor(l.length*f),g=0,c=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?g=l[x]*a.data.stride+a.offset:g=l[x]*f;for(let p=0;p<f;p++)d[c++]=h[g++]}return new Qt(d,f,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let d=h[f],g=e(d,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let g=h[u];f.push(g.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,g=u.length;d<g;d++)f.push(u[d].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qd,this.updateRanges=[],this.version=0,this.uuid=Xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Z0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Xr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new G,Jo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?wu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.data.array)}},gd=new G,xv=new G,yv=new tt,Di=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gd.subVectors(i,t).cross(xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yv.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vv=0,rs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=ta,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lh,this.stencilZFail=lh,this.stencilZPass=lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Co,Va=new G,Io=new G,Po=new G,Lo=new Xe,Wa=new Xe,$g=new Wt,Gc=new G,Xa=new G,Hc=new G,J0=new Xe,xd=new Xe,K0=new Xe,Ot=class extends Xn{constructor(e=new Ct){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ja(t,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new Jo(i,3,0,!1)),Co.setAttribute("uv",new Jo(i,2,3,!1))}this.geometry=Co,this.material=e,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),$g.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Po.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Vc(Gc.set(-.5,-.5,0),Po,o,Io,s,r),Vc(Xa.set(.5,-.5,0),Po,o,Io,s,r),Vc(Hc.set(.5,.5,0),Po,o,Io,s,r),J0.set(0,0),xd.set(1,0),K0.set(1,1);let a=e.ray.intersectTriangle(Gc,Xa,Hc,!1,Va);if(a===null&&(Vc(Xa.set(-.5,.5,0),Po,o,Io,s,r),xd.set(0,1),a=e.ray.intersectTriangle(Gc,Hc,Xa,!1,Va),a===null))return;let l=e.ray.origin.distanceTo(Va);l<e.near||l>e.far||t.push({distance:l,point:Va.clone(),uv:Xo.getInterpolation(Va,Gc,Xa,Hc,J0,xd,K0,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vc(n,e,t,i,s,r){Lo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wa.x=r*Lo.x-s*Lo.y,Wa.y=s*Lo.x+r*Lo.y):Wa.copy(Lo),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4($g)}var ws=new G,yd=new G,Wc=new G,Xc=new G,Mh=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yd.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),Xc.copy(this.origin).sub(yd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=Xc.dot(this.direction),l=-Xc.dot(Wc),h=Xc.lengthSq(),f=Math.abs(1-o*o),u,d,g,c;if(f>0)if(u=o*l-a,d=o*a-l,c=r*f,u>=0)if(d>=-c)if(d<=c){let x=1/f;u*=x,d*=x,g=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+h;else d<=-c?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+h):d<=c?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yd).addScaledVector(Wc,d),g}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,f=a.z,u=e.x-o.x,d=e.y-o.y,g=e.z-o.z,c=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,_=Math.abs(l),T=Math.abs(h),M=Math.abs(f),y,b,N,R,I,C,E,D,k,z,O,H;if(_>=T&&_>=M?(N=l,C=u,k=c,H=p,l>=0?(y=h,b=f,R=d,I=g,E=x,D=m,z=v,O=S):(y=f,b=h,R=g,I=d,E=m,D=x,z=S,O=v)):T>=M?(N=h,C=d,k=x,H=v,h>=0?(y=f,b=l,R=g,I=u,E=m,D=c,z=S,O=p):(y=l,b=f,R=u,I=g,E=c,D=m,z=p,O=S)):(N=f,C=g,k=m,H=S,f>=0?(y=l,b=h,R=u,I=d,E=c,D=x,z=p,O=v):(y=h,b=l,R=d,I=u,E=x,D=c,z=v,O=p)),N===0)return null;let B=y/N,q=b/N,oe=1/N,pe=R-B*C,We=I-q*C,j=E-B*k,fe=D-q*k,ve=z-B*H,Fe=O-q*H,ae=ve*fe-Fe*j,He=pe*Fe-We*ve,Be=j*We-fe*pe;if(s){if(ae<0||He<0||Be<0)return null}else if((ae<0||He<0||Be<0)&&(ae>0||He>0||Be>0))return null;let Q=ae+He+Be;if(Q===0)return null;let de=oe*(ae*C+He*k+Be*H);return(Q>0?de<0:de>0)?null:this.at(de/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$0=new Wt,Or=new Mh,qc=new Zo,j0=new G,Yc=new G,Zc=new G,Jc=new G,Q0=new G,eg=new G,tg=new G,Kc=new Xe,$c=new Xe,jc=new Xe,vd=new Ut,Qc=new Ut,ng=new G,eh=new G,Qe=class extends Xn{constructor(e=new nn,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Qc.setScalar(0);for(let h=0,f=o.length;h<f;h++){let u=l[h];u!==0&&(vd.fromBufferAttribute(o[h],t),a?Qc.addScaledVector(vd,u):Qc.addScaledVector(vd.sub(i),u))}i.add(Qc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(qc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(qc,j0)===null||Or.origin.distanceToSquared(j0)>(e.far-e.near)**2))&&($0.copy(r).invert(),Or.copy(e.ray).applyMatrix4($0),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let c=0,x=d.length;c<x;c++){let m=d[c],p=o[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,T=S;_<T;_+=3){let M=a.getX(_),y=a.getX(_+1),b=a.getX(_+2);s=th(this,p,e,i,h,f,u,M,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let c=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let m=c,p=x;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=th(this,o,e,i,h,f,u,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let c=0,x=d.length;c<x;c++){let m=d[c],p=o[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,T=S;_<T;_+=3){let M=_,y=_+1,b=_+2;s=th(this,p,e,i,h,f,u,M,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let c=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let m=c,p=x;m<p;m+=3){let v=m,S=m+1,_=m+2;s=th(this,o,e,i,h,f,u,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _v(n,e,t,i,s,r,o,a){let l;if(e.side===qn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===sr,a),l===null)return null;eh.copy(a),eh.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(eh);return h<t.near||h>t.far?null:{distance:h,point:eh.clone(),object:n}}function th(n,e,t,i,s,r,o,a,l,h){n.getVertexAttribute("position",a,Yc),n.getVertexAttribute("position",l,Zc),n.getVertexAttribute("position",h,Jc);let f=_v(n,e,t,i,Yc,Zc,Jc,ng);if(f){let u=new G;Xo.getBarycoord(ng,Yc,Zc,Jc,u),s&&(n.getVertexAttribute("uv",a,Kc),n.getVertexAttribute("uv",l,$c),n.getVertexAttribute("uv",h,jc),f.uv=new Xe().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(jc,u.z)),r&&(n.getVertexAttribute("uv1",a,Kc),n.getVertexAttribute("uv1",l,$c),n.getVertexAttribute("uv1",h,jc),f.uv1=new Xe().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(jc,u.z)),o&&(n.getVertexAttribute("normal",a,Q0),n.getVertexAttribute("normal",l,eg),n.getVertexAttribute("normal",h,tg),f.normal=new G().addScaledVector(Q0,u.x).addScaledVector(eg,u.y).addScaledVector(tg,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new G,materialIndex:0};Xo.getNormal(Yc,Zc,Jc,d.normal),f.face=d,f.barycoord=u}return f}var wh=class extends On{constructor(e=null,t=1,i=1,s,r,o,a,l,h=Nt,f=Nt,u,d){super(null,o,a,l,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=new Zo,bv=new Xe(.5,.5),nh=new G,js=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],f=r[4],u=r[5],d=r[6],g=r[7],c=r[8],x=r[9],m=r[10],p=r[11],v=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(h-o,g-f,p-c,T-v).normalize(),s[1].setComponents(h+o,g+f,p+c,T+v).normalize(),s[2].setComponents(h+a,g+u,p+x,T+S).normalize(),s[3].setComponents(h-a,g-u,p-x,T-S).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(h-l,g-d,p-m,T-_).normalize();else if(s[4].setComponents(h-l,g-d,p-m,T-_).normalize(),t===bi)s[5].setComponents(h+l,g+d,p+m,T+_).normalize();else if(t===zo)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);let t=bv.distanceTo(e.center);return Fr.radius=.7071067811865476+t,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(nh.x=s.normal.x>0?e.max.x:e.min.x,nh.y=s.normal.y>0?e.max.y:e.min.y,nh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ig=new Wt,Th=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ig.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new js),i[s].setFromProjectionMatrix(ig,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qa=class extends On{constructor(e=[],t=Rs,i,s,r,o,a,l,h,f){super(e,t,i,s,r,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends On{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends On{constructor(e,t,i=Ni,s,r,o,a=Nt,l=Nt,h,f=ts,u=1){if(f!==ts&&f!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends Es{constructor(e,t=Ni,i=Rs,s,r,o=Nt,a=Nt,l,h=ts){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mt=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],f=[],u=[],d=0,g=0;c("z","y","x",-1,-1,i,t,e,o,r,0),c("z","y","x",1,-1,i,t,-e,o,r,1),c("x","z","y",1,1,e,i,t,s,o,2),c("x","z","y",1,-1,e,i,-t,s,o,3),c("x","y","z",1,-1,e,t,i,s,r,4),c("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(u,2));function c(x,m,p,v,S,_,T,M,y,b,N){let R=_/y,I=T/b,C=_/2,E=T/2,D=M/2,k=y+1,z=b+1,O=0,H=0,B=new G;for(let q=0;q<z;q++){let oe=q*I-E;for(let pe=0;pe<k;pe++){let We=pe*R-C;B[x]=We*v,B[m]=oe*S,B[p]=D,h.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=M>0?1:-1,f.push(B.x,B.y,B.z),u.push(pe/y),u.push(1-q/b),O+=1}}for(let q=0;q<b;q++)for(let oe=0;oe<y;oe++){let pe=d+oe+k*q,We=d+oe+k*(q+1),j=d+(oe+1)+k*(q+1),fe=d+(oe+1)+k*q;l.push(pe,We,fe),l.push(We,j,fe),H+=6}a.addGroup(g,H,N),g+=H,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var os=class n extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new G,f=new Xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let g=i+u/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],g=[],c=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(g,2));function v(){let _=new G,T=new G,M=0,y=(t-e)/i;for(let b=0;b<=r;b++){let N=[],R=b/r,I=R*(t-e)+e;for(let C=0;C<=s;C++){let E=C/s,D=E*l+a,k=Math.sin(D),z=Math.cos(D);T.x=I*k,T.y=-R*i+m,T.z=I*z,u.push(T.x,T.y,T.z),_.set(k,y,z).normalize(),d.push(_.x,_.y,_.z),g.push(E,1-R),N.push(c++)}x.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let R=x[N][b],I=x[N+1][b],C=x[N+1][b+1],E=x[N][b+1];(e>0||N!==0)&&(f.push(R,I,E),M+=3),(t>0||N!==r-1)&&(f.push(I,C,E),M+=3)}h.addGroup(p,M,0),p+=M}function S(_){let T=c,M=new Xe,y=new G,b=0,N=_===!0?e:t,R=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*R,0),d.push(0,R,0),g.push(.5,.5),c++;let I=c;for(let C=0;C<=s;C++){let D=C/s*l+a,k=Math.cos(D),z=Math.sin(D);y.x=N*z,y.y=m*R,y.z=N*k,u.push(y.x,y.y,y.z),d.push(0,R,0),M.x=k*.5+.5,M.y=z*.5*R+.5,g.push(M.x,M.y),c++}for(let C=0;C<s;C++){let E=T+C,D=I+C;_===!0?f.push(D,D+1,E):f.push(D+1,D,E),b+=3}h.addGroup(p,b,_===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class n extends Rt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nl=class n extends nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),f(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new G,_=new G,T=new G;for(let M=0;M<t.length;M+=3)g(t[M+0],S),g(t[M+1],_),g(t[M+2],T),l(S,_,T,v)}function l(v,S,_,T){let M=T+1,y=[];for(let b=0;b<=M;b++){y[b]=[];let N=v.clone().lerp(_,b/M),R=S.clone().lerp(_,b/M),I=M-b;for(let C=0;C<=I;C++)C===0&&b===M?y[b][C]=N:y[b][C]=N.clone().lerp(R,C/I)}for(let b=0;b<M;b++)for(let N=0;N<2*(M-b)-1;N++){let R=Math.floor(N/2);N%2===0?(d(y[b][R+1]),d(y[b+1][R]),d(y[b][R])):(d(y[b][R+1]),d(y[b+1][R+1]),d(y[b+1][R]))}}function h(v){let S=new G;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function f(){let v=new G;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(_,1-T)}c(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],T=o[v+4],M=Math.max(S,_,T),y=Math.min(S,_,T);M>.9&&y<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function g(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function c(){let v=new G,S=new G,_=new G,T=new G,M=new Xe,y=new Xe,b=new Xe;for(let N=0,R=0;N<r.length;N+=9,R+=6){v.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),M.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),T.copy(v).add(S).add(_).divideScalar(3);let I=m(T);x(M,R+0,v,I),x(y,R+2,S,I),x(b,R+4,_,I)}}function x(v,S,_,T){T<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var il=class n extends nl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ko=class n extends nl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_t=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,f=l+1,u=e/a,d=t/l,g=[],c=[],x=[],m=[];for(let p=0;p<f;p++){let v=p*d-o;for(let S=0;S<h;S++){let _=S*u-r;c.push(_,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+h*p,_=v+h*(p+1),T=v+1+h*(p+1),M=v+1+h*p;g.push(S,_,M),g.push(_,T,M)}this.setIndex(g),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},sl=class n extends nn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],f=[],u=e,d=(t-e)/s,g=new G,c=new Xe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;g.x=u*Math.cos(p),g.y=u*Math.sin(p),l.push(g.x,g.y,g.z),h.push(0,0,1),c.x=(g.x/t+1)/2,c.y=(g.y/t+1)/2,f.push(c.x,c.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,_=v+i+1,T=v+i+2,M=v+1;a.push(S,_,M),a.push(_,T,M)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var rl=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,f=[],u=new G,d=new G,g=[],c=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,_=o+S*a,T=e*Math.cos(_),M=Math.sqrt(e*e-T*T),y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=s+N*r;u.x=-M*Math.cos(R),u.y=T,u.z=M*Math.sin(R),c.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(N+y,1-S),v.push(h++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let S=f[p][v+1],_=f[p][v],T=f[p+1][v],M=f[p+1][v+1];(p!==0||o>0)&&g.push(S,_,M),(p!==i-1||l<Math.PI)&&g.push(_,T,M)}this.setIndex(g),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],f=[],u=[],d=new G,g=new G,c=new G;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let p=0;p<=s;p++){let v=p/s*r;g.x=(e+t*Math.cos(m))*Math.cos(v),g.y=(e+t*Math.cos(m))*Math.sin(v),g.z=t*Math.sin(m),h.push(g.x,g.y,g.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),c.subVectors(g,d).normalize(),f.push(c.x,c.y,c.z),u.push(p/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(p,v,_),l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(sg(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(sg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=qr(n[t]);for(let s in i)e[s]=i[s]}return e}function sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var jg={clone:qr,merge:Fn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ah=class extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ol=class extends rs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var al=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eh=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rh=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ih(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var er=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ch=class extends er{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Md:r=e,a=2*t-i;break;case wd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Md:o=e,l=2*i-t;break;case wd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,c=(i-t)/(s-t),x=c*c,m=x*c,p=-d*m+2*d*x-d*c,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*c+1,S=(-1-g)*m+(1.5+g)*x+.5*c,_=g*m-g*x;for(let T=0;T!==a;++T)r[T]=p*o[f+T]+v*o[h+T]+S*o[l+T]+_*o[u+T];return r}},Ih=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=(i-t)/(s-t),u=1-f;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*f;return r}},Ph=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lh=class extends er{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let c=(i-t)/(s-t),x=1-c;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[l+m]*c;return r}let d=a*2,g=e-1;for(let c=0;c!==a;++c){let x=o[h+c],m=o[l+c],p=g*d+c*2,v=u[p],S=u[p+1],_=e*d+c*2,T=f[_],M=f[_+1],y=Av(i,t,v,T,s);r[c]=Qg(y,x,S,M,m)}return r}};function Qg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Av(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Qg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Tv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ih(e.settings)&&(i.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case yh:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return ah;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ih(this.settings)&&(rg(this.settings.inTangents,e),rg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ih(this.settings)&&(og(this.settings.inTangents,e),og(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tv(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){Je("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ah,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,g=u+i;for(let c=0;c!==i;++c){let x=t[u+c];if(x!==t[d+c]||x!==t[g+c]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[u+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ih(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function og(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=yh;var tr=class extends li{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Dh.prototype.ValueTypeName="color";var Nh=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Nh.prototype.ValueTypeName="number";var Uh=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let f=h+a;h!==f;h+=4)is.slerpFlat(r,0,o,h-a,o,h,l);return r}},ll=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Uh(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends li{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=qa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Oh.prototype.ValueTypeName="vector";var ch={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ag(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ag(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ag(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let g=h[u],c=h[u+1];if(g.global&&(g.lastIndex=0),g.test(f))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ex=new Fh,$o=class{constructor(e){this.manager=e!==void 0?e:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new WeakMap,kh=class extends $o{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ch.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=No.get(o);u===void 0&&(u=[],No.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Bo("img");function l(){f(),t&&t(this);let u=No.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onLoad&&g.onLoad(this)}No.delete(this),r.manager.itemEnd(e)}function h(u){f(),s&&s(u),ch.remove(`image:${e}`);let d=No.get(this)||[];for(let g=0;g<d.length;g++){let c=d[g];c.onError&&c.onError(u)}No.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ch.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var cl=class extends $o{constructor(e){super(e)}load(e,t,i,s){let r=new On,o=new kh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},jo=class extends Xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Br=class extends jo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_d=new Wt,lg=new G,cg=new G,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lg.setFromMatrixPosition(e.matrixWorld),t.position.copy(lg),cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===zo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=new G,rh=new is,ji=new G,ul=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sh,rh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,rh,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(sh,rh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,rh,ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ks=new G,hg=new Xe,ug=new Xe,yn=class extends ul{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vh*2*Math.atan(Math.tan(Kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,hg,ug),t.subVectors(ug,hg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Td=class extends hl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends jo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fl=class extends ul{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ad=class extends hl{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new Ad}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Uo=-90,Oo=1,Qo=class extends Xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Uo,Oo,e,t);s.layers=this.layers,this.add(s);let r=new yn(Uo,Oo,e,t);r.layers=this.layers,this.add(r);let o=new yn(Uo,Oo,e,t);o.layers=this.layers,this.add(o);let a=new yn(Uo,Oo,e,t);a.layers=this.layers,this.add(a);let l=new yn(Uo,Oo,e,t);l.layers=this.layers,this.add(l);let h=new yn(Uo,Oo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,g),e.xr.enabled=c,i.texture.needsPMREMUpdate=!0}},zh=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var np="\\[\\]\\.:\\/",Ev=new RegExp("["+np+"]","g"),ip="[^"+np+"]",Rv="[^"+np.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",ip),Iv=/(WCOD+)?/.source.replace("WCOD",Rv),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ip),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ip),Dv=new RegExp("^"+Cv+Iv+Pv+Lv+"$"),Nv=["material","materials","bones","map"],oh=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ev,"")}static parseTrackName(e){let t=Dv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Nv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(oh.includes(i)||oh.includes(t.objectIndex)||oh.includes(s)||oh.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Ed;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a3=new Float32Array(1);var Rd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function sp(n,e,t,i){let s=Uv(i);switch(t){case Yd:return n*e;case Jd:return n*e/s.components*s.byteLength;case Wh:return n*e/s.components*s.byteLength;case or:return n*e*2/s.components*s.byteLength;case Xh:return n*e*2/s.components*s.byteLength;case Zd:return n*e*3/s.components*s.byteLength;case Oi:return n*e*4/s.components*s.byteLength;case qh:return n*e*4/s.components*s.byteLength;case xl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Kh:return Math.max(n,16)*Math.max(e,8)/4;case Yh:case Jh:return Math.max(n,8)*Math.max(e,8)/2;case $h:case jh:case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qh:case bl:case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xu:case yu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _u:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sl:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(n){switch(n){case Qn:case Vd:return{byteLength:1,components:1};case na:case Wd:case Ui:return{byteLength:2,components:1};case Hh:case Vh:return{byteLength:2,components:4};case Ni:case Gh:case ei:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sx(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hv(n){let e=new WeakMap;function t(l,h){let f=l.array,u=l.usage,d=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,u),l.onUploadCallback();let c;if(f instanceof Float32Array)c=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)c=n.HALF_FLOAT;else if(f instanceof Uint16Array)c=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)c=n.SHORT;else if(f instanceof Uint32Array)c=n.UNSIGNED_INT;else if(f instanceof Int32Array)c=n.INT;else if(f instanceof Int8Array)c=n.BYTE;else if(f instanceof Uint8Array)c=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)c=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:c,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,f){let u=h.array,d=h.updateRanges;if(n.bindBuffer(f,l),d.length===0)n.bufferSubData(f,0,u);else{d.sort(s);let g=0;for(let c=1;c<d.length;c++){let x=d[g],m=d[c];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++g,d[g]=m)}d.length=g+1;for(let c=0,x=d.length;c<x;c++){let m=d[c];n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,h),f.version=l.version}}return{get:r,remove:o,update:a}}var Vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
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
#endif`,Xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jv=`#ifdef USE_AOMAP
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
#endif`,Kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,jv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n_=`#ifdef USE_IRIDESCENCE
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
#endif`,i_=`#ifdef USE_BUMPMAP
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,d_=`vec3 transformedNormal = objectNormal;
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
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",v_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,__=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C_=`#ifdef USE_GRADIENTMAP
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
}`,I_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N_=`#ifdef USE_ANISOTROPY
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
#endif`,U_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z_=`PhysicalMaterial material;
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
#endif`,B_=`uniform sampler2D dfgLUT;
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
}`,G_=`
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,Q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`#ifdef USE_MORPHTARGETS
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
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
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
#endif`,fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eb=`float getShadowMask() {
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
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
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
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ob=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#ifdef USE_TRANSMISSION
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vb=`uniform sampler2D t2D;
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform float backgroundBlurriness;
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
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`#include <common>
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
}`,Jb=`#if DEPTH_PACKING == 3200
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
}`,Kb=`#define DISTANCE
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
}`,$b=`#define DISTANCE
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`uniform float scale;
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
}`,tS=`uniform vec3 diffuse;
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
}`,nS=`#include <common>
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
}`,iS=`uniform vec3 diffuse;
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
}`,sS=`#define LAMBERT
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
}`,rS=`#define LAMBERT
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
}`,oS=`#define MATCAP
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
}`,aS=`#define MATCAP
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
}`,lS=`#define NORMAL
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
}`,cS=`#define NORMAL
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
}`,hS=`#define PHONG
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
}`,uS=`#define PHONG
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
}`,fS=`#define STANDARD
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
}`,dS=`#define STANDARD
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
}`,pS=`#define TOON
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
}`,mS=`#define TOON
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
}`,gS=`uniform float size;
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
}`,xS=`uniform vec3 diffuse;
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
}`,yS=`#include <common>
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
}`,vS=`uniform vec3 color;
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
}`,_S=`uniform float rotation;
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
}`,bS=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Vv,alphahash_pars_fragment:Wv,alphamap_fragment:Xv,alphamap_pars_fragment:qv,alphatest_fragment:Yv,alphatest_pars_fragment:Zv,aomap_fragment:Jv,aomap_pars_fragment:Kv,batching_pars_vertex:$v,batching_vertex:jv,begin_vertex:Qv,beginnormal_vertex:e_,bsdfs:t_,iridescence_fragment:n_,bumpmap_pars_fragment:i_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:a_,color_fragment:l_,color_pars_fragment:c_,color_pars_vertex:h_,color_vertex:u_,common:f_,defaultnormal_vertex:d_,displacementmap_pars_vertex:p_,displacementmap_vertex:m_,emissivemap_fragment:g_,emissivemap_pars_fragment:x_,colorspace_fragment:y_,colorspace_pars_fragment:v_,envmap_fragment:__,envmap_common_pars_fragment:b_,envmap_pars_fragment:S_,envmap_pars_vertex:M_,envmap_physical_pars_fragment:N_,envmap_vertex:w_,fog_vertex:T_,fog_pars_vertex:A_,fog_fragment:E_,fog_pars_fragment:R_,gradientmap_pars_fragment:C_,lightmap_pars_fragment:I_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:L_,lights_pars_begin:D_,lights_toon_fragment:U_,lights_toon_pars_fragment:O_,lights_phong_fragment:F_,lights_phong_pars_fragment:k_,lights_physical_fragment:z_,lights_physical_pars_fragment:B_,lights_fragment_begin:G_,lights_fragment_maps:H_,lights_fragment_end:V_,lightprobes_pars_fragment:W_,logdepthbuf_fragment:X_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:$_,map_particle_pars_fragment:j_,metalnessmap_fragment:Q_,metalnessmap_pars_fragment:eb,morphinstance_vertex:tb,morphcolor_vertex:nb,morphnormal_vertex:ib,morphtarget_pars_vertex:sb,morphtarget_vertex:rb,normal_fragment_begin:ob,normal_fragment_maps:ab,normal_pars_fragment:lb,normal_pars_vertex:cb,normal_vertex:hb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:fb,clearcoat_normal_fragment_maps:db,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:xb,premultiplied_alpha_fragment:yb,project_vertex:vb,dithering_fragment:_b,dithering_pars_fragment:bb,roughnessmap_fragment:Sb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Tb,shadowmap_vertex:Ab,shadowmask_pars_fragment:Eb,skinbase_vertex:Rb,skinning_pars_vertex:Cb,skinning_vertex:Ib,skinnormal_vertex:Pb,specularmap_fragment:Lb,specularmap_pars_fragment:Db,tonemapping_fragment:Nb,tonemapping_pars_fragment:Ub,transmission_fragment:Ob,transmission_pars_fragment:Fb,uv_pars_fragment:kb,uv_pars_vertex:zb,uv_vertex:Bb,worldpos_vertex:Gb,background_vert:Hb,background_frag:Vb,backgroundCube_vert:Wb,backgroundCube_frag:Xb,cube_vert:qb,cube_frag:Yb,depth_vert:Zb,depth_frag:Jb,distance_vert:Kb,distance_frag:$b,equirect_vert:jb,equirect_frag:Qb,linedashed_vert:eS,linedashed_frag:tS,meshbasic_vert:nS,meshbasic_frag:iS,meshlambert_vert:sS,meshlambert_frag:rS,meshmatcap_vert:oS,meshmatcap_frag:aS,meshnormal_vert:lS,meshnormal_frag:cS,meshphong_vert:hS,meshphong_frag:uS,meshphysical_vert:fS,meshphysical_frag:dS,meshtoon_vert:pS,meshtoon_frag:mS,points_vert:gS,points_frag:xS,shadow_vert:yS,shadow_frag:vS,sprite_vert:_S,sprite_frag:bS},Al=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new as({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Hr});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===Cs&&(t.minFilter=wn),new Qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Eu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new Qe(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Rs||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ru(n,e,t){return new Al(n,{minFilter:Cs,generateMipmaps:e,type:Ui,colorSpace:Ya,depthBuffer:t})}function sa(n,e,t){return new as({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:qn,blending:Hr,depthTest:!1,depthWrite:!1})}function tx(n){return sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nx(n){return sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var SS=256,ix=256,MS=512,ap=class{constructor(e){this._cubeMapGenerator=new Eu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Mu(6/r),16),SS),a=Math.min(2*o,ix),l=2/a,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ru(o,!1,!1),i.texture.minFilter=wn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Rs||e.mapping===rr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Mu(s),ix),MS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wS(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},us={basic:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Fn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Fn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Fn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Fn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Fn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Fn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Fn([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Fn([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};us.physical={uniforms:Fn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Tu={r:0,b:0,g:0},TS=new Wt,Mx=new tt;Mx.set(-1,0,0,0,1,0,0,0,1);function AS(n,e,t,i,s,r){let o=new Ze(0),a=s===!0?0:1,l,h,f=null,u=0,d=null,g=new WeakMap,c=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Rs||y===rr||y===ml||y===gl)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=e.get(M)}return M}function m(T){let M=T.background,y=g.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(T,y));let b=T.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==b){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;c===null&&(c=new ap(n)),y.renderTarget=c.fromTexture(M,b,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function p(T){let M=!1,y=x(T);y===null?S(o,a):y&&y.isColor&&(S(y,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,M){let y=x(M);y&&y.isCubeTexture?(h===void 0&&(h=new Qe(new mt(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:qr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(TS.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Mx),h.material.toneMapped=ut.getTransfer(y.colorSpace)!==At,(f!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qe(new _t(2,2),new as({name:"BackgroundMaterial",uniforms:qr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(Tu,tp(n)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,M,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,c!==null&&(c.dispose(),c=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:p,addToRenderList:v,dispose:_}}function ES(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,C,E,D,k){let z=!1,O=u(I,D,E,C);r!==O&&(r=O,h(r.object)),z=g(I,D,E,k),z&&c(I,D,E,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(I,C,E,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function h(I){return n.bindVertexArray(I)}function f(I){return n.deleteVertexArray(I)}function u(I,C,E,D){let k=D.wireframe===!0,z=i[C.id];z===void 0&&(z={},i[C.id]=z);let O=I.isInstancedMesh===!0?I.id:0,H=z[O];H===void 0&&(H={},z[O]=H);let B=H[E.id];B===void 0&&(B={},H[E.id]=B);let q=B[k];return q===void 0&&(q=d(l()),B[k]=q),q}function d(I){let C=[],E=[],D=[];for(let k=0;k<t;k++)C[k]=0,E[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:D,object:I,attributes:{},index:null}}function g(I,C,E,D){let k=r.attributes,z=C.attributes,O=0,H=E.getAttributes();for(let B in H)if(H[B].location>=0){let oe=k[B],pe=z[B];if(pe===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function c(I,C,E,D){let k={},z=C.attributes,O=0,H=E.getAttributes();for(let B in H)if(H[B].location>=0){let oe=z[B];oe===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),k[B]=pe,O++}r.attributes=k,r.attributesNum=O,r.index=D}function x(){let I=r.newAttributes;for(let C=0,E=I.length;C<E;C++)I[C]=0}function m(I){p(I,0)}function p(I,C){let E=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;E[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),k[I]!==C&&(n.vertexAttribDivisor(I,C),k[I]=C)}function v(){let I=r.newAttributes,C=r.enabledAttributes;for(let E=0,D=C.length;E<D;E++)C[E]!==I[E]&&(n.disableVertexAttribArray(E),C[E]=0)}function S(I,C,E,D,k,z,O){O===!0?n.vertexAttribIPointer(I,C,E,k,z):n.vertexAttribPointer(I,C,E,D,k,z)}function _(I,C,E,D){x();let k=D.attributes,z=E.getAttributes(),O=C.defaultAttributeValues;for(let H in z){let B=z[H];if(B.location>=0){let q=k[H];if(q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let oe=q.normalized,pe=q.itemSize,We=e.get(q);if(We===void 0)continue;let j=We.buffer,fe=We.type,ve=We.bytesPerElement,Fe=fe===n.INT||fe===n.UNSIGNED_INT||q.gpuType===Gh;if(q.isInterleavedBufferAttribute){let ae=q.data,He=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Be=q.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q,ae.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Q=0;Q<B.locationSize;Q++)S(B.location+Q,pe/B.locationSize,fe,oe,He*ve,(Be+pe/B.locationSize*Q)*ve,Fe)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<B.locationSize;ae++)p(B.location+ae,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<B.locationSize;ae++)m(B.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<B.locationSize;ae++)S(B.location+ae,pe/B.locationSize,fe,oe,pe*ve,pe/B.locationSize*ae*ve,Fe)}}else if(O!==void 0){let oe=O[H];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(B.location,oe);break;case 3:n.vertexAttrib3fv(B.location,oe);break;case 4:n.vertexAttrib4fv(B.location,oe);break;default:n.vertexAttrib1fv(B.location,oe)}}}}v()}function T(){N();for(let I in i){let C=i[I];for(let E in C){let D=C[E];for(let k in D){let z=D[k];for(let O in z)f(z[O].object),delete z[O];delete D[k]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let C=i[I.id];for(let E in C){let D=C[E];for(let k in D){let z=D[k];for(let O in z)f(z[O].object),delete z[O];delete D[k]}}delete i[I.id]}function y(I){for(let C in i){let E=i[C];for(let D in E){let k=E[D];if(k[I.id]===void 0)continue;let z=k[I.id];for(let O in z)f(z[O].object),delete z[O];delete k[I.id]}}}function b(I){for(let C in i){let E=i[C],D=I.isInstancedMesh===!0?I.id:0,k=E[D];if(k!==void 0){for(let z in k){let O=k[z];for(let H in O)f(O[H].object),delete O[H];delete k[z]}delete E[D],Object.keys(E).length===0&&delete i[C]}}}function N(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function RS(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function CS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Oi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==ei&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(je("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),c=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:c,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:M}}function IS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,g){let c=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||c===null||c.length===0||r&&!m)r?f(null):h();else{let v=r?0:i,S=v*4,_=p.clippingState||null;l.value=_,_=f(c,d,S,g);for(let T=0;T!==S;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,g,c){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,c!==!0||m===null){let p=g+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=g;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var sx=256,PS=3,LS=20,wx=256,Tx=16,DS=3,NS=new G,US=new Ze,Cu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=NS}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,c=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(US));let m=new Qo(i,s,f);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=c,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sx,Mu(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===rr?this._setSize(e.image.length===0?sx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ru(e,!1,!1),i=Math.log2(e)-PS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ru(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=OS(),this._integrationMaterial=FS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-DS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function OS(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wx}u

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
	`)}function FS(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tx}},`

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
	`)}function kS(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LS}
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
	`)}function zS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ml||g===gl)if(e.has(d)){let c=e.get(d).texture;return a(c,d.mapping)}else{let c=d.image;if(c&&c.height>0){let x=new Al(c.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,c=g===ml||g===gl,x=g===Rs||g===rr;if(c||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Cu(n)),m=c?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return c&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Cu(n)),m=c?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function a(d,g){return g===ml?d.mapping=Rs:g===gl&&(d.mapping=rr),d}function l(d){let g=0,c=6;for(let x=0;x<c;x++)d[x]!==void 0&&g++;return g===c}function h(d){let g=d.target;g.removeEventListener("dispose",h);let c=e.get(g);c!==void 0&&(e.delete(g),c.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let c=t.get(g);c!==void 0&&(t.delete(g),c.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function BS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function GS(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(c=>delete s[c]);function a(c){l(c.target)}function l(c){c.index!==null&&e.remove(c.index);for(let m in c.attributes)e.remove(c.attributes[m]);c.removeEventListener("dispose",a),delete s[c.id],o.unregister(c);let x=r.get(c);x&&(e.remove(x),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function h(c,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(c){let x=c.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function u(c){let x=c.index,m=c.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Yo:qo,_=new S(Math.ceil(v/3)*6,1),T=_.array;if(x!==null){let y=x.array;p=x.version;for(let b=0,N=0;b<v;b+=3){let R=y[b+0],I=y[b+1],C=y[b+2];T[N++]=R,T[N++]=I,T[N++]=I,T[N++]=C,T[N++]=C,T[N++]=R}}else{p=m.version;for(let y=0,b=0;y<v;y+=3){let N=y+0,R=y+1,I=y+2;T[b++]=N,T[b++]=R,T[b++]=R,T[b++]=I,T[b++]=I,T[b++]=N}}_.version=p;let M=r.get(c);M&&e.remove(M),r.set(c,_)}function d(c){let x=r.get(c);if(x){let m=c.index;m!==null&&x.version<m.version&&u(c)}else u(c);return r.get(c)}function g(){for(let c in s){let x=s[c].deref();x!==void 0&&l(x)}}return{get:h,update:f,getWireframeAttribute:d,dispose:g}}function HS(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function h(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),t.update(d,i,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let x=0;for(let m=0;m<g;m++)x+=d[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function VS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function WS(n,e,t){let i=new WeakMap,s=new Ut;function r(o,a,l){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,c=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;g===!0&&(S=1),c===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*T*4*u),y=new Ka(M,_,T,u);y.type=ei,y.needsUpdate=!0;let b=S*4;for(let R=0;R<u;R++){let I=m[R],C=p[R],E=v[R],D=_*T*4*R;for(let k=0;k<I.count;k++){let z=k*b;g===!0&&(s.fromBufferAttribute(I,k),M[D+z+0]=s.x,M[D+z+1]=s.y,M[D+z+2]=s.z,M[D+z+3]=0),c===!0&&(s.fromBufferAttribute(C,k),M[D+z+4]=s.x,M[D+z+5]=s.y,M[D+z+6]=s.z,M[D+z+7]=0),x===!0&&(s.fromBufferAttribute(E,k),M[D+z+8]=s.x,M[D+z+9]=s.y,M[D+z+10]=s.z,M[D+z+11]=E.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new Xe(_,T)},i.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<h.length;x++)g+=h[x];let c=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",c),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function XS(n,e,t,i,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return d}function a(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var qS={[Nd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Fd]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function YS(n,e,t,i,s,r){let o=new ai(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,f=new nn;f.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new Ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(f,u),g=new fl(-1,1,1,-1,0,1),c=null,x=null,m=!1,p,v=null,S=[],_=!1,T=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let b=0;b<S.length;b++){let N=S[b];N.setSize&&N.setSize(M,y)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let y=o.width,b=o.height;S.length>0&&a===null&&(a=new ai(y,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new ai(y,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(R=>R.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&h===null&&(h=new Es(y,b),r===!0&&(h.format=cs,h.type=Wr)),o.dispose(),o.depthTexture=N?h:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let R=0;R<S.length;R++){let I=S[R];I.setSize&&I.setSize(y,b),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(M,y){if(m||M.toneMapping===ls&&S.length===0)return!1;if(v=y,y!==null){let b=y.width,N=y.height;(o.width!==b||o.height!==N)&&this.setSize(b,N)}return _===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=ls,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=p,m=!0;let y=performance.now(),b=(y-T)/1e3;T=y;let N=o,R=a;for(let I=0;I<S.length;I++){let C=S[I];C.enabled!==!1&&(C.render(M,R,N,b),C.needsSwap!==!1&&(N=R,R=R===a?l:a))}if(c!==M.outputColorSpace||x!==M.toneMapping){c=M.outputColorSpace,x=M.toneMapping,u.defines={},ut.getTransfer(c)===At&&(u.defines.SRGB_TRANSFER="");let I=qS[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(v),M.render(d,g),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var Ax=new On,Ex=new Es(1,1),Rx=new el(1),Cx=new Ka,Ix=new Sh,Px=new Qa,rx=[],ox=[],ax=new Float32Array(16),lx=new Float32Array(9),cx=new Float32Array(4);function ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rx[s];if(r===void 0&&(r=new Float32Array(s),rx[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pu(n,e){let t=ox[e];t===void 0&&(t=new Int32Array(e),ox[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function JS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function KS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function $S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function jS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;cx.set(i),n.uniformMatrix2fv(this.addr,!1,cx),dn(t,i)}}function QS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;lx.set(i),n.uniformMatrix3fv(this.addr,!1,lx),dn(t,i)}}function eM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;ax.set(i),n.uniformMatrix4fv(this.addr,!1,ax),dn(t,i)}}function tM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function rM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Lu(n){return n.version===0&&(n.compareFunction=jd,n.needsUpdate=!0),n}function cM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lu(Ex):r=Ax,t.setTexture2D(e||r,s)}function hM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ix,s)}function uM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lu(Rx):r=Px,t.setTextureCube(e||r,s)}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cx,s)}function dM(n){switch(n){case 5126:return ZS;case 35664:return JS;case 35665:return KS;case 35666:return $S;case 35674:return jS;case 35675:return QS;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return oM;case 36295:return aM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return fM}}function pM(n,e){n.uniform1fv(this.addr,e)}function mM(n,e){let t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function gM(n,e){let t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function xM(n,e){let t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function yM(n,e){let t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vM(n,e){let t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _M(n,e){let t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bM(n,e){n.uniform1iv(this.addr,e)}function SM(n,e){n.uniform2iv(this.addr,e)}function MM(n,e){n.uniform3iv(this.addr,e)}function wM(n,e){n.uniform4iv(this.addr,e)}function TM(n,e){n.uniform1uiv(this.addr,e)}function AM(n,e){n.uniform2uiv(this.addr,e)}function EM(n,e){n.uniform3uiv(this.addr,e)}function RM(n,e){n.uniform4uiv(this.addr,e)}function CM(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Lu(Ex):o=Ax;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function IM(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ix,r[o])}function PM(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Lu(Rx):o=Px;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function LM(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cx,r[o])}function DM(n){switch(n){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return xM;case 35674:return yM;case 35675:return vM;case 35676:return _M;case 5124:case 35670:return bM;case 35667:case 35671:return SM;case 35668:case 35672:return MM;case 35669:case 35673:return wM;case 5125:return TM;case 36294:return AM;case 36295:return EM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return LM}}var lp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dM(t.type)}},cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DM(t.type)}},hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;function hx(n,e){n.seq.push(e),n.map[e.id]=e}function NM(n,e,t){let i=n.name,s=i.length;for(rp.lastIndex=0;;){let r=rp.exec(i),o=rp.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){hx(t,h===void 0?new lp(a,n,e):new cp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new hp(a),hx(t,u)),t=u}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);NM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ux(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var UM=37297,OM=0;function FM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var fx=new tt;function kM(n){ut._getMatrix(fx,ut.workingColorSpace,n);let e=`mat3( ${fx.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+FM(n.getShaderSource(e),a)}else return r}function zM(n,e){let t=kM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BM={[Nd]:"Linear",[Ud]:"Reinhard",[Od]:"Cineon",[Fd]:"ACESFilmic",[zd]:"AgX",[Bd]:"Neutral",[kd]:"Custom"};function GM(n,e){let t=BM[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new G;function HM(){ut.getLuminanceCoefficients(Au);let n=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function WM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function XM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Tl(n){return n!==""}function px(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(n){return n.replace(qM,YM)}function YM(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}var ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(n){return n.replace(ZM,JM)}function JM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var KM={[dl]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function $M(n){return KM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jM={[rr]:"ENVMAP_MODE_REFRACTION"};function QM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e2={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Dg]:"ENVMAP_BLENDING_MIX",[Ng]:"ENVMAP_BLENDING_ADD"};function t2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":e2[n.combine]||"ENVMAP_BLENDING_NONE"}function n2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$M(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=QM(t),u=t2(t),d=VM(t),g=WM(r),c=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tl).join(`
`),m.length>0&&(m+=`
`)):(x=[xx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),m=[xx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?ot.tonemapping_pars_fragment:"",t.toneMapping!==ls?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),HM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),o=up(o),o=px(o,t),o=mx(o,t),a=up(a),a=px(a,t),a=mx(a,t),o=gx(o),a=gx(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+o,S=p+m+a,_=ux(s,s.VERTEX_SHADER,v),T=ux(s,s.FRAGMENT_SHADER,S);s.attachShader(c,_),s.attachShader(c,T),t.index0AttributeName!==void 0?s.bindAttribLocation(c,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(c,0,"position"),s.linkProgram(c);function M(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(c)||"",C=s.getShaderInfoLog(_)||"",E=s.getShaderInfoLog(T)||"",D=I.trim(),k=C.trim(),z=E.trim(),O=!0,H=!0;if(s.getProgramParameter(c,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,c,_,T);else{let B=dx(s,_,"vertex"),q=dx(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(c,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+B+`
`+q)}else D!==""?je("WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(H=!1);H&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:k,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(_),s.deleteShader(T),y=new ia(s,c),b=XM(s,c)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(c,UM)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(c),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=c,this.vertexShader=_,this.fragmentShader=T,this}var i2=0,fp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dp(e),t.set(e,i)),i}},dp=class{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}};function s2(n){return n===or||n===bl||n===Sl}function r2(n,e,t,i,s,r){let o=new $a,a=new fp,l=new Set,h=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function c(y,b,N,R,I,C){let E=R.fog,D=I.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||k,z),H=d[y.type],B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,oe=q!==void 0?q.length:0,pe=0;D.morphAttributes.position!==void 0&&(pe=1),D.morphAttributes.normal!==void 0&&(pe=2),D.morphAttributes.color!==void 0&&(pe=3);let We,j,fe,ve;if(H){let Te=us[H];We=Te.vertexShader,j=Te.fragmentShader}else{We=y.vertexShader,j=y.fragmentShader;let Te=a.getVertexShaderStage(y),st=a.getFragmentShaderStage(y);a.update(y,Te,st),fe=Te.id,ve=st.id}let Fe=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,Q=!!y.map,de=!!y.matcap,Ie=!!O,le=Ie&&O.isPMREMTexture===!0,Le=!!y.aoMap,Ge=!!y.lightMap,pt=!!y.bumpMap&&y.wireframe===!1,qe=!!y.normalMap,cn=!!y.displacementMap,en=!!y.emissiveMap,bn=!!y.metalnessMap,Jn=!!y.roughnessMap,Y=y.anisotropy>0,L=y.clearcoat>0,me=y.diffuseRoughness>0,ye=y.dispersion>0,Se=y.retroreflectivity>0,ee=y.iridescence>0,Ye=y.sheen>0,Ee=y.transmission>0,Pe=Y&&!!y.anisotropyMap,P=L&&!!y.clearcoatMap,w=L&&!!y.clearcoatNormalMap,V=L&&!!y.clearcoatRoughnessMap,ie=me&&!!y.diffuseRoughnessMap,te=ee&&!!y.iridescenceMap,ce=ee&&!!y.iridescenceThicknessMap,ne=Ye&&!!y.sheenColorMap,J=Ye&&!!y.sheenRoughnessMap,K=!!y.specularMap,ge=!!y.specularColorMap,Ne=!!y.specularIntensityMap,U=Ee&&!!y.transmissionMap,$=Ee&&!!y.thicknessMap,se=!!y.gradientMap,ue=!!y.alphaMap,Me=y.alphaTest>0,we=!!y.alphaHash,Ke=!!y.extensions,re=ls;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(re=n.toneMapping);let it=le?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ze={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:We,fragmentShader:j,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:de,envMap:Ie,envMapMode:Ie&&O.mapping,envMapPMREM:le,envMapMaxLod:le?it.length-1:null,envMapSize:le?it[0].width:null,aoMap:Le,lightMap:Ge,bumpMap:pt,normalMap:qe,displacementMap:cn,emissiveMap:en,normalMapObjectSpace:qe&&y.normalMapType===Fg,normalMapTangentSpace:qe&&y.normalMapType===Ml,packedNormalMap:qe&&y.normalMapType===Ml&&s2(y.normalMap.format),metalnessMap:bn,roughnessMap:Jn,anisotropy:Y,anisotropyMap:Pe,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:me,diffuseRoughnessMap:ie,dispersion:ye,retroreflection:Se,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ye,sheenColorMap:ne,sheenRoughnessMap:J,specularMap:K,specularColorMap:ge,specularIntensityMap:Ne,transmission:Ee,transmissionMap:U,thicknessMap:$,gradientMap:se,opaque:y.transparent===!1&&y.blending===ta&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:we,combine:y.combine,mapUv:Q&&g(y.map.channel),aoMapUv:Le&&g(y.aoMap.channel),lightMapUv:Ge&&g(y.lightMap.channel),bumpMapUv:pt&&g(y.bumpMap.channel),normalMapUv:qe&&g(y.normalMap.channel),displacementMapUv:cn&&g(y.displacementMap.channel),emissiveMapUv:en&&g(y.emissiveMap.channel),metalnessMapUv:bn&&g(y.metalnessMap.channel),roughnessMapUv:Jn&&g(y.roughnessMap.channel),anisotropyMapUv:Pe&&g(y.anisotropyMap.channel),clearcoatMapUv:P&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(y.sheenRoughnessMap.channel),specularMapUv:K&&g(y.specularMap.channel),specularColorMapUv:ge&&g(y.specularColorMap.channel),specularIntensityMapUv:Ne&&g(y.specularIntensityMap.channel),transmissionMapUv:U&&g(y.transmissionMap.channel),thicknessMapUv:$&&g(y.thicknessMap.channel),alphaMapUv:ue&&g(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(qe||Y),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Q||ue),fog:!!E,useFog:y.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&qe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)b.push(N),b.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=d[y.type],N;if(b){let R=us[b];N=jg.clone(R.uniforms)}else N=y.uniforms;return N}function S(y,b){let N=f.get(b);return N!==void 0?++N.usedTimes:(N=new n2(n,b,y,s),h.push(N),f.set(b,N)),N}function _(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),f.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function M(){a.dispose()}return{getParameters:c,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:M}}function o2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function a2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,c,x,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:g,material:c,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=g,v.material=c,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,g,c,x,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(d,g,c,x,m,p);c.transmission>0?i.push(S):c.transparent===!0?s.push(S):t.push(S)}function h(d,g,c,x,m,p){let v=a(d,g,c,x,m,p);c.transmission>0?i.unshift(v):c.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,g){t.length>1&&t.sort(d||a2),i.length>1&&i.sort(g||yx),s.length>1&&s.sort(g||yx)}function u(){for(let d=e,g=n.length;d<g;d++){let c=n[d];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:f}}function l2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vx,n.set(i,[o])):s>=r.length?(o=new vx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function c2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function h2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u2=0;function f2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d2(n){let e=new c2,t=h2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Wt,o=new Wt;function a(h){let f=0,u=0,d=0,g=0,c=0,x=0,m=0,p=0,v=0,S=0,_=0,T=0,M=0,y=0,b=0,N=0;h.sort(f2);for(let I=0,C=h.length;I<C;I++){let E=h[I],D=E.color,k=E.intensity,z=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===or?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=D.r*k,u+=D.g*k,d+=D.b*k;else if(E.isSunLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[c]=q,i.sunShadowMap[c]=O;let oe=B.getViewportCount();for(let pe=0;pe<oe;pe++)i.sunShadowMatrix[x+pe]=B.getMatrix(pe),i.sunShadowCascade[x+pe]=B._cascadeData[pe];x+=oe,c++}i.sun[g]=H,g++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=E.shadow.matrix,T++}i.directional[m]=H,m++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(D).multiplyScalar(k),H.distance=z,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[v]=H;let B=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,B.updateMatrices(E),E.castShadow&&N++),i.spotLightMatrix[v]=B.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=O,y++}v++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(D).multiplyScalar(k),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[S]=H,S++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let B=E.shadow,q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=E.shadow.matrix,M++}i.point[p]=H,p++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(k),H.groundColor.copy(E.groundColor).multiplyScalar(k),i.hemi[_]=H,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==c||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=_,i.sunShadow.length=c,i.sunShadowMap.length=c,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,R.sunLength=g,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=c,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=b,i.version=u2++)}function l(h,f){let u=0,d=0,g=0,c=0,x=0,m=0,p=f.matrixWorldInverse;for(let v=0,S=h.length;v<S;v++){let _=h[v];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(_.isSpotLight){let T=i.spot[c];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),c++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),g++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function _x(n){let e=new d2(n),t=[],i=[],s=[];function r(u){f.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function p2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _x(n),e.set(s,[a])):r>=o.length?(a=new _x(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var m2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g2=`uniform sampler2D shadow_pass;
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
}`,x2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],y2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],bx=new Wt,wl=new G,op=new G;function v2(n,e,t){let i=new js,s=new Xe,r=new Xe,o=new Ut,a=new Eh,l=new Rh,h={},f=t.maxTextureSize,u={[sr]:qn,[qn]:sr,[Yt]:Yt},d=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:m2,fragmentShader:g2}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let c=new nn;c.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(c,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(M,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===pg&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dl);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Hr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=p!==this.type;E&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){let z=M[D],O=z.shadow;if(O===void 0){je("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||E===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ea){if(z.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ai(s.x,s.y,{format:or,type:Ui,minFilter:wn,magFilter:wn,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Es(s.x,s.y,ei),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt}else z.isPointLight?(O.map=new Al(s.x),O.map.depthTexture=new el(s.x,Ni)):(O.map=new ai(s.x,s.y),O.map.depthTexture=new Es(s.x,s.y,Ni)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=ts,this.type===dl?(O.map.depthTexture.compareFunction=B?$d:Kd,O.map.depthTexture.minFilter=wn,O.map.depthTexture.magFilter=wn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,b);let oe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let pe=0;pe<q;pe++){let We=O.getCamera(pe);if(z.isPointLight){let j=O.camera,fe=O.matrix,ve=z.distance||j.far;ve!==j.far&&(j.far=ve,j.updateProjectionMatrix()),wl.setFromMatrixPosition(z.matrixWorld),j.position.copy(wl),op.copy(j.position),op.add(x2[pe]),j.up.copy(y2[pe]),j.lookAt(op),j.updateMatrixWorld(),fe.makeTranslation(-wl.x,-wl.y,-wl.z),bx.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bx,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(O.map),n.clear());let j=O.getViewport(pe);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),C.viewport(o)}i=O.getFrustum(pe),_(y,b,We,z,oe,this.type)}O.isPointLightShadow!==!0&&this.type===ea&&v(O,b),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(N,R,I)};function v(M,y){let b=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new ai(s.x,s.y,{format:or,type:Ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(y,null,b,d,x,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(y,null,b,g,x,null)}function S(M,y,b,N){let R=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=R.uuid,E=y.uuid,D=h[C];D===void 0&&(D={},h[C]=D);let k=D[E];k===void 0&&(k=R.clone(),D[E]=k,y.addEventListener("dispose",T)),R=k}if(R.visible=y.visible,R.wireframe=y.wireframe,N===ea?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=n.properties.get(R);C.light=b}return R}function _(M,y,b,N,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===ea)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let D=e.update(M),k=M.material;if(Array.isArray(k)){let z=D.groups;for(let O=0,H=z.length;O<H;O++){let B=z[O],q=k[B.materialIndex];if(q&&q.visible){let oe=S(M,q,N,I);M.onBeforeShadow(n,M,y,b,D,oe,B),n.renderBufferDirect(b,null,D,oe,M,B),M.onAfterShadow(n,M,y,b,D,oe,B)}}}else if(k.visible){let z=S(M,k,N,I);M.onBeforeShadow(n,M,y,b,D,z,null),n.renderBufferDirect(b,null,D,z,M,null),M.onAfterShadow(n,M,y,b,D,z,null)}}let E=M.children;for(let D=0,k=E.length;D<k;D++)_(E[D],y,b,N,R,I)}function T(M){M.target.removeEventListener("dispose",T);for(let b in h){let N=h[b],R=M.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function _2(n,e){function t(){let U=!1,$=new Ut,se=null,ue=new Ut(0,0,0,0);return{setMask:function(Me){se!==Me&&!U&&(n.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){U=Me},setClear:function(Me,we,Ke,re,it){it===!0&&(Me*=re,we*=re,Ke*=re),$.set(Me,we,Ke,re),ue.equals($)===!1&&(n.clearColor(Me,we,Ke,re),ue.copy($))},reset:function(){U=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let U=!1,$=!1,se=null,ue=null,Me=null;return{setReversed:function(we){if($!==we){let Ke=e.get("EXT_clip_control");we?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),$=we;let re=Me;Me=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(we){we?ae(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(we){se!==we&&!U&&(n.depthMask(we),se=we)},setFunc:function(we){if($&&(we=Yg[we]),ue!==we){switch(we){case hh:n.depthFunc(n.NEVER);break;case uh:n.depthFunc(n.ALWAYS);break;case fh:n.depthFunc(n.LESS);break;case ko:n.depthFunc(n.LEQUAL);break;case dh:n.depthFunc(n.EQUAL);break;case ph:n.depthFunc(n.GEQUAL);break;case mh:n.depthFunc(n.GREATER);break;case gh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=we}},setLocked:function(we){U=we},setClear:function(we){Me!==we&&(Me=we,$&&(we=1-we),n.clearDepth(we))},reset:function(){U=!1,se=null,ue=null,Me=null,$=!1}}}function s(){let U=!1,$=null,se=null,ue=null,Me=null,we=null,Ke=null,re=null,it=null;return{setTest:function(ze){U||(ze?ae(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(ze){$!==ze&&!U&&(n.stencilMask(ze),$=ze)},setFunc:function(ze,Te,st){(se!==ze||ue!==Te||Me!==st)&&(n.stencilFunc(ze,Te,st),se=ze,ue=Te,Me=st)},setOp:function(ze,Te,st){(we!==ze||Ke!==Te||re!==st)&&(n.stencilOp(ze,Te,st),we=ze,Ke=Te,re=st)},setLocked:function(ze){U=ze},setClear:function(ze){it!==ze&&(n.clearStencil(ze),it=ze)},reset:function(){U=!1,$=null,se=null,ue=null,Me=null,we=null,Ke=null,re=null,it=null}}}let r=new t,o=new i,a=new s,l={},h=new WeakMap,f={},u={},d={},g=new WeakMap,c=[],x=null,m=!1,p=null,v=null,S=null,_=null,T=null,M=null,y=null,b=new Ze(0,0,0),N=0,R=!1,I=null,C=null,E=null,D=null,k=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=H>=2);let q=null,oe={},pe=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),j=new Ut().fromArray(pe),fe=new Ut().fromArray(We);function ve(U,$,se,ue){let Me=new Uint8Array(4),we=n.createTexture();n.bindTexture(U,we),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<se;Ke++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D($+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return we}let Fe={};Fe[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(ko),qe(!1),cn(Cd),ae(n.CULL_FACE),Ge(Hr);function ae(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function He(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function Be(U,$){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[U]===$?!1:(n.bindFramebuffer(U,$),d[U]=$,!0)}function Q(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function de(U,$){let se=c,ue=!1;if(U){se=g.get($),se===void 0&&(se=[],g.set($,se));let Me=U.textures;if(se.length!==Me.length||se[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ke=Me.length;we<Ke;we++)se[we]=n.COLOR_ATTACHMENT0+we;se.length=Me.length,ue=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ue=!0);ue&&n.drawBuffers(se)}function Ie(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let le={[Vr]:n.FUNC_ADD,[gg]:n.FUNC_SUBTRACT,[xg]:n.FUNC_REVERSE_SUBTRACT};le[yg]=n.MIN,le[vg]=n.MAX;let Le={[_g]:n.ZERO,[bg]:n.ONE,[Sg]:n.SRC_COLOR,[Ld]:n.SRC_ALPHA,[Rg]:n.SRC_ALPHA_SATURATE,[Ag]:n.DST_COLOR,[wg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[Dd]:n.ONE_MINUS_SRC_ALPHA,[Eg]:n.ONE_MINUS_DST_COLOR,[Tg]:n.ONE_MINUS_DST_ALPHA,[Cg]:n.CONSTANT_COLOR,[Ig]:n.ONE_MINUS_CONSTANT_COLOR,[Pg]:n.CONSTANT_ALPHA,[Lg]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(U,$,se,ue,Me,we,Ke,re,it,ze){if(U===Hr){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(ae(n.BLEND),m=!0),U!==mg){if(U!==p||ze!==R){if((v!==Vr||T!==Vr)&&(n.blendEquation(n.FUNC_ADD),v=Vr,T=Vr),ze)switch(U){case ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gt:n.blendFunc(n.ONE,n.ONE);break;case Id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",U);break}else switch(U){case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Id:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",U);break}S=null,_=null,M=null,y=null,b.set(0,0,0),N=0,p=U,R=ze}return}Me=Me||$,we=we||se,Ke=Ke||ue,($!==v||Me!==T)&&(n.blendEquationSeparate(le[$],le[Me]),v=$,T=Me),(se!==S||ue!==_||we!==M||Ke!==y)&&(n.blendFuncSeparate(Le[se],Le[ue],Le[we],Le[Ke]),S=se,_=ue,M=we,y=Ke),(re.equals(b)===!1||it!==N)&&(n.blendColor(re.r,re.g,re.b,it),b.copy(re),N=it),p=U,R=!1}function pt(U,$){U.side===Yt?He(n.CULL_FACE):ae(n.CULL_FACE);let se=U.side===qn;$&&(se=!se),qe(se),U.blending===ta&&U.transparent===!1?Ge(Hr):Ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;a.setTest(ue),ue&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function cn(U){U!==fg?(ae(n.CULL_FACE),U!==C&&(U===Cd?n.cullFace(n.BACK):U===dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),C=U}function en(U){U!==E&&(O&&n.lineWidth(U),E=U)}function bn(U,$,se){U?(ae(n.POLYGON_OFFSET_FILL),(D!==$||k!==se)&&(D=$,k=se,o.getReversed()&&($=-$,se=-se),n.polygonOffset($,se))):He(n.POLYGON_OFFSET_FILL)}function Jn(U){U?ae(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Y(U){U===void 0&&(U=n.TEXTURE0+z-1),q!==U&&(n.activeTexture(U),q=U)}function L(U,$,se){se===void 0&&(q===null?se=n.TEXTURE0+z-1:se=q);let ue=oe[se];ue===void 0&&(ue={type:void 0,texture:void 0},oe[se]=ue),(ue.type!==U||ue.texture!==$)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(U,$||Fe[U]),ue.type=U,ue.texture=$)}function me(){let U=oe[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function ee(){try{n.texSubImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function Ye(){try{n.texSubImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function Ee(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function w(){try{n.texStorage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function ie(){try{n.texImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function te(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ce(U,$){u[U]!==$&&(n.pixelStorei(U,$),u[U]=$)}function ne(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function J(U){fe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function K(U,$){let se=h.get($);se===void 0&&(se=new WeakMap,h.set($,se));let ue=se.get(U);ue===void 0&&(ue=n.getUniformBlockIndex($,U.name),n.uniformBlockBinding($,ue,ue),se.set(U,ue))}function ge(U,$,se){let Me=h.get($).get(U);l[Me]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,se),l[Me]=se)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},q=null,oe={},d={},l={},g=new WeakMap,c=[],x=null,m=!1,p=null,v=null,S=null,_=null,T=null,M=null,y=null,b=new Ze(0,0,0),N=0,R=!1,I=null,C=null,E=null,D=null,k=null,j.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:He,bindFramebuffer:Be,getBoundFramebuffer:Q,drawBuffers:de,useProgram:Ie,setBlending:Ge,setMaterial:pt,setFlipSided:qe,setCullFace:cn,setLineWidth:en,setPolygonOffset:bn,setScissorTest:Jn,activeTexture:Y,bindTexture:L,unbindTexture:me,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:V,texImage3D:ie,pixelStorei:ce,getParameter:te,updateUBOMapping:K,uniformBlockBinding:ge,texStorage2D:P,texStorage3D:w,texSubImage2D:ee,texSubImage3D:Ye,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Pe,scissor:ne,viewport:J,reset:Ne}}function b2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Xe,f=new WeakMap,u=new Set,d,g=new WeakMap,c=new Set,x=new FinalizationRegistry(P=>c.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return m?new OffscreenCanvas(P,w):Bo("canvas")}function v(P,w,V){let ie=1,te=Pe(P);if((te.width>V||te.height>V)&&(ie=V/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ce=Math.floor(ie*te.width),ne=Math.floor(ie*te.height);d===void 0&&(d=p(ce,ne));let J=w?p(ce,ne):d;return J.width=ce,J.height=ne,J.getContext("2d").drawImage(P,0,0,ce,ne),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ne+")."),J}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function S(P){return P.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,w,V,ie,te,ce=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne;ie&&(ne=e.get("EXT_texture_norm16"),ne||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&ne&&(J=ne.R16_EXT),V===n.SHORT&&ne&&(J=ne.R16_SNORM_EXT)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),w===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&ne&&(J=ne.RG16_EXT),V===n.SHORT&&ne&&(J=ne.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_SHORT&&ne&&(J=ne.RGB16_EXT),V===n.SHORT&&ne&&(J=ne.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let K=ce?Za:ut.getTransfer(te);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=K===At?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ne&&(J=ne.RGBA16_EXT),V===n.SHORT&&ne&&(J=ne.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(P,w){let V;return P?w===null||w===Ni||w===Wr?V=n.DEPTH24_STENCIL8:w===ei?V=n.DEPTH32F_STENCIL8:w===na&&(V=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===Wr?V=n.DEPTH_COMPONENT24:w===ei?V=n.DEPTH_COMPONENT32F:w===na&&(V=n.DEPTH_COMPONENT16),V}function b(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nt&&P.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function N(P){let w=new WeakRef(P);i.get(P).__ref=w,c.add(w),x.register(P,w,w)}function R(P){let w=i.get(P).__ref;w!==void 0&&(c.delete(w),x.unregister(w))}function I(P){E(P.target)}function C(P){D(P.target)}function E(P){P.removeEventListener("dispose",I),R(P),z(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",C),R(P),H(P)}function k(){for(let P of c){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):E(w))}c.clear(),u.clear()}function z(P){let w=i.get(P);if(w.__webglInit===void 0)return;let V=P.source,ie=g.get(V);if(ie){let te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(P),Object.keys(ie).length===0&&g.delete(V)}i.remove(P)}function O(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let V=P.source,ie=g.get(V);delete ie[w.__cacheKey],o.memory.textures--}function H(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&E(V),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ce=0;ce<w.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=P.textures;for(let te=0,ce=ie.length;te<ce;te++){let ne=i.get(ie[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(ie[te])}i.remove(P)}let B=0;function q(){B=0}function oe(){return B}function pe(P){B=P}function We(){let P=B;return P>=s.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function j(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function fe(P,w){let V=i.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ie=P.image;if(ie===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function ve(P,w){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Ge(V,P,w);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function Fe(P,w){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Ge(V,P,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function ae(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){pt(V,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let He={[As]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[xh]:n.MIRRORED_REPEAT},Be={[Nt]:n.NEAREST,[Bh]:n.NEAREST_MIPMAP_NEAREST,[Hd]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Ug]:n.LINEAR_MIPMAP_NEAREST,[Cs]:n.LINEAR_MIPMAP_LINEAR},Q={[zg]:n.NEVER,[jd]:n.ALWAYS,[Bg]:n.LESS,[Kd]:n.LEQUAL,[Gg]:n.EQUAL,[$d]:n.GEQUAL,[Hg]:n.GREATER,[Vg]:n.NOTEQUAL};function de(P,w){let V=w.magFilter,ie=w.minFilter;if(w.type===ei&&w.format!==ts&&w.format!==cs&&e.has("OES_texture_float_linear")===!1&&((V!==Nt||ie!==Nt&&ie!==Bh)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Nt,ie=ie!==Nt&&ie!==wn&&w.mipmaps.length>0?Bh:Nt),n.texParameteri(P,n.TEXTURE_WRAP_S,He[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,He[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,He[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Be[V]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Be[ie]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nt||w.minFilter!==Hd&&w.minFilter!==Cs||w.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),N(w));let ie=w.source,te=g.get(ie);te===void 0&&(te={},g.set(ie,te));let ce=j(w);if(ce!==P.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),te[ce].usedTimes++;let ne=te[P.__cacheKey];ne!==void 0&&(te[P.__cacheKey].usedTimes--,ne.usedTimes===0&&O(w)),P.__cacheKey=ce,P.__webglTexture=te[ce].texture}return V}function le(P,w,V){return Math.floor(Math.floor(P/V)/w)}function Le(P,w,V,ie){let ce=P.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,ie,w.data);else{ce.sort((Ne,U)=>Ne.start-U.start);let ne=0;for(let Ne=1;Ne<ce.length;Ne++){let U=ce[ne],$=ce[Ne],se=U.start+U.count,ue=le($.start,w.width,4),Me=le(U.start,w.width,4);$.start<=se+1&&ue===Me&&le($.start+$.count-1,w.width,4)===ue?U.count=Math.max(U.count,$.start+$.count-U.start):(++ne,ce[ne]=$)}ce.length=ne+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ne=0,U=ce.length;Ne<U;Ne++){let $=ce[Ne],se=Math.floor($.start/4),ue=Math.ceil($.count/4),Me=se%w.width,we=Math.floor(se/w.width),Ke=ue,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Me,we,Ke,re,V,ie,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Ge(P,w,V){let ie=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=n.TEXTURE_3D);let te=Ie(P,w),ce=w.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+V);let ne=i.get(ce);if(ce.version!==ne.__version||te===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=ut.getPrimaries(ut.workingColorSpace),it=w.colorSpace===Is?null:ut.getPrimaries(w.colorSpace),ze=w.colorSpace===Is||re===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,s.maxTextureSize);K=Ee(w,K);let ge=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),U=M(w.internalFormat,ge,Ne,w.normalized,w.colorSpace,w.isVideoTexture);de(ie,w);let $,se=w.mipmaps,ue=w.isVideoTexture!==!0,Me=ne.__version===void 0||te===!0,we=ce.dataReady,Ke=b(w,K);if(w.isDepthTexture)U=y(w.format===cs,w.type),Me&&(ue?t.texStorage2D(n.TEXTURE_2D,1,U,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,ge,Ne,null));else if(w.isDataTexture)if(se.length>0){ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Ke,U,se[0].width,se[0].height);for(let re=0,it=se.length;re<it;re++)$=se[re],ue?we&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,Ne,$.data):t.texImage2D(n.TEXTURE_2D,re,U,$.width,$.height,0,ge,Ne,$.data);w.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(n.TEXTURE_2D,Ke,U,K.width,K.height),we&&Le(w,K,ge,Ne)):t.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,ge,Ne,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,U,se[0].width,se[0].height,K.depth);for(let re=0,it=se.length;re<it;re++)if($=se[re],w.format!==Oi)if(ge!==null)if(ue){if(we)if(w.layerUpdates.size>0){let ze=sp($.width,$.height,w.format,w.type);for(let Te of w.layerUpdates){let st=$.data.subarray(Te*ze/$.data.BYTES_PER_ELEMENT,(Te+1)*ze/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Te,$.width,$.height,1,ge,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,ge,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,U,$.width,$.height,K.depth,0,$.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,ge,Ne,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,U,$.width,$.height,K.depth,0,ge,Ne,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Ke,U,se[0].width,se[0].height);for(let re=0,it=se.length;re<it;re++)$=se[re],w.format!==Oi?ge!==null?ue?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(n.TEXTURE_2D,re,U,$.width,$.height,0,$.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?we&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,Ne,$.data):t.texImage2D(n.TEXTURE_2D,re,U,$.width,$.height,0,ge,Ne,$.data)}else if(w.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,U,K.width,K.height,K.depth),we)if(w.layerUpdates.size>0){let re=sp(K.width,K.height,w.format,w.type);for(let it of w.layerUpdates){let ze=K.data.subarray(it*re/K.data.BYTES_PER_ELEMENT,(it+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,K.width,K.height,1,ge,Ne,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,Ne,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,ge,Ne,K.data);else if(w.isData3DTexture)ue?(Me&&t.texStorage3D(n.TEXTURE_3D,Ke,U,K.width,K.height,K.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,Ne,K.data)):t.texImage3D(n.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,ge,Ne,K.data);else if(w.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(n.TEXTURE_2D,Ke,U,K.width,K.height);else{let re=K.width,it=K.height;for(let ze=0;ze<Ke;ze++)t.texImage2D(n.TEXTURE_2D,ze,U,re,it,0,ge,Ne,null),re>>=1,it>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),u.add(w),re.onpaint=st=>{let sn=st.changedElements;for(let Ai of u)sn.includes(Ai.image)&&(Ai.needsUpdate=!0)},re.requestPaint();return}let it;try{it=re.getElementImageDefaultSize(K)}catch(st){if(st.name!=="InvalidStateError")throw st;re.requestPaint();return}let ze=Math.ceil(it.width),Te=Math.ceil(it.height);if(ze===0||Te===0)return;(Me||P.__width!==ze||P.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ze,P.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:ze,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&Me){let re=Pe(se[0]);t.texStorage2D(n.TEXTURE_2D,Ke,U,re.width,re.height)}for(let re=0,it=se.length;re<it;re++)$=se[re],ue?we&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ge,Ne,$):t.texImage2D(n.TEXTURE_2D,re,U,ge,Ne,$);w.generateMipmaps=!1}else if(ue){if(Me){let re=Pe(K);t.texStorage2D(n.TEXTURE_2D,Ke,U,re.width,re.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ne,K)}else t.texImage2D(n.TEXTURE_2D,0,U,ge,Ne,K);S(w)&&w.mipmapsAutoUpdate===!0&&_(ie),ne.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function pt(P,w,V){if(w.image.length!==6)return;let ie=Ie(P,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let ce=i.get(te);if(te.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);let ne=ut.getPrimaries(ut.workingColorSpace),J=w.colorSpace===Is?null:ut.getPrimaries(w.colorSpace),K=w.colorSpace===Is||ne===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,Ne=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Te=0;Te<6;Te++)!ge&&!Ne?U[Te]=v(w.image[Te],!0,s.maxCubemapSize):U[Te]=Ne?w.image[Te].image:w.image[Te],U[Te]=Ee(w,U[Te]);let $=U[0],se=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),Me=M(w.internalFormat,se,ue,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,Ke=ce.__version===void 0||ie===!0,re=te.dataReady,it=b(w,$);de(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(Me=y(w.format===cs,w.type),Ke)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,$.width,$.height,0,se,ue,null)}else if(ge){we&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Me,$.width,$.height);for(let Te=0;Te<6;Te++){ze=U[Te].mipmaps;for(let st=0;st<ze.length;st++){let sn=ze[st];w.format!==Oi?se!==null?we?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,0,0,sn.width,sn.height,se,sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,Me,sn.width,sn.height,0,sn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,0,0,sn.width,sn.height,se,ue,sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,Me,sn.width,sn.height,0,se,ue,sn.data)}}}else{if(ze=w.mipmaps,we&&Ke){ze.length>0&&it++;let Te=Pe(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ne){we?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,U[Te].width,U[Te].height,se,ue,U[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,U[Te].width,U[Te].height,0,se,ue,U[Te].data);for(let st=0;st<ze.length;st++){let Ai=ze[st].image[Te].image;we?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,0,0,Ai.width,Ai.height,se,ue,Ai.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,Me,Ai.width,Ai.height,0,se,ue,Ai.data)}}else{we?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,ue,U[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,se,ue,U[Te]);for(let st=0;st<ze.length;st++){let sn=ze[st];we?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,0,0,se,ue,sn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,Me,se,ue,sn.image[Te])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ce.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function qe(P,w,V,ie,te,ce){let ne=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=M(V.internalFormat,ne,J,V.normalized,V.colorSpace),ge=i.get(w),Ne=i.get(V);if(Ne.__renderTarget=w,!ge.__hasExternalTextures){let U=Math.max(1,w.width>>ce),$=Math.max(1,w.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,K,U,$,w.depth,0,ne,J,null):t.texImage2D(te,ce,K,U,$,0,ne,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,Ne.__webglTexture,0,Se(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,Ne.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(P,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=y(w.stencilBuffer,te),ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(w),ce,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(w),ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ce,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,P)}else{let ie=w.textures;for(let te=0;te<ie.length;te++){let ce=ie[te],ne=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),K=M(ce.internalFormat,ne,J,ce.normalized,ce.colorSpace);ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(w),K,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(w),K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(P,w,V){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let ce=ie?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),ie?ae(w.depthTexture,0):fe(w.depthTexture,0);let ne=te.__webglTexture,J=Se(w),K=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ge=w.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ne,0);else if(w.depthTexture.format===cs)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(P){let w=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)en(w.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?en(w.__webglFramebuffer[0],P,0):en(w.__webglFramebuffer,P,0);else if(V){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=n.createRenderbuffer(),cn(w.__webglDepthbuffer[ie],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),cn(w.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(P,w,V){let ie=i.get(P);w!==void 0&&qe(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&bn(P)}function Y(P){let w=P.texture,V=i.get(P),ie=i.get(w);P.addEventListener("dispose",C),N(P);let te=P.textures,ce=P.isWebGLCubeRenderTarget===!0,ne=te.length>1;if(ne||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=w.version,o.memory.textures++),ce){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)V.__webglFramebuffer[J][K]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ne)for(let J=0,K=te.length;J<K;J++){let ge=i.get(te[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ee(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let K=te[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ge=r.convert(K.format,K.colorSpace),Ne=r.convert(K.type),U=M(K.internalFormat,ge,Ne,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),$=Se(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),cn(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),de(n.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)qe(V.__webglFramebuffer[J][K],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else qe(V.__webglFramebuffer[J],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let J=0,K=te.length;J<K;J++){let ge=te[J],Ne=i.get(ge),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Ne.__webglTexture),de(U,ge),qe(V.__webglFramebuffer,P,ge,n.COLOR_ATTACHMENT0+J,U,0),S(ge)&&_(U)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),de(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)qe(V.__webglFramebuffer[K],P,w,n.COLOR_ATTACHMENT0,J,K);else qe(V.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,J,0);S(w)?_(J):w.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&bn(P)}function L(P){let w=P.textures;for(let V=0,ie=w.length;V<ie;V++){let te=w[V];if(S(te)&&te.mipmapsAutoUpdate===!0){let ce=T(P),ne=i.get(te).__webglTexture;t.bindTexture(ce,ne),_(ce),t.unbindTexture()}}}let me=[];function ye(P){if(P.samples>0){if(ee(P)===!1){let w=P.textures,V=P.width,ie=P.height,te=n.COLOR_BUFFER_BIT,ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(P),J=w.length>1;if(J)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let Ne=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,V,ie,0,0,V,ie,te,n.NEAREST),l===!0&&(me.length=0,me.push(n.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&me.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let Ne=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function ee(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(P){let w=o.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Ee(P,w){let V=P.colorSpace,ie=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ya&&V!==Is&&(ut.getTransfer(V)===At?(ie!==Oi||te!==Qn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",V)),w}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=q,this.getTextureUnits=oe,this.setTextureUnits=pe,this.setTexture2D=fe,this.setTexture2DArray=ve,this.setTexture3D=Fe,this.setTextureCube=ae,this.rebindTextures=Jn,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=ee,this.dispose=k}function S2(n,e){function t(i,s=Is){let r,o=ut.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vd)return n.BYTE;if(i===Wd)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Yd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===Oi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Jd)return n.RED;if(i===Wh)return n.RED_INTEGER;if(i===or)return n.RG;if(i===Xh)return n.RG_INTEGER;if(i===qh)return n.RGBA_INTEGER;if(i===xl||i===yl||i===vl||i===_l)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===Zh||i===Jh||i===Kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$h||i===jh||i===Qh||i===eu||i===tu||i===bl||i===nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$h||i===jh)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===eu)return r.COMPRESSED_R11_EAC;if(i===tu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bl)return r.COMPRESSED_RG11_EAC;if(i===nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xu||i===yu||i===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xu)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===bu||i===Sl||i===Su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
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

}`,pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new as({vertexShader:M2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new _t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mp=class extends ns{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,f=null,u=null,d=null,g=null,c=null,x=typeof XRWebGLBinding<"u",m=new pp,p={},v=t.getContextAttributes(),S=null,_=null,T=[],M=[],y=new Xe,b=null,N=null,R=new yn;R.viewport=new Ut;let I=new yn;I.viewport=new Ut;let C=[R,I],E=new zh,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=T[j];return fe===void 0&&(fe=new Vo,T[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=T[j];return fe===void 0&&(fe=new Vo,T[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=T[j];return fe===void 0&&(fe=new Vo,T[j]=fe),fe.getHandSpace()};function z(j){let fe=M.indexOf(j.inputSource);if(fe===-1)return;let ve=T[fe];ve!==void 0&&(ve.update(j.inputSource,j.frame,h||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let j=0;j<T.length;j++){let fe=M[j];fe!==null&&(M[j]=null,T[j].disconnect(fe))}D=null,k=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(S),g=null,d=null,u=null,s=null,_=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Fe=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?cs:ts,Fe=v.stencil?Wr:Ni);let He={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ai(d.textureWidth,d.textureHeight,{format:Oi,type:Qn,depthTexture:new Es(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new ai(g.framebufferWidth,g.framebufferHeight,{format:Oi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(j){for(let fe=0;fe<j.removed.length;fe++){let ve=j.removed[fe],Fe=M.indexOf(ve);Fe>=0&&(M[Fe]=null,T[Fe].disconnect(ve))}for(let fe=0;fe<j.added.length;fe++){let ve=j.added[fe],Fe=M.indexOf(ve);if(Fe===-1){for(let He=0;He<T.length;He++)if(He>=M.length){M.push(ve),Fe=He;break}else if(M[He]===null){M[He]=ve,Fe=He;break}if(Fe===-1)break}let ae=T[Fe];ae&&ae.connect(ve)}}function B(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let fe=j.near,ve=j.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),E.near=I.near=R.near=fe,E.far=I.far=R.far=ve,(D!==E.near||k!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,k=E.far),E.layers.mask=j.layers.mask|6,R.layers.mask=E.layers.mask&-5,I.layers.mask=E.layers.mask&-3;let Fe=j.parent,ae=E.cameras;B(E,Fe);for(let He=0;He<ae.length;He++)B(ae[He],Fe);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),q(j,E,Fe)};function q(j,fe,ve){ve===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=vh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(j){return p[j]};let oe=null;function pe(j,fe){if(f=fe.getViewerPose(h||o),c=fe,f!==null){let ve=f.views;g!==null&&(e.setRenderTargetFramebuffer(_,g.framebuffer),e.setRenderTarget(_));let Fe=!1;ve.length!==E.cameras.length&&(E.cameras.length=0,Fe=!0);for(let Q=0;Q<ve.length;Q++){let de=ve[Q],Ie=null;if(g!==null)Ie=g.getViewport(de);else{let Le=u.getViewSubImage(d,de);Ie=Le.viewport,Q===0&&(e.setRenderTargetTextures(_,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(_))}let le=C[Q];le===void 0&&(le=new yn,le.layers.enable(Q),le.viewport=new Ut,C[Q]=le),le.matrix.fromArray(de.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(de.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Q===0&&(E.matrix.copy(le.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Fe===!0&&E.cameras.push(le)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Q=u.getDepthInformation(ve[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Q=0;Q<ve.length;Q++){let de=ve[Q].camera;if(de){let Ie=p[de];Ie||(Ie=new tl,p[de]=Ie);let le=u.getCameraImage(de);Ie.sourceTexture=le}}}}for(let ve=0;ve<T.length;ve++){let Fe=M[ve],ae=T[ve];Fe!==null&&ae!==void 0&&ae.update(Fe,fe,h||o)}oe&&oe(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),c=null}let We=new Sx;We.setAnimationLoop(pe),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},T2=new Wt,Lx=new tt;Lx.set(-1,0,0,0,1,0,0,0,1);function A2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&g(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),c(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(T2.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lx),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function c(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E2(n,e,t,i){let s={},r={};function o(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,S){let _=s[v.id];_===void 0&&(c(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(h(v),r[v.id]=M)}function l(v){let S=n.createBuffer(),_=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(v){let S=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,y=_.length;M<y;M++){let b=_[M];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)f(b[N],M,N,T);else f(b,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,S,_,T){if(d(v,S,_,T)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let N=0;N<y.length;N++){let R=y[N],I=x(R,!0);u(R,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,T){let M=v.value,y=S+"_"+_;if(Array.isArray(M)){T[y]===void 0&&(T[y]=[]);let b=T[y],N=!1;for(let R=0;R<M.length;R++)g(M[R],b,R)===!0&&(N=!0);return N}return g(M,T,y)}function g(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let T=S[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function c(v){let S=v.uniforms,_=0,T=16;for(let y=0,b=S.length;y<b;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,I=N.length;R<I;R++){let C=N[R],E=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(S[y])||Array.isArray(C.value),k=_;for(let O=0,H=E.length;O<H;O++){let B=E[O],q=x(B,D),oe=_%T,pe=oe%q.boundary,We=oe+pe;_+=pe,We!==0&&T-We<q.storage&&(_+=T-We),O===0&&(k=_),_+=q.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var R2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function C2(){return hs===null&&(hs=new wh(R2,16,16,or,Ui),hs.name="DFG_LUT",hs.minFilter=wn,hs.magFilter=wn,hs.wrapS=Qi,hs.wrapT=Qi,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Iu=class{constructor(e={}){let{canvas:t=Wg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Qn}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=o;let x=g,m=new Set([qh,Xh,Wh]),p=new Set([Qn,Ni,na,Wr,Hh,Vh]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,y=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,C=null,E=null,D=null,k=null;this._outputColorSpace=Mn;let z=0,O=0,H=null,B=-1,q=null,oe=new Ut,pe=new Ut,We=null,j=new Ze(0),fe=0,ve=t.width,Fe=t.height,ae=1,He=null,Be=null,Q=new Ut(0,0,ve,Fe),de=new Ut(0,0,ve,Fe),Ie=!1,le=new js,Le=new Th,Ge=!1,pt=!1,qe=new Wt,cn=new G,en=new Ut,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Y(){return H===null?ae:1}let L=i;function me(A,F){return t.getContext(A,F)}let ye,Se,ee,Ye,Ee,Pe,P,w,V,ie,te,ce,ne,J,K,ge,Ne,U,$,se,ue,Me,we;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){let F="webgl2";if(L=me(F,A),L===null)throw me(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Je("WebGLRenderer: "+A.message),A}function Ke(){ye=new BS(L),ye.init(),ue=new S2(L,ye),Se=new CS(L,ye,e,ue),ee=new _2(L,ye),Se.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),E=L.createFramebuffer(),D=L.createFramebuffer(),k=L.createFramebuffer(),Ye=new VS(L),Ee=new o2,Pe=new b2(L,ye,ee,Ee,Se,ue,Ye),P=new zS(R),w=new Hv(L),Me=new ES(L,w),V=new GS(L,w,Ye,Me),ie=new XS(L,V,w,Me,Ye),U=new WS(L,Se,Pe),K=new IS(Ee),te=new r2(R,P,ye,Se,Me,K),ce=new A2(R,Ee),ne=new l2,J=new p2(ye),Ne=new AS(R,P,ee,ie,c,l),ge=new v2(R,ie,Se),we=new E2(L,Ye,Se,ee),$=new RS(L,ye,Ye),se=new HS(L,ye,Ye),Ye.programs=te.programs,R.capabilities=Se,R.extensions=ye,R.properties=Ee,R.renderLists=ne,R.shadowMap=ge,R.state=ee,R.info=Ye}x!==Qn&&(N=new YS(x,t.width,t.height,a,s,r));let re=new mp(R,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A===void 0||A===ae||(ae=A,this.setSize(ve,Fe,!1))},this.getSize=function(A){return A.set(ve,Fe)},this.setSize=function(A,F,Z=!0){if(re.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=A,Fe=F,t.width=Math.floor(A*ae),t.height=Math.floor(F*ae),Z===!0&&(t.style.width=A+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ve*ae,Fe*ae).floor()},this.setDrawingBufferSize=function(A,F,Z){ve=A,Fe=F,ae=Z,t.width=Math.floor(A*Z),t.height=Math.floor(F*Z),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===Qn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,F,Z,W){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,F,Z,W),ee.viewport(oe.copy(Q).multiplyScalar(Y()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,F,Z,W){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,F,Z,W),ee.scissor(pe.copy(de).multiplyScalar(Y()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){ee.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let W=0;if(A){let X=!1;if(H!==null){let _e=H.texture.format;X=m.has(_e)}if(X){let _e=H.texture.type,Ue=p.has(_e),be=Ne.getClearColor(),Re=Ne.getClearAlpha(),Ve=be.r,$e=be.g,ht=be.b;Ue?(v[0]=Ve,v[1]=$e,v[2]=ht,v[3]=Re,L.clearBufferuiv(L.COLOR,0,v)):(S[0]=Ve,S[1]=$e,S[2]=ht,S[3]=Re,L.clearBufferiv(L.COLOR,0,S))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N!==null&&N.dispose(),Ne.dispose(),ne.dispose(),J.dispose(),Pe.dispose(),Ee.dispose(),P.dispose(),ie.dispose(),V.dispose(),Me.dispose(),we.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",jp),re.removeEventListener("sessionend",Qp),pr.stop()};function it(A){A.preventDefault(),Ja("WebGLRenderer: Context Lost."),I=!0}function ze(){Ja("WebGLRenderer: Context Restored."),I=!1;let A=Ye.autoReset,F=ge.enabled,Z=ge.autoUpdate,W=ge.needsUpdate,X=ge.type;Ke(),Ye.autoReset=A,ge.enabled=F,ge.autoUpdate=Z,ge.needsUpdate=W,ge.type=X}function Te(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let F=A.target;F.removeEventListener("dispose",st),sn(F)}function sn(A){Ai(A),Ee.remove(A)}function Ai(A){let F=Ee.get(A).programs;F!==void 0&&(F.forEach(function(Z){te.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,W,X,_e){F===null&&(F=bn);let Ue=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=$1(A,F,Z,W,X);ee.setMaterial(W,Ue);let Re=Z.index,Ve=1;if(W.wireframe===!0){if(Re=V.getWireframeAttribute(Z),Re===void 0)return;Ve=2}let $e=Z.drawRange,ht=Z.attributes.position,ke=$e.start*Ve,lt=($e.start+$e.count)*Ve;_e!==null&&(ke=Math.max(ke,_e.start*Ve),lt=Math.min(lt,(_e.start+_e.count)*Ve)),Re!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Re.count)):ht!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ht.count));let jt=lt-ke;if(jt<0||jt===1/0)return;Me.setup(X,W,be,Z,Re);let kt,Lt=$;if(Re!==null&&(kt=w.get(Re),Lt=se,Lt.setIndex(kt)),X.isMesh)W.wireframe===!0?(ee.setLineWidth(W.wireframeLinewidth*Y()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(X.isLine){let Cn=W.linewidth;Cn===void 0&&(Cn=1),ee.setLineWidth(Cn*Y()),X.isLineSegments?Lt.setMode(L.LINES):X.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else X.isPoints?Lt.setMode(L.POINTS):X.isSprite&&Lt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Cn=X._multiDrawStarts,Oe=X._multiDrawCounts,Gn=X._multiDrawCount,St=Re?w.get(Re).bytesPerElement:1,mr=Ee.get(W).currentProgram.getUniforms();for(let In=0;In<Gn;In++)mr.setValue(L,"_gl_DrawID",In),Lt.render(Cn[In]/St,Oe[In])}else if(X.isInstancedMesh)Lt.renderInstances(ke,jt,X.count);else if(Z.isInstancedBufferGeometry){let Cn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,Cn);Lt.renderInstances(ke,jt,Oe)}else Lt.render(ke,jt)};function $p(A,F,Z,W){C!==null&&A.isNodeMaterial&&C.setObject(W,A),Ge===!0&&K.setState(A,Z,!1),A.transparent===!0&&A.side===Yt&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,Ma(A,F,W),A.side=sr,A.needsUpdate=!0,Ma(A,F,W),A.side=Yt):Ma(A,F,W)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),C!==null&&C.renderStart(A,F,Z),M=J.get(Z),M.init(F),b.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),pt=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,pt),Ge===!0&&K.setGlobalState(this.clippingPlanes,F),C!==null&&ge.render(M.state.shadowsArray,Z,F);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Ue=0;Ue<_e.length;Ue++){let be=_e[Ue];$p(be,Z,F,X),W.add(be)}else $p(_e,Z,F,X),W.add(_e)}),M=b.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(A,F,Z=null){let W=this.compile(A,F,Z);return new Promise(X=>{function _e(){if(W.forEach(function(Ue){let Re=Ee.get(Ue).currentProgram;(Re===void 0||Re.isReady())&&W.delete(Ue)}),W.size===0){X(A);return}setTimeout(_e,10)}ye.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let of=null;function J1(A){of&&of(A)}function jp(){pr.stop()}function Qp(){pr.start()}let pr=new Sx;pr.setAnimationLoop(J1),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(A){of=A,re.setAnimationLoop(A),A===null?pr.stop():pr.start()},re.addEventListener("sessionstart",jp),re.addEventListener("sessionend",Qp),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(A,F);let Z=re.enabled===!0&&re.isPresenting===!0,W=N!==null&&(H===null||Z)&&N.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,H),M=J.get(A,b.length),M.init(F),M.state.textureUnits=Pe.getTextureUnits(),b.push(M),qe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Le.setFromArrayCamera(F):le.setFromProjectionMatrix(qe,bi,F.reversedDepth),pt=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,pt),T=ne.get(A,y.length),T.init(),y.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&af(Ue,F,-1/0,R.sortObjects)}af(A,F,0,R.sortObjects),T.finish(),C!==null&&C.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(He,Be),Jn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Jn&&Ne.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&K.beginShadows();let X=M.state.shadowsArray;if(ge.render(X,A,F),Ge===!0&&K.endShadows(),(W&&N.hasRenderPass())===!1){let Ue=T.opaque,be=T.transmissive;if(M.setupLights(),F.isArrayCamera){let Re=F.cameras;if(be.length>0)for(let Ve=0,$e=Re.length;Ve<$e;Ve++){let ht=Re[Ve];tm(Ue,be,A,ht)}Jn&&Ne.render(A);for(let Ve=0,$e=Re.length;Ve<$e;Ve++){let ht=Re[Ve];em(T,A,ht,ht.viewport)}}else be.length>0&&tm(Ue,be,A,F),Jn&&Ne.render(A),em(T,A,F)}H!==null&&O===0&&(Pe.updateMultisampleRenderTarget(H),Pe.updateRenderTargetMipmap(H)),W&&N.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),Me.resetDefaultState(),B=-1,q=null,b.pop(),b.length>0?(M=b[b.length-1],Pe.setTextureUnits(M.state.textureUnits),Ge===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,C!==null&&C.renderEnd()};function af(A,F,Z,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ue=F.isArrayCamera?Le:le;if(!A.frustumCulled||A.intersectsFrustum(Ue)){W&&en.setFromMatrixPosition(A.matrixWorld).applyMatrix4(qe);let be=ie.update(A),Re=A.material;Re.visible&&T.push(A,be,Re,Z,en.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Ue=F.isArrayCamera?Le:le;if(!A.frustumCulled||A.intersectsFrustum(Ue)){let be=ie.update(A),Re=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),en.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),en.copy(be.boundingSphere.center)),en.applyMatrix4(A.matrixWorld).applyMatrix4(qe)),Array.isArray(Re)){let Ve=be.groups;for(let $e=0,ht=Ve.length;$e<ht;$e++){let ke=Ve[$e],lt=Re[ke.materialIndex];lt&&lt.visible&&T.push(A,be,lt,Z,en.z,ke,F)}}else Re.visible&&T.push(A,be,Re,Z,en.z,null,F)}}}let _e=A.children;for(let Ue=0,be=_e.length;Ue<be;Ue++)af(_e[Ue],F,Z,W)}function em(A,F,Z,W){let{opaque:X,transmissive:_e,transparent:Ue}=A;M.setupLightsView(Z),Ge===!0&&K.setGlobalState(R.clippingPlanes,Z),W&&ee.viewport(oe.copy(W)),X.length>0&&ec(X,F,Z),_e.length>0&&ec(_e,F,Z),Ue.length>0&&ec(Ue,F,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function tm(A,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let ke=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new ai(1,1,{generateMipmaps:!0,type:ke?Ui:Qn,minFilter:Cs,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=M.state.transmissionRenderTarget[W.id],Ue=W.viewport||oe;_e.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(j),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),Jn&&Ne.render(Z);let $e=R.toneMapping;R.toneMapping=ls;let ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Ge===!0&&K.setGlobalState(R.clippingPlanes,W),ec(A,Z,W),Pe.updateMultisampleRenderTarget(_e),Pe.updateRenderTargetMipmap(_e),ye.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,jt=F.length;lt<jt;lt++){let kt=F[lt],{object:Lt,geometry:Cn,material:Oe,group:Gn}=kt;if(Oe.side===Yt&&Lt.layers.test(W.layers)){let St=Oe.side;Oe.side=qn,Oe.needsUpdate=!0,nm(Lt,Z,W,Cn,Oe,Gn),Oe.side=St,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(Pe.updateMultisampleRenderTarget(_e),Pe.updateRenderTargetMipmap(_e))}R.setRenderTarget(be,Re,Ve),R.setClearColor(j,fe),ht!==void 0&&(W.viewport=ht),R.toneMapping=$e}function ec(A,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_e=A.length;X<_e;X++){let Ue=A[X],{object:be,geometry:Re,group:Ve}=Ue,$e=Ue.material;$e.allowOverride===!0&&W!==null&&($e=W),be.layers.test(Z.layers)&&nm(be,F,Z,Re,$e,Ve)}}function nm(A,F,Z,W,X,_e){C!==null&&X.isNodeMaterial&&C.setObject(A,X),A.onBeforeRender(R,F,Z,W,X,_e),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,F,Z,W,A,_e),X.transparent===!0&&X.side===Yt&&X.forceSinglePass===!1?(X.side=qn,X.needsUpdate=!0,R.renderBufferDirect(Z,F,W,X,A,_e),X.side=sr,X.needsUpdate=!0,R.renderBufferDirect(Z,F,W,X,A,_e),X.side=Yt):R.renderBufferDirect(Z,F,W,X,A,_e),A.onAfterRender(R,F,Z,W,X,_e)}function im(A){let F=0;for(let Z of A)Z.texture!==null&&F++;return F}function Ma(A,F,Z){F.isScene!==!0&&(F=bn);let W=Ee.get(A),X=M.state.lights,_e=M.state.shadowsArray,Ue=X.state.version,be=te.getParameters(A,X.state,_e,F,Z,M.state.lightProbeGridArray),Re=te.getProgramCacheKey(be),Ve=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=P.get(A.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",st),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ht=Ve.get(Re);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===Ue)return rm(A,be),ht}else be.uniforms=te.getUniforms(A),C!==null&&A.isNodeMaterial&&C.build(A,Z,be),A.onBeforeCompile(be,R),ht=te.acquireProgram(be,Re),Ve.set(Re,ht),W.uniforms=be.uniforms;let ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=K.uniform),rm(A,be),W.needsLights=Q1(A),W.lightsStateVersion=Ue,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=im(M.state.lightProbeGridArray),W.currentProgram=ht,W.uniformsList=null,ht}function K1(A,F,Z,W,X){let _e=Ee.get(A),Ue=_e.currentProgram.id+","+W+","+X,be=_e.programVariants.get(Ue);return be===void 0?(be=Ma(A,F,Z),_e.programVariants.set(Ue,be)):(_e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=X),be}function sm(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=ia.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function rm(A,F){let Z=Ee.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function $1(A,F,Z,W,X){F.isScene!==!0&&(F=bn),Pe.resetTextureUnits();let _e=F.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,be=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ut.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=P.get(W.envMap||Ue,Re),$e=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,jt=!!Z.morphAttributes.color,kt=ls;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(kt=R.toneMapping);let Lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Cn=Lt!==void 0?Lt.length:0,Oe=Ee.get(W),Gn=M.state.lights;if(Ge===!0&&(pt===!0||A!==q)){let Ht=A===q&&W.id===B;K.setState(W,A,Ht)}let St=!1,mr=!1;W.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Gn.state.version||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Ve||W.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==K.numPlanes||Oe.numIntersection!==K.numIntersection)||Oe.vertexAlphas!==$e||Oe.vertexTangents!==ht||Oe.morphTargets!==ke||Oe.morphNormals!==lt||Oe.morphColors!==jt||Oe.morphTargetsCount!==Cn||Oe.numLightProbeGrids!==im(M.state.lightProbeGridArray)?St=!0:(Oe.outputColorSpace!==be||Oe.toneMapping!==kt)&&(mr=!0):(St=!0,Oe.__version=W.version);let In=Oe.currentProgram;(St===!0||mr===!0)&&(In=mr===!0?K1(W,F,X,be,kt):Ma(W,F,X),C&&W.isNodeMaterial&&C.onUpdateProgram(W,In,Oe));let tc=!1,Fs=!1,gr=!1,yt=In.getUniforms(),mn=Oe.uniforms;if(ee.useProgram(In.program)&&(tc=!0,Fs=!0,gr=!0),W.id!==B&&(B=W.id,Fs=!0),tc||q!==A){ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",A.projectionMatrix),yt.setValue(L,"viewMatrix",A.matrixWorldInverse);let hn=yt.map.cameraPosition;hn!==void 0&&hn.setValue(L,cn.setFromMatrixPosition(A.matrixWorld)),Se.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Fs=!0,gr=!0)}if(Oe.needsLights&&(Gn.state.sunShadowMap.length>0&&yt.setValue(L,"sunShadowMap",Gn.state.sunShadowMap,Pe),Gn.state.directionalShadowMap.length>0&&yt.setValue(L,"directionalShadowMap",Gn.state.directionalShadowMap,Pe),Gn.state.spotShadowMap.length>0&&yt.setValue(L,"spotShadowMap",Gn.state.spotShadowMap,Pe),Gn.state.pointShadowMap.length>0&&yt.setValue(L,"pointShadowMap",Gn.state.pointShadowMap,Pe)),X.isSkinnedMesh){yt.setOptional(L,X,"bindMatrix"),yt.setOptional(L,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(L,"boneTexture",Ht.boneTexture,Pe))}X.isBatchedMesh&&(yt.setOptional(L,X,"batchingTexture"),yt.setValue(L,"batchingTexture",X._matricesTexture,Pe),yt.setOptional(L,X,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",X._indirectTexture,Pe),yt.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",X._colorsTexture,Pe));let Ei=Z.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&U.update(X,Z,In),(Fs||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,yt.setValue(L,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=C2()),Fs){if(yt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&j1(mn,gr),_e&&W.fog===!0&&ce.refreshFogUniforms(mn,_e),ce.refreshMaterialUniforms(mn,W,ae,Fe,M.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ht=_,hn=0;for(let qi of M.state.lightProbeGridArray)qi.texture!==null&&(Ht.textures[hn]=qi.texture,Ht.min[hn]=qi.boundingBox.min,Ht.max[hn]=qi.boundingBox.max,Ht.resolution[hn]=qi.resolution,Ht.intensity[hn]=qi.intensity,hn++);for(let qi in Ht)Ht[qi].length=hn;mn.probesSH.value=Ht.textures,mn.probesMin.value=Ht.min,mn.probesMax.value=Ht.max,mn.probesResolution.value=Ht.resolution,mn.probesIntensity.value=Ht.intensity}ia.upload(L,sm(Oe),mn,Pe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ia.upload(L,sm(Oe),mn,Pe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(L,"center",X.center),yt.setValue(L,"modelViewMatrix",X.modelViewMatrix),yt.setValue(L,"normalMatrix",X.normalMatrix),yt.setValue(L,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ht=W.uniformsGroups;for(let hn=0,qi=Ht.length;hn<qi;hn++){let am=Ht[hn];we.update(am,In),we.bind(am,In)}}return In}function j1(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Q1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,F,Z){let W=Ee.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ee.get(A.texture).__webglTexture=F,Ee.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Z=Ee.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){H=A,z=F,O=Z;let W=null,X=!1,_e=!1;if(A){let be=Ee.get(A);if(be.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(L.FRAMEBUFFER,be.__webglFramebuffer),oe.copy(A.viewport),pe.copy(A.scissor),We=A.scissorTest,ee.viewport(oe),ee.scissor(pe),ee.setScissorTest(We),B=-1;return}else if(be.__webglFramebuffer===void 0)Pe.setupRenderTarget(A);else if(be.__hasExternalTextures)Pe.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&Ee.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let Ve=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?W=Ve[F][Z]:W=Ve[F],X=!0):A.samples>0&&Pe.useMultisampledRTT(A)===!1?W=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Z]:W=Ve,oe.copy(A.viewport),pe.copy(A.scissor),We=A.scissorTest}else oe.copy(Q).multiplyScalar(ae).round(),pe.copy(de).multiplyScalar(ae).round(),We=Ie;if(Z!==0&&(W=E),ee.bindFramebuffer(L.FRAMEBUFFER,W)&&ee.drawBuffers(A,W),ee.viewport(oe),ee.scissor(pe),ee.setScissorTest(We),X){let be=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Z)}else if(_e){let be=F;for(let Re=0;Re<A.textures.length;Re++){let Ve=Ee.get(A.textures[Re]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Re,Ve.__webglTexture,Z,be)}}else if(A!==null&&Z!==0){let be=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,Z)}B=-1};function om(A){let F=Ee.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Se.textureFormatReadable(A.format),F.__typeReadable=Se.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,W,X,_e,Ue,be=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ve=ee.getBoundFramebuffer(L.READ_FRAMEBUFFER);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Re);try{let $e=A.textures[be],ht=$e.format,ke=$e.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);let lt=om($e);if(lt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&Z>=0&&Z<=A.height-X&&L.readPixels(F,Z,W,X,ue.convert(ht),ue.convert(ke),_e)}finally{ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,W,X,_e,Ue,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re)if(F>=0&&F<=A.width-W&&Z>=0&&Z<=A.height-X){let Ve=ee.getBoundFramebuffer(L.READ_FRAMEBUFFER);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Re);let $e=A.textures[be],ht=$e.format,ke=$e.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);let lt=om($e);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(F,Z,W,X,ue.convert(ht),ue.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ve);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qg(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(jt),L.deleteSync(kt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(A.image.width*W),_e=Math.floor(A.image.height*W),Ue=F!==null?F.x:0,be=F!==null?F.y:0;Pe.setTexture2D(A,0),ee.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ue,be,X,_e),ee.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,W=null,X=0,_e=0){let Ue,be,Re,Ve,$e,ht,ke,lt,jt,kt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Z!==null)Ue=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,$e=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let yt=Math.pow(2,-X);Ue=Math.floor(A.width*yt),be=Math.floor(A.height*yt),A.isDataArrayTexture?Re=kt.depth:A.isData3DTexture?Re=Math.floor(kt.depth*yt):Re=1,Ve=0,$e=0,ht=0}W!==null?(ke=W.x,lt=W.y,jt=W.z):(ke=0,lt=0,jt=0);let Lt=ue.convert(F.format),Cn=ue.convert(F.type),Oe;F.isData3DTexture?(Pe.setTexture3D(F,0),Oe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Pe.setTexture2DArray(F,0),Oe=L.TEXTURE_2D_ARRAY):(Pe.setTexture2D(F,0),Oe=L.TEXTURE_2D),ee.activeTexture(L.TEXTURE0),ee.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),ee.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ee.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Gn=ee.getParameter(L.UNPACK_ROW_LENGTH),St=ee.getParameter(L.UNPACK_IMAGE_HEIGHT),mr=ee.getParameter(L.UNPACK_SKIP_PIXELS),In=ee.getParameter(L.UNPACK_SKIP_ROWS),tc=ee.getParameter(L.UNPACK_SKIP_IMAGES);ee.pixelStorei(L.UNPACK_ROW_LENGTH,kt.width),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt.height),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),ee.pixelStorei(L.UNPACK_SKIP_ROWS,$e),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);let Fs=A.isDataArrayTexture||A.isData3DTexture,gr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let yt=Ee.get(A),mn=Ee.get(F),Ei=Ee.get(yt.__renderTarget),Ht=Ee.get(mn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let hn=0;hn<Re;hn++)Fs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,X,ht+hn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,_e,jt+hn)),L.blitFramebuffer(Ve,$e,Ve+Ue,$e+be,ke,lt,ke+Ue,lt+be,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ee.has(A)){let yt=Ee.get(A),mn=Ee.get(F);ee.bindFramebuffer(L.READ_FRAMEBUFFER,D),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let Ei=0;Ei<Re;Ei++)Fs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.__webglTexture,X,ht+Ei):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,X),gr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,_e,jt+Ei):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,_e),X!==0?L.blitFramebuffer(Ve,$e,Ve+Ue,$e+be,ke,lt,ke+Ue,lt+be,L.COLOR_BUFFER_BIT,L.NEAREST):gr?L.copyTexSubImage3D(Oe,_e,ke,lt,jt+Ei,Ve,$e,Ue,be):L.copyTexSubImage2D(Oe,_e,ke,lt,Ve,$e,Ue,be);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gr?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Oe,_e,ke,lt,jt,Ue,be,Re,Lt,Cn,kt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Oe,_e,ke,lt,jt,kt.width,kt.height,Re,Lt,kt.data):L.texSubImage3D(Oe,_e,ke,lt,jt,Ue,be,Re,Lt,Cn,kt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,ke,lt,Ue,be,Lt,Cn,kt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,ke,lt,kt.width,kt.height,Lt,kt.data):L.texSubImage2D(L.TEXTURE_2D,_e,ke,lt,Ue,be,Lt,Cn,kt);ee.pixelStorei(L.UNPACK_ROW_LENGTH,Gn),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,mr),ee.pixelStorei(L.UNPACK_SKIP_ROWS,In),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,tc),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Oe),ee.unbindTexture()},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&Pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pe.setTextureCube(A,0):A.isData3DTexture?Pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pe.setTexture2DArray(A,0):Pe.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){z=0,O=0,H=null,ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var{sin:ki,cos:El,PI:oa,min:Du,max:I2,hypot:P2,atan2:L2,abs:Dx}=Math,Mt={dodge:16724040,back:3538938,pop:12675327,jump:16762409,safe:4063152};function Cl(n){return n.back||n.reflected||n.ball||n.hatch||n.paper?Mt.back:n.mail?n.mail==="phish"?Mt.safe:n.mail==="gold"?Mt.jump:n.mail==="urgent"?Mt.dodge:Mt.pop:n.ring||n.wave?Mt.jump:n.hp?Mt.pop:Mt.dodge}function Nx(n,e){e.ribbon=n(64,256,(t,i,s)=>{let r=t.createLinearGradient(0,s,0,0);r.addColorStop(0,"#ffffffe0"),r.addColorStop(.7,"#ffffff90"),r.addColorStop(1,"#ffffff00"),t.fillStyle=r,t.fillRect(0,0,6,s),t.fillRect(i-6,0,6,s),t.globalAlpha=.34,t.fillRect(6,0,i-12,s),t.globalAlpha=.9,t.lineWidth=9,t.strokeStyle=r;for(let o=34;o<s;o+=62)t.beginPath(),t.moveTo(14,o+22),t.lineTo(i/2,o),t.lineTo(i-14,o+22),t.stroke()}),e.spot=n(256,256,t=>{t.beginPath(),t.arc(128,128,121,0,2*oa),t.fillStyle="#ffffff5c",t.fill(),t.lineWidth=11,t.strokeStyle="#fff",t.stroke(),t.lineWidth=7;for(let i=0;i<4;i++)t.save(),t.translate(128,128),t.rotate(i*oa/2),t.beginPath(),t.moveTo(0,-112),t.lineTo(0,-72),t.stroke(),t.restore()}),e.puddle=n(256,256,t=>{t.translate(128,128),t.fillStyle="#35bfff8c",t.strokeStyle="#d8fbffd0",t.lineWidth=6,t.beginPath();for(let i=0;i<=40;i++){let s=i*oa/20,r=99+15*ki(s*3)+9*ki(s*5+1);t.lineTo(El(s)*r,ki(s)*r)}t.closePath(),t.fill(),t.stroke(),t.fillStyle="#f2ffffb8";for(let i=0;i<17;i++){let s=i*2.4,r=22+i*4;t.beginPath(),t.arc(El(s)*r,ki(s)*r,3+i%4*2,0,2*oa),t.fill()}}),e.sheet=n(96,128,(t,i,s)=>{t.fillStyle="#fffdf0",t.fillRect(0,0,i,s),t.fillStyle="#40507a",t.fillRect(10,12,50,8);for(let r=32;r<116;r+=12)t.fillRect(10,r,r%24?74:58,4)}),e.words=n(1024,256,(t,i,s)=>{t.fillStyle="#0e1230",t.fillRect(0,0,i,s),t.font="25px Code",t.fillStyle="#fff2c4",["as I said, and I will say it again, what I said is what I meant to say about","the thing itself, which is of course the thing, and those who know what I mean","know what I mean, and the rest will get a summary, which is longer than this,","so to be brief, let us go back to the beginning, where I was about to explain","why there is nothing to explain, in nine parts, of which this is still the","first, and before anybody asks, yes, there are slides, there are always slides","and with that I would like to conclude the introduction to the introduction,"].forEach((o,a)=>t.fillText(o,6,31+a*34,i-12)),t.fillStyle="#ff3553",t.fillRect(0,0,i,7),t.fillRect(0,s-7,i,7)})}var gp=n=>new dt({transparent:!0,depthWrite:!1,...n}),D2=()=>new _t(1,1).rotateX(-oa/2);function Rl(n,e,t,i=1,s={}){let r=new Qe(D2(),gp({map:e,color:t,opacity:i,...s}));return n.add(r),r}function Ux(n){let e=new ct;return e.lanes=[],e.sync=(t,i,s)=>{let r=i.wind>0&&i.preview||[],o=[];for(let h of r)if(h.gap===void 0)o.push({a:h.a||0,w:.34,side:0,bend:i.move==="saucers"&&h.a});else for(let f of[-1,1]){let u=h.gap+f*1.05,d=f*6.2,g=I2(.2,Dx(d-u));o.push({a:0,w:g,side:(u+d)/2,wide:!0}),f>0&&o.push({a:0,w:1.9,side:h.gap,safe:!0})}for(;e.lanes.length<o.length;)e.lanes.push(Rl(e,n.ribbon,16777215,.8,{side:Yt}));let a=1-(i.wind/i.delay||0),l=i.target?P2(i.target.x-i.x,i.target.z-i.z)+3.4:9;e.lanes.forEach((h,f)=>{let u=o[f];if(h.visible=!!u,!u)return;let d=i.aim+u.a,g=(i.target?.y||0)-i.y,c=l*Du(1,.25+a*2.4),x=i.x+ki(d)*(c/2+.4)+El(d)*u.side,m=i.z-El(d)*(c/2+.4)+ki(d)*u.side;h.position.set(x,i.y+.06+g*Du(1,c/2/l),m),h.rotation.set(Math.atan2(g,l),-d,0,"YXZ"),h.scale.set(u.w,1,c);let p=Dx((t.p.x-i.x)*El(d)+(t.p.z-i.z)*ki(d)-u.side),v=p>u.w/2+.2;h.material.color.setHex(u.safe?Mt.safe:i.locked?u.bend?16777215:v?Mt.safe:Mt.dodge:16753198),h.material.opacity=u.safe?.55+.25*ki(s*9):(i.locked?.95:.4+.3*a)*(u.wide?.42:1)})},e}function Ox(n){let e=new ct,t=Rl(e,n.spot,Mt.dodge,.8),i=Rl(e,n.ring,16773296,1);return e.sync=(s,r)=>{let o=Du(1,s.age/s.travel);e.position.set(s.tx,s.ty+.055,s.tz),t.scale.setScalar(s.r*2),t.material.opacity=(s.doomed?.5:.22)+.4*o+.1*ki(r*24),t.rotation.y=r*1.3,t.material.color.setHex(s.doomed?Mt.dodge:Mt.safe),i.material.color.setHex(s.doomed?16773296:Mt.safe),i.position.y=.02,i.scale.setScalar(s.r*2*(2.3-1.2*o)),i.material.opacity=.4+.6*o},e}function Fx(n){let e=new ct,t=new Qe(new Rt(1,1,.42,72,1,!0),gp({color:Mt.jump,side:Yt,opacity:.55,blending:gt})),i=new Qe(new Si(1,.02,6,80).rotateX(oa/2),gp({color:16774336})),s=Rl(e,n.ring,Mt.jump,.9);return e.add(t,i),e.sync=(r,o)=>{e.position.set(r.x,r.y,r.z),t.scale.set(r.r,1,r.r),t.position.y=.21,i.scale.set(r.r,1,r.r),i.position.y=.42,s.scale.setScalar(r.r*2.29),s.position.y=.035;let a=r.doomed?Mt.jump:Mt.safe;t.material.color.setHex(a),s.material.color.setHex(a),t.material.opacity=(r.doomed?.42:.2)+.14*ki(o*30)},e}function kx(n,e){let t=new ct,i=new mt(.97,1.75,.07),s=i.attributes.uv;for(let a=0;a<s.count;a++)s.setX(a,(n.wall+s.getX(a))/13);let r=new Qe(i,new dt({map:e.words})),o=Rl(t,e.ribbon,Mt.dodge,.8);return o.scale.set(1,1,1.6),t.add(r),t.sync=(a,l)=>{t.position.set(a.x,a.y-.95,a.z),t.rotation.y=-L2(a.vx,-a.vz);let h=Du(1,a.age*5);r.scale.y=h,r.position.y=.02+.875*h+.03*ki(l*8+a.wall),o.position.set(0,.05,-.9),o.material.color.setHex(a.doomed?Mt.dodge:Mt.safe)},t}var xp=n=>"#"+n.toString(16).padStart(6,"0"),{sin:Nu,cos:zx,PI:ci,min:yp,max:N2,hypot:U2}=Math;function Bx(n,e,t){let i=e.getContext("2d"),{p:s,room:r}=n,o=81/N2(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,ci*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(o,o),i.strokeStyle="#ddddee",i.lineWidth=2/o,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let a of r.terrain)i.fillStyle=a.style==="post"?"#bbcbdd":a.style==="ramp"?"#87accd":"#5c668d",i.fillRect(a.x-a.rx,a.z-a.rz,2*a.rx,2*a.rz);for(let a of[...r.pads,...r.prizes])a.wait||(i.fillStyle=a.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(a.x,a.z,5.25/o,0,2*ci),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-ci/2+s.a-t,-ci/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*Nu(14*n.time))+")";for(let a of n.foes.flatMap(l=>l.zones))i.save(),i.translate(a.x,a.z),a.r?(i.beginPath(),i.arc(0,0,a.r,0,ci*2),i.fill()):(i.rotate(a.a),i.fillRect(-a.w/2,-a.d/2,a.w,a.d)),i.restore();for(let a of r.blocks)a.hp?(i.fillStyle="#adc2d3",i.fillRect(a.x-a.r,a.z-a.r,2*a.r,2*a.r)):a.drop&&(i.fillStyle=a.loot?"#51fbff":"#67ff80",i.fillRect(a.x-.21,a.z-.56,.42,1.12),i.fillRect(a.x-.56,a.z-.21,1.12,.42));for(let a of n.shots)if(!(a.gone||a.fake)){if(i.fillStyle=i.strokeStyle=a.disc?a.reflected?"#67fff5":"#ffb330":xp(Cl(a)),a.ring){i.lineWidth=5/o,i.beginPath(),i.arc(a.x,a.z,a.r,0,2*ci),i.stroke();continue}a.lob&&(i.lineWidth=3/o,i.beginPath(),i.arc(a.tx,a.tz,a.r,0,2*ci),i.stroke()),i.beginPath(),i.arc(a.x,a.z,(a.disc?7:a.mail?6:4.7)/o,0,2*ci),i.fill()}if(n.jesse){let{x:a,z:l,mark:h}=n.jesse;h&&(i.beginPath(),i.arc(h.x,h.z,h.r,0,2*ci),i.fillStyle="#f73590aa",i.fill(),i.strokeStyle="#ff98da",i.lineWidth=2/o,i.stroke()),i.save(),i.translate(a,l),i.rotate(s.a),yo(i,0,0,10.5/o),i.restore()}for(let a of n.living)i.save(),i.translate(a.x,a.z),i.rotate(s.a+ci/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/o,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore();i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/o,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function Gx(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?yp(1,n.slow*2):n.focus?n.focus/.49:Nu(n.rush/.235*ci);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,l=(.56+a*.5)*yp(480/(.001+Math.abs(zx((o+1)*2.4))),270/(.001+Math.abs(Nu((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(l,0),t.lineTo(l+270,2+o%7),t.lineTo(l+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function Hx(n,e,t){let i=e.getContext("2d"),{p:s}=n;if(i.clearRect(0,0,512,512),!(n.result||n.introTime)){i.save(),i.translate(256,256),i.lineCap="round";for(let r of n.shots){if(r.back||r.reflected||r.fake||r.gone||r.ring||r.mail==="phish"||r.mail==="gold")continue;let o=(r.lob?r.tx:r.x)-s.x,a=(r.lob?r.tz:r.z)-s.z,l=U2(o,a);if(l>11||r.lob&&l>r.r+1.4)continue;let h=Math.atan2(Nu(Math.atan2(o,-a)-s.a),zx(Math.atan2(o,-a)-s.a));if(Math.abs(h)<t*.92||!r.homing&&!r.mail&&!r.disc&&!r.lob&&r.vx*o+r.vz*a>0)continue;let f=fo(n,r);if(f&&!f.hit&&!f.aiming)continue;let u=f?.hit?1-yp(1,f.t/1.6):1-l/11,d=.05+.13*u;i.globalAlpha=.35+.65*u,i.lineWidth=6+13*u,i.strokeStyle=f?.hit?xp(Mt.dodge):xp(Cl(r)),i.beginPath(),i.arc(0,0,206,h-ci/2-d,h-ci/2+d),i.stroke()}i.restore()}}function O2(n,e){for(let t of[-1,1]){let i=(e-(t>0?.072:0))/.52;if(i<0||i>=1)continue;n.save(),n.globalAlpha=.88*Math.min(1,(1-i)*2.7),n.translate(640+t*320,346+t*38+i*i*74),n.scale(1280/innerWidth,720/innerHeight);let s=Math.min(innerWidth,innerHeight)*(.075+.04*(1-i)**7);n.rotate(t*.32),yo(n,0,0,s),n.fillStyle="#ff8ac0";for(let r=0;r<3;r++)n.save(),n.translate((r-1)*s*(1+1.19*i),-s*(1.29+i*1.5+r%2*.47)),n.scale(s*.25,s*.25),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59),n.bezierCurveTo(.54,-1.56,2,-.27,0,1),n.fill(),n.restore();n.restore()}}function Vx(n,e,t){if(t.hidden=!n.denied,n.denied){let h=n.paperStamp?"\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3":"DENIED";t.textContent!==h&&(t.textContent=h,t.lang=n.paperStamp?"he":"en");let f=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*f**8)+")",t.style.opacity=Math.min(.95,3*f)}let i=n.jesse,s=i?.mode==="rest"&&i.hug&&i.t*i.duration<.6;if(e.hidden=!n.impact&&!n.stinger&&!s,e.hidden)return;let r=e.getContext("2d"),o=n.impact/.45,a=1-o;if(r.clearRect(0,0,1280,720),s&&O2(r,i.t*i.duration),n.stinger){let h=n.stinger/.49,f=n.enemyBearing-n.p.a;r.save(),r.translate(640,360),r.rotate(f-1.571),r.globalAlpha=Math.min(1,h*2.7);let u=95+24*h;r.beginPath(),r.arc(0,0,u,-.56,.56),r.lineTo(u+14,0),r.closePath(),r.fillStyle="#e70b36",r.strokeStyle="#480c24",r.lineWidth=4,r.stroke(),r.fill(),r.beginPath(),r.arc(0,0,u-9,-.36,.36),r.strokeStyle="#ff6553",r.lineWidth=4,r.stroke(),r.restore(),r.save(),r.globalAlpha=Math.min(1,2.4*h),r.textAlign="center",r.lineWidth=6,r.strokeStyle="#36061b",r.fillStyle="#ff675f",r.font="italic 38px Impactful";let d=552,g=440+36*(1-h);r.strokeText("\u2212"+n.hitScore,d,g),r.fillText("\u2212"+n.hitScore,d,g),r.restore()}if(!n.impact)return;r.save(),r.translate(640+n.thump*164,353);let l=r.createRadialGradient(0,0,10,0,0,565);l.addColorStop(0,"#fffef5"),l.addColorStop(.6,"#fee08c"),l.addColorStop(1,"#ff5f00"),r.fillStyle=l,r.globalAlpha=.5*o**9,r.fillRect(-840,-520,1680,1040);for(let h=0;h<33;h++){let f=h*2.4,u=170+Math.sin(9*h)*106+a*296;r.save(),r.rotate(f),r.globalAlpha=o*.92,r.fillStyle=h%3?"#fcf5bf":"#53f5ff",r.beginPath(),r.moveTo(u,0),r.lineTo(u+69,-13),r.lineTo(u+35,-3),r.lineTo(u+410,14),r.closePath(),r.fill(),r.restore()}for(let h=0;h<8;h++){r.save(),r.rotate(h*.79),r.globalAlpha=o**.9,r.strokeStyle="#fff6c9",r.lineWidth=2.6,r.beginPath(),r.moveTo(46,0);for(let f=1;f<8;f++){let u=49+f*69,d=Math.sin(f*4+h)*31;r.lineTo(u,d),f%2===1&&(r.lineTo(u+17,d+40),r.lineTo(u+66,d+53),r.moveTo(u,d))}r.stroke(),r.restore()}r.restore()}function aa(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=a;let h=0;for(let f=0;f<n.length;++f){let u=n[f],d=0,g=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let c in u.attributes){if(!i.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(u.attributes[c]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let c in u.morphAttributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[c].length!==n[0].morphAttributes[c].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+c+'" morph attribute.'),null;o[c]===void 0&&(o[c]=[]),o[c].push(u.morphAttributes[c]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let c;if(t)c=u.index.count;else if(u.attributes.position!==void 0)c=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,c,f),h+=c}}if(t){let f=0,u=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let c=0;c<g.count;++c)u.push(g.getX(c)+f);f+=n[d].attributes.position.count}l.setIndex(u)}for(let f in r){let u=Wx(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let g=[];for(let x=0;x<o[f].length;++x)g.push(o[f][x][d]);let c=Wx(g);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(c)}}}return l}function Wx(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let f=n[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?ei:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new Qt(o,t,i),l=0;for(let h=0;h<n.length;++h){let f=n[h];if(f.isInterleavedBufferAttribute){let u=l/t;for(let d=0,g=f.count;d<g;d++)for(let c=0;c<t;c++){let x=f.getComponent(d,c);a.setComponent(d+u,c,x)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var F2=new Float64Array(1),CR=new Int32Array(F2.buffer);var{sin:Mi,cos:la,PI:Tn}=Math;function Xx(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:l,ao:h,pool:f,geo:u,material:d,mesh:g,scene:c,mat:x,maps:m,machines:p,light:v,add:S,color:_,edge:T,black:M,gold:y,ivory:b,blue:N,tint:R,decal:I,slogans:C}=e,{level:E,room:D}=n,{w:k,h:z}=D,O=E===0||E===6,H=E===2,B=R(_,.21),q=R(_,.67),oe=x({map:v,color:_,...S,opacity:.76}),pe=x({map:m[n.data.emblem],alphaTest:.18});for(let Be of D.terrain){if(Be.style!=="post")continue;let{x:Q,z:de,height:Ie,rx:le}=Be;if(l(f,Q,.019,de,4.1,4.1),O){t(Q,Ie/2,de,.79*le,Ie,M,!1,.68*le);for(let Le=0;Le<12;Le++){let Ge=Le*Tn/6;t(Q+la(Ge)*.74*le,Ie*.53,de+Mi(Ge)*.74*le,.055,Ie-.68,Le%3===0?y:q,Le%3===0,.042,7)}for(let Le of[.14,.36,.69,Ie-.89,Ie-.63,Ie-.26])t(Q,Le,de,le,.21,q,!1,le*.94),t(Q,Le+.105,de,le,.035,b,!0);t(Q,Ie+.13,de,le*1.24,.56,M,!1,le*1.38),t(Q,Ie+.14,de,le*1.28,.16,_,!0),t(Q,(Ie+7.5)/2,de,.36,7.5-Ie,B)}else if(E===8){o(Q,Ie*.5,de,le*1.94,Ie,le*1.94,M);for(let Le of[-1,1]){for(let Ge=0;Ge<5;Ge++){let pt=.58+Ge*1.02;o(Q,pt,de+Le*.97*le,1.76*le,.955,.06,Ge%2?1916246:3166832),o(Q,pt+.26,de+Le*(le+.03),.68,.087,.093,q),o(Q,pt+.29,de+Le*(le+.055),.63,.036,.065,b,!0),o(Q,pt-.17,de+Le*(le+.01),.61,.23,.041,Ge===4?T:10076103);for(let qe of[0,1])o(Q,pt-.13-.08*qe,de+Le*(le+.034),qe?.27:.44,.036,.013,M)}for(let Ge of[-1,1])o(Q+Ge*.92*le,Ie*.5,de+Le*.96*le,.041,Ie-.03,.08,_,!0);I(pe,Q+Le*(le+.01),3.68,de,1.36,1.36,Le*Tn/2)}o(Q,Ie-.09,de,2*le,.13,2*le,_,!0);for(let Le=0;Le<6;Le++){let Ge=Mi(Le*1.5+Q+de)*.24;o(Q,Ie+.09+Le*.173,de,1.14,.155,.85,b,!1,Ge),o(Q,Ie+.166+Le*.173,de,1.18,.024,.92,Le%2?T:q,!1,Ge)}}else if(E===4||E===7){for(let Le of[-1,1])for(let Ge of[-1,1]){let pt=Ge===1?0:Tn/2;t(Q+Le*le*.77,3.56,de+Ge*le*.77,.071,7.12,q);for(let qe=0;qe<8;qe++)o(Q+Le*Mi(pt)*le*.77,.45+.88*qe,de+Le*la(pt)*le*.77,Math.hypot(1.54*le,.89),.051,.051,qe%2?_:B,!0,pt,qe%2?.76:-.76)}if(E===4){o(Q,1.3,de,2*le,2.6,2*le,M);for(let Le of[-1,1])for(let Ge of[.66,1.86])for(let pt=0;pt<4;pt++){let qe=.58-.14*pt;i(pt===1?r:s,new Rt(qe,qe,.06,24).rotateX(Tn/2),[3817819,T,1446696,5261147][pt],Q,Ge,de+Le*(le+pt*.062))}}}else{t(Q,.5*Ie,de,le,Ie,E===2?T:M,!1,le,10);for(let Le of[.21,.44,2.75,3.09,Ie-.44,Ie-.09])t(Q,Le,de,le*1.1,.17,M),t(Q,Le+.012,de,le*1.13,.054,_,!0);for(let Le of[-1,1])if(I(pe,Q,1.63,de+Le*(le+.016),le*1.46,le*1.46,Le===1?0:Tn),E===3||E===5||E===9)for(let Ge=0;Ge<11;Ge++)o(Q+Le*(le+.014),.59+Ge*.174,de,.034,.078,le*1.18,Ge%4?_:T,!0),o(Q+Le*le*.82,.59+Ge*.174,de+le*.64,.095,.081,.09,Ge%3?T:b,!0)}a(_,Q,3.17,de,2.53,.48)}let We=E===1?4.63:4.96,j=-z*.69,fe=new ct;c.add(fe),fe.position.set(0,We,j);let ve=d({color:y,emissive:8406551,flatShading:!0}),Fe=x({color:b});function ae(Be,Q,de=0,Ie=0,le=0){return g(Q,u(Be),de,Ie,le,fe)}function He(Be,Q,de){return ae(new Si(Be,Q,8,48),de)}if(E===0){ae(new Rt(1.14,1.04,.55,16),ve,0,-.29);for(let Be of[-.55,-.07])He(1.11,.058,Fe).rotation.x=Tn/2;for(let Be=0;Be<10;Be++){let Q=Be*Tn/5,de=Be%2?.64:1.12;ae(new Qs(.46,de,4),ve,Mi(Q)*1.134,de*.5-.12,la(Q)*1.134).rotation.y=Q,ae(new Ko(.115),Fe,Mi(Q)*1.13,de-.07,la(Q)*1.13),ae(new Ko(.166),x({color:16719984}),Mi(Q)*1.14,-.3,la(Q)*1.14)}fe.rotation.x=.21}else if(E===1)ae(new Rt(1.72,1.72,.14,48),ve),ae(new os(1.73,48),x({map:m.planet,side:Yt}),0,.079).rotation.x=-Tn/2,He(2.03,.031,Fe).rotation.x=Tn/2,He(2.24,.023,x({color:N})).rotation.x=1.29,ae(new il(.29,1),ve,2.04),fe.rotation.x=.47;else if(E===3||E===7){let Be=ae(new rl(1,32,16),E===3?ve:Fe);Be.scale.y=E===3?1.33:1;for(let Q=0;Q<3;Q++)He(1.53+Q*.23,.032,x({color:Q===1?T:_})).rotation.set(1.22,.6,Q*Tn/3)}else if(E===8){let Be=x({color:529197}),Q=x({color:_});ae(new Rt(1.41,1.41,.23,48).rotateX(Tn/2),Be),He(1.41,.092,ve),He(1.56,.026,Q);for(let qe=0;qe<12;qe++){let cn=qe*Tn/6;ae(new mt(qe%3?.063:.13,qe%3?.15:.26,.03),qe%3?Fe:Q,1.18*Mi(cn),1.18*la(cn),.136).rotation.z=-cn}let de=(qe,cn,en,bn)=>ae(new mt(cn,qe,.04).translate(0,qe*.5-.09,0),en,0,0,bn),Ie=de(.81,.14,Fe,.18),le=de(1.16,.094,Q,.23),Le=de(1.39,.037,x({color:16730692}),.28);ae(new Rt(.121,.121,.09,20).rotateX(Tn/2),ve,0,0,.31);let Ge=0,pt=0;p.push(qe=>{Ge+=Math.max(0,qe-pt)*(n.host.enraged?2:1),pt=qe,Q.color.set(n.host.enraged?16736399:_),Ie.rotation.z=-Tn*(9+Ge/60)/6,le.rotation.z=-Tn*Ge/30,Le.rotation.z=-Tn*Ge*2})}else He(1.39,.094,ve),He(1.58,.028,Fe),ae(new os(1.38,48),x({color:M})),ae(new _t(2.24,2.24),pe,0,0,.05);if(a(_,0,0,0,5.84,.38,fe),p.push(Be=>{fe.position.y=We+.17*Mi(Be*1.9),fe.rotation.y=E===0||E===1||E===3||E===7?Be*.61:.38*Mi(Be*1.41),fe.rotation.z=.132*Mi(Be*1.32)}),!H)for(let Be of[-1,1]){let Q=Be*z*.48;o(0,6.76,Q,1.85*k,.48,.67,M),o(0,6.52,Q,1.85*k,.072,.74,T,!0);for(let de=-3;de<=3;de++){let Ie=de*k*.244;t(Ie,6.23,Q,.37,.55,M,!1,.26),t(Ie,5.99,Q,.345,.097,_,!0),I(oe,Ie,5.97,Q+.33,2.74,2.74),l(f,Ie,.018,Q,5.73,4.2)}}if(E===4)for(let Be of[-1,1])for(let Q=0;Q<11;Q++){let de=Be*(2.56+Q*.52),Ie=g(x({color:Q%3===0?T:_}),u(new mt(.34,1,.22)),de,2.36,-8.6);p.push(le=>{let Le=.37+(1+Mi(Q*.81+le*7))*(.46+n.host.pulse*2.52);Ie.scale.y=Le,Ie.position.y=1.4+Le/2})}if(E===5||E===3)for(let Be of[-1,1]){let Q=Be*(E===3?6.66:4.21);o(Q,5.21,0,.45,.41,z*1.8,M),o(Q,5,0,.46,.073,z*1.8,_,!0);for(let de=0;de<5;de++){let Ie=z*(de-2)*.335;t(Q,4.66,Ie,.029,.79,b);let le=new Ot(new Ct({map:m[E===5?5:2],transparent:!0,depthWrite:!1}));c.add(le),e.surface.push(le.material),le.position.set(Q,3.93,Ie),le.scale.setScalar(1.07),p.push(Le=>{le.material.rotation=.14*Mi(Le*2+de)})}}for(let Be of[-1,1]){let Q=Be*(k-.49);o(Q,3.97,0,.15,1.04,8,M),I(C[Be<0?0:1],Q-Be*.085,3.97,0,7.68,.92,-Be*Tn/2)}}var{PI:zi,sin:vp,cos:k2,abs:UR,max:_p,min:z2}=Math,B2=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["ROOM 09   /   QUICK SYNC","SLIDE 1 OF 614   /   WELCOME"],["MODEL WEIGHTS   /   DO NOT SIT","CONTEXT WINDOW   \u2191   SEA VIEW"]];function qx(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:l,data:h}=n,{w:f,h:u}=l,{color:d,base:g}=h,c=n.level,x=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45","#2fe6e0"][c],m="#5bffff",p="#fff4c4",v="#ffae30",S="#0c0c22",_=(Y,L)=>new Ze(Y).multiplyScalar(L),T=new Map,M=(Y={})=>{let L=new al(Y);return r.push(L),L},y=M({vertexColors:!0,flatShading:!0}),b=t({vertexColors:!0});e.add(new Br(13820415,14990335,1.41));let N=new ir(16772570,2.21);N.position.set(6,13,9),e.add(N);let R=new ir(d,1.64);R.position.set(-7,4,-5),e.add(R);let I=new Gr(16755298,0,5.25);e.add(I),o.push(Y=>{let L=n.p;I.position.set(L.x+vp(L.a)*.9,L.y+.7,L.z-k2(L.a)*.9),I.intensity=_p(0,1-10*(Y-n.shotAt))*6});let C=Y=>(r.push(Y),Y);function E(Y,L,me,ye,Se,ee=e){let Ye=new Qe(L,Y);return ee.add(Ye),Ye.position.set(me,ye,Se),Ye}function D(Y,L,me,ye,Se,ee,Ye=0){L.rotateY(Ye),L.translate(ye,Se,ee);let Ee=new Ze(me),Pe=L.attributes.position,P=new Qt(new Float32Array(3*Pe.count),3);for(let w=0;w<Pe.count;w++)P.setXYZ(w,Ee.r,Ee.g,Ee.b);L.setAttribute("color",P),T.has(Y)||T.set(Y,[]),T.get(Y).push(L)}function k(Y,L,me,ye,Se,ee,Ye,Ee=!1,Pe=0,P=0){D(Ee?b:y,new mt(ye,Se,ee).rotateZ(P),Ye,Y,L,me,Pe)}function z(Y,L,me,ye,Se,ee,Ye=!1,Ee=ye,Pe=16){D(Ye?b:y,new Rt(Ee,ye,Se,Pe),ee,Y,L,me)}function O(Y,L,me,ye,Se,ee,Ye=0){D(Y,new _t(Se,ee).rotateX(-zi/2),16777215,L,me,ye,Ye)}function H(Y,L,me,ye,Se,ee,Ye=0){D(Y,new _t(Se,ee),16777215,L,me,ye,Ye)}let B={transparent:!0,depthWrite:!1,blending:gt},q=s(128,128,Y=>{let L=Y.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"#ffffffff"),L.addColorStop(.29,"#ffffff73"),L.addColorStop(.62,"#ffffff22"),L.addColorStop(1,"#ffffff00"),Y.fillStyle=L,Y.fillRect(0,0,128,128)}),oe=new Map;function pe(Y,L,me,ye,Se,ee=.6,Ye=e){let Ee=Y+":"+ee;if(!oe.has(Ee)){let P=new Ct({map:q,color:Y,opacity:ee,...B});r.push(P),oe.set(Ee,P)}let Pe=new Ot(oe.get(Ee));return Pe.position.set(L,me,ye),Pe.scale.setScalar(Se),Ye.add(Pe),Pe}let We=t({map:q,color:d,...B,opacity:.55}),j=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),fe=t({map:q,color:m,...B,opacity:.7}),ve=s(512,512,(Y,L)=>{Y.fillStyle=S,Y.fillRect(0,0,L,L);for(let me=0;me<4;me++)for(let ye=0;ye<4;ye++){let Se=me*128,ee=ye*128;Y.fillStyle=g,Y.fillRect(Se+1,ee+1,126,126),Y.fillStyle=(me+ye)%2?"#b9b5fa1a":"#15123738",Y.fillRect(Se+1,ee+1,126,126),Y.fillStyle="#fafaff40",Y.fillRect(Se+2,ee+2,124,2),Y.fillRect(Se+2,ee+2,2,124),Y.fillStyle="#00002175",Y.fillRect(Se+2,ee+123,124,3);for(let Ye=0;Ye<12;Ye++)Y.fillRect(Se+8+Ye*9,ee+106,5,5);Y.fillStyle=d+"60";for(let Ye of[8,116])for(let Ee of[8,116])Y.fillRect(Se+Ye,ee+Ee,4,4)}});ve.wrapS=ve.wrapT=As,ve.anisotropy=8;let Fe=M({map:ve}),ae=s(512,256,Y=>{let L=Y.createLinearGradient(0,0,0,256);L.addColorStop(0,"#09091d"),L.addColorStop(.3,g),L.addColorStop(.75,"#131426"),L.addColorStop(1,"#000211"),Y.fillStyle=L,Y.fillRect(0,0,512,256),Y.lineWidth=6,Y.strokeStyle=S,Y.strokeRect(4,2,504,252),Y.strokeStyle=d+"72",Y.lineWidth=2,Y.strokeRect(24,38,464,184);for(let Se=0;Se<2;Se++){let ee=Se*398+30;Y.fillStyle="#000519",Y.fillRect(ee,48,55,148);for(let Ye=0;Ye<8;Ye++)Y.fillStyle="#384364",Y.fillRect(ee+2,53+Ye*18,51,8),Y.fillStyle="#73779c",Y.fillRect(ee+2,53+Ye*18,51,2)}for(let Se of[102,389])for(let ee of[51,169])Y.fillStyle="#737290",Y.fillRect(Se,ee,14,14);Y.fillStyle=d,Y.fillRect(29,14,451,5),Y.fillStyle=x,Y.fillRect(25,228,462,6),Y.save(),Y.translate(256,128);for(let Se=0;Se<4;Se++)Y.rotate(zi/2),Y.fillStyle=d+"70",Y.fillRect(-64,-64,105,4);let me=i[h.emblem],ye=me.image;Y.drawImage(ye,ye.width*me.offset.x,ye.height*(1-me.offset.y-me.repeat.y),ye.width*me.repeat.x,ye.height*me.repeat.y,-52,-52,104,104),Y.restore()});ae.wrapS=As,ae.anisotropy=4;let He=M({map:ae}),Be=s(256,512,(Y,L,me)=>{Y.fillStyle="#13152a",Y.fillRect(0,0,L,me);for(let ye of[6,231]){Y.fillStyle=d,Y.fillRect(ye,0,19,me),Y.fillStyle=S;for(let Se=0;Se<512;Se+=32)Y.fillRect(ye,Se,19,9)}for(let ye=8;ye<me;ye+=32)Y.fillStyle="#343249",Y.fillRect(33,ye,190,8);for(let ye=0;ye<3;ye++)Y.strokeStyle=ye===1?"#fffdd1":d,Y.lineWidth=16,Y.beginPath(),Y.moveTo(63,ye*153+125),Y.lineTo(128,ye*153+66),Y.lineTo(193,ye*153+125),Y.stroke()});Be.anisotropy=8;let Q=t({map:Be});function de(Y){let L=s(768,110,(me,ye,Se)=>{me.fillStyle="#08091b",me.fillRect(0,0,ye,Se),me.fillStyle=x,me.fillRect(0,0,ye,6),me.fillRect(0,104,ye,6),me.font="67px Display",me.textAlign="center",me.fillStyle=p,me.fillText(Y,384,79,705),me.fillStyle=d;for(let ee of[7,748])me.fillRect(ee,17,13,76)});return L.anisotropy=4,t({map:L})}let Ie=B2[c].map(de);for(let Y of l.terrain){let{x:L,z:me,rx:ye,rz:Se,height:ee,style:Ye}=Y,Ee=ye*2,Pe=Se*2;if(O(j,L,.006,me,Ee*1.83+1.5,Pe*1.83+1.5),Ye==="post")continue;let P=new mt(Ee,ee,Pe),w=P.attributes.position,V=P.attributes.uv;for(let ne=0;ne<w.count;ne++){let J=xr(Y,L+w.getX(ne),me+w.getZ(ne));w.setY(ne,w.getY(ne)>0?_p(.002,J):0);let K=Math.floor(ne/4);V.setX(ne,V.getX(ne)*_p(1,Math.round((K<2?Pe:Ee)/2.48)))}P.computeVertexNormals(),D(He,P,16777215,L,0,me);let ie=new _t(Ee+.012,Pe+.012).rotateX(-zi/2),te=ie.attributes.position,ce=ie.attributes.uv;for(let ne=0;ne<te.count;ne++){let J=ce.getX(ne),K=ce.getY(ne);te.setY(ne,xr(Y,L+te.getX(ne),me+te.getZ(ne))+.009),Ye==="deck"?ce.setXY(ne,J*Ee/4,K*Pe/4):Y.az>0?ce.setXY(ne,1-J,1-K):Y.ax&&ce.setXY(ne,K,Y.ax>0?J:1-J)}if(ie.computeVertexNormals(),D(Ye==="deck"?Fe:Q,ie,16777215,L,0,me),Ye!=="ramp"){for(let ne of[-1,1]){for(let[J,K,ge]of[[ee-.12,.14,S],[ee-.057,.054,d],[.068,.048,x]])k(L,J,me+ne*Se,Ee+.045,K,.035,ge,!0),k(L+ne*ye,J,me,.035,K,Pe+.045,ge,!0);k(L,ee+.024,me+ne*(Se-.108),Ee-.13,.018,.038,d,!0),k(L+ne*(ye-.108),ee+.024,me,.038,.018,Pe-.13,d,!0),Pe>7&&Math.sign(L)!==ne&&H(Ie[L<0?1:0],L+ne*(ye+.028),.68,me,4.45,.61,ne*zi/2)}Ee>=5&&me!==0&&H(Ie[me>0?1:0],L,ee*.51,me-Math.sign(me)*(Se+.031),z2(Ee-.6,5.2),.64,me<0?0:zi)}}let le=s(384,384,Y=>{Y.translate(192,192);for(let[L,me,ye]of[[182,8,m],[166,15,"#187dab"],[141,4,p]])Y.beginPath(),Y.arc(0,0,L,0,2*zi),Y.lineWidth=me,Y.strokeStyle=ye,Y.stroke();for(let L=0;L<4;L++){Y.rotate(zi/2),Y.lineWidth=15,Y.strokeStyle=m;for(let me of[84,120])Y.beginPath(),Y.moveTo(-46,me-35),Y.lineTo(0,me),Y.lineTo(46,me-35),Y.stroke()}}),Le=t({map:le,alphaTest:.4}),Ge=t({color:m,...B}),pt=C(new Si(.858,.018,5,32).rotateX(zi/2));for(let{x:Y,z:L}of l.pads){z(Y,.035,L,1,.07,S),z(Y,.047,L,1.018,.028,m,!0),O(Le,Y,.076,L,1.97,1.97),O(fe,Y,.081,L,3.6,3.6);let me=E(Ge,pt,Y,.2,L);pe(m,Y,.18,L,1.97,.58),o.push(ye=>{let Se=ye*1.32%1;me.position.y=.12+.46*Se,me.scale.setScalar(1-.32*Se),Ge.opacity=.81*(1-Se)})}let qe=s(192,192,(Y,L,me)=>{Y.fillStyle=S,Y.beginPath(),Y.arc(96,96,92,0,2*zi),Y.fill(),Y.lineWidth=8,Y.strokeStyle=v,Y.stroke(),Y.fillStyle=p,Y.textAlign="center",Y.font="96px Impactful",Y.fillText("2\xD7",96,136)}),cn=C(new os(.435,32)),en=t({map:qe}),bn=C(new Rt(.46,.46,.125,24).rotateX(zi/2)),Jn=M({color:v,emissive:8139778,flatShading:!0});for(let Y of l.prizes){let{x:L,z:me,y:ye}=Y,Se=new ct;e.add(Se),Se.position.set(L,0,me),E(Jn,bn,0,0,0,Se);for(let ee of[-1,1])E(en,cn,0,0,.067*ee,Se).rotation.y=ee<0?zi:0;pe(v,0,0,0,2.66,.67,Se),O(We,L,ye+.032,me,2.2,2.2),o.push(ee=>{Se.visible=!Y.wait&&Math.hypot(L-n.host.x,me-n.host.z)>1.25,Se.position.y=ye+.87+.128*vp(ee*3.82+L),Se.rotation.y=ee*2.14+L,Se.rotation.z=.145*vp(3*ee)})}Xx(n,{surface:r,cylinder:z,stamp:D,painted:y,lit:b,box:k,glow:pe,flat:O,ao:j,pool:We,geo:C,material:M,mesh:E,scene:e,mat:t,maps:i,machines:o,light:q,add:B,color:d,edge:x,black:S,gold:v,ivory:p,blue:m,tint:_,decal:H,label:de,slogans:Ie});for(let[Y,L]of T){let me=C(aa(L));E(Y,me,0,0,0);for(let ye of L)ye.dispose()}}var{hypot:Yx,min:Il,max:G2,sin:H2,PI:BR}=Math,Pl=130;function Zx(n,e){e.road=n(64,64,(t,i,s)=>{t.fillStyle="#ffffff66",t.fillRect(0,0,i,s),t.fillStyle="#fff",t.fillRect(0,0,7,s),t.fillRect(i-7,0,7,s),t.lineWidth=11,t.strokeStyle="#fff",t.lineJoin="miter",t.beginPath(),t.moveTo(13,16),t.lineTo(i/2,42),t.lineTo(i-13,16),t.stroke()}),e.road.wrapT=As}function V2(n){let e=new nn,t=new Qt(new Float32Array(Pl*6),3),i=new Qt(new Float32Array(Pl*4),2),s=[];for(let o=0;o<Pl-1;o++)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);e.setAttribute("position",t),e.setAttribute("uv",i),e.setIndex(s);let r=new Qe(e,new dt({map:n.road,transparent:!0,depthWrite:!1,side:Yt,color:Mt.dodge}));return r.frustumCulled=!1,r.renderOrder=2,r}function Jx(n){let e=new ct,t=V2(n),i=new Ot(new Ct({map:n.ring,transparent:!0,depthWrite:!1,color:Mt.dodge,blending:gt}));i.renderOrder=4,e.add(t,i);let s=0,r=0;function o(a,l,h){let f=t.geometry.attributes.position,u=t.geometry.attributes.uv,d=Il(Pl,l.length),g=0;for(let c=0;c<d;c++){let x=l[G2(0,c-1)],m=l[Il(d-1,c+1)],p=l[c],v=m.x-x.x,S=m.z-x.z,_=Yx(v,S)||1;c&&(g+=Yx(p.x-l[c-1].x,p.z-l[c-1].z));let T=et(a.room,p.x,p.z,0,p.y+.1)+.075,M=S/_*h/2,y=-v/_*h/2;f.setXYZ(c*2,p.x-M,T,p.z-y),f.setXYZ(c*2+1,p.x+M,T,p.z+y),u.setXY(c*2,0,g/.62),u.setXY(c*2+1,1,g/.62)}f.needsUpdate=u.needsUpdate=!0}return e.sync=(a,l,h)=>{let f=fo(a,l);if(e.visible=!!f?.path,!e.visible)return;let u=f.hit?.36:.11;(s!==f.version||r!==u)&&(s=f.version,r=u,o(a,f.path,u));let d=Il(Pl,f.path.length),g=0,c=d-1;for(;g<d-2&&f.path[g+1].t<=f.past;)g++;if(f.hit)for(;c>g+1&&f.path[c-1].t>f.past+f.t+.12;)c--;t.geometry.setDrawRange(g*6,(c-g)*6);let x=1-Il(1,f.t/1.1);t.material.color.setHex(f.hit?Mt.dodge:Mt.safe),t.material.opacity=f.hit?.62+.3*x+.08*H2(h*22):.5,i.visible=f.hit&&!l.lob,i.visible&&(i.position.set(l.x,l.y,l.z),i.scale.setScalar(.62+1.15*Il(1,f.t)),i.material.opacity=.5+.5*x,i.material.rotation=h*3)},e}var{sin:hi,cos:bp,PI:Ll,min:Ou,max:Uu,hypot:W2}=Math,Bi=(n,e,t)=>{let i=Ou(1,Uu(0,(t-n)/(e-n)));return i*i*(3-2*i)},Kx=[.4,.68,1];function $x(n,e){e.smoke=n(48,48,t=>{for(let i=0;i<26;i++){let s=i*2.4,r=1.1*Math.sqrt(i)*2.6,o=9.5-i*.17;t.fillStyle=i%3?"#ffffff3a":"#d9d5ea40",t.beginPath(),t.arc(24+bp(s)*r,24+hi(s)*r,o,0,2*Ll),t.fill()}}),e.smoke.magFilter=Nt,e.halo=n(128,128,t=>{let i=t.createRadialGradient(64,64,2,64,64,63);i.addColorStop(0,"#fff"),i.addColorStop(.25,"#ffffffb0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,128,128)}),e.beams=n(256,256,t=>{t.translate(128,128);let i=t.createRadialGradient(0,0,8,0,0,127);i.addColorStop(0,"#ffffffd0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i;for(let s=0;s<14;s++){let r=s*Ll/7,o=.07+.05*(s%3);t.beginPath(),t.moveTo(0,0),t.lineTo(bp(r-o)*128,hi(r-o)*128),t.lineTo(bp(r+o)*128,hi(r+o)*128),t.fill()}}),e.blank=n(4,4,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s)})}function X2(n,e,t=8.5){let i=0;Et.booms.forEach((r,o)=>{if(n<r)return;let a=Ou(1,(n-r)/.34),l=o?Kx[o-1]:0;i=l+(Kx[o]-l)*(1+1.7*(a-1)**3+.7*(a-1)**2)});let s=Bi(Et.shrink,Et.reveal,n);return i*t+(e-i*t)*s}function jx(n){let e=new ct,t=(f,u,d,g)=>{let c=new Ot(new Ct({map:f,transparent:!0,depthWrite:!1,depthTest:!1,color:d,opacity:0,...g?{blending:gt}:{alphaTest:.012}}));return c.renderOrder=u,e.add(c),c},i=new Qe(new _t(1,1),new dt({map:n.blank,color:197132,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));i.renderOrder=5,e.add(i);let s=t(n.beams,6,16758344,!0),r=t(n.halo,6,16762726,!0),o=t(n.sasson0,8,459791),a=Array.from({length:34},(f,u)=>{let d=u%2;return{s:t(n.smoke,d?9:7,16777215),front:d,side:hi(u*12.9)*.5+(u%7-3)*.74,y:.2+(u*.618%1)**1.5*4.4,size:1.9+u*.37%1*2.1,at:u*.271%1*1.15,spin:(u%5-2)*.12,tilt:u*1.7}}),l=Array.from({length:12},(f,u)=>{let d=new Qe(new _t(1,1),new dt({map:n.smoke,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0}));return d.rotation.x=-Ll/2,d.renderOrder=9,e.add(d),{m:d,side:(u%6-2.5)*1.45,near:u<6?1.1:2.3+.5*hi(u*3),size:3.4+u%3}}),h=Array.from({length:32},(f,u)=>({s:t(n.blank,10,u%4?16763730:5894911,!0),k:u*.618%1,side:(u*.383%1-.5)*7,v:.16+u*.27%1*.2}));return e.sync=(f,u,d,g)=>{let c=f.t,x=W2(f.x-u.x,f.z-u.z)||1,m=(f.x-u.x)/x,p=(f.z-u.z)/x,v=Ou(x,5.4),S=x-v,_=Ou(f.y,u.y),T=1.2,M=(E,D,k,z,O=1)=>E.position.set(f.x-p*D-m*(z+S*O),f.y+(_-f.y)*O+k,f.z+m*D-p*(z+S*O)),y=Bi(.9,2,c),b=Bi(Et.shrink,Et.hello,c),N=Bi(1.7,3.4,c)*(1-b);i.position.copy(d.position),i.quaternion.copy(d.quaternion),i.translateZ(-.1),i.scale.set(.9,.5,1),i.material.opacity=.7*Bi(.15,1.2,c)*(1-Bi(Et.reveal,Et.fight-.3,c));let R=1-Bi(Et.shrink,Et.reveal,c),I=.865+u.y-_+v*Math.tan(d.fov*Ll/360)*.93,C=X2(c,g,I/.7);M(s,0,2.7*T,-.7),s.scale.setScalar((12+hi(c*1.3))*T),s.material.rotation=c*.11,s.material.opacity=.62*N,M(r,0,2.6*T,-.6),r.scale.setScalar((8.8+.35*hi(c*2.1))*T),r.material.opacity=.92*N,o.visible=c>=Et.booms[0]&&c<Et.reveal,M(o,0,C*.469,0,R),o.scale.setScalar(Uu(.01,C)),o.material.opacity=.97;for(let E of a){let D=Bi(Et.smoke+E.at,Et.smoke+E.at+1.1,c),k=b*b,z=E.size*(.45+.55*D+.7*k)*T;M(E.s,E.side*(.6+.4*D+1.5*k)*T,Uu(z*.36,E.y*(.35+.65*D)*T)+.9*k+.1*hi(c*1.1+E.tilt),E.front?.7+.5*hi(E.tilt):-.35),E.s.scale.setScalar(z),E.s.material.rotation=E.tilt+c*E.spin,E.s.material.opacity=y*D*(1-b)*(E.front?E.y>1.9?.34:.72:.85);let O=N*Uu(0,1-Math.abs(E.side)/3.2);E.s.material.color.setRGB(.42+.5*O,.4+.27*O,.56-.12*O)}for(let[E,D]of l.entries()){let k=Bi(Et.smoke+.3,Et.smoke+2,c)*(1-b);M(D.m,(D.side+.3*hi(c*.5+E))*T,.05+E*.006,D.near*(.5+.5*k)),D.m.rotation.z=E*1.9+c*.07,D.m.scale.setScalar(D.size*T*(.6+.4*k)),D.m.material.opacity=.62*k,D.m.material.color.setRGB(.42+.4*N,.4+.2*N,.56-.1*N)}for(let E of h){let D=(E.k+c*E.v)%1;M(E.s,(E.side*(1-.35*D)+.35*hi(c*2+E.k*20))*T,D*5.4,.3*hi(E.k*40)),E.s.scale.setScalar(.035+.05*(E.k*7%1)),E.s.material.opacity=Bi(1.4,2.4,c)*(1-Bi(Et.reveal,Et.fight,c))*hi(D*Ll)}},e}function Qx(n,e){let t=n.look==="gold",i=t?8:0;return n.mode==="out"?e-n.outAt<.42?14:15:n.mode==="strip"?t?7:6:n.mode==="entrance"?0:n.leap?i+1:n.wind>0?n.move==="stomp"?11:t?8:3:n.anim>.12?n.move==="stomp"?12:t?9:4:n.flinch>0?i+5:n.speed>.4?i+1+Math.floor(n.stride*1.6)%2:i}var Dl=new G;function wi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Dl.copy(e),Dl[i]=0,Dl.normalize();let h=.5*o/(o+a),f=1-Dl.angleTo(n)/l;return Math.sign(Dl[t])===1?f*h:a/(o+a)+h+h*(1-f)}var Fu=class n extends mt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,h=new G,f=new G(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,c=u.length/6,x=new G,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[p+0]=f.x*Math.sign(l.x)+h.x*r,u[p+1]=f.y*Math.sign(l.y)+h.y*r,u[p+2]=f.z*Math.sign(l.z)+h.z*r,d[p+0]=h.x,d[p+1]=h.y,d[p+2]=h.z,Math.floor(p/c)){case 0:x.set(1,0,0),g[v+0]=wi(x,h,"z","y",r,i),g[v+1]=1-wi(x,h,"y","z",r,t);break;case 1:x.set(-1,0,0),g[v+0]=1-wi(x,h,"z","y",r,i),g[v+1]=1-wi(x,h,"y","z",r,t);break;case 2:x.set(0,1,0),g[v+0]=1-wi(x,h,"x","z",r,e),g[v+1]=wi(x,h,"z","x",r,i);break;case 3:x.set(0,-1,0),g[v+0]=1-wi(x,h,"x","z",r,e),g[v+1]=1-wi(x,h,"z","x",r,i);break;case 4:x.set(0,0,1),g[v+0]=1-wi(x,h,"x","y",r,e),g[v+1]=1-wi(x,h,"y","x",r,t);break;case 5:x.set(0,0,-1),g[v+0]=wi(x,h,"x","y",r,e),g[v+1]=1-wi(x,h,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:Yn,sin:vn,cos:zu,min:fs,max:Yr,exp:e1,pow:q2}=Math,Bt=1119012,ti=4542051,Ps=12176081,Gi=593176,r1=16738828,Bu=16758315,t1=34177,Tp=6422517,Ls,Ul,wp,ha,Ol,n1,Zr=0,ku=0,i1=0,Sp=0,Mp=0,ca=0,Nl=0;function Hi(n){let e=new ct;return n.add(e),e.userData.pieces=[[],[]],e}function ua(n,e,t,i,s,r,o=0,a=0,l=0,h=0){let f=e.index?e.toNonIndexed():e;f.rotateX(o),f.rotateY(a),f.rotateZ(l),f.translate(i,s,r);let u=new Ze(t),d=new Float32Array(f.attributes.position.count*3);for(let g=0;g<d.length;g+=3)u.toArray(d,g);f.setAttribute("color",new Qt(d,3)),n.userData.pieces[h].push(f)}function at(n,e,t,i,s,r,o,a,l=0,h=0,f=0){ua(n,l?new Fu(r,o,a,1,l):new mt(r,o,a),e,t,i,s,0,0,h,f)}function wt(n,e,t,i,s,r,o,a=0,l=12){ua(n,new Rt(r,r,o,l),e,t,i,s,Yn/2,0,0,a)}function Ap(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new dt({vertexColors:!0}):new ol({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new Qe(aa(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function Gu(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new zr(t);return i.colorSpace=Mn,i.magFilter=Nt,i}function s1(n){let e=Hi(Ls),t=Hi(e),i=Hi(e),s=Hi(e),r=Hi(e),o=n?t1:r1,a=n?16766309:Tp,l=(...x)=>at(e,...x);l(Bt,0,-.042,0,.138,.178,.219,.021),l(ti,0,.003,0,.141,.124,.181,.019),l(o,0,.008,.014,.148,.122,.15,.018),l(Gi,0,.013,.076,.14,.112,.052,.013),l(Ps,0,.014,.094,.129,.097,.024,.012),l(Bt,0,.015,.1,.121,.091,.02,.011),l(Gi,0,.019,.11,.108,.057,.009,.004),l(o,0,-.025,.101,.095,.01,.018,.003);for(let x of[-1,1]){let m=x*.073;l(Bt,m,0,-.035,.018,.085,.206,.005),l(o,m,.009,-.034,.023,.072,.186,.006),l(ti,m,.046,-.044,.017,.012,.155,.004),l(Gi,m*1.16,.014,-.038,.005,.027,.113);for(let p=0;p<5;p++)l(a,m*1.198,.014,-.08+p*.021,.003,.014,.012,0,0,1);for(let p of[-.021,.053])wt(e,ti,x*.053,p,.111,.005,.005,0,6),wt(e,Gi,x*.053,p,.114,.002,.002,0,6);l(Bt,x*.047,.074,-.036,.015,.034,.037,.004),l(a,x*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let x of[-1,1]){l(Gi,x*.063,.061,-.093,.024,.015,.077,.004);for(let m=0;m<5;m++)l(Bu,x*.063,.069,-.122+m*.015,.023,.003,.008,0,0,1);wt(e,Ps,x*.069,.053,.069,.012,.032,0,8),wt(e,Gi,x*.069,.053,.087,.007,.006,0,6),l(ti,x*.047,.071,.026,.009,.007,.089),l(Bt,x*.047,.071,.042,.014,.011,.016,.002)}l(ti,0,.053,-.152,.075,.016,.14,.003);for(let x=0;x<8;x++)l(Bt,0,.065,-.212+.015*x,.071,.015,.009);at(t,Gi,0,.062,.005,.076,.02,.158,.005),at(t,o,0,.074,.009,.067,.017,.129,.005);for(let x=0;x<6;x++)at(t,Bt,0,.083,-.041+.016*x,.046,.004,.009);at(t,a,0,.074,.075,.047,.007,.003,0,0,1),at(s,Bt,-.076,-.065,-.014,.066,.11,.129,.012),at(s,ti,-.083,-.051,-.014,.068,.079,.112,.008),at(s,Gi,-.09,-.049,-.014,.064,.058,.094,.006);for(let x=-1;x<=1;x++){let m=-.014+x*.03;at(s,a,-.122,-.047,m,.01,.041,.02,.004,0,1),at(s,Ps,-.121,-.021,m,.013,.01,.023,.003)}at(s,o,-.088,-.093,-.014,.073,.021,.119,.004),wt(r,Bt,-.053,-.083,-.187,.043,.135),ua(r,new Rt(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),at(r,ti,-.094,-.115,-.16,.072,.04,.091,.009,-.48),at(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let x=0;x<4;x++)at(r,Bt,-.065,-.05,-.235+x*.025,.049,.068,.023,.01,-.2),at(r,ti,-.083,-.04,-.235+x*.025,.016,.025,.021,.006,-.3);if(at(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){at(e,t1,0,-.01,-.202,.194,.143,.22,.024),at(e,Bt,0,.046,-.218,.176,.041,.176,.013);for(let x of[-1,1]){at(e,Ps,.049*x,.058,-.216,.063,.024,.166,.006),at(e,Gi,.049*x,.071,-.216,.042,.006,.148,.003),at(i,10897176,.05*x,.067,-.213,.029,.112,.122,.011),at(i,16758088,.05*x,.069,-.213,.031,.097,.11,.009),at(i,13070630,.05*x,.113,-.213,.047,.023,.129,.011),at(i,16762474,.05*x,.116,-.213,.039,.023,.116,.009);for(let m=-2;m<=2;m++)at(i,11752733,.05*x,.127,-.213+.018*m,.026,.004,.007);for(let m=-1;m<=1;m++){let p=m*.049;wt(r,Bt,x*.049,p,-.375,.026,.162);for(let v=0;v<4;v++)wt(r,16736790,x*.049,p,-.322-.022*v,.027,.01,1);wt(r,ti,x*.049,p,-.425,.032,.042),wt(r,Bu,x*.049,p,-.438,.033,.011)}at(e,Ps,x*.095,.006,-.187,.022,.106,.173,.008);for(let m=0;m<5;m++)at(e,Bt,x*.105,.01,-.253+m*.029,.009,.077,.018,.004)}}else{wt(e,ti,0,0,-.165,.069,.099),wt(e,Bt,0,0,-.212,.075,.038),wt(e,o,0,0,-.235,.073,.022),wt(e,a,0,0,-.248,.067,.006,1);for(let x=0;x<6;x++){let m=vn(Yn*x/3)*.046,p=zu(Yn*x/3)*.046;wt(i,ti,m,p,-.363,.021,.213),wt(i,Bt,m,p,-.338,.017,.119),wt(i,a,m,p,-.35,.018,.063,1);for(let v of[-.27,-.306,-.393,-.458])wt(i,Ps,m,p,v,.022,.011)}for(let x of[-.28,-.42]){wt(i,Bt,0,0,x,.077,.042),wt(i,o,0,0,x,.078,.024);for(let m=0;m<12;m++){let p=Yn*m/6;at(i,Gi,vn(p)*.077,zu(p)*.077,x,.017,.006,.026,0,-p)}}wt(i,Bt,0,0,-.469,.072,.024),wt(i,a,0,0,-.477,.073,.006,1)}for(let x of[e,i,s,t,r])Ap(x);let h=Gu(240,112),f=new Qe(new _t(.094,.046),new dt({map:h}));f.position.set(0,.018,.115),e.add(f);let u=Gu(256,256),d=u.image.getContext("2d");d.translate(128,128);let g=d.createRadialGradient(0,0,1,0,0,124);for(let[x,m]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])g.addColorStop(x,m);d.beginPath();for(let x=0;x<32;x++){let m=x*Yn/16,p=x%2?29+x*57%17:83+x*39%42;d.lineTo(p*zu(m),p*vn(m))}d.closePath(),d.fillStyle=g,d.fill(),d.globalAlpha=.4,d.fillRect(-128,-128,256,256);let c=new Ot(new Ct({map:u,depthTest:!1,depthWrite:!1,blending:gt}));return c.position.set(0,0,-.51),e.add(c),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:h,flash:c}}function Y2(){let n=Hi(Ls),e=Hi(n),t=Hi(n),i=Hi(n),s=Hi(n),r=4016774,o=15018821,a=16775394,l=16734838,h=(...m)=>at(n,...m);wt(n,r,0,.012,-.21,.079,.43,0,18),wt(n,Bt,0,.012,-.05,.086,.12,0,18),wt(n,ti,0,.012,-.28,.085,.03,0,18),wt(n,ti,0,.012,-.355,.085,.022,0,18),ua(n,new Rt(.108,.08,.075,18),Bt,0,.012,-.45,-Yn/2),ua(n,new Rt(.111,.102,.02,18),o,0,.012,-.488,-Yn/2),wt(n,395023,0,.012,-.497,.09,.006,1,18);for(let m=0;m<8;m++){let p=m*Yn/4;wt(n,Bu,.086*vn(p),.012+.086*zu(p),-.28,.006,.036,0,6)}for(let m of[-1,1]){h(Bt,m*.079,.012,-.17,.016,.05,.19,.004);for(let p=0;p<6;p++)h(l,m*.089,.012,-.245+p*.03,.004,.022,.015,0,0,1)}h(Bt,0,-.05,.01,.125,.12,.2,.018),h(r,0,-.036,.02,.134,.08,.16,.014),h(Gi,0,.018,.104,.122,.076,.014,.006),h(ti,0,.062,.08,.1,.014,.05,.004),at(e,Bt,0,.097,-.12,.15,.014,.21,.004);for(let m=0;m<7;m++)at(e,m%3===2?14275520:a,.002*(m%2?1:-1),.108+.0085*m,-.12+.003*(m%3-1),.13,.0068,.182);at(e,o,0,.137,-.205,.07,.05,.02,.004);for(let m of[-1,1])at(e,Ps,m*.021,.172,-.203,.006,.036,.006);at(e,Ps,0,.189,-.203,.046,.006,.006);for(let m=0;m<4;m++)at(e,5464191,-.012,.166,-.075-.028*m,.08,.001,.008);at(i,Bt,-.1,-.03,-.03,.05,.09,.12,.01);for(let m=0;m<3;m++)at(i,[2152447,16727972,16767034][m],-.127,-.03,-.065+m*.034,.006,.05,.022,0,0,1);wt(s,Bt,-.02,-.093,-.27,.038,.12),ua(s,new Rt(.047,.058,.225,9),2630714,-.085,-.165,-.21,-.61,0,-.5);for(let m=0;m<4;m++)at(s,Bt,-.04,-.07,-.318+m*.026,.075,.04,.023,.01,-.2);at(s,r,-.075,-.115,-.235,.071,.014,.074,.004,-.4);for(let m of[n,t,i,e,s])Ap(m);let f=Gu(240,112),u=new Qe(new _t(.098,.048),new dt({map:f}));u.position.set(0,.018,.1125),n.add(u);let d=Gu(128,128),g=d.image.getContext("2d"),c=g.createRadialGradient(64,64,2,64,64,62);c.addColorStop(0,"#fff"),c.addColorStop(.3,"#fff2b8"),c.addColorStop(.6,"#ff6a2e"),c.addColorStop(1,"#ff2a4400"),g.fillStyle=c,g.fillRect(0,0,128,128);let x=new Ot(new Ct({map:d,depthTest:!1,depthWrite:!1,blending:gt}));return x.position.set(0,.012,-.56),n.add(x),{root:n,wheel:t,feed:i,slide:e,arm:s,lcd:f,flash:x}}function Z2(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%e.tune.bolt===e.tune.bolt-1,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":["#5ffff0","#ffbd3e","#ff8296"][t];o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":["CC-9000","PANINI","PDF-614"][t],126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let l=0;l<10;l++)o.fillStyle=l<e.charge?a:"#263441",o.fillRect(7+23*l,91,19,13);n.lcd.needsUpdate=!0}function J2(){Ls=new kr,Ul=new yn(56,1,.012,4),wp=[s1(!1),s1(!0),Y2()],Ls.add(new Br(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new ir(n,e);r.position.set(t,i,s),Ls.add(r)}ha=new Gr(Tp,0,1.5),Ls.add(ha),Ol=Array.from({length:9},()=>{let n=Hi(Ls);return wt(n,Bu,0,0,0,.006,.026,0,7),wt(n,Bt,0,0,.005,.0063,.006),wt(n,Ps,0,0,-.012,.0067,.004),Ap(n),n.visible=!1,n})}function o1(n,e,t){if(e.result)return;Ls||J2();let i=e.time,s=fs(.08,Yr(0,i-i1)),r=e.p;if(n1!==e){n1=e,Zr=0,ku=0,Sp=r.a,Mp=r.pitch,ca=Nl=0;for(let C of Ol)C.visible=!1}i1=i,Ul.aspect!==t&&(Ul.aspect=t,Ul.updateProjectionMatrix());let o=e.gun,a=i-e.shotAt,l=i-e.swapAt;(l>.075||e.recoil)&&(Zr=o),wp.forEach((C,E)=>C.root.visible=E===Zr);let h=wp[Zr],f=fs(1,t*1.1),u=e.reload/e.tune.reload,d=vn(Yn*u),g=l<.18?vn(l/.18*Yn):0,c=e.bolt>.11,x=vn(Yn*e.rush/.235),m=vn(fs(Yn,a*(o?20:38)))*e1(-a*(o?8:13))*(c?1.28:1)*(o===2?1.45:1),p=vn(e.stinger/.49*Yn)*vn(e.enemyBearing-r.a),v=o===1&&a<.43?Yr(0,vn((a-.115)*10)):0,S=vn(a*32)*e1(-a*8),_=r.grounded?e.walk:0,T=e.bob,M=Yr(-1,fs(1,r.vy*.12)),y=vn(e.land*Yn/.205),b=vn(r.a-Sp);ca+=(Yr(-.064,fs(.064,b*.48))-ca)*fs(1,s*17),Nl+=(Yr(-.035,fs(.035,(r.pitch-Mp)*.44))-Nl)*fs(1,s*17),Mp=r.pitch,Sp=r.a;let N=(e.impact/.45)**2,R=-M*.136-N*e.thump*.38-d*.81+.048*vn(T)*_+ca*1.8+S*.098-p*.34-.11*v-.24*x;h.root.scale.setScalar(.94*f),h.root.rotation.set(.082+m*(o?.27:.13)-d*.06+Nl,.171+d*.36+ca,R,"YXZ"),h.root.position.set((.158+.009*vn(T)*_+ca*.52-d*.014+.03*p+.035*x)*f*fs(1,t*1.12),-.185*f-.029*M-.048*y-.086*N-(1-f)*.155-.097*g-.018*d+.008*vn(2*T)*_+.003*vn(2.3*i)-Nl-.049*x+.004*S-.011*v,(-.483+m*(o?.058:.031))*Yr(.82,f)),h.slide.position.z=m*.06+d*.055,h.feed.position.set(-d*.045,-q2(d,3)*.19,.016*d),h.arm.position.z=v*.092+d*.047,Zr?Zr===1?h.wheel.position.y=.061*S-d*.055:(h.slide.position.y=-d*.09-(1-e.ammo/e.cap)*.028,h.slide.rotation.z=.05*S):h.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*Yn/3,Z2(h,e,Zr);let I=Yr(0,1-a/(o?.127:.086));if(ha.intensity=I*(o?.76:.42),I&&(ha.color.setHex(c?14032639:o?r1:Tp),h.flash.material.color.setHex(c?16740858:16777215),h.flash.getWorldPosition(ha.position),ha.position.y+=.11,h.flash.material.rotation=i*21,h.flash.material.opacity=fs(1,I*1.7),h.flash.scale.setScalar(f*(c?.57:o?.425:.262)*Math.sqrt(I))),h.flash.visible=I>0,ku!==e.rounds){ku=e.rounds;for(let C=0;C<(o===2?0:o?3:1);C++){let E=Ol[(ku*2+C)%Ol.length];E.visible=!0,E.at=i,E.v=.67+Math.random()*.4,E.side=C===1?1:-1,E.speed=.54+Math.random()*.57}}for(let C of Ol)if(C.visible){let E=i-C.at;if(E>.49){C.visible=!1;continue}C.position.set((.105+C.side*C.speed*E)*f,(-.127+C.v*E-3.3*E*E)*f,(-.52+E*.38)*f),C.rotation.set(E*22,E*17+C.speed,E*13)}n.autoClear=!1,n.clearDepth(),n.render(Ls,Ul),n.autoClear=!0}var{sin:da,cos:Ep,PI:fa,min:Hu}=Math;function Rp(n,e){let t="#102b50",i="#d79028",s=e?"#007452":"#c41c28",r=n.createLinearGradient(0,0,230,480);r.addColorStop(0,"#fff9df"),r.addColorStop(.48,"#fffedc"),r.addColorStop(1,"#ffda8b"),n.fillStyle=t,n.fillRect(0,0,640,480),n.fillStyle=r,n.fillRect(8,8,624,464);for(let[o,a,l]of[[17,i,6],[26,t,3]])n.strokeStyle=a,n.lineWidth=l,n.strokeRect(o,o,640-2*o,480-2*o);n.fillStyle=t,n.fillRect(35,36,570,119),n.fillStyle="#fff8d9",n.textAlign="center",n.direction="rtl",n.font="bold 92px Hebrew, sans-serif",n.fillText("\u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",320,127,545),n.fillStyle=t,n.font="bold 46px Hebrew, sans-serif",n.fillText("\u05D1\u05E9\u05E8\u05D9",497,222),n.fillStyle=i;for(let o of[244,267,290])n.fillRect(400,o,183,7);n.save(),n.translate(201,269),n.rotate(-.24),n.fillStyle=t,n.beginPath(),n.ellipse(0,0,133,86,0,0,2*fa),n.fill(),n.fillStyle="#fff6d5",n.beginPath(),n.ellipse(0,-5,123,74,0,0,2*fa),n.fill(),n.fillStyle="#b72126",n.beginPath(),n.ellipse(-2,-6,110,60,0,0,2*fa),n.fill(),n.lineCap="round",n.lineWidth=11,n.strokeStyle="#ffb77b";for(let o of[-88,-49,-10])n.beginPath(),n.moveTo(o,-26),n.quadraticCurveTo(o+18,-21,o+30,28),n.stroke();n.lineWidth=13,n.strokeStyle="#fffde3",n.beginPath(),n.ellipse(61,-11,22,28,0,0,2*fa),n.stroke(),n.restore(),n.strokeStyle="#174a91",n.lineWidth=7,n.beginPath(),n.moveTo(112,418),n.bezierCurveTo(306,335,97,389,165,418),n.bezierCurveTo(211,437,232,349,214,404),n.lineTo(253,387),n.lineTo(235,413),n.lineTo(332,398),n.stroke(),n.save(),n.translate(477,368),n.rotate(-.16),n.fillStyle="#fff4cd",n.fillRect(-115,-51,230,102),n.lineWidth=10,n.strokeStyle=s,n.strokeRect(-115,-51,230,102),n.font="bold 77px Hebrew, sans-serif",n.fillStyle=s,n.fillText(e?"\u05DE\u05D0\u05D5\u05E9\u05E8":"\u05DB\u05E9\u05E8",0,24,208),n.restore()}function a1(n,e,t,i){let s=e.move==="papers"&&e.wind>0;if(!s&&!n.copies)return;n.copies||(n.copies=[-1,1,0].map(()=>{let o=new Ot(new Ct({map:i.certificate,depthWrite:!1,transparent:!0}));return n.add(o),o.renderOrder=3,o}));let r=Hu(1,t*1.55);n.copies.forEach((o,a)=>{if(o.visible=!!s,!s)return;let l=[-1,1,0][a],h=.47+r*(.19+.27*l),f=.32+.045*a,u=.13+.51*r;o.position.set(h*Ep(e.aim)+f*da(e.aim),.85+r*(.39+.065*a),h*da(e.aim)-f*Ep(e.aim)),o.material.rotation=l*r*.56+.115*da(t*13),o.scale.set(u,u*.75,1)})}function l1(n,e){let t=new ct,i=new Qe(new _t(.92,.69,10,6),new dt({map:n.certificate,side:Yt})),s=new Ot(new Ct({map:n.fire,color:4059135,transparent:!0,depthWrite:!1,blending:gt})),r=new Qe(new _t(1.32,.83),new dt({map:e,transparent:!0,depthWrite:!1}));r.rotation.x=-fa/2,t.add(i,s,r);let o=i.geometry.attributes.position;return t.sync=(a,l)=>{t.position.set(a.x,a.y,a.z);let h=Hu(1,a.age/a.travel),f=(a.copy<0?-1:1)*2*fa;i.quaternion.copy(l.quaternion),i.rotateZ((a.back?-1:1)*f*Hu(1,h*1.9)+.12*da(a.age*11));let u=Hu(1,.78*l.position.distanceTo(t.position));i.scale.setScalar(u),i.rotateX(.26*da(a.age*12)),i.rotateY(.34*Ep(8*a.age+a.copy)),i.material.map=a.back?n.approved:n.certificate;for(let d=0;d<o.count;d++){let g=o.getX(d),c=o.getY(d);o.setZ(d,.06*da(c*8-g*5+a.age*19)+g*g*.25)}o.needsUpdate=!0,r.position.y=.02-a.y,s.scale.setScalar((a.back?1.97:1.46)*u),s.material.opacity=.26,s.material.color.setHex(a.back?2752417:3801087)},t}var{sin:Cp,cos:c1,PI:Fl}=Math;function Ds(n,e,t,i={}){let s=new Qe(e,new dt({color:t,...i}));return n.add(s),s}function K2(n,e){let t=new nn,i=new Qt(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=Ds(n,t,6815743,{side:Yt,transparent:!0,opacity:.68,blending:gt,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let l=a?o.trail[a-1]:o,h=o.trail[a]||l,f=l===h?o.yaw:Math.atan2(l.x-h.x,h.z-l.z),u=1-a/11,d=(e?.048:.31)*u,g=e*.386*u;i.setXYZ(a*2,l.x+c1(f)*(g-d),l.y-.035-d*.45,l.z+Cp(f)*(g-d)),i.setXYZ(a*2+1,l.x+c1(f)*(g+d),l.y-.035+d*.45,l.z+Cp(f)*(g+d))}i.needsUpdate=!0},r}function $2(n,e){let t=new ct,i=new ct;t.add(i);let s=Ds(i,new Rt(.469,.458,.09,48),1057619),r=Ds(i,new Rt(.479,.479,.032,48),16747308),o=[];for(let f of[-1,1]){let u=Ds(i,new os(.459,56),16777215,{map:n.planet,side:Yt});u.position.y=.049*f,u.rotation.x=-Fl/2;let d=Ds(i,new Si(.463,.015,6,56),14483454);d.rotation.x=Fl/2,d.position.y=.042*f,o.push(d)}let a=Ds(i,new Si(.47,.016,5,14,.8),16777215);a.rotation.x=Fl/2,a.position.y=.056;let l=Ds(t,new _t(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});l.rotation.x=-Fl/2;let h=[-1,0,1].map(f=>K2(t,f));return t.sync=f=>{i.position.set(f.x,f.y,f.z),i.rotation.set(f.bank,-f.yaw+Fl,.25*f.side*Cp(f.age*7),"YXZ");for(let u of i.children)(u.material.map||u===a)&&(u.rotation.z=f.side*f.age*(f.reflected?24:14));s.material.color.setHex(f.reflected?10238217:1057619),r.material.color.setHex(f.reflected?16777215:16749353);for(let u of o)u.material.color.setHex(f.reflected?16768050:10944511);l.position.set(f.x,.021,f.z);for(let u of h)u.redraw(f)},t}function j2(n){let e=new ct,t=Ds(e,new mt(.041,.041,.61),16776110);t.position.z=-.29;let i=Ds(e,new mt(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:gt});i.position.z=-.37;let s=new Ot(new Ct({map:n.fire,transparent:!0,depthWrite:!1,blending:gt}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function h1(n,e,t){return n.disc?$2(e,t):j2(e)}var{sin:Vi,cos:u1,PI:Jr,min:Q2,max:ew}=Math,Vu=["michael","sean","yehuda","tal","yaron","yariv","amir"];function f1(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let l=i["case"+n.level],h=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),f=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),u=_=>(s.push(_),_),d=u(new _t(1,1).rotateX(-Jr/2)),g=u(new mt(1,.028,1)),c=[16744514,5439481].map(_=>t({color:_}));function x(_,T,M,y,b,N){let R=new Qe(T,M);return _.add(R),R.position.set(y,b,N),R}let m=u(new mt),p=[];for(let _ of[.55,.41,1,.32,.94,.77])for(let T of[1,1,.67,.67])p.push(_*T,_*T,_*T);m.setAttribute("color",new vt(p,3));let v=r(256,256,_=>{_.strokeStyle="#130a1c",_.lineWidth=7;for(let T=0;T<8;T++){_.beginPath(),_.moveTo(136,124);for(let M=1;M<=6;M++){let y=T*.785+Vi(T+M*3.8)*.16;_.lineTo(136+34*M*u1(y),124+34*M*Vi(y))}_.stroke()}});for(let _ of n.room.blocks){let T=new ct,M=_.r*2;e.add(T),T.position.set(_.x,0,_.z);let y=t({map:l,vertexColors:!0});x(T,m,y,0,_.height*.5,0).scale.set(M,_.height,M);let b=x(T,m,t({map:v,transparent:!0,depthWrite:!1}),0,_.height*.5,0);b.scale.set(M+.005,_.height+.006,M+.005),x(T,g,c[_.loot],0,.054,0).scale.set(M+.03,1,M+.03),x(T,d,h,0,.009,0).scale.setScalar(M*2.18),x(T,d,f,0,.012,0).scale.setScalar(M*2.54);let N=x(T,d,t({map:i.fire,color:c[_.loot].color,transparent:!0,depthWrite:!1,blending:gt,opacity:.45}),0,.019,0);N.scale.set(M*1.75,1,M*2.2),o.push(R=>{T.visible=_.hp>0,T.visible&&(y.color.setRGB(1+_.flash*24,1+_.flash*17,1+_.flash*13),N.material.opacity=.28+.1*Vi(R*4+_.x)+_.flash,T.rotation.z=_.flash*.14*Vi(R*85),b.visible=_.hp===1)})}if([0,4,6,7,9].includes(n.level)){let _=r(8,64,M=>{let y=M.createLinearGradient(0,0,0,64);y.addColorStop(0,"#ffffff"),y.addColorStop(.32,"#ffffff66"),y.addColorStop(1,"#ffffff00"),M.fillStyle=y,M.fillRect(0,0,8,64)}),T=u(new Rt(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let M of[-1,1]){let y=x(e,T,t({map:_,color:n.data.color,transparent:!0,depthWrite:!1,blending:gt}),M*n.room.w*.49,5.79,-n.room.h*.34);o.push(b=>{y.rotation.z=-M*(.39+Vi(b*.97)*.33),y.rotation.x=-.12*Vi(b*.84),y.material.opacity=.157+n.host.pulse*.68})}}}function d1(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*Jr/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(u1(o)*a,Vi(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,Jr*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()})}function p1(n,e,t){e.meeting=n(256,256,i=>{i.translate(128,128),i.rotate(-.15),i.fillStyle="#141029",i.fillRect(-105,-95,210,190),i.fillStyle="#fff0ba",i.fillRect(-99,-88,198,176),i.fillStyle="#ee2e41",i.fillRect(-99,-88,198,57),i.textAlign="center",i.fillStyle="#fff",i.font="40px Display",i.fillText("DAILY",0,-46),i.fillStyle="#1a1238",i.font="80px Impactful",i.fillText("5 MIN",0,61,178);for(let s of[-68,68])i.fillRect(s,-108,14,32)}),e.envelope=n(256,256,i=>{let s=(r,o,a,l,h)=>{i.fillStyle=r,i.fillRect(o,a,l,h)};s("#101633",10,51,236,166),s("#74c8e1",20,61,216,146),i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#243868",i.beginPath(),i.moveTo(19,203),i.lineTo(128,113),i.lineTo(237,203),i.stroke(),i.beginPath(),i.moveTo(18,60),i.lineTo(128,151),i.lineTo(238,60),i.closePath(),i.fillStyle="#fff8d9",i.fill(),i.stroke(),i.beginPath(),i.arc(200,62,47,0,2*Jr),i.fillStyle="#ff304d",i.fill(),i.strokeStyle="#fff8d9",i.lineWidth=6,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.font="47px Impactful",i.fillText("99+",200,80,73)}),e["case"+t]=n(384,384,i=>{let s=(r,o,a,l,h)=>{i.fillStyle=r,i.fillRect(o,a,l,h)};s("#050d1d",0,0,384,384),s("#396584",6,6,372,372),s("#0e2038",14,14,356,356),s("#264463",24,24,336,336);for(let r=25;r<360;r+=8)s("#305072",24,r,336,2);for(let r of[8,334])for(let o of[8,334])s("#0a1025",r,o,42,42),s("#7ea6be",r+4,o+4,34,34),s("#1d2a44",r+13,o+13,16,16);for(let r of[30,342])s("#42eedc",r,70,12,243);for(let r of[30,342])s("#a5ccdc",72,r,240,9);s("#061129",59,58,266,268),s("#15233d",64,64,256,254),i.drawImage(e.envelope.image,84,62,216,216),i.fillStyle="#9ffff2",i.textAlign="center",i.font="53px Impactful",i.fillText("INBOX",192,304)})}function m1(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}function g1(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?Vi(Jr*n.rush/.49):0,a=r&&!s?i===3&&n.wind?ew(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,l=s?.029*Math.abs(Vi(n.stride*2*Jr)):.014*(1+Vi(t*4.9)),h=n.wind?-.038*Vi(Jr*e):n.strike*.14-n.hit*.31;return{up:l+a+o*.13,tilt:(s?-n.dir*.046*Q2(1,n.speed/3):0)+n.hit*.62*n.turn,scale:h}}var{sin:pa,PI:x1}=Math;function Wu(n,e,t,i,s){let r=new Qe(new mt(e,t,i),new dt({color:s,transparent:!0,depthWrite:!1,blending:gt}));return n.add(r),r}function y1(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=Wu(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=Wu(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=Wu(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="replyAll"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:e.id==="replyAll"?"envelope":"meeting";n.holo=new Ot(new Ct({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function v1(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*pa(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*pa(i*x1*4),e.laser.position.set(e.scanner.position.x,.62+.57*pa(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*pa(r*12),e.holo.material.rotation=.15*pa(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new Qe(new sl(.941,1,44),new dt({color:16772769,transparent:!0,depthWrite:!1,side:Yt})),e.clock.rotation.x=-x1/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function _1(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function b1(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&s.move!=="papers"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=Wu(e,.017,.017,1,16724002),e.source=new Ot(new Ct({map:i.fire,blending:gt,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),l=s.target.x-s.x-o,h=s.target.z-s.z-a;e.ray.position.set(o+.435*l,.99,a+.435*h),e.ray.scale.z=.87*Math.hypot(l,h),e.ray.rotation.y=Math.atan2(l,h),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*pa(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{min:Tt,max:ni,cos:pn,sin:De,floor:bt,PI:Zt}=Math,kl=16777215,tw=new cl,xe={},It=new Map,ma=new Map,Ip=[],ar=[],$t,$r,Gt,Hl=[],Gl=[],S1=[],ga,xa,zl,nw=n=>"assets/"+n+".webp";function Pp(n){return n.colorSpace=Mn,n.magFilter=wn,n.minFilter=Cs,n.anisotropy=2,n.needsUpdate=!0,n}function Kt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=Pp(new zr(i));return S1.push(s),s}function on(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),Pp(r)}async function iw(n){for(let e=0;e<3;e++)try{return await tw.loadAsync(nw(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var M1=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E","F"].map(n=>"recoil"+n),...Vu.map(n=>"act-"+n),...Zi,"jesse",...[...Zi,"jesse","amir"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","arena3","case9","shots","sasson","doors","rides","bike","side0","side1","side2","room09","loot"].map(async n=>{let e=Pp(await iw(n));if(Zi.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)xe[n+t]=on(e,t%3/3+.001,bt(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)xe[n+t]=on(e,t%3/3+.001,bt(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){xe.gagArt=e.image;for(let t=0;t<9;t++)xe["gag"+t]=on(e,t%3/3+.002,bt(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="shots")for(let t=0;t<16;t++)xe["s"+t]=on(e,t%4*.25+.002,bt(t/4)*.25+.002,.246,.246);else if(n==="sasson"){for(let t=0;t<16;t++)xe["sasson"+t]=on(e,t%5*.2+.001,bt(t/5)*.25+.001,.198,.248);xe.sweater=on(e,.201,.751,.198,.248)}else if(n==="doors")for(let t=0;t<6;t++)xe["door"+t]=on(e,t%3/3+.001,bt(t/3)*.5+.001,1/3-.002,.498);else if(n==="rides")for(let t=0;t<4;t++)xe["ride"+t]=on(e,t%2*.5+.001,bt(t/2)*.5+.001,.498,.498);else if(n==="bike")for(let t=0;t<8;t++)xe["bike"+t]=on(e,t%4*.25+.001,bt(t/4)*.5+.001,.248,.498);else if(n==="arena3")xe.vista9=on(e,.002,.004,.996,.49),xe.wing9=on(e,.002,.506,.996,.488);else if(n==="cases")for(let t=0;t<9;t++)xe["case"+t]=on(e,t%3/3+.001,bt(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=bt(t/4)*.5+.001;xe[n+t]=on(e,i,s,.248,.498),xe[n+t+"L"]=on(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)xe["wall"+(9+t)]=on(e,t%3/3+.004,bt(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="room09")xe.conference=on(e,.002,.006,.996,.488),xe.skyline=on(e,.002,.506,.996,.488);else if(n==="loot")for(let t=0;t<16;t++)xe[t]=on(e,t%4*.25+.002,bt(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)xe["vista"+(+n.slice(-1)*3+t)]=on(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)xe["wing"+(+n.slice(-1)*3+t)]=on(e,.002,t/3+.008,.996,1/3-.016);else xe[n]=e})).then(()=>!0).catch(()=>!1);function _n(n){let e=new dt(n);return Gl.push(e),e}function Bl(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),ga.has(n)||ga.set(n,[]),ga.get(n).push(e)}function sw(n,e,t,i,s,r,o){Bl(n,new _t(s,r),e,t,i,o)}function w1(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:Tt(t,4.36),age:ni(0,t-s),activated:t>=s?1:-1};n.save(),Hm(n,r,xe.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][bt(t*4)%8]:Gm(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][Tt(9,bt((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][Tt(9,bt((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let l=e==="daniel"?-8:e==="yariv"?0:-27,h=0;if(Vu.includes(e)&&t>1.07){a="act-"+e;let x=[0,0,1,1,2,1,2,2,3,3,3,3],m=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?x[Tt(11,bt((t-1.07)*8))]:m[Tt(25,bt(r.age*8))],(e==="michael"||e==="yaron")&&(h=39*ni(0,De((t-s+.13)*5.2)),l+=h*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=bt(t*13)%8,l=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][Tt(5,bt((1-i)*6))],h=39*De(Zt*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let x=0;x<3;x++)n.fillText("\u2665",57+x*92,106+19*De(8*i+x)-73*(1-i))}}let f=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,u=xe[a+o].image,d=u.width/f,g=u.height/2,c=e==="jesse"?338:e==="daniel"?345:e==="yariv"?354:378;n.imageSmoothingEnabled=!1,n.drawImage(u,o%f*d,bt(o/f)*g,d,g,l,417-c-h-Ns(De(t*(e==="jesse"?7:5)))*6,c,c),n.restore()}function rw(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=_n({color:t}),l=_n({color:592664}),h=_n({color:16775124}),f=_n({color:i}),u=_n({color:new Ze(t).multiplyScalar(.34)}),d=_n({color:3224650}),g=_n({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551,16742940][s]}),c=s===7?xe.conference:xe["vista"+s],x=Kt(2048,2048,(I,C)=>{let E=C/2;I.fillStyle=i,I.fillRect(0,0,C,C);let D=I.createRadialGradient(E,E,60,E,E,994);D.addColorStop(0,"#00001582"),D.addColorStop(.69,"#09081938"),D.addColorStop(.91,"#01061e84"),D.addColorStop(1,"#000011ee"),I.fillStyle=D,I.fillRect(0,0,C,C);let k=[0,2,6,7].includes(s);for(let H=0;H<C;H+=k?48:192)for(let B=k?H/48%3*128-384:0;B<C;B+=k?384:192){let q=k?48:192,oe=k?384:192;if(I.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",I.fillRect(B,H,oe,q),I.strokeStyle="#09081dba",I.lineWidth=3,I.strokeRect(B,H,oe,q),I.lineWidth=1,I.strokeStyle=t+"40",I.strokeRect(B+3,H+3,oe-6,q-6),!k)for(let pe of[8,184])for(let We of[8,184])I.fillStyle="#060817b0",I.fillRect(B+pe,H+We,5,5)}for(let H=0;H<51e3;H++)I.fillStyle=H%2?"#fffff408":"#00001714",I.fillRect(Math.random()*C,Math.random()*C,k?52:3,2);I.translate(E,E);for(let H=0;H<4;H++){I.rotate(Zt/2),I.save(),I.beginPath(),I.moveTo(-E,-E),I.lineTo(E,-E),I.lineTo(0,0),I.closePath(),I.clip();let B=c.image;I.globalAlpha=.17,I.drawImage(B,0,(1-c.offset.y-c.repeat.y)*B.height,B.width,c.repeat.y*B.height,-E,-90,C,-E+90),I.restore();for(let q of n.room.terrain){if(H||q.style!=="post")continue;let oe=q.x*E/n.room.w,pe=q.z*E/n.room.h,We=I.createRadialGradient(pe,-oe,0,pe,-oe,300);We.addColorStop(0,t+"85"),We.addColorStop(.32,t+"2a"),We.addColorStop(1,t+"00"),I.fillStyle=We,I.fillRect(pe-300,-oe-300,600,600)}for(let[q,oe]of[[655,5],[670,2],[729,9]])I.fillStyle=t+"b0",I.fillRect(-q,-q,2*q,oe);I.fillStyle=t+"80";for(let q=-590;q<620;q+=41)I.fillRect(q,-704,23,7);I.font="35px Code",I.fillStyle="#fff5ce8c",I.textAlign="center",I.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){I.fillStyle=s?"#68132dbc":"#400c61c4",I.fillRect(-198,-C,396,2*C);for(let H of[-1,1])I.fillStyle=t+"9b",I.fillRect(H*188,-C,4,2*C),I.fillRect(H*180,-C,2,2*C)}s===8&&(I.strokeStyle="#f5dfff95",I.lineWidth=5,I.strokeRect(-533,-582,1066,1164),I.fillRect(-2,-582,4,1164));for(let[H,B,q]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])I.globalAlpha=B,I.strokeStyle=t,I.lineWidth=q,I.setLineDash(H===405?[4,35.76]:[]),I.beginPath(),I.arc(0,0,H,0,2*Zt),I.stroke();let z=xe[r],O=z.image;I.globalAlpha=.43,I.drawImage(O,O.width*z.offset.x,O.height*(1-z.offset.y-z.repeat.y),O.width*z.repeat.x,O.height*z.repeat.y,-148,-148,296,296)});x.anisotropy=8;let m=_n({map:x});Bl(m,new _t(10,10).rotateX(-Zt/2),0,0,0);let p=s===4?xe.amp:c,v=_n({map:s===7?xe.skyline:xe["wing"+s],color:15130868}),S=_n({map:p}),_=s===2,T=Kt(128,300,I=>{let C=I.createLinearGradient(0,0,0,300);C.addColorStop(0,_?"#3aaefe":"#0a0816"),C.addColorStop(1,_?"#cdfaff":i),I.fillStyle=C,I.fillRect(0,0,128,300)}),M=_n({map:T});Bl(M,new _t(12,12).rotateX(Zt/2),0,4.42,0);let y=_n({map:xe[r],transparent:!0,alphaTest:.12});if(ar=[],s===0){let I=a.color.clone(),C=g.color.clone(),E=!1;ar.push(D=>{let k=n.host.reserve;k!==E&&(E=k,S.map=k?xe.miluim:p,v.color.setHex(k?9350022:15130868),m.color.setHex(k?10010752:16777215),k?(a.color.setHex(16756023),g.color.setHex(15803938)):(a.color.copy(I),g.color.copy(C)));let z=1+Math.max(0,1-Ns(n.host.change-.49)*4)**2*.85;S.color.setScalar(z),k&&g.color.setRGB(.69+.3*De(D*11),.035,.02)})}if(s===4){let I=[-1,1].map(C=>{let E=[];for(let D=0;D<5;D++){let k=new Qe(new mt(.069,1,.046),_n({color:D%2?16759863:16724849}));k.position.set(C*(2.73+.106*D),.85,-4.71),Hl.push(k.geometry),e.add(k),E.push(k)}return E});ar.push(C=>{let E=(n.host.pulse/.31)**1.7;S.color.setRGB(.8+.38*E,.71+.32*E,.77+.37*E),g.color.setRGB(1,.03+.36*E,.15+.66*E);for(let D of I)D.forEach((k,z)=>{let O=k.scale.y=.08+(.22+E*.66)*(.6+.4*De(C*10+z*2.1));k.position.y=.36+O*.5})})}let b=Kt(2048,72,()=>{});zl={tex:b,last:""};let N=_n({map:b});for(let I=0;I<4;I++){let E=function(z,O,H,B,q,oe){sw(z,O*pn(C)+B*De(C),H,-O*De(C)+B*pn(C),q,oe,C)},D=function(z,O,H,B,q,oe,pe){Bl(z,new mt(q,oe,pe),O*pn(C)+B*De(C),H,-O*De(C)+B*pn(C),C)},k=function(z,O,H,B,q,oe,pe=q,We=12){Bl(z,new Rt(pe,q,oe,We),O*pn(C)+B*De(C),H,-O*De(C)+B*pn(C),C)},C=I*Zt/2;E(I?v:S,0,2.15,-5,10,3.94),E(M,0,4.21,-5.01,10,.55),D(l,0,.138,-4.89,10,.32,.23),D(u,0,.285,-4.82,10,.045,.22),D(a,0,.175,-4.747,10,.032,.06),D(g,0,.045,-4.76,10,.045,.11),D(l,0,4.13,-4.91,10,.36,.29),D(u,0,3.96,-4.86,10,.07,.3),D(a,0,3.92,-4.735,10,.029,.07),E(N,0,4.142,-4.755,9.32,.295);for(let z of[-4.65,4.65]){D(l,z,2.12,-4.753,.51,4.24,.47),D(f,z,2.1,-4.706,.42,4.2,.49),D(u,z,2.1,-4.46,.27,4,.06),D(a,z,2.1,-4.42,.048,4,.03);for(let O of[.22,.59,3.67,4.03])D(u,z,O,-4.7,.62,.17,.66),D(a,z,O+.072,-4.69,.64,.017,.67)}if(I===2){let z=_n({map:xe["wall"+[9,11,17,11,16,15,12,10,17,11][s]]});D(l,0,1.58,-4.93,2.81,2.89,.19),E(z,0,1.61,-4.826,2.48,2.54);for(let O of[-1.29,1.29])D(a,O,1.61,-4.804,.054,2.65,.08);D(u,0,2.95,-4.806,2.82,.15,.08),D(a,0,2.96,-4.749,1.95,.04,.04)}if(I%2)for(let z of[-1,1]){let O=z*2.68;if(s===2){k(l,O,3.31,-4.73,.027,1.57),k(l,O,2.47,-4.73,.28,.19,.09),k(g,O,1.68,-4.73,.28,1.49);for(let H of[1.09,2.22])k(a,O,H,-4.73,.292,.07);E(y,O,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){k(u,O,.34,-4.74,.37,.68,.28),k(f,O,.93,-4.74,.28,.55,.38);for(let H of[.09,.67,1.21])k(a,O,H,-4.74,.402,.061);if(s===0||s===7)E(_n({map:xe[15],transparent:!0,alphaTest:.08}),O,1.88,-4.64,1.62,1.62);else for(let H=0;H<3;H++)for(let B=0;B<3-H;B++){let q=O+.22*(B-1+.5*H),oe=1.25+H*.25;k(h,q,oe+.065,-4.67,.014,.13),k(a,q,oe+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let B of[.22,.42,2.44,2.6])k(B===.42||B===2.44?a:u,O,B,-4.81,.46,.14);for(let B of[-.42,.42])D(d,O+B,1.42,-4.71,.064,2,.1);let H=new Ot(new Ct({map:xe[s===3?"gag0":10],transparent:!0}));Gl.push(H.material),e.add(H),H.scale.setScalar(.89),H.position.set(O*pn(C)-4.65*De(C),1.46,-O*De(C)-4.65*pn(C)),ar.push(B=>{H.position.y=1.46+.2*De(B*2.4+O),H.material.rotation=.14*De(B*3+C)})}else if(s===4||s===5||s===9){D(d,O,1.85,-4.85,.27,3.83,.31);for(let H of[.39,.65,2.9,3.5])D(l,O,H,-4.76,.38,.14,.39);D(a,O,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let z=0;z<3;z++)D([g,h,g][z],0,.43+.22*z,-4.55,9.36,.045,.045);if(s===4||s===5||s===9){D(l,0,.43,-4.76,9.55,.43,.49),D(a,0,.59,-4.498,9.55,.035,.024);for(let z=0;z<7;z++){let O=new Ot(new Ct({map:xe[s===4?3:s===9?"s2":5],transparent:!0}));Gl.push(O.material),e.add(O),O.scale.setScalar(.44),ar.push(H=>{let B=(z*1.19+H*.94)%8.33-4.165;O.position.set(B*pn(C)-4.67*De(C),.83+(s===4?ni(0,De(B*3))**6*.75:0),-B*De(C)-4.67*pn(C))})}}if(s===6||s===0)for(let z of[-3.74,3.74]){k(u,z,3.76,-4.59,.026,1.08);for(let O=0;O<3;O++)k(O===1?h:a,z,3.04-.12*O,-4.59,.22-.056*O,.13)}if(s===8)for(let z of[-3.95,-3.43,3.43,3.95]){D(g,z,2.16,-4.82,.057,3.26,.15);for(let O=0;O<7;O++)D(h,z,1+O*.39,-4.732,.08,.088,.04)}if(!_)for(let z of[-3.8,-1.72,1.72,3.8])D(l,z,4.26,-2.31,.35,.25,5.3),D(u,z,4.11,-2.31,.38,.09,5.3),D(a,z,4.05,-2.31,.108,.04,5.3)}let R=Kt(64,64,I=>{let C=I.createRadialGradient(32,32,0,32,32,32);C.addColorStop(0,"#ffffff"),C.addColorStop(.18,"#ffffff80"),C.addColorStop(1,"#ffffff00"),I.fillStyle=C,I.fillRect(0,0,64,64)});Ip=[],delete xe.area,delete xe.mark,delete xe.lane;for(let I=0;I<88;I++){let C=I<16,E=new Ot(new Ct({map:R,color:t,blending:gt,transparent:!0,depthWrite:!1})),D=I*Zt/8,k=C?4.37*pn(D):Math.random()*9-4.5,z=C?4.37*De(D):Math.random()*9-4.5;Gl.push(E.material),e.add(E),E.position.set(k,0,z),E.scale.setScalar(C?.98:.02+Math.random()*.048),Ip.push(E)}for(let[I,C]of ga){let E=aa(C),D=new Qe(E,I);e.add(D),Hl.push(E);for(let k of C)k.dispose()}ga.clear()}function Lp(n){$r||($r=new Iu({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),$r.setPixelRatio(1)),ow(),$t=new kr,$t.background=new Ze(n.data.base),Gt=new yn(67,1,.025,65),Gt.rotation.order="YXZ",T1();let e=(...i)=>n.director||n.foes.some(s=>s.type==="amir"||i.includes(s.type));e("yariv")&&p1(Kt,xe,n.data.id==="yariv"?8:"Spare");let t=new ct;ga=new Map,rw(n,t),$t.add(t),t.scale.set(n.room.w/5,1.83,n.room.h/5),$t.fog=n.tune.haze?new Wo(11450825,1.6,11.5):new Wo(new Ze(n.data.base).multiplyScalar(.47),8.4,38),n.tune.haze&&$t.background.setHex(11450825),xa=Kt(64,64,i=>{let s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#000118ed"),s.addColorStop(1,"#00011800"),i.fillStyle=s,i.fillRect(0,0,64,64)});for(let i=0;i<2;i++)xe["chord"+i]=Kt(512,224,s=>p0(s,i));xe.fire=Kt(64,64,i=>{let s=i.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,"#ffffff"),s.addColorStop(.34,"#ffff9e"),s.addColorStop(.48,"#ff4d13"),s.addColorStop(1,"#ea0a0000"),i.fillStyle=s,i.fillRect(0,0,64,64)}),xe.ring=Kt(128,128,i=>{i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(64,64,56,0,2*Zt),i.stroke()}),d1(Kt,xe),_1(Kt,xe),Nx(Kt,xe),$x(Kt,xe),Zx(Kt,xe),xe.paw=Kt(256,256,i=>yo(i,128,128,127)),e("yehuda","yariv")&&(xe.certificate=Kt(640,480,i=>Rp(i,!1)),xe.approved=Kt(640,480,i=>Rp(i,!0))),qx(n,{scene:$t,mat:_n,maps:xe,surface:Hl,canvas:Kt,machines:ar,shadows:xa}),f1(n,{scene:$t,mat:_n,maps:xe,surface:Hl,canvas:Kt,machines:ar,shadows:xa})}function ow(){if($t){for(let n of It.values())E1(n);It.clear(),ma.clear();for(let n of[S1,Gl,Hl]){for(let e of n)e.dispose();n.length=0}$t.clear()}}function T1(){if(!$r)return;let n=innerWidth/innerHeight,e=Tt(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*Tt(1.6,devicePixelRatio)));$r.setSize(Math.round(e*n),e,!1),Gt.aspect=n,Gt.baseFov=Gt.fov=ni(59,Tt(98,66*Math.pow(1.62/n,.5))),Gt.updateProjectionMatrix()}window.addEventListener("resize",T1);var aw=new G;function A1(n){return aw.set(n.x,n.y+(n.small?1.15:1.63),n.z).project(Gt)}function Vl(){return Math.atan(Math.tan(Gt.fov*Zt/360)*Gt.aspect)}function E1(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),$t.remove(n)}function Kr(n,e){let t=new Ot(new Ct({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}function ds(n,e,t,i){let s=new Qe(new _t(1,1),new dt({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-Zt/2,n.add(s),s}function Dp(n){return ma.has(n)||ma.set(n,Kt(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),ma.get(n)}function lw(n){let{host:e,data:t,time:i}=n,s=n.director?"Wave "+n.director.wave+"  \u2022  "+(n.director.title||"Checking for new mail"):e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=bt(i*10);if(zl.last===r)return;zl.last=r;let o=zl.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+(n.director?"INBOX ZERO":n.foes.map(l=>l.type).join(" + ").toUpperCase())+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);zl.tex.needsUpdate=!0}function cw(n){return Kt(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*Zt),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}var hw={bathroom:[0,.897,.44,"#063a55"],restaurant:[2,.763,.42,"#b0123c"],books:[3,.84,.3,"#ffe2a0"],scales:[4],rack:[5]},uw={limo:[0,5.3],ev:[1,4.3],jeep:[2,3.3],bike:[3,1.8]};function fw(n,e){return ma.get("~"+n)||ma.set("~"+n,Kt(256,96,t=>{t.font=/[א-ת]/.test(n)?"700 78px Hebrew":"84px Impactful",t.textAlign="center",t.textBaseline="middle",t.fillStyle=e,t.shadowColor=e,t.shadowBlur=9,t.fillText(n,128,51,240)})).get("~"+n)}function dw(n,e){let t=n.arrival,i=t.t,{prop:s,extra:r}=t,o=Tt(1,i/qt.in),a=ni(0,Tt(1,(i-qt.leave)/.4)),l=(1+2.2*(o-1)**3+1.2*(o-1)**2)*(1-a*a);if(t.door){let[x,m,p,v]=hw[t.door],S=2.95;s.x=t.x,s.z=t.z-1.45;let _=e(s,"door"+(t.door==="bathroom"&&i>=qt.out?1:x),S*(l/2-.013),S,{ground:!0});_.s.scale.set(S*(1+.25*(1-l)*(1-a)),ni(.001,S*l),1),_.s.renderOrder=0,_.visible=l>.01;let T=t.sign||(t.door==="bathroom"?"WC":"");T&&(_.sign||(_.sign=Kr(_,fw(T,v)),_.sign.renderOrder=1),_.sign.position.y=S*l*m,_.sign.scale.set(S*p,ni(.001,S*p*.375*l),1));return}let{x:h,moving:f}=s0(t);if(t.ride==="jesse"){r.x=h,r.z=t.z+.1,e(r,"run-jesse"+(f?bt(i*15)%8:0)+"L",.5,1.25,{ground:!0});let x=n.boss.x-.35,m=e(s,"blank",-5,.01);s.x=r.x,s.z=r.z,m.leash||(m.leash=new Qe(new mt(1,.022,.022),new dt({color:16732043})),m.add(m.leash));let p=x-h-.25,v=.38,S=Math.hypot(p,v);m.leash.visible=i<qt.leave-.4,m.leash.position.set(.25+p/2,.62+v/2,0),m.leash.scale.x=S,m.leash.rotation.z=Math.atan2(v,p);return}let[u,d]=uw[t.ride];if(s.x=h,s.z=t.z-(t.ride==="bike"?.35:1.2),t.ride==="bike"&&i<qt.here){let x=i<.78?bt(i*13)%6:i<1.12?6:7;e(s,"bike"+x,.97,2,{ground:!0,rot:x===7&&i%.3<.1?.02:0});return}let g=d*.6,c=e(s,"ride"+u,g*.484*(t.ride==="bike"?l:1)+(f?.025*Ns(De(i*31)):0),d,{ground:!0,rot:f?.006*De(i*23):0});c.s.scale.set(d,ni(.001,g*(t.ride==="bike"?l:1)),1),c.s.renderOrder=0,c.sh.scale.set(d*.95,d*.2,1),c.visible=h>t.x-9.5&&(t.ride!=="bike"||l>.01)}function pw(n,e,t,i){let{sasson:s,time:r}=n,o=1.3,a=s.mode==="entrance";if(a&&(s.t<Et.smoke+.25&&t(s.host),i(s.show,()=>jx(xe)).sync(s,n.p,Gt,o),s.t<Et.reveal))return;let l=Qx(s,r),f=s.speed>.4&&!s.wind?.05*Ns(De(s.stride*2.5)):.012*De(r*5),u=s.wind>0?1-s.wind/s.delay:0,d=s.mode==="out"?.5*De(Zt*Tt(1,(r-s.outAt)/.42)):0,g=e(s,"sasson"+l,s.y+o*.469+f+d,o,{ground:!0,rot:s.mode==="strip"&&s.look==="sweater"?.05*De(r*70):0});g.s.scale.y*=1-.05*u;let c=s.hit/.089;g.s.material.color.setRGB(1+c*1.9,1-c*.2,1-c*.3),g.s.renderOrder=a?8:1;let x=et(n.room,s.x,s.z,0,s.y+.05);g.sh.position.y=x+.02,g.sh.scale.set(.72,.42,1),g.mark||(g.mark=ds(g,xe.ring,16760146,.95),g.tag=Kr(g,Dp("SASSON")),g.tag.scale.set(.93,.31,1)),g.mark.visible=s.mode==="fight",g.mark.position.y=x+.025,g.mark.scale.setScalar(s.wind?1.5-.5*u:1),g.mark.material.color.setHex(s.wind?16201767:16760146),g.tag.visible=s.mode!=="strip"&&!(a&&s.t<Et.hello),g.tag.position.y=s.y+1.2+f,g.tag.renderOrder=a?8:1}function mw(n,e){let{jesse:t,p:i,time:s}=n,{mark:r,mode:o,from:a,to:l,t:h}=t,f=o==="run",u=o==="pounce",d=o==="warn",g=(l.x-a.x)*pn(i.a)+(l.z-a.z)*De(i.a)<0,c=f?"run-jesse"+bt(s*15)%8+(g?"L":""):d?"jesse1":u?h<.69?"jesse2":"jesse3":o==="sit"||h<.38?"jesse4":bt(s*5)%2?"jesse0":"jesse5",x=f?1.43:u?1.13:1.15,m=Math.hypot(t.x-i.x,t.z-i.z),p=Tt(1,ni(0,(m-.48)/1.05)),v=f?.04*Ns(De(s*13)):d?.036*Ns(De(h*Zt*3)):.014*De(s*7),S=e(t,c,t.y+x*(f?.37:.44)+v,x,{ground:!0,alpha:p,rot:u?.19*t.side*De(h*Zt):0});d&&(S.s.scale.y*=1-.12*h),u&&(S.s.scale.x*=1+.07*De(Zt*h));let _=et(n.room,t.x,t.z);S.sh.position.y=_+.021,S.sh.material.opacity=.74/(1+ni(0,t.y-_)),S.paw||(S.paw=ds(S,xe.paw,kl,.88),S.timer=ds(S,xe.ring,16759019,1),S.paw.renderOrder=1,S.timer.renderOrder=2,S.tag=Kr(S,Dp("JESSE")),S.tag.scale.set(.93,.31,1)),S.tag.visible=!u&&p>.68&&m>2,S.tag.position.y=t.y+1.24+v,S.paw.visible=S.timer.visible=!!r,r&&(S.paw.position.set(r.x-t.x,r.y+.047,r.z-t.z),S.paw.rotation.z=i.a,S.paw.scale.setScalar(r.r*2),S.timer.position.copy(S.paw.position),S.timer.position.y+=.01,S.timer.scale.setScalar(r.r*(2.25+.7*oc(t))),S.paw.material.opacity=.77+.19*De(s*17))}function Xu(n){let{p:e,time:t}=n,i=n.shake*(Math.random()-.5),s=(n.impact/.45)**2,r=De(Zt*n.rush/.235),o=(n.introTime||0)/.86,a=o*o*(3-2*o),l=Gt.baseFov+a*9+r*7+s*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil;Ns(Gt.fov-l)>.015&&(Gt.fov=l,Gt.updateProjectionMatrix()),Gt.position.set(e.x,e.y+.865,e.z),Gt.rotation.set(e.pitch,-e.a,i*.28+n.roll+.073*s*n.thump,"YXZ"),a&&(Gt.position.x-=1.55*a,Gt.position.y+=4.48*a,Gt.position.z+=5.12*a,Gt.rotation.x-=.47*a,Gt.rotation.y-=.15*a),Gt.updateMatrixWorld(),lw(n);for(let c of ar)c(t);Ip.forEach((c,x)=>{c.position.y=x<16?.25:(t*.26+x*.851)%3.8,c.material.opacity=(.62+De(x*7+t*(x<16?3:1.9))*.27)*(x<16?.36:.88)});for(let c of n.traces)gw(n,c.x,c.y,c.z,c.color,c.bolt);n.traces.length=0;let h=new Set;function f(c,x,m,p,v={}){let S=It.get(c);return S||(S=new ct,It.set(c,S),$t.add(S),S.s=Kr(S,xe[x]),v.ground&&(S.sh=ds(S,xa,kl,.78)),v.ring&&(S.ring=ds(S,xe.ring,v.ring,.95))),h.add(c),S.position.set(c.x,0,c.z),S.s.position.y=m,S.s.scale.setScalar(p),S.s.material.map=xe[x],S.s.material.rotation=v.rot||0,S.sh&&(S.sh.position.y=.007,S.sh.scale.set(p*.84,p*.52,1)),S.ring&&(S.ring.position.y=.014,S.ring.scale.setScalar(p*(1+.06*De(t*6)))),S.s.material.color.set(v.color||kl),S.s.material.opacity=v.alpha??1,S}function u(c,x,m){let p=It.get(c);if(!p){p=new ct,$t.add(p),It.set(c,p);let v=c.r?"mark":"lane";if(xe[v]||(xe[v]=cw(c.r)),p.base=ds(p,xe[v],kl,.85),p.base.scale.set(c.r?c.r*2:c.w,c.r?c.r*2:c.d,1),c.r){if(p.flash=ds(p,xe.ring,16771728,.9),c.id!=="stamp"&&(xe.area||(xe.area=Kt(256,256,S=>{S.fillStyle="#ff1739b0",S.strokeStyle="#ffa987",S.lineWidth=8,S.beginPath(),S.arc(128,128,123,0,2*Zt),S.fill(),S.stroke()})),p.base.material.map=xe.area),c.id==="stamp"){p.plunger=[];for(let[S,_,T,M,y]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let b=new Qe(new Rt(_,S,M,20),new dt({color:y}));b.userData.height=T,p.add(b),p.plunger.push(b)}}}else p.rotation.y=-c.a;p.position.set(c.x,.034+(c.y||0),c.z),y1(p,c,xe)}if(h.add(c),v1(n,p,c,x,m),p.plunger){let v=Math.hypot(c.x-n.p.x,c.z-n.p.z);for(let S of p.plunger)S.position.y=S.userData.height+(m?(1-x)**2*13:x**1.8*64),S.visible=v>1.56&&S.position.y<4.2}p.base.material.opacity=m?x:.77+.21*De(t*23),m&&(p.base.position.y=(1-x)*.27,p.base.material.blending=gt),p.flash&&(p.flash.scale.setScalar(c.r*(m?3.8-x:2.24)),p.flash.position.y=m?.15:.39,p.flash.material.opacity=m?x:.59+.27*De(12*t))}for(let c of n.room.blocks)if(c.drop){let x=t-c.at,m=f(c,c.loot,.52+.075*De(x*4.7)+.51*De(Zt*Tt(1,x*2)),.62,{rot:.11*De(x*3),ground:!0,ring:c.loot?5701631:16736330});m.s.renderOrder=3}for(let c of n.hazards){let x=It.get(c);x||(x=new ct,$t.add(x),It.set(c,x),x.map=ds(x,xe.puddle,kl,.9),x.position.set(c.x,c.y+.045,c.z)),h.add(c),x.map.scale.setScalar(c.r*2.2*Tt(1,(c.life-c.ttl)*9)),x.map.material.opacity=Tt(.9,c.ttl)}for(let c of n.foes)!c.ghost&&c!==n.sasson&&n.as(c,()=>d(c));function d(c){let x=!!c.downAt,m=x?Tt(1.04,t-c.downAt):0;for(let R of c.zones)u(R,c.wind/c.delay,!1);if(c.preview){let R=It.get(c.preview);R||(R=Ux(xe),$t.add(R),It.set(c.preview,R)),h.add(c.preview),R.sync(n,c,t)}let p=2.04,v=1-(c.wind/c.delay||0),S=c.type,_=c.anim>0?Tt(5,2+bt((.69-c.anim)*6.1)):c.wind>0?bt(v*2.88):0;if(c.type==="gal"?(c.change?(S="callgal",_=(c.change>.49?c.reserve:!c.reserve)?[7,6,5,4,3,2,1,0][Tt(7,bt((1.26-c.change)*5.18)+(c.change<=.49?1:0))]:c.change>.49?c.change>1.04?0:c.change>.73?1:c.change>.61?2:3:c.change>.355?4:c.change>.225?5:c.change>.116?6:7):c.reserve?(S="reserve",_=c.muzzle?3:c.wind?v>.44?2:1:c.recover>.28?2:c.recover?1:0):c.move==="stamp"||!c.move?(S="stampgal",_=c.wind?v<.18?0:v<.34?1:v<.51?2:v<.923?3:4:c.anim>.599?5:c.anim>.382?6:c.anim?7:0,_===3&&(p*=1.14)):_=c.wind?v>.6?2:1:c.anim?c.anim>.41?3:4:0,c.change&&(p*=1+.12*Math.exp(-((c.change-.49)**2)/.008))):c.type==="daniel"?(S="band",_=d0(c,v),_>=4&&(p*=1.12),p+=c.pulse*.18):c.type==="elad"?(S="fling",c.wind?_=v<.16?0:v<.44?1:v<.89?2:3:c.release?_=c.release>.17?4:c.release>.079?5:6:c.recover>.58?_=3:_=c.recover||n.shots.some(R=>R.disc&&R.owner===c)?7:0):Vu.includes(c.type)&&(S="act-"+c.type,_=m1(c,v)),c.flight&&!x)S="run-"+c.type+(c.reserve?6:2)+(c.dir<0?"L":"");else if(!c.wind&&!c.recover&&!c.change&&c.speed>.4){let R=c.type==="gal"?bt(c.stride*7)%4+(c.reserve?4:0):bt(c.stride*8)%8;S="run-"+c.type+R+(c.dir<0?"L":"")}else S+=_;c.wind>0&&(p*=1+.064*v);let T=g1(c,v,t,_),M=c.flinch>0&&!c.wind&&!c.change&&!c.rush&&!c.muzzle&&!c.strike&&!c.release&&!c.pulse&&!(c.type==="daniel"&&c.recover);if(x||M){let R=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv","amir"].indexOf(c.reserve?"reserve":c.type),I=x?m<.09?0:m<.23?1:m<.545?2:3:c.flinch>.126?1:0;S="recoil"+"ABCDEF"[bt(R/2)]+(R%2*4+I),p=1.91*(x?1+.068*De(Tt(1,m*3.5)*Zt)-.13*m:1)}p*=n.tune.size;let y=x?.61*ni(0,De(Tt(1,m/.545)*Zt))+.073*ni(0,De((m-.545)*17))*(m>.545?1:0):T.up,b=f(c,S,p*.478+y,p,{ground:!0,ring:c.enraged?16723798:16760146,rot:x?.125*De(m*11)*c.turn:T.tilt,alpha:1});if(b.position.y=c.y,x&&n.result!=="win"&&(b.s.material.opacity=Tt(1,ni(.42,2.2-m*1.7))),c.flight){let R=et(n.room,c.x,c.z,0,c.y)-c.y;b.sh.position.y=R+.02,b.ring.position.y=R+.025,b.s.material.rotation=.18*De(Zt*2*c.flight.t)}else b.sh.position.y=.018,b.ring.position.y=.021;let N=c.hit/.089;if(b.s.material.color.setRGB(1+N*1.98,1-N*.21,1-N*.31),x||(b.s.scale.y*=1+T.scale,b.s.scale.x*=1-T.scale*.59),b.ring.material.color.setHex(c.exposed?4653047:c.wind?16201767:c.enraged?16723798:16760146),c.wind&&b.ring.scale.setScalar(p*(1.44-.59*v)),!x&&c.echo)for(let R of c.echo){let I=1-(t-R.at)/.165;if(I<=0)continue;let C=f(R,S,b.s.position.y,p*(.86+I*.12),{alpha:I*.34,color:16742208});C.s.renderOrder=0}if(b.s.renderOrder=1,c.rush&&!x&&b.s.scale.multiplyScalar(1.05),x&&(b.ring.visible=!1),c.change&&!x?(b.wipe||(b.wipe=ds(b,xe.ring,16768359,.92),b.wipe.scale.setScalar(1.85)),b.wipe.visible=c.change<.87,b.wipe.position.y=(.87-c.change)*2.32,b.wipe.material.opacity=Tt(1,c.change*4)):b.wipe&&(b.wipe.visible=!1),b1(n,b,v,xe),(c.move==="papers"||b.copies)&&a1(b,c,v,xe),c.reserve&&(c.wind||c.muzzle)&&!n.result){b.sight||(b.sight=new Qe(new mt(.014,.014,1),new dt({color:16725296,transparent:!0,depthWrite:!1})),b.add(b.sight),b.flash=Kr(b,xe.fire),b.flash.renderOrder=3);let R=-.54*pn(c.aim)+.17*De(c.aim),I=-.54*De(c.aim)-.17*pn(c.aim),C=c.target.x-c.x-R,E=c.target.z-c.z-I,D=b.sight;D.visible=!!c.wind&&v>.44,D.position.set(R+C*.44,1,I+E*.44),D.scale.z=.88*Math.hypot(C,E),D.rotation.y=Math.atan2(C,E),D.material.opacity=.4+.25*De(t*32)+.26*v,b.flash.visible=!0,b.flash.position.set(R,1.04,I),b.flash.scale.setScalar(c.muzzle?.57:.16+.085*v)}else b.sight&&(b.sight.visible=b.flash.visible=!1)}n.arrival&&dw(n,f),n.jesse&&mw(n,f);let g=(c,x)=>{let m=It.get(c);return m||(m=x(),$t.add(m),It.set(c,m)),h.add(c),m.sync(c,t),m};n.sasson&&pw(n,f,c=>n.as(c,()=>d(c)),(c,x)=>{let m=It.get(c);return m||(m=x(),$t.add(m),It.set(c,m)),h.add(c),m});for(let c of n.shots){if(c.gone)continue;let x=fo(n,c);if(x?.path&&c.wall===void 0){c.road??={};let R=It.get(c.road);R||(R=Jx(xe),$t.add(R),It.set(c.road,R)),h.add(c.road),R.sync(n,c,t)}if(c.doomed=!!x?.hit,c.ring){g(c,()=>Fx(xe));continue}if(c.wall!==void 0){g(c,()=>kx(c,xe));continue}let m=et(n.room,c.x,c.z,0,c.y);if(c.wave){let R=f(c,c.icon,c.y+.055*De(t*12),1.44,{rot:.125*De(c.age*8),ground:!0});R.sh.position.y=m+.02,R.s.scale.y*=.46,R.s.renderOrder=3;continue}if(c.paper||c.disc||c.tracer){let R=It.get(c);R||(R=c.paper?l1(xe,xa):h1(c,xe,xa),$t.add(R),It.set(c,R)),h.add(c),R.sync(c,Gt);continue}if(c.lob){c.spot??={};let R=It.get(c.spot);R||(R=Ox(xe),$t.add(R),It.set(c.spot,R)),h.add(c.spot),R.sync(c,t)}let p=Cl(c),v=p===Mt.back,S=Math.hypot(c.x-e.x,c.z-e.z),_=c.ball?.34:c.hatch?.52:c.icon===11?.65:c.gold?.42:c.icon==="envelope"&&!c.mail?.64:.54,T=(c.size??_)*(c.mail?1.12:1)*Tt(1,.42+S*.4),M=c.lob?c.age*9:c.icon===5||c.icon==="s11"||c.icon==="s13"?c.age*8:c.mail?.16*De(t*4+c.phase):c.chick?.2*De(t*22):De(t*7+c.age)*.2,y=c.fake?.24+.12*De(t*31+c.x*5):c.wait>0&&!c.mail?.62+.3*De(t*26):1,b=f(c,c.icon,c.y+(v||c.lob?0:.05*De(c.age*8)),T,{rot:M,ground:!0,ring:p,alpha:y});b.s.renderOrder=3,b.sh.position.y=m+.02,b.ring.position.y=m+.028,b.sh.scale.set(.46+T*.5,.34+T*.3,1),b.ring.material.color.setHex(p),b.ring.visible=!c.lob&&!c.fake,b.ring.scale.setScalar((.4+T*.55)*(1+.09*De(t*9))),c.flash>0?b.s.material.color.setRGB(3,2.4,2.4):c.fake&&b.s.material.color.setHex(12033023),b.glow||(b.glow=Kr(b,xe.fire),b.glow.renderOrder=2,b.glow.material.blending=gt,b.streak=new Qe(new Qs(1,1,7).rotateX(-Zt/2),new dt({blending:gt,transparent:!0,opacity:.62,depthWrite:!1})),b.add(b.streak)),b.glow.visible=!c.fake,b.glow.material.color.setHex(p),b.glow.material.opacity=c.mail?.4:.72,b.glow.position.y=b.s.position.y,b.glow.scale.setScalar(T*(v?2.1:1.65));let N=Math.hypot(c.vx,c.vz);if(b.streak.visible=!c.fake&&!c.lob&&N>1.2,b.streak.visible){let R=b.streak,I=Tt(c.mail&&c.mail!=="urgent"?.5:1.35,c.age*5,N*.17),C=Math.atan2(c.vx,c.vz),E=.1+T*.17;R.scale.set(E,E,I),R.material.color.setHex(p),R.rotation.y=C,R.position.set(-De(C)*I*.55,c.y,-pn(C)*I*.55)}c.full>1&&(b.bar||(b.bar=new Qe(new _t(1,.09),new dt({color:16769356,depthWrite:!1,transparent:!0})),b.add(b.bar),b.bar.renderOrder=4),b.bar.visible=c.hp<c.full,b.bar.quaternion.copy(Gt.quaternion),b.bar.position.y=c.y+T*.62,b.bar.scale.x=.9*T*ni(.05,c.hp/c.full))}for(let c of n.rockets){if(c.dog){let S=c.vx*pn(e.a)+c.vz*De(e.a)<0,_=f(c,"run-jesse"+bt(t*17)%8+(S?"L":""),c.y+.5,1.25,{ground:!0});_.sh.position.y=et(n.room,c.x,c.z,0,c.y+.1)+.02,_.s.renderOrder=3;continue}let x=f(c,"s10",c.y,.5*Tt(1,.5+c.age*3),{rot:c.spin+c.age*11,ground:!0});x.sh.position.y=et(n.room,c.x,c.z,0,c.y)+.02,x.s.renderOrder=3,x.streak||(x.streak=new Qe(new Qs(.15,1,8).rotateX(-Zt/2),new dt({color:16758076,blending:gt,transparent:!0,opacity:.7,depthWrite:!1})),x.add(x.streak));let m=Math.atan2(c.vx,c.vz),p=Tt(1.7,c.age*9),v=Math.hypot(c.vx,c.vz);x.streak.scale.z=p,x.streak.rotation.set(-Math.atan2(c.vy,v),m,0,"YXZ"),x.streak.position.set(-De(m)*p*.5,c.y,-pn(m)*p*.5)}for(let c of n.fx){let x=c.ttl/c.life,m=Tt(1,x*2);if(c.impact)u(c,x,!0);else if(c.star){let p=f(c,"spark",c.y,c.size*(.4+De(Zt*x)),{alpha:m,rot:x*.56,color:c.crit?16763986:16774337});p.s.renderOrder=4}else if(c.shock){let p=It.get(c);if(!p){p=new ct;for(let v=0;v<2;v++){let S=ds(p,xe.ring,v?16760373:16773090,1);S.material.blending=gt}$t.add(p),It.set(c,p),p.position.set(c.x,c.y||0,c.z)}for(let[v,S]of p.children.entries())S.position.y=.12+.38*x*(1+v),S.scale.setScalar((1-.8*x**2)*(v?4.65:5.21)*(c.small?c.small/2.1:1)),S.material.opacity=m;h.add(c)}else if(c.chip){let p=It.get(c);if(!p){let v=new mt(.155,.19,.12);for(let S=0;S<v.attributes.uv.count;S++){let _=v.attributes.uv;_.setXY(S,_.getX(S)*.29+Ns(c.vx%1)*.67,_.getY(S)*.3+Ns(c.vy%1)*.7)}p=new Qe(v,new dt({map:xe["case"+n.level]})),$t.add(p),It.set(c,p)}h.add(c),p.position.set(c.x,c.y,c.z),p.scale.setScalar(m),p.rotation.set(x*13,c.vy*6,x*9)}else if(c.sweater){let p=f(c,"sweater",c.y,c.size,{alpha:Tt(1,x*4),rot:.5*De((1-x)*9)});p.glow||(p.glow=Kr(p,xe.halo),p.glow.material.blending=gt,p.glow.material.color.setHex(16759098),p.glow.renderOrder=3,p.s.renderOrder=4),p.s.material.color.setRGB(2.5,2.4,3),p.glow.position.y=c.y,p.glow.scale.setScalar(c.size*1.5),p.glow.material.opacity=Tt(.8,x*3)}else if(c.sheet)f(c,"sheet",c.y,.36,{alpha:Tt(1,x*3),rot:c.vx*5+c.ttl*9}).s.scale.x*=.74;else if(c.word){let p=f(c,"ring",c.y,c.size,{alpha:m,rot:.12});p.s.material.map=Dp(c.word),p.s.scale.y*=.34,p.s.renderOrder=4}else if(c.line){let p=It.get(c);if(!p){p=new ct,$t.add(p),It.set(c,p);let v=new Qe(new mt(c.width,c.width,c.len),new dt({color:c.color,transparent:!0,depthWrite:!1}));p.add(v),p.position.copy(c.pos),p.lookAt(c.target)}p.children[0].material.opacity=m,p.children[0].scale.x=p.children[0].scale.y=.3+x*.7,h.add(c)}else f(c,c.icon??"fire",c.y,c.size*(.55+.45*x),{color:c.color,alpha:m,rot:c.ttl*9})}for(let[c,x]of It)h.has(c)||(E1(x),It.delete(c));$r.render($t,Gt),a||o1($r,n,Gt.aspect)}var Ns=Math.abs;function gw(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:l}=n,h=new G(l.x+De(l.a)*.44+pn(l.a)*.064,l.y+.77+l.pitch*.43,l.z-pn(l.a)*.44+De(l.a)*.064),f=new G(e,t,i);n.fx.push({line:!0,width:a,target:f,pos:h.clone().lerp(f,.5),len:h.distanceTo(f),color:s,ttl:o,life:o})}var he=n=>document.getElementById(n),{min:di,max:lr,sin:FC,cos:kC,round:ju,floor:Ku,PI:zC}=Math,Np=he("menu"),kn=he("hud"),An=he("content"),no=he("world"),Jt="home",nt,Rn=!1,Zn=0,Ti=!1,cr=null,Qu=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,ln=Qu;kn.classList.toggle("touch",ln);document.addEventListener("pointerdown",n=>{Rn||!n.pointerType||(ln=Qu||n.pointerType!=="mouse",kn.classList.toggle("touch",ln))},!0);var Up=new Map,Pt,ya,pi=!1,jr,Yl,Zl={},ps=(n,e)=>{if(Up.has(n))return Up.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function ii(n,e){Up.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var hr=ps("duels",{}),mi=ps("round",0),_a=ps("order",null),Qr=0,Os=ps("sensitivity",1);pi=ps("mute",!1);var Us=ps("music",80),Gp=()=>pi?"Sound off":"Music "+Us+"%",Ce={mode:"story"},Xi=Ri[ps("difficulty")]?ps("difficulty"):"full",zn={foes:["gal"],rules:[],difficulty:"full"},P1=null;vm(_a)||(_a=tn.map((n,e)=>e));var Kl=()=>ps("secret",!1)||mi>=9||Zi.every(n=>hr[n]),dr=()=>rt("Pace: "+Ri[Xi].name,"pace");function L1(){he("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(pi?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',he("audio").title=pi?"Unmute":"Mute"}L1();var Xl=new Map;function Wl(n){return Zl[n]?Promise.resolve(Zl[n]):(Xl.has(n)||Xl.set(n,xw(n).finally(()=>Xl.delete(n))),Xl.get(n))}async function xw(n){for(let e=0;e<3;e++){let t=new AbortController,i=setTimeout(()=>t.abort(),7500);try{let s=await fetch("assets/"+n+".mp3",{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw new Error("Audio response "+s.status);let r=await Pt.decodeAudioData(await s.arrayBuffer());return Zl[n]=r,r}catch{e<2&&await new Promise(s=>setTimeout(s,350*(e+1)))}finally{clearTimeout(i)}}}function ef(){if(!Pt||Pt.state==="closed"){try{Pt=new AudioContext}catch{return}let n=Pt.createDynamicsCompressor();n.threshold.value=-6,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.14,n.connect(Pt.destination),ya=Pt.createGain(),ya.gain.value=.72,ya.connect(n),jr=new nc(Pt,n,Wl),Wl("standup"),Wl("score-menu").then(()=>{Jt==="home"&&Wl("score-crawl")});for(let e of["pew","jesse","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])Wl(e)}Pt.state!=="running"&&Pt.resume().catch(()=>{})}function D1(){pi||(!Pt||Pt.state!=="running"?(ef(),io()):!jr.current&&!Xl.size&&io())}function xt(n,e,t,i="triangle",s=.12){if(!Pt||pi)return;let r=Pt.createOscillator(),o=Pt.createGain(),a=Pt.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(ya),r.start(a),r.stop(a+t+.01)}function R1(n,e,t,i){let s=Pt.sampleRate*t|0,r=Pt.createBuffer(1,s,Pt.sampleRate),o=r.getChannelData(0);for(let u=0;u<s;u++)o[u]=Math.random()*2-1;let a=Pt.createBufferSource(),l=Pt.createBiquadFilter(),h=Pt.createGain(),f=Pt.currentTime;a.buffer=r,l.type="bandpass",l.Q.value=1.1,l.frequency.value=n,l.frequency.exponentialRampToValueAtTime(e,f+t),h.gain.value=i,h.gain.setValueAtTime(i,f+t*.55),h.gain.exponentialRampToValueAtTime(1e-4,f+t),a.connect(l).connect(h).connect(ya),a.start()}function fi(n,e=.65,t=1,i=!1){if(!Pt||pi)return;if(n==="flush"){R1(2600,240,1.25,.5),xt(260,70,.9,"sine",.16);return}if(n==="engine"){xt(62*t,128*t,.95,"sawtooth",.13),xt(41*t,86*t,1,"square",.07),R1(300,900,.8,.1);return}if(n==="hum"){xt(180,840,.95,"sine",.12),xt(271,1270,.95,"sine",.06);return}if(n==="bell"){for(let[o,a]of[2093,2637,2093,2637].entries())setTimeout(()=>xt(a,a*.995,.42,"sine",.11),o*85);return}if(n==="hop"){xt(106,410,.2,"triangle",.27),xt(69,42,.1,"sine",.28);return}if(n==="land"){xt(118,34,.19,"sine",e),xt(309,46,.086,"triangle",e*.53);return}if(n==="launch"){xt(99,780,.47,"triangle",.29),xt(295,1260,.37,"sine",.126);return}if(n==="call"){xt(720,1230,.22,"sine",.19),xt(1080,1845,.29,"sine",.13);return}if(n==="clink"){xt(1950*t,635*t,.073,"sine",e*.57),xt(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){xt(1250,1350,.104,"square",e*.25),xt(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(xt(984*t,618*t,.077,"sine",e*.37),xt(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="whiff"){xt(1500*t,340*t,.13,"sine",e*.5),xt(240*t,520*t,.1,"triangle",e*.3);return}if(n==="parry"&&(xt(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return xt(338*t,190*t,.34,"triangle",.21);if(n==="dash"){xt(130,990,.18,"sine",.22),xt(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(xt(176,39,.137,"sine",.33),xt(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(xt(115,31,.255,"sine",.46),xt(268,52,.124,"triangle",.29)),n==="hurt")return xt(115,42,.27,"sawtooth",.18);if(!Zl[n])return;let s=Pt.createBufferSource(),r=Pt.createGain();return s.buffer=Zl[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(ya),s.start(),s}function Op(){jr?.stop()}var Fp=()=>nt.director?nt.director.wave>4:nt.foes.some(n=>n.enraged),N1=0;function io(){if(!Pt||pi||!Us||document.hidden){Op();return}let n=lm(Jt);Rn?jr.play(nt.data.id,Fp(),.0065*Us,Yl):Jt==="intro"||Jt==="briefing"?jr.play(tn[Zn].id,!1,.0039*Us,Yl):n==="crawl"?jr.play(n,!1,.0065*Us,n,{since:Pt.currentTime-(performance.now()-N1)/1e3,backup:!1}):n?jr.play(n,!1,.0036*Us,n,{backup:!1}):Op()}function U1(){ef(),pi=!pi,ii("mute",pi),L1(),pi||xt(350,770,.16),io();let n=An.querySelector("[data-cmd=music]");n&&Ft(n,Gp())}he("audio").onclick=U1;he("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(he("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",he("sparks").append(e)}function Bn(n,e,t,i){Jt=n,Rn=!1,cr=null,sf(),document.pointerLockElement&&document.exitPointerLock(),Np.hidden=!1,kn.hidden=!0,Np.className=n,An.innerHTML=e,he("foot").textContent=t||"ASE WARS  /  TEL AVIV",he("stamp").textContent=i||"",An.getAnimations().forEach(s=>{s.cancel(),s.play()}),io(),(n==="intro"||n==="briefing")&&Cw()}var yw=n=>String(n+1).padStart(2,"0"),ur=n=>n.toFixed(1)+"s",O1=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',ba=()=>Zi.filter(n=>hr[n]).length;function Hp(){let n=mi>0&&mi<10;Ce={mode:"story"},Bn("home",'<section class="hero"><h1>ASE<b>WARS</b></h1><div class="ribbon">EPISODES I \u2013 IX</div><p>Nine coworkers went to the dark side.<br>HR is not coming.</p>'+Xt(n?"Continue \u2022 "+Ra(mi):mi===10?"Play again":"Start campaign",n?"continue":"start")+Xt("Game modes","modes","btn levels")+'<div class="actions">'+(n?rt("Restart","start"):"")+rt("Episodes","choose")+rt("Daily","mode-daily")+rt("Office Cam","reels")+"</div></section>","ASE WARS   /   TEL AVIV",ba()?ba()+" / 9   DEFEATED":"SIX MODES   //   TEN BOSSES")}function F1(){let n=Jt==="pause",e='<div class="ends">'+(n?"":dr())+(n?rt("\u2039 Resume","resume"):rt("\u2039 Menu"))+"</div>";Bn("choose",'<section class="pick"><div class="hline"><h2>Pick an <span>episode</span></h2>'+e+'</div><div class="rivals">'+tn.map((t,i)=>{let s=hr[t.id],r=i===9&&!Kl();return'<button class="rival tile'+(i===9?" secret":"")+(r?" locked":"")+'" data-cmd="duel-'+i+'"'+(r?" disabled":"")+' aria-label="Episode '+Ra(i)+" \xB7 "+(r?"Locked":Hn(t.id)+" \xB7 "+t.room)+(s?" \xB7 Best "+ur(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+Ra(i)+"</small>"+(s?"<strong>\u2713 "+ur(s)+"</strong>":"")+Ji(t.id)+"<div><h3>"+(r?"???":Hn(t.id))+"</h3><p>"+(r?"Finish the campaign":t.room)+"</p></div></button>"}).join("")+"</div></section>",ln?"Campaign progress stays saved":"1 \u2013 9, 0  /  Pick an episode   \u2022   Campaign progress stays saved",ba()+" of 9 beaten")}function Vp(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function Wp(n){cr={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:he("reel").getContext("2d"),frame:-1},k1(0)}function k1(n){let e=cr,t=e.time+=n;if(e.pet&&(e.pet=lr(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),Ku(t*16)!==e.frame){if(e.frame=Ku(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&fi(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&fi("hen",.45,1.17),e.h==="tal"&&fi("bottle",.88,1),e.h==="yaron"&&fi("ping",.48,1),e.h==="yehuda"&&fi("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&fi(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,fi("call")),w1(e.ctx,e.h,t,e.pet),he("caption").textContent="\u201C"+lo[e.h][e.impact?2:1]+"\u201D",he("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function kp(n){let e=Hs[(n+Hs.length)%Hs.length];Bn("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+rt("\u2039 Menu")+"</div>"+Vp()+'<div class="row">'+rt("\u2039 Prev","prev")+O1(e)+(e==="jesse"?Xt("Pet Jesse","pet"):Xt("Fight "+e,"duel-"+Zi.indexOf(e)))+rt("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+lo[e][4],yw(Hs.indexOf(e))+" / 10"),Wp(e)}function Xp(){return'<div class="keys">'+(ln?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault &nbsp; <b>Swap</b> 3 guns":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>1 2 3</b> guns &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash &nbsp; <b>Q</b> shield")+'</div><p class="fine tones"><span style="--c:#ff3048">Red path hits you</span><span style="--c:#3dffb0">Green path misses</span>'+[["#35fffa","Shoot it back"],["#c168ff","Shoot it down"],["#ffc629","Jump over it"]].map(([n,e])=>'<span style="--c:'+n+'">'+e+"</span>").join("")+"</p>"}var qp=n=>"Episode "+Ra(n),Jl=()=>Ti?Zn:Qr,z1=()=>{Kl()&&ii("secret",!0),_a=ym(Math.random()*1e9>>>0),mi=0,ii("order",_a),ii("round",0),Ew()},ql=n=>{Qr=n,va(_a[n])};function va(n,e=!1){Zn=n,Ti=e,Ce={mode:"story"},Yl={};let t=tn[Zn];Bn("intro",'<section class="brief"><div class="reelwrap">'+(n===9?uc(["amir"]):Vp())+'</div><div class="info">'+Mr(qp(Jl())+"  \u2022  "+t.room)+"<h2>"+Hn(t.id)+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+Xt("Fight "+Hn(t.id),"go")+dr()+rt("Back",Ti?"choose":"home")+'</div></div><div class="instructions">'+Xp()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",hr[t.id]?"Best   "+ur(hr[t.id]):""),n<9&&Wp(t.id)}var En=n=>ps(n,{});function Yp(){let n=gf(),e=En("daily"),t=En("overtime"),i=En("inbox"),s=Object.keys(En("pairs")).length;Bn("modes",Um({campaign:ba()?ba()+" / 9":"",overtime:t.n?"Shift "+t.n:"",pairs:s?s+" / "+Gs.length:"",inbox:i.n?"Wave "+i.n:"",daily:e.key===n.key?"\u2713 "+Dn(e.score):"#"+n.number},dr()),ln?"":"1 \u2013 6  /  Pick a mode","")}function Zp(n){if(n==="campaign")return mi>0&&mi<10?ql(mi):z1();if(n==="pairs")return Bn("pairs",Om(En("pairs"),dr()),"Hit one and the other keeps talking","");if(n==="custom")return Yu();if(n==="daily")return B1();Ce={mode:n,seed:Math.random()*1e9>>>0,n:1,owned:[],score:0,carry:null},n==="inbox"?_w():vw()}function $l(n,e,t){Zn=n.level??xi(n.foes[0]),Yl={},Bn("briefing",Fm({guide:Xp(),...n}),e,t)}function vw(){let n=En("overtime"),e=cc(Ce.seed,1);$l({art:0,level:xi(e.foes[0]),over:"Overtime  \u2022  Endless",name:"One more <span>shift</span>",sub:"It\u2019s 17:59",tip:"Your health carries over. Win a shift, pick a perk. Every fourth shift is double-booked, and every tenth goes to A.M.I.R.",buttons:Xt("Clock in","go")+dr()+rt("Back","modes")},"First up: "+ms(e.foes),n.n?"Best   Shift "+n.n+"   /   "+Dn(n.score):"")}function _w(){let n=En("inbox");$l({art:2,level:8,over:"Inbox Zero  \u2022  Survival",name:"99+ <span>unread</span>",sub:"All of it marked urgent",tip:"Shoot the mail before it reaches you. Leave the green phishing mail alone and let it drift past. A perk every third wave.",buttons:Xt("Open inbox","go")+dr()+rt("Back","modes")},"The PDF-614 clears a crowd. Aim it at your feet to jump higher.",n.n?"Best   Wave "+n.n+"   /   "+Dn(n.score):"")}function bw(n){let e=Gs[n];Ce={mode:"pairs",foes:e.foes,rules:[],pair:n},$l({foes:e.foes,over:"Double-booked  \u2022  "+(n+1)+" of "+Gs.length,name:e.name,sub:ms(e.foes),tip:e.line+" They take turns attacking. Knock one out and the other gets angry.",buttons:Xt("Fight","go")+dr()+rt("Back","mode-pairs")},"Your shots go to whoever you\u2019re aiming at",En("pairs")[n]?"Best   "+Dn(En("pairs")[n]):"")}function B1(){let n=gf(),e=En("daily"),t=e.key===n.key,i=En("attendance");Ce={mode:"daily",foes:n.foes,rules:n.rules,day:n,difficulty:"full"},$l({foes:n.foes,over:"Daily stand-up  \u2022  #"+n.number,name:ms(n.foes),rules:n.rules,tip:t?"You already attended. Your best today is "+Dn(e.score)+". Try to look better.":"Everyone on the team gets this exact fight until midnight. Best score counts.",buttons:Xt(t?"Try again":"Attend","go")+(t?rt("Share","share"):"")+rt("Back","modes")},"Same fight, same rules, full-time pace for everyone",i.n>1?i.n+" days in a row":"")}function Yu(n){let e=(zn.foes.length?ms(zn.foes):"Nobody invited yet")+(zn.rules.length?"  \u2022  "+zn.rules.length+(zn.rules.length>1?" conditions":" condition"):"  \u2022  No conditions"),t=km(zn,Kl()||zn.foes.includes("amir"),e);if(!n)return Bn("custom",t,"Copy the link and send it to someone who deserves it","");let i=document.activeElement?.dataset?.cmd;An.innerHTML=t,An.querySelector('[data-cmd="'+i+'"]')?.focus()}function Sw(){let n=P1;Ce={mode:"invite",foes:n.foes,rules:n.rules,difficulty:n.difficulty,beat:n.beat},$l({foes:n.foes,over:"You\u2019re invited  \u2022  Attendance required",name:ms(n.foes),rules:n.rules,tip:n.beat?"Whoever sent this scored "+Dn(n.beat)+". Your calendar shows you\u2019re free.":"A colleague set this up especially for you. Your calendar shows you\u2019re free.",buttons:Xt("Accept","go")+rt("Decline")},Ri[n.difficulty].name+" pace",n.beat?"Score to beat   "+Dn(n.beat):"")}function C1(n,e,t){let i=n.indexOf(e);i>=0?n.splice(i,1):(n.push(e),n.length>t&&n.shift())}async function I1(n,e){try{Qu&&navigator.share?await navigator.share({text:n}):(await navigator.clipboard.writeText(n),Ft(e,"Copied!"))}catch(t){if(t?.name==="AbortError")return;let i=document.createElement("textarea");i.className="copy",i.readOnly=!0,i.value=n,e.after(i),i.focus(),i.select()}}function G1(n,e,t){let i=Ce.mode==="inbox",s=i?nt.director.wave:Ce.n;Bn("perks",zm(Sm(Ce.seed,s,Ce.owned,i),{over:n,name:e,next:t,owned:Ce.owned}),ln?"":"1 \u2013 3  /  Pick one","")}function Mw(n){if(!(Jt!=="perks"||!Pn[n])){if(Ce.owned.push(n),fi("upgrade",.6,1.2),Ce.mode==="inbox"){let e=nt,t=e.tune;return Pn[n].set(t),e.maxHP=t.maxHP,e.cap=t.cap,e.ammo=e.cap,e.hp=di(e.maxHP,e.hp+(Pn[n].heal||0)),n==="bubbly"&&(e.charge=10),n==="fetch"&&(e.fetchIn=1),eo(!0)}Ce.carry.hp+=Pn[n].heal||0,Ce.n++,eo()}}var ww=()=>Ce.mode==="daily"?Em(Ce.day,Ce.last?.g||En("daily"),Ce.last?.total||En("daily").score):yf({foes:Ce.foes,rules:Ce.rules||[],difficulty:Ce.difficulty||Xi},Ce.last?.total);function Tw(n){let e=nt,{parts:t,total:i}=xf(e),s=Ce.mode;if(fi(n?"upgrade":"crash",.75),s==="overtime"&&n){Ce.score+=i;let a=cc(Ce.seed,Ce.n+1);return Ce.carry={hp:di(e.maxHP,e.hp+14),charge:e.charge},G1("Shift "+Ce.n+" done  \u2022  +"+Dn(i),"Pick a <span>perk</span>","<b>Next, shift "+a.n+":</b> "+ms(a.foes)+" "+a.rules.map(bf).join(""))}if(s==="overtime"||s==="inbox"){let a=s==="inbox"?e.director.wave:Ce.n,l=Ce.score+(s==="inbox"?ju(e.points):i),h=En(s),f=h.score&&l>h.score;h.score>=l||ii(s,{n:a,score:l}),Ce.last={g:e,total:l};let u=s==="inbox"?[["Reached wave",a],["Mail handled",e.director.read],["Best streak",e.bestStreak],["Perks",Ce.owned.length]]:[["Reached shift",a],["Shifts finished",a-1],["Perks",Ce.owned.length],["Near misses",e.grazes]];return Bn("loss over",Mf({art:s==="inbox"?2:0,over:s==="inbox"?"Inbox Zero":"Overtime",title:s==="inbox"?"Marked as <span>unread</span>":"Clocked <span>out</span>",quip:s==="inbox"?"You were removed from the thread. The thread continues.":tn[xi(e.boss.type)].loss,parts:u,total:l,record:f,scale:di(5,Ku(a/(s==="inbox"?3:2))),buttons:Xt("Go again","mode-"+s)+rt("Modes","modes")+rt("Menu")}),"",h.n?"Best   "+(s==="inbox"?"Wave ":"Shift ")+lr(h.n,a):"")}Ce.last={g:e,total:i};let r=!1;if(s==="pairs"){let a=En("pairs"),l=a[Ce.pair]||0;r=l>0&&i>l,n&&i>l&&ii("pairs",{...a,[Ce.pair]:i})}if(s==="daily"){let{day:a}=Ce,l=En("daily");r=l.key===a.key&&i>l.score,(l.key!==a.key||r)&&ii("daily",{key:a.key,score:i,result:e.result,endTime:e.endTime,hp:e.hp});let h=En("attendance");n&&h.last!==a.number&&ii("attendance",{last:a.number,n:h.last===a.number-1?h.n+1:1})}let o=s==="pairs"&&n&&Ce.pair<Gs.length-1?Xt("Next match","pair-"+(Ce.pair+1))+rt("Rematch","retry"):Xt(n?"Rematch":"Retry","retry");Bn((n?"victory":"loss")+" over",Mf({foes:Ce.foes,over:s==="daily"?"Daily stand-up  \u2022  #"+Ce.day.number:s==="pairs"?"Double-booked":"Custom invite",title:n?"Meeting <span>adjourned</span>":"Motion <span>denied</span>",quip:n?tn[xi(e.boss.type)].ko:tn[xi(e.boss.type)].loss,parts:t,total:i,record:r,beat:Ce.beat,buttons:o+rt(s==="daily"?"Share result":"Challenge a colleague","share")+rt(s==="pairs"?"Matches":"Modes",s==="pairs"?"mode-pairs":"modes")+rt("Menu")}),n?"KO in "+ur(e.endTime)+"   \u2022   "+e.grazes+" near misses":"Move sideways to dodge",vf[di(5,Ku(e.promotions?5:e.style))])}function H1(n){if(Ce.mode!=="story")return Tw(n);let e=nt.data,t=e.id,i=nt.endTime,s=hr[t];n&&((!s||s>i)&&(hr[t]=i,ii("duels",hr)),Ti||(mi=Qr+1,ii("round",mi)),(Zn===8||mi>=9)&&ii("secret",!0)),fi(n?"upgrade":"crash",.75);let r=Ti?Zn<8?Zn+1:-1:Qr<8?_a[Qr+1]:-1,o=r>=0?Xt("Next \u2022 "+Hn(tn[r].id),"nextboss"):Zn===9?Xt("Game modes","modes"):Ti?Xt("Episodes","choose"):Xt("Jesse\u2019s review","review");Bn(n?"victory":"loss",'<section class="result"><div class="spot">'+Ji(t)+"</div><div>"+Mr(qp(Jl())+"   \u2022   "+e.room)+"<h2>"+Hn(t)+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+ur(i)+"   \u2022   "+nt.hp+" HP left   \u2022   "+nt.parries+" counters   \u2022   "+nt.grazes+" near misses   \u2022   "+Dn(xf(nt).total)+" points":e.tip)+'</p><div class="row">'+(n?o:Xt("Retry","retry"))+rt(n?"Rematch":"See intro",n?"retry":"intro")+(n?"":dr())+(n&&Ti&&Zn===8?"":rt("Episodes","choose"))+rt("Menu")+"</div></div></section>",n?!Ti&&Qr===9?"Campaign complete. The next one is in a different order":"Rival defeated":"Move sideways to dodge",ba()+" / 9   DEFEATED")}function Aw(){Bn("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+Xt("Episode X",Ti?"duel-9":"nextboss")+"</div>"+Vp()+'<div class="row">'+rt("Main menu")+rt("Pet Jesse","pet")+rt("Game modes","modes")+O1("jesse")+"</div></section>","Unlocked   /   Episode X: something in the server room woke up",Ti?"":"One to go"),Wp("jesse"),fi("jesse",.83)}function Ew(){N1=performance.now(),Bn("crawl",Bm,"","");let n=An.querySelector("canvas").getContext("2d");for(let e=0;e<520;e++){n.fillStyle=e%9?"#ffffff":"#ffe7a8",n.globalAlpha=.25+Math.random()*.75;let t=Math.random()**4*2.6+.5;n.fillRect(Math.random()*1600,Math.random()*900,t,t)}An.querySelector(".scroll").addEventListener("animationend",()=>{Jt==="crawl"&&ql(0)})}function jl(){if(!Rn||nt.result)return;let n=nt,e=Ce.mode==="overtime"||Ce.mode==="inbox",t=Ce.mode==="story",i=n.director?"the inbox":ms(n.living.map(s=>s.type));Bn("pause",'<div class="paused">'+Mr("On hold  /  "+n.data.room)+"<h2>Beat <span>"+i+'</span></h2><p class="tip">'+(n.director?"Green mail on a hook is phishing. Let it go past. Everything else, shoot.":n.boss.data.tip)+"</p>"+Xp()+'<div class="row">'+Xt("Resume","resume")+rt("Sensitivity "+ju(Os*100)+"%","sensitivity")+rt(Gp(),"music")+(e?rt("Clock out","quit"):rt("Retry","retry"))+(t?rt("Episodes","choose"):"")+rt("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function V1(n=!1){let e={play:fi,finish:H1},t=Ce.mode;if(t==="story")return new Lr(Zn,e,{tune:_m(Jl(),Xi,tn[Zn].id),round:Jl(),entrance:!n});if(t==="inbox")return new Lr(xi("yariv"),e,{foes:["yariv"],mode:t,seed:Ce.seed,tune:Bs({difficulty:Xi})});if(t==="overtime"){let i=Ce.shift=cc(Ce.seed,Ce.n);return new Lr(xi(i.foes[0]),e,{foes:i.foes,mode:t,tune:bm(i,Ce.owned,Xi),carry:Ce.carry||{}})}return new Lr(xi(Ce.foes[0]),e,{foes:Ce.foes,mode:t,tune:Mm(Ce.foes,Ce.difficulty||Xi,Ce.rules)})}var Rw=()=>{let n=Ce.mode,e=n==="overtime"?Ce.shift.rules:Ce.rules||[];return[n==="story"?qp(Jl()):n==="overtime"?"Overtime  /  Shift "+Ce.n:n==="inbox"?"Inbox Zero":n==="daily"?"Daily  #"+Ce.day.number:n==="pairs"?"Double-booked":"Custom invite",e]};function eo(n=!1,e=!1){if(Zu=!0,!n)try{Jt!=="intro"&&Jt!=="briefing"&&(Yl={}),nt=V1(e),Zn=nt.level,ln&&(Jt==="intro"||Jt==="briefing")&&!nt.director&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(nt.introTime=.86),Ce.mode==="overtime"&&nt.pop("SHIFT "+Ce.n+"   /   "+ms(nt.foes.map(s=>s.type)).toUpperCase(),1.6),Lp(nt),Xu(nt)}catch(s){console.error(s),Bn("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+Xt("Menu","home")+"</div>");return}if(sf(),ln||W1(),cr=null,Np.hidden=!0,kn.hidden=!1,Jt="game",Rn=!0,!n){let s=nt.data,r=s.id==="yariv"?'<span class="duo">'+Ji("yariv")+Ji("jesse")+"</span>":Ji(s.id);he("reveal").innerHTML=r+"<div><b>"+Hn(s.id)+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+s.enrage+'</h3><p id="punchline">'+(s.phaseTip||s.line)+"</p></div>",he("others").innerHTML=nt.foes.length>1?nt.foes.map(o=>'<div style="--color:'+o.data.color+'"><span>'+Hn(o.type)+"</span><i></i></div>").join(""):""}let[t,i]=Rw();he("stage").innerHTML=t+"<span>"+nt.data.room+"</span>",he("rules").innerHTML=i.map(bf).join("")+(Ce.owned||[]).map(s=>'<span class="chip own" title="'+Pn[s].name+'">'+Sr(Pn[s].icon)+"</span>").join(""),kn.classList.toggle("mail",!!nt.director),kn.classList.toggle("crowd",nt.foes.length>1),n||(he("lastHP").style.transition="none",Wi(he("lastHP"),1),zp=!1),io(),Y1(),Bp=performance.now()}var zp=!1,Zu=!1;function Cw(){Zu||setTimeout(()=>{if(!(Zu||Rn||!["intro","briefing"].includes(Jt))){Zu=!0;try{let n=V1();Lp(n),Xu(n)}catch{}}},420)}function Ju(n){if(!n)return;ef(),xt(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":z1();break;case"skip":ql(0);break;case"modes":Yp();break;case"mode":Zp(t);break;case"pair":bw(+t);break;case"perk":Mw(t);break;case"face":C1(zn.foes,t,3),Yu(!0);break;case"rule":C1(zn.rules,t,12),Yu(!0);break;case"tempo":zn.difficulty=t,Yu(!0);break;case"play":if(!zn.foes.length)break;Ce={mode:"invite",foes:zn.foes.slice(),rules:zn.rules.slice(),difficulty:zn.difficulty},eo();break;case"copyinvite":zn.foes.length&&I1(yf(zn),An.querySelector("[data-cmd=copyinvite]"));break;case"share":I1(ww(),An.querySelector("[data-cmd=share]"));break;case"quit":nt.result="lose",nt.endTime=nt.time,H1(!1);break;case"pace":{let i=Object.keys(Ri);Xi=i[(i.indexOf(Xi)+1)%i.length],ii("difficulty",Xi),Ft(An.querySelector("[data-cmd=pace]"),"Pace: "+Ri[Xi].name),he("foot").textContent=Ri[Xi].blurb;break}case"continue":ql(mi);break;case"choose":F1();break;case"reels":kp(0);break;case"next":case"prev":kp(Hs.indexOf(cr.h)+(e==="next"?1:-1));break;case"pet":cr&&(cr.pet=1),fi("jesse",.9),he("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":(+t<9||Kl())&&va(+t,!0);break;case"nextboss":Ti?va(Zn+1,!0):ql(di(9,Qr+1));break;case"intro":va(Zn,Ti);break;case"review":Aw();break;case"go":eo();break;case"retry":eo(!1,!0);break;case"resume":eo(!0);break;case"music":{if(pi)U1();else{let i=[0,25,50,80,100];Us=i[(i.indexOf(Us)+1)%i.length],ii("music",Us),Ft(An.querySelector("[data-cmd=music]"),Gp())}break}case"sensitivity":{let i=[.35,.5,.7,1,1.35,1.7];Os=i[(i.indexOf(Os)+1)%i.length],ii("sensitivity",Os),Ft(An.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+ju(Os*100)+"%");break}default:Hp()}}An.addEventListener("click",n=>Ju(n.target.closest("[data-cmd]")?.dataset.cmd));var ui={},an={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},Sa=new ic,to=!1,qu=!1;function W1(){if(!no.requestPointerLock||document.pointerLockElement||to)return;to=!0;let n=e=>{if(Rn&&!ln&&e?.name==="NotSupportedError")try{no.requestPointerLock()?.catch(()=>{to=!1});return}catch{}to=!1};try{no.requestPointerLock({unadjustedMovement:!0})?.catch(n)}catch(e){n(e)}}function Jp(){Sa.flush(an,Os),nt.trigger(an)}var Ql=!1,fr=null,so=null,tf=0,nf=0;function sf(){Sa.reset(),Object.keys(ui).forEach(n=>delete ui[n]),Ql=!1,fr=so=null,tf=nf=0,an.mx=an.my=0,an.doDash=an.doJump=!1,he("stick").firstChild.style.transform=""}function Iw(){Jt="intermission",Rn=!1,Op(),sf(),document.pointerLockElement&&document.exitPointerLock(),he("advance").focus({preventScroll:!0})}function X1(){Jt!=="intermission"||!nt.cutIn||(sf(),nt.continueFight(),ef(),xt(275,640,.092,"square",.037),eo(!0))}he("advance").onclick=X1;he("pause").onclick=jl;document.addEventListener("keydown",n=>{if(n.code==="KeyV"&&!n.repeat){he("audio").click();return}if(Jt==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&X1();return}if(!Rn){if(n.repeat)return;let e=[...An.querySelectorAll(".tile:not(:disabled)")];if(e.length){if(/^[0-9]$/.test(n.key)){e[(Number(n.key)+9)%10]?.click();return}let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.code];if(t){if(n.preventDefault(),!e.includes(document.activeElement)){e[0].focus();return}let i=document.activeElement.getBoundingClientRect(),s=1/0,r=null;for(let o of e){let a=o.getBoundingClientRect(),l=a.x+a.width/2-i.x-i.width/2,h=a.y+a.height/2-i.y-i.height/2,f=l*t[0]+h*t[1],u=Math.abs(l*t[1]+h*t[0]);f>9&&f+u*3<s&&(s=f+u*3,r=o)}r?.focus();return}}if(Jt==="crawl"&&["Enter","Space","Escape"].includes(n.code)){n.preventDefault(),Ju("skip");return}if(n.code==="Escape")if(["pairs","custom","briefing"].includes(Jt))Jt==="briefing"&&Ce.mode==="pairs"?Zp("pairs"):Yp();else{if(Jt==="perks")return;Jt==="pause"||Jt==="choose"&&An.querySelector("[data-cmd=resume]")?Ju("resume"):Hp()}else Jt==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?Ju(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&An.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(D1(),ui[n.code]=!0,n.code){case"Escape":case"KeyP":jl();break;case"ShiftLeft":case"ShiftRight":an.doDash=!0;break;case"Space":case"KeyJ":an.doJump=!0;break;case"KeyF":Jp();break;case"KeyQ":nt.ability();break;case"KeyE":nt.swap();break;case"KeyR":nt.refill();break;case"Digit1":case"Digit2":case"Digit3":nt.equip(Number(n.key)-1);break}});document.addEventListener("keyup",n=>delete ui[n.code]);document.addEventListener("pointerlockerror",()=>{to=!1});document.addEventListener("pointerlockchange",()=>{let n=qu;to=!1,qu=document.pointerLockElement===no,Sa.reset(),an.mx=an.my=0,qu&&(!Rn||ln)?document.exitPointerLock():n&&!qu&&Rn&&!ln&&jl()});document.addEventListener("visibilitychange",()=>{document.hidden&&jl(),io()});window.addEventListener("blur",()=>jl());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});no.oncontextmenu=n=>n.preventDefault();document.addEventListener("pointerdown",D1,!0);no.onpointerdown=n=>{Rn&&(n.pointerType==="mouse"&&!Qu?(n.button===2&&nt.swap(),n.button===0&&(Ql=!0,Jp()),ln&&(ln=!1,kn.classList.remove("touch")),W1()):(n.clientX<innerWidth*.42&&fr==null?(fr=n.pointerId,Kp(n)):so=n.pointerId,no.setPointerCapture(n.pointerId)))};var $u={};function Kp(n){let e=he("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=lr(1,Math.hypot(t,i)/(.38*e.width));tf=t/s/(.38*e.width),nf=-i/s/(.38*e.width),he("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{$u[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(Rn){if(n.pointerType==="mouse"){if(ln||to&&!document.pointerLockElement)return;let e=n.getCoalescedEvents?.();if(e?.length)for(let t of e)Sa.move(t.movementX,t.movementY);else Sa.move(n.movementX,n.movementY)}else if(fr===n.pointerId)Kp(n);else if(so===n.pointerId){let e=$u[n.pointerId];if(!e)return;an.mx+=(n.clientX-e[0])*3.6*Os/lr(innerWidth,innerHeight*.71),an.my+=(n.clientY-e[1])*1.18*Os/innerHeight,$u[n.pointerId]=[n.clientX,n.clientY]}}});function q1(n){delete $u[n.pointerId],(n.pointerType==="mouse"||n.target===he("blast"))&&(Ql=!1),fr===n.pointerId&&(fr=null,tf=nf=0,he("stick").firstChild.style.transform=""),so===n.pointerId&&(so=null)}document.addEventListener("pointerup",q1);document.addEventListener("pointercancel",q1);he("stick").onpointerdown=n=>{fr=n.pointerId,n.target.setPointerCapture(fr),Kp(n)};he("blast").onpointerdown=n=>{so==null&&n.pointerType!=="mouse"&&(so=n.pointerId),n.target.setPointerCapture(n.pointerId),Ql=!0,Jp()};he("jump").onpointerdown=()=>an.doJump=!0;he("dash").onpointerdown=()=>an.doDash=!0;he("power").onpointerdown=()=>nt.ability();he("swap").onpointerdown=()=>nt.swap();function Ft(n,e){n.textContent!==e&&(n.textContent=e)}var rf=n=>he(n).querySelector(".meter i"),Pw=rf("vitals"),Lw=rf("boss"),Dw=rf("skill"),Nw=rf("gun"),Wi=(n,e)=>n.style.transform="scaleX("+e+")";function Y1(){let n=nt,e=n.boss,t=n.director,i=n.foes.length>1,s=n.cutIn;he("rage").hidden===s&&(he("rage").hidden=!s,kn.classList.toggle("intermission",s),s&&Iw()),Ce.mode!=="story"&&Fp()!==zp&&(zp=Fp(),io());let r=he("stage").firstElementChild;t?Ft(r,t.rest>0&&t.wave?"Coffee break":t.left+" unread"):!i&&n.jesse?Ft(r,e.type==="yariv"?"Dodge Jesse  /  Hit Yariv":"Dodge Jesse too"):!i&&e.type==="gal"&&Ft(r,"Week "+lr(1,e.week)+"  /  "+(e.reserve?"On base":"In office"));let o=n.foes.find(C=>C.wind>0&&!C.downAt),a=!!o,l=n.foes.flatMap(C=>C.zones),h=l.some(C=>Jf(C,n.p)),f=t?t.size?t.left/t.size:0:e.hp/e.max;Ft(he("bossName"),t?t.wave?"Wave "+t.wave+"   /   "+t.title:"Checking for new mail\u2026":e.ghost&&(n.arrival||e.mode==="entrance")?"? ? ?":Hn(e.type)+(e.type==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+Math.ceil(100*f)+"%"),i&&[...he("others").children].forEach((C,E)=>{let D=n.foes[E];Wi(C.lastElementChild,D.hp/D.max),C.className=D.downAt?"out":D===e?"on":""}),Vx(n,he("cracks"),he("denied")),Gx(n,he("sprint")),Bx(n,he("radar"),Vl()),Hx(n,he("threats"),Vl()),n.time>.025&&(he("lastHP").style.transition=""),Wi(he("lastHP"),di(1,f));let u=n.boost>0,d=n.tune.bolt,g=n.streak%d===d-1;kn.classList.toggle("approach",!!n.introTime),kn.classList.toggle("boosted",u),kn.classList.toggle("knockout",n.result==="win"),kn.classList.toggle("focus",n.focus>0),kn.classList.toggle("critical",!!n.crit),kn.classList.toggle("chargedShot",g),he("runner").classList.toggle("empty",!!n.dash),Wi(he("runner").querySelector("i"),1-di(1,n.dash/n.tune.dash)),Ft(he("dashStatus"),n.dash?"Dash "+ur(n.dash):ln?"Dash ready":"Shift  /  Dash"),Ft(he("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+ur(n.high):n.sticky?"STICKY FLOOR":n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),Ft(he("chain"),!n.result&&n.streak>=3?g?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),he("chain").style.opacity=di(1,n.streakTime*4),he("chain").style.transform="skew(-8deg) scale("+(1+(e.hit||0)*.85)+")";let c=br(n);Ft(he("rank"),vf[c]),Ft(he("points"),Dn(n.points+(Ce.score||0))),Ft(he("times"),"x"+_f(n).toFixed(2).replace(/0$/,"")),Wi(he("flair").querySelector("i"),n.promoted?n.promoted/5:n.style-c),he("flair").dataset.rank=c,he("flair").style.scale=1+n.rankUp*.4,Wi(Lw,di(1,f)),Wi(Pw,n.hp/n.maxHP),Wi(Dw,n.charge/10),Wi(Nw,n.ammo/n.cap),he("boss").classList.toggle("mad",!t&&e.enraged),he("hit").hidden=!n.hit,he("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let x=bc(n)||Ec(n);he("target").style.color=x?"#70fff6":n.onTarget()?"#ffdf42":"#fff",he("target").classList.toggle("lob",n.gun===2);let m=he("warning");if(m.hidden=!a,a){let C=o;Ft(m.firstChild,(i?Hn(C.type)+"  \u2022  ":"")+C.label),m.dataset.caller!==(C.delegate||"")&&(m.dataset.caller=C.delegate||"",m.querySelector("img")?.remove(),C.delegate&&m.insertAdjacentHTML("beforeend",Ji(C.delegate)));let E=C.zones.length?h?C.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":C.locked?"Now!":"Dodge the volley";["ruler","discs","return","serve","rally"].includes(C.move)&&(E="Shoot it back!"),C.move==="eggs"&&(E="Shoot the eggs!"),C.move==="papers"&&(E="Shoot the papers back!"),C.move==="prompt"&&(E="Keep strafing"),C.move==="horizon"&&(E="Jump the edge!"),(C.move==="soda"||C.move==="bread")&&(E="Leave the circles"),C.move==="monologue"&&(E="Find the green gap"),C.move==="hallucinate"&&(E="Dodge the solid ones"),C.move==="chairs"&&(E="Shoot the chairs!"),C.move==="stomp"&&(E="Jump!");let D=C.move==="papers"?"he":"en";m.firstChild.lang!==D&&(m.firstChild.lang=D),(C.reserve||C.move==="riff"||C.move==="solo")&&(E="Jump or strafe"),(C.move==="fill"||C.move==="encore")&&(E=h?"Keep moving":"Clear!"),Ft(m.children[1],E),m.classList.toggle("clear",E==="Clear!"),m.classList.toggle("now",!!C.locked),Wi(m.children[2],C.wind/C.delay)}let p=n.talker||e,v=Lc(Sn(n.p,p)-n.p.a),S=he("bubble");if(S.hidden=!n.talk||!!p.wind||!!p.downAt||Math.abs(v)>Vl()*.95,!S.hidden){Ft(S,n.banter);let C=A1(p),E=C.x<-.12?1:-1,D=innerWidth<=innerHeight,k=D?12:Math.min(23,14*innerHeight/innerWidth+5),z=50+50*C.x+k*E;S.classList.toggle("right",E>0),S.style.left=lr(20,di(80,z))+"%",S.style.top=lr(23,di(41,50-50*C.y-(D?6:1)))+"%"}let _=o||e,T=Lc(Sn(n.p,_)-n.p.a),M=he("behind"),y=_.ghost?"? ? ?":Hn(_.type);Ft(M,!t&&Math.abs(T)>Vl()&&!n.result?T<0?"\u25C0  "+y:y+"  \u25B6":""),M.classList.toggle("left",T<0),he("blood").style.color=n.ouch?"#ff2025":"#39faf0",he("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:h?.18:n.high?.12:0,h&&!n.shield&&!n.rush?he("blood").style.color="#ff2840":!n.ouch&&n.high&&(he("blood").style.color="#ffc21f"),Ft(he("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let b=n.time-n.began,N=n.arrival?ln?"Press fire to skip":"Click to skip":n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&b<5?ln?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":x?"Fire to return!":!t&&yr(n)&&!n.onTarget()?yr(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":b<6&&!a?ln?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"",R=he("pounce");if(R.hidden=!n.jesse?.mark,!R.hidden){let C=!pf(n);R.classList.toggle("clear",C),Ft(R.querySelector("span"),C?"Clear!":"Pounce \u2022 Dodge!"),Wi(R.querySelector("i"),oc(n.jesse))}let I=n.boss===n.sasson&&n.sasson.mode==="entrance"&&!n.result;kn.classList.toggle("opening",I),kn.classList.toggle("arriving",!!n.arrival),he("pop").classList.toggle("title",I&&n.banner[1]===" "),Ft(he("hint"),I||n.result||a||n.popTime||!R.hidden?"":N),Ft(he("hp"),n.hp+" HP"),Ft(he("gunname"),u?"Rapid "+Math.ceil(n.boost)+"s":["CC-9000","Panini","PDF-614"][n.gun]),Ft(he("ammo"),n.ammo+" / "+n.cap),Ft(he("ability"),n.shield?"Shield active":n.charge===10?ln?"Tap shield":"Q   \u2022   Shield ready":"Shield"),Ft(he("skill").children[1],n.shield?ur(n.shield):ju(n.charge*10)+"%"),he("skill").classList.toggle("charged",n.charge===10||n.shield>0),he("vitals").classList.toggle("low",n.hp<n.maxHP*.34),he("power").style.opacity=n.charge===10?1:.52,he("dash").style.opacity=n.dash?.48:1,n.perkDue&&!n.result&&Rn&&(n.perkDue=!1,G1("Wave "+t.wave+" cleared","Pick a <span>perk</span>","<b>"+Dn(n.points)+"</b> points so far"))}var Bp=0;function Z1(n){requestAnimationFrame(Z1);let e=di(.1,lr(1e-4,(n-Bp)/1e3));if(Bp=n,cr&&k1(e),!!Rn){for(Sa.flush(an,Os),an.x=+!!ui.KeyD-+!!ui.KeyA+tf,an.y=+!!(ui.KeyW||ui.ArrowUp)-+!!(ui.KeyS||ui.ArrowDown)+nf,an.turn=+!!ui.ArrowRight-+!!ui.ArrowLeft,an.fire=!!(Ql||ui.KeyF);Rn&&e>0;){let t=di(e,.02);nt.step(t,an),e-=t}Rn&&((!nt.cutIn||he("rage").hidden)&&Xu(nt),Y1())}}Promise.all([M1,document.fonts.load("32px Impactful"),document.fonts.load("24px Display"),document.fonts.load("48px Hebrew","\u05DB\u05E9\u05E8\u05D5\u05EA")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");Hs.includes(t)?kp(Hs.indexOf(t)):(P1=Cm(e))?Sw():e.has("daily")?B1():e.has("modes")?Yp():["overtime","inbox","pairs","custom"].includes(e.get("mode"))?Zp(e.get("mode")):e.has("levels")?F1():Zi.includes(e.get("boss"))?va(Zi.indexOf(e.get("boss")),!0):e.get("boss")==="amir"&&Kl()?va(9,!0):Hp(),requestAnimationFrame(Z1)}).catch(n=>{console.error(n),An.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
