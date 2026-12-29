function zx(n){return n==="gal"?"standup":n==="yariv"?"overage":"score-"+n}var Bx={home:"menu",choose:"menu",review:"menu",crawl:"crawl",modes:"cantina",pairs:"cantina",custom:"cantina",perks:"cantina"};function Sp(n){return Bx[n]||(n.startsWith("victory")?"menu":n.startsWith("loss")?"cantina":"")}var Ol=class{constructor(e,t,i){this.ctx=e,this.bus=t,this.load=i}play(e,t,i,s,{since:r=null,backup:o=!0}={}){let a=zx(e);if(this.current&&this.request?.owner===s&&this.request.phase===t){this.request.volume=i,this.current?.gain.gain.setTargetAtTime(i,this.ctx.currentTime,.03);return}this.stop();let c=this.request={name:a,phase:t,volume:i,owner:s},h=(u,d)=>{if(!u||c!==this.request||this.current&&d!==a)return;this.fade();let g=this.ctx,l=g.createBufferSource(),x=g.createGain(),p=t?1.065:1,m=r===null?0:g.currentTime-r;if(m>u.duration-1)return;l.buffer=u,l.loop=r===null,l.playbackRate.value=p,l.connect(x).connect(this.bus);let _=g.currentTime;x.gain.value=0,x.gain.linearRampToValueAtTime(c.volume,_+.06);let M=this.saved,v=r!==null?m:M?.owner===s&&M.phase===t&&M.name===d?M.offset:t?u.duration/2:0;l.start(_,v),this.current={owner:s,phase:t,source:l,gain:x,name:d,time:_,offset:v,rate:p}},f=()=>{if(o&&this.request===c&&!this.current){let u=a==="standup"?"overage":"standup";this.load(u).then(d=>h(d,u))}};this.timer=setTimeout(f,750),this.load(a).then(u=>{c===this.request&&(clearTimeout(this.timer),u?h(u,a):f())})}fade(){let e=this.current;if(!e)return;let t=this.ctx.currentTime,i=e.gain.gain;this.saved={owner:e.owner,phase:e.phase,name:e.name,offset:(e.offset+(t-e.time)*e.rate)%e.source.buffer.duration},i.cancelScheduledValues(t),i.setTargetAtTime(0,t,.012),e.source.stop(t+.065),this.current=null}stop(){clearTimeout(this.timer),this.request=null,this.fade()}};var kl=class{constructor(){this.reset()}reset(){this.first=!0,this.dx=this.dy=0}move(e,t){let i=this.first?112:224;this.first=!1,!(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)>i)&&(this.dx+=e,this.dy+=t)}flush(e,t){let i=this.dx*.00238*t,s=this.dy*.00165*t,r=Math.max(1,Math.hypot(i,s)/.45);e.mx+=i/r,e.my+=s/r,this.dx=this.dy=0}};function Mp(n){let e=[],t=[],i=[];function s(u,d,g,l,x,p="deck",m=""){let _=m.endsWith("x"),M=m.startsWith("-")?1:-1;e.push({x:u,z:d,rx:g/2,rz:l/2,height:x,style:p,solid:!0,ax:m&&_?x*M/g:0,az:m&&!_?x*M/l:0})}let r=(u,d,g,l,x,p)=>s(u,d,g,l,x,"ramp",p),o=(u,d,g=1.16,l=5.85)=>s(u,d,g,g,l,"post"),a=(u,d)=>t.push({x:u,z:d}),c=(u,d)=>i.push({x:u,z:d,wait:0}),h,f;switch(n){case"gal":h=12.2,f=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),c(0,-9.3);for(let u of[-1,1])s(7.95*u,-3.9,3.9,13.6,1.5),r(7.95*u,4.65,3.9,3.5,1.5,"z"),o(5.25*u,-3.93),o(5.43*u,5.96,1.37),a(4.62*u,-.9),c(7.96*u,.65);s(0,9,8,2.8,1.15);break;case"elad":h=11.6,f=13.1;for(let u of[-1,1])s(u*7.9,u*.75,3.8,13,1.34),r(u*7.9,u*9.05,3.8,3.6,1.34,u>0?"z":"-z"),s(u*3.8,u*9.5,4.4,3.8,1.4),s(u*6.45,-u*6.83,5,2.16,2.58),c(u*6.45,-u*6.78),a(u*4.87,-u*3.4),o(-u*3.92,u*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":h=11.1,f=10.15;for(let u of[-1,1]){s(0,u*7.47,8,2.94,1.3),c(0,u*7.28),r(0,u*5,3.8,2,1.3,u<0?"z":"-z");for(let d of[-1,1])o(4.88*u,4.84*d,.94,4.22),s(u*7.7,4.63*d,3.28,4.6,1.15);a(u*4.85,0),s(u*7.7,0,3.28,4.66,2.45)}break;case"sean":h=13.55,f=11.45;for(let u of[-1,1]){for(let d of[-1,1])o(6.66*u,4.55*d,1.51,5.85),o(10.98*u,1.55*d,1.37,4.65);s(6.66*u,0,1.51,7.6,1.22),s(9.13*u,0,3.42,11.2,2.55),c(9.13*u,0),r(9.13*u,7.7*u,3.42,4.2,2.55,u>0?"z":"-z"),a(5.32*u,2.62*u),s(1.9*u,-8.13*u,6.65,2.8,1.48)}break;case"daniel":h=13.9,f=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),c(0,-8.81);for(let u of[-1,1])o(u*6.14,-2.63,1.39,5.84),o(u*6.14,4.64,1.39,5.84),s(u*9.28,.06,4.9,3.25,1.33),r(u*9.28,3.4,4.9,3.43,1.33,"z"),c(u*9.28,0),a(u*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":h=10.9,f=14.85;for(let u of[-1,1])s(u*6.83,-3.2*u,2.8,11.2,1.4),r(u*6.83,3.91*u,2.8,3.02,1.4,u>0?"z":"-z"),o(4.21*u,-4.12*u,1.22),o(4.21*u,-8.15*u,1.22),s(2.82*u,10.89*u,9.3,4,1.39),r(1.2*u,7.41*u,3.1,2.96,1.39,u>0?"-z":"z"),s(6.73*u,-7.33*u,3.14,2.94,2.6),c(6.73*u,-7.33*u),a(4.13*u,-6.08*u);break;case"tal":h=11.28,f=14.5;for(let u of[-1,1]){s(0,u*10.39,12.52,5.42,1.55),s(0,u*11.68,6.16,2.82,2.65),c(0,u*11.68),a(0,u*6.42);for(let d of[-1,1])r(d*4.65,u*5.99,3.04,3.38,1.55,u>0?"-z":"z"),o(d*5.65,u*2.52,.94,6.37);s(8.03*u,0,3.44,12.54,1.22)}break;case"yaron":h=14.15,f=10.62;for(let u of[-1,1]){s(u*9.33,0,6.72,12.36,1.18),s(u*11.21,0,2.96,12.36,2.32),c(u*11,0),a(u*4.58,0),r(u*7.85,7.4*u,3.76,2.44,1.18,u>0?"z":"-z");for(let d of[-1,1])o(u*4.85,d*4.68,.9,4.8);s(0,u*7.88,6.9,2.36,1.4)}break;case"amir":h=14.2,f=14.2,s(0,-9.6,7.6,5,1.45),r(0,-5.75,4,2.7,1.45,"z"),s(0,-10.6,4,2.7,2.7),c(0,-10.5);for(let u of[-1,1])s(u*10.1,0,4.4,9.4,1.4),r(u*10.1,6.35,4.4,3.3,1.4,"z"),s(u*11.3,-1.6,2.1,3.2,2.6),c(u*11.3,-1.6),o(u*5.6,-6.7,1.3,5.85),o(u*5.6,6.7,1.3,5.85),a(u*5.7,0),a(u*8.4,-9),s(u*5.4,11,5,3.6,1.3);break;case"yariv":h=13.85,f=13.65;for(let u of[-1,1])for(let d of[-1,1])s(8.12*u,8.12*d,7,6.78,1.34),s(9.68*u,9.64*d,3.88,3.74,2.4),o(6.38*u,6.64*d,.95,5.3),c(9.23*u,9.27*d),u===d?(r(8.25*u,3.02*d,3.15,3.42,1.34,d>0?"-z":"z"),a(3.23*u,6*d)):(r(2.94*u,8.39*d,3.36,3.2,1.34,u>0?"-x":"x"),a(6*u,3.16*d));break}return{w:h,h:f,x:h-.94,z:f-.94,terrain:e,pads:t,prizes:i}}function dr(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function gt(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=dr(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var Gx={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],amir:[[-2.6,-.3,1.3],[2.6,-.3,1.3],[-4.7,3.1,1.2],[4.7,3.1,1.2],[-2.2,-4.4,1.25],[2.2,-4.4,1.25],[0,5.4,1.2]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:Ns,min:ha,max:Us,sin:wp,cos:Tp,hypot:Ap}=Math;function Ep(n){let e=Mp(n);e.blocks=Gx[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:Us(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=gt(e,t.x,t.z);return e}function zl(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let c=null;for(let h of n.solids){if(!h.solid&&!h.hp)continue;let f=h.x-e.x,u=h.z-e.z,d=h.rx+r,g=h.rz+r,l=0,x=s;if(Ns(t)<1e-7){if(Ns(f)>d)continue}else{let _=f/t,M=d/Ns(t);l=Us(l,_-M),x=ha(x,_+M)}if(Ns(i)<1e-7){if(Ns(u)>g)continue}else{let _=u/i,M=g/Ns(i);l=Us(l,_-M),x=ha(x,_+M)}if(l>x||x<1e-4)continue;let p=a+l*o,m=dr(h,e.x+l*t,e.z+l*i);if(p>m){let _=(h.ax||0)*t+(h.az||0)*i-o;if(_<=0||(l+=(p-m)/_,l>x||a+o*l>h.height+.001))continue}a+l*o<0||(c=h,s=l)}return c?{block:c,range:s}:null}function hn(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return zl(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}var ku=n=>n.tune.pierce?{solids:n.room.terrain}:n.room;function pr(n){let{p:e}=n;return zl(ku(n),e,wp(e.a),-Tp(e.a),48,0,Math.tan(e.pitch))}function Bi(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=Us(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365});for(let s of n.living)n.result||Ap(s.x-e.x,s.z-e.z)>=2.28||(n.hurt(36*n.tune.power,!0,s),s.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u2212"+Math.round(36*n.tune.power),.72));n.audio("crash",.42,1.37),n.burst(e,null,10,e.height*.6,e.loot?3668479:16741964);for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*wp(r),vz:o*Tp(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=Us(.038,n.shake)}}function ua(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let c=ha(s[r],Us(-s[r],e[r]+o));for(let h of s.solids){if(!h.solid&&!h.hp)continue;let f=h["r"+r]+.29;if(Ns(e[a]-h[a])>=h["r"+a]+.29||Ns(c-h[r])>=f)continue;let u=dr(h,r==="x"?c:e.x,r==="z"?c:e.z,.29);if(e.y>=u-(e.grounded&&h.solid?.21:.01))continue;if(n.rush&&!h.solid){Bi(n,h,3,e);continue}let d=h[r]-Math.sign(o)*(f+1e-5);c=o>0?Us(e[r],d):ha(e[r],d)}e[r]=c}}function Rp(n,e){for(let t of n.room.blocks)if(t.flash=Us(0,t.flash-e),!(n.p.y>1.12||!t.drop||Ap(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<n.maxHP){let i=ha(24,n.maxHP-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{abs:Bu,atan2:Vx,sin:Hx,cos:Wx,min:zu,max:fa,hypot:Xx}=Math,Qr=(n,e)=>Xx(n.x-e.x,n.z-e.z),Gu=({x:n,y:e,z:t})=>({x:n,y:e,z:t}),Vu=.82,eo=(n,e,t)=>hn(n,e,t,.16,3,3);function Bl(n){let{room:e,boss:t}=n;n.queued=[],n.shots=[],n.zones=[],t.preview=null,t.wind=t.rush=t.recover=t.strike=t.speed=0,t.move="",t.echo=null,t.summon=1.65,n.talker=t,n.banter=`Jesse, fetch
their badge!`,n.talk=1.37;let i=t.x;eo(e,t,t)&&(i-=Math.sign(i)*1.45);let s=n.jesse={x:i,z:t.z,y:gt(e,i,t.z),side:-1,mark:null};Hu(n,s)}function Hu({room:n,p:e,boss:t},i){let s=Vx(t.x-e.x,e.z-t.z),r;for(let o of[.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){let a=s+i.side*o,c=e.x+Hx(a)*3.8,h=e.z-Wx(a)*3.8;if(Bu(c)>n.x||Bu(h)>n.z)continue;let f={x:c,z:h,y:gt(n,c,h)};if(!(eo(n,f,e)||eo(n,i,f))){r=f;break}}r||(r=[{x:0,z:i.z},{x:i.x,z:0},{x:0,z:0}].filter(o=>Qr(o,i)>1&&!eo(n,i,o)).sort((o,a)=>Qr(o,e)-Qr(a,e))[0]||Gu(i),r.y=gt(n,r.x,r.z)),i.from=Gu(i),i.to=r,i.mode="run",i.t=0,i.duration=fa(.55,Qr(i,r)/8.3)}function qx(n,e){let{room:t,p:i}=n,s=Qr(e,i);if(s>6.3||s<1.85||eo(t,e,i))return Hu(n,e);e.mark={x:i.x,z:i.z,y:gt(t,i.x,i.z,.29,i.y+.05),r:1.6},e.mode="warn",e.t=0,e.duration=Vu,e.airTime=.42+.037*s,n.audio("jesse",.64,1.05)}function Gl(n){return(n.mode==="warn"?Vu*(1-n.t)+n.airTime:n.airTime*(1-n.t))/(Vu+n.airTime)}function Wu(n){let e=n.jesse?.mark,t=n.p;return!!e&&Qr(e,t)<e.r&&Bu(t.y-e.y)<.88&&!eo(n.room,e,t)}function Cp(n){n.mode="sit",n.mark=null,n.t=0}function Xu(n,e){let t=n.jesse,i=()=>gt(n.room,t.x,t.z);if(t.mode==="sit"){t.y=fa(i(),t.y-6*e);return}t.t=zu(1,t.t+e/t.duration);let{t:s,mode:r,from:o,to:a}=t;if(t.mark&&(t.mark.y=gt(n.room,t.mark.x,t.mark.z,.29,t.mark.y+.01)),r==="run"||r==="pounce"){t.x=o.x+(a.x-o.x)*s,t.z=o.z+(a.z-o.z)*s;let h=4*s*(1-s);if(r==="pounce")t.y=fa(i(),o.y+(a.y-o.y)*s+.81*h);else{let f=zu(1,s+.14/t.duration),u=gt(n.room,o.x+(a.x-o.x)*f,o.z+(a.z-o.z)*f);t.y=fa(i(),t.y-6*e,zu(t.y+10*e,u))}}else t.y=fa(i(),t.y-6*e);if(s<1)return;if(r==="rest"){t.side*=-1,Hu(n,t);return}if(r==="run"){qx(n,t);return}if(r==="warn"){t.mode="pounce",t.from=Gu(t),t.to=t.mark,t.duration=t.airTime,t.t=0,n.audio("hop",.39,1.35);return}let c=Wu(n)&&!n.shield&&!n.rush&&!n.protection;t.mark=null,t.mode="rest",t.t=0,t.duration=1.24,t.hug=c,n.burst(t,null,9,t.y+.14,16742075),n.audio("land",.34,1.47),c&&(n.damage(12,!1,o),n.result||n.pop("MANDATORY CUDDLE!",.89))}var bi=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","horizon","discs","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Shoot the kosher certificates back at Yehuda. Jump the scanner beams and dodge the steaks.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["papers","scan","steak","cross"],enrage:"He needs the original. In triplicate."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. Watch for champagne charges between pours.",ko:"Tal accepted second place after confirming it comes with lounge access.",loss:"You have been upgraded to a later flight.",moves:["carpet","fizz","upgrade","fizz"],enrage:"He\u2019s buying the whole arena."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Five-Minute Sync",room:"Conference room 09",wall:7,color:"#61ffe2",base:"#173149",icon:"meeting",emblem:"meeting",line:"\u201CI booked an hour in case the five minutes run over.\u201D",tip:"Dodge the invites and reply-all volleys. Yariv also delegates attacks to his team.",ko:"Yariv left the meeting. Jesse made you the host.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","replyAll","monologue"],enrage:"\u201CYou declined the invite. I\u2019ve sent Jesse in person.\u201D",phaseTip:"Dodge Jesse\u2019s pounce. Your shots pass right through her. Keep firing at Yariv!"}],Vl={id:"amir",title:"Autonomous Machine for Imaginary Results",room:"The server cathedral",wall:9,color:"#ff9a3d",base:"#1c1440",icon:"s2",emblem:"s14",line:"\u201CI read the whole group chat. I have some feedback.\u201D",tip:"It copies everyone\u2019s attacks. When it hallucinates, only three of the seven shots are real.",ko:"A.M.I.R. has reached its usage limit. It resets when the hair does.",loss:"Great question! You lost. Would you like me to do that again?",moves:["hallucinate","copy","monologue","copy"],enrage:"It found the archive.",phaseTip:"It copies faster now. Solid shots hurt. See-through ones are made up."},xn=[...bi,Vl],Si=bi.map(n=>n.id),Ip={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",papers:"\u05EA\u05E2\u05D5\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",carpet:"Red carpet",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",replyAll:"Reply all",monologue:"Circular monologue",horizon:"The edge",hallucinate:"Hallucination",copy:"Training data"};var Yx=()=>({foeHP:1,foeTime:1,shotSpeed:1,hurt:1,lead:.55,bounce:0,size:1,spam:0,haze:!1,jesse:!1,noCover:!1,maxHP:100,power:1,panini:1,rate:1,cap:24,reload:1.04,run:1,dash:1.12,gravity:22,jump:8.6,charge:1,shieldTime:2.25,shieldStart:0,bolt:8,leech:0,regen:0,returns:1,reach:1,revive:0,dashHit:0,vacuum:0,pierce:!1,fetch:0,onlyPanini:!1}),Mi={casual:{name:"Casual Friday",blurb:"Slower shots, softer hits. Nobody aims ahead of you.",set(n){n.hurt*=.6,n.shotSpeed*=.84,n.foeTime*=1.16,n.foeHP*=.85,n.lead=0}},full:{name:"Full-time",blurb:"The way it was meant to be suffered.",set(){}},oncall:{name:"On call",blurb:"They aim where you\u2019re going to be. It\u2019s 03:00.",set(n){n.hurt*=1.3,n.shotSpeed*=1.17,n.foeTime*=.84,n.foeHP*=1.12,n.lead=1}}},ei={gravity:{icon:10,name:"Imaginary gravity",blurb:"Somebody proved it isn\u2019t real. You float.",set(n){n.gravity*=.42}},dome:{icon:8,name:"The dome",blurb:"There\u2019s a dome. Every shot bounces off it.",set(n){n.bounce+=2}},espresso:{icon:13,name:"Double espresso",blurb:"Everyone is 25% faster. Including you.",set(n){n.shotSpeed*=1.25,n.foeTime*=.78,n.run*=1.2,n.dash*=.8,n.rate*=.86}},strike:{icon:0,name:"One strike",blurb:"One hit and you\u2019re out. Nothing personal.",set(n){n.maxHP=1,n.leech=n.regen=0}},glass:{icon:9,name:"Glass ceiling",blurb:"Everybody deals double damage.",set(n){n.hurt*=2,n.power*=2}},hotdesk:{icon:14,name:"Hot desking",blurb:"No crates. No cover. No assigned seating.",set(n){n.noCover=!0}},panini:{icon:3,name:"Carbs only",blurb:"You get the Panini. Just the Panini.",set(n){n.onlyPanini=!0,n.panini*=1.12}},dog:{icon:6,name:"Bring your dog",blurb:"Jesse joins the fight. She picks nobody\u2019s side.",set(n){n.jesse=!0}},daniels:{icon:5,name:"Three Daniels tall",blurb:"Bosses are huge. Easier to hit, harder to finish.",set(n){n.size*=1.45,n.foeHP*=1.3}},haze:{icon:12,name:"Somebody sprayed",blurb:"You can\u2019t see the far wall. That\u2019s what they want.",set(n){n.haze=!0}},atall:{icon:4,name:"@all",blurb:"Every attack tags everyone. The tags home in.",set(n){n.spam+=1}},tokens:{icon:1,name:"Token limit",blurb:"Half the magazine, 40% more damage.",set(n){n.cap=12,n.power*=1.4}}},Cn={sick:{icon:0,name:"Sick day",blurb:"+20 max HP and a proper lie-down.",set(n){n.maxHP+=20},heal:45},battery:{icon:1,name:"AAA batteries",blurb:"+10 magazine, 35% faster reload. The whole bag is batteries.",set(n){n.cap+=10,n.reload*=.65}},prompt:{icon:2,name:"Golden prompt",blurb:"Power shot every 5 hits instead of 8.",set(n){n.bolt=5}},panini:{icon:3,name:"Extra filling",blurb:"The Panini deals 35% more damage.",set(n){n.panini*=1.35}},soda:{icon:4,name:"Soda tap",blurb:"Damage you deal heals you. Finally, in the kitchen.",set(n){n.leech+=.014}},steak:{icon:5,name:"5 kg entrec\xF4te",blurb:"+25% damage. You run 6% slower.",set(n){n.power*=1.25,n.run*=.94}},fetch:{icon:6,name:"Good girl",blurb:"Jesse runs down a boss every 9 seconds.",set(n){n.fetch=n.fetch?n.fetch*.6:9}},paddle:{icon:7,name:"It\u2019s table tennis",blurb:"Returned shots hit 60% harder and are easier to catch.",set(n){n.returns*=1.6,n.reach*=1.35}},island:{icon:8,name:"Auto-reply",blurb:"Survive one knockout. \u201CI am out of the office.\u201D",set(n){n.revive++}},bubbly:{icon:9,name:"Business class",blurb:"Board every fight with a full shield. It lasts longer too.",set(n){n.shieldStart=10,n.shieldTime+=.9}},flat:{icon:10,name:"No curvature",blurb:"Your shots fly straight through crates.",set(n){n.pierce=!0}},trainer:{icon:11,name:"Tiny Thai trainer",blurb:"Dash into a boss for 45 damage.",set(n){n.dashHit+=45}},vacuum:{icon:12,name:"Vacuum 3000",blurb:"Dashing sucks up every shot around you.",set(n){n.vacuum=Zx(n.vacuum,2.1)}},coffee:{icon:13,name:"Coffee run",blurb:"Move 14% faster and dash 30% sooner.",set(n){n.run*=1.14,n.dash*=.7}},admin:{icon:14,name:"Admin rights",blurb:"Shield charges 70% faster.",set(n){n.charge*=1.7}},plant:{icon:15,name:"Office plant",blurb:"Slowly regrow HP. Nobody has ever watered it.",set(n){n.regen+=.62}}},{max:Zx}=Math;function Fs({difficulty:n="full",conditions:e=[],perks:t=[]}={}){let i=Yx();(Mi[n]||Mi.full).set(i);for(let s of t)Cn[s]?.set(i);for(let s of e)ei[s]?.set(i);return i}var{floor:da,max:qu,round:Hl,min:Jx}=Math;function to(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.pick=i=>i[da(t()*i.length)],t.deal=(i,s)=>{let r=i.slice(),o=[];for(;o.length<s&&r.length;)o.push(r.splice(da(t()*r.length),1)[0]);return o},t}var ls=n=>xn.findIndex(e=>e.id===n),Os=[{foes:["daniel","daniel"],name:"Creative differences",line:"Both members of the band showed up."},{foes:["gal","gal"],name:"Reporting line",line:"Gal reports to Gal. Gal is on reserve duty."},{foes:["elad","yaron"],name:"Return policy",line:"Everything they throw can be sent back."},{foes:["michael","yehuda"],name:"Surf, turf & paperwork",line:"One brought the steak. One wants to see its ID."},{foes:["yariv","sean"],name:"Agentic meeting",line:"614 slides. All of them generated."},{foes:["tal","elad"],name:"Flight risk",line:"Seat 1A versus the edge of the map."},{foes:["yaron","michael"],name:"Contact sports",line:"Don\u2019t call either of them a hobby."},{foes:["gal","yariv","sean"],name:"Steering committee",line:"Three bosses. Zero decisions."}];function Wl(n,e){let t=da((e-1)/9),i=to(n+t*977).deal(bi.map(h=>h.id),9),s=to(n*31+e*7919),r=i[(e-1)%9],o=[r];e===10||e>10&&e%10===0?o[0]=Vl.id:e%4===0&&o.push(s.pick(bi.map(h=>h.id).filter(h=>h!==r)));let a=e<3?[]:s.deal(Kx,Jx(3,e<6?+(e%2>0):1+da((e-6)/6))),c=qu(0,e-12);return{n:e,foes:o,rules:a,scale:(o.length>1?.38:.52)+.045*e+.004*c**2,pace:qu(.6,1.04-.018*e),hurt:.8+.03*e+.005*c**2}}var Kx=["gravity","dome","espresso","hotdesk","dog","daniels","haze","atall","tokens"];function Pp(n,e,t){let i=Fs({difficulty:t,perks:e,conditions:n.rules});return i.foeHP*=n.scale,i.foeTime*=n.pace,i.hurt*=n.hurt,i}var $x=new Set(["sick","soda","steak","panini","fetch","island","trainer","coffee","plant"]),jx=new Set(["panini","soda","steak","fetch","paddle","trainer"]);function Lp(n,e,t,i=!1){return to(n*17+e*104729).deal(Object.keys(Cn).filter(s=>!(i&&jx.has(s))&&($x.has(s)||!t.includes(s))),3)}var Dp=(n,e,t=[])=>{let i=Fs({difficulty:e,conditions:t});return i.foeHP*=[0,1,.62,.5][n.length],i.hurt*=n.length>1?.85:1,i},Qx=[["strike","dog"],["hotdesk","strike"],["glass","strike"],["espresso","strike"],["tokens","panini"]];function Yu(n=new Date){let e=n.getFullYear(),t=n.getMonth(),i=n.getDate(),s=Hl((Date.UTC(e,t,i)-Date.UTC(2026,11,28))/864e5),r=to(e*1e4+(t+1)*100+i),o=s%7===0?[Vl.id]:s%5===0?r.pick(Os.slice(0,7)).foes.slice():[r.pick(bi).id],a;do a=r.deal(Object.keys(ei),2);while(Qx.some(c=>c.every(h=>a.includes(h))));return{number:s,foes:o,rules:a,key:e+"-"+(t+1)+"-"+i}}function Zu(n){let e=n.result==="win",t=[["Fight",Hl(n.points)]];return e&&(t.push(["Early finish",qu(0,Hl((95-n.endTime)*32))]),t.push(["Health left",Hl(1500*n.hp/n.maxHP)]),n.hitsTaken||t.push(["Not a scratch",2500])),{parts:t,total:t.reduce((i,[,s])=>i+s,0)}}function Xl(n){return n>=14e3?5:n>=10500?4:n>=7500?3:n>=4500?2:n>=1500?1:0}var Np=["Needs improvement","Meets some expectations","Meets expectations","Exceeds expectations","Promoted","Self-promoted"],Up=n=>n.toLocaleString("en-US"),Fp="https://razor29.github.io/ase-game/";function Op(n,e,t){let i=Xl(t);return"ASE WARS   Daily stand-up #"+n.number+`
`+n.foes.map(kp).join(" + ")+"  \u2022  "+n.rules.map(s=>ei[s].name).join(" + ")+`
`+"\u{1F7E9}".repeat(i)+"\u2B1B".repeat(5-i)+"  "+Up(t)+`
`+(e.result==="win"?"KO in "+e.endTime.toFixed(1)+"s, "+e.hp+" HP left":"Knocked out after "+e.endTime.toFixed(1)+"s")+`
`+Fp+"?daily"}function Ju(n,e){return"ASE WARS   You\u2019re invited: "+n.foes.map(kp).join(" + ")+(n.rules.length?"  \u2022  "+n.rules.map(t=>ei[t].name).join(" + "):"")+(e?`
I scored `+Up(e)+". Your calendar shows you\u2019re free.":"")+`
`+ey(n,e)}var kp=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1);function ey({foes:n,rules:e,difficulty:t},i){let s=new URLSearchParams({invite:n.join(".")});return e.length&&s.set("rules",e.join(".")),t&&t!=="full"&&s.set("pace",t),i&&s.set("beat",i),Fp+"?"+s}function zp(n){let e=(r,o,a)=>(n.get(r)||"").split(".").filter(c=>o.includes(c)).slice(0,a),t=e("invite",xn.map(r=>r.id),3);if(!t.length)return null;let i=n.get("pace"),s=da(Number(n.get("beat")));return{foes:t,rules:[...new Set(e("rules",Object.keys(ei),12))],difficulty:i==="casual"||i==="oncall"?i:"full",beat:s>0&&s<1e6?s:0}}var Ku=["Intern","Junior","Senior","Team lead","VP","Acting Gal"],{min:Bp,max:pa,floor:ty}=Math,mr=n=>Bp(5,ty(n.style)),$u=n=>1+mr(n)*.25;function In(n,e,t=0){if(n.result)return;let i=mr(n);n.idle=0,n.promoted||(n.style=Bp(5,n.style+e*(n.p.grounded?1:1.35))),n.points+=t*$u(n),!(mr(n)<=i)&&(n.rankUp=.6,mr(n)===5&&!n.promoted?(n.promoted=5,n.high=pa(n.high,5),n.audio("upgrade",.6,1.52),n.pop("SELF-PROMOTED   /   DOUBLE DAMAGE",1.2),n.promotions=(n.promotions||0)+1):n.audio("clink",.3,1+.16*mr(n)))}function Gp(n){n.style=pa(0,n.style-1.35),n.promoted=0}function Vp(n,e){if(n.rankUp=pa(0,n.rankUp-e),n.promoted){n.promoted=pa(0,n.promoted-e),n.promoted||(n.style=2.6);return}n.idle+=e,n.idle>1.5&&(n.style=pa(0,n.style-e*(.2+.07*n.style)))}var Pn=n=>Math.round(n).toLocaleString("en-US"),ma=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n],Ln=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1),cs=n=>n.map(Ln).join(" + "),Gi=n=>'<img class="figure" src="gifs/'+n+'.gif" alt="'+Ln(n)+'">',kt=(n,e,t="btn")=>'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>",st=(n,e="home")=>kt(n,e,"link"),xr=n=>'<div class="kicker">'+n+"</div>",gr=n=>'<i class="loot" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>',ju=n=>'<span class="chip">'+gr(ei[n].icon)+ei[n].name+"</span>",Hp=n=>'<span class="stars" aria-label="'+n+' of 5">'+"\u2605".repeat(n)+"<s>"+"\u2605".repeat(5-n)+"</s></span>",Wp=n=>"--arena:url(assets/level-"+n+".webp);--color:"+xn.find(e=>e.id===n).color,ql=n=>'<div class="poster n'+n.length+'" style="'+Wp(n[0])+'">'+n.map(Gi).join("")+"</div>",Qu=(n,e)=>'<div class="hline"><h2>'+n+"</h2>"+e+"</div>",ny=[{id:"campaign",art:5,name:"Campaign",line:"Nine episodes. Nine coworkers. One way out."},{id:"overtime",art:0,name:"Overtime",line:"Endless shifts on one health bar. Pick a perk after each."},{id:"pairs",art:1,name:"Double-booked",line:"Two or three bosses in the same room at the same time."},{id:"inbox",art:2,name:"Inbox Zero",line:"No bosses. Just mail, from every direction, forever."},{id:"daily",art:3,name:"Daily stand-up",line:"One fight a day. The whole team gets the same one."},{id:"custom",art:4,name:"Custom invite",line:"Build an unfair fight and send it to a colleague."}];function Xp(n,e){return'<section class="pick modes">'+Qu("Game <span>modes</span>",'<div class="ends">'+e+st("\u2039 Menu")+"</div>")+'<div class="grid">'+ny.map((t,i)=>'<button class="tile mode" data-cmd="mode-'+t.id+'" style="--at:'+t.art%2*100+"% "+Math.floor(t.art/2)*50+'%"><small>'+(i+1)+"</small>"+(n[t.id]?"<strong>"+n[t.id]+"</strong>":"")+"<div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function qp(n,e){return'<section class="pick pairs">'+Qu("Double-<span>booked</span>",'<div class="ends">'+e+st("\u2039 Modes","modes")+"</div>")+'<div class="grid">'+Os.map((t,i)=>'<button class="tile duel n'+t.foes.length+'" data-cmd="pair-'+i+'" style="'+Wp(t.foes[0])+'"><small>'+(i+1)+"</small>"+(n[i]?"<strong>"+Hp(Xl(n[i]))+"</strong>":"")+'<span class="cast">'+t.foes.map(Gi).join("")+"</span><div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function Yp({foes:n,art:e,over:t,name:i,sub:s="",tip:r,rules:o=[],extra:a="",buttons:c,guide:h}){return'<section class="brief"><div class="reelwrap">'+(e===void 0?ql(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+'</div><div class="info">'+xr(t)+'<h2 class="long">'+i+"</h2>"+(s?"<h3>"+s+"</h3>":"")+'<p class="tip">'+r+"</p>"+(o.length?'<ul class="terms">'+o.map(f=>"<li>"+gr(ei[f].icon)+"<b>"+ei[f].name+"</b> "+ei[f].blurb+"</li>").join("")+"</ul>":"")+a+'<div class="row">'+c+'</div></div><div class="instructions">'+h+"</div></section>"}function Zp(n,e,t){let i=s=>' aria-pressed="'+!!s+'"';return'<section class="pick build">'+Qu("Custom <span>invite</span>",st("\u2039 Modes","modes"))+'<h4>Required attendees <em>up to three</em></h4><div class="faces">'+xn.map(s=>{let r=s.id==="amir"&&!e;return'<button class="face" data-cmd="face-'+s.id+'"'+i(n.foes.includes(s.id))+(r?" disabled":"")+' style="--color:'+s.color+'">'+Gi(s.id)+"<b>"+(r?"???":Ln(s.id))+"</b></button>"}).join("")+'</div><h4>Agenda <em>as unfair as you like</em></h4><div class="toggles">'+Object.entries(ei).map(([s,r])=>'<button class="toggle" data-cmd="rule-'+s+'" title="'+r.blurb+'"'+i(n.rules.includes(s))+">"+gr(r.icon)+r.name+"</button>").join("")+'</div><h4>Pace</h4><div class="toggles">'+Object.entries(Mi).map(([s,r])=>'<button class="toggle" data-cmd="tempo-'+s+'"'+i(n.difficulty===s)+">"+r.name+"</button>").join("")+'</div><p class="tip">'+t+'</p><div class="row">'+kt("Start meeting","play")+st("Copy invite link","copyinvite")+"</div></section>"}function Jp(n,{over:e,name:t,owned:i,next:s}){return'<section class="pick perks">'+xr(e)+"<h2>"+t+'</h2><div class="grid">'+n.map((r,o)=>'<button class="tile perk" data-cmd="perk-'+r+'"><small>'+(o+1)+"</small>"+gr(Cn[r].icon)+"<h3>"+Cn[r].name+"</h3><p>"+Cn[r].blurb+"</p></button>").join("")+'</div><div class="foot"><span class="owned">'+(i.length?i.map(r=>'<span title="'+Cn[r].name+'">'+gr(Cn[r].icon)+"</span>").join(""):"No perks yet")+"</span><span>"+s+"</span></div></section>"}function ef({foes:n,art:e,won:t,over:i,title:s,quip:r,parts:o,total:a,record:c,beat:h,buttons:f,scale:u}){let d=u??Xl(a);return'<section class="result card"><div>'+(e===void 0?ql(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+"</div><div>"+xr(i)+'<h2 class="long">'+s+'</h2><p class="quip">'+r+"</p><dl>"+o.map(([g,l],x)=>'<div style="--i:'+x+'"><dt>'+g+"</dt><dd>"+(typeof l=="number"?Pn(l):l)+"</dd></div>").join("")+'</dl><div class="total">'+Hp(d)+"<b>"+Pn(a)+"</b><em>"+Np[d]+"</em></div>"+(h?'<p class="fine">'+(a>h?"You beat the invite by "+Pn(a-h)+". Send it back.":Pn(h-a)+" short of the score in the invite.")+"</p>":c?'<p class="fine">New personal best</p>':"")+'<div class="row">'+f+"</div></div></section>"}var Kp='<div class="sky"><canvas width="1600" height="900"></canvas></div><p class="once">A long time ago, in a calendar far, far away\u2026</p><div class="logo">ASE<b>WARS</b></div><div class="tilt"><div class="scroll"><h3>Episode I</h3><h2>The Acting Manager</h2><p>It is a time of recurring meetings. The rightful manager has stepped out for coffee, and GAL has seized the throne room, promoted himself, and approved the promotion.</p><p>Across the open space, order collapses. One coworker has flattened the EARTH. Another has declared war on BREAD. A third has spent fifty thousand dollars looking for an egg.</p><p>Now a lone employee, armed with a borrowed stapler and a very hot sandwich, must fight through nine desks to reach CONFERENCE ROOM 09 and end the five-minute sync that has kept the galaxy waiting\u2026</p></div></div><button class="btn skip" data-cmd="skip">Skip intro</button>',f2=bi.length;var no={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv went for coffee. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Relax. Five minutes, tops.","Per slide.",-1,"THE QUICK SYNC","REPLY ALL"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function $p(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function jp(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,c="#42ffd1",h="#08142a",f="#fb3852",u="#ffd144",d="#fff4d6",g=(v,A=0,S=0,y=960,b=416)=>{n.fillStyle=v,n.fillRect(A,S,y,b)},l=(v,A,S,y,b=d,C=608,E="Display")=>{n.fillStyle=b,n.font=y+"px "+E,n.textAlign="center",n.fillText(v,A,S,C)},x=(v,A,S,y,b=0)=>{n.save(),n.translate(A,S),n.rotate(b),n.drawImage(t,v%3*320,Math.floor(v/3)*320,320,320,-y/2,-y/2,y,y),n.restore()},p=(v,A,S,y=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=v,n.lineWidth=A,n.moveTo(...S[0]);let b=Math.min(S.length-1,Math.max(0,y*(S.length-1)));for(let C=1;C<=Math.ceil(b);C++){let[E,R]=S[C-1],[L,I]=S[C],U=Math.min(1,b-C+1);n.lineTo(E+U*(L-E),R+U*(I-R))}n.stroke()},m=(v,A,S,y=313,b=f)=>{n.save(),n.translate(A,S),n.rotate(-.145),g(d,-y/2,-37,y,74),n.strokeStyle=b,n.lineWidth=7,n.strokeRect(-y/2,-37,y,74),l(v,0,21,56,b,y-22,"Impactful"),n.restore()};g(h);for(let v=0;v<960;v+=36)g("#112445",v,0,2,416);for(let v=0;v<416;v+=36)g("#112445",0,v,960,2);let _=a<2.4?no[i][1]:no[i][2];if(i==="elad"){g("#f4f2df");for(let y=0;y<960;y+=32)g("#c5d7d6",y,0,1,416);for(let y=0;y<416;y+=32)g("#c5d7d6",0,y,960,1);let v="#183991",A="#c32033",S=o?4:a;l("EARTH   /   SIDE VIEW",580,69,51,v,596),p(v,6,[[342,79],[805,76]],S*1.7),p(A,10,[[303,210],[454,209],[680,213],[890,211]],(S-.54)*1.6),p(A,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(S-1.12)*2.8),p(v,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(S-1.45)*2),p(v,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(S-1.75)*3),S>1.98&&l("TLV",759,143,35,v),S>2.3&&p(v,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(S-2.3)*2),S>2.75&&l("WHERE\u2019S THE CURVE?",577,360,56,A,659),o&&(p("#019b71",12,Array.from({length:42},(y,b)=>[292+b*15,225-117*Math.sin(b*Math.PI/41)]),r*2.5),r>.44&&m("BAD MARKER",604,274,368)),g("#466077",0,398,960,18),g("#de273f",500,383,92,15),g(v,602,383,61,15);return}g("#051022",0,0,960,73),l(i.toUpperCase()+"   /   "+no[i][4],562,55,47,c,726,"Impactful");let M=620;if(i==="jesse"){l("DINNER   /   18:00",614,151,55,u),l(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,d,573,"Impactful");for(let v=0;v<5;v++){let A=o||s>1+v*.27,S=410+v*100,y=290+Math.sin(6*s+v)*5;n.fillStyle=A?u:"#3b4764";for(let b=0;b<4;b++)n.beginPath(),n.ellipse(S-21+b*14,y-12-10*Math.sin(b*Math.PI/3),5.5,8,(b-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(S,y+6,18,13,0,0,7),n.fill()}_=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")g(d,305,92,600,244),l("YARIV   /   COFFEE BREAK",606,145,43,h),l("ACTING TEAM LEAD",607,192,37,h),l("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&m(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&x(3,833,158+12*Math.sin(7*s),129,.18),_=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(g("#202c22",305,92,600,244),l("WEEK 2    /    MILUIM",605,144,42,u),l("ACTING TEAM LEAD",607,194,36,d),m("ALSO GAL",605,258,417,"#174c38"),_="New reporting line. Same guy.");else if(i==="sean")x(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),l("COST PER EGG",453,149,46,u,330),l("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,d,332,"Impactful"),o&&m("FREE TRIAL",542,270),_=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let v=o?300+Math.floor(r*60):Math.min(299,Math.floor(a*120)),A=String(Math.floor(v/60)).padStart(2,"0")+":"+String(v%60).padStart(2,"0");g("#142f4a",339,93,580,224),g(o?f:c,339,93,580,6),l(o?"OVERTIME":"ELAPSED",485,151,36,o?"#ff8291":c,229),l(A,485,243,84,d,233,"Impactful"),g("#476687",629,126,3,141),l("SLIDE",778,151,36,c),l(o?"1 / 614":"1 / ?",778,243,81,d,230,"Impactful"),g("#06162a",370,279,515,13),g(o?f:u,370,279,515*Math.min(1,v/300),13),o&&r>1.03&&m("51 HRS 10 MIN",486,207,296),_=o?"We\u2019re still on the title slide.":"Agenda item 1   /   Agree on the agenda."}else if(i==="yehuda")x(6,476,206,231,.08*Math.sin(s*4)),l("COW  0007",760,149,56,u,304),l("COUNTRY OF ORIGIN",760,206,38,d,306),l("\u201CMOO\u201D",760,287,70,c,300,"Impactful"),g("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&m("PLATE DENIED",667,251,398),_=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let v=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&x(5,o?535+r*665:538+v*95,210-35*v-(o?175*Math.sin(r*5):0),211,o?r*13:v*.45),l(o?"KO!":"VS",817,220,92,u,151,"Impactful"),l("1 CARB",816,282,38,d,173),_=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")x(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),l("ECONOMY",767,168,62,d,344,"Impactful"),l("Seat 38B",768,248,58,u,336),o&&m("BOUGHT AIRLINE",665,252,514),_=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")x(8,481,216,223,.21*Math.sin(s*9)),l("PING-PONG",766,168,56,u,328),p(f,11,[[602,167],[930,132]],a*2),l("TABLE TENNIS",764,263,62,d,340,"Impactful"),o&&m("LUX ON YOU",650,203,367),_=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let v=0;v<33;v++){let A=18+Math.pow(Math.sin(s*9+v*.56),4)*95;g(v%2?"#6a1843":"#84321e",329+v*19,338-A,13,A)}l("LEAD GUITAR",527,142,44,u),l("DANIEL",783,144,54,d,250,"Impactful"),l("DRUMS",527,216,44,u),l(o?"DANIEL":"???",783,218,54,d,250,"Impactful"),r>.77&&(x(1,660,266,168,.12*Math.sin(r*12)),m("SOLD OUT",778,276,271)),_=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}g(o?"#cb2946":"#24385a",0,338,960,78),l(_,M,392,43,d,646)}var ks=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];var{max:yr,min:Yl,hypot:_r,abs:ga,sin:Qp,PI:em}=Math;function tm(n,e){let t=n.p;n.land=yr(0,n.land-e),n.padLock=yr(0,n.padLock-e),n.jumpBuffer=yr(0,n.jumpBuffer-e),n.high=yr(0,n.high-e),n.grace=t.grounded?.095:yr(0,n.grace-e);let i=n.room.pads.find(r=>_r(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:n.tune.jump,n.stuck=0,n.jumps++,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function nm(n,e){let t=n.p,i=t.y,s=n.tune.gravity;t.y+=t.vy*e-s*.5*e*e,t.vy-=s*e,t.y>5.9&&(t.y=5.9,t.vy=Yl(0,t.vy));let r=gt(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=r||t.grounded&&i-r<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",Yl(.42,-t.vy*.03))),t.y=r,t.vy=0,t.grounded=!0):t.grounded=!1;for(let o of n.room.prizes)o.wait=yr(0,o.wait-e),!o.wait&&_r(t.x-o.x,t.z-o.z)<1.1&&ga(t.y-o.y)<1.3&&(o.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(o,null,15,o.y+.89,16761397))}function Zl(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let c of s.prizes){let h=_r(c.x-t.x,c.z-t.z),f=ga(h-8.4)+_r(c.x-i.x,c.z-i.z)*.23+ga(c.x)*.47+(c.z>0?4:0);h>3&&f<r&&(r=f,o={x:c.x,z:c.z,y:c.y})}else for(let c=0;c<72;c++){let h=c<24?4:c<48?6.3:8.1,f=c*em/12,u=t.x+Math.cos(f)*h,d=t.z+Qp(f)*h;if(ga(u)>s.x-.42||ga(d)>s.z-.42||gt(s,u,d,.53)||n.living.some(x=>x!==i&&_r(x.x-u,x.z-d)<1.8))continue;let g=hn(s,{x:u,z:d},t),l=_r(u-i.x,d-i.z)+2*(h-4)+(g?.block.solid?36:0);l<r&&(r=l,o={x:u,z:d,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=n.shots.filter(c=>c.owner!==i),n.queued=n.queued.filter(c=>c.owner!==i)),i.preview=null;let a=i.obscured>1.9?Yl(1.55,yr(.81,_r(o.x-i.x,o.z-i.z)/4.35)):.81;i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:a,retreat:e},n.audio("launch")}function tf(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=Yl(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=Qp(o*em)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,n.audio("land",.48),n.burst(t,null,14,t.y+.12,t.data.color))}var{sin:nf,cos:sf,tan:iy,abs:rf,min:sy,hypot:im}=Math,sm=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function rm(n,e,t){let{room:i,p:s,gun:r}=n,o=r===1,a=new Map,c=new Map,h=new Map,f=n.tune.size,u=ku(n),d;for(let[g,l]of o?sm:[sm[0]]){let x=s.a+g,p=iy(s.pitch+l),m=nf(x),_=-sf(x),M=zl(u,s,m,_,48,0,p),v=M?M.range:1/0,A=null,S=null;if(e)v=im(e.x-s.x,e.z-s.z);else{for(let y of n.living){let b=y.x-s.x,C=y.z-s.z,E=b*sf(x)+C*nf(x),R=b*m+C*_,L=s.y-y.y+R*p;R>.02&&R<v&&rf(E)<.49*f+R*.012&&L<.81+1.75*(f-1)&&L>-.85&&(A=y,v=R,A.aimed=L>.28+1.4*(f-1))}for(let y of n.shots){if(!(y.hp>0)||y.back||y.gone||y.age<.05)continue;let b=y.x-s.x,C=y.z-s.z,E=b*m+C*_;if(E<.1||E>=v)continue;let R=b*sf(x)+C*nf(x),L=s.y+.865+E*p-y.y;im(R,L)<.14+(y.size||.5)*.46+E*.008&&(S=y,A=null,v=E)}}if(S)h.set(S,1+(h.get(S)||0));else if(A){let y=c.get(A)||{landed:0,high:0};y.landed++,A.aimed&&y.high++,c.set(A,y)}else if(!e)if(M)a.set(M.block,1+(a.get(M.block)||0));else{let y=(i.x+.36-s.x*Math.sign(m))/(rf(m)||1e-4),b=(i.z+.36-s.z*Math.sign(_))/(rf(_)||1e-4);v=sy(y,b,p>0?(7.35-s.y)/p:p<0?(-.84-s.y)/p:48),d={x:s.x+m*v,z:s.z+_*v,y:s.y+.865+p*v}}n.traces.push({x:s.x+m*v,z:s.z+_*v,y:s.y+.865+p*v,color:t?15759615:o?16758592:6551039,bolt:t})}return{foes:c,hits:a,wall:d,popped:h}}var ry={gal:{stamp:[`That includes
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
TO ME ONLY.`]}};function hs(n,e,t){let i=ry[n.boss.type]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&e!=="signed"&&n.time<n.talkAfter||(n.said.add(e),n.talker=n.boss,n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:oy,max:S2,hypot:om}=Math,Jl=n=>n==="fill"||n==="encore",ay=n=>n==="riff"||n==="solo",of=n=>Jl(n)||ay(n);function am(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function lm(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,Jl(e.move)?(e.wind=e.delay=1.08,am(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function cm(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,Jl(e.move)){let c=n.zones[0],h=e.beatIndex===3;if(n.zones=[],c.life=c.ttl=.36,c.impact=!0,n.fx.push(c),n.burst(c,null,12,.14,h?16751679:15352575),n.audio(h?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=h?.064:.027,t.y<=c.y+.45&&om(t.x-c.x,t.z-c.z)<c.r&&n.damage(h?19:12,!1,e),n.result||e.downAt)return;if(!h){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,am(n);return}if(e.move==="encore")for(let f=0;f<6;f++)n.launch(e,e.aim+(f-2.5)*.355,3,3.56);hs(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=c=>{c&&(e.target=n.ahead(e),e.aim=Math.atan2(e.target.x-e.x,e.z-e.target.z)),e.pulse=.31,e.beatIndex=c,n.audio("riff",.78,[1,.84,1.12,.75][c]),n.launch(e,e.aim+r[c]*e.turn,"chord"+c%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,c%2?4718591:16715635)};a(0);for(let c=1;c<s;c++)n.later(o*c,()=>a(c));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(oy(1.74,om(t.x-e.x,t.z-e.z)/5.6+.27),()=>hs(n,e.move,n.hp<e.priorHP))}function hm(n,e){return(n.wind||n.recover)&&Jl(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function um(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:zs,max:vr,abs:us,sin:xa,cos:ya,hypot:ly,atan2:T2,exp:cy,PI:hy}=Math,io=(n,e,t)=>vr(e,zs(t,n)),hi=(n,e)=>ly(n,e),uy={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]],amir:[4.9,2.9,1.8,[1,-1,0,1,-1]]};function fy(n){let{p:e,boss:t}=n,[i,s,r,o]=uy[t.type],a=t.type==="michael",c=t.enraged,h=o[t.cycle%o.length],f=s*(c?1.12:1),u=vr(.36,t.cd-.13),d=zs(4.35,f*u*(hi(e.x-t.x,e.z-t.z)>6?1.52:1.02)),g=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),l=t.x-e.x,x=t.z-e.z,p=vr(.1,hi(l,x)),m=-l/p,_=-x/p,M=p<2.55,v=us(t.x)>n.room.x-1.5||us(t.z)>n.room.z-1.5,A=m*n.pvz-_*n.pvx,S=io(A*.32,-.72,.72),y=a?S+h*.68:h*r*(c?1.15:1)-S*.37,b=io(p-g,-d,d),C=m*b-_*y,E=_*b+m*y,R=1/0,L;for(let B=0;B<=3;B++)for(let F=0;F<(B?24:1);F++){let V=F*hy/12,z=t.x+ya(V)*d*B/3,q=t.z+xa(V)*d*B/3;if(us(z)>n.room.x-.21||us(q)>n.room.z-.21||hn(n.room,t,{x:z,z:q},.405,.02,.02))continue;let oe=zs(n.room.x-us(z),n.room.z-us(q)),pe=hi(z-e.x,q-e.z);if(pe<zs(p,2.33)-.001)continue;let j=hi(z-t.x-C,q-t.z-E)*.84+us(pe-g)*(M?1.5:.66)+vr(0,1.14-oe)**2*2.3-oe*(v?.37:.07)+(hn(n.room,{x:z,z:q},e,.14)?4.6:0)+(pe<2.48?(2.48-pe)*4:0)+n.living.reduce((fe,ye)=>fe+(ye===t?0:vr(0,2.6-hi(z-ye.x,q-ye.z))*3.2),0);j<R&&(R=j,L={x:z,z:q})}let I=L||t,U=hi(I.x-t.x,I.z-t.z),k=zs(u,vr(.37,U*1.44/f));t.route={x:t.x,z:t.z,dx:I.x-t.x,dz:I.z-t.z,seconds:k,time:0,travel:U},U>.1&&(t.turn=-_*(I.x-t.x)+m*(I.z-t.z)>0?1:-1)}function fm(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||fy(n);let s=t.route;s.time+=e;let r=zs(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,c=s.z+s.dz*o,h=a-t.x,f=c-t.z,u=hi(h,f);if(u<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(hn(n.room,t,i,.12)||hi(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if(hi(a-i.x,c-i.z)<2.05&&hi(a-i.x,c-i.z)<hi(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let d=zs(u,e*4.25);t.x+=h*d/u,t.z+=f*d/u,t.speed=d/e,t.stride+=d*.79;let g=h*ya(i.a)+f*xa(i.a);us(g)>u*.23&&(t.dir=g<0?-1:1)}function dm(n,e,t,i){let s=1-cy(-i*6);n.pvx+=(io((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(io((n.p.z-t)/i,-3,3)-n.pvz)*s}function pm(n,e){let{boss:t,p:i}=n;t.rush=vr(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=io(t.fromX+xa(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=io(t.fromZ-ya(t.aim)*r,-n.room.z+.21,n.room.z-.21),c=hn(n.room,t,{x:o,z:a},.41,.02,.02);if(c){Bi(n,c.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=zs(4,t.echo.length)),t.x=o,t.z=a;let h=hi(i.x-t.x,i.z-t.z);if(h<1.92||!t.rush){if(us((i.x-t.x)*ya(t.aim)+(i.z-t.z)*xa(t.aim))<t.path.w*.5&&h<2.3&&i.y<t.y+1.32){let u=n.hp;n.damage(23,!1,t),n.hp<u&&(n.knockX=xa(t.aim)*9.3,n.knockZ=-ya(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:un,cos:fs,hypot:_a,min:Kl,max:dy,PI:br,tan:py}=Math,jl=(n,e,t)=>dy(e,Kl(n,t)),$l=(n,e)=>jl(n,-e-.13,e+.13),Sr=(n,e,t)=>n+(e-n)*t,mm=.865;function af(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*fs(i)+.17*un(i),o=t.z-.34*un(i)-.17*fs(i),a=e?s*(e===1?1.22:-1.14):0,c=$l(t.target.x+fs(i)*a,n.room.x),h=$l(t.target.z+un(i)*a,n.room.z),f=_a(c-r,h-o),u=s*Kl(1.18,.27*f);t.release=.27,n.shots.push({disc:!0,owner:t,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:c,tz:h,age:0,trail:[],a:i,bend:u,yaw:i,bank:.66,side:s,travel:jl(f/((t.enraged?6.6:5.5)*n.tune.shotSpeed),.52,1.3)}),n.audio("orbit",.66,1.17+.1*e)}function Ql(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*un(e.a)-o*fs(e.a),c=r*fs(e.a)+o*un(e.a),h=e.y+mm+a*py(e.pitch)-s.y,f=(n.gun?.66:.49)*n.tune.reach;a>.18&&a<i&&_a(c,h*1.32)<f&&!hn(n.room,e,s,0,e.y+mm,s.y)&&(t=s,i=a)}return t}var gm=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function ec(n,e){let t=e.owner=gm(n,e);In(n,.5,200),e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=jl(_a(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function my(n,e){if(n.shield||n.rush)return ec(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=un(e.yaw),i=-fs(e.yaw);return n.damage(19,!1,e),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function xm(n,e,t){let i=e.owner=gm(n,e),s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let c=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let f=Kl(1,c),u=un(f*br)*e.side*.4;if(e.x=Sr(e.sx,i.x,f)+fs(e.a)*u,e.z=Sr(e.sz,i.z,f)+un(e.a)*u,e.y=Sr(e.sy,1.1+i.y,f)+un(f*br)*.44,f>=1)return n.hurt(86*n.tune.returns*n.tune.power,!0,i),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(n.as(i,()=>hs(n,"refund",!0)),i.exposed=.8,n.pop("FACT CHECKED!   \u2212"+Math.round(86*n.tune.returns*n.tune.power),.83)),!1}else{let f=Kl(1,c),u=jl((c-1)/1.25,0,1),d=e.bend*(un(br*f)-1.48*un(br*u)),g=un(br*u)*1.1*(1-u);if(e.x=$l(Sr(Sr(e.sx,e.tx,f),i.x,u*u)+fs(e.a)*d+un(e.a)*g,n.room.x),e.z=$l(Sr(Sr(e.sz,e.tz,f),i.z,u*u)+un(e.a)*d-fs(e.a)*g,n.room.z),e.y=e.base+e.rise*f*(1-u)+.94+.18*un(br*f)+.33*un(br*u),u===1)return!1}let h=hn(n.room,{x:r,z:o},e,.19,a,e.y);if(h&&(Bi(n,h.block,3,e),!e.reflected||h.block.solid))return!1;if(_a(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*un(e.age*8)+.06*un(e.age*23),!e.reflected){let f=_a(s.x-e.x,s.z-e.z);if(!e.near&&f<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),f<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return my(n,e)}return!0}var{sin:ti,cos:Vi,hypot:yn,abs:Bs,min:Sa,max:Gs,atan2:ba,PI:lf,round:ym,random:gy}=Math,tc=(n,e,t)=>Gs(e,Sa(t,n)),xy=n=>ba(ti(n),Vi(n)),cf=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function nc(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch||r.paper)||r.back||r.gone||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,c=o*ti(e.a)-a*Vi(e.a);if(c<.15||c>=s)continue;let h=o*Vi(e.a)+a*ti(e.a),f=e.y+.865+Math.tan(e.pitch)*c-r.y;yn(h,f*.74)>(n.gun?.65:.44)*n.tune.reach||hn(t,e,r,0,e.y+.865,r.y)||(s=c,i=r)}return i}function hf(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,e.returns=(e.returns||0)+1,n.burst(e,null,8,e.y,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,In(n,.45+.2*e.returns,200*e.returns),n.pop(e.paper?"SIGNED BY THE COW!":e.ball?e.returns>1?"RALLY  \xD7"+e.returns:"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.65)}function ic(n,e,t=!1){if(!e.gone){if(e.gone=!0,n.burst(e,null,6,e.y,e.mail?16766044:13077503),e.mail){n.director.popped(e);return}t||(n.audio("ping",.3,1.7),n.hit=.09),In(n,.09,50),n.power(.2)}}function uf(n,e){e.grazed=!0,!(n.whiff>.2)&&(n.whiff=.32,n.grazes++,n.whiffSide=Math.sign((e.x-n.p.x)*Vi(n.p.a)+(e.z-n.p.z)*ti(n.p.a))||1,n.audio("whiff",.3,.9+gy()*.3),In(n,.24,75),n.power(.55))}function _m(n,e,t){let{p:i}=n;if(e.fake)return n.burst(e,null,9,e.y,10906623),!1;if(n.rush&&(e.ball||e.hatch||e.paper))return hf(n,e),n.perfect(),!0;let s=n.hp;return n.damage(t??e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),e.paper&&n.hp<s&&(n.denied=.57,n.paperStamp=!0,n.audio("royal",.7,1.14),n.burst(e,null,8,e.y,16766546)),!1}function yy(n,e,t){let{p:i,room:s}=n,r=e.r;e.age+=t,e.r+=e.speed*t;let o=yn(i.x-e.x,i.z-e.z);return o>=r-.12&&o<=e.r+.12&&!e.spent&&(i.y<e.y+.42&&i.y>e.y-.6?(e.spent=!0,n.protection||n.as(e.owner,()=>n.damage(e.damage,!1,e))):i.y>=e.y+.42&&i.y<e.y+2.4&&!i.grounded&&!e.grazed&&uf(n,e)),e.r<Gs(s.x,s.z)*1.9&&!n.result}function _y(n,e,t){let{p:i}=n;e.age+=t;let s=Sa(1,e.age/e.travel),r=e.x,o=e.z;if(e.x=e.sx+(e.tx-e.sx)*s,e.z=e.sz+(e.tz-e.sz)*s,e.y=e.sy+(e.ty+.12-e.sy)*s+e.apex*4*s*(1-s),e.vx=(e.x-r)/t,e.vz=(e.z-o)/t,s<1)return!0;n.fx.push({shock:!0,small:e.r,x:e.x,z:e.z,y:e.ty,life:.3,ttl:.3}),n.burst({x:e.tx,z:e.tz},null,9,e.ty+.25,e.puddle?8381695:16757588),n.audio(e.puddle?"bottle":"crash",.34,e.puddle?.8:1.6);let a=yn(i.x-e.tx,i.z-e.tz);return a<e.r&&Bs(i.y-e.ty)<.85?_m(n,e):a<e.r+.55&&Bs(i.y-e.ty)<.85&&uf(n,e),n.result||n.cutIn||(e.puddle&&n.hazards.push({x:e.tx,z:e.tz,y:e.ty,r:e.r*1.04,ttl:3.4,life:3.4}),e.crumbs&&n.as(cf(n,e),()=>{for(let c=0;c<e.crumbs;c++)n.launch({x:e.tx,z:e.tz,y:e.ty},c*2*lf/e.crumbs+e.tx,"s11",2.3,{y:.42,damage:8,size:.4,brief:1.5})})),!1}function vy(n,e,t,i){if(e.gone)return!1;if(n.result||n.cutIn)return!n.result;if(e.disc)return xm(n,e,t);if(e.ring)return yy(n,e,t);if(e.lob)return _y(n,e,t);if(e.mail)return n.director.fly(e,t);let{room:s,p:r}=n;if(e.flash=Gs(0,(e.flash||0)-t),e.hang!==void 0){if(e.hang>0)e.hang-=t;else if(e.wait>0){if(e.wait-=t,e.wait<=0){let f=n.ahead(e,6.6),u=ba(f.x-e.x,e.z-f.z),d=6.6*n.tune.shotSpeed,g=yn(f.x-e.x,f.z-e.z);e.vx=ti(u)*d,e.vz=-Vi(u)*d,e.base=e.y-.78,e.lift=f.y-e.base,e.lastY=void 0,e.age=.2,e.travel=.2+g/d,e.hang=void 0,n.audio("pew",.2,1.5)}return!0}}e.age+=t;let o={x:e.x,z:e.z,y:e.y},a=(e.base||0)+(e.lift||0)*Sa(1,e.age/(e.travel||1));if(e.back||(e.y+=a-(e.lastY??e.base??0)),e.lastY=a,e.back){let f=e.owner=cf(n,e),u=yn(f.x-e.x,f.z-e.z);if(u<.44){if(e.ball&&e.rally>0&&!f.rush&&!f.exposed){e.rally--,e.back=!1,e.age=0,e.grazed=!1,e.closest=9,e.bounce=1,f.strike=.265,f.anim=.4,f.turn*=-1;let l=n.ahead(f,8),x=ba(l.x-e.x,e.z-l.z),p=(7.2+1.7*e.returns)*n.tune.shotSpeed,m=yn(l.x-e.x,l.z-e.z);return e.vx=ti(x)*p,e.vz=-Vi(x)*p,e.base=f.y,e.lift=l.y-f.y,e.travel=Gs(.12,m/p),e.y=f.y+.9,e.lastY=f.y,n.audio("ping",.7,1.15+.2*e.returns),n.burst(e,null,6,e.y,16771918),n.pop("HE GOT TO IT!",.5),!0}let g=ym((e.paper?72:e.ball?54+36*(e.returns-1):38)*n.tune.returns*n.tune.power);return n.burst(e,null,12,e.y,5434623),n.hurt(g,!0,f),e.paper&&n.as(f,()=>hs(n,"signed",!0)),e.returns>1&&!n.result&&n.pop("MATCH POINT   \u2212"+g,.9),n.audio("blam",.49,1.34),n.shake=.041,f.exposed=Gs(f.exposed,.48),!1}let d=9+3*((e.returns||1)-1);e.vx=(f.x-e.x)*d/u,e.vz=(f.z-e.z)*d/u,e.y+=t*(f.y+1.16-e.y)*6}else if(e.paper)e.y=a+.86+.23*ti(lf*Sa(1,e.age/e.travel))+.045*Vi(e.age*14+e.copy);else if(e.ball)e.y=a+.28+.68*Bs(ti(e.age*5.1+1.1));else if(e.hatch)e.y=a+.75+.22*ti(lf*e.age/e.hatch);else if(e.gold)e.y=a+.71+.18*ti(e.age*6+e.phase);else if(e.swing){let f=e.age*.95;e.vx=ti(e.bearing+f*e.swing)*e.speed,e.vz=-Vi(e.bearing+f*e.swing)*e.speed}if(e.homing&&!e.back&&e.age<e.until){let f=ba(e.vx,-e.vz),u=xy(ba(r.x-e.x,e.z-r.z)-f);if(Bs(u)<1.5){let d=f+tc(u,-e.homing*t,e.homing*t),g=yn(e.vx,e.vz);e.vx=ti(d)*g,e.vz=-Vi(d)*g}}let c=e.back||e.tracer||e.wall!==void 0?1:Sa(1,.45+3.4*e.age);e.x+=e.vx*t*c,e.z+=e.vz*t*c;let h=hn(s,o,e,e.wave?.34:.08,o.y,e.y);if(h&&(Bi(n,h.block,e.wave||e.back?3:1,e),n.result||n.cutIn||!e.back||h.block.solid))return!1;for(let f of["x","z"]){let u=s[f]+.29;if(!(Bs(e[f])<=u))if(e.bounce>0)e.bounce--,e["v"+f]*=-1,e[f]=Math.sign(e[f])*u,e.swing=0,n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918);else return e.tracer&&n.burst(e,null,4,e.y,16757018),!1}if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;if(!e.back){let f=e.x-o.x,u=e.z-o.z,d=f*f+u*u,g=d?tc(((r.x-o.x)*f+(r.z-o.z)*u)/d,0,1):0,l=yn(o.x+f*g-r.x,o.z+u*g-r.z),x=o.y+(e.y-o.y)*g,p=x+.13>r.y&&x-.13<r.y+1.32;if(p&&l<(e.wave?.6:e.wall!==void 0?.5:e.size?.2+e.size*.26:.34))return _m(n,e);l<e.closest?e.closest=l:!e.grazed&&!e.fake&&l>e.closest+.08&&e.closest<.95&&(p||x<r.y+.2)&&!n.shield&&uf(n,e)}return e.age<(e.brief||5.2)&&!n.result}function vm(n,e){let t=[],i=n.shots;n.shots=[];let s=i.filter(r=>vy(n,r,e,t));if(n.shots=s.concat(n.shots),n.result){n.shots=[];return}for(let r of t)n.as(cf(n,r),()=>{n.audio("chirp",.16,1.4),n.chick({x:r.x,z:r.z,y:r.lastY||0})})}function va(n,e,t){let{x:i,y:s,z:r}=e,o=n.tune,{p:a}=n;n.fx.push({shock:!0,x:i,z:r,y:gt(n.room,i,r,0,s+.2),life:.365,ttl:.365}),n.burst({x:i,z:r},null,16,s+.2,16766834);for(let f=0;f<9;f++)n.fx.push({sheet:!0,x:i,y:s+.3,z:r,vx:ti(f*2.4)*(1.2+f%3),vz:Vi(f*2.4)*(1.2+f%3),vy:2+f%4*.7,life:.8,ttl:.8});n.audio("crash",.6,.9),n.audio("blam",.62,.82),n.shake=Gs(n.shake,.075);let c=o.power*(n.high?2:a.grounded?1:1.5);for(let f of n.living){let u=yn(f.x-i,f.z-r,(f.y+.8-s)*.7);if(f!==t&&u>2.3)continue;let d=(f===t?68:50*(1-u/3.4))*(f.exposed?1.65:f.recover>.05?1.32:1);if(n.boss=f,n.hurt(d*c,f===t,f),n.result||n.cutIn)return;n.power(f===t?3:1.5)}for(let f of n.room.blocks)if(f.hp&&yn(f.x-i,f.z-r)<f.r+1.1&&(Bi(n,f,3,f),n.result||n.cutIn))return;let h=0;for(let f of n.shots)!f.disc&&!f.ring&&!f.back&&!f.gone&&yn(f.x-i,f.z-r)<2.5&&Bs(f.y-s)<2.6&&(f.hp>3?f.hp-=3:(ic(n,f,!0),h++));h>2&&n.pop("INBOX CLEARED   \xD7"+h,.7),yn(a.x-i,a.z-r)<2&&s<a.y+.9&&s>a.y-1.4&&(a.vy=Gs(a.vy,10.2),a.grounded=!1,n.grace=0,n.audio("launch",.3),In(n,.35,150),n.pop("PAPER JUMP!",.6))}function bm(n,e){if(n.result||n.cutIn){n.result&&(n.rockets=[]);return}n.rockets=n.rockets.filter(t=>{if(n.result||n.cutIn)return!1;t.age+=e;let{room:i}=n,s={...t};if(t.dog){let a=n.living.reduce((h,f)=>!h||yn(f.x-t.x,f.z-t.z)<yn(h.x-t.x,h.z-t.z)?f:h,null);if(!a)return!1;let c=yn(a.x-t.x,a.z-t.z);return t.vx=(a.x-t.x)/c*9.5,t.vz=(a.z-t.z)/c*9.5,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=tc(a.y-t.y,-7*e,7*e),c<.8?(n.hurt(45*n.tune.power,!0,a),a.exposed=Gs(a.exposed,.9),n.burst(t,null,12,t.y+.7,16742075),n.result||n.pop("GOOD GIRL!   \u2212"+ym(45*n.tune.power),.7),!1):t.age<4}t.vy-=2.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;for(let a of n.living){let c=t.x-s.x,h=t.z-s.z,f=tc(((a.x-s.x)*c+(a.z-s.z)*h)/(c*c+h*h||1),0,1),u=n.tune.size,d=s.y+(t.y-s.y)*f;if(yn(s.x+c*f-a.x,s.z+h*f-a.z)<.62*u&&d>a.y-.2&&d<a.y+1.85*u)return va(n,{x:s.x+c*f,y:d,z:s.z+h*f},a),!1}for(let a of n.shots)if(a.mail&&!a.gone&&yn(a.x-t.x,a.y-t.y,a.z-t.z)<.9)return va(n,t),!1;let r=hn(i,s,t,.05,s.y,t.y);if(r)return va(n,{x:s.x+(t.x-s.x)*r.range*.95,y:t.y,z:s.z+(t.z-s.z)*r.range*.95}),!1;let o=gt(i,t.x,t.z,0,s.y+.05);return t.y<=o+.04?(va(n,{x:t.x,y:o+.05,z:t.z}),!1):Bs(t.x)>i.x+.4||Bs(t.z)>i.z+.4||t.y>7.2?(va(n,t),!1):t.age<4})}var{sin:Hi,cos:Mr,hypot:sc,min:wr,max:ds,atan2:ff,PI:Sm,round:by,floor:B2,abs:Mm}=Math,Ma=(n,e,t)=>ds(e,wr(t,n));var rc={news:{icon:"s6",name:"Newsletter",tip:"Slow. Endless. You never signed up.",hp:1,speed:3.9,damage:7,size:.86,points:80,color:16767386},reply:{icon:"envelope",name:"Reply all",tip:"Shoot it and two more people reply.",hp:1,speed:3.5,damage:8,size:.92,points:110,color:8381695},urgent:{icon:"s5",name:"URGENT!!",tip:"Waits, then comes straight at you. Sidestep it.",hp:1,speed:12.5,damage:12,size:.86,points:170,color:16734780},question:{icon:"s4",name:"\u201CA friend is asking\u2026\u201D",tip:"Weaves about. Takes two hits.",hp:2,speed:3,damage:9,size:1,points:150,color:12880895},tag:{icon:"s9",name:"@all",tip:"Fast and clingy. Shoot it first.",hp:1,speed:5.4,damage:8,size:.72,points:130,color:5552383},phish:{icon:"s7",name:"Phishing",tip:"It\u2019s on a hook. Do NOT shoot. Let it go by.",hp:1,speed:3.7,damage:0,size:.96,points:0,color:9306010},invite:{icon:"meeting",name:"5-minute sync",tip:"Six hits. Runs over.",hp:6,speed:2.1,damage:18,size:1.35,points:320,color:16731491},chair:{icon:"s12",name:"The good chair",tip:"There is no good chair. Fourteen hits.",hp:14,speed:1.75,damage:26,size:1.95,points:900,color:14148338},gold:{icon:"s8",name:"Approved leave",tip:"Shoot it for double damage and a refill.",hp:2,speed:4.6,damage:0,size:.95,points:400,color:16765500}},wm=["Good morning, team","Per my last email","Quick question","Adding a few people","Yariv replied all","Mandatory security training","Friendly reminder","Moving this to a call","Looping in legal","The good chairs are gone","Circling back","Sorry for the double send","Please ignore my last email","Who has AAA batteries?","Yariv replied all. Again."],Tm=[["news"],["news","news","urgent"],["news","question","question"],["reply","reply","news"],["reply","tag","envelope"],["phish","news","urgent","phish"],["question","tag","urgent"],["invite","news","reply","tag"],["phish","urgent","question","reply"],["invite","tag","urgent","reply"]],oc=class{constructor(e,t=1){Object.assign(e.boss,{ghost:!0,hp:1,max:1,y:-60,x:0,z:0}),this.g=e,this.roll=to(t),this.wave=0,this.rest=1.7,this.queue=[],this.clock=0,this.sent=0,this.read=0}get open(){return this.g.shots.reduce((e,t)=>e+(t.mail&&t.mail!=="phish"&&t.mail!=="gold"&&!t.gone?1:0),0)}get left(){return this.open+this.queue.filter(e=>e.kind!=="phish"&&e.kind!=="gold").length}start(){let e=++this.wave,{roll:t}=this,i=this.g;this.title=wm[(e-1)%wm.length];let s=e%5===0,r=Tm[wr(e-1,Tm.length-1)].filter(h=>rc[h]),o=by(6+e*1.75+(s?5:0)),a=ds(.24,1.02-.052*e)*(s?.62:1),c=e<3?.62:e<6?1.25:e<9?2.1:Sm;this.queue=[];for(let h=0;h<o;h++)this.queue.push({at:.35+h*a,kind:s&&h%2?"reply":t.pick(r),off:(t()*2-1)*c});e%5===0&&this.queue.push({at:.35+o*a*.4,kind:"chair",off:(t()-.5)*.5}),e%3===2&&this.queue.push({at:1+t()*o*a*.6,kind:"gold",off:.8}),this.queue.sort((h,f)=>h.at-f.at),this.size=this.queue.length,this.clock=0,i.pop("WAVE "+e+"   /   "+this.title.toUpperCase(),1.7),i.audio("call")}step(e){let t=this.g;if(this.rest>0){this.rest-=e,this.rest<=0&&this.start();return}for(this.clock+=e;this.queue.length&&this.queue[0].at<=this.clock;)this.send(this.queue.shift());if(this.queue.length&&!this.open&&this.queue[0].at-this.clock>.5&&(this.clock=this.queue[0].at-.5),!this.queue.length&&!this.left){this.rest=2.3;for(let s of t.shots)s.mail&&(s.gone=!0);let i=wr(18,t.maxHP-t.hp);t.hp+=ds(0,i),In(t,.5,300+100*this.wave),t.audio("upgrade",.5,1.2),t.pop("INBOX ZERO"+(i>0?"   /   +"+i+" HP":""),1.3),this.wave%3===0&&(t.perkDue=!0)}}send({kind:e,off:t}){let{p:i,room:s}=this.g,r=i.a+t,o=13,a=Ma(i.x+Hi(r)*o,-s.x-.1,s.x+.1),c=Ma(i.z-Mr(r)*o,-s.z-.1,s.z+.1);sc(a-i.x,c-i.z)<5&&(a=Ma(i.x-Hi(r)*o,-s.x,s.x),c=Ma(i.z+Mr(r)*o,-s.z,s.z)),this.post(e,a,2.7+this.roll()*1.5,c)}post(e,t,i,s,r={}){let o=rc[e],a=this.g,c=o.speed*(1+wr(.5,this.wave*.022))*a.tune.shotSpeed;a.shots.push({mail:e,icon:o.icon,x:t,y:i,z:s,vx:0,vz:0,hp:o.hp,full:o.hp,speed:c,damage:o.damage,size:o.size,age:0,bounce:0,closest:9,phase:this.sent*1.7,owner:a.boss,...e==="urgent"?{wait:.95}:{},...e==="gold"?{side:this.sent%2?1:-1}:{},...r}),this.sent++}fly(e,t){let i=this.g,{p:s,room:r}=i;e.age+=t,e.flash=ds(0,(e.flash||0)-t);let o=sc(s.x-e.x,s.z-e.z),a=ff(s.x-e.x,e.z-s.z);if(e.wait>0){if(e.wait-=t,e.y+=(s.y+1.9-e.y)*t*2,e.wait<=0){let g=i.ahead(e,e.speed),l=ff(g.x-e.x,e.z-g.z);e.vx=Hi(l)*e.speed,e.vz=-Mr(l)*e.speed,e.dive=(s.y+.75-e.y)/ds(.1,sc(g.x-e.x,g.z-e.z)/e.speed),i.audio("pew",.3,.7)}return!0}let c={x:e.x,y:e.y,z:e.z};if(e.mail==="urgent")e.y=ds(s.y+.3,e.y+e.dive*t);else if(e.mail==="gold")e.heading??=a+e.side*1.05,e.vx=Hi(e.heading)*e.speed,e.vz=-Mr(e.heading)*e.speed,e.y=s.y+1.7+.35*Hi(e.age*3);else{let g=e.mail==="question"?.95*Mr(e.age*2.6+e.phase):e.mail==="tag"?.5*Hi(e.age*5+e.phase):.18*Hi(e.age*2+e.phase),l=e.past?e.past:a+g*wr(1,o/3);e.vx=Hi(l)*e.speed,e.vz=-Mr(l)*e.speed;let x=s.y+.8+wr(2.2,ds(0,o-1.6)*.25);e.y+=(x-e.y)*wr(1,t*3.2),e.mail==="phish"&&!e.past&&o<1.7&&(e.past=a+.55*(Hi(e.phase)<0?-1:1))}if(e.x+=e.vx*t,e.z+=e.vz*t,e.y=ds(e.y,gt(r,e.x,e.z)+.42),e.mail==="phish"&&e.past&&o>3.2)return i.pop("REPORTED AS PHISHING   +250",.8),In(i,.35,250),i.power(1),this.read++,i.audio("ping",.4,1.2),!1;if(Mm(e.x)>r.x+.8||Mm(e.z)>r.z+.8)return!1;let h=e.x-c.x,f=e.z-c.z,u=Ma(((s.x-c.x)*h+(s.z-c.z)*f)/(h*h+f*f||1),0,1),d=sc(c.x+h*u-s.x,c.z+f*u-s.z);return e.mail!=="phish"&&e.mail!=="gold"&&d<.24+e.size*.24&&e.y<s.y+1.6&&e.y>s.y-.5?i.protection&&!i.shield&&!i.rush?(i.burst(e,null,5,e.y),!1):i.shield||i.rush?(e.gone=!0,this.popped(e),i.parries++,i.rush&&i.perfect(),!1):(i.damage(e.damage,!1,c),i.burst(e,null,8,e.y,16734780),!1):e.age<26&&!i.result}popped(e){let t=this.g,i=rc[e.mail];if(t.audio("ping",.42,1.1+.3*(e.phase*7%1)),t.hit=.12,e.mail==="phish"){t.hitsTaken++,t.audio("hurt"),t.streak=0,t.protection=0,t.damage(14,!1,e),t.result||t.pop("YOU CLICKED THE LINK",1.1);return}if(this.read++,In(t,.16+.02*i.hp,e.tiny?40:i.points),t.power(.3+.1*i.hp),t.streak++,t.streakTime=2.2,t.bestStreak=ds(t.bestStreak,t.streak),e.mail==="gold"&&(t.high=6,t.ammo=t.cap,t.reload=0,t.dash=0,t.audio("upgrade",.6,1.4),t.pop("LEAVE APPROVED   /   DOUBLE DAMAGE",1.1)),e.mail==="reply"&&!e.tiny)for(let s of[-1,1]){let r=ff(e.x-t.p.x,t.p.z-e.z)+s*Sm/2;this.post("reply",e.x+Hi(r)*.8,e.y+.3,e.z-Mr(r)*.8,{tiny:!0,size:.56,damage:5})}i.hp>4&&t.fx.push({shock:!0,x:e.x,z:e.z,y:gt(t.room,e.x,e.z,0,e.y),life:.365,ttl:.365})}cleared(e){e.mail!=="phish"&&!e.gone&&(e.gone=!0,this.read++,In(this.g,.08,rc[e.mail].points*.5))}};var{min:Zn,max:At,abs:ro,PI:Vs,sin:tn,cos:fn,hypot:wa,floor:Sy,atan2:Ta,round:so,random:Hs}=Math,_n=(n,e)=>Ta(e.x-n.x,n.z-e.z),ac=n=>Ta(tn(n),fn(n)),Jn=(n,e)=>wa(n.x-e.x,n.z-e.z),Yn=(n,e,t)=>At(e,Zn(t,n)),Am={saucers:[{a:-.54},{a:0},{a:.54}],ruler:[{a:0}],discs:[{a:0}],return:[{a:0}],combo:[{a:0}],eggs:[-2,-1,0,1,2].map(n=>({a:n*.39})),prompt:[{a:-.44},{a:.44}],steak:[{a:-.44},{a:0},{a:.44}],serve:[{a:0}],rally:[{a:0}],papers:[{a:0}],riff:[{a:0}],solo:[{a:0}],hallucinate:[-3,-2,-1,0,1,2,3].map(n=>({a:n*.27}))},ui=(n,e,t)=>({x:n.x+tn(e)*t,z:n.z-fn(e)*t});function df(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return Jn(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return ro(t*fn(n.a)+i*tn(n.a))<n.w*.5&&ro(t*tn(n.a)-i*fn(n.a))<n.d*.5}var Tr=class{constructor(e,t,i={}){let s=xn[e];if(!s)throw Error("Unknown arena");let r=i.tune||Fs(),o=i.foes||[s.id];if(Object.assign(this,{level:e,events:t,data:s,tune:r,mode:i.mode||"story",story:!i.foes,room:Ep(s.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,maxHP:r.maxHP,hp:r.maxHP,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,sticky:0,rush:0,dash:0,charge:r.shieldStart,parries:0,grazes:0,hitsTaken:0,whiff:0,style:0,points:0,idle:0,promoted:0,rankUp:0,jumps:0,gun:r.onlyPanini?1:0,cap:r.cap,ammo:r.cap,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],rockets:[],hazards:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0}}),r.noCover)for(let c of this.room.blocks)c.hp=0;let a=o.length>1?[[-1.2,-.5],[1.2,-.7],[0,-2.4]]:[[0,-.48]];this.foes=o.map((c,h)=>{let f=xn.findIndex(l=>l.id===c),u=so((880+f*62)*r.foeHP),[d,g]=a[h];return{type:c,data:xn[f],index:f,slot:h,zones:[],preview:null,x:d,y:0,z:g,hp:u,max:u,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65*r.foeTime+h*.95,cycle:h*2,wind:0,rush:0,recover:0,enraged:!1,turn:h%2?-1:1,route:null,flinch:0,flinchLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}}),o.length>1&&o[0]===o[1]&&(o[1]==="gal"&&Object.assign(this.foes[1],{reserve:!0,switched:2}),o[1]==="daniel"&&(this.foes[1].cycle=1)),this.host=this.boss=this.foes[0],this.fetchIn=r.fetch,Object.assign(this,i.carry),this.hp=Zn(this.hp,this.maxHP),this.mode==="inbox"?this.director=new oc(this,i.seed):r.jesse&&Bl(this)}get zones(){return this.boss.zones}set zones(e){this.boss.zones=e}get living(){return this.foes.filter(e=>!e.downAt&&!e.ghost)}as(e,t){let i=this.boss;this.boss=e;try{return t()}finally{this.boss===e&&(this.boss=i)}}audio(...e){this.events.play(...e)}later(e,t){let i=this.boss;this.queued.push({t:e,owner:i,fn:()=>this.as(i,t)})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){for(let o=0;o<i;o++){let a=Hs()*Vs*2,c=.5+Hs()*1.5,h=(t?.54:.17)+Hs()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:tn(a)*c,vz:fn(a)*c,vy:Hs()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:h,ttl:h})}}word(e,t,i=.77){let s=_n(this.p,e),r=.47;this.fx.push({...ui(e,s+Vs*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time,this.slow=e?1.04:.63,this.queued=[],this.shots=[],this.hazards=[],this.popTime=0;for(let t of this.foes)t.zones=[],t.wind=0,t.preview=null;if(this.jesse&&Cp(this.jesse),this.audio(e?"blam":"hurt",1,.8),e){let t=this.boss.data.icon;this.burst(this.boss,t,22,this.boss.y+1.03),this.burst(this.boss,null,28),this.hitstop=.064,this.shake=.073}else this.ouch=.6}fell(e){e.downAt=this.time||1e-4,e.zones=[],e.wind=e.rush=e.change=0,e.preview=null,this.queued=this.queued.filter(s=>s.owner!==e),In(this,1,1e3);let t=this.living;if(!t.length)return this.finish(!0);this.shots=this.shots.filter(s=>s.owner!==e),this.burst(e,e.data.icon,18,e.y+1),this.audio("blam",.9,.8),this.shake=.06,this.hitstop=.05,this.boss===e&&(this.boss=t[0]);let i=t[0];i.enraged||(i.enraged=!0,i.takeOff=!0),this.pop(e.type.toUpperCase()+" IS OUT   \u2022   "+i.type.toUpperCase()+" IS COVERING",1.5)}hurt(e,t=!1,i=this.boss){if(this.result||i.ghost||i.downAt)return;e=so(e);let s=Zn(e,i.hp);i.hp=At(0,i.hp-e),i.hit=.089,this.hit=.105,In(this,s*.0052+(t?.1:0),s),this.tune.leech&&this.heal(s*this.tune.leech),this.streak++,this.streakTime=1.37,this.bestStreak=At(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=At(this.shake,.04),this.hitstop=At(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let r=_n(i,this.p),o=ui(i,r,.25),a=Yn(this.p.y+.865+Math.tan(this.p.pitch)*Jn(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...o,y:a,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),this.burst({x:i.x+.26*(Hs()-.5),z:i.z},null,3,i.y+.65+.48*Hs()),!i.hp)return this.fell(i);if(!i.enraged&&i.hp<=i.max*.5){if(i.enraged=!0,i.takeOff=!0,this.talk=0,this.burst(i,i.data.icon,7),this.story){this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85);return}this.audio("upgrade",.56,.85),this.pop(i.data.enrage.toUpperCase(),1.6),i.type==="yariv"&&!this.jesse&&this.as(i,()=>Bl(this))}}heal(e){if(this.result||this.hp<=0)return;this.hpBank=(this.hpBank||0)+e;let t=Sy(this.hpBank);t&&(this.hpBank-=t,this.hp=Zn(this.maxHP,this.hp+t))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=At(.54,this.protection),this.data.id==="yariv"&&!this.jesse&&Bl(this))}perfect(){if(!(this.focus||this.result)){this.perfects++,this.focus=.49,this.dash=Zn(this.dash,.43),In(this,.75,250),this.hitstop=.047,this.ammo=this.cap,this.reload=0;for(let e of this.living)e.exposed=At(e.exposed,1.02);this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95)}}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45*this.tune.power,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}if(e=At(1,so(e*this.tune.hurt)),this.hitsTaken++,Gp(this),this.enemyBearing=_n(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-tn(this.enemyBearing)*2.34,this.knockZ=fn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=At(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),!this.hp){if(this.tune.revive>0){this.tune.revive--,this.hp=so(this.maxHP*.4),this.protection=1.9,this.stuck=0,this.shots=this.shots.filter(s=>s.back||s.reflected),this.audio("upgrade",.8,.7),this.shake=.09,this.fx.push({shock:!0,x:this.p.x,z:this.p.z,y:this.p.y,life:.365,ttl:.365}),this.pop("AUTO-REPLY   /   \u201CI AM OUT OF THE OFFICE\u201D",1.7);return}this.finish(!1)}}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=this.tune.shieldTime,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y),t.mail&&this.director.cleared(t);if(e.length&&this.hurt(Zn(65,e.length*12)*this.tune.power,!0),!this.result){this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&ec(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=this.tune.reload,this.audio("rack",.78,1.07))}swap(){this.equip((this.gun+1)%3)}equip(e){if(!(this.result||this.cutIn||e===this.gun)){if(this.tune.onlyPanini){this.pop("CARBS ONLY");return}this.swapAt=this.time,this.gun=e,this.fire=At(this.fire,.19),this.audio("toast",.48,1.3),this.pop(["CC-9000  \u2022  FULL AUTO","PANINI  \u2022  GET CLOSE","PDF-614  \u2022  LEAD THE TARGET"][e])}}onTarget(){return!!this.targetFoe()}targetFoe(){let{p:e}=this,t=pr(this),i=this.tune.size,s=null,r=1/0;for(let o of this.living){let a=Jn(e,o),c=e.y-o.y+Math.tan(e.pitch)*a;a>r||t&&t.range<a||ro(ac(_n(e,o)-e.a))<Ta((this.gun===1?.79:.49)*i,a)+.012&&c<.81+1.75*(i-1)&&c>-.85&&(s=o,r=a)}return s}look(e){this.p.a+=e.mx||0,this.p.pitch=Yn(this.p.pitch-(e.my||0),-1.27,1.17),e.mx=e.my=0}trigger(e){this.result||this.cutIn||(e&&this.look(e),this.introTime=0,this.press=.145,this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,gun:t,tune:i}=this,s=Ql(this),r=nc(this),o=[1,3,8][t];if(this.ammo<Zn(o,this.cap))return this.refill();if(this.press=0,this.ammo=At(0,this.ammo-o),this.rounds++,this.shotAt=this.time,this.recoil=1,this.shake=[.014,.045,.06][t],this.fire=[.129,.445,.74][t]*(this.boost?.63:1)*i.rate,t===2&&!s&&!r){this.audio("toast",.9,.62),this.audio("rack",.5,.8);let d=fn(e.pitch),g=15.5;this.rockets.push({x:e.x+tn(e.a)*.45,y:e.y+.8+Math.sin(e.pitch)*.45,z:e.z-fn(e.a)*.45,vx:tn(e.a)*d*g,vy:tn(e.pitch)*g,vz:-fn(e.a)*d*g,age:0,spin:Hs()*6}),this.ammo||this.refill();return}let a=this.streak%i.bolt===i.bolt-1;a&&(this.bolt=.276,this.audio("blam",.47,1.49));let{foes:c,hits:h,wall:f,popped:u}=rm(this,s||r,a);this.audio(t===1?"toast":"pew",t===1?.7:.39,.98+Hs()*.075);for(let[d,g]of h){let l=d.solid?{...ui(e,e.a,At(0,(pr(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(pr(this)?.range??1)}:ui(d,_n(d,e),d.r+.13);if(Bi(this,d,a?3:g,l),this.result)return}s?ec(this,s):r&&hf(this,r);for(let[d,g]of u)if(d.hp-=a?3:g,d.flash=.09,d.hp<=0?ic(this,d):(this.audio("clink",.22,1.3),this.hit=.08),this.result)return;if(!s&&!r)for(let[d,{landed:g,high:l}]of c){let x=Jn(e,d),p=l>g/2,m=t===1?g*(x<3.05?8:x<4.6?6:5)*i.panini:9;d.exposed?m*=1.65:d.recover>.05&&(m*=1.32),m*=this.high?2:e.grounded?1:1.5;let _=so(m*i.power*(p?1.4:1))+(a?so(24*i.power):0);if(this.boss=d,this.hurt(_,p||a,d),this.result||this.cutIn)break;this.streak%i.bolt===i.bolt-1&&this.audio("clink",.38,1.72),a&&(this.burst(d,null,13,d.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop(i.bolt+" HITS   \u2022   POWER SHOT",.6)),this.power(o*.5)}!c.size&&!s&&!r&&!u.size&&(this.streak=0),f&&!c.size&&this.burst(f,null,3,f.y,t?16747048:4386559),this.ammo<o&&this.refill()}power(e){this.shield||this.charge>=10||this.result||(this.charge=Zn(10,this.charge+e*this.tune.charge),this.charge===10&&this.audio("upgrade",.28,1.4))}windup(){let{p:e,boss:t}=this,i=t.data,s=this.tune,r=_n(t,e),o=t.cycle++,a=t.enraged,c=i.moves[o%4];if(this.talk=0,t.delegate=null,t.route=null,t.preview=null,t.locked=!1,t.reserve?c=o%2?"sweep":"burst":t.type==="gal"&&o%8===5&&(c="soda"),t.type==="yariv"&&(c==="handover"||a&&o%2===0)){let u=bi[(o+(a?2:0))%8];c=u.moves[0],t.delegate=u.id,this.pop(u.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(c==="copy"){let u=bi[(o*2+(a?3:0))%9];c=u.moves[(o>>1)%u.moves.length],c==="handover"&&(c="replyAll"),t.delegate=u.id,this.pop("TRAINED ON "+u.id.toUpperCase(),1.1)}if(t.move=c,t.label=Ip[c],t.wind=t.delay=((a?.87:1.12)+(t.type==="gal"&&!t.reserve?.19:0))*s.foeTime,t.reserve&&(t.wind=t.delay=(a?.78:1.01)*s.foeTime),t.aim=r,t.target={x:e.x,z:e.z,y:gt(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,of(c)){lm(this),t.wind=t.delay*=s.foeTime,t.preview=Am[c]?.slice()||null;return}let h=(u,d,g)=>this.zones.push({y:t.target.y,x:Yn(u,-this.room.x,this.room.x),z:Yn(d,-this.room.z,this.room.z),r:g,id:c}),f=(u,d,g=0)=>this.zones.push({y:t.target.y,x:e.x+fn(u)*g,z:e.z+tn(u)*g,w:d,d:43,a:u,id:c});switch(c){case"stamp":case"sync":case"hatch":case"replyAll":if(h(e.x,e.z,c==="stamp"?1.86:1.5),a||c!=="stamp")for(let u of[-1,1]){let d=ui(e,r+(c==="replyAll"?1.57:.71)*u,2.52);h(d.x,d.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":f(r,c==="carpet"?2.52:1.53);break;case"cross":f(r,1.24),f(r+1.57,1.24);break;case"monologue":t.gap=(o%4<2?-1:1)*(t.turn>0?1.7:1.15),t.wind=t.delay*=1.25,t.preview=[{gap:t.gap}];break;default:t.preview=Am[c]?.slice()||null}this.audio("rack",.43,a?1.56:1.34),this.audio("warn",.1,a?1.2:1)}ahead(e,t=5.4){let{p:i,room:s}=this,r=Zn(1.05,Jn(i,e)/t)*this.tune.lead*.6,o=Yn(i.x+Yn(this.pvx*r,-1.7,1.7),-s.x,s.x),a=Yn(i.z+Yn(this.pvz*r,-1.7,1.7),-s.z,s.z);return{x:o,z:a,y:gt(s,i.x,i.z,.29,i.y+.02)}}track(e){if(!(e.zones.length||e.locked||e.move==="monologue"&&e.wind<e.delay*.62)){if(e.wind>e.delay*.3){let{p:t}=this;e.aim=_n(e,t),e.target={x:t.x,z:t.z,y:gt(this.room,t.x,t.z,.29,t.y+.02)};return}e.locked=!0,e.target=this.ahead(e),e.aim=_n(e,e.target),this.audio("clink",.2,1.9)}}launch(e,t,i,s=3.55,r={}){let o=this.boss,a=e.y??o.y,c=o.target,h=c?Jn(c,e):0;r.exact||(s*=Yn(1+(h-5)*.068,1,1.72)*(r.wave?1.24:r.tracer?1.3:1.5)),s*=this.tune.shotSpeed,r.swing&&(r.speed=s);let f={x:e.x,z:e.z,icon:i,vx:tn(t)*s,vz:-fn(t)*s,age:0,damage:13,bounce:0,...r,owner:o,closest:9,y:a+(r.y??.78),base:a,lift:(c?.y??0)-a,travel:At(.125,h/s+(r.tracer?0:.075))};return f.bounce+=this.tune.bounce,this.shots.push(f),f}lob(e,t,i,s={}){let r=this.boss,o=Jn(e,t),{room:a}=this,c=Yn(t.x,-a.x,a.x),h=Yn(t.z,-a.z,a.z),f=(e.y??r.y)+1.05;this.shots.push({lob:!0,x:e.x,z:e.z,y:f,sx:e.x,sz:e.z,sy:f,tx:c,tz:h,ty:gt(a,c,h),icon:i,vx:0,vz:0,age:0,bounce:0,damage:15,r:1.12,closest:9,...s,owner:r,travel:Yn(.62+o*.052,.8,1.35)/this.tune.shotSpeed,apex:1.5+o*.13})}ring(e,t=6.1){this.shots.push({ring:!0,x:e.x,z:e.z,y:gt(this.room,e.x,e.z,0,(e.y||0)+.1),r:.7,speed:t*this.tune.shotSpeed,vx:0,vz:0,age:0,damage:14,closest:9,owner:this.boss}),this.audio("blam",.42,.7)}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged,a=this.tune.foeTime;if(t.preview=null,of(s)){cm(this),this.tag(t);return}let c=this.hp,h=i.length?.14:Zn(1.42,Jn(t,t.target)/5+.14);t.reserve&&(h=.78),["clinch","smash","upgrade"].includes(s)&&(h=.51),this.later(h,()=>hs(this,s,this.hp<c)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-t.index*.022,t.route=null;let f=(l,x,p=.29,m=3.6,_={},M=0)=>{for(let v=0;v<l;v++)this.launch(t,t.aim+M+(v-(l-1)/2)*p,x,m,typeof _=="function"?_(v):{..._})},u=(l,x,p,m=!0)=>{p(0);for(let _=1;_<l;_++)this.later(x*_,()=>{m&&(t.target=this.ahead(t),t.aim=_n(t,t.target)),p(_)})},d=(l,x,p)=>ui(t.target,r+l*2*Vs/x,p),g=!t.perch&&["clinch","upgrade","smash"].includes(s);if(g)t.path=i[0],t.rush=.49,t.drive=Jn(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let l of i)l.life=l.ttl=s==="stamp"?.8:.44,l.impact=!0,this.fx.push(l),l.r&&this.burst(l,t.data.icon,8,.24);if(i.some(l=>df(l,e))){let l=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<l&&(this.denied=.57,this.paperStamp=!1,this.hitstop=.05)}if(this.result||t.downAt)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,g?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&(this.ring(t.target),f(2,"gag3",.95,2.96));break;case"saucers":for(let l of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+l*.54,"gag3",3.41,{swing:-.64*l,bearing:r+l*.54});break;case"soda":t.recover=o?1.22:.98,u(o?6:4,.2,l=>{t.strike=.16,this.audio("bottle",.4,1.5+.08*l),this.lob(t,l%2?d(l,5,1.75):t.target,"s0",{puddle:!0})});break;case"ruler":case"discs":case"return":{let l=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(l-1)*.32,t.cd+=.28*(l-1),u(l,.34,x=>af(this,x));break}case"horizon":t.recover=o?1.35:.95,u(o?3:2,.52,l=>{t.strike=.2,this.ring(t,5.7+l*.85)},!1),o&&this.later(.3,()=>af(this,0));break;case"burst":case"sweep":{let l=s==="burst"?3:5;t.recover=l*.135+.38,t.cd+=.19;let x=ui(ui(t,r,.17),r-Vs/2,.54);u(l,.135,p=>{let m=ui(t.target,r+Vs/2,(p-(l-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(x,_n(x,m),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(p%2))},!1);break}case"bread":t.recover=1.02,u(o?4:3,.27,l=>{t.strike=.21,this.audio("blam",.36,1.25+.1*l),this.lob(t,l?d(l,3,1.5):t.target,"gag5",{crumbs:o?7:5,size:.78})});break;case"combo":t.recover=1.17,u(o?4:3,.32,l=>{t.strike=.22,this.audio("blam",.3,.95+.21*l);let x=ui(t,t.aim+Vs*.5,l%2?.4:-.4),p=l===(o?3:2);this.launch(x,_n(x,t.target),11,4.16+l*.62,{damage:p?21:12,size:p?.95:.65})});break;case"hatch":for(let l of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.chick(l)});this.launch(t,r,2,2.86,{hatch:.72});break;case"eggs":f(5,2,.39,3.26,{hatch:.82}),this.audio("chirp",.33,1.22);break;case"prompt":{let l=o?15:11;t.recover=l*.088+.35,u(l,.088,x=>{t.strike=.1,x%2===0&&this.audio("ping",.16,1.3+x*.05),this.launch(t,t.aim+tn(x*.72)*.44*t.turn,"s2",4.35,{bounce:1,damage:9,size:.4})});break}case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>f(3,5,.69,3.38,{freeze:!0}));break;case"papers":{let l={x:t.x+.37*fn(r)+.18*tn(r),z:t.z+.37*tn(r)-.18*fn(r),y:t.y},x=_n(l,t.target),p=At(2,Jn(l,t.target)),m=o?[0,1,-1,2,-2]:[0,1,-1];t.recover=o?1.16:.94,u(m.length,.145,_=>{let M=m[_]*t.turn;t.strike=.12,this.audio("rack",.38,1.22+_*.135),_||this.audio("royal",.39,1.32),this.launch(l,x+Ta(M*1.66,p),"certificate",o?4.05:3.57,{paper:!0,copy:M,y:.91,damage:15})},!1);break}case"steak":t.recover=.99,u(3,.3,l=>{this.audio("scan",.22,1+.18*l),t.strike=.22,f(3,l===2?"gag6":"s13",.44,3.94,x=>({freeze:x===1&&l===2}))});break;case"carpet":if(this.audio("bottle",.83),f(2,"gag4",1.19,3.27),o)for(let l of[-1,1])this.lob(t,ui(t.target,r+Vs/2,l*1.9),"gag4",{puddle:!0});break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,u(6,.127,l=>{t.strike=.24,this.audio("bottle",.38,1.74-l*.12),f(2,"s1",.82,4.6-l*.12,{gold:!0,phase:l,bounce:1,damage:11,size:.5},t.turn*(l-2.5)*.207)},!1);break;case"serve":case"rally":{let l=s==="serve"?2:3;t.recover=.42*l+.24,u(l,.42,x=>{t.strike=.265,this.audio("ping",.54,1+x*.12),f(x===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0,rally:o?2:1},x?.21*t.turn:0)});break}case"sync":f(5,"meeting",.54,3.75,l=>({bounce:1,hang:.3,wait:.44+.09*l,hp:1})),this.audio("call");break;case"replyAll":u(3,.31,l=>{this.audio("chirp",.2,1.08+.2*l),f(5,"envelope",.33,3.9,x=>x===2?{homing:1.25,until:1.25,hp:1}:{},.23*l*t.turn)},!1);break;case"monologue":{let l=o?2:1;t.recover=.7+.75*(l-1),u(l,.8,x=>this.wall(t,(x?-1:1)*t.gap),!1),this.audio("call");break}case"hallucinate":{t.recover=o?1.2:.7,u(o?2:1,.5,l=>{let x=[[1,3,6],[0,3,4],[2,3,5]][(t.cycle+l)%3];f(7,"s14",.27,4.4,p=>({fake:!x.includes(p),damage:16,size:.72})),this.audio("orbit",.4,1.6)}),o&&this.later(.75,()=>this.ring(t));break}}t.cd=At(t.cd*a,t.recover+.32),this.tag(t)}tag(e){for(let t=0;t<this.tune.spam;t++)for(let i of[-1,1])this.launch(e,e.aim+i*(.9+.3*t),"s9",3,{homing:1.5,until:2.6,hp:1,damage:9,size:.62})}chick(e){this.result||this.launch(e,_n(e,this.p),"s3",2.75,{homing:1.55,until:1.7,hp:1,y:.4,damage:10,size:.62,chick:!0})}wall(e,t){let i=e.aim,s=4.5;for(let r=-6;r<=6;r++){let o=r*.96;ro(o-t)<1.2||this.launch(ui(e,i+Vs/2,o),i,"wall",s,{exact:!0,wall:r+6,y:.95,damage:16})}}think(e){let t=this.boss;if(this.director){this.director.step(e);return}if(t.takeOff&&t.summon>0){t.summon=At(0,t.summon-e),t.flight&&tf(this,e);return}t.takeOff&&(t.takeOff=!1,Zl(this,!0));let i=!t.flight&&!t.perch&&hn(this.room,t,this.p)?.block.solid;if(t.obscured=i?(t.obscured||0)+e:0,!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.some(s=>s.owner===t)&&(Jn(this.p,t)>11.75||t.obscured>1.9)&&Zl(this,!1),t.flight){tf(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.some(s=>s.owner===t)&&(t.perch=!1,Zl(this,!1),t.flight))){if(t.wind>0){t.wind=At(0,t.wind-e),this.track(t),t.wind||this.attack();return}if(t.rush>0){pm(this,e);return}if(t.change>0){let s=t.change;t.change=At(0,t.change-e),s>.49&&t.change<=.49&&(t.reserve=!t.reserve,t.week++,this.burst(t,null,21,.88,t.reserve?15986061:5308415),this.audio("rack",.92,t.reserve?.83:1.25),this.pop(t.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15));return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0)if(this.living.some(s=>s!==t&&(s.wind>0||s.rush>0)))t.cd=.2;else{this.windup();return}t.perch||fm(this,e)}}projectiles(e){vm(this,e),bm(this,e)}drop(e){for(let t of this.foes)t.downAt&&!t.ghost&&(t.y=At(gt(this.room,t.x,t.z,0,t.y+.01),t.y-7.5*e))}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=At(0,this.introTime-e);return}if(this.result||this.look(t),this.hitstop>0){this.hitstop=At(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=At(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.time+=e,this.streakTime=At(0,this.streakTime-e),this.streakTime||(this.streak=0),Vp(this,e),this.tune.regen&&this.heal(this.tune.regen*e);for(let u of["protection","dash","fire","shield","stuck","sticky","whiff","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[u]=At(0,this[u]-e);for(let u of this.foes)for(let d of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock"])u[d]=At(0,u[d]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(u=>(u.ttl-=e,u.vy!==void 0&&(u.y+=u.vy*e,u.x+=(u.vx||0)*e,u.z+=(u.vz||0)*e,u.word||(u.vy-=e*5)),u.ttl>0)),this.result){this.jesse&&Xu(this,e),this.drop(e),this.result==="win"&&!this.landed&&this.slow<=.495&&(this.landed=!0,this.burst(s,null,19,s.y+.23),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=At(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=Yn(t.x,-1,1),o=Yn(t.y,-1,1),a=i.x,c=i.z;i.a+=e*(t.turn||0)*2.5,tm(this,e),t.doDash&&!this.dash&&(this.dash=this.tune.dash,this.rush=.235,this.rammed=new Set,this.stuck=0,this.audio("dash"),this.dir=i.a+Ta(r||(o?0:1),o)),t.doDash=!1,this.walk+=(Zn(1,wa(r,o))-this.walk)*Zn(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let h=e*(this.stuck?.85:i.grounded?this.sticky?2.7:4.64:5.22)*this.tune.run/At(1,wa(r,o));this.rush?ua(this,i,e*(9.9+9.35*this.rush/.235)*tn(this.dir),-e*(9.9+9.35*this.rush/.235)*fn(this.dir)):ua(this,i,(fn(i.a)*r+tn(i.a)*o)*h,(tn(i.a)*r-fn(i.a)*o)*h),ua(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9);for(let u of this.living){let d=1.78-Jn(i,u);if(d<=0||ro(i.y-u.y)>=1.55)continue;if(this.rush&&this.tune.dashHit&&!this.rammed.has(u)&&(this.rammed.add(u),this.hurt(this.tune.dashHit*this.tune.power,!0,u),this.audio("blam",.5,1.1),this.result||this.cutIn))return;let g=_n(u,i),l=Zn(d,e*7.6);ua(this,i,tn(g)*l,-fn(g)*l),Jn(i,u)<Zn(1.775,Jn({x:a,z:c},u))&&(i.x=a,i.z=c)}if(this.rush&&this.tune.vacuum)for(let u of this.shots)!u.back&&!u.disc&&!u.ring&&!u.gone&&u.mail!=="phish"&&wa(u.x-i.x,u.z-i.z)<this.tune.vacuum&&ic(this,u,!0);if(this.result||this.cutIn)return;nm(this,e),Rp(this,e),this.hazards=this.hazards.filter(u=>(i.grounded&&ro(i.y-u.y)<.3&&wa(i.x-u.x,i.z-u.z)<u.r&&(this.sticky=.12),(u.ttl-=e)>0)),dm(this,a,c,e);let f=[];this.queued=this.queued.filter(u=>(u.t-=e)>0||(f.push(u),!1));for(let u of f)if(!u.owner.downAt&&!this.cutIn&&u.fn(),this.result)return;this.drop(e);for(let u of this.foes)if(!u.downAt&&(this.as(u,()=>this.think(e)),this.result||this.cutIn))return;this.tune.fetch&&(this.fetchIn-=e)<=0&&this.living.length&&(this.fetchIn=this.tune.fetch,this.audio("jesse",.5,1.1),this.pop("FETCH!",.6),this.rockets.push({dog:!0,x:i.x+fn(i.a)*.7,z:i.z+tn(i.a)*.7,y:i.y,vx:0,vy:0,vz:0,age:0})),!this.hitstop&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.jesse&&Xu(this,e),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e))}};function oo(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.arc(0,0,.96,0,Math.PI*2),n.fillStyle="#ce115bc9",n.fill(),n.strokeStyle="#ffebfd",n.lineWidth=.065,n.stroke(),n.fillStyle="#fff";for(let s of[-1,1])n.beginPath(),n.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI),n.fill(),n.beginPath(),n.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI),n.fill();n.beginPath(),n.moveTo(0,-.12),n.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53),n.bezierCurveTo(-.31,.68,-.12,.53,0,.53),n.bezierCurveTo(.12,.53,.31,.68,.44,.53),n.bezierCurveTo(.62,.36,.26,-.12,0,-.12),n.fill(),n.restore()}var i0=0,Yf=1,s0=2;var el=1,r0=2,Ho=3,tr=0,Vn=1,Xt=2,Fr=0,Wo=1,Mt=2,Zf=3,Jf=4,o0=5;var Or=100,a0=101,l0=102,c0=103,h0=104,u0=200,f0=201,d0=202,p0=203,Kf=204,$f=205,m0=206,g0=207,x0=208,y0=209,_0=210,v0=211,b0=212,S0=213,M0=214,zc=0,Bc=1,Gc=2,Eo=3,Vc=4,Hc=5,Wc=6,Xc=7,tl=0,w0=1,T0=2,ts=0,jf=1,Qf=2,ed=3,td=4,nd=5,id=6,sd=7;var rd=300,bs=301,nr=302,nl=303,il=304,Pr=1e3,qi=1001,qc=1002,Ft=1003,mh=1004;var od=1005;var bn=1006,A0=1007;var Ss=1008;var Kn=1009,ad=1010,ld=1011,Xo=1012,gh=1013,Ci=1014,$n=1015,Ii=1016,xh=1017,yh=1018,kr=1020,cd=35902,hd=35899,ud=1021,fd=1022,Pi=1023,Zi=1026,ns=1027,dd=1028,_h=1029,ir=1030,vh=1031;var bh=1033,sl=33776,rl=33777,ol=33778,al=33779,Sh=35840,Mh=35841,wh=35842,Th=35843,Ah=36196,Eh=37492,Rh=37496,Ch=37488,Ih=37489,ll=37490,Ph=37491,Lh=37808,Dh=37809,Nh=37810,Uh=37811,Fh=37812,Oh=37813,kh=37814,zh=37815,Bh=37816,Gh=37817,Vh=37818,Hh=37819,Wh=37820,Xh=37821,qh=36492,Yh=36494,Zh=36495,Jh=36283,Kh=36284,cl=36285,$h=36286;var Da=2300,Yc=2301,Fc=2302,zf=2303,Bf=2400,Gf=2401,Vf=2402;var E0=3200;var hl=0,R0=1,Ms="",vn="srgb",Na="srgb-linear",Ua="linear",_t="srgb";var Oc=7680;var C0=519,I0=512,P0=513,L0=514,pd=515,D0=516,N0=517,md=518,gd=519,xd=35044;var yd="300 es",di=2e3,Ro=2001;function My(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var wy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wy.Float16Array=Float16Array);function Ty(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U0(){let n=Co("canvas");return n.style.display="block",n}var Em={},Io=null;function Fa(...n){let e="THREE."+n.shift();Io?Io("log",e,...n):console.log(e,...n)}function F0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=F0(n);let e="THREE."+n.shift();if(Io)Io("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=F0(n);let e="THREE."+n.shift();if(Io)Io("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yi(...n){let e=n.join(" ");e in Em||(Em[e]=!0,je(...n))}function O0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var k0={[zc]:zc,[Gc]:Wc,[Vc]:Vc,[Eo]:Hc,[Bc]:Bc,[Wc]:Gc,[Xc]:Xc,[Hc]:Eo},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pf=Math.PI/180,Zc=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Ay(n,e){return(n%e+e)%e}function mf(n,e,t){return(1-t)*n+t*e}function jh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function z0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function B0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ki=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],g=r[o+1],l=r[o+2],x=r[o+3];if(u!==x||c!==d||h!==g||f!==l){let p=c*d+h*g+f*l+u*x;p<0&&(d=-d,g=-g,l=-l,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,c=c*m+d*a,h=h*m+g*a,f=f*m+l*a,u=u*m+x*a}else{c=c*m+d*a,h=h*m+g*a,f=f*m+l*a,u=u*m+x*a;let _=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=_,h*=_,f*=_,u*=_}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o],d=r[o+1],g=r[o+2],l=r[o+3];return e[t]=a*l+f*u+c*g-h*d,e[t+1]=c*l+f*d+h*u-a*g,e[t+2]=h*l+f*g+a*d-c*u,e[t+3]=f*l-a*u-c*d-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),f=a(s/2),u=a(r/2),d=c(i/2),g=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=d*f*u+h*g*l,this._y=h*g*u-d*f*l,this._z=h*f*l+d*g*u,this._w=h*f*u-d*g*l;break;case"YXZ":this._x=d*f*u+h*g*l,this._y=h*g*u-d*f*l,this._z=h*f*l-d*g*u,this._w=h*f*u+d*g*l;break;case"ZXY":this._x=d*f*u-h*g*l,this._y=h*g*u+d*f*l,this._z=h*f*l+d*g*u,this._w=h*f*u-d*g*l;break;case"ZYX":this._x=d*f*u-h*g*l,this._y=h*g*u+d*f*l,this._z=h*f*l-d*g*u,this._w=h*f*u+d*g*l;break;case"YZX":this._x=d*f*u+h*g*l,this._y=h*g*u+d*f*l,this._z=h*f*l-d*g*u,this._w=h*f*u-d*g*l;break;case"XZY":this._x=d*f*u-h*g*l,this._y=h*g*u-d*f*l,this._z=h*f*l+d*g*u,this._w=h*f*u+d*g*l;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-c)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(i>a&&i>u){let g=2*Math.sqrt(1+i-a-u);this._w=(f-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>u){let g=2*Math.sqrt(1+a-i-u);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+u-i-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,f=t._w;return this._x=i*f+o*a+s*h-r*c,this._y=s*f+o*c+r*a-i*h,this._z=r*f+o*h+i*c-s*a,this._w=o*f-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*h+o*u-a*f,this.y=i+c*f+a*h-r*u,this.z=s+c*u+r*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new G,Rm=new Ki,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],f=i[4],u=i[7],d=i[2],g=i[5],l=i[8],x=s[0],p=s[3],m=s[6],_=s[1],M=s[4],v=s[7],A=s[2],S=s[5],y=s[8];return r[0]=o*x+a*_+c*A,r[3]=o*p+a*M+c*S,r[6]=o*m+a*v+c*y,r[1]=h*x+f*_+u*A,r[4]=h*p+f*M+u*S,r[7]=h*m+f*v+u*y,r[2]=d*x+g*_+l*A,r[5]=d*p+g*M+l*S,r[8]=d*m+g*v+l*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-i*r*f+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],f=e[8],u=f*o-a*h,d=a*c-f*r,g=h*r-o*c,l=t*u+i*d+s*g;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/l;return e[0]=u*x,e[1]=(s*h-f*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(f*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=g*x,e[7]=(i*c-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xf.makeScale(e,t)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xf.makeRotation(-e)),this}translate(e,t){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xf=new Qe,Cm=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ey(){let n={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Na]:{primaries:e,whitePoint:i,transfer:Ua,toXYZ:Cm,fromXYZ:Im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Cm,fromXYZ:Im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var ct=Ey();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ao===void 0&&(ao=Co("canvas")),ao.width=e.width,ao.height=e.height;let s=ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ry=0,Po=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yf(s[o].image)):r.push(yf(s[o]))}else r=yf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Cy=0,_f=new G,Un=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=bn,o=Ss,a=Pi,c=Kn,h=n.DEFAULT_ANISOTROPY,f=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=zr(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_f).x}get height(){return this.source.getSize(_f).y}get depth(){return this.source.getSize(_f).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=rd;Un.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],f=c[4],u=c[8],d=c[1],g=c[5],l=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(l-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(l+p)<.1&&Math.abs(h+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,v=(g+1)/2,A=(m+1)/2,S=(f+d)/4,y=(u+x)/4,b=(l+p)/4;return M>v&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=y/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=b/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-l)*(p-l)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(p-l)/_,this.y=(u-x)/_,this.z=(d-f)/_,this.w=Math.acos((h+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Po(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oa=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ut=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,h,f,u,d,g,l,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,f,u,d,g,l,x,p)}set(e,t,i,s,r,o,a,c,h,f,u,d,g,l,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=f,m[10]=u,m[14]=d,m[3]=g,m[7]=l,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*f,g=o*u,l=a*f,x=a*u;t[0]=c*f,t[4]=-c*u,t[8]=h,t[1]=g+l*h,t[5]=d-x*h,t[9]=-a*c,t[2]=x-d*h,t[6]=l+g*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*f,g=c*u,l=h*f,x=h*u;t[0]=d+x*a,t[4]=l*a-g,t[8]=o*h,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=g*a-l,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*f,g=c*u,l=h*f,x=h*u;t[0]=d-x*a,t[4]=-o*u,t[8]=l+g*a,t[1]=g+l*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*f,g=o*u,l=a*f,x=a*u;t[0]=c*f,t[4]=l*h-g,t[8]=d*h+x,t[1]=c*u,t[5]=x*h+d,t[9]=g*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,g=o*h,l=a*c,x=a*h;t[0]=c*f,t[4]=x-d*u,t[8]=l*u+g,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=g*u+l,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,g=o*h,l=a*c,x=a*h;t[0]=c*f,t[4]=-u,t[8]=h*f,t[1]=d*u+x,t[5]=o*f,t[9]=g*u-l,t[2]=l*u-g,t[6]=a*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iy,e,Py)}lookAt(e,t,i){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ws.crossVectors(i,ni),Ws.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ws.crossVectors(i,ni)),Ws.normalize(),lc.crossVectors(ni,Ws),s[0]=Ws.x,s[4]=lc.x,s[8]=ni.x,s[1]=Ws.y,s[5]=lc.y,s[9]=ni.y,s[2]=Ws.z,s[6]=lc.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],f=i[1],u=i[5],d=i[9],g=i[13],l=i[2],x=i[6],p=i[10],m=i[14],_=i[3],M=i[7],v=i[11],A=i[15],S=s[0],y=s[4],b=s[8],C=s[12],E=s[1],R=s[5],L=s[9],I=s[13],U=s[2],k=s[6],B=s[10],F=s[14],V=s[3],z=s[7],q=s[11],oe=s[15];return r[0]=o*S+a*E+c*U+h*V,r[4]=o*y+a*R+c*k+h*z,r[8]=o*b+a*L+c*B+h*q,r[12]=o*C+a*I+c*F+h*oe,r[1]=f*S+u*E+d*U+g*V,r[5]=f*y+u*R+d*k+g*z,r[9]=f*b+u*L+d*B+g*q,r[13]=f*C+u*I+d*F+g*oe,r[2]=l*S+x*E+p*U+m*V,r[6]=l*y+x*R+p*k+m*z,r[10]=l*b+x*L+p*B+m*q,r[14]=l*C+x*I+p*F+m*oe,r[3]=_*S+M*E+v*U+A*V,r[7]=_*y+M*R+v*k+A*z,r[11]=_*b+M*L+v*B+A*q,r[15]=_*C+M*I+v*F+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],f=e[2],u=e[6],d=e[10],g=e[14],l=e[3],x=e[7],p=e[11],m=e[15],_=c*g-h*d,M=a*g-h*u,v=a*d-c*u,A=o*g-h*f,S=o*d-c*f,y=o*u-a*f;return t*(x*_-p*M+m*v)-i*(l*_-p*A+m*S)+s*(l*M-x*A+m*y)-r*(l*v-x*S+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],f=e[10];return t*(o*f-a*h)-i*(r*f-a*c)+s*(r*h-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],f=e[8],u=e[9],d=e[10],g=e[11],l=e[12],x=e[13],p=e[14],m=e[15],_=t*a-i*o,M=t*c-s*o,v=t*h-r*o,A=i*c-s*a,S=i*h-r*a,y=s*h-r*c,b=f*x-u*l,C=f*p-d*l,E=f*m-g*l,R=u*p-d*x,L=u*m-g*x,I=d*m-g*p,U=_*I-M*L+v*R+A*E-S*C+y*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(a*I-c*L+h*R)*k,e[1]=(s*L-i*I-r*R)*k,e[2]=(x*y-p*S+m*A)*k,e[3]=(d*S-u*y-g*A)*k,e[4]=(c*E-o*I-h*C)*k,e[5]=(t*I-s*E+r*C)*k,e[6]=(p*v-l*y-m*M)*k,e[7]=(f*y-d*v+g*M)*k,e[8]=(o*L-a*E+h*b)*k,e[9]=(i*E-t*L-r*b)*k,e[10]=(l*S-x*v+m*_)*k,e[11]=(u*v-f*S-g*_)*k,e[12]=(a*C-o*R-c*b)*k,e[13]=(t*R-i*C+s*b)*k,e[14]=(x*M-l*A-p*_)*k,e[15]=(f*A-u*M+d*_)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,f=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,f*a+i,f*c-s*o,0,h*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,f=o+o,u=a+a,d=r*h,g=r*f,l=r*u,x=o*f,p=o*u,m=a*u,_=c*h,M=c*f,v=c*u,A=i.x,S=i.y,y=i.z;return s[0]=(1-(x+m))*A,s[1]=(g+v)*A,s[2]=(l-M)*A,s[3]=0,s[4]=(g-v)*S,s[5]=(1-(d+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(l+M)*y,s[9]=(p-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=lo.set(s[0],s[1],s[2]).length(),a=lo.set(s[4],s[5],s[6]).length(),c=lo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);let h=1/o,f=1/a,u=1/c;return wi.elements[0]*=h,wi.elements[1]*=h,wi.elements[2]*=h,wi.elements[4]*=f,wi.elements[5]*=f,wi.elements[6]*=f,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=di,c=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),l,x;if(c)l=r/(o-r),x=o*r/(o-r);else if(a===di)l=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ro)l=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=l,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=di,c=!1){let h=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),l,x;if(c)l=1/(o-r),x=o/(o-r);else if(a===di)l=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ro)l=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=l,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lo=new G,wi=new Ut,Iy=new G(0,0,0),Py=new G(1,1,1),Ws=new G,lc=new G,ni=new G,Pm=new Ut,Lm=new Ki,$i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],f=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ly=0,Dm=new G,co=new Ki,ps=new Ut,cc=new G,Aa=new G,Dy=new G,Ny=new Ki,Nm=new G(1,0,0),Um=new G(0,1,0),Fm=new G(0,0,1),Om={type:"added"},Uy={type:"removed"},ho={type:"childadded",child:null},vf={type:"childremoved",child:null},bf=!0,Sf=!0,Gn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new $i,i=new Ki,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Qe}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=bf,this.matrixWorldAutoUpdate=Sf,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Dm.copy(e).applyQuaternion(this.quaternion),this.position.add(Dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cc.copy(e):cc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Aa,cc,this.up):ps.lookAt(cc,Aa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),co.setFromRotationMatrix(ps),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Om),ho.child=e,this.dispatchEvent(ho),ho.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uy),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Om),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),g=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let h in a){let f=a[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sf=e}};Gn.DEFAULT_UP=new G(0,1,0);var dt=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),g=.02,l=.005;h.inputState.pinching&&d>g+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=g-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Ay(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mf(o,r,e+1/3),this.g=Mf(o,r,e),this.b=Mf(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=G0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ct.workingToColorSpace(Nn.copy(this),e),Math.round(ht(Nn.r*255,0,255))*65536+Math.round(ht(Nn.g*255,0,255))*256+Math.round(ht(Nn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,f=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=vn){ct.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,s=Nn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Ar),Ti.s===0&&(Ti.h=Ar.h),Ar.s===0&&(Ar.h=Ti.h);let i=mf(Ti.h,Ar.h,t),s=mf(Ti.s,Ar.s,t),r=mf(Ti.l,Ar.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ze;Ze.NAMES=G0;var Do=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new G,ms=new G,wf=new G,gs=new G,uo=new G,fo=new G,km=new G,Tf=new G,Af=new G,Ef=new G,Rf=new Et,Cf=new Et,If=new Et,No=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ai.subVectors(s,t),ms.subVectors(i,t),wf.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(ms),c=Ai.dot(wf),h=ms.dot(ms),f=ms.dot(wf),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(h*c-a*f)*d,l=(o*f-a*c)*d;return r.set(1-g-l,l,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(o,gs.y),c.addScaledVector(a,gs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Rf.setScalar(0),Cf.setScalar(0),If.setScalar(0),Rf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rf,r.x),o.addScaledVector(Cf,r.y),o.addScaledVector(If,r.z),o}static isFrontFacing(e,t,i,s){return Ai.subVectors(i,t),ms.subVectors(e,t),Ai.cross(ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ai.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,i),fo.subVectors(r,i),Tf.subVectors(e,i);let c=uo.dot(Tf),h=fo.dot(Tf);if(c<=0&&h<=0)return t.copy(i);Af.subVectors(e,s);let f=uo.dot(Af),u=fo.dot(Af);if(f>=0&&u<=f)return t.copy(s);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(i).addScaledVector(uo,o);Ef.subVectors(e,r);let g=uo.dot(Ef),l=fo.dot(Ef);if(l>=0&&g<=l)return t.copy(r);let x=g*h-c*l;if(x<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(fo,a);let p=f*l-g*u;if(p<=0&&u-f>=0&&g-l>=0)return km.subVectors(r,s),a=(u-f)/(u-f+(g-l)),t.copy(s).addScaledVector(km,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zs=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),uc.subVectors(this.max,Ea),po.subVectors(e.a,Ea),mo.subVectors(e.b,Ea),go.subVectors(e.c,Ea),!Pf(Oy,po,mo,go,uc)))return!1;Xs.subVectors(mo,po),qs.subVectors(go,mo),Er.subVectors(po,go);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Er.z,Er.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Er.z,0,-Er.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Er.y,Er.x,0];return Pf(t,po,mo,go,uc)?(fc.crossVectors(Xs,qs),t=[fc.x,fc.y,fc.z],Pf(t,po,mo,go,uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new G,new G,new G,new G,new G,new G,new G,new G],Ei=new G,hc=new Zs,po=new G,mo=new G,go=new G,Xs=new G,qs=new G,Er=new G,Ea=new G,uc=new G,fc=new G,Rr=new G,Oy=[1,0,0,0,1,0,0,0,1];function Pf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rr.fromArray(n,r);let a=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),c=e.dot(Rr),h=t.dot(Rr),f=i.dot(Rr);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>a)return!1}return!0}var Kt=new G,dc=new Xe,ky=0,nn=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):z0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):B0(e,this.array)}};var Uo=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fo=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},zy=new Zs,Ra=new G,Lf=new G,Oo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Lf)),this.expandByPoint(Ra.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},By=0,fi=new Ut,Df=new Gn,xo=new G,ii=new Zs,Ca=new Zs,Wi=new G,pc=new G,mc=new G,sn=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(My(e)?Fo:Uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Df.lookAt(e),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(pc.addVectors(this.boundingBox.min,ii.min),mc.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(pc),this.boundingBox.expandByPoint(mc)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(pc.addVectors(ii.min,Ca.min),mc.addVectors(ii.max,Ca.max),ii.expandByPoint(pc),ii.expandByPoint(mc)):(ii.expandByPoint(Ca.min),ii.expandByPoint(Ca.max))}ii.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Wi.fromBufferAttribute(a,h),c&&(xo.fromBufferAttribute(e,h),Wi.add(xo)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],h=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new G,c[C]=new G;let f=new G,u=new G,d=new G,g=new Xe,l=new Xe,x=new Xe,p=new G,m=new G;function _(C,E,R){h[C]=h[E]=h[R]=1,f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,R),g.fromBufferAttribute(r,C),l.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),u.sub(f),d.sub(f),l.sub(g),x.sub(g);let L=1/(l.x*x.y-x.x*l.y);isFinite(L)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-l.y).multiplyScalar(L),m.copy(d).multiplyScalar(l.x).addScaledVector(u,-x.x).multiplyScalar(L),a[C].add(p),a[E].add(p),a[R].add(p),c[C].add(m),c[E].add(m),c[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,E=M.length;C<E;++C){let R=M[C],L=R.start,I=R.count;for(let U=L,k=Math.min(e.count,L+I);U<k;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new G,A=new G,S=new G,y=new G;function b(C){S.fromBufferAttribute(s,C),y.copy(S);let E=a[C];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),A.crossVectors(y,E);let L=A.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,E=i.count;C<E;++C)h[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,h=new G,f=new G,u=new G;if(e)for(let d=0,g=e.count;d<g;d+=3){let l=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,p),a.add(f),c.add(f),h.add(f),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(a,c){let h=a.array,f=a.itemSize,u=a.normalized,d=new h.constructor(c.length*f),g=0,l=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*f;for(let m=0;m<f;m++)d[l++]=h[g++]}return new nn(d,f,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let d=h[f],g=e(d,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let g=h[u];f.push(g.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,g=u.length;d<g;d++)f.push(u[d].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xd,this.updateRanges=[],this.version=0,this.uuid=zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Bn=new G,ko=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):z0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):B0(e,this.data.array)}},Nf=new G,Gy=new G,Vy=new Qe,Ri=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nf.subVectors(i,t).cross(Gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Nf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vy.getNormalMatrix(e),s=this.coplanarPoint(Nf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hy=0,ji=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Wo,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kf,this.blendDst=$f,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oc,this.stencilZFail=Oc,this.stencilZPass=Oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yo,Ia=new G,_o=new G,vo=new G,bo=new Xe,Pa=new Xe,V0=new Ut,gc=new G,La=new G,xc=new G,Bm=new Xe,Uf=new Xe,Gm=new Xe,Vt=class extends Gn{constructor(e=new zt){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(t,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new ko(i,3,0,!1)),yo.setAttribute("uv",new ko(i,2,3,!1))}this.geometry=yo,this.material=e,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),V0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;yc(gc.set(-.5,-.5,0),vo,o,_o,s,r),yc(La.set(.5,-.5,0),vo,o,_o,s,r),yc(xc.set(.5,.5,0),vo,o,_o,s,r),Bm.set(0,0),Uf.set(1,0),Gm.set(1,1);let a=e.ray.intersectTriangle(gc,La,xc,!1,Ia);if(a===null&&(yc(La.set(-.5,.5,0),vo,o,_o,s,r),Uf.set(0,1),a=e.ray.intersectTriangle(gc,xc,La,!1,Ia),a===null))return;let c=e.ray.origin.distanceTo(Ia);c<e.near||c>e.far||t.push({distance:c,point:Ia.clone(),uv:No.getInterpolation(Ia,gc,La,xc,Bm,Uf,Gm,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function yc(n,e,t,i,s,r){bo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Pa.x=r*bo.x-s*bo.y,Pa.y=s*bo.x+r*bo.y):Pa.copy(bo),n.copy(e),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(V0)}var ys=new G,Ff=new G,_c=new G,vc=new G,jc=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ff.copy(e).add(t).multiplyScalar(.5),_c.copy(t).sub(e).normalize(),vc.copy(this.origin).sub(Ff);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_c),a=vc.dot(this.direction),c=-vc.dot(_c),h=vc.lengthSq(),f=Math.abs(1-o*o),u,d,g,l;if(f>0)if(u=o*c-a,d=o*a-c,l=r*f,u>=0)if(d>=-l)if(d<=l){let x=1/f;u*=x,d*=x,g=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*c)+h;else d<=-l?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),g=-u*u+d*(d+2*c)+h):d<=l?(u=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),g=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ff).addScaledVector(_c,d),g}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,h=a.y,f=a.z,u=e.x-o.x,d=e.y-o.y,g=e.z-o.z,l=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,_=i.y-o.y,M=i.z-o.z,v=Math.abs(c),A=Math.abs(h),S=Math.abs(f),y,b,C,E,R,L,I,U,k,B,F,V;if(v>=A&&v>=S?(C=c,L=u,k=l,V=m,c>=0?(y=h,b=f,E=d,R=g,I=x,U=p,B=_,F=M):(y=f,b=h,E=g,R=d,I=p,U=x,B=M,F=_)):A>=S?(C=h,L=d,k=x,V=_,h>=0?(y=f,b=c,E=g,R=u,I=p,U=l,B=M,F=m):(y=c,b=f,E=u,R=g,I=l,U=p,B=m,F=M)):(C=f,L=g,k=p,V=M,f>=0?(y=c,b=h,E=u,R=d,I=l,U=x,B=m,F=_):(y=h,b=c,E=d,R=u,I=x,U=l,B=_,F=m)),C===0)return null;let z=y/C,q=b/C,oe=1/C,pe=E-z*L,We=R-q*L,j=I-z*k,fe=U-q*k,ye=B-z*V,Fe=F-q*V,ae=ye*fe-Fe*j,Ve=pe*Fe-We*ye,Be=j*We-fe*pe;if(s){if(ae<0||Ve<0||Be<0)return null}else if((ae<0||Ve<0||Be<0)&&(ae>0||Ve>0||Be>0))return null;let Q=ae+Ve+Be;if(Q===0)return null;let de=oe*(ae*L+Ve*k+Be*V);return(Q>0?de<0:de>0)?null:this.at(de/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vm=new Ut,Cr=new jc,bc=new Oo,Hm=new G,Sc=new G,Mc=new G,wc=new G,Wm=new G,Xm=new G,qm=new G,Tc=new Xe,Ac=new Xe,Ec=new Xe,Of=new Et,Rc=new Et,Ym=new G,Cc=new G,tt=class extends Gn{constructor(e=new sn,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Rc.setScalar(0);for(let h=0,f=o.length;h<f;h++){let u=c[h];u!==0&&(Of.fromBufferAttribute(o[h],t),a?Rc.addScaledVector(Of,u):Rc.addScaledVector(Of.sub(i),u))}i.add(Rc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(bc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(bc,Hm)===null||Cr.origin.distanceToSquared(Hm)>(e.far-e.near)**2))&&(Vm.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Vm),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let p=d[l],m=o[p.materialIndex],_=Math.max(p.start,g.start),M=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let v=_,A=M;v<A;v+=3){let S=a.getX(v),y=a.getX(v+1),b=a.getX(v+2);s=Ic(this,m,e,i,h,f,u,S,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let l=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let p=l,m=x;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Ic(this,o,e,i,h,f,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let p=d[l],m=o[p.materialIndex],_=Math.max(p.start,g.start),M=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let v=_,A=M;v<A;v+=3){let S=v,y=v+1,b=v+2;s=Ic(this,m,e,i,h,f,u,S,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let l=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let p=l,m=x;p<m;p+=3){let _=p,M=p+1,v=p+2;s=Ic(this,o,e,i,h,f,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Wy(n,e,t,i,s,r,o,a){let c;if(e.side===Vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===tr,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Cc);return h<t.near||h>t.far?null:{distance:h,point:Cc.clone(),object:n}}function Ic(n,e,t,i,s,r,o,a,c,h){n.getVertexAttribute("position",a,Sc),n.getVertexAttribute("position",c,Mc),n.getVertexAttribute("position",h,wc);let f=Wy(n,e,t,i,Sc,Mc,wc,Ym);if(f){let u=new G;No.getBarycoord(Ym,Sc,Mc,wc,u),s&&(n.getVertexAttribute("uv",a,Tc),n.getVertexAttribute("uv",c,Ac),n.getVertexAttribute("uv",h,Ec),f.uv=new Xe().addScaledVector(Tc,u.x).addScaledVector(Ac,u.y).addScaledVector(Ec,u.z)),r&&(n.getVertexAttribute("uv1",a,Tc),n.getVertexAttribute("uv1",c,Ac),n.getVertexAttribute("uv1",h,Ec),f.uv1=new Xe().addScaledVector(Tc,u.x).addScaledVector(Ac,u.y).addScaledVector(Ec,u.z)),o&&(n.getVertexAttribute("normal",a,Wm),n.getVertexAttribute("normal",c,Xm),n.getVertexAttribute("normal",h,qm),f.normal=new G().addScaledVector(Wm,u.x).addScaledVector(Xm,u.y).addScaledVector(qm,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new G,materialIndex:0};No.getNormal(Sc,Mc,wc,d.normal),f.face=d,f.barycoord=u}return f}var Qc=class extends Un{constructor(e=null,t=1,i=1,s,r,o,a,c,h=Ft,f=Ft,u,d){super(null,o,a,c,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=new Oo,Xy=new Xe(.5,.5),Pc=new G,Js=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],f=r[4],u=r[5],d=r[6],g=r[7],l=r[8],x=r[9],p=r[10],m=r[11],_=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(h-o,g-f,m-l,A-_).normalize(),s[1].setComponents(h+o,g+f,m+l,A+_).normalize(),s[2].setComponents(h+a,g+u,m+x,A+M).normalize(),s[3].setComponents(h-a,g-u,m-x,A-M).normalize(),i)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(h-c,g-d,m-p,A-v).normalize();else if(s[4].setComponents(h-c,g-d,m-p,A-v).normalize(),t===di)s[5].setComponents(h+c,g+d,m+p,A+v).normalize();else if(t===Ro)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){Ir.center.set(0,0,0);let t=Xy.distanceTo(e.center);return Ir.radius=.7071067811865476+t,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zm=new Ut,eh=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(Zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ba=class extends Un{constructor(e=[],t=bs,i,s,r,o,a,c,h,f){super(e,t,i,s,r,o,a,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dr=class extends Un{constructor(e,t,i,s,r,o,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Un{constructor(e,t,i=Ci,s,r,o,a=Ft,c=Ft,h,f=Zi,u=1){if(f!==Zi&&f!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends vs{constructor(e,t=Ci,i=bs,s,r,o=Ft,a=Ft,c,h=Zi){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,r,o,a,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mt=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],f=[],u=[],d=0,g=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(u,2));function l(x,p,m,_,M,v,A,S,y,b,C){let E=v/y,R=A/b,L=v/2,I=A/2,U=S/2,k=y+1,B=b+1,F=0,V=0,z=new G;for(let q=0;q<B;q++){let oe=q*R-I;for(let pe=0;pe<k;pe++){let We=pe*E-L;z[x]=We*_,z[p]=oe*M,z[m]=U,h.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[m]=S>0?1:-1,f.push(z.x,z.y,z.z),u.push(pe/y),u.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let oe=0;oe<y;oe++){let pe=d+oe+k*q,We=d+oe+k*(q+1),j=d+(oe+1)+k*(q+1),fe=d+(oe+1)+k*q;c.push(pe,We,fe),c.push(We,j,fe),V+=6}a.addGroup(g,V,C),g+=V,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qi=class n extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new G,f=new Xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let g=i+u/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class n extends sn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],g=[],l=0,x=[],p=i/2,m=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(g,2));function _(){let v=new G,A=new G,S=0,y=(t-e)/i;for(let b=0;b<=r;b++){let C=[],E=b/r,R=E*(t-e)+e;for(let L=0;L<=s;L++){let I=L/s,U=I*c+a,k=Math.sin(U),B=Math.cos(U);A.x=R*k,A.y=-E*i+p,A.z=R*B,u.push(A.x,A.y,A.z),v.set(k,y,B).normalize(),d.push(v.x,v.y,v.z),g.push(I,1-E),C.push(l++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let E=x[C][b],R=x[C+1][b],L=x[C+1][b+1],I=x[C][b+1];(e>0||C!==0)&&(f.push(E,R,I),S+=3),(t>0||C!==r-1)&&(f.push(R,L,I),S+=3)}h.addGroup(m,S,0),m+=S}function M(v){let A=l,S=new Xe,y=new G,b=0,C=v===!0?e:t,E=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*E,0),d.push(0,E,0),g.push(.5,.5),l++;let R=l;for(let L=0;L<=s;L++){let U=L/s*c+a,k=Math.cos(U),B=Math.sin(U);y.x=C*B,y.y=p*E,y.z=C*k,u.push(y.x,y.y,y.z),d.push(0,E,0),S.x=k*.5+.5,S.y=B*.5*E+.5,g.push(S.x,S.y),l++}for(let L=0;L<s;L++){let I=A+L,U=R+L;v===!0?f.push(U,U+1,I):f.push(U+1,U,I),b+=3}h.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class n extends bt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),f(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new G,v=new G,A=new G;for(let S=0;S<t.length;S+=3)g(t[S+0],M),g(t[S+1],v),g(t[S+2],A),c(M,v,A,_)}function c(_,M,v,A){let S=A+1,y=[];for(let b=0;b<=S;b++){y[b]=[];let C=_.clone().lerp(v,b/S),E=M.clone().lerp(v,b/S),R=S-b;for(let L=0;L<=R;L++)L===0&&b===S?y[b][L]=C:y[b][L]=C.clone().lerp(E,L/R)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let E=Math.floor(C/2);C%2===0?(d(y[b][E+1]),d(y[b+1][E]),d(y[b][E])):(d(y[b][E+1]),d(y[b+1][E+1]),d(y[b+1][E]))}}function h(_){let M=new G;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function f(){let _=new G;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(v,1-A)}l(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],A=o[_+4],S=Math.max(M,v,A),y=Math.min(M,v,A);S>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function g(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function l(){let _=new G,M=new G,v=new G,A=new G,S=new Xe,y=new Xe,b=new Xe;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),S.set(o[E+0],o[E+1]),y.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),A.copy(_).add(M).add(v).divideScalar(3);let R=p(A);x(S,E+0,_,R),x(y,E+2,M,R),x(b,E+4,v,R)}}function x(_,M,v,A){A<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Wa=class n extends Ha{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var zo=class n extends Ha{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},St=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,f=c+1,u=e/a,d=t/c,g=[],l=[],x=[],p=[];for(let m=0;m<f;m++){let _=m*d-o;for(let M=0;M<h;M++){let v=M*u-r;l.push(v,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let M=_+h*m,v=_+h*(m+1),A=_+1+h*(m+1),S=_+1+h*m;g.push(M,v,S),g.push(v,A,S)}this.setIndex(g),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xa=class n extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],f=[],u=e,d=(t-e)/s,g=new G,l=new Xe;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;g.x=u*Math.cos(m),g.y=u*Math.sin(m),c.push(g.x,g.y,g.z),h.push(0,0,1),l.x=(g.x/t+1)/2,l.y=(g.y/t+1)/2,f.push(l.x,l.y)}u+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,M=_,v=_+i+1,A=_+i+2,S=_+1;a.push(M,v,S),a.push(v,A,S)}}this.setIndex(a),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qa=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,f=[],u=new G,d=new G,g=[],l=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],M=m/i,v=o+M*a,A=e*Math.cos(v),S=Math.sqrt(e*e-A*A),y=0;m===0&&o===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let C=b/t,E=s+C*r;u.x=-S*Math.cos(E),u.y=A,u.z=S*Math.sin(E),l.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+y,1-M),_.push(h++)}f.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let M=f[m][_+1],v=f[m][_],A=f[m+1][_],S=f[m+1][_+1];(m!==0||o>0)&&g.push(M,v,S),(m!==i-1||c<Math.PI)&&g.push(v,A,S)}this.setIndex(g),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class n extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],d=new G,g=new G,l=new G;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;g.x=(e+t*Math.cos(p))*Math.cos(_),g.y=(e+t*Math.cos(p))*Math.sin(_),g.z=t*Math.sin(p),h.push(g.x,g.y,g.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),l.subVectors(g,d).normalize(),f.push(l.x,l.y,l.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,v=(s+1)*x+p;c.push(m,_,v),c.push(_,M,v)}this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Jm(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=Br(n[t]);for(let s in i)e[s]=i[s]}return e}function Jm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _d(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var H0={clone:Br,merge:Fn},Yy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,es=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yy,this.fragmentShader=Zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},th=class extends es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ya=class extends ji{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Za=class extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nh=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sh=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=e,a=2*t-i;break;case Vf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=e,c=2*i-t;break;case Vf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,l=(i-t)/(s-t),x=l*l,p=x*l,m=-d*p+2*d*x-d*l,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*l+1,M=(-1-g)*p+(1.5+g)*x+.5*l,v=g*p-g*x;for(let A=0;A!==a;++A)r[A]=m*o[f+A]+_*o[h+A]+M*o[c+A]+v*o[u+A];return r}},rh=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,f=(i-t)/(s-t),u=1-f;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*f;return r}},oh=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ah=class extends $s{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let l=(i-t)/(s-t),x=1-l;for(let p=0;p!==a;++p)r[p]=o[h+p]*x+o[c+p]*l;return r}let d=a*2,g=e-1;for(let l=0;l!==a;++l){let x=o[h+l],p=o[c+l],m=g*d+l*2,_=u[m],M=u[m+1],v=e*d+l*2,A=f[v],S=f[v+1],y=Ky(i,t,_,A,s);r[l]=W0(y,x,M,S,p)}return r}};function W0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Jy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ky(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=W0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Jy(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lc(e.settings)&&(i.settings={inTangents:So(e.settings.inTangents,Array),outTangents:So(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ah(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Yc:t=this.InterpolantFactoryMethodLinear;break;case Fc:t=this.InterpolantFactoryMethodSmooth;break;case zf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return zf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Lc(this.settings)&&(Km(this.settings.inTangents,e),Km(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lc(this.settings)&&($m(this.settings.inTangents,e),$m(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ty(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){Je("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,g=u+i;for(let l=0;l!==i;++l){let x=t[u+l];if(x!==t[d+l]||x!==t[g+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[u+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Km(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $m(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Yc;var js=class extends ri{constructor(e,t,i){super(e,t,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Da;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};lh.prototype.ValueTypeName="color";var ch=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};ch.prototype.ValueTypeName="number";var hh=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let f=h+a;h!==f;h+=4)Ki.slerpFlat(r,0,o,h-a,o,h,c);return r}},Ja=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends ri{constructor(e,t,i){super(e,t,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Da;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};uh.prototype.ValueTypeName="vector";var kc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(jm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!jm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function jm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let g=h[u],l=h[u+1];if(g.global&&(g.lastIndex=0),g.test(f))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X0=new fh,Bo=class{constructor(e){this.manager=e!==void 0?e:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=new WeakMap,dh=class extends Bo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Mo.get(o);u===void 0&&(u=[],Mo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Co("img");function c(){f(),t&&t(this);let u=Mo.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onLoad&&g.onLoad(this)}Mo.delete(this),r.manager.itemEnd(e)}function h(u){f(),s&&s(u),kc.remove(`image:${e}`);let d=Mo.get(this)||[];for(let g=0;g<d.length;g++){let l=d[g];l.onError&&l.onError(u)}Mo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ka=class extends Bo{constructor(e){super(e)}load(e,t,i,s){let r=new Un,o=new dh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Go=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Nr=class extends Go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kf=new Ut,Qm=new G,e0=new G,$a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qm),e0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Ro||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=new G,Nc=new Ki,Xi=new G,ja=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Nc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Dc,Nc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new G,t0=new Xe,n0=new Xe,dn=class extends ja{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,t0,n0),t.subVectors(n0,t0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hf=class extends $a{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ur=class extends Go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qa=class extends ja{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wf=class extends $a{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wo=-90,To=1,Vo=class extends Gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(wo,To,e,t);s.layers=this.layers,this.add(s);let r=new dn(wo,To,e,t);r.layers=this.layers,this.add(r);let o=new dn(wo,To,e,t);o.layers=this.layers,this.add(o);let a=new dn(wo,To,e,t);a.layers=this.layers,this.add(a);let c=new dn(wo,To,e,t);c.layers=this.layers,this.add(c);let h=new dn(wo,To,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,g),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},ph=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vd="\\[\\]\\.:\\/",$y=new RegExp("["+vd+"]","g"),bd="[^"+vd+"]",jy="[^"+vd.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",bd),e1=/(WCOD+)?/.source.replace("WCOD",jy),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),i1=new RegExp("^"+Qy+e1+t1+n1+"$"),s1=["material","materials","bones","map"],Uc=["__proto__","constructor","prototype"],Xf=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($y,"")}static parseTrackName(e){let t=i1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);s1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uc.includes(i)||Uc.includes(t.objectIndex)||Uc.includes(s)||Uc.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Xf;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sw=new Float32Array(1);var qf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Sd(n,e,t,i){let s=r1(i);switch(t){case ud:return n*e;case dd:return n*e/s.components*s.byteLength;case _h:return n*e/s.components*s.byteLength;case ir:return n*e*2/s.components*s.byteLength;case vh:return n*e*2/s.components*s.byteLength;case fd:return n*e*3/s.components*s.byteLength;case Pi:return n*e*4/s.components*s.byteLength;case bh:return n*e*4/s.components*s.byteLength;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Th:return Math.max(n,16)*Math.max(e,8)/4;case Sh:case wh:return Math.max(n,8)*Math.max(e,8)/2;case Ah:case Eh:case Ch:case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rh:case ll:case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qh:case Yh:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jh:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cl:case $h:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r1(n){switch(n){case Kn:case ad:return{byteLength:1,components:1};case Xo:case ld:case Ii:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case Ci:case gh:case $n:return{byteLength:4,components:1};case cd:case hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f1(n){let e=new WeakMap;function t(c,h){let f=c.array,u=c.usage,d=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,u),c.onUploadCallback();let l;if(f instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)l=n.HALF_FLOAT;else if(f instanceof Uint16Array)l=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)l=n.SHORT;else if(f instanceof Uint32Array)l=n.UNSIGNED_INT;else if(f instanceof Int32Array)l=n.INT;else if(f instanceof Int8Array)l=n.BYTE;else if(f instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:l,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,h,f){let u=h.array,d=h.updateRanges;if(n.bindBuffer(f,c),d.length===0)n.bufferSubData(f,0,u);else{d.sort(s);let g=0;for(let l=1;l<d.length;l++){let x=d[g],p=d[l];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++g,d[g]=p)}d.length=g+1;for(let l=0,x=d.length;l<x;l++){let p=d[l];n.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:r,remove:o,update:a}}var d1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p1=`#ifdef USE_ALPHAHASH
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
#endif`,m1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,S1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,E1=`#ifdef USE_BUMPMAP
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F1=`#define PI 3.141592653589793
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
} // validated`,O1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",H1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ANISOTROPY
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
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
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,bv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:d1,alphahash_pars_fragment:p1,alphamap_fragment:m1,alphamap_pars_fragment:g1,alphatest_fragment:x1,alphatest_pars_fragment:y1,aomap_fragment:_1,aomap_pars_fragment:v1,batching_pars_vertex:b1,batching_vertex:S1,begin_vertex:M1,beginnormal_vertex:w1,bsdfs:T1,iridescence_fragment:A1,bumpmap_pars_fragment:E1,clipping_planes_fragment:R1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:P1,color_fragment:L1,color_pars_fragment:D1,color_pars_vertex:N1,color_vertex:U1,common:F1,defaultnormal_vertex:O1,displacementmap_pars_vertex:k1,displacementmap_vertex:z1,emissivemap_fragment:B1,emissivemap_pars_fragment:G1,colorspace_fragment:V1,colorspace_pars_fragment:H1,envmap_fragment:W1,envmap_common_pars_fragment:X1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:s_,envmap_vertex:Z1,fog_vertex:J1,fog_pars_vertex:K1,fog_fragment:$1,fog_pars_fragment:j1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:f_,lights_fragment_end:d_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:M_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:E_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:z_,opaque_fragment:B_,packing:G_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:J_,shadowmap_vertex:K_,shadowmask_pars_fragment:$_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:ov,transmission_pars_fragment:av,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:fv,background_frag:dv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:yv,depth_frag:_v,distance_vert:vv,distance_frag:bv,equirect_vert:Sv,equirect_frag:Mv,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Av,meshbasic_frag:Ev,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Iv,meshmatcap_frag:Pv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:kv,meshtoon_frag:zv,points_vert:Bv,points_frag:Gv,shadow_vert:Vv,shadow_frag:Hv,sprite_vert:Wv,sprite_frag:Xv},dl=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new es({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Fr});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=bn),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},nu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new tt(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bs||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function iu(n,e,t){return new dl(n,{minFilter:Ss,generateMipmaps:e,type:Ii,colorSpace:Na,depthBuffer:t})}function Yo(n,e,t){return new es({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Vn,blending:Fr,depthTest:!1,depthWrite:!1})}function q0(n){return Yo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Y0(n){return Yo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,Z0=256,Yv=512,Td=class{constructor(e){this._cubeMapGenerator=new nu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(jh(6/r),16),qv),a=Math.min(2*o,Z0),c=2/a,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=iu(o,!1,!1),i.texture.minFilter=bn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bs||e.mapping===nr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jh(s),Z0),Yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=iu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zv(){return Yo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ss={basic:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Fn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Fn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Fn([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Fn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Fn([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Fn([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Fn([Te.common,Te.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Fn([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ss.physical={uniforms:Fn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var eu={r:0,b:0,g:0},Jv=new Ut,pg=new Qe;pg.set(-1,0,0,0,1,0,0,0,1);function Kv(n,e,t,i,s,r){let o=new Ze(0),a=s===!0?0:1,c,h,f=null,u=0,d=null,g=new WeakMap,l=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let y=S.mapping;(y===bs||y===nr||y===nl||y===il)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=e.get(S)}return S}function p(A){let S=A.background,y=g.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(A,y));let b=A.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;l===null&&(l=new Td(n)),y.renderTarget=l.fromTexture(S,b,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function m(A){let S=!1,y=x(A);y===null?M(o,a):y&&y.isColor&&(M(y,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let y=x(S);y&&y.isCubeTexture?(h===void 0&&(h=new tt(new mt(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:Br(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(pg),h.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,(f!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new tt(new St(2,2),new es({name:"BackgroundMaterial",uniforms:Br(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function M(A,S){A.getRGB(eu,_d(n)),t.buffers.color.setClear(eu.r,eu.g,eu.b,S,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,l!==null&&(l.dispose(),l=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:m,addToRenderList:_,dispose:v}}function $v(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(R,L,I,U,k){let B=!1,F=u(R,U,I,L);r!==F&&(r=F,h(r.object)),B=g(R,U,I,k),B&&l(R,U,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(R,L,I,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function h(R){return n.bindVertexArray(R)}function f(R){return n.deleteVertexArray(R)}function u(R,L,I,U){let k=U.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let F=R.isInstancedMesh===!0?R.id:0,V=B[F];V===void 0&&(V={},B[F]=V);let z=V[I.id];z===void 0&&(z={},V[I.id]=z);let q=z[k];return q===void 0&&(q=d(c()),z[k]=q),q}function d(R){let L=[],I=[],U=[];for(let k=0;k<t;k++)L[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:R,attributes:{},index:null}}function g(R,L,I,U){let k=r.attributes,B=L.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let oe=k[z],pe=B[z];if(pe===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function l(R,L,I,U){let k={},B=L.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let oe=B[z];oe===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));let pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),k[z]=pe,F++}r.attributes=k,r.attributesNum=F,r.index=U}function x(){let R=r.newAttributes;for(let L=0,I=R.length;L<I;L++)R[L]=0}function p(R){m(R,0)}function m(R,L){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[R]=1,U[R]===0&&(n.enableVertexAttribArray(R),U[R]=1),k[R]!==L&&(n.vertexAttribDivisor(R,L),k[R]=L)}function _(){let R=r.newAttributes,L=r.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==R[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function M(R,L,I,U,k,B,F){F===!0?n.vertexAttribIPointer(R,L,I,k,B):n.vertexAttribPointer(R,L,I,U,k,B)}function v(R,L,I,U){x();let k=U.attributes,B=I.getAttributes(),F=L.defaultAttributeValues;for(let V in B){let z=B[V];if(z.location>=0){let q=k[V];if(q===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let oe=q.normalized,pe=q.itemSize,We=e.get(q);if(We===void 0)continue;let j=We.buffer,fe=We.type,ye=We.bytesPerElement,Fe=fe===n.INT||fe===n.UNSIGNED_INT||q.gpuType===gh;if(q.isInterleavedBufferAttribute){let ae=q.data,Ve=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Be=q.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q,ae.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Q=0;Q<z.locationSize;Q++)M(z.location+Q,pe/z.locationSize,fe,oe,Ve*ye,(Be+pe/z.locationSize*Q)*ye,Fe)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae,q.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<z.locationSize;ae++)M(z.location+ae,pe/z.locationSize,fe,oe,pe*ye,pe/z.locationSize*ae*ye,Fe)}}else if(F!==void 0){let oe=F[V];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(z.location,oe);break;case 3:n.vertexAttrib3fv(z.location,oe);break;case 4:n.vertexAttrib4fv(z.location,oe);break;default:n.vertexAttrib1fv(z.location,oe)}}}}_()}function A(){C();for(let R in i){let L=i[R];for(let I in L){let U=L[I];for(let k in U){let B=U[k];for(let F in B)f(B[F].object),delete B[F];delete U[k]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let I in L){let U=L[I];for(let k in U){let B=U[k];for(let F in B)f(B[F].object),delete B[F];delete U[k]}}delete i[R.id]}function y(R){for(let L in i){let I=i[L];for(let U in I){let k=I[U];if(k[R.id]===void 0)continue;let B=k[R.id];for(let F in B)f(B[F].object),delete B[F];delete k[R.id]}}}function b(R){for(let L in i){let I=i[L],U=R.isInstancedMesh===!0?R.id:0,k=I[U];if(k!==void 0){for(let B in k){let F=k[B];for(let V in F)f(F[V].object),delete F[V];delete k[B]}delete I[U],Object.keys(I).length===0&&delete i[L]}}}function C(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function jv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Pi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Kn&&y!==$n&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(je("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:l,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:A,samples:S}}function eb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ri,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,g){let l=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||l===null||l.length===0||r&&!p)r?f(null):h();else{let _=r?0:i,M=_*4,v=m.clippingState||null;c.value=v,v=f(l,d,M,g);for(let A=0;A!==M;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,g,l){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,l!==!0||p===null){let m=g+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=g;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var J0=256,tb=3,nb=20,mg=256,gg=16,ib=3,sb=new G,rb=new Ze,su=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=sb}=r,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,l=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(rb));let p=new Vo(i,s,f);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=l,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(J0,jh(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===nr?this._setSize(e.image.length===0?J0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=iu(e,!1,!1),i=Math.log2(e)-tb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=iu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ob(),this._integrationMaterial=ab());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ib)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(mg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function ob(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mg}u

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
	`)}function ab(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gg}},`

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
	`)}function lb(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nb}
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
	`)}function cb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===nl||g===il)if(e.has(d)){let l=e.get(d).texture;return a(l,d.mapping)}else{let l=d.image;if(l&&l.height>0){let x=new dl(l.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,l=g===nl||g===il,x=g===bs||g===nr;if(l||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new su(n)),p=l?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return l&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new su(n)),p=l?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function a(d,g){return g===nl?d.mapping=bs:g===il&&(d.mapping=nr),d}function c(d){let g=0,l=6;for(let x=0;x<l;x++)d[x]!==void 0&&g++;return g===l}function h(d){let g=d.target;g.removeEventListener("dispose",h);let l=e.get(g);l!==void 0&&(e.delete(g),l.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let l=t.get(g);l!==void 0&&(t.delete(g),l.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function ub(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(l=>delete s[l]);function a(l){c(l.target)}function c(l){l.index!==null&&e.remove(l.index);for(let p in l.attributes)e.remove(l.attributes[p]);l.removeEventListener("dispose",a),delete s[l.id],o.unregister(l);let x=r.get(l);x&&(e.remove(x),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function h(l,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(l){let x=l.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(l){let x=l.index,p=l.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,M=p.count>=65535?Fo:Uo,v=new M(Math.ceil(_/3)*6,1),A=v.array;if(x!==null){let y=x.array;m=x.version;for(let b=0,C=0;b<_;b+=3){let E=y[b+0],R=y[b+1],L=y[b+2];A[C++]=E,A[C++]=R,A[C++]=R,A[C++]=L,A[C++]=L,A[C++]=E}}else{m=p.version;for(let y=0,b=0;y<_;y+=3){let C=y+0,E=y+1,R=y+2;A[b++]=C,A[b++]=E,A[b++]=E,A[b++]=R,A[b++]=R,A[b++]=C}}v.version=m;let S=r.get(l);S&&e.remove(S),r.set(l,v)}function d(l){let x=r.get(l);if(x){let p=l.index;p!==null&&x.version<p.version&&u(l)}else u(l);return r.get(l)}function g(){for(let l in s){let x=s[l].deref();x!==void 0&&c(x)}}return{get:h,update:f,getWireframeAttribute:d,dispose:g}}function fb(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function h(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),t.update(d,i,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function db(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pb(n,e,t){let i=new WeakMap,s=new Et;function r(o,a,c){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;g===!0&&(M=1),l===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*A*4*u),y=new Oa(S,v,A,u);y.type=$n,y.needsUpdate=!0;let b=M*4;for(let E=0;E<u;E++){let R=p[E],L=m[E],I=_[E],U=v*A*4*E;for(let k=0;k<R.count;k++){let B=k*b;g===!0&&(s.fromBufferAttribute(R,k),S[U+B+0]=s.x,S[U+B+1]=s.y,S[U+B+2]=s.z,S[U+B+3]=0),l===!0&&(s.fromBufferAttribute(L,k),S[U+B+4]=s.x,S[U+B+5]=s.y,S[U+B+6]=s.z,S[U+B+7]=0),x===!0&&(s.fromBufferAttribute(I,k),S[U+B+8]=s.x,S[U+B+9]=s.y,S[U+B+10]=s.z,S[U+B+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new Xe(v,A)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<h.length;x++)g+=h[x];let l=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function mb(n,e,t,i,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return d}function a(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var gb={[jf]:"LINEAR_TONE_MAPPING",[Qf]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function xb(n,e,t,i,s,r){let o=new si(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,h=null,f=new sn;f.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new th({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(f,u),g=new Qa(-1,1,1,-1,0,1),l=null,x=null,p=!1,m,_=null,M=[],v=!1,A=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),c!==null&&c.setSize(S,y);for(let b=0;b<M.length;b++){let C=M[b];C.setSize&&C.setSize(S,y)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let y=o.width,b=o.height;M.length>0&&a===null&&(a=new si(y,b,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new si(y,b,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(E=>E.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&h===null&&(h=new vs(y,b),r===!0&&(h.format=ns,h.type=kr)),o.dispose(),o.depthTexture=C?h:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(y,b),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(S,y){if(p||S.toneMapping===ts&&M.length===0)return!1;if(_=y,y!==null){let b=y.width,C=y.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=ts,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=m,p=!0;let y=performance.now(),b=(y-A)/1e3;A=y;let C=o,E=a;for(let R=0;R<M.length;R++){let L=M[R];L.enabled!==!1&&(L.render(S,E,C,b),L.needsSwap!==!1&&(C=E,E=E===a?c:a))}if(l!==S.outputColorSpace||x!==S.toneMapping){l=S.outputColorSpace,x=S.toneMapping,u.defines={},ct.getTransfer(l)===_t&&(u.defines.SRGB_TRANSFER="");let R=gb[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(d,g),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var xg=new Un,yg=new vs(1,1),_g=new Ga(1),vg=new Oa,bg=new $c,Sg=new Ba,K0=[],$0=[],j0=new Float32Array(16),Q0=new Float32Array(9),eg=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=K0[s];if(r===void 0&&(r=new Float32Array(s),K0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ou(n,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function Sb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;eg.set(i),n.uniformMatrix2fv(this.addr,!1,eg),on(t,i)}}function Mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;Q0.set(i),n.uniformMatrix3fv(this.addr,!1,Q0),on(t,i)}}function wb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;j0.set(i),n.uniformMatrix4fv(this.addr,!1,j0),on(t,i)}}function Tb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function Cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function au(n){return n.version===0&&(n.compareFunction=gd,n.needsUpdate=!0),n}function Db(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=au(yg):r=xg,t.setTexture2D(e||r,s)}function Nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bg,s)}function Ub(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=au(_g):r=Sg,t.setTextureCube(e||r,s)}function Fb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vg,s)}function Ob(n){switch(n){case 5126:return yb;case 35664:return _b;case 35665:return vb;case 35666:return bb;case 35674:return Sb;case 35675:return Mb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}function kb(n,e){n.uniform1fv(this.addr,e)}function zb(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function Bb(n,e){let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function Gb(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function Vb(n,e){let t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hb(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wb(n,e){let t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xb(n,e){n.uniform1iv(this.addr,e)}function qb(n,e){n.uniform2iv(this.addr,e)}function Yb(n,e){n.uniform3iv(this.addr,e)}function Zb(n,e){n.uniform4iv(this.addr,e)}function Jb(n,e){n.uniform1uiv(this.addr,e)}function Kb(n,e){n.uniform2uiv(this.addr,e)}function $b(n,e){n.uniform3uiv(this.addr,e)}function jb(n,e){n.uniform4uiv(this.addr,e)}function Qb(n,e,t){let i=this.cache,s=e.length,r=ou(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=au(yg):o=xg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function eS(n,e,t){let i=this.cache,s=e.length,r=ou(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bg,r[o])}function tS(n,e,t){let i=this.cache,s=e.length,r=ou(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=au(_g):o=Sg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function nS(n,e,t){let i=this.cache,s=e.length,r=ou(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vg,r[o])}function iS(n){switch(n){case 5126:return kb;case 35664:return zb;case 35665:return Bb;case 35666:return Gb;case 35674:return Vb;case 35675:return Hb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return Yb;case 35669:case 35673:return Zb;case 5125:return Jb;case 36294:return Kb;case 36295:return $b;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}var Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}},Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iS(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Md=/(\w+)(\])?(\[|\.)?/g;function tg(n,e){n.seq.push(e),n.map[e.id]=e}function sS(n,e,t){let i=n.name,s=i.length;for(Md.lastIndex=0;;){let r=Md.exec(i),o=Md.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){tg(t,h===void 0?new Ad(a,n,e):new Ed(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Rd(a),tg(t,u)),t=u}}}var qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);sS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ng(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rS=37297,oS=0;function aS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ig=new Qe;function lS(n){ct._getMatrix(ig,ct.workingColorSpace,n);let e=`mat3( ${ig.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+aS(n.getShaderSource(e),a)}else return r}function cS(n,e){let t=lS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hS={[jf]:"Linear",[Qf]:"Reinhard",[ed]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function uS(n,e){let t=hS[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tu=new G;function fS(){ct.getLuminanceCoefficients(tu);let n=tu.x.toFixed(4),e=tu.y.toFixed(4),t=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function pS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fl(n){return n!==""}function rg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function og(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(n){return n.replace(gS,xS)}function xS(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(n){return n.replace(yS,_S)}function _S(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var vS={[el]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function bS(n){return vS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SS={[nr]:"ENVMAP_MODE_REFRACTION"};function MS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":SS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wS={[tl]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function TS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wS[n.combine]||"ENVMAP_BLENDING_NONE"}function AS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=bS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=MS(t),u=TS(t),d=dS(t),g=pS(r),l=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fl).join(`
`),p.length>0&&(p+=`
`)):(x=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),p=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?rt.tonemapping_pars_fragment:"",t.toneMapping!==ts?uS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,cS("linearToOutputTexel",t.outputColorSpace),fS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),o=Cd(o),o=rg(o,t),o=og(o,t),a=Cd(a),a=rg(a,t),a=og(a,t),o=ag(o),a=ag(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,M=m+p+a,v=ng(s,s.VERTEX_SHADER,_),A=ng(s,s.FRAGMENT_SHADER,M);s.attachShader(l,v),s.attachShader(l,A),t.index0AttributeName!==void 0?s.bindAttribLocation(l,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(l,0,"position"),s.linkProgram(l);function S(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(l)||"",L=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(A)||"",U=R.trim(),k=L.trim(),B=I.trim(),F=!0,V=!0;if(s.getProgramParameter(l,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,l,v,A);else{let z=sg(s,v,"vertex"),q=sg(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(l,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+z+`
`+q)}else U!==""?je("WebGLProgram: Program Info Log:",U):(k===""||B==="")&&(V=!1);V&&(E.diagnostics={runnable:F,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:p}})}s.deleteShader(v),s.deleteShader(A),y=new qo(s,l),b=mS(s,l)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(l,rS)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oS++,this.cacheKey=e,this.usedTimes=1,this.program=l,this.vertexShader=v,this.fragmentShader=A,this}var ES=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pd(e),t.set(e,i)),i}},Pd=class{constructor(e){this.id=ES++,this.code=e,this.usedTimes=0}};function RS(n){return n===ir||n===ll||n===cl}function CS(n,e,t,i,s,r){let o=new ka,a=new Id,c=new Set,h=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function l(y,b,C,E,R,L){let I=E.fog,U=R.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=e.get(y.envMap||k,B),V=d[y.type],z=i.precision;y.precision!==null&&(z=i.getMaxPrecision(y.precision),z!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=q!==void 0?q.length:0,pe=0;U.morphAttributes.position!==void 0&&(pe=1),U.morphAttributes.normal!==void 0&&(pe=2),U.morphAttributes.color!==void 0&&(pe=3);let We,j,fe,ye;if(V){let we=ss[V];We=we.vertexShader,j=we.fragmentShader}else{We=y.vertexShader,j=y.fragmentShader;let we=a.getVertexShaderStage(y),it=a.getFragmentShaderStage(y);a.update(y,we,it),fe=we.id,ye=it.id}let Fe=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ve=R.isInstancedMesh===!0,Be=R.isBatchedMesh===!0,Q=!!y.map,de=!!y.matcap,Ie=!!F,le=Ie&&F.isPMREMTexture===!0,Le=!!y.aoMap,Ge=!!y.lightMap,ut=!!y.bumpMap&&y.wireframe===!1,qe=!!y.normalMap,Qt=!!y.displacementMap,qt=!!y.emissiveMap,gn=!!y.metalnessMap,qn=!!y.roughnessMap,Y=y.anisotropy>0,D=y.clearcoat>0,me=y.diffuseRoughness>0,xe=y.dispersion>0,be=y.retroreflectivity>0,ee=y.iridescence>0,Ye=y.sheen>0,Ae=y.transmission>0,Pe=Y&&!!y.anisotropyMap,P=D&&!!y.clearcoatMap,w=D&&!!y.clearcoatNormalMap,H=D&&!!y.clearcoatRoughnessMap,ie=me&&!!y.diffuseRoughnessMap,te=ee&&!!y.iridescenceMap,ce=ee&&!!y.iridescenceThicknessMap,ne=Ye&&!!y.sheenColorMap,J=Ye&&!!y.sheenRoughnessMap,K=!!y.specularMap,ge=!!y.specularColorMap,De=!!y.specularIntensityMap,N=Ae&&!!y.transmissionMap,$=Ae&&!!y.thicknessMap,se=!!y.gradientMap,he=!!y.alphaMap,Se=y.alphaTest>0,Me=!!y.alphaHash,Ke=!!y.extensions,re=ts;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(re=n.toneMapping);let nt=le?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ke={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:We,fragmentShader:j,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:Be,batchingColor:Be&&R._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&R.instanceColor!==null,instancingMorph:Ve&&R.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:de,envMap:Ie,envMapMode:Ie&&F.mapping,envMapPMREM:le,envMapMaxLod:le?nt.length-1:null,envMapSize:le?nt[0].width:null,aoMap:Le,lightMap:Ge,bumpMap:ut,normalMap:qe,displacementMap:Qt,emissiveMap:qt,normalMapObjectSpace:qe&&y.normalMapType===R0,normalMapTangentSpace:qe&&y.normalMapType===hl,packedNormalMap:qe&&y.normalMapType===hl&&RS(y.normalMap.format),metalnessMap:gn,roughnessMap:qn,anisotropy:Y,anisotropyMap:Pe,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:me,diffuseRoughnessMap:ie,dispersion:xe,retroreflection:be,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ye,sheenColorMap:ne,sheenRoughnessMap:J,specularMap:K,specularColorMap:ge,specularIntensityMap:De,transmission:Ae,transmissionMap:N,thicknessMap:$,gradientMap:se,opaque:y.transparent===!1&&y.blending===Wo&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:Se,alphaHash:Me,combine:y.combine,mapUv:Q&&g(y.map.channel),aoMapUv:Le&&g(y.aoMap.channel),lightMapUv:Ge&&g(y.lightMap.channel),bumpMapUv:ut&&g(y.bumpMap.channel),normalMapUv:qe&&g(y.normalMap.channel),displacementMapUv:Qt&&g(y.displacementMap.channel),emissiveMapUv:qt&&g(y.emissiveMap.channel),metalnessMapUv:gn&&g(y.metalnessMap.channel),roughnessMapUv:qn&&g(y.roughnessMap.channel),anisotropyMapUv:Pe&&g(y.anisotropyMap.channel),clearcoatMapUv:P&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(y.sheenRoughnessMap.channel),specularMapUv:K&&g(y.specularMap.channel),specularColorMapUv:ge&&g(y.specularColorMap.channel),specularIntensityMapUv:De&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:$&&g(y.thicknessMap.channel),alphaMapUv:he&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qe||Y),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Q||he),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&qe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xt,flipSided:y.side===Vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(p(b,y),m(b,y)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let b=d[y.type],C;if(b){let E=ss[b];C=H0.clone(E.uniforms)}else C=y.uniforms;return C}function M(y,b){let C=f.get(b);return C!==void 0?++C.usedTimes:(C=new AS(n,b,y,s),h.push(C),f.set(b,C)),C}function v(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),f.delete(y.cacheKey),y.destroy()}}function A(y){a.remove(y)}function S(){a.dispose()}return{getParameters:l,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:A,programs:h,dispose:S}}function IS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function PS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,l,x,p,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:g,material:l,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=g,_.material=l,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=m),e++,_}function c(d,g,l,x,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(d,g,l,x,p,m);l.transmission>0?i.push(M):l.transparent===!0?s.push(M):t.push(M)}function h(d,g,l,x,p,m){let _=a(d,g,l,x,p,m);l.transmission>0?i.unshift(_):l.transparent===!0?s.unshift(_):t.unshift(_)}function f(d,g){t.length>1&&t.sort(d||PS),i.length>1&&i.sort(g||cg),s.length>1&&s.sort(g||cg)}function u(){for(let d=e,g=n.length;d<g;d++){let l=n[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:u,sort:f}}function LS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new hg,n.set(i,[o])):s>=r.length?(o=new hg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function DS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function NS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var US=0;function FS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function OS(n){let e=new DS,t=NS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ut,o=new Ut;function a(h){let f=0,u=0,d=0,g=0,l=0,x=0,p=0,m=0,_=0,M=0,v=0,A=0,S=0,y=0,b=0,C=0;h.sort(FS);for(let R=0,L=h.length;R<L;R++){let I=h[R],U=I.color,k=I.intensity,B=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ir?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=U.r*k,u+=U.g*k,d+=U.b*k;else if(I.isSunLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[l]=q,i.sunShadowMap[l]=F;let oe=z.getViewportCount();for(let pe=0;pe<oe;pe++)i.sunShadowMatrix[x+pe]=z.getMatrix(pe),i.sunShadowCascade[x+pe]=z._cascadeData[pe];x+=oe,l++}i.sun[g]=V,g++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=V,p++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(k),V.distance=B,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[_]=V;let z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,z.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=z.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=F,y++}_++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(U).multiplyScalar(k),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=V,M++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=I.shadow.matrix,S++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(k),V.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[v]=V,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==g||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==l||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==y||E.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=p,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,E.sunLength=g,E.directionalLength=p,E.pointLength=m,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=l,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=y,E.numSpotMaps=b,i.version=US++)}function c(h,f){let u=0,d=0,g=0,l=0,x=0,p=0,m=f.matrixWorldInverse;for(let _=0,M=h.length;_<M;_++){let v=h[_];if(v.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(v.isSpotLight){let A=i.spot[l];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),l++}else if(v.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let A=i.point[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),g++}else if(v.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function ug(n){let e=new OS(n),t=[],i=[],s=[];function r(u){f.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function kS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ug(n),e.set(s,[a])):r>=o.length?(a=new ug(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var zS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BS=`uniform sampler2D shadow_pass;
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
}`,GS=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],VS=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],fg=new Ut,ul=new G,wd=new G;function HS(n,e,t){let i=new Js,s=new Xe,r=new Xe,o=new Et,a=new nh,c=new ih,h={},f=t.maxTextureSize,u={[tr]:Vn,[Vn]:tr,[Xt]:Xt},d=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:zS,fragmentShader:BS}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let l=new sn;l.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(l,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let m=this.type;this.render=function(S,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===r0&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=el);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Fr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=m!==this.type;I&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=S.length;U<k;U++){let B=S[U],F=B.shadow;if(F===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ho){if(B.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new si(s.x,s.y,{format:ir,type:Ii,minFilter:bn,magFilter:bn,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new vs(s.x,s.y,$n),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Zi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ft,F.map.depthTexture.magFilter=Ft}else B.isPointLight?(F.map=new dl(s.x),F.map.depthTexture=new Ga(s.x,Ci)):(F.map=new si(s.x,s.y),F.map.depthTexture=new vs(s.x,s.y,Ci)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Zi,this.type===el?(F.map.depthTexture.compareFunction=z?md:pd,F.map.depthTexture.minFilter=bn,F.map.depthTexture.magFilter=bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ft,F.map.depthTexture.magFilter=Ft);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,b);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let pe=0;pe<q;pe++){let We=F.getCamera(pe);if(B.isPointLight){let j=F.camera,fe=F.matrix,ye=B.distance||j.far;ye!==j.far&&(j.far=ye,j.updateProjectionMatrix()),ul.setFromMatrixPosition(B.matrixWorld),j.position.copy(ul),wd.copy(j.position),wd.add(GS[pe]),j.up.copy(VS[pe]),j.lookAt(wd),j.updateMatrixWorld(),fe.makeTranslation(-ul.x,-ul.y,-ul.z),fg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(fg,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(pe);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o)}i=F.getFrustum(pe),v(y,b,We,B,oe,this.type)}F.isPointLightShadow!==!0&&this.type===Ho&&_(F,b),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,E,R)};function _(S,y){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new si(s.x,s.y,{format:ir,type:Ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,b,d,x,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,b,g,x,null)}function M(S,y,b,C){let E=null,R=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)E=R;else if(E=b.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=E.uuid,I=y.uuid,U=h[L];U===void 0&&(U={},h[L]=U);let k=U[I];k===void 0&&(k=E.clone(),U[I]=k,y.addEventListener("dispose",A)),E=k}if(E.visible=y.visible,E.wireframe=y.wireframe,C===Ho?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=b}return E}function v(S,y,b,C,E,R){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ho)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=e.update(S),k=S.material;if(Array.isArray(k)){let B=U.groups;for(let F=0,V=B.length;F<V;F++){let z=B[F],q=k[z.materialIndex];if(q&&q.visible){let oe=M(S,q,C,R);S.onBeforeShadow(n,S,y,b,U,oe,z),n.renderBufferDirect(b,null,U,oe,S,z),S.onAfterShadow(n,S,y,b,U,oe,z)}}}else if(k.visible){let B=M(S,k,C,R);S.onBeforeShadow(n,S,y,b,U,B,null),n.renderBufferDirect(b,null,U,B,S,null),S.onAfterShadow(n,S,y,b,U,B,null)}}let I=S.children;for(let U=0,k=I.length;U<k;U++)v(I[U],y,b,C,E,R)}function A(S){S.target.removeEventListener("dispose",A);for(let b in h){let C=h[b],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function WS(n,e){function t(){let N=!1,$=new Et,se=null,he=new Et(0,0,0,0);return{setMask:function(Se){se!==Se&&!N&&(n.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){N=Se},setClear:function(Se,Me,Ke,re,nt){nt===!0&&(Se*=re,Me*=re,Ke*=re),$.set(Se,Me,Ke,re),he.equals($)===!1&&(n.clearColor(Se,Me,Ke,re),he.copy($))},reset:function(){N=!1,se=null,he.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,se=null,he=null,Se=null;return{setReversed:function(Me){if($!==Me){let Ke=e.get("EXT_clip_control");Me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),$=Me;let re=Se;Se=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(Me){Me?ae(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Me){se!==Me&&!N&&(n.depthMask(Me),se=Me)},setFunc:function(Me){if($&&(Me=k0[Me]),he!==Me){switch(Me){case zc:n.depthFunc(n.NEVER);break;case Bc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case Eo:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case Hc:n.depthFunc(n.GEQUAL);break;case Wc:n.depthFunc(n.GREATER);break;case Xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Me}},setLocked:function(Me){N=Me},setClear:function(Me){Se!==Me&&(Se=Me,$&&(Me=1-Me),n.clearDepth(Me))},reset:function(){N=!1,se=null,he=null,Se=null,$=!1}}}function s(){let N=!1,$=null,se=null,he=null,Se=null,Me=null,Ke=null,re=null,nt=null;return{setTest:function(ke){N||(ke?ae(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(ke){$!==ke&&!N&&(n.stencilMask(ke),$=ke)},setFunc:function(ke,we,it){(se!==ke||he!==we||Se!==it)&&(n.stencilFunc(ke,we,it),se=ke,he=we,Se=it)},setOp:function(ke,we,it){(Me!==ke||Ke!==we||re!==it)&&(n.stencilOp(ke,we,it),Me=ke,Ke=we,re=it)},setLocked:function(ke){N=ke},setClear:function(ke){nt!==ke&&(n.clearStencil(ke),nt=ke)},reset:function(){N=!1,$=null,se=null,he=null,Se=null,Me=null,Ke=null,re=null,nt=null}}}let r=new t,o=new i,a=new s,c={},h=new WeakMap,f={},u={},d={},g=new WeakMap,l=[],x=null,p=!1,m=null,_=null,M=null,v=null,A=null,S=null,y=null,b=new Ze(0,0,0),C=0,E=!1,R=null,L=null,I=null,U=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=V>=2);let q=null,oe={},pe=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),j=new Et().fromArray(pe),fe=new Et().fromArray(We);function ye(N,$,se,he){let Se=new Uint8Array(4),Me=n.createTexture();n.bindTexture(N,Me),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<se;Ke++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D($+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Me}let Fe={};Fe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Eo),qe(!1),Qt(Yf),ae(n.CULL_FACE),Ge(Fr);function ae(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function Ve(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function Be(N,$){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(n.bindFramebuffer(N,$),d[N]=$,!0)}function Q(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function de(N,$){let se=l,he=!1;if(N){se=g.get($),se===void 0&&(se=[],g.set($,se));let Se=N.textures;if(se.length!==Se.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ke=Se.length;Me<Ke;Me++)se[Me]=n.COLOR_ATTACHMENT0+Me;se.length=Se.length,he=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,he=!0);he&&n.drawBuffers(se)}function Ie(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let le={[Or]:n.FUNC_ADD,[a0]:n.FUNC_SUBTRACT,[l0]:n.FUNC_REVERSE_SUBTRACT};le[c0]=n.MIN,le[h0]=n.MAX;let Le={[u0]:n.ZERO,[f0]:n.ONE,[d0]:n.SRC_COLOR,[Kf]:n.SRC_ALPHA,[_0]:n.SRC_ALPHA_SATURATE,[x0]:n.DST_COLOR,[m0]:n.DST_ALPHA,[p0]:n.ONE_MINUS_SRC_COLOR,[$f]:n.ONE_MINUS_SRC_ALPHA,[y0]:n.ONE_MINUS_DST_COLOR,[g0]:n.ONE_MINUS_DST_ALPHA,[v0]:n.CONSTANT_COLOR,[b0]:n.ONE_MINUS_CONSTANT_COLOR,[S0]:n.CONSTANT_ALPHA,[M0]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,$,se,he,Se,Me,Ke,re,nt,ke){if(N===Fr){p===!0&&(Ve(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),N!==o0){if(N!==m||ke!==E){if((_!==Or||A!==Or)&&(n.blendEquation(n.FUNC_ADD),_=Or,A=Or),ke)switch(N){case Wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mt:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case Wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}M=null,v=null,S=null,y=null,b.set(0,0,0),C=0,m=N,E=ke}return}Se=Se||$,Me=Me||se,Ke=Ke||he,($!==_||Se!==A)&&(n.blendEquationSeparate(le[$],le[Se]),_=$,A=Se),(se!==M||he!==v||Me!==S||Ke!==y)&&(n.blendFuncSeparate(Le[se],Le[he],Le[Me],Le[Ke]),M=se,v=he,S=Me,y=Ke),(re.equals(b)===!1||nt!==C)&&(n.blendColor(re.r,re.g,re.b,nt),b.copy(re),C=nt),m=N,E=!1}function ut(N,$){N.side===Xt?Ve(n.CULL_FACE):ae(n.CULL_FACE);let se=N.side===Vn;$&&(se=!se),qe(se),N.blending===Wo&&N.transparent===!1?Ge(Fr):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;a.setTest(he),he&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),gn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function Qt(N){N!==i0?(ae(n.CULL_FACE),N!==L&&(N===Yf?n.cullFace(n.BACK):N===s0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),L=N}function qt(N){N!==I&&(F&&n.lineWidth(N),I=N)}function gn(N,$,se){N?(ae(n.POLYGON_OFFSET_FILL),(U!==$||k!==se)&&(U=$,k=se,o.getReversed()&&($=-$,se=-se),n.polygonOffset($,se))):Ve(n.POLYGON_OFFSET_FILL)}function qn(N){N?ae(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Y(N){N===void 0&&(N=n.TEXTURE0+B-1),q!==N&&(n.activeTexture(N),q=N)}function D(N,$,se){se===void 0&&(q===null?se=n.TEXTURE0+B-1:se=q);let he=oe[se];he===void 0&&(he={type:void 0,texture:void 0},oe[se]=he),(he.type!==N||he.texture!==$)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(N,$||Fe[N]),he.type=N,he.texture=$)}function me(){let N=oe[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function be(){try{n.compressedTexImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ee(){try{n.texSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function Ye(){try{n.texSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function ie(){try{n.texImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function te(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ce(N,$){u[N]!==$&&(n.pixelStorei(N,$),u[N]=$)}function ne(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function J(N){fe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function K(N,$){let se=h.get($);se===void 0&&(se=new WeakMap,h.set($,se));let he=se.get(N);he===void 0&&(he=n.getUniformBlockIndex($,N.name),n.uniformBlockBinding($,he,he),se.set(N,he))}function ge(N,$,se){let Se=h.get($).get(N);c[Se]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,se),c[Se]=se)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},q=null,oe={},d={},c={},g=new WeakMap,l=[],x=null,p=!1,m=null,_=null,M=null,v=null,A=null,S=null,y=null,b=new Ze(0,0,0),C=0,E=!1,R=null,L=null,I=null,U=null,k=null,j.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ve,bindFramebuffer:Be,getBoundFramebuffer:Q,drawBuffers:de,useProgram:Ie,setBlending:Ge,setMaterial:ut,setFlipSided:qe,setCullFace:Qt,setLineWidth:qt,setPolygonOffset:gn,setScissorTest:qn,activeTexture:Y,bindTexture:D,unbindTexture:me,compressedTexImage2D:xe,compressedTexImage3D:be,texImage2D:H,texImage3D:ie,pixelStorei:ce,getParameter:te,updateUBOMapping:K,uniformBlockBinding:ge,texStorage2D:P,texStorage3D:w,texSubImage2D:ee,texSubImage3D:Ye,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Pe,scissor:ne,viewport:J,reset:De}}function XS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Xe,f=new WeakMap,u=new Set,d,g=new WeakMap,l=new Set,x=new FinalizationRegistry(P=>l.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return p?new OffscreenCanvas(P,w):Co("canvas")}function _(P,w,H){let ie=1,te=Pe(P);if((te.width>H||te.height>H)&&(ie=H/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ce=Math.floor(ie*te.width),ne=Math.floor(ie*te.height);d===void 0&&(d=m(ce,ne));let J=w?m(ce,ne):d;return J.width=ce,J.height=ne,J.getContext("2d").drawImage(P,0,0,ce,ne),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ne+")."),J}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function M(P){return P.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,w,H,ie,te,ce=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne;ie&&(ne=e.get("EXT_texture_norm16"),ne||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.R16_EXT),H===n.SHORT&&ne&&(J=ne.R16_SNORM_EXT)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),w===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RG16_EXT),H===n.SHORT&&ne&&(J=ne.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGB16_EXT),H===n.SHORT&&ne&&(J=ne.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let K=ce?Ua:ct.getTransfer(te);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===_t?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ne&&(J=ne.RGBA16_EXT),H===n.SHORT&&ne&&(J=ne.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(P,w){let H;return P?w===null||w===Ci||w===kr?H=n.DEPTH24_STENCIL8:w===$n?H=n.DEPTH32F_STENCIL8:w===Xo&&(H=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===kr?H=n.DEPTH_COMPONENT24:w===$n?H=n.DEPTH_COMPONENT32F:w===Xo&&(H=n.DEPTH_COMPONENT16),H}function b(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ft&&P.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);i.get(P).__ref=w,l.add(w),x.register(P,w,w)}function E(P){let w=i.get(P).__ref;w!==void 0&&(l.delete(w),x.unregister(w))}function R(P){I(P.target)}function L(P){U(P.target)}function I(P){P.removeEventListener("dispose",R),E(P),B(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",L),E(P),V(P)}function k(){for(let P of l){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):I(w))}l.clear(),u.clear()}function B(P){let w=i.get(P);if(w.__webglInit===void 0)return;let H=P.source,ie=g.get(H);if(ie){let te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(P),Object.keys(ie).length===0&&g.delete(H)}i.remove(P)}function F(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let H=P.source,ie=g.get(H);delete ie[w.__cacheKey],o.memory.textures--}function V(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&I(H),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ce=0;ce<w.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=P.textures;for(let te=0,ce=ie.length;te<ce;te++){let ne=i.get(ie[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(ie[te])}i.remove(P)}let z=0;function q(){z=0}function oe(){return z}function pe(P){z=P}function We(){let P=z;return P>=s.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function j(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function fe(P,w){let H=i.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let ie=P.image;if(ie===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function ye(P,w){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ge(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function Fe(P,w){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ge(H,P,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function ae(P,w){let H=i.get(P);if(P.version>0&&H.__version!==P.version){ut(H,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Ve={[Pr]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},Be={[Ft]:n.NEAREST,[mh]:n.NEAREST_MIPMAP_NEAREST,[od]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[A0]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Q={[I0]:n.NEVER,[gd]:n.ALWAYS,[P0]:n.LESS,[pd]:n.LEQUAL,[L0]:n.EQUAL,[md]:n.GEQUAL,[D0]:n.GREATER,[N0]:n.NOTEQUAL};function de(P,w){let H=w.magFilter,ie=w.minFilter;if(w.type===$n&&w.format!==Zi&&w.format!==ns&&e.has("OES_texture_float_linear")===!1&&((H!==Ft||ie!==Ft&&ie!==mh)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ft,ie=ie!==Ft&&ie!==bn&&w.mipmaps.length>0?mh:Ft),n.texParameteri(P,n.TEXTURE_WRAP_S,Ve[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ve[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ve[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Be[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Be[ie]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ft||w.minFilter!==od&&w.minFilter!==Ss||w.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",R),C(w));let ie=w.source,te=g.get(ie);te===void 0&&(te={},g.set(ie,te));let ce=j(w);if(ce!==P.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[ce].usedTimes++;let ne=te[P.__cacheKey];ne!==void 0&&(te[P.__cacheKey].usedTimes--,ne.usedTimes===0&&F(w)),P.__cacheKey=ce,P.__webglTexture=te[ce].texture}return H}function le(P,w,H){return Math.floor(Math.floor(P/H)/w)}function Le(P,w,H,ie){let ce=P.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,ie,w.data);else{ce.sort((De,N)=>De.start-N.start);let ne=0;for(let De=1;De<ce.length;De++){let N=ce[ne],$=ce[De],se=N.start+N.count,he=le($.start,w.width,4),Se=le(N.start,w.width,4);$.start<=se+1&&he===Se&&le($.start+$.count-1,w.width,4)===he?N.count=Math.max(N.count,$.start+$.count-N.start):(++ne,ce[ne]=$)}ce.length=ne+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let De=0,N=ce.length;De<N;De++){let $=ce[De],se=Math.floor($.start/4),he=Math.ceil($.count/4),Se=se%w.width,Me=Math.floor(se/w.width),Ke=he,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,Se,Me,Ke,re,H,ie,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Ge(P,w,H){let ie=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=n.TEXTURE_3D);let te=Ie(P,w),ce=w.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+H);let ne=i.get(ce);if(ce.version!==ne.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=ct.getPrimaries(ct.workingColorSpace),nt=w.colorSpace===Ms?null:ct.getPrimaries(w.colorSpace),ke=w.colorSpace===Ms||re===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let K=_(w.image,!1,s.maxTextureSize);K=Ae(w,K);let ge=r.convert(w.format,w.colorSpace),De=r.convert(w.type),N=S(w.internalFormat,ge,De,w.normalized,w.colorSpace,w.isVideoTexture);de(ie,w);let $,se=w.mipmaps,he=w.isVideoTexture!==!0,Se=ne.__version===void 0||te===!0,Me=ce.dataReady,Ke=b(w,K);if(w.isDepthTexture)N=y(w.format===ns,w.type),Se&&(he?t.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,ge,De,null));else if(w.isDataTexture)if(se.length>0){he&&Se&&t.texStorage2D(n.TEXTURE_2D,Ke,N,se[0].width,se[0].height);for(let re=0,nt=se.length;re<nt;re++)$=se[re],he?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,De,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,ge,De,$.data);w.generateMipmaps=!1}else he?(Se&&t.texStorage2D(n.TEXTURE_2D,Ke,N,K.width,K.height),Me&&Le(w,K,ge,De)):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,ge,De,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,se[0].width,se[0].height,K.depth);for(let re=0,nt=se.length;re<nt;re++)if($=se[re],w.format!==Pi)if(ge!==null)if(he){if(Me)if(w.layerUpdates.size>0){let ke=Sd($.width,$.height,w.format,w.type);for(let we of w.layerUpdates){let it=$.data.subarray(we*ke/$.data.BYTES_PER_ELEMENT,(we+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,we,$.width,$.height,1,ge,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,ge,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,$.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,K.depth,ge,De,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,N,$.width,$.height,K.depth,0,ge,De,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&Se&&t.texStorage2D(n.TEXTURE_2D,Ke,N,se[0].width,se[0].height);for(let re=0,nt=se.length;re<nt;re++)$=se[re],w.format!==Pi?ge!==null?he?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,$.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,ge,De,$.data):t.texImage2D(n.TEXTURE_2D,re,N,$.width,$.height,0,ge,De,$.data)}else if(w.isDataArrayTexture)if(he){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,K.width,K.height,K.depth),Me)if(w.layerUpdates.size>0){let re=Sd(K.width,K.height,w.format,w.type);for(let nt of w.layerUpdates){let ke=K.data.subarray(nt*re/K.data.BYTES_PER_ELEMENT,(nt+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,K.width,K.height,1,ge,De,ke)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,De,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,ge,De,K.data);else if(w.isData3DTexture)he?(Se&&t.texStorage3D(n.TEXTURE_3D,Ke,N,K.width,K.height,K.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,De,K.data)):t.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,ge,De,K.data);else if(w.isFramebufferTexture){if(Se)if(he)t.texStorage2D(n.TEXTURE_2D,Ke,N,K.width,K.height);else{let re=K.width,nt=K.height;for(let ke=0;ke<Ke;ke++)t.texImage2D(n.TEXTURE_2D,ke,N,re,nt,0,ge,De,null),re>>=1,nt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),u.add(w),re.onpaint=it=>{let Jt=it.changedElements;for(let _i of u)Jt.includes(_i.image)&&(_i.needsUpdate=!0)},re.requestPaint();return}let nt;try{nt=re.getElementImageDefaultSize(K)}catch(it){if(it.name!=="InvalidStateError")throw it;re.requestPaint();return}let ke=Math.ceil(nt.width),we=Math.ceil(nt.height);if(ke===0||we===0)return;(Se||P.__width!==ke||P.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,we,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ke,P.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:ke,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&Se){let re=Pe(se[0]);t.texStorage2D(n.TEXTURE_2D,Ke,N,re.width,re.height)}for(let re=0,nt=se.length;re<nt;re++)$=se[re],he?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ge,De,$):t.texImage2D(n.TEXTURE_2D,re,N,ge,De,$);w.generateMipmaps=!1}else if(he){if(Se){let re=Pe(K);t.texStorage2D(n.TEXTURE_2D,Ke,N,re.width,re.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,De,K)}else t.texImage2D(n.TEXTURE_2D,0,N,ge,De,K);M(w)&&w.mipmapsAutoUpdate===!0&&v(ie),ne.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ut(P,w,H){if(w.image.length!==6)return;let ie=Ie(P,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let ce=i.get(te);if(te.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let ne=ct.getPrimaries(ct.workingColorSpace),J=w.colorSpace===Ms?null:ct.getPrimaries(w.colorSpace),K=w.colorSpace===Ms||ne===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,De=w.image[0]&&w.image[0].isDataTexture,N=[];for(let we=0;we<6;we++)!ge&&!De?N[we]=_(w.image[we],!0,s.maxCubemapSize):N[we]=De?w.image[we].image:w.image[we],N[we]=Ae(w,N[we]);let $=N[0],se=r.convert(w.format,w.colorSpace),he=r.convert(w.type),Se=S(w.internalFormat,se,he,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,Ke=ce.__version===void 0||ie===!0,re=te.dataReady,nt=b(w,$);de(n.TEXTURE_CUBE_MAP,w);let ke;if(w.isDepthTexture){if(Se=y(w.format===ns,w.type),Ke)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,$.width,$.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,$.width,$.height,0,se,he,null)}else if(ge){Me&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Se,$.width,$.height);for(let we=0;we<6;we++){ke=N[we].mipmaps;for(let it=0;it<ke.length;it++){let Jt=ke[it];w.format!==Pi?se!==null?Me?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,Jt.width,Jt.height,se,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,Se,Jt.width,Jt.height,0,Jt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,Jt.width,Jt.height,se,he,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,Se,Jt.width,Jt.height,0,se,he,Jt.data)}}}else{if(ke=w.mipmaps,Me&&Ke){ke.length>0&&nt++;let we=Pe(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Se,we.width,we.height)}for(let we=0;we<6;we++)if(De){Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,N[we].width,N[we].height,se,he,N[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,N[we].width,N[we].height,0,se,he,N[we].data);for(let it=0;it<ke.length;it++){let _i=ke[it].image[we].image;Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,_i.width,_i.height,se,he,_i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,Se,_i.width,_i.height,0,se,he,_i.data)}}else{Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se,he,N[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Se,se,he,N[we]);for(let it=0;it<ke.length;it++){let Jt=ke[it];Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,se,he,Jt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,Se,se,he,Jt.image[we])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ce.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function qe(P,w,H,ie,te,ce){let ne=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=S(H.internalFormat,ne,J,H.normalized,H.colorSpace),ge=i.get(w),De=i.get(H);if(De.__renderTarget=w,!ge.__hasExternalTextures){let N=Math.max(1,w.width>>ce),$=Math.max(1,w.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,K,N,$,w.depth,0,ne,J,null):t.texImage2D(te,ce,K,N,$,0,ne,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,De.__webglTexture,0,be(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,De.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(P,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=y(w.stencilBuffer,te),ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(w),ce,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(w),ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ce,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,P)}else{let ie=w.textures;for(let te=0;te<ie.length;te++){let ce=ie[te],ne=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),K=S(ce.internalFormat,ne,J,ce.normalized,ce.colorSpace);ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(w),K,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(w),K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(P,w,H){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let ce=ie?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),ie?ae(w.depthTexture,0):fe(w.depthTexture,0);let ne=te.__webglTexture,J=be(w),K=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ge=w.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zi)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ne,0);else if(w.depthTexture.format===ns)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(P){let w=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)qt(w.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],P,0):qt(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=n.createRenderbuffer(),Qt(w.__webglDepthbuffer[ie],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Qt(w.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(P,w,H){let ie=i.get(P);w!==void 0&&qe(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&gn(P)}function Y(P){let w=P.texture,H=i.get(P),ie=i.get(w);P.addEventListener("dispose",L),C(P);let te=P.textures,ce=P.isWebGLCubeRenderTarget===!0,ne=te.length>1;if(ne||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=w.version,o.memory.textures++),ce){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ne)for(let J=0,K=te.length;J<K;J++){let ge=i.get(te[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ee(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let K=te[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ge=r.convert(K.format,K.colorSpace),De=r.convert(K.type),N=S(K.internalFormat,ge,De,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),$=be(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),de(n.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)qe(H.__webglFramebuffer[J][K],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else qe(H.__webglFramebuffer[J],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let J=0,K=te.length;J<K;J++){let ge=te[J],De=i.get(ge),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,De.__webglTexture),de(N,ge),qe(H.__webglFramebuffer,P,ge,n.COLOR_ATTACHMENT0+J,N,0),M(ge)&&v(N)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),de(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)qe(H.__webglFramebuffer[K],P,w,n.COLOR_ATTACHMENT0,J,K);else qe(H.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,J,0);M(w)?v(J):w.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&gn(P)}function D(P){let w=P.textures;for(let H=0,ie=w.length;H<ie;H++){let te=w[H];if(M(te)&&te.mipmapsAutoUpdate===!0){let ce=A(P),ne=i.get(te).__webglTexture;t.bindTexture(ce,ne),v(ce),t.unbindTexture()}}}let me=[];function xe(P){if(P.samples>0){if(ee(P)===!1){let w=P.textures,H=P.width,ie=P.height,te=n.COLOR_BUFFER_BIT,ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(P),J=w.length>1;if(J)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let De=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,te,n.NEAREST),c===!0&&(me.length=0,me.push(n.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&me.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let De=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function be(P){return Math.min(s.maxSamples,P.samples)}function ee(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(P){let w=o.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Ae(P,w){let H=P.colorSpace,ie=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Na&&H!==Ms&&(ct.getTransfer(H)===_t?(ie!==Pi||te!==Kn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",H)),w}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=q,this.getTextureUnits=oe,this.setTextureUnits=pe,this.setTexture2D=fe,this.setTexture2DArray=ye,this.setTexture3D=Fe,this.setTextureCube=ae,this.rebindTextures=qn,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=ee,this.dispose=k}function qS(n,e){function t(i,s=Ms){let r,o=ct.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===ld)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===gh)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===fd)return n.RGB;if(i===Pi)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===dd)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===vh)return n.RG_INTEGER;if(i===bh)return n.RGBA_INTEGER;if(i===sl||i===rl||i===ol||i===al)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Mh||i===wh||i===Th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ah||i===Eh||i===Rh||i===Ch||i===Ih||i===ll||i===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ah||i===Eh)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ch)return r.COMPRESSED_R11_EAC;if(i===Ih)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return r.COMPRESSED_RG11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===kh||i===zh||i===Bh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qh||i===Yh||i===Zh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qh)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jh||i===Kh||i===cl||i===$h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZS=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new es({vertexShader:YS,fragmentShader:ZS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new St(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,f=null,u=null,d=null,g=null,l=null,x=typeof XRWebGLBinding<"u",p=new Ld,m={},_=t.getContextAttributes(),M=null,v=null,A=[],S=[],y=new Xe,b=null,C=null,E=new dn;E.viewport=new Et;let R=new dn;R.viewport=new Et;let L=[E,R],I=new ph,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=A[j];return fe===void 0&&(fe=new Lo,A[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=A[j];return fe===void 0&&(fe=new Lo,A[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=A[j];return fe===void 0&&(fe=new Lo,A[j]=fe),fe.getHandSpace()};function B(j){let fe=S.indexOf(j.inputSource);if(fe===-1)return;let ye=A[fe];ye!==void 0&&(ye.update(j.inputSource,j.frame,h||o),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let j=0;j<A.length;j++){let fe=S[j];fe!==null&&(S[j]=null,A[j].disconnect(fe))}U=null,k=null,p.reset();for(let j in m)delete m[j];if(e.setRenderTarget(M),g=null,d=null,u=null,s=null,v=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Fe=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?ns:Zi,Fe=_.stencil?kr:Ci);let Ve={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new si(d.textureWidth,d.textureHeight,{format:Pi,type:Kn,depthTexture:new vs(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new si(g.framebufferWidth,g.framebufferHeight,{format:Pi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(j){for(let fe=0;fe<j.removed.length;fe++){let ye=j.removed[fe],Fe=S.indexOf(ye);Fe>=0&&(S[Fe]=null,A[Fe].disconnect(ye))}for(let fe=0;fe<j.added.length;fe++){let ye=j.added[fe],Fe=S.indexOf(ye);if(Fe===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=S.length){S.push(ye),Fe=Ve;break}else if(S[Ve]===null){S[Ve]=ye,Fe=Ve;break}if(Fe===-1)break}let ae=A[Fe];ae&&ae.connect(ye)}}function z(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let fe=j.near,ye=j.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),I.near=R.near=E.near=fe,I.far=R.far=E.far=ye,(U!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,k=I.far),I.layers.mask=j.layers.mask|6,E.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Fe=j.parent,ae=I.cameras;z(I,Fe);for(let Ve=0;Ve<ae.length;Ve++)z(ae[Ve],Fe);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),q(j,I,Fe)};function q(j,fe,ye){ye===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let oe=null;function pe(j,fe){if(f=fe.getViewerPose(h||o),l=fe,f!==null){let ye=f.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let Fe=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Fe=!0);for(let Q=0;Q<ye.length;Q++){let de=ye[Q],Ie=null;if(g!==null)Ie=g.getViewport(de);else{let Le=u.getViewSubImage(d,de);Ie=Le.viewport,Q===0&&(e.setRenderTargetTextures(v,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(v))}let le=L[Q];le===void 0&&(le=new dn,le.layers.enable(Q),le.viewport=new Et,L[Q]=le),le.matrix.fromArray(de.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(de.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Q===0&&(I.matrix.copy(le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Fe===!0&&I.cameras.push(le)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Q=u.getDepthInformation(ye[0]);Q&&Q.isValid&&Q.texture&&p.init(Q,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Q=0;Q<ye.length;Q++){let de=ye[Q].camera;if(de){let Ie=m[de];Ie||(Ie=new Va,m[de]=Ie);let le=u.getCameraImage(de);Ie.sourceTexture=le}}}}for(let ye=0;ye<A.length;ye++){let Fe=S[ye],ae=A[ye];Fe!==null&&ae!==void 0&&ae.update(Fe,fe,h||o)}oe&&oe(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),l=null}let We=new dg;We.setAnimationLoop(pe),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},JS=new Ut,Mg=new Qe;Mg.set(-1,0,0,0,1,0,0,0,1);function KS(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,_d(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&g(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),l(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,M):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(JS.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function l(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $S(n,e,t,i){let s={},r={};function o(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(l(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",p));let A=M.program;i.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function c(_){let M=n.createBuffer(),v=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function h(_){let M=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let b=v[S];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)f(b[C],S,C,A);else f(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,M,v,A){if(d(_,M,v,A)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let C=0;C<y.length;C++){let E=y[C],R=x(E,!0);u(E,_.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function d(_,M,v,A){let S=_.value,y=M+"_"+v;if(Array.isArray(S)){A[y]===void 0&&(A[y]=[]);let b=A[y],C=!1;for(let E=0;E<S.length;E++)g(S[E],b,E)===!0&&(C=!0);return C}return g(S,A,y)}function g(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let A=M[v];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function l(_){let M=_.uniforms,v=0,A=16;for(let y=0,b=M.length;y<b;y++){let C=Array.isArray(M[y])?M[y]:[M[y]];for(let E=0,R=C.length;E<R;E++){let L=C[E],I=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(M[y])||Array.isArray(L.value),k=v;for(let F=0,V=I.length;F<V;F++){let z=I[F],q=x(z,U),oe=v%A,pe=oe%q.boundary,We=oe+pe;v+=pe,We!==0&&A-We<q.storage&&(v+=A-We),F===0&&(k=v),v+=q.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((v-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let S=v%A;return S>0&&(v+=A-S),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(_){let M=_.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function QS(){return is===null&&(is=new Qc(jS,16,16,ir,Ii),is.name="DFG_LUT",is.minFilter=bn,is.magFilter=bn,is.wrapS=qi,is.wrapT=qi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var ru=class{constructor(e={}){let{canvas:t=U0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Kn}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;let x=g,p=new Set([bh,vh,_h]),m=new Set([Kn,Ci,Xo,kr,xh,yh]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,y=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,L=null,I=null,U=null,k=null;this._outputColorSpace=vn;let B=0,F=0,V=null,z=-1,q=null,oe=new Et,pe=new Et,We=null,j=new Ze(0),fe=0,ye=t.width,Fe=t.height,ae=1,Ve=null,Be=null,Q=new Et(0,0,ye,Fe),de=new Et(0,0,ye,Fe),Ie=!1,le=new Js,Le=new eh,Ge=!1,ut=!1,qe=new Ut,Qt=new G,qt=new Et,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Y(){return V===null?ae:1}let D=i;function me(T,O){return t.getContext(T,O)}let xe,be,ee,Ye,Ae,Pe,P,w,H,ie,te,ce,ne,J,K,ge,De,N,$,se,he,Se,Me;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let O="webgl2";if(D=me(O,T),D===null)throw me(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Je("WebGLRenderer: "+T.message),T}function Ke(){xe=new hb(D),xe.init(),he=new qS(D,xe),be=new Qv(D,xe,e,he),ee=new WS(D,xe),be.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),I=D.createFramebuffer(),U=D.createFramebuffer(),k=D.createFramebuffer(),Ye=new db(D),Ae=new IS,Pe=new XS(D,xe,ee,Ae,be,he,Ye),P=new cb(E),w=new f1(D),Se=new $v(D,w),H=new ub(D,w,Ye,Se),ie=new mb(D,H,w,Se,Ye),N=new pb(D,be,Pe),K=new eb(Ae),te=new CS(E,P,xe,be,Se,K),ce=new KS(E,Ae),ne=new LS,J=new kS(xe),De=new Kv(E,P,ee,ie,l,c),ge=new HS(E,ie,be),Me=new $S(D,Ye,be,ee),$=new jv(D,xe,Ye),se=new fb(D,xe,Ye),Ye.programs=te.programs,E.capabilities=be,E.extensions=xe,E.properties=Ae,E.renderLists=ne,E.shadowMap=ge,E.state=ee,E.info=Ye}x!==Kn&&(C=new xb(x,t.width,t.height,a,s,r));let re=new Dd(E,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(ye,Fe,!1))},this.getSize=function(T){return T.set(ye,Fe)},this.setSize=function(T,O,Z=!0){if(re.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Fe=O,t.width=Math.floor(T*ae),t.height=Math.floor(O*ae),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ye*ae,Fe*ae).floor()},this.setDrawingBufferSize=function(T,O,Z){ye=T,Fe=O,ae=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Kn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,O,Z,W){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,O,Z,W),ee.viewport(oe.copy(Q).multiplyScalar(Y()).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,O,Z,W){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,O,Z,W),ee.scissor(pe.copy(de).multiplyScalar(Y()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(T){ee.setScissorTest(Ie=T)},this.setOpaqueSort=function(T){Ve=T},this.setTransparentSort=function(T){Be=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let W=0;if(T){let X=!1;if(V!==null){let _e=V.texture.format;X=p.has(_e)}if(X){let _e=V.texture.type,Ne=m.has(_e),ve=De.getClearColor(),Ee=De.getClearAlpha(),He=ve.r,$e=ve.g,lt=ve.b;Ne?(_[0]=He,_[1]=$e,_[2]=lt,_[3]=Ee,D.clearBufferuiv(D.COLOR,0,_)):(M[0]=He,M[1]=$e,M[2]=lt,M[3]=Ee,D.clearBufferiv(D.COLOR,0,M))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),De.dispose(),ne.dispose(),J.dispose(),Pe.dispose(),Ae.dispose(),P.dispose(),ie.dispose(),H.dispose(),Se.dispose(),Me.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",fp),re.removeEventListener("sessionend",dp),hr.stop()};function nt(T){T.preventDefault(),Fa("WebGLRenderer: Context Lost."),R=!0}function ke(){Fa("WebGLRenderer: Context Restored."),R=!1;let T=Ye.autoReset,O=ge.enabled,Z=ge.autoUpdate,W=ge.needsUpdate,X=ge.type;Ke(),Ye.autoReset=T,ge.enabled=O,ge.autoUpdate=Z,ge.needsUpdate=W,ge.type=X}function we(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){let O=T.target;O.removeEventListener("dispose",it),Jt(O)}function Jt(T){_i(T),Ae.remove(T)}function _i(T){let O=Ae.get(T).programs;O!==void 0&&(O.forEach(function(Z){te.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,W,X,_e){O===null&&(O=gn);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=Fx(T,O,Z,W,X);ee.setMaterial(W,Ne);let Ee=Z.index,He=1;if(W.wireframe===!0){if(Ee=H.getWireframeAttribute(Z),Ee===void 0)return;He=2}let $e=Z.drawRange,lt=Z.attributes.position,Oe=$e.start*He,at=($e.start+$e.count)*He;_e!==null&&(Oe=Math.max(Oe,_e.start*He),at=Math.min(at,(_e.start+_e.count)*He)),Ee!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Ee.count)):lt!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,lt.count));let Wt=at-Oe;if(Wt<0||Wt===1/0)return;Se.setup(X,W,ve,Z,Ee);let Ct,Tt=$;if(Ee!==null&&(Ct=w.get(Ee),Tt=se,Tt.setIndex(Ct)),X.isMesh)W.wireframe===!0?(ee.setLineWidth(W.wireframeLinewidth*Y()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(X.isLine){let En=W.linewidth;En===void 0&&(En=1),ee.setLineWidth(En*Y()),X.isLineSegments?Tt.setMode(D.LINES):X.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else X.isPoints?Tt.setMode(D.POINTS):X.isSprite&&Tt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let En=X._multiDrawStarts,Ue=X._multiDrawCounts,zn=X._multiDrawCount,xt=Ee?w.get(Ee).bytesPerElement:1,ur=Ae.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)ur.setValue(D,"_gl_DrawID",Rn),Tt.render(En[Rn]/xt,Ue[Rn])}else if(X.isInstancedMesh)Tt.renderInstances(Oe,Wt,X.count);else if(Z.isInstancedBufferGeometry){let En=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ue=Math.min(Z.instanceCount,En);Tt.renderInstances(Oe,Wt,Ue)}else Tt.render(Oe,Wt)};function up(T,O,Z,W){L!==null&&T.isNodeMaterial&&L.setObject(W,T),Ge===!0&&K.setState(T,Z,!1),T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=Vn,T.needsUpdate=!0,ca(T,O,W),T.side=tr,T.needsUpdate=!0,ca(T,O,W),T.side=Xt):ca(T,O,W)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),L!==null&&L.renderStart(T,O,Z),S=J.get(Z),S.init(O),b.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),ut=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,ut),Ge===!0&&K.setGlobalState(this.clippingPlanes,O),L!==null&&ge.render(S.state.shadowsArray,Z,O);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){let ve=_e[Ne];up(ve,Z,O,X),W.add(ve)}else up(_e,Z,O,X),W.add(_e)}),S=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(T,O,Z=null){let W=this.compile(T,O,Z);return new Promise(X=>{function _e(){if(W.forEach(function(Ne){let Ee=Ae.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Ne)}),W.size===0){X(T);return}setTimeout(_e,10)}xe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Fu=null;function Nx(T){Fu&&Fu(T)}function fp(){hr.stop()}function dp(){hr.start()}let hr=new dg;hr.setAnimationLoop(Nx),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(T){Fu=T,re.setAnimationLoop(T),T===null?hr.stop():hr.start()},re.addEventListener("sessionstart",fp),re.addEventListener("sessionend",dp),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(T,O);let Z=re.enabled===!0&&re.isPresenting===!0,W=C!==null&&(V===null||Z)&&C.begin(E,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,O,V),S=J.get(T,b.length),S.init(O),S.state.textureUnits=Pe.getTextureUnits(),b.push(S),qe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Le.setFromArrayCamera(O):le.setFromProjectionMatrix(qe,di,O.reversedDepth),ut=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,ut),A=ne.get(T,y.length),A.init(),y.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&Ou(Ne,O,-1/0,E.sortObjects)}Ou(T,O,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(Ve,Be),qn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,qn&&De.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&K.beginShadows();let X=S.state.shadowsArray;if(ge.render(X,T,O),Ge===!0&&K.endShadows(),(W&&C.hasRenderPass())===!1){let Ne=A.opaque,ve=A.transmissive;if(S.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(ve.length>0)for(let He=0,$e=Ee.length;He<$e;He++){let lt=Ee[He];mp(Ne,ve,T,lt)}qn&&De.render(T);for(let He=0,$e=Ee.length;He<$e;He++){let lt=Ee[He];pp(A,T,lt,lt.viewport)}}else ve.length>0&&mp(Ne,ve,T,O),qn&&De.render(T),pp(A,T,O)}V!==null&&F===0&&(Pe.updateMultisampleRenderTarget(V),Pe.updateRenderTargetMipmap(V)),W&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,O),Se.resetDefaultState(),z=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],Pe.setTextureUnits(S.state.textureUnits),Ge===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,L!==null&&L.renderEnd()};function Ou(T,O,Z,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ne=O.isArrayCamera?Le:le;if(!T.frustumCulled||T.intersectsFrustum(Ne)){W&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);let ve=ie.update(T),Ee=T.material;Ee.visible&&A.push(T,ve,Ee,Z,qt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=O.isArrayCamera?Le:le;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let ve=ie.update(T),Ee=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),qt.copy(ve.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Ee)){let He=ve.groups;for(let $e=0,lt=He.length;$e<lt;$e++){let Oe=He[$e],at=Ee[Oe.materialIndex];at&&at.visible&&A.push(T,ve,at,Z,qt.z,Oe,O)}}else Ee.visible&&A.push(T,ve,Ee,Z,qt.z,null,O)}}}let _e=T.children;for(let Ne=0,ve=_e.length;Ne<ve;Ne++)Ou(_e[Ne],O,Z,W)}function pp(T,O,Z,W){let{opaque:X,transmissive:_e,transparent:Ne}=T;S.setupLightsView(Z),Ge===!0&&K.setGlobalState(E.clippingPlanes,Z),W&&ee.viewport(oe.copy(W)),X.length>0&&Ul(X,O,Z),_e.length>0&&Ul(_e,O,Z),Ne.length>0&&Ul(Ne,O,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function mp(T,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Oe=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new si(1,1,{generateMipmaps:!0,type:Oe?Ii:Kn,minFilter:Ss,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let _e=S.state.transmissionRenderTarget[W.id],Ne=W.viewport||oe;_e.setSize(Ne.z*E.transmissionResolutionScale,Ne.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),Ee=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(_e),E.getClearColor(j),fe=E.getClearAlpha(),fe<1&&E.setClearColor(16777215,.5),E.clear(),qn&&De.render(Z);let $e=E.toneMapping;E.toneMapping=ts;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Ge===!0&&K.setGlobalState(E.clippingPlanes,W),Ul(T,Z,W),Pe.updateMultisampleRenderTarget(_e),Pe.updateRenderTargetMipmap(_e),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Wt=O.length;at<Wt;at++){let Ct=O[at],{object:Tt,geometry:En,material:Ue,group:zn}=Ct;if(Ue.side===Xt&&Tt.layers.test(W.layers)){let xt=Ue.side;Ue.side=Vn,Ue.needsUpdate=!0,gp(Tt,Z,W,En,Ue,zn),Ue.side=xt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(Pe.updateMultisampleRenderTarget(_e),Pe.updateRenderTargetMipmap(_e))}E.setRenderTarget(ve,Ee,He),E.setClearColor(j,fe),lt!==void 0&&(W.viewport=lt),E.toneMapping=$e}function Ul(T,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,_e=T.length;X<_e;X++){let Ne=T[X],{object:ve,geometry:Ee,group:He}=Ne,$e=Ne.material;$e.allowOverride===!0&&W!==null&&($e=W),ve.layers.test(Z.layers)&&gp(ve,O,Z,Ee,$e,He)}}function gp(T,O,Z,W,X,_e){L!==null&&X.isNodeMaterial&&L.setObject(T,X),T.onBeforeRender(E,O,Z,W,X,_e),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(E,O,Z,W,T,_e),X.transparent===!0&&X.side===Xt&&X.forceSinglePass===!1?(X.side=Vn,X.needsUpdate=!0,E.renderBufferDirect(Z,O,W,X,T,_e),X.side=tr,X.needsUpdate=!0,E.renderBufferDirect(Z,O,W,X,T,_e),X.side=Xt):E.renderBufferDirect(Z,O,W,X,T,_e),T.onAfterRender(E,O,Z,W,X,_e)}function xp(T){let O=0;for(let Z of T)Z.texture!==null&&O++;return O}function ca(T,O,Z){O.isScene!==!0&&(O=gn);let W=Ae.get(T),X=S.state.lights,_e=S.state.shadowsArray,Ne=X.state.version,ve=te.getParameters(T,X.state,_e,O,Z,S.state.lightProbeGridArray),Ee=te.getProgramCacheKey(ve),He=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=P.get(T.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",it),He=new Map,W.programs=He,W.programVariants=new Map);let lt=He.get(Ee);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Ne)return _p(T,ve),lt}else ve.uniforms=te.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Z,ve),T.onBeforeCompile(ve,E),lt=te.acquireProgram(ve,Ee),He.set(Ee,lt),W.uniforms=ve.uniforms;let Oe=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=K.uniform),_p(T,ve),W.needsLights=kx(T),W.lightsStateVersion=Ne,W.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=xp(S.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function Ux(T,O,Z,W,X){let _e=Ae.get(T),Ne=_e.currentProgram.id+","+W+","+X,ve=_e.programVariants.get(Ne);return ve===void 0?(ve=ca(T,O,Z),_e.programVariants.set(Ne,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=X),ve}function yp(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=qo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function _p(T,O){let Z=Ae.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Fx(T,O,Z,W,X){O.isScene!==!0&&(O=gn),Pe.resetTextureUnits();let _e=O.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ve=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ct.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=P.get(W.envMap||Ne,Ee),$e=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,lt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,Wt=!!Z.morphAttributes.color,Ct=ts;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ct=E.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,En=Tt!==void 0?Tt.length:0,Ue=Ae.get(W),zn=S.state.lights;if(Ge===!0&&(ut===!0||T!==q)){let Dt=T===q&&W.id===z;K.setState(W,T,Dt)}let xt=!1,ur=!1;W.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==zn.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==He||W.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==$e||Ue.vertexTangents!==lt||Ue.morphTargets!==Oe||Ue.morphNormals!==at||Ue.morphColors!==Wt||Ue.morphTargetsCount!==En||Ue.numLightProbeGrids!==xp(S.state.lightProbeGridArray)?xt=!0:(Ue.outputColorSpace!==ve||Ue.toneMapping!==Ct)&&(ur=!0):(xt=!0,Ue.__version=W.version);let Rn=Ue.currentProgram;(xt===!0||ur===!0)&&(Rn=ur===!0?Ux(W,O,X,ve,Ct):ca(W,O,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Rn,Ue));let Fl=!1,Ds=!1,fr=!1,ft=Rn.getUniforms(),cn=Ue.uniforms;if(ee.useProgram(Rn.program)&&(Fl=!0,Ds=!0,fr=!0),W.id!==z&&(z=W.id,Ds=!0),Fl||q!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(D,"projectionMatrix",T.projectionMatrix),ft.setValue(D,"viewMatrix",T.matrixWorldInverse);let en=ft.map.cameraPosition;en!==void 0&&en.setValue(D,Qt.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&ft.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ft.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Ds=!0,fr=!0)}if(Ue.needsLights&&(zn.state.sunShadowMap.length>0&&ft.setValue(D,"sunShadowMap",zn.state.sunShadowMap,Pe),zn.state.directionalShadowMap.length>0&&ft.setValue(D,"directionalShadowMap",zn.state.directionalShadowMap,Pe),zn.state.spotShadowMap.length>0&&ft.setValue(D,"spotShadowMap",zn.state.spotShadowMap,Pe),zn.state.pointShadowMap.length>0&&ft.setValue(D,"pointShadowMap",zn.state.pointShadowMap,Pe)),X.isSkinnedMesh){ft.setOptional(D,X,"bindMatrix"),ft.setOptional(D,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ft.setValue(D,"boneTexture",Dt.boneTexture,Pe))}X.isBatchedMesh&&(ft.setOptional(D,X,"batchingTexture"),ft.setValue(D,"batchingTexture",X._matricesTexture,Pe),ft.setOptional(D,X,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",X._indirectTexture,Pe),ft.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(D,"batchingColorTexture",X._colorsTexture,Pe));let vi=Z.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&N.update(X,Z,Rn),(Ds||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,ft.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=QS()),Ds){if(ft.setValue(D,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&Ox(cn,fr),_e&&W.fog===!0&&ce.refreshFogUniforms(cn,_e),ce.refreshMaterialUniforms(cn,W,ae,Fe,S.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Dt=v,en=0;for(let zi of S.state.lightProbeGridArray)zi.texture!==null&&(Dt.textures[en]=zi.texture,Dt.min[en]=zi.boundingBox.min,Dt.max[en]=zi.boundingBox.max,Dt.resolution[en]=zi.resolution,Dt.intensity[en]=zi.intensity,en++);for(let zi in Dt)Dt[zi].length=en;cn.probesSH.value=Dt.textures,cn.probesMin.value=Dt.min,cn.probesMax.value=Dt.max,cn.probesResolution.value=Dt.resolution,cn.probesIntensity.value=Dt.intensity}qo.upload(D,yp(Ue),cn,Pe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qo.upload(D,yp(Ue),cn,Pe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ft.setValue(D,"center",X.center),ft.setValue(D,"modelViewMatrix",X.modelViewMatrix),ft.setValue(D,"normalMatrix",X.normalMatrix),ft.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Dt=W.uniformsGroups;for(let en=0,zi=Dt.length;en<zi;en++){let bp=Dt[en];Me.update(bp,Rn),Me.bind(bp,Rn)}}return Rn}function Ox(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function kx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,O,Z){let W=Ae.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ae.get(T.texture).__webglTexture=O,Ae.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=Ae.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){V=T,B=O,F=Z;let W=null,X=!1,_e=!1;if(T){let ve=Ae.get(T);if(ve.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),oe.copy(T.viewport),pe.copy(T.scissor),We=T.scissorTest,ee.viewport(oe),ee.scissor(pe),ee.setScissorTest(We),z=-1;return}else if(ve.__webglFramebuffer===void 0)Pe.setupRenderTarget(T);else if(ve.__hasExternalTextures)Pe.rebindTextures(T,Ae.get(T.texture).__webglTexture,Ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&Ae.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let He=Ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[O])?W=He[O][Z]:W=He[O],X=!0):T.samples>0&&Pe.useMultisampledRTT(T)===!1?W=Ae.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[Z]:W=He,oe.copy(T.viewport),pe.copy(T.scissor),We=T.scissorTest}else oe.copy(Q).multiplyScalar(ae).round(),pe.copy(de).multiplyScalar(ae).round(),We=Ie;if(Z!==0&&(W=I),ee.bindFramebuffer(D.FRAMEBUFFER,W)&&ee.drawBuffers(T,W),ee.viewport(oe),ee.scissor(pe),ee.setScissorTest(We),X){let ve=Ae.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Z)}else if(_e){let ve=O;for(let Ee=0;Ee<T.textures.length;Ee++){let He=Ae.get(T.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,He.__webglTexture,Z,ve)}}else if(T!==null&&Z!==0){let ve=Ae.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Z)}z=-1};function vp(T){let O=Ae.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=be.textureFormatReadable(T.format),O.__typeReadable=be.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,W,X,_e,Ne,ve=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let He=ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);try{let $e=T.textures[ve],lt=$e.format,Oe=$e.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let at=vp($e);if(at.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-X&&D.readPixels(O,Z,W,X,he.convert(lt),he.convert(Oe),_e)}finally{ee.bindFramebuffer(D.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,W,X,_e,Ne,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-X){let He=ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);let $e=T.textures[ve],lt=$e.format,Oe=$e.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let at=vp($e);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Wt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(O,Z,W,X,he.convert(lt),he.convert(Oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(D.READ_FRAMEBUFFER,He);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await O0(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Wt),D.deleteSync(Ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(T.image.width*W),_e=Math.floor(T.image.height*W),Ne=O!==null?O.x:0,ve=O!==null?O.y:0;Pe.setTexture2D(T,0),ee.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ne,ve,X,_e),ee.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,W=null,X=0,_e=0){let Ne,ve,Ee,He,$e,lt,Oe,at,Wt,Ct=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Z!==null)Ne=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,$e=Z.min.y,lt=Z.isBox3?Z.min.z:0;else{let ft=Math.pow(2,-X);Ne=Math.floor(T.width*ft),ve=Math.floor(T.height*ft),T.isDataArrayTexture?Ee=Ct.depth:T.isData3DTexture?Ee=Math.floor(Ct.depth*ft):Ee=1,He=0,$e=0,lt=0}W!==null?(Oe=W.x,at=W.y,Wt=W.z):(Oe=0,at=0,Wt=0);let Tt=he.convert(O.format),En=he.convert(O.type),Ue;O.isData3DTexture?(Pe.setTexture3D(O,0),Ue=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Pe.setTexture2DArray(O,0),Ue=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(O,0),Ue=D.TEXTURE_2D),ee.activeTexture(D.TEXTURE0),ee.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),ee.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ee.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let zn=ee.getParameter(D.UNPACK_ROW_LENGTH),xt=ee.getParameter(D.UNPACK_IMAGE_HEIGHT),ur=ee.getParameter(D.UNPACK_SKIP_PIXELS),Rn=ee.getParameter(D.UNPACK_SKIP_ROWS),Fl=ee.getParameter(D.UNPACK_SKIP_IMAGES);ee.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),ee.pixelStorei(D.UNPACK_SKIP_PIXELS,He),ee.pixelStorei(D.UNPACK_SKIP_ROWS,$e),ee.pixelStorei(D.UNPACK_SKIP_IMAGES,lt);let Ds=T.isDataArrayTexture||T.isData3DTexture,fr=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ft=Ae.get(T),cn=Ae.get(O),vi=Ae.get(ft.__renderTarget),Dt=Ae.get(cn.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,vi.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let en=0;en<Ee;en++)Ds&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,X,lt+en),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(O).__webglTexture,_e,Wt+en)),D.blitFramebuffer(He,$e,He+Ne,$e+ve,Oe,at,Oe+Ne,at+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ae.has(T)){let ft=Ae.get(T),cn=Ae.get(O);ee.bindFramebuffer(D.READ_FRAMEBUFFER,U),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let vi=0;vi<Ee;vi++)Ds?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.__webglTexture,X,lt+vi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,X),fr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,cn.__webglTexture,_e,Wt+vi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,cn.__webglTexture,_e),X!==0?D.blitFramebuffer(He,$e,He+Ne,$e+ve,Oe,at,Oe+Ne,at+ve,D.COLOR_BUFFER_BIT,D.NEAREST):fr?D.copyTexSubImage3D(Ue,_e,Oe,at,Wt+vi,He,$e,Ne,ve):D.copyTexSubImage2D(Ue,_e,Oe,at,He,$e,Ne,ve);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fr?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ue,_e,Oe,at,Wt,Ne,ve,Ee,Tt,En,Ct.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,_e,Oe,at,Wt,Ct.width,Ct.height,Ee,Tt,Ct.data):D.texSubImage3D(Ue,_e,Oe,at,Wt,Ne,ve,Ee,Tt,En,Ct):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,Oe,at,Ne,ve,Tt,En,Ct.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,Oe,at,Ct.width,Ct.height,Tt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,_e,Oe,at,Ne,ve,Tt,En,Ct);ee.pixelStorei(D.UNPACK_ROW_LENGTH,zn),ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt),ee.pixelStorei(D.UNPACK_SKIP_PIXELS,ur),ee.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),ee.pixelStorei(D.UNPACK_SKIP_IMAGES,Fl),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Ue),ee.unbindTexture()},this.initRenderTarget=function(T){Ae.get(T).__webglFramebuffer===void 0&&Pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Pe.setTextureCube(T,0):T.isData3DTexture?Pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Pe.setTexture2DArray(T,0):Pe.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){B=0,F=0,V=null,ee.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var{sin:rs,cos:lu,PI:Jo,min:cu,max:eM,hypot:tM,atan2:nM,abs:iM}=Math,Hn={dodge:16724040,back:3538938,pop:12675327,jump:16762409,safe:4063152};function ml(n){return n.back||n.reflected||n.ball||n.hatch||n.paper?Hn.back:n.mail?n.mail==="phish"?Hn.safe:n.mail==="gold"?Hn.jump:n.mail==="urgent"?Hn.dodge:Hn.pop:n.ring||n.wave?Hn.jump:n.hp?Hn.pop:Hn.dodge}function wg(n,e){e.ribbon=n(64,256,(t,i,s)=>{let r=t.createLinearGradient(0,s,0,0);r.addColorStop(0,"#ffffffe0"),r.addColorStop(.7,"#ffffff90"),r.addColorStop(1,"#ffffff00"),t.fillStyle=r,t.fillRect(0,0,6,s),t.fillRect(i-6,0,6,s),t.globalAlpha=.34,t.fillRect(6,0,i-12,s),t.globalAlpha=.9,t.lineWidth=9,t.strokeStyle=r;for(let o=34;o<s;o+=62)t.beginPath(),t.moveTo(14,o+22),t.lineTo(i/2,o),t.lineTo(i-14,o+22),t.stroke()}),e.spot=n(256,256,t=>{t.beginPath(),t.arc(128,128,121,0,2*Jo),t.fillStyle="#ffffff5c",t.fill(),t.lineWidth=11,t.strokeStyle="#fff",t.stroke(),t.lineWidth=7;for(let i=0;i<4;i++)t.save(),t.translate(128,128),t.rotate(i*Jo/2),t.beginPath(),t.moveTo(0,-112),t.lineTo(0,-72),t.stroke(),t.restore()}),e.puddle=n(256,256,t=>{t.translate(128,128),t.fillStyle="#35bfff8c",t.strokeStyle="#d8fbffd0",t.lineWidth=6,t.beginPath();for(let i=0;i<=40;i++){let s=i*Jo/20,r=99+15*rs(s*3)+9*rs(s*5+1);t.lineTo(lu(s)*r,rs(s)*r)}t.closePath(),t.fill(),t.stroke(),t.fillStyle="#f2ffffb8";for(let i=0;i<17;i++){let s=i*2.4,r=22+i*4;t.beginPath(),t.arc(lu(s)*r,rs(s)*r,3+i%4*2,0,2*Jo),t.fill()}}),e.sheet=n(96,128,(t,i,s)=>{t.fillStyle="#fffdf0",t.fillRect(0,0,i,s),t.fillStyle="#40507a",t.fillRect(10,12,50,8);for(let r=32;r<116;r+=12)t.fillRect(10,r,r%24?74:58,4)}),e.words=n(1024,256,(t,i,s)=>{t.fillStyle="#0e1230",t.fillRect(0,0,i,s),t.font="25px Code",t.fillStyle="#fff2c4",["as I said, and I will say it again, what I said is what I meant to say about","the thing itself, which is of course the thing, and those who know what I mean","know what I mean, and the rest will get a summary, which is longer than this,","so to be brief, let us go back to the beginning, where I was about to explain","why there is nothing to explain, in nine parts, of which this is still the","first, and before anybody asks, yes, there are slides, there are always slides","and with that I would like to conclude the introduction to the introduction,"].forEach((o,a)=>t.fillText(o,6,31+a*34,i-12)),t.fillStyle="#ff3553",t.fillRect(0,0,i,7),t.fillRect(0,s-7,i,7)})}var Nd=n=>new vt({transparent:!0,depthWrite:!1,...n}),sM=()=>new St(1,1).rotateX(-Jo/2);function pl(n,e,t,i=1,s={}){let r=new tt(sM(),Nd({map:e,color:t,opacity:i,...s}));return n.add(r),r}function Tg(n){let e=new dt;return e.lanes=[],e.sync=(t,i,s)=>{let r=i.wind>0&&i.preview||[],o=[];for(let h of r)if(h.gap===void 0)o.push({a:h.a||0,w:.34,side:0});else for(let f of[-1,1]){let u=h.gap+f*1.05,d=f*6.2,g=eM(.2,iM(d-u));o.push({a:0,w:g,side:(u+d)/2,wide:!0}),f>0&&o.push({a:0,w:1.9,side:h.gap,safe:!0})}for(;e.lanes.length<o.length;)e.lanes.push(pl(e,n.ribbon,16777215,.8,{side:Xt}));let a=1-(i.wind/i.delay||0),c=i.target?tM(i.target.x-i.x,i.target.z-i.z)+3.4:9;e.lanes.forEach((h,f)=>{let u=o[f];if(h.visible=!!u,!u)return;let d=i.aim+u.a,g=(i.target?.y||0)-i.y,l=c*cu(1,.25+a*2.4),x=i.x+rs(d)*(l/2+.4)+lu(d)*u.side,p=i.z-lu(d)*(l/2+.4)+rs(d)*u.side;h.position.set(x,i.y+.06+g*cu(1,l/2/c),p),h.rotation.set(Math.atan2(g,c),-d,0,"YXZ"),h.scale.set(u.w,1,l),h.material.color.setHex(u.safe?Hn.safe:i.locked?16777215:i.enraged?16730682:16753198),h.material.opacity=u.safe?.55+.25*rs(s*9):(i.locked?.95:.4+.3*a)*(u.wide?.42:1)})},e}function Ag(n){let e=new dt,t=pl(e,n.spot,Hn.dodge,.8),i=pl(e,n.ring,16773296,1);return e.sync=(s,r)=>{let o=cu(1,s.age/s.travel);e.position.set(s.tx,s.ty+.055,s.tz),t.scale.setScalar(s.r*2),t.material.opacity=.45+.45*o+.1*rs(r*24),t.rotation.y=r*1.3,i.position.y=.02,i.scale.setScalar(s.r*2*(2.3-1.2*o)),i.material.opacity=.4+.6*o},e}function Eg(n){let e=new dt,t=new tt(new bt(1,1,.42,72,1,!0),Nd({color:Hn.jump,side:Xt,opacity:.55,blending:Mt})),i=new tt(new pi(1,.02,6,80).rotateX(Jo/2),Nd({color:16774336})),s=pl(e,n.ring,Hn.jump,.9);return e.add(t,i),e.sync=(r,o)=>{e.position.set(r.x,r.y,r.z),t.scale.set(r.r,1,r.r),t.position.y=.21,i.scale.set(r.r,1,r.r),i.position.y=.42,s.scale.setScalar(r.r*2.29),s.position.y=.035,t.material.opacity=.4+.16*rs(o*30)},e}function Rg(n,e){let t=new dt,i=new mt(.97,1.75,.07),s=i.attributes.uv;for(let a=0;a<s.count;a++)s.setX(a,(n.wall+s.getX(a))/13);let r=new tt(i,new vt({map:e.words})),o=pl(t,e.ribbon,Hn.dodge,.8);return o.scale.set(1,1,1.6),t.add(r),t.sync=(a,c)=>{t.position.set(a.x,a.y-.95,a.z),t.rotation.y=-nM(a.vx,-a.vz);let h=cu(1,a.age*5);r.scale.y=h,r.position.y=.02+.875*h+.03*rs(c*8+a.wall),o.position.set(0,.05,-.9)},t}var Ig=n=>"#"+n.toString(16).padStart(6,"0"),{sin:hu,cos:Pg,PI:oi,min:Cg,max:rM,hypot:oM}=Math;function Lg(n,e,t){let i=e.getContext("2d"),{p:s,room:r}=n,o=81/rM(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,oi*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(o,o),i.strokeStyle="#ddddee",i.lineWidth=2/o,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let a of r.terrain)i.fillStyle=a.style==="post"?"#bbcbdd":a.style==="ramp"?"#87accd":"#5c668d",i.fillRect(a.x-a.rx,a.z-a.rz,2*a.rx,2*a.rz);for(let a of[...r.pads,...r.prizes])a.wait||(i.fillStyle=a.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(a.x,a.z,5.25/o,0,2*oi),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-oi/2+s.a-t,-oi/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*hu(14*n.time))+")";for(let a of n.foes.flatMap(c=>c.zones))i.save(),i.translate(a.x,a.z),a.r?(i.beginPath(),i.arc(0,0,a.r,0,oi*2),i.fill()):(i.rotate(a.a),i.fillRect(-a.w/2,-a.d/2,a.w,a.d)),i.restore();for(let a of r.blocks)a.hp?(i.fillStyle="#adc2d3",i.fillRect(a.x-a.r,a.z-a.r,2*a.r,2*a.r)):a.drop&&(i.fillStyle=a.loot?"#51fbff":"#67ff80",i.fillRect(a.x-.21,a.z-.56,.42,1.12),i.fillRect(a.x-.56,a.z-.21,1.12,.42));for(let a of n.shots)if(!(a.gone||a.fake)){if(i.fillStyle=i.strokeStyle=a.disc?a.reflected?"#67fff5":"#ffb330":Ig(ml(a)),a.ring){i.lineWidth=5/o,i.beginPath(),i.arc(a.x,a.z,a.r,0,2*oi),i.stroke();continue}a.lob&&(i.lineWidth=3/o,i.beginPath(),i.arc(a.tx,a.tz,a.r,0,2*oi),i.stroke()),i.beginPath(),i.arc(a.x,a.z,(a.disc?7:a.mail?6:4.7)/o,0,2*oi),i.fill()}if(n.jesse){let{x:a,z:c,mark:h}=n.jesse;h&&(i.beginPath(),i.arc(h.x,h.z,h.r,0,2*oi),i.fillStyle="#f73590aa",i.fill(),i.strokeStyle="#ff98da",i.lineWidth=2/o,i.stroke()),i.save(),i.translate(a,c),i.rotate(s.a),oo(i,0,0,10.5/o),i.restore()}for(let a of n.living)i.save(),i.translate(a.x,a.z),i.rotate(s.a+oi/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/o,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore();i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/o,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function Dg(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?Cg(1,n.slow*2):n.focus?n.focus/.49:hu(n.rush/.235*oi);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,c=(.56+a*.5)*Cg(480/(.001+Math.abs(Pg((o+1)*2.4))),270/(.001+Math.abs(hu((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(c,0),t.lineTo(c+270,2+o%7),t.lineTo(c+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function Ng(n,e,t){let i=e.getContext("2d"),{p:s}=n;if(i.clearRect(0,0,512,512),!(n.result||n.introTime)){i.save(),i.translate(256,256),i.lineCap="round";for(let r of n.shots){if(r.back||r.reflected||r.fake||r.gone||r.ring||r.mail==="phish"||r.mail==="gold")continue;let o=(r.lob?r.tx:r.x)-s.x,a=(r.lob?r.tz:r.z)-s.z,c=oM(o,a);if(c>11||r.lob&&c>r.r+1.4)continue;let h=Math.atan2(hu(Math.atan2(o,-a)-s.a),Pg(Math.atan2(o,-a)-s.a));if(Math.abs(h)<t*.92||!r.homing&&!r.mail&&!r.disc&&!r.lob&&r.vx*o+r.vz*a>0)continue;let f=1-c/11,u=.05+.13*f;i.globalAlpha=.35+.65*f,i.lineWidth=6+13*f,i.strokeStyle=Ig(ml(r)),i.beginPath(),i.arc(0,0,206,h-oi/2-u,h-oi/2+u),i.stroke()}i.restore()}}function aM(n,e){for(let t of[-1,1]){let i=(e-(t>0?.072:0))/.52;if(i<0||i>=1)continue;n.save(),n.globalAlpha=.88*Math.min(1,(1-i)*2.7),n.translate(640+t*320,346+t*38+i*i*74),n.scale(1280/innerWidth,720/innerHeight);let s=Math.min(innerWidth,innerHeight)*(.075+.04*(1-i)**7);n.rotate(t*.32),oo(n,0,0,s),n.fillStyle="#ff8ac0";for(let r=0;r<3;r++)n.save(),n.translate((r-1)*s*(1+1.19*i),-s*(1.29+i*1.5+r%2*.47)),n.scale(s*.25,s*.25),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59),n.bezierCurveTo(.54,-1.56,2,-.27,0,1),n.fill(),n.restore();n.restore()}}function Ug(n,e,t){if(t.hidden=!n.denied,n.denied){let h=n.paperStamp?"\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3":"DENIED";t.textContent!==h&&(t.textContent=h,t.lang=n.paperStamp?"he":"en");let f=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*f**8)+")",t.style.opacity=Math.min(.95,3*f)}let i=n.jesse,s=i?.mode==="rest"&&i.hug&&i.t*i.duration<.6;if(e.hidden=!n.impact&&!n.stinger&&!s,e.hidden)return;let r=e.getContext("2d"),o=n.impact/.45,a=1-o;if(r.clearRect(0,0,1280,720),s&&aM(r,i.t*i.duration),n.stinger){let h=n.stinger/.49,f=n.enemyBearing-n.p.a;r.save(),r.translate(640,360),r.rotate(f-1.571),r.globalAlpha=Math.min(1,h*2.7);let u=95+24*h;r.beginPath(),r.arc(0,0,u,-.56,.56),r.lineTo(u+14,0),r.closePath(),r.fillStyle="#e70b36",r.strokeStyle="#480c24",r.lineWidth=4,r.stroke(),r.fill(),r.beginPath(),r.arc(0,0,u-9,-.36,.36),r.strokeStyle="#ff6553",r.lineWidth=4,r.stroke(),r.restore(),r.save(),r.globalAlpha=Math.min(1,2.4*h),r.textAlign="center",r.lineWidth=6,r.strokeStyle="#36061b",r.fillStyle="#ff675f",r.font="italic 38px Impactful";let d=552,g=440+36*(1-h);r.strokeText("\u2212"+n.hitScore,d,g),r.fillText("\u2212"+n.hitScore,d,g),r.restore()}if(!n.impact)return;r.save(),r.translate(640+n.thump*164,353);let c=r.createRadialGradient(0,0,10,0,0,565);c.addColorStop(0,"#fffef5"),c.addColorStop(.6,"#fee08c"),c.addColorStop(1,"#ff5f00"),r.fillStyle=c,r.globalAlpha=.5*o**9,r.fillRect(-840,-520,1680,1040);for(let h=0;h<33;h++){let f=h*2.4,u=170+Math.sin(9*h)*106+a*296;r.save(),r.rotate(f),r.globalAlpha=o*.92,r.fillStyle=h%3?"#fcf5bf":"#53f5ff",r.beginPath(),r.moveTo(u,0),r.lineTo(u+69,-13),r.lineTo(u+35,-3),r.lineTo(u+410,14),r.closePath(),r.fill(),r.restore()}for(let h=0;h<8;h++){r.save(),r.rotate(h*.79),r.globalAlpha=o**.9,r.strokeStyle="#fff6c9",r.lineWidth=2.6,r.beginPath(),r.moveTo(46,0);for(let f=1;f<8;f++){let u=49+f*69,d=Math.sin(f*4+h)*31;r.lineTo(u,d),f%2===1&&(r.lineTo(u+17,d+40),r.lineTo(u+66,d+53),r.moveTo(u,d))}r.stroke(),r.restore()}r.restore()}function Ko(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new sn;c.morphTargetsRelative=a;let h=0;for(let f=0;f<n.length;++f){let u=n[f],d=0,g=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in u.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[l].length!==n[0].morphAttributes[l].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+l+'" morph attribute.'),null;o[l]===void 0&&(o[l]=[]),o[l].push(u.morphAttributes[l]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let l;if(t)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,f),h+=l}}if(t){let f=0,u=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let l=0;l<g.count;++l)u.push(g.getX(l)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(let f in r){let u=Fg(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let g=[];for(let x=0;x<o[f].length;++x)g.push(o[f][x][d]);let l=Fg(g);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(l)}}}return c}function Fg(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let f=n[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?$n:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new nn(o,t,i),c=0;for(let h=0;h<n.length;++h){let f=n[h];if(f.isInterleavedBufferAttribute){let u=c/t;for(let d=0,g=f.count;d<g;d++)for(let l=0;l<t;l++){let x=f.getComponent(d,l);a.setComponent(d+u,l,x)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var lM=new Float64Array(1),A3=new Int32Array(lM.buffer);var{sin:mi,cos:$o,PI:Sn}=Math;function Og(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:c,ao:h,pool:f,geo:u,material:d,mesh:g,scene:l,mat:x,maps:p,machines:m,light:_,add:M,color:v,edge:A,black:S,gold:y,ivory:b,blue:C,tint:E,decal:R,slogans:L}=e,{level:I,room:U}=n,{w:k,h:B}=U,F=I===0||I===6,V=I===2,z=E(v,.21),q=E(v,.67),oe=x({map:_,color:v,...M,opacity:.76}),pe=x({map:p[n.data.emblem],alphaTest:.18});for(let Be of U.terrain){if(Be.style!=="post")continue;let{x:Q,z:de,height:Ie,rx:le}=Be;if(c(f,Q,.019,de,4.1,4.1),F){t(Q,Ie/2,de,.79*le,Ie,S,!1,.68*le);for(let Le=0;Le<12;Le++){let Ge=Le*Sn/6;t(Q+$o(Ge)*.74*le,Ie*.53,de+mi(Ge)*.74*le,.055,Ie-.68,Le%3===0?y:q,Le%3===0,.042,7)}for(let Le of[.14,.36,.69,Ie-.89,Ie-.63,Ie-.26])t(Q,Le,de,le,.21,q,!1,le*.94),t(Q,Le+.105,de,le,.035,b,!0);t(Q,Ie+.13,de,le*1.24,.56,S,!1,le*1.38),t(Q,Ie+.14,de,le*1.28,.16,v,!0),t(Q,(Ie+7.5)/2,de,.36,7.5-Ie,z)}else if(I===8){o(Q,Ie*.5,de,le*1.94,Ie,le*1.94,S);for(let Le of[-1,1]){for(let Ge=0;Ge<5;Ge++){let ut=.58+Ge*1.02;o(Q,ut,de+Le*.97*le,1.76*le,.955,.06,Ge%2?1916246:3166832),o(Q,ut+.26,de+Le*(le+.03),.68,.087,.093,q),o(Q,ut+.29,de+Le*(le+.055),.63,.036,.065,b,!0),o(Q,ut-.17,de+Le*(le+.01),.61,.23,.041,Ge===4?A:10076103);for(let qe of[0,1])o(Q,ut-.13-.08*qe,de+Le*(le+.034),qe?.27:.44,.036,.013,S)}for(let Ge of[-1,1])o(Q+Ge*.92*le,Ie*.5,de+Le*.96*le,.041,Ie-.03,.08,v,!0);R(pe,Q+Le*(le+.01),3.68,de,1.36,1.36,Le*Sn/2)}o(Q,Ie-.09,de,2*le,.13,2*le,v,!0);for(let Le=0;Le<6;Le++){let Ge=mi(Le*1.5+Q+de)*.24;o(Q,Ie+.09+Le*.173,de,1.14,.155,.85,b,!1,Ge),o(Q,Ie+.166+Le*.173,de,1.18,.024,.92,Le%2?A:q,!1,Ge)}}else if(I===4||I===7){for(let Le of[-1,1])for(let Ge of[-1,1]){let ut=Ge===1?0:Sn/2;t(Q+Le*le*.77,3.56,de+Ge*le*.77,.071,7.12,q);for(let qe=0;qe<8;qe++)o(Q+Le*mi(ut)*le*.77,.45+.88*qe,de+Le*$o(ut)*le*.77,Math.hypot(1.54*le,.89),.051,.051,qe%2?v:z,!0,ut,qe%2?.76:-.76)}if(I===4){o(Q,1.3,de,2*le,2.6,2*le,S);for(let Le of[-1,1])for(let Ge of[.66,1.86])for(let ut=0;ut<4;ut++){let qe=.58-.14*ut;i(ut===1?r:s,new bt(qe,qe,.06,24).rotateX(Sn/2),[3817819,A,1446696,5261147][ut],Q,Ge,de+Le*(le+ut*.062))}}}else{t(Q,.5*Ie,de,le,Ie,I===2?A:S,!1,le,10);for(let Le of[.21,.44,2.75,3.09,Ie-.44,Ie-.09])t(Q,Le,de,le*1.1,.17,S),t(Q,Le+.012,de,le*1.13,.054,v,!0);for(let Le of[-1,1])if(R(pe,Q,1.63,de+Le*(le+.016),le*1.46,le*1.46,Le===1?0:Sn),I===3||I===5||I===9)for(let Ge=0;Ge<11;Ge++)o(Q+Le*(le+.014),.59+Ge*.174,de,.034,.078,le*1.18,Ge%4?v:A,!0),o(Q+Le*le*.82,.59+Ge*.174,de+le*.64,.095,.081,.09,Ge%3?A:b,!0)}a(v,Q,3.17,de,2.53,.48)}let We=I===1?4.63:4.96,j=-B*.69,fe=new dt;l.add(fe),fe.position.set(0,We,j);let ye=d({color:y,emissive:8406551,flatShading:!0}),Fe=x({color:b});function ae(Be,Q,de=0,Ie=0,le=0){return g(Q,u(Be),de,Ie,le,fe)}function Ve(Be,Q,de){return ae(new pi(Be,Q,8,48),de)}if(I===0){ae(new bt(1.14,1.04,.55,16),ye,0,-.29);for(let Be of[-.55,-.07])Ve(1.11,.058,Fe).rotation.x=Sn/2;for(let Be=0;Be<10;Be++){let Q=Be*Sn/5,de=Be%2?.64:1.12;ae(new Ks(.46,de,4),ye,mi(Q)*1.134,de*.5-.12,$o(Q)*1.134).rotation.y=Q,ae(new zo(.115),Fe,mi(Q)*1.13,de-.07,$o(Q)*1.13),ae(new zo(.166),x({color:16719984}),mi(Q)*1.14,-.3,$o(Q)*1.14)}fe.rotation.x=.21}else if(I===1)ae(new bt(1.72,1.72,.14,48),ye),ae(new Qi(1.73,48),x({map:p.planet,side:Xt}),0,.079).rotation.x=-Sn/2,Ve(2.03,.031,Fe).rotation.x=Sn/2,Ve(2.24,.023,x({color:C})).rotation.x=1.29,ae(new Wa(.29,1),ye,2.04),fe.rotation.x=.47;else if(I===3||I===7){let Be=ae(new qa(1,32,16),I===3?ye:Fe);Be.scale.y=I===3?1.33:1;for(let Q=0;Q<3;Q++)Ve(1.53+Q*.23,.032,x({color:Q===1?A:v})).rotation.set(1.22,.6,Q*Sn/3)}else if(I===8){let Be=x({color:529197}),Q=x({color:v});ae(new bt(1.41,1.41,.23,48).rotateX(Sn/2),Be),Ve(1.41,.092,ye),Ve(1.56,.026,Q);for(let qe=0;qe<12;qe++){let Qt=qe*Sn/6;ae(new mt(qe%3?.063:.13,qe%3?.15:.26,.03),qe%3?Fe:Q,1.18*mi(Qt),1.18*$o(Qt),.136).rotation.z=-Qt}let de=(qe,Qt,qt,gn)=>ae(new mt(Qt,qe,.04).translate(0,qe*.5-.09,0),qt,0,0,gn),Ie=de(.81,.14,Fe,.18),le=de(1.16,.094,Q,.23),Le=de(1.39,.037,x({color:16730692}),.28);ae(new bt(.121,.121,.09,20).rotateX(Sn/2),ye,0,0,.31);let Ge=0,ut=0;m.push(qe=>{Ge+=Math.max(0,qe-ut)*(n.host.enraged?2:1),ut=qe,Q.color.set(n.host.enraged?16736399:v),Ie.rotation.z=-Sn*(9+Ge/60)/6,le.rotation.z=-Sn*Ge/30,Le.rotation.z=-Sn*Ge*2})}else Ve(1.39,.094,ye),Ve(1.58,.028,Fe),ae(new Qi(1.38,48),x({color:S})),ae(new St(2.24,2.24),pe,0,0,.05);if(a(v,0,0,0,5.84,.38,fe),m.push(Be=>{fe.position.y=We+.17*mi(Be*1.9),fe.rotation.y=I===0||I===1||I===3||I===7?Be*.61:.38*mi(Be*1.41),fe.rotation.z=.132*mi(Be*1.32)}),!V)for(let Be of[-1,1]){let Q=Be*B*.48;o(0,6.76,Q,1.85*k,.48,.67,S),o(0,6.52,Q,1.85*k,.072,.74,A,!0);for(let de=-3;de<=3;de++){let Ie=de*k*.244;t(Ie,6.23,Q,.37,.55,S,!1,.26),t(Ie,5.99,Q,.345,.097,v,!0),R(oe,Ie,5.97,Q+.33,2.74,2.74),c(f,Ie,.018,Q,5.73,4.2)}}if(I===4)for(let Be of[-1,1])for(let Q=0;Q<11;Q++){let de=Be*(2.56+Q*.52),Ie=g(x({color:Q%3===0?A:v}),u(new mt(.34,1,.22)),de,2.36,-8.6);m.push(le=>{let Le=.37+(1+mi(Q*.81+le*7))*(.46+n.host.pulse*2.52);Ie.scale.y=Le,Ie.position.y=1.4+Le/2})}if(I===5||I===3)for(let Be of[-1,1]){let Q=Be*(I===3?6.66:4.21);o(Q,5.21,0,.45,.41,B*1.8,S),o(Q,5,0,.46,.073,B*1.8,v,!0);for(let de=0;de<5;de++){let Ie=B*(de-2)*.335;t(Q,4.66,Ie,.029,.79,b);let le=new Vt(new zt({map:p[I===5?5:2],transparent:!0,depthWrite:!1}));l.add(le),e.surface.push(le.material),le.position.set(Q,3.93,Ie),le.scale.setScalar(1.07),m.push(Le=>{le.material.rotation=.14*mi(Le*2+de)})}}for(let Be of[-1,1]){let Q=Be*(k-.49);o(Q,3.97,0,.15,1.04,8,S),R(L[Be<0?0:1],Q-Be*.085,3.97,0,7.68,.92,-Be*Sn/2)}}var{PI:Li,sin:Ud,cos:cM,abs:L3,max:Fd,min:hM}=Math,uM=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["ROOM 09   /   QUICK SYNC","SLIDE 1 OF 614   /   WELCOME"],["MODEL WEIGHTS   /   DO NOT SIT","CONTEXT WINDOW   \u2191   SEA VIEW"]];function kg(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:c,data:h}=n,{w:f,h:u}=c,{color:d,base:g}=h,l=n.level,x=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45","#2fe6e0"][l],p="#5bffff",m="#fff4c4",_="#ffae30",M="#0c0c22",v=(Y,D)=>new Ze(Y).multiplyScalar(D),A=new Map,S=(Y={})=>{let D=new Za(Y);return r.push(D),D},y=S({vertexColors:!0,flatShading:!0}),b=t({vertexColors:!0});e.add(new Nr(13820415,14990335,1.41));let C=new er(16772570,2.21);C.position.set(6,13,9),e.add(C);let E=new er(d,1.64);E.position.set(-7,4,-5),e.add(E);let R=new Ur(16755298,0,5.25);e.add(R),o.push(Y=>{let D=n.p;R.position.set(D.x+Ud(D.a)*.9,D.y+.7,D.z-cM(D.a)*.9),R.intensity=Fd(0,1-10*(Y-n.shotAt))*6});let L=Y=>(r.push(Y),Y);function I(Y,D,me,xe,be,ee=e){let Ye=new tt(D,Y);return ee.add(Ye),Ye.position.set(me,xe,be),Ye}function U(Y,D,me,xe,be,ee,Ye=0){D.rotateY(Ye),D.translate(xe,be,ee);let Ae=new Ze(me),Pe=D.attributes.position,P=new nn(new Float32Array(3*Pe.count),3);for(let w=0;w<Pe.count;w++)P.setXYZ(w,Ae.r,Ae.g,Ae.b);D.setAttribute("color",P),A.has(Y)||A.set(Y,[]),A.get(Y).push(D)}function k(Y,D,me,xe,be,ee,Ye,Ae=!1,Pe=0,P=0){U(Ae?b:y,new mt(xe,be,ee).rotateZ(P),Ye,Y,D,me,Pe)}function B(Y,D,me,xe,be,ee,Ye=!1,Ae=xe,Pe=16){U(Ye?b:y,new bt(Ae,xe,be,Pe),ee,Y,D,me)}function F(Y,D,me,xe,be,ee,Ye=0){U(Y,new St(be,ee).rotateX(-Li/2),16777215,D,me,xe,Ye)}function V(Y,D,me,xe,be,ee,Ye=0){U(Y,new St(be,ee),16777215,D,me,xe,Ye)}let z={transparent:!0,depthWrite:!1,blending:Mt},q=s(128,128,Y=>{let D=Y.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#ffffffff"),D.addColorStop(.29,"#ffffff73"),D.addColorStop(.62,"#ffffff22"),D.addColorStop(1,"#ffffff00"),Y.fillStyle=D,Y.fillRect(0,0,128,128)}),oe=new Map;function pe(Y,D,me,xe,be,ee=.6,Ye=e){let Ae=Y+":"+ee;if(!oe.has(Ae)){let P=new zt({map:q,color:Y,opacity:ee,...z});r.push(P),oe.set(Ae,P)}let Pe=new Vt(oe.get(Ae));return Pe.position.set(D,me,xe),Pe.scale.setScalar(be),Ye.add(Pe),Pe}let We=t({map:q,color:d,...z,opacity:.55}),j=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),fe=t({map:q,color:p,...z,opacity:.7}),ye=s(512,512,(Y,D)=>{Y.fillStyle=M,Y.fillRect(0,0,D,D);for(let me=0;me<4;me++)for(let xe=0;xe<4;xe++){let be=me*128,ee=xe*128;Y.fillStyle=g,Y.fillRect(be+1,ee+1,126,126),Y.fillStyle=(me+xe)%2?"#b9b5fa1a":"#15123738",Y.fillRect(be+1,ee+1,126,126),Y.fillStyle="#fafaff40",Y.fillRect(be+2,ee+2,124,2),Y.fillRect(be+2,ee+2,2,124),Y.fillStyle="#00002175",Y.fillRect(be+2,ee+123,124,3);for(let Ye=0;Ye<12;Ye++)Y.fillRect(be+8+Ye*9,ee+106,5,5);Y.fillStyle=d+"60";for(let Ye of[8,116])for(let Ae of[8,116])Y.fillRect(be+Ye,ee+Ae,4,4)}});ye.wrapS=ye.wrapT=Pr,ye.anisotropy=8;let Fe=S({map:ye}),ae=s(512,256,Y=>{let D=Y.createLinearGradient(0,0,0,256);D.addColorStop(0,"#09091d"),D.addColorStop(.3,g),D.addColorStop(.75,"#131426"),D.addColorStop(1,"#000211"),Y.fillStyle=D,Y.fillRect(0,0,512,256),Y.lineWidth=6,Y.strokeStyle=M,Y.strokeRect(4,2,504,252),Y.strokeStyle=d+"72",Y.lineWidth=2,Y.strokeRect(24,38,464,184);for(let be=0;be<2;be++){let ee=be*398+30;Y.fillStyle="#000519",Y.fillRect(ee,48,55,148);for(let Ye=0;Ye<8;Ye++)Y.fillStyle="#384364",Y.fillRect(ee+2,53+Ye*18,51,8),Y.fillStyle="#73779c",Y.fillRect(ee+2,53+Ye*18,51,2)}for(let be of[102,389])for(let ee of[51,169])Y.fillStyle="#737290",Y.fillRect(be,ee,14,14);Y.fillStyle=d,Y.fillRect(29,14,451,5),Y.fillStyle=x,Y.fillRect(25,228,462,6),Y.save(),Y.translate(256,128);for(let be=0;be<4;be++)Y.rotate(Li/2),Y.fillStyle=d+"70",Y.fillRect(-64,-64,105,4);let me=i[h.emblem],xe=me.image;Y.drawImage(xe,xe.width*me.offset.x,xe.height*(1-me.offset.y-me.repeat.y),xe.width*me.repeat.x,xe.height*me.repeat.y,-52,-52,104,104),Y.restore()});ae.wrapS=Pr,ae.anisotropy=4;let Ve=S({map:ae}),Be=s(256,512,(Y,D,me)=>{Y.fillStyle="#13152a",Y.fillRect(0,0,D,me);for(let xe of[6,231]){Y.fillStyle=d,Y.fillRect(xe,0,19,me),Y.fillStyle=M;for(let be=0;be<512;be+=32)Y.fillRect(xe,be,19,9)}for(let xe=8;xe<me;xe+=32)Y.fillStyle="#343249",Y.fillRect(33,xe,190,8);for(let xe=0;xe<3;xe++)Y.strokeStyle=xe===1?"#fffdd1":d,Y.lineWidth=16,Y.beginPath(),Y.moveTo(63,xe*153+125),Y.lineTo(128,xe*153+66),Y.lineTo(193,xe*153+125),Y.stroke()});Be.anisotropy=8;let Q=t({map:Be});function de(Y){let D=s(768,110,(me,xe,be)=>{me.fillStyle="#08091b",me.fillRect(0,0,xe,be),me.fillStyle=x,me.fillRect(0,0,xe,6),me.fillRect(0,104,xe,6),me.font="67px Display",me.textAlign="center",me.fillStyle=m,me.fillText(Y,384,79,705),me.fillStyle=d;for(let ee of[7,748])me.fillRect(ee,17,13,76)});return D.anisotropy=4,t({map:D})}let Ie=uM[l].map(de);for(let Y of c.terrain){let{x:D,z:me,rx:xe,rz:be,height:ee,style:Ye}=Y,Ae=xe*2,Pe=be*2;if(F(j,D,.006,me,Ae*1.83+1.5,Pe*1.83+1.5),Ye==="post")continue;let P=new mt(Ae,ee,Pe),w=P.attributes.position,H=P.attributes.uv;for(let ne=0;ne<w.count;ne++){let J=dr(Y,D+w.getX(ne),me+w.getZ(ne));w.setY(ne,w.getY(ne)>0?Fd(.002,J):0);let K=Math.floor(ne/4);H.setX(ne,H.getX(ne)*Fd(1,Math.round((K<2?Pe:Ae)/2.48)))}P.computeVertexNormals(),U(Ve,P,16777215,D,0,me);let ie=new St(Ae+.012,Pe+.012).rotateX(-Li/2),te=ie.attributes.position,ce=ie.attributes.uv;for(let ne=0;ne<te.count;ne++){let J=ce.getX(ne),K=ce.getY(ne);te.setY(ne,dr(Y,D+te.getX(ne),me+te.getZ(ne))+.009),Ye==="deck"?ce.setXY(ne,J*Ae/4,K*Pe/4):Y.az>0?ce.setXY(ne,1-J,1-K):Y.ax&&ce.setXY(ne,K,Y.ax>0?J:1-J)}if(ie.computeVertexNormals(),U(Ye==="deck"?Fe:Q,ie,16777215,D,0,me),Ye!=="ramp"){for(let ne of[-1,1]){for(let[J,K,ge]of[[ee-.12,.14,M],[ee-.057,.054,d],[.068,.048,x]])k(D,J,me+ne*be,Ae+.045,K,.035,ge,!0),k(D+ne*xe,J,me,.035,K,Pe+.045,ge,!0);k(D,ee+.024,me+ne*(be-.108),Ae-.13,.018,.038,d,!0),k(D+ne*(xe-.108),ee+.024,me,.038,.018,Pe-.13,d,!0),Pe>7&&Math.sign(D)!==ne&&V(Ie[D<0?1:0],D+ne*(xe+.028),.68,me,4.45,.61,ne*Li/2)}Ae>=5&&me!==0&&V(Ie[me>0?1:0],D,ee*.51,me-Math.sign(me)*(be+.031),hM(Ae-.6,5.2),.64,me<0?0:Li)}}let le=s(384,384,Y=>{Y.translate(192,192);for(let[D,me,xe]of[[182,8,p],[166,15,"#187dab"],[141,4,m]])Y.beginPath(),Y.arc(0,0,D,0,2*Li),Y.lineWidth=me,Y.strokeStyle=xe,Y.stroke();for(let D=0;D<4;D++){Y.rotate(Li/2),Y.lineWidth=15,Y.strokeStyle=p;for(let me of[84,120])Y.beginPath(),Y.moveTo(-46,me-35),Y.lineTo(0,me),Y.lineTo(46,me-35),Y.stroke()}}),Le=t({map:le,alphaTest:.4}),Ge=t({color:p,...z}),ut=L(new pi(.858,.018,5,32).rotateX(Li/2));for(let{x:Y,z:D}of c.pads){B(Y,.035,D,1,.07,M),B(Y,.047,D,1.018,.028,p,!0),F(Le,Y,.076,D,1.97,1.97),F(fe,Y,.081,D,3.6,3.6);let me=I(Ge,ut,Y,.2,D);pe(p,Y,.18,D,1.97,.58),o.push(xe=>{let be=xe*1.32%1;me.position.y=.12+.46*be,me.scale.setScalar(1-.32*be),Ge.opacity=.81*(1-be)})}let qe=s(192,192,(Y,D,me)=>{Y.fillStyle=M,Y.beginPath(),Y.arc(96,96,92,0,2*Li),Y.fill(),Y.lineWidth=8,Y.strokeStyle=_,Y.stroke(),Y.fillStyle=m,Y.textAlign="center",Y.font="96px Impactful",Y.fillText("2\xD7",96,136)}),Qt=L(new Qi(.435,32)),qt=t({map:qe}),gn=L(new bt(.46,.46,.125,24).rotateX(Li/2)),qn=S({color:_,emissive:8139778,flatShading:!0});for(let Y of c.prizes){let{x:D,z:me,y:xe}=Y,be=new dt;e.add(be),be.position.set(D,0,me),I(qn,gn,0,0,0,be);for(let ee of[-1,1])I(qt,Qt,0,0,.067*ee,be).rotation.y=ee<0?Li:0;pe(_,0,0,0,2.66,.67,be),F(We,D,xe+.032,me,2.2,2.2),o.push(ee=>{be.visible=!Y.wait&&Math.hypot(D-n.host.x,me-n.host.z)>1.25,be.position.y=xe+.87+.128*Ud(ee*3.82+D),be.rotation.y=ee*2.14+D,be.rotation.z=.145*Ud(3*ee)})}Og(n,{surface:r,cylinder:B,stamp:U,painted:y,lit:b,box:k,glow:pe,flat:F,ao:j,pool:We,geo:L,material:S,mesh:I,scene:e,mat:t,maps:i,machines:o,light:q,add:z,color:d,edge:x,black:M,gold:_,ivory:m,blue:p,tint:v,decal:V,label:de,slogans:Ie});for(let[Y,D]of A){let me=L(Ko(D));I(Y,me,0,0,0);for(let xe of D)xe.dispose()}}var gl=new G;function gi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;gl.copy(e),gl[i]=0,gl.normalize();let h=.5*o/(o+a),f=1-gl.angleTo(n)/c;return Math.sign(gl[t])===1?f*h:a/(o+a)+h+h*(1-f)}var uu=class n extends mt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,h=new G,f=new G(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,l=u.length/6,x=new G,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(c.fromArray(u,m),h.copy(c),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),u[m+0]=f.x*Math.sign(c.x)+h.x*r,u[m+1]=f.y*Math.sign(c.y)+h.y*r,u[m+2]=f.z*Math.sign(c.z)+h.z*r,d[m+0]=h.x,d[m+1]=h.y,d[m+2]=h.z,Math.floor(m/l)){case 0:x.set(1,0,0),g[_+0]=gi(x,h,"z","y",r,i),g[_+1]=1-gi(x,h,"y","z",r,t);break;case 1:x.set(-1,0,0),g[_+0]=1-gi(x,h,"z","y",r,i),g[_+1]=1-gi(x,h,"y","z",r,t);break;case 2:x.set(0,1,0),g[_+0]=1-gi(x,h,"x","z",r,e),g[_+1]=gi(x,h,"z","x",r,i);break;case 3:x.set(0,-1,0),g[_+0]=1-gi(x,h,"x","z",r,e),g[_+1]=1-gi(x,h,"z","x",r,i);break;case 4:x.set(0,0,1),g[_+0]=1-gi(x,h,"x","y",r,e),g[_+1]=1-gi(x,h,"y","x",r,t);break;case 5:x.set(0,0,-1),g[_+0]=gi(x,h,"x","y",r,e),g[_+1]=1-gi(x,h,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:Wn,sin:pn,cos:du,min:os,max:Gr,exp:zg,pow:fM}=Math,It=1119012,jn=4542051,Ts=12176081,Di=593176,Wg=16738828,pu=16758315,Bg=34177,Bd=6422517,As,yl,zd,Qo,_l,Gg,Vr=0,fu=0,Vg=0,Od=0,kd=0,jo=0,xl=0;function Ni(n){let e=new dt;return n.add(e),e.userData.pieces=[[],[]],e}function ea(n,e,t,i,s,r,o=0,a=0,c=0,h=0){let f=e.index?e.toNonIndexed():e;f.rotateX(o),f.rotateY(a),f.rotateZ(c),f.translate(i,s,r);let u=new Ze(t),d=new Float32Array(f.attributes.position.count*3);for(let g=0;g<d.length;g+=3)u.toArray(d,g);f.setAttribute("color",new nn(d,3)),n.userData.pieces[h].push(f)}function ot(n,e,t,i,s,r,o,a,c=0,h=0,f=0){ea(n,c?new uu(r,o,a,1,c):new mt(r,o,a),e,t,i,s,0,0,h,f)}function yt(n,e,t,i,s,r,o,a=0,c=12){ea(n,new bt(r,r,o,c),e,t,i,s,Wn/2,0,0,a)}function Gd(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new vt({vertexColors:!0}):new Ya({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new tt(Ko(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function mu(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new Dr(t);return i.colorSpace=vn,i.magFilter=Ft,i}function Hg(n){let e=Ni(As),t=Ni(e),i=Ni(e),s=Ni(e),r=Ni(e),o=n?Bg:Wg,a=n?16766309:Bd,c=(...x)=>ot(e,...x);c(It,0,-.042,0,.138,.178,.219,.021),c(jn,0,.003,0,.141,.124,.181,.019),c(o,0,.008,.014,.148,.122,.15,.018),c(Di,0,.013,.076,.14,.112,.052,.013),c(Ts,0,.014,.094,.129,.097,.024,.012),c(It,0,.015,.1,.121,.091,.02,.011),c(Di,0,.019,.11,.108,.057,.009,.004),c(o,0,-.025,.101,.095,.01,.018,.003);for(let x of[-1,1]){let p=x*.073;c(It,p,0,-.035,.018,.085,.206,.005),c(o,p,.009,-.034,.023,.072,.186,.006),c(jn,p,.046,-.044,.017,.012,.155,.004),c(Di,p*1.16,.014,-.038,.005,.027,.113);for(let m=0;m<5;m++)c(a,p*1.198,.014,-.08+m*.021,.003,.014,.012,0,0,1);for(let m of[-.021,.053])yt(e,jn,x*.053,m,.111,.005,.005,0,6),yt(e,Di,x*.053,m,.114,.002,.002,0,6);c(It,x*.047,.074,-.036,.015,.034,.037,.004),c(a,x*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let x of[-1,1]){c(Di,x*.063,.061,-.093,.024,.015,.077,.004);for(let p=0;p<5;p++)c(pu,x*.063,.069,-.122+p*.015,.023,.003,.008,0,0,1);yt(e,Ts,x*.069,.053,.069,.012,.032,0,8),yt(e,Di,x*.069,.053,.087,.007,.006,0,6),c(jn,x*.047,.071,.026,.009,.007,.089),c(It,x*.047,.071,.042,.014,.011,.016,.002)}c(jn,0,.053,-.152,.075,.016,.14,.003);for(let x=0;x<8;x++)c(It,0,.065,-.212+.015*x,.071,.015,.009);ot(t,Di,0,.062,.005,.076,.02,.158,.005),ot(t,o,0,.074,.009,.067,.017,.129,.005);for(let x=0;x<6;x++)ot(t,It,0,.083,-.041+.016*x,.046,.004,.009);ot(t,a,0,.074,.075,.047,.007,.003,0,0,1),ot(s,It,-.076,-.065,-.014,.066,.11,.129,.012),ot(s,jn,-.083,-.051,-.014,.068,.079,.112,.008),ot(s,Di,-.09,-.049,-.014,.064,.058,.094,.006);for(let x=-1;x<=1;x++){let p=-.014+x*.03;ot(s,a,-.122,-.047,p,.01,.041,.02,.004,0,1),ot(s,Ts,-.121,-.021,p,.013,.01,.023,.003)}ot(s,o,-.088,-.093,-.014,.073,.021,.119,.004),yt(r,It,-.053,-.083,-.187,.043,.135),ea(r,new bt(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),ot(r,jn,-.094,-.115,-.16,.072,.04,.091,.009,-.48),ot(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let x=0;x<4;x++)ot(r,It,-.065,-.05,-.235+x*.025,.049,.068,.023,.01,-.2),ot(r,jn,-.083,-.04,-.235+x*.025,.016,.025,.021,.006,-.3);if(ot(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){ot(e,Bg,0,-.01,-.202,.194,.143,.22,.024),ot(e,It,0,.046,-.218,.176,.041,.176,.013);for(let x of[-1,1]){ot(e,Ts,.049*x,.058,-.216,.063,.024,.166,.006),ot(e,Di,.049*x,.071,-.216,.042,.006,.148,.003),ot(i,10897176,.05*x,.067,-.213,.029,.112,.122,.011),ot(i,16758088,.05*x,.069,-.213,.031,.097,.11,.009),ot(i,13070630,.05*x,.113,-.213,.047,.023,.129,.011),ot(i,16762474,.05*x,.116,-.213,.039,.023,.116,.009);for(let p=-2;p<=2;p++)ot(i,11752733,.05*x,.127,-.213+.018*p,.026,.004,.007);for(let p=-1;p<=1;p++){let m=p*.049;yt(r,It,x*.049,m,-.375,.026,.162);for(let _=0;_<4;_++)yt(r,16736790,x*.049,m,-.322-.022*_,.027,.01,1);yt(r,jn,x*.049,m,-.425,.032,.042),yt(r,pu,x*.049,m,-.438,.033,.011)}ot(e,Ts,x*.095,.006,-.187,.022,.106,.173,.008);for(let p=0;p<5;p++)ot(e,It,x*.105,.01,-.253+p*.029,.009,.077,.018,.004)}}else{yt(e,jn,0,0,-.165,.069,.099),yt(e,It,0,0,-.212,.075,.038),yt(e,o,0,0,-.235,.073,.022),yt(e,a,0,0,-.248,.067,.006,1);for(let x=0;x<6;x++){let p=pn(Wn*x/3)*.046,m=du(Wn*x/3)*.046;yt(i,jn,p,m,-.363,.021,.213),yt(i,It,p,m,-.338,.017,.119),yt(i,a,p,m,-.35,.018,.063,1);for(let _ of[-.27,-.306,-.393,-.458])yt(i,Ts,p,m,_,.022,.011)}for(let x of[-.28,-.42]){yt(i,It,0,0,x,.077,.042),yt(i,o,0,0,x,.078,.024);for(let p=0;p<12;p++){let m=Wn*p/6;ot(i,Di,pn(m)*.077,du(m)*.077,x,.017,.006,.026,0,-m)}}yt(i,It,0,0,-.469,.072,.024),yt(i,a,0,0,-.477,.073,.006,1)}for(let x of[e,i,s,t,r])Gd(x);let h=mu(240,112),f=new tt(new St(.094,.046),new vt({map:h}));f.position.set(0,.018,.115),e.add(f);let u=mu(256,256),d=u.image.getContext("2d");d.translate(128,128);let g=d.createRadialGradient(0,0,1,0,0,124);for(let[x,p]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])g.addColorStop(x,p);d.beginPath();for(let x=0;x<32;x++){let p=x*Wn/16,m=x%2?29+x*57%17:83+x*39%42;d.lineTo(m*du(p),m*pn(p))}d.closePath(),d.fillStyle=g,d.fill(),d.globalAlpha=.4,d.fillRect(-128,-128,256,256);let l=new Vt(new zt({map:u,depthTest:!1,depthWrite:!1,blending:Mt}));return l.position.set(0,0,-.51),e.add(l),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:h,flash:l}}function dM(){let n=Ni(As),e=Ni(n),t=Ni(n),i=Ni(n),s=Ni(n),r=4016774,o=15018821,a=16775394,c=16734838,h=(...p)=>ot(n,...p);yt(n,r,0,.012,-.21,.079,.43,0,18),yt(n,It,0,.012,-.05,.086,.12,0,18),yt(n,jn,0,.012,-.28,.085,.03,0,18),yt(n,jn,0,.012,-.355,.085,.022,0,18),ea(n,new bt(.108,.08,.075,18),It,0,.012,-.45,-Wn/2),ea(n,new bt(.111,.102,.02,18),o,0,.012,-.488,-Wn/2),yt(n,395023,0,.012,-.497,.09,.006,1,18);for(let p=0;p<8;p++){let m=p*Wn/4;yt(n,pu,.086*pn(m),.012+.086*du(m),-.28,.006,.036,0,6)}for(let p of[-1,1]){h(It,p*.079,.012,-.17,.016,.05,.19,.004);for(let m=0;m<6;m++)h(c,p*.089,.012,-.245+m*.03,.004,.022,.015,0,0,1)}h(It,0,-.05,.01,.125,.12,.2,.018),h(r,0,-.036,.02,.134,.08,.16,.014),h(Di,0,.018,.104,.122,.076,.014,.006),h(jn,0,.062,.08,.1,.014,.05,.004),ot(e,It,0,.097,-.12,.15,.014,.21,.004);for(let p=0;p<7;p++)ot(e,p%3===2?14275520:a,.002*(p%2?1:-1),.108+.0085*p,-.12+.003*(p%3-1),.13,.0068,.182);ot(e,o,0,.137,-.205,.07,.05,.02,.004);for(let p of[-1,1])ot(e,Ts,p*.021,.172,-.203,.006,.036,.006);ot(e,Ts,0,.189,-.203,.046,.006,.006);for(let p=0;p<4;p++)ot(e,5464191,-.012,.166,-.075-.028*p,.08,.001,.008);ot(i,It,-.1,-.03,-.03,.05,.09,.12,.01);for(let p=0;p<3;p++)ot(i,[2152447,16727972,16767034][p],-.127,-.03,-.065+p*.034,.006,.05,.022,0,0,1);yt(s,It,-.02,-.093,-.27,.038,.12),ea(s,new bt(.047,.058,.225,9),2630714,-.085,-.165,-.21,-.61,0,-.5);for(let p=0;p<4;p++)ot(s,It,-.04,-.07,-.318+p*.026,.075,.04,.023,.01,-.2);ot(s,r,-.075,-.115,-.235,.071,.014,.074,.004,-.4);for(let p of[n,t,i,e,s])Gd(p);let f=mu(240,112),u=new tt(new St(.098,.048),new vt({map:f}));u.position.set(0,.018,.1125),n.add(u);let d=mu(128,128),g=d.image.getContext("2d"),l=g.createRadialGradient(64,64,2,64,64,62);l.addColorStop(0,"#fff"),l.addColorStop(.3,"#fff2b8"),l.addColorStop(.6,"#ff6a2e"),l.addColorStop(1,"#ff2a4400"),g.fillStyle=l,g.fillRect(0,0,128,128);let x=new Vt(new zt({map:d,depthTest:!1,depthWrite:!1,blending:Mt}));return x.position.set(0,.012,-.56),n.add(x),{root:n,wheel:t,feed:i,slide:e,arm:s,lcd:f,flash:x}}function pM(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%e.tune.bolt===e.tune.bolt-1,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":["#5ffff0","#ffbd3e","#ff8296"][t];o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":["CC-9000","PANINI","PDF-614"][t],126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let c=0;c<10;c++)o.fillStyle=c<e.charge?a:"#263441",o.fillRect(7+23*c,91,19,13);n.lcd.needsUpdate=!0}function mM(){As=new Lr,yl=new dn(56,1,.012,4),zd=[Hg(!1),Hg(!0),dM()],As.add(new Nr(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new er(n,e);r.position.set(t,i,s),As.add(r)}Qo=new Ur(Bd,0,1.5),As.add(Qo),_l=Array.from({length:9},()=>{let n=Ni(As);return yt(n,pu,0,0,0,.006,.026,0,7),yt(n,It,0,0,.005,.0063,.006),yt(n,Ts,0,0,-.012,.0067,.004),Gd(n),n.visible=!1,n})}function Xg(n,e,t){if(e.result)return;As||mM();let i=e.time,s=os(.08,Gr(0,i-Vg)),r=e.p;if(Gg!==e){Gg=e,Vr=0,fu=0,Od=r.a,kd=r.pitch,jo=xl=0;for(let L of _l)L.visible=!1}Vg=i,yl.aspect!==t&&(yl.aspect=t,yl.updateProjectionMatrix());let o=e.gun,a=i-e.shotAt,c=i-e.swapAt;(c>.075||e.recoil)&&(Vr=o),zd.forEach((L,I)=>L.root.visible=I===Vr);let h=zd[Vr],f=os(1,t*1.1),u=e.reload/e.tune.reload,d=pn(Wn*u),g=c<.18?pn(c/.18*Wn):0,l=e.bolt>.11,x=pn(Wn*e.rush/.235),p=pn(os(Wn,a*(o?20:38)))*zg(-a*(o?8:13))*(l?1.28:1)*(o===2?1.45:1),m=pn(e.stinger/.49*Wn)*pn(e.enemyBearing-r.a),_=o===1&&a<.43?Gr(0,pn((a-.115)*10)):0,M=pn(a*32)*zg(-a*8),v=r.grounded?e.walk:0,A=e.bob,S=Gr(-1,os(1,r.vy*.12)),y=pn(e.land*Wn/.205),b=pn(r.a-Od);jo+=(Gr(-.064,os(.064,b*.48))-jo)*os(1,s*17),xl+=(Gr(-.035,os(.035,(r.pitch-kd)*.44))-xl)*os(1,s*17),kd=r.pitch,Od=r.a;let C=(e.impact/.45)**2,E=-S*.136-C*e.thump*.38-d*.81+.048*pn(A)*v+jo*1.8+M*.098-m*.34-.11*_-.24*x;h.root.scale.setScalar(.94*f),h.root.rotation.set(.082+p*(o?.27:.13)-d*.06+xl,.171+d*.36+jo,E,"YXZ"),h.root.position.set((.158+.009*pn(A)*v+jo*.52-d*.014+.03*m+.035*x)*f*os(1,t*1.12),-.185*f-.029*S-.048*y-.086*C-(1-f)*.155-.097*g-.018*d+.008*pn(2*A)*v+.003*pn(2.3*i)-xl-.049*x+.004*M-.011*_,(-.483+p*(o?.058:.031))*Gr(.82,f)),h.slide.position.z=p*.06+d*.055,h.feed.position.set(-d*.045,-fM(d,3)*.19,.016*d),h.arm.position.z=_*.092+d*.047,Vr?Vr===1?h.wheel.position.y=.061*M-d*.055:(h.slide.position.y=-d*.09-(1-e.ammo/e.cap)*.028,h.slide.rotation.z=.05*M):h.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*Wn/3,pM(h,e,Vr);let R=Gr(0,1-a/(o?.127:.086));if(Qo.intensity=R*(o?.76:.42),R&&(Qo.color.setHex(l?14032639:o?Wg:Bd),h.flash.material.color.setHex(l?16740858:16777215),h.flash.getWorldPosition(Qo.position),Qo.position.y+=.11,h.flash.material.rotation=i*21,h.flash.material.opacity=os(1,R*1.7),h.flash.scale.setScalar(f*(l?.57:o?.425:.262)*Math.sqrt(R))),h.flash.visible=R>0,fu!==e.rounds){fu=e.rounds;for(let L=0;L<(o===2?0:o?3:1);L++){let I=_l[(fu*2+L)%_l.length];I.visible=!0,I.at=i,I.v=.67+Math.random()*.4,I.side=L===1?1:-1,I.speed=.54+Math.random()*.57}}for(let L of _l)if(L.visible){let I=i-L.at;if(I>.49){L.visible=!1;continue}L.position.set((.105+L.side*L.speed*I)*f,(-.127+L.v*I-3.3*I*I)*f,(-.52+I*.38)*f),L.rotation.set(I*22,I*17+L.speed,I*13)}n.autoClear=!1,n.clearDepth(),n.render(As,yl),n.autoClear=!0}var{sin:na,cos:Vd,PI:ta,min:gu}=Math;function Hd(n,e){let t="#102b50",i="#d79028",s=e?"#007452":"#c41c28",r=n.createLinearGradient(0,0,230,480);r.addColorStop(0,"#fff9df"),r.addColorStop(.48,"#fffedc"),r.addColorStop(1,"#ffda8b"),n.fillStyle=t,n.fillRect(0,0,640,480),n.fillStyle=r,n.fillRect(8,8,624,464);for(let[o,a,c]of[[17,i,6],[26,t,3]])n.strokeStyle=a,n.lineWidth=c,n.strokeRect(o,o,640-2*o,480-2*o);n.fillStyle=t,n.fillRect(35,36,570,119),n.fillStyle="#fff8d9",n.textAlign="center",n.direction="rtl",n.font="bold 92px Hebrew, sans-serif",n.fillText("\u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",320,127,545),n.fillStyle=t,n.font="bold 46px Hebrew, sans-serif",n.fillText("\u05D1\u05E9\u05E8\u05D9",497,222),n.fillStyle=i;for(let o of[244,267,290])n.fillRect(400,o,183,7);n.save(),n.translate(201,269),n.rotate(-.24),n.fillStyle=t,n.beginPath(),n.ellipse(0,0,133,86,0,0,2*ta),n.fill(),n.fillStyle="#fff6d5",n.beginPath(),n.ellipse(0,-5,123,74,0,0,2*ta),n.fill(),n.fillStyle="#b72126",n.beginPath(),n.ellipse(-2,-6,110,60,0,0,2*ta),n.fill(),n.lineCap="round",n.lineWidth=11,n.strokeStyle="#ffb77b";for(let o of[-88,-49,-10])n.beginPath(),n.moveTo(o,-26),n.quadraticCurveTo(o+18,-21,o+30,28),n.stroke();n.lineWidth=13,n.strokeStyle="#fffde3",n.beginPath(),n.ellipse(61,-11,22,28,0,0,2*ta),n.stroke(),n.restore(),n.strokeStyle="#174a91",n.lineWidth=7,n.beginPath(),n.moveTo(112,418),n.bezierCurveTo(306,335,97,389,165,418),n.bezierCurveTo(211,437,232,349,214,404),n.lineTo(253,387),n.lineTo(235,413),n.lineTo(332,398),n.stroke(),n.save(),n.translate(477,368),n.rotate(-.16),n.fillStyle="#fff4cd",n.fillRect(-115,-51,230,102),n.lineWidth=10,n.strokeStyle=s,n.strokeRect(-115,-51,230,102),n.font="bold 77px Hebrew, sans-serif",n.fillStyle=s,n.fillText(e?"\u05DE\u05D0\u05D5\u05E9\u05E8":"\u05DB\u05E9\u05E8",0,24,208),n.restore()}function qg(n,e,t,i){let s=e.move==="papers"&&e.wind>0;if(!s&&!n.copies)return;n.copies||(n.copies=[-1,1,0].map(()=>{let o=new Vt(new zt({map:i.certificate,depthWrite:!1,transparent:!0}));return n.add(o),o.renderOrder=3,o}));let r=gu(1,t*1.55);n.copies.forEach((o,a)=>{if(o.visible=!!s,!s)return;let c=[-1,1,0][a],h=.47+r*(.19+.27*c),f=.32+.045*a,u=.13+.51*r;o.position.set(h*Vd(e.aim)+f*na(e.aim),.85+r*(.39+.065*a),h*na(e.aim)-f*Vd(e.aim)),o.material.rotation=c*r*.56+.115*na(t*13),o.scale.set(u,u*.75,1)})}function Yg(n,e){let t=new dt,i=new tt(new St(.92,.69,10,6),new vt({map:n.certificate,side:Xt})),s=new Vt(new zt({map:n.fire,color:4059135,transparent:!0,depthWrite:!1,blending:Mt})),r=new tt(new St(1.32,.83),new vt({map:e,transparent:!0,depthWrite:!1}));r.rotation.x=-ta/2,t.add(i,s,r);let o=i.geometry.attributes.position;return t.sync=(a,c)=>{t.position.set(a.x,a.y,a.z);let h=gu(1,a.age/a.travel),f=(a.copy<0?-1:1)*2*ta;i.quaternion.copy(c.quaternion),i.rotateZ((a.back?-1:1)*f*gu(1,h*1.9)+.12*na(a.age*11));let u=gu(1,.78*c.position.distanceTo(t.position));i.scale.setScalar(u),i.rotateX(.26*na(a.age*12)),i.rotateY(.34*Vd(8*a.age+a.copy)),i.material.map=a.back?n.approved:n.certificate;for(let d=0;d<o.count;d++){let g=o.getX(d),l=o.getY(d);o.setZ(d,.06*na(l*8-g*5+a.age*19)+g*g*.25)}o.needsUpdate=!0,r.position.y=.02-a.y,s.scale.setScalar((a.back?1.97:1.46)*u),s.material.opacity=.26,s.material.color.setHex(a.back?2752417:3801087)},t}var{sin:Wd,cos:Zg,PI:vl}=Math;function Es(n,e,t,i={}){let s=new tt(e,new vt({color:t,...i}));return n.add(s),s}function gM(n,e){let t=new sn,i=new nn(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=Es(n,t,6815743,{side:Xt,transparent:!0,opacity:.68,blending:Mt,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let c=a?o.trail[a-1]:o,h=o.trail[a]||c,f=c===h?o.yaw:Math.atan2(c.x-h.x,h.z-c.z),u=1-a/11,d=(e?.048:.31)*u,g=e*.386*u;i.setXYZ(a*2,c.x+Zg(f)*(g-d),c.y-.035-d*.45,c.z+Wd(f)*(g-d)),i.setXYZ(a*2+1,c.x+Zg(f)*(g+d),c.y-.035+d*.45,c.z+Wd(f)*(g+d))}i.needsUpdate=!0},r}function xM(n,e){let t=new dt,i=new dt;t.add(i);let s=Es(i,new bt(.469,.458,.09,48),1057619),r=Es(i,new bt(.479,.479,.032,48),16747308),o=[];for(let f of[-1,1]){let u=Es(i,new Qi(.459,56),16777215,{map:n.planet,side:Xt});u.position.y=.049*f,u.rotation.x=-vl/2;let d=Es(i,new pi(.463,.015,6,56),14483454);d.rotation.x=vl/2,d.position.y=.042*f,o.push(d)}let a=Es(i,new pi(.47,.016,5,14,.8),16777215);a.rotation.x=vl/2,a.position.y=.056;let c=Es(t,new St(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});c.rotation.x=-vl/2;let h=[-1,0,1].map(f=>gM(t,f));return t.sync=f=>{i.position.set(f.x,f.y,f.z),i.rotation.set(f.bank,-f.yaw+vl,.25*f.side*Wd(f.age*7),"YXZ");for(let u of i.children)(u.material.map||u===a)&&(u.rotation.z=f.side*f.age*(f.reflected?24:14));s.material.color.setHex(f.reflected?10238217:1057619),r.material.color.setHex(f.reflected?16777215:16749353);for(let u of o)u.material.color.setHex(f.reflected?16768050:10944511);c.position.set(f.x,.021,f.z);for(let u of h)u.redraw(f)},t}function yM(n){let e=new dt,t=Es(e,new mt(.041,.041,.61),16776110);t.position.z=-.29;let i=Es(e,new mt(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:Mt});i.position.z=-.37;let s=new Vt(new zt({map:n.fire,transparent:!0,depthWrite:!1,blending:Mt}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function Jg(n,e,t){return n.disc?xM(e,t):yM(e)}var{sin:Ui,cos:Kg,PI:Hr,min:_M,max:vM}=Math,xu=["michael","sean","yehuda","tal","yaron","yariv","amir"];function $g(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let c=i["case"+n.level],h=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),f=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),u=v=>(s.push(v),v),d=u(new St(1,1).rotateX(-Hr/2)),g=u(new mt(1,.028,1)),l=[16744514,5439481].map(v=>t({color:v}));function x(v,A,S,y,b,C){let E=new tt(A,S);return v.add(E),E.position.set(y,b,C),E}let p=u(new mt),m=[];for(let v of[.55,.41,1,.32,.94,.77])for(let A of[1,1,.67,.67])m.push(v*A,v*A,v*A);p.setAttribute("color",new pt(m,3));let _=r(256,256,v=>{v.strokeStyle="#130a1c",v.lineWidth=7;for(let A=0;A<8;A++){v.beginPath(),v.moveTo(136,124);for(let S=1;S<=6;S++){let y=A*.785+Ui(A+S*3.8)*.16;v.lineTo(136+34*S*Kg(y),124+34*S*Ui(y))}v.stroke()}});for(let v of n.room.blocks){let A=new dt,S=v.r*2;e.add(A),A.position.set(v.x,0,v.z);let y=t({map:c,vertexColors:!0});x(A,p,y,0,v.height*.5,0).scale.set(S,v.height,S);let b=x(A,p,t({map:_,transparent:!0,depthWrite:!1}),0,v.height*.5,0);b.scale.set(S+.005,v.height+.006,S+.005),x(A,g,l[v.loot],0,.054,0).scale.set(S+.03,1,S+.03),x(A,d,h,0,.009,0).scale.setScalar(S*2.18),x(A,d,f,0,.012,0).scale.setScalar(S*2.54);let C=x(A,d,t({map:i.fire,color:l[v.loot].color,transparent:!0,depthWrite:!1,blending:Mt,opacity:.45}),0,.019,0);C.scale.set(S*1.75,1,S*2.2),o.push(E=>{A.visible=v.hp>0,A.visible&&(y.color.setRGB(1+v.flash*24,1+v.flash*17,1+v.flash*13),C.material.opacity=.28+.1*Ui(E*4+v.x)+v.flash,A.rotation.z=v.flash*.14*Ui(E*85),b.visible=v.hp===1)})}if([0,4,6,7,9].includes(n.level)){let v=r(8,64,S=>{let y=S.createLinearGradient(0,0,0,64);y.addColorStop(0,"#ffffff"),y.addColorStop(.32,"#ffffff66"),y.addColorStop(1,"#ffffff00"),S.fillStyle=y,S.fillRect(0,0,8,64)}),A=u(new bt(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let S of[-1,1]){let y=x(e,A,t({map:v,color:n.data.color,transparent:!0,depthWrite:!1,blending:Mt}),S*n.room.w*.49,5.79,-n.room.h*.34);o.push(b=>{y.rotation.z=-S*(.39+Ui(b*.97)*.33),y.rotation.x=-.12*Ui(b*.84),y.material.opacity=.157+n.host.pulse*.68})}}}function jg(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*Hr/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(Kg(o)*a,Ui(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,Hr*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()})}function Qg(n,e,t){e.meeting=n(256,256,i=>{i.translate(128,128),i.rotate(-.15),i.fillStyle="#141029",i.fillRect(-105,-95,210,190),i.fillStyle="#fff0ba",i.fillRect(-99,-88,198,176),i.fillStyle="#ee2e41",i.fillRect(-99,-88,198,57),i.textAlign="center",i.fillStyle="#fff",i.font="40px Display",i.fillText("DAILY",0,-46),i.fillStyle="#1a1238",i.font="80px Impactful",i.fillText("5 MIN",0,61,178);for(let s of[-68,68])i.fillRect(s,-108,14,32)}),e.envelope=n(256,256,i=>{let s=(r,o,a,c,h)=>{i.fillStyle=r,i.fillRect(o,a,c,h)};s("#101633",10,51,236,166),s("#74c8e1",20,61,216,146),i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#243868",i.beginPath(),i.moveTo(19,203),i.lineTo(128,113),i.lineTo(237,203),i.stroke(),i.beginPath(),i.moveTo(18,60),i.lineTo(128,151),i.lineTo(238,60),i.closePath(),i.fillStyle="#fff8d9",i.fill(),i.stroke(),i.beginPath(),i.arc(200,62,47,0,2*Hr),i.fillStyle="#ff304d",i.fill(),i.strokeStyle="#fff8d9",i.lineWidth=6,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.font="47px Impactful",i.fillText("99+",200,80,73)}),e["case"+t]=n(384,384,i=>{let s=(r,o,a,c,h)=>{i.fillStyle=r,i.fillRect(o,a,c,h)};s("#050d1d",0,0,384,384),s("#396584",6,6,372,372),s("#0e2038",14,14,356,356),s("#264463",24,24,336,336);for(let r=25;r<360;r+=8)s("#305072",24,r,336,2);for(let r of[8,334])for(let o of[8,334])s("#0a1025",r,o,42,42),s("#7ea6be",r+4,o+4,34,34),s("#1d2a44",r+13,o+13,16,16);for(let r of[30,342])s("#42eedc",r,70,12,243);for(let r of[30,342])s("#a5ccdc",72,r,240,9);s("#061129",59,58,266,268),s("#15233d",64,64,256,254),i.drawImage(e.envelope.image,84,62,216,216),i.fillStyle="#9ffff2",i.textAlign="center",i.font="53px Impactful",i.fillText("INBOX",192,304)})}function ex(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}function tx(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?Ui(Hr*n.rush/.49):0,a=r&&!s?i===3&&n.wind?vM(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,c=s?.029*Math.abs(Ui(n.stride*2*Hr)):.014*(1+Ui(t*4.9)),h=n.wind?-.038*Ui(Hr*e):n.strike*.14-n.hit*.31;return{up:c+a+o*.13,tilt:(s?-n.dir*.046*_M(1,n.speed/3):0)+n.hit*.62*n.turn,scale:h}}var{sin:ia,PI:nx}=Math;function yu(n,e,t,i,s){let r=new tt(new mt(e,t,i),new vt({color:s,transparent:!0,depthWrite:!1,blending:Mt}));return n.add(r),r}function ix(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=yu(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=yu(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=yu(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="replyAll"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:e.id==="replyAll"?"envelope":"meeting";n.holo=new Vt(new zt({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function sx(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*ia(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*ia(i*nx*4),e.laser.position.set(e.scanner.position.x,.62+.57*ia(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*ia(r*12),e.holo.material.rotation=.15*ia(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new tt(new Xa(.941,1,44),new vt({color:16772769,transparent:!0,depthWrite:!1,side:Xt})),e.clock.rotation.x=-nx/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function rx(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function ox(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&s.move!=="papers"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=yu(e,.017,.017,1,16724002),e.source=new Vt(new zt({map:i.fire,blending:Mt,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),c=s.target.x-s.x-o,h=s.target.z-s.z-a;e.ray.position.set(o+.435*c,.99,a+.435*h),e.ray.scale.z=.87*Math.hypot(c,h),e.ray.rotation.y=Math.atan2(c,h),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*ia(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{min:Pt,max:as,cos:an,sin:ze,floor:Lt,PI:Ht}=Math,bl=16777215,bM=new Ka,Re={},Bt=new Map,_u=new Map,Xd=[],sr=[],Yt,Wr,Ot,Tl=[],wl=[],ax=[],sa,ra,Sl,SM=n=>"assets/"+n+".webp";function qd(n){return n.colorSpace=vn,n.magFilter=bn,n.minFilter=Ss,n.anisotropy=2,n.needsUpdate=!0,n}function $t(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=qd(new Dr(i));return ax.push(s),s}function Xn(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),qd(r)}async function MM(n){for(let e=0;e<3;e++)try{return await bM.loadAsync(SM(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var lx=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E","F"].map(n=>"recoil"+n),...xu.map(n=>"act-"+n),...Si,"jesse",...[...Si,"jesse","amir"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","arena3","case9","shots","side0","side1","side2","room09","loot"].map(async n=>{let e=qd(await MM(n));if(Si.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)Re[n+t]=Xn(e,t%3/3+.001,Lt(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)Re[n+t]=Xn(e,t%3/3+.001,Lt(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){Re.gagArt=e.image;for(let t=0;t<9;t++)Re["gag"+t]=Xn(e,t%3/3+.002,Lt(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="shots")for(let t=0;t<16;t++)Re["s"+t]=Xn(e,t%4*.25+.002,Lt(t/4)*.25+.002,.246,.246);else if(n==="arena3")Re.vista9=Xn(e,.002,.004,.996,.49),Re.wing9=Xn(e,.002,.506,.996,.488);else if(n==="cases")for(let t=0;t<9;t++)Re["case"+t]=Xn(e,t%3/3+.001,Lt(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=Lt(t/4)*.5+.001;Re[n+t]=Xn(e,i,s,.248,.498),Re[n+t+"L"]=Xn(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)Re["wall"+(9+t)]=Xn(e,t%3/3+.004,Lt(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="room09")Re.conference=Xn(e,.002,.006,.996,.488),Re.skyline=Xn(e,.002,.506,.996,.488);else if(n==="loot")for(let t=0;t<16;t++)Re[t]=Xn(e,t%4*.25+.002,Lt(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)Re["vista"+(+n.slice(-1)*3+t)]=Xn(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)Re["wing"+(+n.slice(-1)*3+t)]=Xn(e,.002,t/3+.008,.996,1/3-.016);else Re[n]=e})).then(()=>!0).catch(()=>!1);function mn(n){let e=new vt(n);return wl.push(e),e}function Ml(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),sa.has(n)||sa.set(n,[]),sa.get(n).push(e)}function wM(n,e,t,i,s,r,o){Ml(n,new St(s,r),e,t,i,o)}function cx(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:Pt(t,4.36),age:as(0,t-s),activated:t>=s?1:-1};n.save(),jp(n,r,Re.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][Lt(t*4)%8]:$p(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][Pt(9,Lt((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][Pt(9,Lt((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let c=e==="daniel"?-8:e==="yariv"?0:-27,h=0;if(xu.includes(e)&&t>1.07){a="act-"+e;let x=[0,0,1,1,2,1,2,2,3,3,3,3],p=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?x[Pt(11,Lt((t-1.07)*8))]:p[Pt(25,Lt(r.age*8))],(e==="michael"||e==="yaron")&&(h=39*as(0,ze((t-s+.13)*5.2)),c+=h*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=Lt(t*13)%8,c=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][Pt(5,Lt((1-i)*6))],h=39*ze(Ht*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let x=0;x<3;x++)n.fillText("\u2665",57+x*92,106+19*ze(8*i+x)-73*(1-i))}}let f=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,u=Re[a+o].image,d=u.width/f,g=u.height/2,l=e==="jesse"?338:e==="daniel"?345:e==="yariv"?354:378;n.imageSmoothingEnabled=!1,n.drawImage(u,o%f*d,Lt(o/f)*g,d,g,c,417-l-h-Xr(ze(t*(e==="jesse"?7:5)))*6,l,l),n.restore()}function TM(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=mn({color:t}),c=mn({color:592664}),h=mn({color:16775124}),f=mn({color:i}),u=mn({color:new Ze(t).multiplyScalar(.34)}),d=mn({color:3224650}),g=mn({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551,16742940][s]}),l=s===7?Re.conference:Re["vista"+s],x=$t(2048,2048,(R,L)=>{let I=L/2;R.fillStyle=i,R.fillRect(0,0,L,L);let U=R.createRadialGradient(I,I,60,I,I,994);U.addColorStop(0,"#00001582"),U.addColorStop(.69,"#09081938"),U.addColorStop(.91,"#01061e84"),U.addColorStop(1,"#000011ee"),R.fillStyle=U,R.fillRect(0,0,L,L);let k=[0,2,6,7].includes(s);for(let V=0;V<L;V+=k?48:192)for(let z=k?V/48%3*128-384:0;z<L;z+=k?384:192){let q=k?48:192,oe=k?384:192;if(R.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",R.fillRect(z,V,oe,q),R.strokeStyle="#09081dba",R.lineWidth=3,R.strokeRect(z,V,oe,q),R.lineWidth=1,R.strokeStyle=t+"40",R.strokeRect(z+3,V+3,oe-6,q-6),!k)for(let pe of[8,184])for(let We of[8,184])R.fillStyle="#060817b0",R.fillRect(z+pe,V+We,5,5)}for(let V=0;V<51e3;V++)R.fillStyle=V%2?"#fffff408":"#00001714",R.fillRect(Math.random()*L,Math.random()*L,k?52:3,2);R.translate(I,I);for(let V=0;V<4;V++){R.rotate(Ht/2),R.save(),R.beginPath(),R.moveTo(-I,-I),R.lineTo(I,-I),R.lineTo(0,0),R.closePath(),R.clip();let z=l.image;R.globalAlpha=.17,R.drawImage(z,0,(1-l.offset.y-l.repeat.y)*z.height,z.width,l.repeat.y*z.height,-I,-90,L,-I+90),R.restore();for(let q of n.room.terrain){if(V||q.style!=="post")continue;let oe=q.x*I/n.room.w,pe=q.z*I/n.room.h,We=R.createRadialGradient(pe,-oe,0,pe,-oe,300);We.addColorStop(0,t+"85"),We.addColorStop(.32,t+"2a"),We.addColorStop(1,t+"00"),R.fillStyle=We,R.fillRect(pe-300,-oe-300,600,600)}for(let[q,oe]of[[655,5],[670,2],[729,9]])R.fillStyle=t+"b0",R.fillRect(-q,-q,2*q,oe);R.fillStyle=t+"80";for(let q=-590;q<620;q+=41)R.fillRect(q,-704,23,7);R.font="35px Code",R.fillStyle="#fff5ce8c",R.textAlign="center",R.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){R.fillStyle=s?"#68132dbc":"#400c61c4",R.fillRect(-198,-L,396,2*L);for(let V of[-1,1])R.fillStyle=t+"9b",R.fillRect(V*188,-L,4,2*L),R.fillRect(V*180,-L,2,2*L)}s===8&&(R.strokeStyle="#f5dfff95",R.lineWidth=5,R.strokeRect(-533,-582,1066,1164),R.fillRect(-2,-582,4,1164));for(let[V,z,q]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])R.globalAlpha=z,R.strokeStyle=t,R.lineWidth=q,R.setLineDash(V===405?[4,35.76]:[]),R.beginPath(),R.arc(0,0,V,0,2*Ht),R.stroke();let B=Re[r],F=B.image;R.globalAlpha=.43,R.drawImage(F,F.width*B.offset.x,F.height*(1-B.offset.y-B.repeat.y),F.width*B.repeat.x,F.height*B.repeat.y,-148,-148,296,296)});x.anisotropy=8;let p=mn({map:x});Ml(p,new St(10,10).rotateX(-Ht/2),0,0,0);let m=s===4?Re.amp:l,_=mn({map:s===7?Re.skyline:Re["wing"+s],color:15130868}),M=mn({map:m}),v=s===2,A=$t(128,300,R=>{let L=R.createLinearGradient(0,0,0,300);L.addColorStop(0,v?"#3aaefe":"#0a0816"),L.addColorStop(1,v?"#cdfaff":i),R.fillStyle=L,R.fillRect(0,0,128,300)}),S=mn({map:A});Ml(S,new St(12,12).rotateX(Ht/2),0,4.42,0);let y=mn({map:Re[r],transparent:!0,alphaTest:.12});if(sr=[],s===0){let R=a.color.clone(),L=g.color.clone(),I=!1;sr.push(U=>{let k=n.host.reserve;k!==I&&(I=k,M.map=k?Re.miluim:m,_.color.setHex(k?9350022:15130868),p.color.setHex(k?10010752:16777215),k?(a.color.setHex(16756023),g.color.setHex(15803938)):(a.color.copy(R),g.color.copy(L)));let B=1+Math.max(0,1-Xr(n.host.change-.49)*4)**2*.85;M.color.setScalar(B),k&&g.color.setRGB(.69+.3*ze(U*11),.035,.02)})}if(s===4){let R=[-1,1].map(L=>{let I=[];for(let U=0;U<5;U++){let k=new tt(new mt(.069,1,.046),mn({color:U%2?16759863:16724849}));k.position.set(L*(2.73+.106*U),.85,-4.71),Tl.push(k.geometry),e.add(k),I.push(k)}return I});sr.push(L=>{let I=(n.host.pulse/.31)**1.7;M.color.setRGB(.8+.38*I,.71+.32*I,.77+.37*I),g.color.setRGB(1,.03+.36*I,.15+.66*I);for(let U of R)U.forEach((k,B)=>{let F=k.scale.y=.08+(.22+I*.66)*(.6+.4*ze(L*10+B*2.1));k.position.y=.36+F*.5})})}let b=$t(2048,72,()=>{});Sl={tex:b,last:""};let C=mn({map:b});for(let R=0;R<4;R++){let I=function(B,F,V,z,q,oe){wM(B,F*an(L)+z*ze(L),V,-F*ze(L)+z*an(L),q,oe,L)},U=function(B,F,V,z,q,oe,pe){Ml(B,new mt(q,oe,pe),F*an(L)+z*ze(L),V,-F*ze(L)+z*an(L),L)},k=function(B,F,V,z,q,oe,pe=q,We=12){Ml(B,new bt(pe,q,oe,We),F*an(L)+z*ze(L),V,-F*ze(L)+z*an(L),L)},L=R*Ht/2;I(R?_:M,0,2.15,-5,10,3.94),I(S,0,4.21,-5.01,10,.55),U(c,0,.138,-4.89,10,.32,.23),U(u,0,.285,-4.82,10,.045,.22),U(a,0,.175,-4.747,10,.032,.06),U(g,0,.045,-4.76,10,.045,.11),U(c,0,4.13,-4.91,10,.36,.29),U(u,0,3.96,-4.86,10,.07,.3),U(a,0,3.92,-4.735,10,.029,.07),I(C,0,4.142,-4.755,9.32,.295);for(let B of[-4.65,4.65]){U(c,B,2.12,-4.753,.51,4.24,.47),U(f,B,2.1,-4.706,.42,4.2,.49),U(u,B,2.1,-4.46,.27,4,.06),U(a,B,2.1,-4.42,.048,4,.03);for(let F of[.22,.59,3.67,4.03])U(u,B,F,-4.7,.62,.17,.66),U(a,B,F+.072,-4.69,.64,.017,.67)}if(R===2){let B=mn({map:Re["wall"+[9,11,17,11,16,15,12,10,17,11][s]]});U(c,0,1.58,-4.93,2.81,2.89,.19),I(B,0,1.61,-4.826,2.48,2.54);for(let F of[-1.29,1.29])U(a,F,1.61,-4.804,.054,2.65,.08);U(u,0,2.95,-4.806,2.82,.15,.08),U(a,0,2.96,-4.749,1.95,.04,.04)}if(R%2)for(let B of[-1,1]){let F=B*2.68;if(s===2){k(c,F,3.31,-4.73,.027,1.57),k(c,F,2.47,-4.73,.28,.19,.09),k(g,F,1.68,-4.73,.28,1.49);for(let V of[1.09,2.22])k(a,F,V,-4.73,.292,.07);I(y,F,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){k(u,F,.34,-4.74,.37,.68,.28),k(f,F,.93,-4.74,.28,.55,.38);for(let V of[.09,.67,1.21])k(a,F,V,-4.74,.402,.061);if(s===0||s===7)I(mn({map:Re[15],transparent:!0,alphaTest:.08}),F,1.88,-4.64,1.62,1.62);else for(let V=0;V<3;V++)for(let z=0;z<3-V;z++){let q=F+.22*(z-1+.5*V),oe=1.25+V*.25;k(h,q,oe+.065,-4.67,.014,.13),k(a,q,oe+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let z of[.22,.42,2.44,2.6])k(z===.42||z===2.44?a:u,F,z,-4.81,.46,.14);for(let z of[-.42,.42])U(d,F+z,1.42,-4.71,.064,2,.1);let V=new Vt(new zt({map:Re[s===3?"gag0":10],transparent:!0}));wl.push(V.material),e.add(V),V.scale.setScalar(.89),V.position.set(F*an(L)-4.65*ze(L),1.46,-F*ze(L)-4.65*an(L)),sr.push(z=>{V.position.y=1.46+.2*ze(z*2.4+F),V.material.rotation=.14*ze(z*3+L)})}else if(s===4||s===5||s===9){U(d,F,1.85,-4.85,.27,3.83,.31);for(let V of[.39,.65,2.9,3.5])U(c,F,V,-4.76,.38,.14,.39);U(a,F,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let B=0;B<3;B++)U([g,h,g][B],0,.43+.22*B,-4.55,9.36,.045,.045);if(s===4||s===5||s===9){U(c,0,.43,-4.76,9.55,.43,.49),U(a,0,.59,-4.498,9.55,.035,.024);for(let B=0;B<7;B++){let F=new Vt(new zt({map:Re[s===4?3:s===9?"s2":5],transparent:!0}));wl.push(F.material),e.add(F),F.scale.setScalar(.44),sr.push(V=>{let z=(B*1.19+V*.94)%8.33-4.165;F.position.set(z*an(L)-4.67*ze(L),.83+(s===4?as(0,ze(z*3))**6*.75:0),-z*ze(L)-4.67*an(L))})}}if(s===6||s===0)for(let B of[-3.74,3.74]){k(u,B,3.76,-4.59,.026,1.08);for(let F=0;F<3;F++)k(F===1?h:a,B,3.04-.12*F,-4.59,.22-.056*F,.13)}if(s===8)for(let B of[-3.95,-3.43,3.43,3.95]){U(g,B,2.16,-4.82,.057,3.26,.15);for(let F=0;F<7;F++)U(h,B,1+F*.39,-4.732,.08,.088,.04)}if(!v)for(let B of[-3.8,-1.72,1.72,3.8])U(c,B,4.26,-2.31,.35,.25,5.3),U(u,B,4.11,-2.31,.38,.09,5.3),U(a,B,4.05,-2.31,.108,.04,5.3)}let E=$t(64,64,R=>{let L=R.createRadialGradient(32,32,0,32,32,32);L.addColorStop(0,"#ffffff"),L.addColorStop(.18,"#ffffff80"),L.addColorStop(1,"#ffffff00"),R.fillStyle=L,R.fillRect(0,0,64,64)});Xd=[],delete Re.area,delete Re.mark,delete Re.lane;for(let R=0;R<88;R++){let L=R<16,I=new Vt(new zt({map:E,color:t,blending:Mt,transparent:!0,depthWrite:!1})),U=R*Ht/8,k=L?4.37*an(U):Math.random()*9-4.5,B=L?4.37*ze(U):Math.random()*9-4.5;wl.push(I.material),e.add(I),I.position.set(k,0,B),I.scale.setScalar(L?.98:.02+Math.random()*.048),Xd.push(I)}for(let[R,L]of sa){let I=Ko(L),U=new tt(I,R);e.add(U),Tl.push(I);for(let k of L)k.dispose()}sa.clear()}function Yd(n){Wr||(Wr=new ru({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),Wr.setPixelRatio(1)),AM(),Yt=new Lr,Yt.background=new Ze(n.data.base),Ot=new dn(67,1,.025,65),Ot.rotation.order="YXZ",hx();let e=(...i)=>n.director||n.foes.some(s=>s.type==="amir"||i.includes(s.type));e("yariv")&&Qg($t,Re,n.data.id==="yariv"?8:"Spare");let t=new dt;sa=new Map,TM(n,t),Yt.add(t),t.scale.set(n.room.w/5,1.83,n.room.h/5),Yt.fog=n.tune.haze?new Do(11450825,1.6,11.5):new Do(new Ze(n.data.base).multiplyScalar(.47),8.4,38),n.tune.haze&&Yt.background.setHex(11450825),ra=$t(64,64,i=>{let s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#000118ed"),s.addColorStop(1,"#00011800"),i.fillStyle=s,i.fillRect(0,0,64,64)});for(let i=0;i<2;i++)Re["chord"+i]=$t(512,224,s=>um(s,i));Re.fire=$t(64,64,i=>{let s=i.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,"#ffffff"),s.addColorStop(.34,"#ffff9e"),s.addColorStop(.48,"#ff4d13"),s.addColorStop(1,"#ea0a0000"),i.fillStyle=s,i.fillRect(0,0,64,64)}),Re.ring=$t(128,128,i=>{i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(64,64,56,0,2*Ht),i.stroke()}),jg($t,Re),rx($t,Re),wg($t,Re),Re.paw=$t(256,256,i=>oo(i,128,128,127)),e("yehuda","yariv")&&(Re.certificate=$t(640,480,i=>Hd(i,!1)),Re.approved=$t(640,480,i=>Hd(i,!0))),kg(n,{scene:Yt,mat:mn,maps:Re,surface:Tl,canvas:$t,machines:sr,shadows:ra}),$g(n,{scene:Yt,mat:mn,maps:Re,surface:Tl,canvas:$t,machines:sr,shadows:ra})}function AM(){if(Yt){for(let n of Bt.values())fx(n);Bt.clear(),_u.clear();for(let n of[ax,wl,Tl]){for(let e of n)e.dispose();n.length=0}Yt.clear()}}function hx(){if(!Wr)return;let n=innerWidth/innerHeight,e=Pt(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*Pt(1.6,devicePixelRatio)));Wr.setSize(Math.round(e*n),e,!1),Ot.aspect=n,Ot.baseFov=Ot.fov=as(59,Pt(98,66*Math.pow(1.62/n,.5))),Ot.updateProjectionMatrix()}window.addEventListener("resize",hx);var EM=new G;function ux(n){return EM.set(n.x,n.y+1.63,n.z).project(Ot)}function Al(){return Math.atan(Math.tan(Ot.fov*Ht/360)*Ot.aspect)}function fx(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),Yt.remove(n)}function vu(n,e){let t=new Vt(new zt({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}function Rs(n,e,t,i){let s=new tt(new St(1,1),new vt({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-Ht/2,n.add(s),s}function dx(n){return _u.has(n)||_u.set(n,$t(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),_u.get(n)}function RM(n){let{host:e,data:t,time:i}=n,s=n.director?"Wave "+n.director.wave+"  \u2022  "+(n.director.title||"Checking for new mail"):e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=Lt(i*10);if(Sl.last===r)return;Sl.last=r;let o=Sl.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+(n.director?"INBOX ZERO":n.foes.map(c=>c.type).join(" + ").toUpperCase())+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);Sl.tex.needsUpdate=!0}function CM(n){return $t(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*Ht),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}function IM(n,e){let{jesse:t,p:i,time:s}=n,{mark:r,mode:o,from:a,to:c,t:h}=t,f=o==="run",u=o==="pounce",d=o==="warn",g=(c.x-a.x)*an(i.a)+(c.z-a.z)*ze(i.a)<0,l=f?"run-jesse"+Lt(s*15)%8+(g?"L":""):d?"jesse1":u?h<.69?"jesse2":"jesse3":o==="sit"||h<.38?"jesse4":Lt(s*5)%2?"jesse0":"jesse5",x=f?1.43:u?1.13:1.15,p=Math.hypot(t.x-i.x,t.z-i.z),m=Pt(1,as(0,(p-.48)/1.05)),_=f?.04*Xr(ze(s*13)):d?.036*Xr(ze(h*Ht*3)):.014*ze(s*7),M=e(t,l,t.y+x*(f?.37:.44)+_,x,{ground:!0,alpha:m,rot:u?.19*t.side*ze(h*Ht):0});d&&(M.s.scale.y*=1-.12*h),u&&(M.s.scale.x*=1+.07*ze(Ht*h));let v=gt(n.room,t.x,t.z);M.sh.position.y=v+.021,M.sh.material.opacity=.74/(1+as(0,t.y-v)),M.paw||(M.paw=Rs(M,Re.paw,bl,.88),M.timer=Rs(M,Re.ring,16759019,1),M.paw.renderOrder=1,M.timer.renderOrder=2,M.tag=vu(M,dx("JESSE")),M.tag.scale.set(.93,.31,1)),M.tag.visible=!u&&m>.68&&p>2,M.tag.position.y=t.y+1.24+_,M.paw.visible=M.timer.visible=!!r,r&&(M.paw.position.set(r.x-t.x,r.y+.047,r.z-t.z),M.paw.rotation.z=i.a,M.paw.scale.setScalar(r.r*2),M.timer.position.copy(M.paw.position),M.timer.position.y+=.01,M.timer.scale.setScalar(r.r*(2.25+.7*Gl(t))),M.paw.material.opacity=.77+.19*ze(s*17))}function bu(n){let{p:e,time:t}=n,i=n.shake*(Math.random()-.5),s=(n.impact/.45)**2,r=ze(Ht*n.rush/.235),o=(n.introTime||0)/.86,a=o*o*(3-2*o),c=Ot.baseFov+a*9+r*7+s*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil;Xr(Ot.fov-c)>.015&&(Ot.fov=c,Ot.updateProjectionMatrix()),Ot.position.set(e.x,e.y+.865,e.z),Ot.rotation.set(e.pitch,-e.a,i*.28+n.roll+.073*s*n.thump,"YXZ"),a&&(Ot.position.x-=1.55*a,Ot.position.y+=4.48*a,Ot.position.z+=5.12*a,Ot.rotation.x-=.47*a,Ot.rotation.y-=.15*a),Ot.updateMatrixWorld(),RM(n);for(let l of sr)l(t);Xd.forEach((l,x)=>{l.position.y=x<16?.25:(t*.26+x*.851)%3.8,l.material.opacity=(.62+ze(x*7+t*(x<16?3:1.9))*.27)*(x<16?.36:.88)});for(let l of n.traces)PM(n,l.x,l.y,l.z,l.color,l.bolt);n.traces.length=0;let h=new Set;function f(l,x,p,m,_={}){let M=Bt.get(l);return M||(M=new dt,Bt.set(l,M),Yt.add(M),M.s=vu(M,Re[x]),_.ground&&(M.sh=Rs(M,ra,bl,.78)),_.ring&&(M.ring=Rs(M,Re.ring,_.ring,.95))),h.add(l),M.position.set(l.x,0,l.z),M.s.position.y=p,M.s.scale.setScalar(m),M.s.material.map=Re[x],M.s.material.rotation=_.rot||0,M.sh&&(M.sh.position.y=.007,M.sh.scale.set(m*.84,m*.52,1)),M.ring&&(M.ring.position.y=.014,M.ring.scale.setScalar(m*(1+.06*ze(t*6)))),M.s.material.color.set(_.color||bl),M.s.material.opacity=_.alpha??1,M}function u(l,x,p){let m=Bt.get(l);if(!m){m=new dt,Yt.add(m),Bt.set(l,m);let _=l.r?"mark":"lane";if(Re[_]||(Re[_]=CM(l.r)),m.base=Rs(m,Re[_],bl,.85),m.base.scale.set(l.r?l.r*2:l.w,l.r?l.r*2:l.d,1),l.r){if(m.flash=Rs(m,Re.ring,16771728,.9),l.id!=="stamp"&&(Re.area||(Re.area=$t(256,256,M=>{M.fillStyle="#ff1739b0",M.strokeStyle="#ffa987",M.lineWidth=8,M.beginPath(),M.arc(128,128,123,0,2*Ht),M.fill(),M.stroke()})),m.base.material.map=Re.area),l.id==="stamp"){m.plunger=[];for(let[M,v,A,S,y]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let b=new tt(new bt(v,M,S,20),new vt({color:y}));b.userData.height=A,m.add(b),m.plunger.push(b)}}}else m.rotation.y=-l.a;m.position.set(l.x,.034+(l.y||0),l.z),ix(m,l,Re)}if(h.add(l),sx(n,m,l,x,p),m.plunger){let _=Math.hypot(l.x-n.p.x,l.z-n.p.z);for(let M of m.plunger)M.position.y=M.userData.height+(p?(1-x)**2*13:x**1.8*64),M.visible=_>1.56&&M.position.y<4.2}m.base.material.opacity=p?x:.77+.21*ze(t*23),p&&(m.base.position.y=(1-x)*.27,m.base.material.blending=Mt),m.flash&&(m.flash.scale.setScalar(l.r*(p?3.8-x:2.24)),m.flash.position.y=p?.15:.39,m.flash.material.opacity=p?x:.59+.27*ze(12*t))}for(let l of n.room.blocks)if(l.drop){let x=t-l.at,p=f(l,l.loot,.52+.075*ze(x*4.7)+.51*ze(Ht*Pt(1,x*2)),.62,{rot:.11*ze(x*3),ground:!0,ring:l.loot?5701631:16736330});p.s.renderOrder=3}for(let l of n.hazards){let x=Bt.get(l);x||(x=new dt,Yt.add(x),Bt.set(l,x),x.map=Rs(x,Re.puddle,bl,.9),x.position.set(l.x,l.y+.045,l.z)),h.add(l),x.map.scale.setScalar(l.r*2.2*Pt(1,(l.life-l.ttl)*9)),x.map.material.opacity=Pt(.9,l.ttl)}for(let l of n.foes)l.ghost||n.as(l,()=>d(l));function d(l){let x=!!l.downAt,p=x?Pt(1.04,t-l.downAt):0;for(let E of l.zones)u(E,l.wind/l.delay,!1);if(l.preview){let E=Bt.get(l.preview);E||(E=Tg(Re),Yt.add(E),Bt.set(l.preview,E)),h.add(l.preview),E.sync(n,l,t)}let m=2.04,_=1-(l.wind/l.delay||0),M=l.type,v=l.anim>0?Pt(5,2+Lt((.69-l.anim)*6.1)):l.wind>0?Lt(_*2.88):0;if(l.type==="gal"?(l.change?(M="callgal",v=(l.change>.49?l.reserve:!l.reserve)?[7,6,5,4,3,2,1,0][Pt(7,Lt((1.26-l.change)*5.18)+(l.change<=.49?1:0))]:l.change>.49?l.change>1.04?0:l.change>.73?1:l.change>.61?2:3:l.change>.355?4:l.change>.225?5:l.change>.116?6:7):l.reserve?(M="reserve",v=l.muzzle?3:l.wind?_>.44?2:1:l.recover>.28?2:l.recover?1:0):l.move==="stamp"||!l.move?(M="stampgal",v=l.wind?_<.18?0:_<.34?1:_<.51?2:_<.923?3:4:l.anim>.599?5:l.anim>.382?6:l.anim?7:0,v===3&&(m*=1.14)):v=l.wind?_>.6?2:1:l.anim?l.anim>.41?3:4:0,l.change&&(m*=1+.12*Math.exp(-((l.change-.49)**2)/.008))):l.type==="daniel"?(M="band",v=hm(l,_),v>=4&&(m*=1.12),m+=l.pulse*.18):l.type==="elad"?(M="fling",l.wind?v=_<.16?0:_<.44?1:_<.89?2:3:l.release?v=l.release>.17?4:l.release>.079?5:6:l.recover>.58?v=3:v=l.recover||n.shots.some(E=>E.disc&&E.owner===l)?7:0):xu.includes(l.type)&&(M="act-"+l.type,v=ex(l,_)),l.flight&&!x)M="run-"+l.type+(l.reserve?6:2)+(l.dir<0?"L":"");else if(!l.wind&&!l.recover&&!l.change&&l.speed>.4){let E=l.type==="gal"?Lt(l.stride*7)%4+(l.reserve?4:0):Lt(l.stride*8)%8;M="run-"+l.type+E+(l.dir<0?"L":"")}else M+=v;l.wind>0&&(m*=1+.064*_);let A=tx(l,_,t,v),S=l.flinch>0&&!l.wind&&!l.change&&!l.rush&&!l.muzzle&&!l.strike&&!l.release&&!l.pulse&&!(l.type==="daniel"&&l.recover);if(x||S){let E=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv","amir"].indexOf(l.reserve?"reserve":l.type),R=x?p<.09?0:p<.23?1:p<.545?2:3:l.flinch>.126?1:0;M="recoil"+"ABCDEF"[Lt(E/2)]+(E%2*4+R),m=1.91*(x?1+.068*ze(Pt(1,p*3.5)*Ht)-.13*p:1)}m*=n.tune.size;let y=x?.61*as(0,ze(Pt(1,p/.545)*Ht))+.073*as(0,ze((p-.545)*17))*(p>.545?1:0):A.up,b=f(l,M,m*.478+y,m,{ground:!0,ring:l.enraged?16723798:16760146,rot:x?.125*ze(p*11)*l.turn:A.tilt,alpha:1});if(b.position.y=l.y,x&&n.result!=="win"&&(b.s.material.opacity=Pt(1,as(.42,2.2-p*1.7))),l.flight){let E=gt(n.room,l.x,l.z,0,l.y)-l.y;b.sh.position.y=E+.02,b.ring.position.y=E+.025,b.s.material.rotation=.18*ze(Ht*2*l.flight.t)}else b.sh.position.y=.018,b.ring.position.y=.021;let C=l.hit/.089;if(b.s.material.color.setRGB(1+C*1.98,1-C*.21,1-C*.31),x||(b.s.scale.y*=1+A.scale,b.s.scale.x*=1-A.scale*.59),b.ring.material.color.setHex(l.exposed?4653047:l.wind?16201767:l.enraged?16723798:16760146),l.wind&&b.ring.scale.setScalar(m*(1.44-.59*_)),!x&&l.echo)for(let E of l.echo){let R=1-(t-E.at)/.165;if(R<=0)continue;let L=f(E,M,b.s.position.y,m*(.86+R*.12),{alpha:R*.34,color:16742208});L.s.renderOrder=0}if(b.s.renderOrder=1,l.rush&&!x&&b.s.scale.multiplyScalar(1.05),x&&(b.ring.visible=!1),l.change&&!x?(b.wipe||(b.wipe=Rs(b,Re.ring,16768359,.92),b.wipe.scale.setScalar(1.85)),b.wipe.visible=l.change<.87,b.wipe.position.y=(.87-l.change)*2.32,b.wipe.material.opacity=Pt(1,l.change*4)):b.wipe&&(b.wipe.visible=!1),ox(n,b,_,Re),(l.move==="papers"||b.copies)&&qg(b,l,_,Re),l.reserve&&(l.wind||l.muzzle)&&!n.result){b.sight||(b.sight=new tt(new mt(.014,.014,1),new vt({color:16725296,transparent:!0,depthWrite:!1})),b.add(b.sight),b.flash=vu(b,Re.fire),b.flash.renderOrder=3);let E=-.54*an(l.aim)+.17*ze(l.aim),R=-.54*ze(l.aim)-.17*an(l.aim),L=l.target.x-l.x-E,I=l.target.z-l.z-R,U=b.sight;U.visible=!!l.wind&&_>.44,U.position.set(E+L*.44,1,R+I*.44),U.scale.z=.88*Math.hypot(L,I),U.rotation.y=Math.atan2(L,I),U.material.opacity=.4+.25*ze(t*32)+.26*_,b.flash.visible=!0,b.flash.position.set(E,1.04,R),b.flash.scale.setScalar(l.muzzle?.57:.16+.085*_)}else b.sight&&(b.sight.visible=b.flash.visible=!1)}n.jesse&&IM(n,f);let g=(l,x)=>{let p=Bt.get(l);return p||(p=x(),Yt.add(p),Bt.set(l,p)),h.add(l),p.sync(l,t),p};for(let l of n.shots){if(l.gone)continue;if(l.ring){g(l,()=>Eg(Re));continue}if(l.wall!==void 0){g(l,()=>Rg(l,Re));continue}let x=gt(n.room,l.x,l.z,0,l.y);if(l.wave){let C=f(l,l.icon,l.y+.055*ze(t*12),1.44,{rot:.125*ze(l.age*8),ground:!0});C.sh.position.y=x+.02,C.s.scale.y*=.46,C.s.renderOrder=3;continue}if(l.paper||l.disc||l.tracer){let C=Bt.get(l);C||(C=l.paper?Yg(Re,ra):Jg(l,Re,ra),Yt.add(C),Bt.set(l,C)),h.add(l),C.sync(l,Ot);continue}if(l.lob){l.spot??={};let C=Bt.get(l.spot);C||(C=Ag(Re),Yt.add(C),Bt.set(l.spot,C)),h.add(l.spot),C.sync(l,t)}let p=ml(l),m=p===Hn.back,_=Math.hypot(l.x-e.x,l.z-e.z),M=l.ball?.34:l.hatch?.52:l.icon===11?.65:l.gold?.42:l.icon==="envelope"&&!l.mail?.64:.54,v=(l.size??M)*(l.mail?1.12:1)*Pt(1,.42+_*.4),A=l.lob?l.age*9:l.icon===5||l.icon==="s11"||l.icon==="s13"?l.age*8:l.mail?.16*ze(t*4+l.phase):l.chick?.2*ze(t*22):ze(t*7+l.age)*.2,S=l.fake?.24+.12*ze(t*31+l.x*5):l.wait>0&&!l.mail?.62+.3*ze(t*26):1,y=f(l,l.icon,l.y+(m||l.lob?0:.05*ze(l.age*8)),v,{rot:A,ground:!0,ring:p,alpha:S});y.s.renderOrder=3,y.sh.position.y=x+.02,y.ring.position.y=x+.028,y.sh.scale.set(.46+v*.5,.34+v*.3,1),y.ring.material.color.setHex(p),y.ring.visible=!l.lob&&!l.fake,y.ring.scale.setScalar((.4+v*.55)*(1+.09*ze(t*9))),l.flash>0?y.s.material.color.setRGB(3,2.4,2.4):l.fake&&y.s.material.color.setHex(12033023),y.glow||(y.glow=vu(y,Re.fire),y.glow.renderOrder=2,y.glow.material.blending=Mt,y.streak=new tt(new Ks(1,1,7).rotateX(-Ht/2),new vt({blending:Mt,transparent:!0,opacity:.62,depthWrite:!1})),y.add(y.streak)),y.glow.visible=!l.fake,y.glow.material.color.setHex(p),y.glow.material.opacity=l.mail?.4:.72,y.glow.position.y=y.s.position.y,y.glow.scale.setScalar(v*(m?2.1:1.65));let b=Math.hypot(l.vx,l.vz);if(y.streak.visible=!l.fake&&!l.lob&&b>1.2,y.streak.visible){let C=y.streak,E=Pt(l.mail&&l.mail!=="urgent"?.5:1.35,l.age*5,b*.17),R=Math.atan2(l.vx,l.vz),L=.1+v*.17;C.scale.set(L,L,E),C.material.color.setHex(p),C.rotation.y=R,C.position.set(-ze(R)*E*.55,l.y,-an(R)*E*.55)}l.full>1&&(y.bar||(y.bar=new tt(new St(1,.09),new vt({color:16769356,depthWrite:!1,transparent:!0})),y.add(y.bar),y.bar.renderOrder=4),y.bar.visible=l.hp<l.full,y.bar.quaternion.copy(Ot.quaternion),y.bar.position.y=l.y+v*.62,y.bar.scale.x=.9*v*as(.05,l.hp/l.full))}for(let l of n.rockets){if(l.dog){let M=l.vx*an(e.a)+l.vz*ze(e.a)<0,v=f(l,"run-jesse"+Lt(t*17)%8+(M?"L":""),l.y+.5,1.25,{ground:!0});v.sh.position.y=gt(n.room,l.x,l.z,0,l.y+.1)+.02,v.s.renderOrder=3;continue}let x=f(l,"s10",l.y,.5*Pt(1,.5+l.age*3),{rot:l.spin+l.age*11,ground:!0});x.sh.position.y=gt(n.room,l.x,l.z,0,l.y)+.02,x.s.renderOrder=3,x.streak||(x.streak=new tt(new Ks(.15,1,8).rotateX(-Ht/2),new vt({color:16758076,blending:Mt,transparent:!0,opacity:.7,depthWrite:!1})),x.add(x.streak));let p=Math.atan2(l.vx,l.vz),m=Pt(1.7,l.age*9),_=Math.hypot(l.vx,l.vz);x.streak.scale.z=m,x.streak.rotation.set(-Math.atan2(l.vy,_),p,0,"YXZ"),x.streak.position.set(-ze(p)*m*.5,l.y,-an(p)*m*.5)}for(let l of n.fx){let x=l.ttl/l.life,p=Pt(1,x*2);if(l.impact)u(l,x,!0);else if(l.star){let m=f(l,"spark",l.y,l.size*(.4+ze(Ht*x)),{alpha:p,rot:x*.56,color:l.crit?16763986:16774337});m.s.renderOrder=4}else if(l.shock){let m=Bt.get(l);if(!m){m=new dt;for(let _=0;_<2;_++){let M=Rs(m,Re.ring,_?16760373:16773090,1);M.material.blending=Mt}Yt.add(m),Bt.set(l,m),m.position.set(l.x,l.y||0,l.z)}for(let[_,M]of m.children.entries())M.position.y=.12+.38*x*(1+_),M.scale.setScalar((1-.8*x**2)*(_?4.65:5.21)*(l.small?l.small/2.1:1)),M.material.opacity=p;h.add(l)}else if(l.chip){let m=Bt.get(l);if(!m){let _=new mt(.155,.19,.12);for(let M=0;M<_.attributes.uv.count;M++){let v=_.attributes.uv;v.setXY(M,v.getX(M)*.29+Xr(l.vx%1)*.67,v.getY(M)*.3+Xr(l.vy%1)*.7)}m=new tt(_,new vt({map:Re["case"+n.level]})),Yt.add(m),Bt.set(l,m)}h.add(l),m.position.set(l.x,l.y,l.z),m.scale.setScalar(p),m.rotation.set(x*13,l.vy*6,x*9)}else if(l.sheet)f(l,"sheet",l.y,.36,{alpha:Pt(1,x*3),rot:l.vx*5+l.ttl*9}).s.scale.x*=.74;else if(l.word){let m=f(l,"ring",l.y,l.size,{alpha:p,rot:.12});m.s.material.map=dx(l.word),m.s.scale.y*=.34,m.s.renderOrder=4}else if(l.line){let m=Bt.get(l);if(!m){m=new dt,Yt.add(m),Bt.set(l,m);let _=new tt(new mt(l.width,l.width,l.len),new vt({color:l.color,transparent:!0,depthWrite:!1}));m.add(_),m.position.copy(l.pos),m.lookAt(l.target)}m.children[0].material.opacity=p,m.children[0].scale.x=m.children[0].scale.y=.3+x*.7,h.add(l)}else f(l,l.icon??"fire",l.y,l.size*(.55+.45*x),{color:l.color,alpha:p,rot:l.ttl*9})}for(let[l,x]of Bt)h.has(l)||(fx(x),Bt.delete(l));Wr.render(Yt,Ot),a||Xg(Wr,n,Ot.aspect)}var Xr=Math.abs;function PM(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:c}=n,h=new G(c.x+ze(c.a)*.44+an(c.a)*.064,c.y+.77+c.pitch*.43,c.z-an(c.a)*.44+ze(c.a)*.064),f=new G(e,t,i);n.fx.push({line:!0,width:a,target:f,pos:h.clone().lerp(f,.5),len:h.distanceTo(f),color:s,ttl:o,life:o})}var ue=n=>document.getElementById(n),{min:xi,max:Kr,sin:SE,cos:ME,round:Ru,floor:Au,PI:wE}=Math,Zd=ue("menu"),Qn=ue("hud"),wn=ue("content"),Zr=ue("world"),Gt="home",et,An=!1,Mn=0,Jr=!1,rr=null,Cu=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,ln=Cu;Qn.classList.toggle("touch",ln);document.addEventListener("pointerdown",n=>{An||!n.pointerType||(ln=Cu||n.pointerType!=="mouse",Qn.classList.toggle("touch",ln))},!0);var Jd=new Map,Zt,Cl,ci=!1,qr,Il,Pl={},Ls=(n,e)=>{if(Jd.has(n))return Jd.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function ki(n,e){Jd.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var or=Ls("duels",{}),yi=Ls("round",0),Ps=Ls("sensitivity",1);ci=Ls("mute",!1);var Cs=Ls("music",80),tp=()=>ci?"Sound off":"Music "+Cs+"%",Ce={mode:"story"},Oi=Mi[Ls("difficulty")]?Ls("difficulty"):"full",On={foes:["gal"],rules:[],difficulty:"full"},gx=null,Iu=()=>Ls("secret",!1)||yi===9||Si.every(n=>or[n]),cr=()=>st("Pace: "+Mi[Oi].name,"pace");function xx(){ue("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(ci?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',ue("audio").title=ci?"Unmute":"Mute"}xx();var Rl=new Map;function El(n){return Pl[n]?Promise.resolve(Pl[n]):(Rl.has(n)||Rl.set(n,LM(n).finally(()=>Rl.delete(n))),Rl.get(n))}async function LM(n){for(let e=0;e<3;e++){let t=new AbortController,i=setTimeout(()=>t.abort(),7500);try{let s=await fetch("assets/"+n+".mp3",{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw new Error("Audio response "+s.status);let r=await Zt.decodeAudioData(await s.arrayBuffer());return Pl[n]=r,r}catch{e<2&&await new Promise(s=>setTimeout(s,350*(e+1)))}finally{clearTimeout(i)}}}function Pu(){if(!Zt||Zt.state==="closed"){try{Zt=new AudioContext}catch{return}let n=Zt.createDynamicsCompressor();n.threshold.value=-6,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.14,n.connect(Zt.destination),Cl=Zt.createGain(),Cl.gain.value=.72,Cl.connect(n),qr=new Ol(Zt,n,El),El("standup"),El("score-menu").then(()=>{Gt==="home"&&El("score-crawl")});for(let e of["pew","jesse","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])El(e)}Zt.state!=="running"&&Zt.resume().catch(()=>{})}function yx(){ci||(!Zt||Zt.state!=="running"?(Pu(),$r()):!qr.current&&!Rl.size&&$r())}function wt(n,e,t,i="triangle",s=.12){if(!Zt||ci)return;let r=Zt.createOscillator(),o=Zt.createGain(),a=Zt.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(Cl),r.start(a),r.stop(a+t+.01)}function li(n,e=.65,t=1,i=!1){if(!Zt||ci)return;if(n==="hop"){wt(106,410,.2,"triangle",.27),wt(69,42,.1,"sine",.28);return}if(n==="land"){wt(118,34,.19,"sine",e),wt(309,46,.086,"triangle",e*.53);return}if(n==="launch"){wt(99,780,.47,"triangle",.29),wt(295,1260,.37,"sine",.126);return}if(n==="call"){wt(720,1230,.22,"sine",.19),wt(1080,1845,.29,"sine",.13);return}if(n==="clink"){wt(1950*t,635*t,.073,"sine",e*.57),wt(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){wt(1250,1350,.104,"square",e*.25),wt(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(wt(984*t,618*t,.077,"sine",e*.37),wt(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="whiff"){wt(1500*t,340*t,.13,"sine",e*.5),wt(240*t,520*t,.1,"triangle",e*.3);return}if(n==="parry"&&(wt(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return wt(338*t,190*t,.34,"triangle",.21);if(n==="dash"){wt(130,990,.18,"sine",.22),wt(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(wt(176,39,.137,"sine",.33),wt(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(wt(115,31,.255,"sine",.46),wt(268,52,.124,"triangle",.29)),n==="hurt")return wt(115,42,.27,"sawtooth",.18);if(!Pl[n])return;let s=Zt.createBufferSource(),r=Zt.createGain();return s.buffer=Pl[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(Cl),s.start(),s}function Kd(){qr?.stop()}var $d=()=>et.director?et.director.wave>4:et.foes.some(n=>n.enraged),_x=0;function $r(){if(!Zt||ci||!Cs||document.hidden){Kd();return}let n=Sp(Gt);An?qr.play(et.data.id,$d(),.0065*Cs,Il):Gt==="intro"||Gt==="briefing"?qr.play(xn[Mn].id,!1,.0039*Cs,Il):n==="crawl"?qr.play(n,!1,.0065*Cs,n,{since:Zt.currentTime-(performance.now()-_x)/1e3,backup:!1}):n?qr.play(n,!1,.0036*Cs,n,{backup:!1}):Kd()}function vx(){Pu(),ci=!ci,ki("mute",ci),xx(),ci||wt(350,770,.16),$r();let n=wn.querySelector("[data-cmd=music]");n&&Rt(n,tp())}ue("audio").onclick=vx;ue("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(ue("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",ue("sparks").append(e)}function kn(n,e,t,i){Gt=n,An=!1,rr=null,Nu(),document.pointerLockElement&&document.exitPointerLock(),Zd.hidden=!1,Qn.hidden=!0,Zd.className=n,wn.innerHTML=e,ue("foot").textContent=t||"ASE WARS  /  TEL AVIV",ue("stamp").textContent=i||"",wn.getAnimations().forEach(s=>{s.cancel(),s.play()}),$r(),(n==="intro"||n==="briefing")&&HM()}var DM=n=>String(n+1).padStart(2,"0"),ar=n=>n.toFixed(1)+"s",bx=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',aa=()=>Si.filter(n=>or[n]).length;function np(){let n=yi>0&&yi<9;Ce={mode:"story"},kn("home",'<section class="hero"><h1>ASE<b>WARS</b></h1><div class="ribbon">EPISODES I \u2013 IX</div><p>Nine coworkers went to the dark side.<br>HR is not coming.</p>'+kt(n?"Continue \u2022 "+ma(yi):yi===9?"Play again":"Start campaign",n?"continue":"start")+kt("Game modes","modes","btn levels")+'<div class="actions">'+(n?st("Restart","start"):"")+st("Episodes","choose")+st("Daily","mode-daily")+st("Office Cam","reels")+"</div></section>","ASE WARS   /   TEL AVIV",aa()?aa()+" / 9   DEFEATED":"SIX MODES   //   TEN BOSSES")}function Sx(){let n=Gt==="pause",e='<div class="ends">'+(n?"":cr())+(n?st("\u2039 Resume","resume"):st("\u2039 Menu"))+"</div>";kn("choose",'<section class="pick"><div class="hline"><h2>Pick an <span>episode</span></h2>'+e+'</div><div class="rivals">'+xn.map((t,i)=>{let s=or[t.id],r=i===9&&!Iu();return'<button class="rival tile'+(i===9?" secret":"")+(r?" locked":"")+'" data-cmd="duel-'+i+'"'+(r?" disabled":"")+' aria-label="Episode '+ma(i)+" \xB7 "+(r?"Locked":Ln(t.id)+" \xB7 "+t.room)+(s?" \xB7 Best "+ar(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+ma(i)+"</small>"+(s?"<strong>\u2713 "+ar(s)+"</strong>":"")+Gi(t.id)+"<div><h3>"+(r?"???":Ln(t.id))+"</h3><p>"+(r?"Finish the campaign":t.room)+"</p></div></button>"}).join("")+"</div></section>",ln?"Campaign progress stays saved":"1 \u2013 9, 0  /  Pick an episode   \u2022   Campaign progress stays saved",aa()+" of 9 beaten")}function ip(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function sp(n){rr={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:ue("reel").getContext("2d"),frame:-1},Mx(0)}function Mx(n){let e=rr,t=e.time+=n;if(e.pet&&(e.pet=Kr(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),Au(t*16)!==e.frame){if(e.frame=Au(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&li(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&li("hen",.45,1.17),e.h==="tal"&&li("bottle",.88,1),e.h==="yaron"&&li("ping",.48,1),e.h==="yehuda"&&li("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&li(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,li("call")),cx(e.ctx,e.h,t,e.pet),ue("caption").textContent="\u201C"+no[e.h][e.impact?2:1]+"\u201D",ue("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function jd(n){let e=ks[(n+ks.length)%ks.length];kn("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+st("\u2039 Menu")+"</div>"+ip()+'<div class="row">'+st("\u2039 Prev","prev")+bx(e)+(e==="jesse"?kt("Pet Jesse","pet"):kt("Fight "+e,"duel-"+Si.indexOf(e)))+st("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+no[e][4],DM(ks.indexOf(e))+" / 10"),sp(e)}function rp(){return'<div class="keys">'+(ln?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault &nbsp; <b>Swap</b> 3 guns":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>1 2 3</b> guns &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash &nbsp; <b>Q</b> shield")+'</div><p class="fine tones">'+[["#ff3048","Dodge"],["#35fffa","Shoot it back"],["#c168ff","Shoot it down"],["#ffc629","Jump over it"]].map(([n,e])=>'<span style="--c:'+n+'">'+e+"</span>").join("")+"</p>"}var op=n=>"Episode "+ma(n);function Is(n,e=!1){Mn=n,Jr=e,Ce={mode:"story"},Il={};let t=xn[Mn];kn("intro",'<section class="brief"><div class="reelwrap">'+(n===9?ql(["amir"]):ip())+'</div><div class="info">'+xr(op(n)+"  \u2022  "+t.room)+"<h2>"+Ln(t.id)+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+kt("Fight "+Ln(t.id),"go")+cr()+st("Back",Jr?"choose":"home")+'</div></div><div class="instructions">'+rp()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",or[t.id]?"Best   "+ar(or[t.id]):""),n<9&&sp(t.id)}var Tn=n=>Ls(n,{});function ap(){let n=Yu(),e=Tn("daily"),t=Tn("overtime"),i=Tn("inbox"),s=Object.keys(Tn("pairs")).length;kn("modes",Xp({campaign:aa()?aa()+" / 9":"",overtime:t.n?"Shift "+t.n:"",pairs:s?s+" / "+Os.length:"",inbox:i.n?"Wave "+i.n:"",daily:e.key===n.key?"\u2713 "+Pn(e.score):"#"+n.number},cr()),ln?"":"1 \u2013 6  /  Pick a mode","")}function lp(n){if(n==="campaign")return yi>0&&yi<9?Is(yi):Ex();if(n==="pairs")return kn("pairs",qp(Tn("pairs"),cr()),"Hit one and the other keeps talking","");if(n==="custom")return Mu();if(n==="daily")return wx();Ce={mode:n,seed:Math.random()*1e9>>>0,n:1,owned:[],score:0,carry:null},n==="inbox"?UM():NM()}function Ll(n,e,t){Mn=n.level??ls(n.foes[0]),Il={},kn("briefing",Yp({guide:rp(),...n}),e,t)}function NM(){let n=Tn("overtime"),e=Wl(Ce.seed,1);Ll({art:0,level:ls(e.foes[0]),over:"Overtime  \u2022  Endless",name:"One more <span>shift</span>",sub:"It\u2019s 17:59",tip:"Your health carries over. Win a shift, pick a perk. Every fourth shift is double-booked, and every tenth goes to A.M.I.R.",buttons:kt("Clock in","go")+cr()+st("Back","modes")},"First up: "+cs(e.foes),n.n?"Best   Shift "+n.n+"   /   "+Pn(n.score):"")}function UM(){let n=Tn("inbox");Ll({art:2,level:8,over:"Inbox Zero  \u2022  Survival",name:"99+ <span>unread</span>",sub:"All of it marked urgent",tip:"Shoot the mail before it reaches you. Leave the green phishing mail alone and let it drift past. A perk every third wave.",buttons:kt("Open inbox","go")+cr()+st("Back","modes")},"The PDF-614 clears a crowd. Aim it at your feet to jump higher.",n.n?"Best   Wave "+n.n+"   /   "+Pn(n.score):"")}function FM(n){let e=Os[n];Ce={mode:"pairs",foes:e.foes,rules:[],pair:n},Ll({foes:e.foes,over:"Double-booked  \u2022  "+(n+1)+" of "+Os.length,name:e.name,sub:cs(e.foes),tip:e.line+" They take turns attacking. Knock one out and the other gets angry.",buttons:kt("Fight","go")+cr()+st("Back","mode-pairs")},"Your shots go to whoever you\u2019re aiming at",Tn("pairs")[n]?"Best   "+Pn(Tn("pairs")[n]):"")}function wx(){let n=Yu(),e=Tn("daily"),t=e.key===n.key,i=Tn("attendance");Ce={mode:"daily",foes:n.foes,rules:n.rules,day:n,difficulty:"full"},Ll({foes:n.foes,over:"Daily stand-up  \u2022  #"+n.number,name:cs(n.foes),rules:n.rules,tip:t?"You already attended. Your best today is "+Pn(e.score)+". Try to look better.":"Everyone on the team gets this exact fight until midnight. Best score counts.",buttons:kt(t?"Try again":"Attend","go")+(t?st("Share","share"):"")+st("Back","modes")},"Same fight, same rules, full-time pace for everyone",i.n>1?i.n+" days in a row":"")}function Mu(n){let e=(On.foes.length?cs(On.foes):"Nobody invited yet")+(On.rules.length?"  \u2022  "+On.rules.length+(On.rules.length>1?" conditions":" condition"):"  \u2022  No conditions"),t=Zp(On,Iu()||On.foes.includes("amir"),e);if(!n)return kn("custom",t,"Copy the link and send it to someone who deserves it","");let i=document.activeElement?.dataset?.cmd;wn.innerHTML=t,wn.querySelector('[data-cmd="'+i+'"]')?.focus()}function OM(){let n=gx;Ce={mode:"invite",foes:n.foes,rules:n.rules,difficulty:n.difficulty,beat:n.beat},Ll({foes:n.foes,over:"You\u2019re invited  \u2022  Attendance required",name:cs(n.foes),rules:n.rules,tip:n.beat?"Whoever sent this scored "+Pn(n.beat)+". Your calendar shows you\u2019re free.":"A colleague set this up especially for you. Your calendar shows you\u2019re free.",buttons:kt("Accept","go")+st("Decline")},Mi[n.difficulty].name+" pace",n.beat?"Score to beat   "+Pn(n.beat):"")}function px(n,e,t){let i=n.indexOf(e);i>=0?n.splice(i,1):(n.push(e),n.length>t&&n.shift())}async function mx(n,e){try{Cu&&navigator.share?await navigator.share({text:n}):(await navigator.clipboard.writeText(n),Rt(e,"Copied!"))}catch(t){if(t?.name==="AbortError")return;let i=document.createElement("textarea");i.className="copy",i.readOnly=!0,i.value=n,e.after(i),i.focus(),i.select()}}function Tx(n,e,t){let i=Ce.mode==="inbox",s=i?et.director.wave:Ce.n;kn("perks",Jp(Lp(Ce.seed,s,Ce.owned,i),{over:n,name:e,next:t,owned:Ce.owned}),ln?"":"1 \u2013 3  /  Pick one","")}function kM(n){if(!(Gt!=="perks"||!Cn[n])){if(Ce.owned.push(n),li("upgrade",.6,1.2),Ce.mode==="inbox"){let e=et,t=e.tune;return Cn[n].set(t),e.maxHP=t.maxHP,e.cap=t.cap,e.ammo=e.cap,e.hp=xi(e.maxHP,e.hp+(Cn[n].heal||0)),n==="bubbly"&&(e.charge=10),n==="fetch"&&(e.fetchIn=1),oa(!0)}Ce.carry.hp+=Cn[n].heal||0,Ce.n++,oa()}}var zM=()=>Ce.mode==="daily"?Op(Ce.day,Ce.last?.g||Tn("daily"),Ce.last?.total||Tn("daily").score):Ju({foes:Ce.foes,rules:Ce.rules||[],difficulty:Ce.difficulty||Oi},Ce.last?.total);function BM(n){let e=et,{parts:t,total:i}=Zu(e),s=Ce.mode;if(li(n?"upgrade":"crash",.75),s==="overtime"&&n){Ce.score+=i;let a=Wl(Ce.seed,Ce.n+1);return Ce.carry={hp:xi(e.maxHP,e.hp+14),charge:e.charge},Tx("Shift "+Ce.n+" done  \u2022  +"+Pn(i),"Pick a <span>perk</span>","<b>Next, shift "+a.n+":</b> "+cs(a.foes)+" "+a.rules.map(ju).join(""))}if(s==="overtime"||s==="inbox"){let a=s==="inbox"?e.director.wave:Ce.n,c=Ce.score+(s==="inbox"?Ru(e.points):i),h=Tn(s),f=h.score&&c>h.score;h.score>=c||ki(s,{n:a,score:c}),Ce.last={g:e,total:c};let u=s==="inbox"?[["Reached wave",a],["Mail handled",e.director.read],["Best streak",e.bestStreak],["Perks",Ce.owned.length]]:[["Reached shift",a],["Shifts finished",a-1],["Perks",Ce.owned.length],["Near misses",e.grazes]];return kn("loss over",ef({art:s==="inbox"?2:0,over:s==="inbox"?"Inbox Zero":"Overtime",title:s==="inbox"?"Marked as <span>unread</span>":"Clocked <span>out</span>",quip:s==="inbox"?"You were removed from the thread. The thread continues.":xn[ls(e.boss.type)].loss,parts:u,total:c,record:f,scale:xi(5,Au(a/(s==="inbox"?3:2))),buttons:kt("Go again","mode-"+s)+st("Modes","modes")+st("Menu")}),"",h.n?"Best   "+(s==="inbox"?"Wave ":"Shift ")+Kr(h.n,a):"")}Ce.last={g:e,total:i};let r=!1;if(s==="pairs"){let a=Tn("pairs"),c=a[Ce.pair]||0;r=c>0&&i>c,n&&i>c&&ki("pairs",{...a,[Ce.pair]:i})}if(s==="daily"){let{day:a}=Ce,c=Tn("daily");r=c.key===a.key&&i>c.score,(c.key!==a.key||r)&&ki("daily",{key:a.key,score:i,result:e.result,endTime:e.endTime,hp:e.hp});let h=Tn("attendance");n&&h.last!==a.number&&ki("attendance",{last:a.number,n:h.last===a.number-1?h.n+1:1})}let o=s==="pairs"&&n&&Ce.pair<Os.length-1?kt("Next match","pair-"+(Ce.pair+1))+st("Rematch","retry"):kt(n?"Rematch":"Retry","retry");kn((n?"victory":"loss")+" over",ef({foes:Ce.foes,over:s==="daily"?"Daily stand-up  \u2022  #"+Ce.day.number:s==="pairs"?"Double-booked":"Custom invite",title:n?"Meeting <span>adjourned</span>":"Motion <span>denied</span>",quip:n?xn[ls(e.boss.type)].ko:xn[ls(e.boss.type)].loss,parts:t,total:i,record:r,beat:Ce.beat,buttons:o+st(s==="daily"?"Share result":"Challenge a colleague","share")+st(s==="pairs"?"Matches":"Modes",s==="pairs"?"mode-pairs":"modes")+st("Menu")}),n?"KO in "+ar(e.endTime)+"   \u2022   "+e.grazes+" near misses":"Move sideways to dodge",Ku[xi(5,Au(e.promotions?5:e.style))])}function Ax(n){if(Ce.mode!=="story")return BM(n);let e=et.data,t=e.id,i=et.endTime,s=or[t];n&&((!s||s>i)&&(or[t]=i,ki("duels",or)),!Jr&&Mn<9&&(yi=Mn+1,ki("round",yi)),(Mn===8||yi===9)&&ki("secret",!0)),li(n?"upgrade":"crash",.75);let r=Mn<8?kt("Next \u2022 "+Ln(Si[Mn+1]),"nextboss"):Mn===9?kt("Game modes","modes"):Jr?kt("Episodes","choose"):kt("Jesse\u2019s review","review");kn(n?"victory":"loss",'<section class="result"><div class="spot">'+Gi(t)+"</div><div>"+xr(op(Mn)+"   \u2022   "+e.room)+"<h2>"+Ln(t)+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+ar(i)+"   \u2022   "+et.hp+" HP left   \u2022   "+et.parries+" counters   \u2022   "+et.grazes+" near misses   \u2022   "+Pn(Zu(et).total)+" points":e.tip)+'</p><div class="row">'+(n?r:kt("Retry","retry"))+st(n?"Rematch":"See intro",n?"retry":"intro")+(n?"":cr())+(n&&Jr&&Mn===8?"":st("Episodes","choose"))+st("Menu")+"</div></div></section>",n?"Rival defeated":"Move sideways to dodge",aa()+" / 9   DEFEATED")}function GM(){kn("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+kt("Episode X","duel-9")+"</div>"+ip()+'<div class="row">'+st("Main menu")+st("Pet Jesse","pet")+st("Game modes","modes")+bx("jesse")+"</div></section>","Unlocked   /   Episode X: something in the server room woke up","Campaign complete"),sp("jesse"),li("jesse",.83)}function Ex(){_x=performance.now(),kn("crawl",Kp,"","");let n=wn.querySelector("canvas").getContext("2d");for(let e=0;e<520;e++){n.fillStyle=e%9?"#ffffff":"#ffe7a8",n.globalAlpha=.25+Math.random()*.75;let t=Math.random()**4*2.6+.5;n.fillRect(Math.random()*1600,Math.random()*900,t,t)}wn.querySelector(".scroll").addEventListener("animationend",()=>{Gt==="crawl"&&Is(0)})}function Dl(){if(!An||et.result)return;let n=et,e=Ce.mode==="overtime"||Ce.mode==="inbox",t=Ce.mode==="story",i=n.director?"the inbox":cs(n.living.map(s=>s.type));kn("pause",'<div class="paused">'+xr("On hold  /  "+n.data.room)+"<h2>Beat <span>"+i+'</span></h2><p class="tip">'+(n.director?"Green mail on a hook is phishing. Let it go past. Everything else, shoot.":n.boss.data.tip)+"</p>"+rp()+'<div class="row">'+kt("Resume","resume")+st("Sensitivity "+Ru(Ps*100)+"%","sensitivity")+st(tp(),"music")+(e?st("Clock out","quit"):st("Retry","retry"))+(t?st("Episodes","choose"):"")+st("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function Rx(){let n={play:li,finish:Ax},e=Ce.mode;if(e==="story")return new Tr(Mn,n,{tune:Fs({difficulty:Oi})});if(e==="inbox")return new Tr(ls("yariv"),n,{foes:["yariv"],mode:e,seed:Ce.seed,tune:Fs({difficulty:Oi})});if(e==="overtime"){let t=Ce.shift=Wl(Ce.seed,Ce.n);return new Tr(ls(t.foes[0]),n,{foes:t.foes,mode:e,tune:Pp(t,Ce.owned,Oi),carry:Ce.carry||{}})}return new Tr(ls(Ce.foes[0]),n,{foes:Ce.foes,mode:e,tune:Dp(Ce.foes,Ce.difficulty||Oi,Ce.rules)})}var VM=()=>{let n=Ce.mode,e=n==="overtime"?Ce.shift.rules:Ce.rules||[];return[n==="story"?op(Mn):n==="overtime"?"Overtime  /  Shift "+Ce.n:n==="inbox"?"Inbox Zero":n==="daily"?"Daily  #"+Ce.day.number:n==="pairs"?"Double-booked":"Custom invite",e]};function oa(n=!1){if(wu=!0,!n)try{Gt!=="intro"&&Gt!=="briefing"&&(Il={}),et=Rx(),Mn=et.level,ln&&(Gt==="intro"||Gt==="briefing")&&!et.director&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(et.introTime=.86),Ce.mode==="overtime"&&et.pop("SHIFT "+Ce.n+"   /   "+cs(et.foes.map(i=>i.type)).toUpperCase(),1.6),Yd(et),bu(et)}catch(i){console.error(i),kn("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+kt("Menu","home")+"</div>");return}if(Nu(),ln||Cx(),rr=null,Zd.hidden=!0,Qn.hidden=!1,Gt="game",An=!0,!n){let i=et.data,s=i.id==="yariv"?'<span class="duo">'+Gi("yariv")+Gi("jesse")+"</span>":Gi(i.id);ue("reveal").innerHTML=s+"<div><b>"+Ln(i.id)+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+i.enrage+'</h3><p id="punchline">'+(i.phaseTip||i.line)+"</p></div>",ue("others").innerHTML=et.foes.length>1?et.foes.map(r=>'<div style="--color:'+r.data.color+'"><span>'+Ln(r.type)+"</span><i></i></div>").join(""):""}let[e,t]=VM();ue("stage").innerHTML=e+"<span>"+et.data.room+"</span>",ue("rules").innerHTML=t.map(ju).join("")+(Ce.owned||[]).map(i=>'<span class="chip own" title="'+Cn[i].name+'">'+gr(Cn[i].icon)+"</span>").join(""),Qn.classList.toggle("mail",!!et.director),Qn.classList.toggle("crowd",et.foes.length>1),n||(ue("lastHP").style.transition="none",Fi(ue("lastHP"),1),Qd=!1),$r(),Lx(),ep=performance.now()}var Qd=!1,wu=!1;function HM(){wu||setTimeout(()=>{if(!(wu||An||!["intro","briefing"].includes(Gt))){wu=!0;try{let n=Rx();Yd(n),bu(n)}catch{}}},420)}function Tu(n){if(!n)return;Pu(),wt(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":Ex();break;case"skip":Is(0);break;case"modes":ap();break;case"mode":lp(t);break;case"pair":FM(+t);break;case"perk":kM(t);break;case"face":px(On.foes,t,3),Mu(!0);break;case"rule":px(On.rules,t,12),Mu(!0);break;case"tempo":On.difficulty=t,Mu(!0);break;case"play":if(!On.foes.length)break;Ce={mode:"invite",foes:On.foes.slice(),rules:On.rules.slice(),difficulty:On.difficulty},oa();break;case"copyinvite":On.foes.length&&mx(Ju(On),wn.querySelector("[data-cmd=copyinvite]"));break;case"share":mx(zM(),wn.querySelector("[data-cmd=share]"));break;case"quit":et.result="lose",et.endTime=et.time,Ax(!1);break;case"pace":{let i=Object.keys(Mi);Oi=i[(i.indexOf(Oi)+1)%i.length],ki("difficulty",Oi),Rt(wn.querySelector("[data-cmd=pace]"),"Pace: "+Mi[Oi].name),ue("foot").textContent=Mi[Oi].blurb;break}case"continue":Is(yi);break;case"choose":Sx();break;case"reels":jd(0);break;case"next":case"prev":jd(ks.indexOf(rr.h)+(e==="next"?1:-1));break;case"pet":rr&&(rr.pet=1),li("jesse",.9),ue("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":(+t<9||Iu())&&Is(+t,!0);break;case"nextboss":Is(Mn+1,Jr);break;case"intro":Is(Mn,Jr);break;case"review":GM();break;case"go":case"retry":oa();break;case"resume":oa(!0);break;case"music":{if(ci)vx();else{let i=[0,25,50,80,100];Cs=i[(i.indexOf(Cs)+1)%i.length],ki("music",Cs),Rt(wn.querySelector("[data-cmd=music]"),tp())}break}case"sensitivity":{let i=[.35,.5,.7,1,1.35,1.7];Ps=i[(i.indexOf(Ps)+1)%i.length],ki("sensitivity",Ps),Rt(wn.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+Ru(Ps*100)+"%");break}default:np()}}wn.addEventListener("click",n=>Tu(n.target.closest("[data-cmd]")?.dataset.cmd));var ai={},jt={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},la=new kl,Yr=!1,Su=!1;function Cx(){if(!Zr.requestPointerLock||document.pointerLockElement||Yr)return;Yr=!0;let n=e=>{if(An&&!ln&&e?.name==="NotSupportedError")try{Zr.requestPointerLock()?.catch(()=>{Yr=!1});return}catch{}Yr=!1};try{Zr.requestPointerLock({unadjustedMovement:!0})?.catch(n)}catch(e){n(e)}}function cp(){la.flush(jt,Ps),et.trigger(jt)}var Nl=!1,lr=null,jr=null,Lu=0,Du=0;function Nu(){la.reset(),Object.keys(ai).forEach(n=>delete ai[n]),Nl=!1,lr=jr=null,Lu=Du=0,jt.mx=jt.my=0,jt.doDash=jt.doJump=!1,ue("stick").firstChild.style.transform=""}function WM(){Gt="intermission",An=!1,Kd(),Nu(),document.pointerLockElement&&document.exitPointerLock(),ue("advance").focus({preventScroll:!0})}function Ix(){Gt!=="intermission"||!et.cutIn||(Nu(),et.continueFight(),Pu(),wt(275,640,.092,"square",.037),oa(!0))}ue("advance").onclick=Ix;ue("pause").onclick=Dl;document.addEventListener("keydown",n=>{if(n.code==="KeyV"&&!n.repeat){ue("audio").click();return}if(Gt==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&Ix();return}if(!An){if(n.repeat)return;let e=[...wn.querySelectorAll(".tile:not(:disabled)")];if(e.length){if(/^[0-9]$/.test(n.key)){e[(Number(n.key)+9)%10]?.click();return}let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.code];if(t){if(n.preventDefault(),!e.includes(document.activeElement)){e[0].focus();return}let i=document.activeElement.getBoundingClientRect(),s=1/0,r=null;for(let o of e){let a=o.getBoundingClientRect(),c=a.x+a.width/2-i.x-i.width/2,h=a.y+a.height/2-i.y-i.height/2,f=c*t[0]+h*t[1],u=Math.abs(c*t[1]+h*t[0]);f>9&&f+u*3<s&&(s=f+u*3,r=o)}r?.focus();return}}if(Gt==="crawl"&&["Enter","Space","Escape"].includes(n.code)){n.preventDefault(),Tu("skip");return}if(n.code==="Escape")if(["pairs","custom","briefing"].includes(Gt))Gt==="briefing"&&Ce.mode==="pairs"?lp("pairs"):ap();else{if(Gt==="perks")return;Gt==="pause"||Gt==="choose"&&wn.querySelector("[data-cmd=resume]")?Tu("resume"):np()}else Gt==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?Tu(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&wn.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(yx(),ai[n.code]=!0,n.code){case"Escape":case"KeyP":Dl();break;case"ShiftLeft":case"ShiftRight":jt.doDash=!0;break;case"Space":case"KeyJ":jt.doJump=!0;break;case"KeyF":cp();break;case"KeyQ":et.ability();break;case"KeyE":et.swap();break;case"KeyR":et.refill();break;case"Digit1":case"Digit2":case"Digit3":et.equip(Number(n.key)-1);break}});document.addEventListener("keyup",n=>delete ai[n.code]);document.addEventListener("pointerlockerror",()=>{Yr=!1});document.addEventListener("pointerlockchange",()=>{let n=Su;Yr=!1,Su=document.pointerLockElement===Zr,la.reset(),jt.mx=jt.my=0,Su&&(!An||ln)?document.exitPointerLock():n&&!Su&&An&&!ln&&Dl()});document.addEventListener("visibilitychange",()=>{document.hidden&&Dl(),$r()});window.addEventListener("blur",()=>Dl());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});Zr.oncontextmenu=n=>n.preventDefault();document.addEventListener("pointerdown",yx,!0);Zr.onpointerdown=n=>{An&&(n.pointerType==="mouse"&&!Cu?(n.button===2&&et.swap(),n.button===0&&(Nl=!0,cp()),ln&&(ln=!1,Qn.classList.remove("touch")),Cx()):(n.clientX<innerWidth*.42&&lr==null?(lr=n.pointerId,hp(n)):jr=n.pointerId,Zr.setPointerCapture(n.pointerId)))};var Eu={};function hp(n){let e=ue("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=Kr(1,Math.hypot(t,i)/(.38*e.width));Lu=t/s/(.38*e.width),Du=-i/s/(.38*e.width),ue("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{Eu[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(An){if(n.pointerType==="mouse"){if(ln||Yr&&!document.pointerLockElement)return;let e=n.getCoalescedEvents?.();if(e?.length)for(let t of e)la.move(t.movementX,t.movementY);else la.move(n.movementX,n.movementY)}else if(lr===n.pointerId)hp(n);else if(jr===n.pointerId){let e=Eu[n.pointerId];if(!e)return;jt.mx+=(n.clientX-e[0])*3.6*Ps/Kr(innerWidth,innerHeight*.71),jt.my+=(n.clientY-e[1])*1.18*Ps/innerHeight,Eu[n.pointerId]=[n.clientX,n.clientY]}}});function Px(n){delete Eu[n.pointerId],(n.pointerType==="mouse"||n.target===ue("blast"))&&(Nl=!1),lr===n.pointerId&&(lr=null,Lu=Du=0,ue("stick").firstChild.style.transform=""),jr===n.pointerId&&(jr=null)}document.addEventListener("pointerup",Px);document.addEventListener("pointercancel",Px);ue("stick").onpointerdown=n=>{lr=n.pointerId,n.target.setPointerCapture(lr),hp(n)};ue("blast").onpointerdown=n=>{jr==null&&n.pointerType!=="mouse"&&(jr=n.pointerId),n.target.setPointerCapture(n.pointerId),Nl=!0,cp()};ue("jump").onpointerdown=()=>jt.doJump=!0;ue("dash").onpointerdown=()=>jt.doDash=!0;ue("power").onpointerdown=()=>et.ability();ue("swap").onpointerdown=()=>et.swap();function Rt(n,e){n.textContent!==e&&(n.textContent=e)}var Uu=n=>ue(n).querySelector(".meter i"),XM=Uu("vitals"),qM=Uu("boss"),YM=Uu("skill"),ZM=Uu("gun"),Fi=(n,e)=>n.style.transform="scaleX("+e+")";function Lx(){let n=et,e=n.boss,t=n.director,i=n.foes.length>1,s=n.cutIn;ue("rage").hidden===s&&(ue("rage").hidden=!s,Qn.classList.toggle("intermission",s),s&&WM()),Ce.mode!=="story"&&$d()!==Qd&&(Qd=$d(),$r());let r=ue("stage").firstElementChild;t?Rt(r,t.rest>0&&t.wave?"Coffee break":t.left+" unread"):!i&&n.jesse?Rt(r,e.type==="yariv"?"Dodge Jesse  /  Hit Yariv":"Dodge Jesse too"):!i&&e.type==="gal"&&Rt(r,"Week "+e.week+"  /  "+(e.reserve?"On base":"In office"));let o=n.foes.find(C=>C.wind>0&&!C.downAt),a=!!o,c=n.foes.flatMap(C=>C.zones),h=c.some(C=>df(C,n.p)),f=t?t.size?t.left/t.size:0:e.hp/e.max;Rt(ue("bossName"),t?t.wave?"Wave "+t.wave+"   /   "+t.title:"Checking for new mail\u2026":Ln(e.type)+(e.type==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+Math.ceil(100*f)+"%"),i&&[...ue("others").children].forEach((C,E)=>{let R=n.foes[E];Fi(C.lastElementChild,R.hp/R.max),C.className=R.downAt?"out":R===e?"on":""}),Ug(n,ue("cracks"),ue("denied")),Dg(n,ue("sprint")),Lg(n,ue("radar"),Al()),Ng(n,ue("threats"),Al()),n.time>.025&&(ue("lastHP").style.transition=""),Fi(ue("lastHP"),xi(1,f));let u=n.boost>0,d=n.tune.bolt,g=n.streak%d===d-1;Qn.classList.toggle("approach",!!n.introTime),Qn.classList.toggle("boosted",u),Qn.classList.toggle("knockout",n.result==="win"),Qn.classList.toggle("focus",n.focus>0),Qn.classList.toggle("critical",!!n.crit),Qn.classList.toggle("chargedShot",g),ue("runner").classList.toggle("empty",!!n.dash),Fi(ue("runner").querySelector("i"),1-xi(1,n.dash/n.tune.dash)),Rt(ue("dashStatus"),n.dash?"Dash "+ar(n.dash):ln?"Dash ready":"Shift  /  Dash"),Rt(ue("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+ar(n.high):n.sticky?"STICKY FLOOR":n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),Rt(ue("chain"),!n.result&&n.streak>=3?g?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),ue("chain").style.opacity=xi(1,n.streakTime*4),ue("chain").style.transform="skew(-8deg) scale("+(1+(e.hit||0)*.85)+")";let l=mr(n);Rt(ue("rank"),Ku[l]),Rt(ue("points"),Pn(n.points+(Ce.score||0))),Rt(ue("times"),"x"+$u(n).toFixed(2).replace(/0$/,"")),Fi(ue("flair").querySelector("i"),n.promoted?n.promoted/5:n.style-l),ue("flair").dataset.rank=l,ue("flair").style.scale=1+n.rankUp*.4,Fi(qM,xi(1,f)),Fi(XM,n.hp/n.maxHP),Fi(YM,n.charge/10),Fi(ZM,n.ammo/n.cap),ue("boss").classList.toggle("mad",!t&&e.enraged),ue("hit").hidden=!n.hit,ue("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let x=Ql(n)||nc(n);ue("target").style.color=x?"#70fff6":n.onTarget()?"#ffdf42":"#fff",ue("target").classList.toggle("lob",n.gun===2);let p=ue("warning");if(p.hidden=!a,a){let C=o;Rt(p.firstChild,(i?Ln(C.type)+"  \u2022  ":"")+C.label),p.dataset.caller!==(C.delegate||"")&&(p.dataset.caller=C.delegate||"",p.querySelector("img")?.remove(),C.delegate&&p.insertAdjacentHTML("beforeend",Gi(C.delegate)));let E=C.zones.length?h?C.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":C.locked?"Now!":"Dodge the volley";["ruler","discs","return","serve","rally"].includes(C.move)&&(E="Shoot it back!"),C.move==="eggs"&&(E="Shoot the eggs!"),C.move==="papers"&&(E="Shoot the papers back!"),C.move==="prompt"&&(E="Keep strafing"),C.move==="horizon"&&(E="Jump the edge!"),(C.move==="soda"||C.move==="bread")&&(E="Leave the circles"),C.move==="monologue"&&(E="Find the green gap"),C.move==="hallucinate"&&(E="Dodge the solid ones");let R=C.move==="papers"?"he":"en";p.firstChild.lang!==R&&(p.firstChild.lang=R),(C.reserve||C.move==="riff"||C.move==="solo")&&(E="Jump or strafe"),(C.move==="fill"||C.move==="encore")&&(E=h?"Keep moving":"Clear!"),Rt(p.children[1],E),p.classList.toggle("clear",E==="Clear!"),p.classList.toggle("now",!!C.locked),Fi(p.children[2],C.wind/C.delay)}let m=n.talker||e,_=ac(_n(n.p,m)-n.p.a),M=ue("bubble");if(M.hidden=!n.talk||!!m.wind||!!m.downAt||Math.abs(_)>Al()*.95,!M.hidden){Rt(M,n.banter);let C=ux(m),E=C.x<-.12?1:-1,R=innerWidth<=innerHeight,L=R?12:Math.min(23,14*innerHeight/innerWidth+5),I=50+50*C.x+L*E;M.classList.toggle("right",E>0),M.style.left=Kr(20,xi(80,I))+"%",M.style.top=Kr(23,xi(41,50-50*C.y-(R?6:1)))+"%"}let v=o||e,A=ac(_n(n.p,v)-n.p.a),S=ue("behind");Rt(S,!t&&Math.abs(A)>Al()&&!n.result?A<0?"\u25C0  "+Ln(v.type):Ln(v.type)+"  \u25B6":""),S.classList.toggle("left",A<0),ue("blood").style.color=n.ouch?"#ff2025":"#39faf0",ue("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:h?.18:n.high?.12:0,h&&!n.shield&&!n.rush?ue("blood").style.color="#ff2840":!n.ouch&&n.high&&(ue("blood").style.color="#ffc21f"),Rt(ue("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let y=n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&n.time<5?ln?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":x?"Fire to return!":!t&&pr(n)&&!n.onTarget()?pr(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":n.time<6&&!a?ln?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"",b=ue("pounce");if(b.hidden=!n.jesse?.mark,!b.hidden){let C=!Wu(n);b.classList.toggle("clear",C),Rt(b.querySelector("span"),C?"Clear!":"Pounce \u2022 Dodge!"),Fi(b.querySelector("i"),Gl(n.jesse))}Rt(ue("hint"),n.result||a||n.popTime||!b.hidden?"":y),Rt(ue("hp"),n.hp+" HP"),Rt(ue("gunname"),u?"Rapid "+Math.ceil(n.boost)+"s":["CC-9000","Panini","PDF-614"][n.gun]),Rt(ue("ammo"),n.ammo+" / "+n.cap),Rt(ue("ability"),n.shield?"Shield active":n.charge===10?ln?"Tap shield":"Q   \u2022   Shield ready":"Shield"),Rt(ue("skill").children[1],n.shield?ar(n.shield):Ru(n.charge*10)+"%"),ue("skill").classList.toggle("charged",n.charge===10||n.shield>0),ue("vitals").classList.toggle("low",n.hp<n.maxHP*.34),ue("power").style.opacity=n.charge===10?1:.52,ue("dash").style.opacity=n.dash?.48:1,n.perkDue&&!n.result&&An&&(n.perkDue=!1,Tx("Wave "+t.wave+" cleared","Pick a <span>perk</span>","<b>"+Pn(n.points)+"</b> points so far"))}var ep=0;function Dx(n){requestAnimationFrame(Dx);let e=xi(.1,Kr(1e-4,(n-ep)/1e3));if(ep=n,rr&&Mx(e),!!An){for(la.flush(jt,Ps),jt.x=+!!ai.KeyD-+!!ai.KeyA+Lu,jt.y=+!!(ai.KeyW||ai.ArrowUp)-+!!(ai.KeyS||ai.ArrowDown)+Du,jt.turn=+!!ai.ArrowRight-+!!ai.ArrowLeft,jt.fire=!!(Nl||ai.KeyF);An&&e>0;){let t=xi(e,.02);et.step(t,jt),e-=t}An&&((!et.cutIn||ue("rage").hidden)&&bu(et),Lx())}}Promise.all([lx,document.fonts.load("32px Impactful"),document.fonts.load("24px Display"),document.fonts.load("48px Hebrew","\u05DB\u05E9\u05E8\u05D5\u05EA")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");ks.includes(t)?jd(ks.indexOf(t)):(gx=zp(e))?OM():e.has("daily")?wx():e.has("modes")?ap():["overtime","inbox","pairs","custom"].includes(e.get("mode"))?lp(e.get("mode")):e.has("levels")?Sx():Si.includes(e.get("boss"))?Is(Si.indexOf(e.get("boss")),!0):e.get("boss")==="amir"&&Iu()?Is(9,!0):np(),requestAnimationFrame(Dx)}).catch(n=>{console.error(n),wn.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
