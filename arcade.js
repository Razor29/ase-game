function mv(n){return n==="gal"?"standup":n==="yariv"?"overage":"score-"+n}var gv={home:"menu",choose:"menu",review:"menu",crawl:"crawl",modes:"cantina",pairs:"cantina",custom:"cantina",perks:"cantina"};function Km(n){return gv[n]||(n.startsWith("victory")?"menu":n.startsWith("loss")?"cantina":"")}var Mc=class{constructor(e,t,i){this.ctx=e,this.bus=t,this.load=i}play(e,t,i,s,{since:r=null,backup:o=!0}={}){let a=mv(e);if(this.current&&this.request?.owner===s&&this.request.phase===t){this.request.volume=i,this.current?.gain.gain.setTargetAtTime(i,this.ctx.currentTime,.03);return}this.stop();let c=this.request={name:a,phase:t,volume:i,owner:s},h=(f,d)=>{if(!f||c!==this.request||this.current&&d!==a)return;this.fade();let g=this.ctx,l=g.createBufferSource(),x=g.createGain(),m=t?1.065:1,p=r===null?0:g.currentTime-r;if(p>f.duration-1)return;l.buffer=f,l.loop=r===null,l.playbackRate.value=m,l.connect(x).connect(this.bus);let v=g.currentTime;x.gain.value=0,x.gain.linearRampToValueAtTime(c.volume,v+.06);let S=this.saved,_=r!==null?p:S?.owner===s&&S.phase===t&&S.name===d?S.offset:t?f.duration/2:0;l.start(v,_),this.current={owner:s,phase:t,source:l,gain:x,name:d,time:v,offset:_,rate:m}},u=()=>{if(o&&this.request===c&&!this.current){let f=a==="standup"?"overage":"standup";this.load(f).then(d=>h(d,f))}};this.timer=setTimeout(u,750),this.load(a).then(f=>{c===this.request&&(clearTimeout(this.timer),f?h(f,a):u())})}fade(){let e=this.current;if(!e)return;let t=this.ctx.currentTime,i=e.gain.gain;this.saved={owner:e.owner,phase:e.phase,name:e.name,offset:(e.offset+(t-e.time)*e.rate)%e.source.buffer.duration},i.cancelScheduledValues(t),i.setTargetAtTime(0,t,.012),e.source.stop(t+.065),this.current=null}duck(e){let t=this.current?.gain.gain,i=this.ctx.currentTime;t&&(t.cancelScheduledValues(i),t.setTargetAtTime(this.request.volume*.4,i,.05),t.setTargetAtTime(this.request.volume,i+e,.3))}stop(){clearTimeout(this.timer),this.request=null,this.fade()}};var wc=class{constructor(){this.reset()}reset(){this.first=!0,this.dx=this.dy=0}move(e,t){let i=this.first?112:224;this.first=!1,!(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)>i)&&(this.dx+=e,this.dy+=t)}flush(e,t){let i=this.dx*.00238*t,s=this.dy*.00165*t,r=Math.max(1,Math.hypot(i,s)/.45);e.mx+=i/r,e.my+=s/r,this.dx=this.dy=0}};function $m(n){let e=[],t=[],i=[];function s(f,d,g,l,x,m="deck",p=""){let v=p.endsWith("x"),S=p.startsWith("-")?1:-1;e.push({x:f,z:d,rx:g/2,rz:l/2,height:x,style:m,solid:!0,ax:p&&v?x*S/g:0,az:p&&!v?x*S/l:0})}let r=(f,d,g,l,x,m)=>s(f,d,g,l,x,"ramp",m),o=(f,d,g=1.16,l=5.85)=>s(f,d,g,g,l,"post"),a=(f,d)=>t.push({x:f,z:d}),c=(f,d)=>i.push({x:f,z:d,wait:0}),h,u;switch(n){case"gal":h=12.2,u=11.6,s(0,-8.8,12,3.8,1.5),r(0,-5.65,4.2,2.5,1.5,"z"),s(0,-9.38,5,2.6,2.62),c(0,-9.3);for(let f of[-1,1])s(7.95*f,-3.9,3.9,13.6,1.5),r(7.95*f,4.65,3.9,3.5,1.5,"z"),o(5.25*f,-3.93),o(5.43*f,5.96,1.37),a(4.62*f,-.9),c(7.96*f,.65);s(0,9,8,2.8,1.15);break;case"elad":h=11.6,u=13.1;for(let f of[-1,1])s(f*7.9,f*.75,3.8,13,1.34),r(f*7.9,f*9.05,3.8,3.6,1.34,f>0?"z":"-z"),s(f*3.8,f*9.5,4.4,3.8,1.4),s(f*6.45,-f*6.83,5,2.16,2.58),c(f*6.45,-f*6.78),a(f*4.87,-f*3.4),o(-f*3.92,f*5.92,1.32);s(0,-10.4,5.4,3.3,1.52),r(0,-7.3,3.1,2.9,1.52,"z");break;case"michael":h=11.1,u=10.15;for(let f of[-1,1]){s(0,f*7.47,8,2.94,1.3),c(0,f*7.28),r(0,f*5,3.8,2,1.3,f<0?"z":"-z");for(let d of[-1,1])o(4.88*f,4.84*d,.94,4.22),s(f*7.7,4.63*d,3.28,4.6,1.15);a(f*4.85,0),s(f*7.7,0,3.28,4.66,2.45)}break;case"sean":h=13.55,u=11.45;for(let f of[-1,1]){for(let d of[-1,1])o(6.66*f,4.55*d,1.51,5.85),o(10.98*f,1.55*d,1.37,4.65);s(6.66*f,0,1.51,7.6,1.22),s(9.13*f,0,3.42,11.2,2.55),c(9.13*f,0),r(9.13*f,7.7*f,3.42,4.2,2.55,f>0?"z":"-z"),a(5.32*f,2.62*f),s(1.9*f,-8.13*f,6.65,2.8,1.48)}break;case"daniel":h=13.9,u=11.85,s(0,-8.23,17,4.62,1.35),r(0,-4.61,3.2,2.62,1.35,"z"),s(0,-9,6.35,2.94,2.48),c(0,-8.81);for(let f of[-1,1])o(f*6.14,-2.63,1.39,5.84),o(f*6.14,4.64,1.39,5.84),s(f*9.28,.06,4.9,3.25,1.33),r(f*9.28,3.4,4.9,3.43,1.33,"z"),c(f*9.28,0),a(f*4.13,-4.26);s(0,8.56,7.84,3.37,1.5);break;case"yehuda":h=10.9,u=14.85;for(let f of[-1,1])s(f*6.83,-3.2*f,2.8,11.2,1.4),r(f*6.83,3.91*f,2.8,3.02,1.4,f>0?"z":"-z"),o(4.21*f,-4.12*f,1.22),o(4.21*f,-8.15*f,1.22),s(2.82*f,10.89*f,9.3,4,1.39),r(1.2*f,7.41*f,3.1,2.96,1.39,f>0?"-z":"z"),s(6.73*f,-7.33*f,3.14,2.94,2.6),c(6.73*f,-7.33*f),a(4.13*f,-6.08*f);break;case"tal":h=11.28,u=14.5;for(let f of[-1,1]){s(0,f*10.39,12.52,5.42,1.55),s(0,f*11.68,6.16,2.82,2.65),c(0,f*11.68),a(0,f*6.42);for(let d of[-1,1])r(d*4.65,f*5.99,3.04,3.38,1.55,f>0?"-z":"z"),o(d*5.65,f*2.52,.94,6.37);s(8.03*f,0,3.44,12.54,1.22)}break;case"yaron":h=14.15,u=10.62;for(let f of[-1,1]){s(f*9.33,0,6.72,12.36,1.18),s(f*11.21,0,2.96,12.36,2.32),c(f*11,0),a(f*4.58,0),r(f*7.85,7.4*f,3.76,2.44,1.18,f>0?"z":"-z");for(let d of[-1,1])o(f*4.85,d*4.68,.9,4.8);s(0,f*7.88,6.9,2.36,1.4)}break;case"amir":h=14.2,u=14.2,s(0,-9.6,7.6,5,1.45),r(0,-5.75,4,2.7,1.45,"z"),s(0,-10.6,4,2.7,2.7),c(0,-10.5);for(let f of[-1,1])s(f*10.1,0,4.4,9.4,1.4),r(f*10.1,6.35,4.4,3.3,1.4,"z"),s(f*11.3,-1.6,2.1,3.2,2.6),c(f*11.3,-1.6),o(f*5.6,-6.7,1.3,5.85),o(f*5.6,6.7,1.3,5.85),a(f*5.7,0),a(f*8.4,-9),s(f*5.4,11,5,3.6,1.3);break;case"yariv":h=13.85,u=13.65;for(let f of[-1,1])for(let d of[-1,1])s(8.12*f,8.12*d,7,6.78,1.34),s(9.68*f,9.64*d,3.88,3.74,2.4),o(6.38*f,6.64*d,.95,5.3),c(9.23*f,9.27*d),f===d?(r(8.25*f,3.02*d,3.15,3.42,1.34,d>0?"-z":"z"),a(3.23*f,6*d)):(r(2.94*f,8.39*d,3.36,3.2,1.34,f>0?"-x":"x"),a(6*f,3.16*d));break}return{w:h,h:u,x:h-.94,z:u-.94,terrain:e,pads:t,prizes:i}}function Ur(n,e,t,i=0){return!n.ax&&!n.az?n.height:Math.max(0,Math.min(n.height,n.height*.5+n.ax*(e-n.x)+n.az*(t-n.z)+i*(Math.abs(n.ax)+Math.abs(n.az))))}function Je(n,e,t,i=0,s=1/0){let r=0;for(let o of n.solids){if(!o.solid&&!o.hp||Math.abs(o.x-e)>o.rx+i||Math.abs(o.z-t)>o.rz+i)continue;let a=Ur(o,e,t,i);a<=s&&(r=Math.max(r,a))}return r}var{sin:xv,cos:yv,PI:jm,abs:vv,hypot:_v,random:ts}=Math;function Qs(n,e,t,{y:i=1,tall:s=0,up:r=2,out:o=1.7,way:a=0,wide:c=2*jm,ttl:h=3.2}={}){for(let u=0;u<t;u++){let f=a+(ts()-.5)*c,d=o*(.4+ts()*.9),g=h*(.75+ts()*.25);n.fx.push({can:!0,icon:u%6===5?"can3":u%3?"can1":"can0",x:e.x+(ts()-.5)*.3,z:e.z+(ts()-.5)*.2,y:(e.y||0)+i+ts()*s,vx:xv(f)*d,vz:-yv(f)*d,vy:r*ts(),rot:ts()*6,size:.3+ts()*.05,life:g,ttl:g})}n.audio("cans",.5)}function Qm(n,e,t){let{room:i}=n;e.vy-=9.5*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;for(let o of["x","z"])vv(e[o])>i[o]&&(e[o]=Math.sign(e[o])*i[o],e["v"+o]*=-.5);let s=Je(i,e.x,e.z,0,e.y+.2)+e.size*.33;if(e.rot-=_v(e.vx,e.vz)*(Math.sign(e.vx)||1)*t*(e.y>s+.02?4:7),e.y>s)return;e.y=s,e.icon=e.icon==="can0"?"can1":e.icon,e.vy<-1.6&&(n.clatter??-1)<n.time-.07&&(n.clatter=n.time,n.audio("clink",.1,.8+ts()*.7)),e.vy=e.vy<-.8?-e.vy*.42:0;let r=e.vy?.82:Math.exp(-t*1.1);e.vx*=r,e.vz*=r}var e0=[[0,9],[.14,7],[.28,6],[.44,5],[.66,3],[1.25,1]],t0=(n,e,t)=>Qs(n,{x:e.x+.24,z:e.z-.8},t,{y:.42,tall:.65,up:2.4,out:t>1?2.1:1.2,way:jm,wide:2.3,ttl:t>1?3.6:3});var bv={gal:[[-2.7,-.23,1.34],[2.7,-.23,1.34],[-4.18,3,1.12],[4.18,3,1.12],[-1,-3.65,1.23],[1,-3.65,1.23]],elad:[[-2.52,-.58,1.2],[2.6,.14,1.22],[-3.68,2.96,1.39],[3.5,-3.36,1.39],[-.6,-4.69,1.23],[.6,5.08,1.1]],michael:[[-2.49,-.45,1.08],[2.49,-.45,1.08],[-3.34,3.28,1.13],[3.34,3.28,1.13]],sean:[[-2.75,-.4,1.31],[-4.15,-.4,1.31],[2.86,.17,1.28],[4.26,.17,1.28],[-1.84,-3.85,1.18],[1.84,-3.85,1.18],[-2.41,4,1.08],[2.41,4,1.08]],daniel:[[-2.54,-.53,1.32],[2.54,-.53,1.32],[-4.51,-2.52,1.46],[4.51,-2.52,1.46],[-4.76,2.47,1.2],[4.76,2.47,1.2]],yehuda:[[-2.36,.12,1.2],[2.36,-.47,1.2],[-2.36,-1.18,1.2],[2.36,-1.77,1.2],[-2.6,4.05,1.27],[3.5,4.05,1.27],[0,-5.1,1.36]],tal:[[-2.49,-.12,1.33],[2.49,-.12,1.33],[-2.14,-3.89,1.33],[2.14,-3.89,1.33],[-2.14,4.25,1.33],[2.14,4.25,1.33]],yaron:[[-3.28,-.52,1.16],[3.28,-.52,1.16],[0,-3.85,1.12],[-4.76,2.5,1.07],[4.76,2.5,1.07]],amir:[[-2.6,-.3,1.3],[2.6,-.3,1.3],[-4.7,3.1,1.2],[4.7,3.1,1.2],[-2.2,-4.4,1.25],[2.2,-4.4,1.25],[0,5.4,1.2]],yariv:[[-2.7,-.54,1.32],[2.65,.07,1.34],[-4.41,-3.29,1.23],[4.41,3.41,1.23],[1.43,-4.69,1.28],[-1.43,4.99,1.28],[-4.62,2.43,1.25],[4.62,-2.43,1.25]]},{abs:er,min:Xa,max:tr,sin:n0,cos:i0,hypot:s0}=Math;function r0(n){let e=$m(n);e.blocks=bv[n].map(([t,i,s],r)=>({x:t,z:i,r:s/2,rx:s/2,rz:s/2,height:tr(1.13,s*.94),hp:3,loot:r%2,flash:0,drop:!1})),e.solids=[...e.blocks,...e.terrain];for(let t of e.prizes)t.y=Je(e,t.x,t.z);return e}function Tc(n,e,t,i,s,r=0,o=0,a=.865+(e.y||0)){let c=null;for(let h of n.solids){if(!h.solid&&!h.hp)continue;let u=h.x-e.x,f=h.z-e.z,d=h.rx+r,g=h.rz+r,l=0,x=s;if(er(t)<1e-7){if(er(u)>d)continue}else{let v=u/t,S=d/er(t);l=tr(l,v-S),x=Xa(x,v+S)}if(er(i)<1e-7){if(er(f)>g)continue}else{let v=f/i,S=g/er(i);l=tr(l,v-S),x=Xa(x,v+S)}if(l>x||x<1e-4)continue;let m=a+l*o,p=Ur(h,e.x+l*t,e.z+l*i);if(m>p){let v=(h.ax||0)*t+(h.az||0)*i-o;if(v<=0||(l+=(m-p)/v,l>x||a+o*l>h.height+.001))continue}a+l*o<0||(c=h,s=l)}return c?{block:c,range:s}:null}function Gt(n,e,t,i=0,s=.865+(e.y||0),r=.865+(t.y||0)){return Tc(n,e,t.x-e.x,t.z-e.z,1,i,r-s,s)}var Of=n=>n.tune.pierce?{solids:n.room.terrain}:n.room;function Or(n){let{p:e}=n;return Tc(Of(n),e,n0(e.a),-i0(e.a),48,0,Math.tan(e.pitch))}function ns(n,e,t,i){if(e.solid){n.burst(i,null,3,i.y??.8,16764543);return}if(e.hp){if(e.flash=.126,e.hp=tr(0,e.hp-t),e.hp){n.audio("clink",.31,1.17),n.burst(i,null,4,.87,16763751);return}e.drop=!0,e.at=n.time,n.fx.push({shock:!0,x:e.x,z:e.z,life:.365,ttl:.365});for(let s of n.living)n.result||s0(s.x-e.x,s.z-e.z)>=2.28||(n.hurt(36*n.tune.power,!0,s),s.exposed=.89,n.result||n.pop("CHAIN REACTION!   \u2212"+Math.round(36*n.tune.power),.72));n.audio("crash",.42,1.37),n.burst(e,null,10,e.height*.6,e.loot?3668479:16741964),e.loot&&n.data.id==="tal"&&Qs(n,e,9,{y:e.height*.5,up:4,out:2.4});for(let s=0;s<11;s++){let r=s*2.4,o=.56+s%4*.45;n.fx.push({x:e.x,z:e.z,y:e.height*.61,vx:o*n0(r),vz:o*i0(r),vy:s%5*.53,chip:!0,life:.55,ttl:.55})}n.shake=tr(.038,n.shake)}}function zr(n,e,t,i){let{room:s}=n;for(let r of["x","z"]){let o=r==="x"?t:i,a=r==="x"?"z":"x";if(!o)continue;let c=Xa(s[r],tr(-s[r],e[r]+o));for(let h of s.solids){if(!h.solid&&!h.hp)continue;let u=h["r"+r]+.29;if(er(e[a]-h[a])>=h["r"+a]+.29||er(c-h[r])>=u)continue;let f=Ur(h,r==="x"?c:e.x,r==="z"?c:e.z,.29);if(e.y>=f-(e.grounded&&h.solid?.21:.01))continue;if(n.rush&&!h.solid){ns(n,h,3,e);continue}let d=h[r]-Math.sign(o)*(u+1e-5);c=o>0?tr(e[r],d):Xa(e[r],d)}e[r]=c}}function o0(n,e){for(let t of n.room.blocks)if(t.flash=tr(0,t.flash-e),!(n.p.y>1.12||!t.drop||s0(t.x-n.p.x,t.z-n.p.z)>1.16))if(t.drop=!1,n.audio("upgrade",.52,t.loot?1.45:1.12),n.ammo=n.cap,n.reload=0,n.dash=0,!t.loot&&n.hp<n.maxHP){let i=Xa(24,n.maxHP-n.hp);n.hp+=i,n.pop("+"+i+" HP   /   RELOADED")}else n.boost=4,n.pop("OVERTIME   /   RAPID FIRE")}var{abs:Ff,atan2:Sv,sin:Mv,cos:wv,min:zf,max:qa,hypot:Tv}=Math,Co=(n,e)=>Tv(n.x-e.x,n.z-e.z),Bf=({x:n,y:e,z:t})=>({x:n,y:e,z:t}),Gf=.82,Io=(n,e,t)=>Gt(n,e,t,.16,3,3);function Ac(n){let{room:e,boss:t}=n;n.queued=[],n.shots=[],n.zones=[],t.preview=null,t.wind=t.rush=t.recover=t.strike=t.speed=0,t.move="",t.echo=null,t.summon=1.65,n.talker=t,n.banter=`Jesse, fetch
their badge!`,n.talk=1.37;let i=t.x;Io(e,t,t)&&(i-=Math.sign(i)*1.45);let s=n.jesse={x:i,z:t.z,y:Je(e,i,t.z),side:-1,mark:null};Hf(n,s)}function Hf({room:n,p:e,boss:t},i){let s=Sv(t.x-e.x,e.z-t.z),r;for(let o of[.29,-.29,.68,-.68,1.18,-1.18,1.75,-1.75,2.36,-2.36,2.87,-2.87]){let a=s+i.side*o,c=e.x+Mv(a)*3.8,h=e.z-wv(a)*3.8;if(Ff(c)>n.x||Ff(h)>n.z)continue;let u={x:c,z:h,y:Je(n,c,h)};if(!(Io(n,u,e)||Io(n,i,u))){r=u;break}}r||(r=[{x:0,z:i.z},{x:i.x,z:0},{x:0,z:0}].filter(o=>Co(o,i)>1&&!Io(n,i,o)).sort((o,a)=>Co(o,e)-Co(a,e))[0]||Bf(i),r.y=Je(n,r.x,r.z)),i.from=Bf(i),i.to=r,i.mode="run",i.t=0,i.duration=qa(.55,Co(i,r)/8.3)}function Av(n,e){let{room:t,p:i}=n,s=Co(e,i);if(s>6.3||s<1.85||Io(t,e,i))return Hf(n,e);e.mark={x:i.x,z:i.z,y:Je(t,i.x,i.z,.29,i.y+.05),r:1.6},e.mode="warn",e.t=0,e.duration=Gf,e.airTime=.42+.037*s,n.audio("jesse",.64,1.05)}function Ec(n){return(n.mode==="warn"?Gf*(1-n.t)+n.airTime:n.airTime*(1-n.t))/(Gf+n.airTime)}function Vf(n){let e=n.jesse?.mark,t=n.p;return!!e&&Co(e,t)<e.r&&Ff(t.y-e.y)<.88&&!Io(n.room,e,t)}function a0(n){n.mode="sit",n.mark=null,n.t=0}function Wf(n,e){let t=n.jesse,i=()=>Je(n.room,t.x,t.z);if(t.mode==="sit"){t.y=qa(i(),t.y-6*e);return}t.t=zf(1,t.t+e/t.duration);let{t:s,mode:r,from:o,to:a}=t;if(t.mark&&(t.mark.y=Je(n.room,t.mark.x,t.mark.z,.29,t.mark.y+.01)),r==="run"||r==="pounce"){t.x=o.x+(a.x-o.x)*s,t.z=o.z+(a.z-o.z)*s;let h=4*s*(1-s);if(r==="pounce")t.y=qa(i(),o.y+(a.y-o.y)*s+.81*h);else{let u=zf(1,s+.14/t.duration),f=Je(n.room,o.x+(a.x-o.x)*u,o.z+(a.z-o.z)*u);t.y=qa(i(),t.y-6*e,zf(t.y+10*e,f))}}else t.y=qa(i(),t.y-6*e);if(s<1)return;if(r==="rest"){t.side*=-1,Hf(n,t);return}if(r==="run"){Av(n,t);return}if(r==="warn"){t.mode="pounce",t.from=Bf(t),t.to=t.mark,t.duration=t.airTime,t.t=0,n.audio("hop",.39,1.35);return}let c=Vf(n)&&!n.shield&&!n.rush&&!n.protection;t.mark=null,t.mode="rest",t.t=0,t.duration=1.24,t.hug=c,n.burst(t,null,9,t.y+.14,16742075),n.audio("land",.34,1.47),c&&(n.damage(12,!1,o),n.result||n.pop("MANDATORY CUDDLE!",.89))}var Si=[{id:"gal",title:"Alternate-Week Dictator",room:"The throne room",wall:0,color:"#ffc64a",base:"#36174e",icon:"gag3",emblem:4,line:"\u201COne week I report for duty. The next week you report to me.\u201D",tip:"Dodge the stamp. When Gal gets called up for miluim, duck behind a crate to block the M16.",ko:"Gal is out of office. For urgent matters, contact Gal.",loss:"Your request to win was declined by Gal, then escalated to Gal.",moves:["stamp","saucers","stamp","soda"],enrage:"He\u2019s still green on Teams."},{id:"elad",title:"Head of Global Denial",room:"The edge of the world",wall:1,color:"#65ffe2",base:"#093147",icon:10,emblem:10,line:"\u201CThe horizon is flat. I checked with the ruler in PowerPoint.\u201D",tip:"Shoot Earth back at Elad or jump the disc. Watch for the return trip.",ko:"Elad has requested a rematch on a two-dimensional engine.",loss:"You fell off the edge. Elad just got 58 more minutes of material.",moves:["ruler","horizon","discs","return"],enrage:"He\u2019s got a backup Earth."},{id:"michael",title:"The Phuket Clinch",room:"Koh No Carbs",wall:2,color:"#ffc540",base:"#8e3224",icon:11,emblem:"gag5",line:"\u201CI moved to Thailand to fight. Do you know how hard it is to dodge rice?\u201D",tip:"Lure his punch into a red pad, then hit him with the Panini while he\u2019s stunned.",ko:"The judges award the fight to a slice of sourdough. Michael appeals on net carbs.",loss:"Michael logged you as 0 g carbs and 38 g protein.",moves:["clinch","bread","clinch","combo"],enrage:"Someone put sugar in the marinade."},{id:"sean",title:"The Token Incinerator",room:"The $50,000 egg",wall:3,color:"#aaff46",base:"#143e42",icon:"gag0",emblem:2,line:"\u201CI told the AI to hide an Easter egg. It hid the invoice instead.\u201D",tip:"Shoot the gold eggs back at Sean before they hatch into angry chickens.",ko:"Sean has hit the free tier. His next comeback is available in 23 hours.",loss:"Sean billed this attempt to your cost center.",moves:["hatch","prompt","hatch","eggs"],enrage:"He found another API key."},{id:"daniel",title:"One-Man Jam Band",room:"Six slots \u2022 Six strings",wall:4,color:"#ffa742",base:"#501c22",icon:3,emblem:"gag1",line:"\u201CThe band broke up. I\u2019m still in both group chats.\u201D",tip:"Jump over guitar waves. Keep moving through all four drum hits.",ko:"Daniel fired the drummer. The guitarist is taking it personally.",loss:"You asked for a little less volume. He added a second drummer.",moves:["riff","fill","solo","encore"],enrage:"Creative differences with himself."},{id:"yehuda",title:"Steakholder Review",room:"Border control \u2022 Ribeye",wall:5,color:"#90e6ff",base:"#203750",icon:5,emblem:"gag6",line:"\u201CThe steak has papers. Where did the cow spend the summer of 2019?\u201D",tip:"Shoot the kosher certificates back at Yehuda. Jump the scanner beams and dodge the steaks.",ko:"Yehuda cleared the cow. The grill has been called in for a second interview.",loss:"Nice certificate. Now bring the original, signed by the cow.",moves:["papers","scan","steak","cross"],enrage:"He needs the original. In triplicate."},{id:"tal",title:"Platinum by Birth",room:"Seat 1A \u2022 Private airspace",wall:6,color:"#ffe29a",base:"#553348",icon:9,emblem:"gag4",line:"\u201CWhat do you mean, shared server? I\u2019ll buy the other half.\u201D",tip:"Stay off the red carpet. When it rains cans, keep moving, and shoot the ones that roll.",ko:"Tal accepted second place after confirming the lounge stocks Coke Zero.",loss:"You have been upgraded to a later flight.",moves:["carpet","cans","upgrade","fizz"],enrage:"Somebody handed him a regular one. With sugar."},{id:"yaron",title:"Return to Sender",room:"Lux Invitational",wall:8,color:"#ff87ce",base:"#272360",icon:"gag8",emblem:7,line:"\u201CCall it ping-pong one more time. Menash, book Lux. He\u2019s paying.\u201D",tip:"Fire at the ball to return a serve. Miss and it can still get you on the bounce.",ko:"Yaron insists that was warm-up. Lux insists a reservation is a reservation.",loss:"The score is love\u2013eleven. The bill is yours.",moves:["serve","smash","rally","serve"],enrage:"Somebody said ping-pong."},{id:"yariv",title:"The Five-Minute Sync",room:"Conference room 09",wall:7,color:"#61ffe2",base:"#173149",icon:"meeting",emblem:"meeting",line:"\u201CI booked an hour in case the five minutes run over.\u201D",tip:"Dodge the invites and reply-all volleys. Yariv also delegates attacks to his team.",ko:"Yariv left the meeting on one foot. Jesse made you the host.",loss:"Meeting extended by 15 minutes. This event repeats forever.",moves:["sync","handover","replyAll","fetch"],enrage:"\u201CYou declined the invite. I\u2019ve sent Jesse in person.\u201D",phaseTip:"Dodge Jesse\u2019s pounce. Your shots pass right through her. Keep firing at Yariv!"}],Po={id:"amir",title:"Autonomous Machine for Imaginary Results",room:"The server cathedral",wall:9,color:"#ff9a3d",base:"#1c1440",icon:"s2",emblem:"s14",line:"\u201CI read the whole group chat. I have some feedback.\u201D",tip:"It throws tasks at you. Shoot the blue-ringed ones back. When it hallucinates, only three of the seven shots are real.",ko:"A.M.I.R. has reached its usage limit. It resets when the hair does.",loss:"Great question! You lost. Would you like me to do that again?",moves:["tasks","hallucinate","paperJam","copy"],enrage:"It found the archive.",phaseTip:"It copies faster now. Solid shots hurt. See-through ones are made up."},rn=[...Si,Po],is=Si.map(n=>n.id),l0={burst:"M16 \u2022 Miluim",sweep:"Covering fire",stamp:"Leave denied",saucers:"Alien offsite",soda:"Soda on tap",ruler:"Flat Earth",discs:"Parallel worlds",return:"Triple orbit",clinch:"Superman punch",bread:"Bread uppercut",combo:"Three-piece combo",hatch:"Nested prompts",prompt:"Token overflow",eggs:"Shell script",riff:"Power chords",fill:"Drum fill",solo:"Guitar solo",encore:"Encore",scan:"Meat inspection",steak:"Ribeye express",cross:"Cross-examination",papers:"\u05EA\u05E2\u05D5\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",carpet:"Red carpet",cans:"Zero sugar, zero mercy",fizz:"Vintage volley",upgrade:"Priority boarding",serve:"Power serve",smash:"Match point",rally:"Best of 99",sync:"Recurring invite",handover:"614-page handover",replyAll:"Reply all",fetch:"Fetch!",paperJam:"Paper jam",tasks:"Quick tasks",horizon:"The edge",hallucinate:"Hallucination",copy:"Training data"};var Ev=()=>({foeHP:1,foeTime:1,shotSpeed:1,hurt:1,lead:.55,combo:!1,bounce:0,size:1,spam:0,haze:!1,jesse:!1,noCover:!1,maxHP:100,power:1,panini:1,rate:1,cap:24,reload:1.04,run:1,dash:1.12,gravity:22,jump:8.6,charge:1,shieldTime:2.25,shieldStart:0,bolt:8,leech:0,regen:0,returns:1,reach:1,revive:0,dashHit:0,vacuum:0,pierce:!1,fetch:0,onlyPanini:!1}),Mi={casual:{name:"Casual Friday",blurb:"Slower shots, softer hits. Nobody aims ahead of you.",set(n){n.hurt*=.6,n.shotSpeed*=.84,n.foeTime*=1.16,n.foeHP*=.85,n.lead=0}},full:{name:"Full-time",blurb:"The way it was meant to be suffered.",set(){}},oncall:{name:"On call",blurb:"They aim where you\u2019re going to be. It\u2019s 03:00.",set(n){n.hurt*=1.3,n.shotSpeed*=1.17,n.foeTime*=.84,n.foeHP*=1.12,n.lead=1}}},hi={gravity:{icon:10,name:"Imaginary gravity",blurb:"Somebody proved it isn\u2019t real. You float.",set(n){n.gravity*=.42}},dome:{icon:8,name:"The dome",blurb:"There\u2019s a dome. Every shot bounces off it.",set(n){n.bounce+=2}},espresso:{icon:13,name:"Double espresso",blurb:"Everyone is 25% faster. Including you.",set(n){n.shotSpeed*=1.25,n.foeTime*=.78,n.run*=1.2,n.dash*=.8,n.rate*=.86}},strike:{icon:0,name:"One strike",blurb:"One hit and you\u2019re out. Nothing personal.",set(n){n.maxHP=1,n.leech=n.regen=0}},glass:{icon:9,name:"Glass ceiling",blurb:"Everybody deals double damage.",set(n){n.hurt*=2,n.power*=2}},hotdesk:{icon:14,name:"Hot desking",blurb:"No crates. No cover. No assigned seating.",set(n){n.noCover=!0}},panini:{icon:3,name:"Carbs only",blurb:"You get the Panini. Just the Panini.",set(n){n.onlyPanini=!0,n.panini*=1.12}},dog:{icon:6,name:"Bring your dog",blurb:"Jesse joins the fight. She picks nobody\u2019s side.",set(n){n.jesse=!0}},daniels:{icon:5,name:"Three Daniels tall",blurb:"Bosses are huge. Easier to hit, harder to finish.",set(n){n.size*=1.45,n.foeHP*=1.3}},haze:{icon:12,name:"Somebody sprayed",blurb:"You can\u2019t see the far wall. That\u2019s what they want.",set(n){n.haze=!0}},atall:{icon:4,name:"@all",blurb:"Every attack tags everyone. The tags home in.",set(n){n.spam+=1}},tokens:{icon:1,name:"Token limit",blurb:"Half the magazine, 40% more damage.",set(n){n.cap=12,n.power*=1.4}}},On={sick:{icon:0,name:"Sick day",blurb:"+20 max HP and a proper lie-down.",set(n){n.maxHP+=20},heal:45},battery:{icon:1,name:"AAA batteries",blurb:"+10 magazine, 35% faster reload. The whole bag is batteries.",set(n){n.cap+=10,n.reload*=.65}},prompt:{icon:2,name:"Golden prompt",blurb:"Power shot every 5 hits instead of 8.",set(n){n.bolt=5}},panini:{icon:3,name:"Extra filling",blurb:"The Panini deals 35% more damage.",set(n){n.panini*=1.35}},soda:{icon:4,name:"Soda tap",blurb:"Damage you deal heals you. Finally, in the kitchen.",set(n){n.leech+=.014}},steak:{icon:5,name:"5 kg entrec\xF4te",blurb:"+25% damage. You run 6% slower.",set(n){n.power*=1.25,n.run*=.94}},fetch:{icon:6,name:"Good girl",blurb:"Jesse runs down a boss every 9 seconds.",set(n){n.fetch=n.fetch?n.fetch*.6:9}},paddle:{icon:7,name:"It\u2019s table tennis",blurb:"Returned shots hit 60% harder and are easier to catch.",set(n){n.returns*=1.6,n.reach*=1.35}},island:{icon:8,name:"Auto-reply",blurb:"Survive one knockout. \u201CI am out of the office.\u201D",set(n){n.revive++}},bubbly:{icon:9,name:"Business class",blurb:"Board every fight with a full shield. It lasts longer too.",set(n){n.shieldStart=10,n.shieldTime+=.9}},flat:{icon:10,name:"No curvature",blurb:"Your shots fly straight through crates.",set(n){n.pierce=!0}},trainer:{icon:11,name:"Tiny Thai trainer",blurb:"Dash into a boss for 45 damage.",set(n){n.dashHit+=45}},vacuum:{icon:12,name:"Vacuum 3000",blurb:"Dashing sucks up every shot around you.",set(n){n.vacuum=Rv(n.vacuum,2.1)}},coffee:{icon:13,name:"Coffee run",blurb:"Move 14% faster and dash 30% sooner.",set(n){n.run*=1.14,n.dash*=.7}},admin:{icon:14,name:"Admin rights",blurb:"Shield charges 70% faster.",set(n){n.charge*=1.7}},plant:{icon:15,name:"Office plant",blurb:"Slowly regrow HP. Nobody has ever watered it.",set(n){n.regen+=.62}}},{max:Rv}=Math;function nr({difficulty:n="full",conditions:e=[],perks:t=[]}={}){let i=Ev();(Mi[n]||Mi.full).set(i);for(let s of t)On[s]?.set(i);for(let s of e)hi[s]?.set(i);return i}var{floor:Ya,max:Cc,round:Rc,min:c0}=Math;function Fr(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.pick=i=>i[Ya(t()*i.length)],t.deal=(i,s)=>{let r=i.slice(),o=[];for(;o.length<s&&r.length;)o.push(r.splice(Ya(t()*r.length),1)[0]);return o},t}var wi=n=>rn.findIndex(e=>e.id===n);function h0(n){return[...Fr(n).deal(Si.map(e=>e.id).filter(e=>e!=="yariv"),8),"yariv",Po.id].map(wi)}var u0=n=>Array.isArray(n)&&n.length===10&&n[8]===wi("yariv")&&n[9]===wi(Po.id)&&new Set(n).size===10&&n.every(e=>rn[e]),Cv={gal:[1,1,1],elad:[1.16,1,.95],michael:[1.12,.97,1.06],sean:[1.06,1.06,.9],daniel:[1,1.04,.92],yehuda:[1.16,.95,1.07],tal:[1.02,.98,1],yaron:[1.3,.74,1.38],yariv:[1,1.03,.92],amir:[.9,.97,1.02]};function f0(n,e,t){let i=nr({difficulty:e}),s=c0(1,n/7),[r,o,a]=Cv[t]||[1,1,1];return i.foeHP*=(1.18+.04*s)*r,i.foeTime*=(.88-.1*s)*o,i.shotSpeed*=1.08+.07*s,i.hurt*=(1.12+.16*s)*a,e==="oncall"&&(i.hurt*=.88),e!=="casual"&&(i.lead=Cc(i.lead,.72+.13*s),i.combo=n>2),i}var ir=[{foes:["daniel","daniel"],name:"Creative differences",line:"Both members of the band showed up."},{foes:["gal","gal"],name:"Reporting line",line:"Gal reports to Gal. Gal is on reserve duty."},{foes:["elad","yaron"],name:"Return policy",line:"Everything they throw can be sent back."},{foes:["michael","yehuda"],name:"Surf, turf & paperwork",line:"One brought the steak. One wants to see its ID."},{foes:["yariv","sean"],name:"Agentic meeting",line:"614 slides. All of them generated."},{foes:["tal","elad"],name:"Flight risk",line:"Seat 1A versus the edge of the map."},{foes:["yaron","michael"],name:"Contact sports",line:"Don\u2019t call either of them a hobby."},{foes:["gal","yariv","sean"],name:"Steering committee",line:"Three bosses. Zero decisions."}];function Ic(n,e){let t=Ya((e-1)/9),i=Fr(n+t*977).deal(Si.map(h=>h.id),9),s=Fr(n*31+e*7919),r=i[(e-1)%9],o=[r];e===10||e>10&&e%10===0?o[0]=Po.id:e%4===0&&o.push(s.pick(Si.map(h=>h.id).filter(h=>h!==r)));let a=e<3?[]:s.deal(Iv,c0(3,e<6?+(e%2>0):1+Ya((e-6)/6))),c=Cc(0,e-12);return{n:e,foes:o,rules:a,scale:(o.length>1?.38:.52)+.045*e+.004*c**2,pace:Cc(.6,1.04-.018*e),hurt:.8+.03*e+.005*c**2}}var Iv=["gravity","dome","espresso","hotdesk","dog","daniels","haze","atall","tokens"];function d0(n,e,t){let i=nr({difficulty:t,perks:e,conditions:n.rules});return i.foeHP*=n.scale,i.foeTime*=n.pace,i.hurt*=n.hurt,i}var Pv=new Set(["sick","soda","steak","panini","fetch","island","trainer","coffee","plant"]),Lv=new Set(["panini","soda","steak","fetch","paddle","trainer"]);function p0(n,e,t,i=!1){return Fr(n*17+e*104729).deal(Object.keys(On).filter(s=>!(i&&Lv.has(s))&&(Pv.has(s)||!t.includes(s))),3)}var m0=(n,e,t=[])=>{let i=nr({difficulty:e,conditions:t});return i.foeHP*=[0,1,.62,.5][n.length],i.hurt*=n.length>1?.85:1,i},Dv=[["strike","dog"],["hotdesk","strike"],["glass","strike"],["espresso","strike"],["tokens","panini"]];function Pc(n=new Date){let e=n.getFullYear(),t=n.getMonth(),i=n.getDate(),s=Rc((Date.UTC(e,t,i)-Date.UTC(2026,11,28))/864e5),r=Fr(e*1e4+(t+1)*100+i),o=s%7===0?[Po.id]:s%5===0?r.pick(ir.slice(0,7)).foes.slice():[r.pick(Si).id],a;do a=r.deal(Object.keys(hi),2);while(Dv.some(c=>c.every(h=>a.includes(h))));return{number:s,foes:o,rules:a,key:e+"-"+(t+1)+"-"+i}}function Lc(n){let e=n.result==="win",t=[["Fight",Rc(n.points)]];return e&&(t.push(["Early finish",Cc(0,Rc((95-n.endTime)*32))]),t.push(["Health left",Rc(1500*n.hp/n.maxHP)]),n.hitsTaken||t.push(["Not a scratch",2500])),{parts:t,total:t.reduce((i,[,s])=>i+s,0)}}function Dc(n){return n>=14e3?5:n>=10500?4:n>=7500?3:n>=4500?2:n>=1500?1:0}var g0=["Needs improvement","Meets some expectations","Meets expectations","Exceeds expectations","Promoted","Self-promoted"],x0=n=>n.toLocaleString("en-US"),y0="https://razor29.github.io/ase-game/";function v0(n,e,t){let i=Dc(t);return"ASE WARS   Daily stand-up #"+n.number+`
`+n.foes.map(_0).join(" + ")+"  \u2022  "+n.rules.map(s=>hi[s].name).join(" + ")+`
`+"\u{1F7E9}".repeat(i)+"\u2B1B".repeat(5-i)+"  "+x0(t)+`
`+(e.result==="win"?"KO in "+e.endTime.toFixed(1)+"s, "+e.hp+" HP left":"Knocked out after "+e.endTime.toFixed(1)+"s")+`
`+y0+"?daily"}function Xf(n,e){return"ASE WARS   You\u2019re invited: "+n.foes.map(_0).join(" + ")+(n.rules.length?"  \u2022  "+n.rules.map(t=>hi[t].name).join(" + "):"")+(e?`
I scored `+x0(e)+". Your calendar shows you\u2019re free.":"")+`
`+Nv(n,e)}var _0=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1);function Nv({foes:n,rules:e,difficulty:t},i){let s=new URLSearchParams({invite:n.join(".")});return e.length&&s.set("rules",e.join(".")),t&&t!=="full"&&s.set("pace",t),i&&s.set("beat",i),y0+"?"+s}function b0(n){let e=(r,o,a)=>(n.get(r)||"").split(".").filter(c=>o.includes(c)).slice(0,a),t=e("invite",rn.map(r=>r.id),3);if(!t.length)return null;let i=n.get("pace"),s=Ya(Number(n.get("beat")));return{foes:t,rules:[...new Set(e("rules",Object.keys(hi),12))],difficulty:i==="casual"||i==="oncall"?i:"full",beat:s>0&&s<1e6?s:0}}var qf=["Intern","Junior","Senior","Team lead","VP","Acting Gal"],{min:S0,max:Za,floor:kv}=Math,Br=n=>S0(5,kv(n.style)),Yf=n=>1+Br(n)*.25;function zn(n,e,t=0){if(n.result)return;let i=Br(n);n.idle=0,n.promoted||(n.style=S0(5,n.style+e*(n.p.grounded?1:1.35))),n.points+=t*Yf(n),!(Br(n)<=i)&&(n.rankUp=.6,Br(n)===5&&!n.promoted?(n.promoted=5,n.high=Za(n.high,5),n.audio("upgrade",.6,1.52),n.pop("SELF-PROMOTED   /   DOUBLE DAMAGE",1.2),n.promotions=(n.promotions||0)+1):n.audio("clink",.3,1+.16*Br(n)))}function M0(n){n.style=Za(0,n.style-1.35),n.promoted=0}function w0(n,e){if(n.rankUp=Za(0,n.rankUp-e),n.promoted){n.promoted=Za(0,n.promoted-e),n.promoted||(n.style=2.6);return}n.idle+=e,n.idle>1.5&&(n.style=Za(0,n.style-e*(.2+.07*n.style)))}var Uv="https://vukesdavljaonykqneum.supabase.co",Ov="sb_publishable_ekxerjKE5cgZyl2MsF4HYA_XtYn0rHA",kc={campaign:"Campaign",overtime:"Overtime",inbox:"Inbox Zero",daily:"Today"},zv=25,T0=/^(campaign|overtime|inbox|daily-\d{1,5})$/,Ja=n=>String(n??"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._!?-]/gu,"").replace(/\s+/g," ").trim().slice(0,14).trim(),Ka=n=>String(n).replace(/[&<>"'`]/g,e=>"&#"+e.charCodeAt(0)+";");function Fv(n){if(/^sb_publishable_\w+/.test(n))return!0;try{return JSON.parse(atob(n.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="anon"}catch{return!1}}function Bv(){let n=crypto.getRandomValues(new Uint8Array(24));return Array.from(n,e=>"abcdefghijklmnopqrstuvwxyz012345"[e%32]).join("")}var Nc=class{constructor({url:e=Uv,key:t=Ov,read:i,store:s,ask:r=(...o)=>fetch(...o)}){Object.assign(this,{url:e.replace(/\/+$/,""),key:t,read:i,store:s,ask:r})}get on(){return/^https?:/.test(this.url)&&Fv(this.key)}get name(){return Ja(this.read("name",""))}set name(e){this.store("name",Ja(e))}get secret(){let e=this.read("player",null);return/^[a-z0-9]{24}$/.test(e||"")||this.store("player",e=Bv()),e}async call(e,t){let i=new AbortController,s=setTimeout(()=>i.abort(),6500);try{let r=await this.ask(this.url+"/rest/v1/rpc/"+e,{method:"POST",headers:{apikey:this.key,"content-type":"application/json"},body:JSON.stringify(t),signal:i.signal,credentials:"omit",referrerPolicy:"no-referrer"});return{ok:r.ok,status:r.status,data:r.ok?await r.json():null}}finally{clearTimeout(s)}}async top(e){if(!T0.test(e))throw Error("No such board");let{ok:t,status:i,data:s}=await this.call("top_scores",{which:e,secret:this.secret});if(!t||!Array.isArray(s))throw Error("Board answered "+i);return s.map(r=>({name:Ja(r?.name),score:Math.floor(+r?.score),detail:String(r?.detail??"").slice(0,28),mine:r?.mine===!0})).filter(r=>r.name.length>1&&r.score>0&&Number.isFinite(r.score)).sort((r,o)=>o.score-r.score).slice(0,zv)}async post(e,t,i=""){if(t=Math.floor(t),!this.on||!T0.test(e)||!(t>0)||this.name.length<2)return null;let s=()=>this.read("unsent",{}),r=h=>{let u={...s()};h?u[e]=h:delete u[e],this.store("unsent",u)};s()[e]?.score>=t||r({score:t,detail:i});let o=await this.call("post_score",{which:e,secret:this.secret,nick:this.name,points:t,note:String(i).slice(0,28)});if(!o.ok&&o.status!==400)throw Error("Board answered "+o.status);r(null);let a=await this.top(e),c=a.findIndex(h=>h.mine);return{rank:c+1,best:c<0?null:a[c].score,posted:o.data===!0,list:a}}async catchUp(){if(!(!this.on||this.name.length<2))for(let[e,{score:t,detail:i}]of Object.entries(this.read("unsent",{})))try{await this.post(e,t,i)}catch{return}}};var bn=n=>Math.round(n).toLocaleString("en-US"),$a=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n],qn=n=>n==="amir"?"A.M.I.R.":n[0].toUpperCase()+n.slice(1),ws=n=>n.map(qn).join(" + "),ss=(n,e="")=>'<img class="figure" src="gifs/'+n+e+'.gif" alt="'+qn(n)+'">',Jt=(n,e,t="btn")=>'<button class="'+t+'" data-cmd="'+e+'">'+n+"</button>",it=(n,e="home")=>Jt(n,e,"link"),Hr=n=>'<div class="kicker">'+n+"</div>",Gr=n=>'<i class="loot" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>',Zf=n=>'<span class="chip">'+Gr(hi[n].icon)+hi[n].name+"</span>",A0=n=>'<span class="stars" aria-label="'+n+' of 5">'+"\u2605".repeat(n)+"<s>"+"\u2605".repeat(5-n)+"</s></span>",E0=n=>"--arena:url(assets/level-"+n+".webp);--color:"+rn.find(e=>e.id===n).color,Uc=n=>'<div class="poster n'+n.length+'" style="'+E0(n[0])+'">'+n.map(e=>ss(e)).join("")+"</div>",Jf=(n,e)=>'<div class="hline"><h2>'+n+"</h2>"+e+"</div>",Gv=[{id:"campaign",art:5,name:"Campaign",line:"Nine episodes. Nine coworkers. One way out."},{id:"overtime",art:0,name:"Overtime",line:"Endless shifts on one health bar. Pick a perk after each."},{id:"pairs",art:1,name:"Double-booked",line:"Two or three bosses in the same room at the same time."},{id:"inbox",art:2,name:"Inbox Zero",line:"No bosses. Just mail, from every direction, forever."},{id:"daily",art:3,name:"Daily stand-up",line:"One fight a day. The whole team gets the same one."},{id:"custom",art:4,name:"Custom invite",line:"Build an unfair fight and send it to a colleague."}];function R0(n,e){return'<section class="pick modes">'+Jf("Game <span>modes</span>",'<div class="ends">'+e+it("\u2039 Menu")+"</div>")+'<div class="grid">'+Gv.map((t,i)=>'<button class="tile mode" data-cmd="mode-'+t.id+'" style="--at:'+t.art%2*100+"% "+Math.floor(t.art/2)*50+'%"><small>'+(i+1)+"</small>"+(n[t.id]?"<strong>"+n[t.id]+"</strong>":"")+"<div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function C0(n,e){return'<section class="pick pairs">'+Jf("Double-<span>booked</span>",'<div class="ends">'+e+it("\u2039 Modes","modes")+"</div>")+'<div class="grid">'+ir.map((t,i)=>'<button class="tile duel n'+t.foes.length+'" data-cmd="pair-'+i+'" style="'+E0(t.foes[0])+'"><small>'+(i+1)+"</small>"+(n[i]?"<strong>"+A0(Dc(n[i]))+"</strong>":"")+'<span class="cast">'+t.foes.map(s=>ss(s)).join("")+"</span><div><h3>"+t.name+"</h3><p>"+t.line+"</p></div></button>").join("")+"</div></section>"}function I0({foes:n,art:e,over:t,name:i,sub:s="",tip:r,rules:o=[],extra:a="",buttons:c,guide:h}){return'<section class="brief"><div class="reelwrap">'+(e===void 0?Uc(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+'</div><div class="info">'+Hr(t)+'<h2 class="long">'+i+"</h2>"+(s?"<h3>"+s+"</h3>":"")+'<p class="tip">'+r+"</p>"+(o.length?'<ul class="terms">'+o.map(u=>"<li>"+Gr(hi[u].icon)+"<b>"+hi[u].name+"</b> "+hi[u].blurb+"</li>").join("")+"</ul>":"")+a+'<div class="row">'+c+'</div></div><div class="instructions">'+h+"</div></section>"}function P0(n,e,t){let i=s=>' aria-pressed="'+!!s+'"';return'<section class="pick build">'+Jf("Custom <span>invite</span>",it("\u2039 Modes","modes"))+'<h4>Required attendees <em>up to three</em></h4><div class="faces">'+rn.map(s=>{let r=s.id==="amir"&&!e;return'<button class="face" data-cmd="face-'+s.id+'"'+i(n.foes.includes(s.id))+(r?" disabled":"")+' style="--color:'+s.color+'">'+ss(s.id)+"<b>"+(r?"???":qn(s.id))+"</b></button>"}).join("")+'</div><h4>Agenda <em>as unfair as you like</em></h4><div class="toggles">'+Object.entries(hi).map(([s,r])=>'<button class="toggle" data-cmd="rule-'+s+'" title="'+r.blurb+'"'+i(n.rules.includes(s))+">"+Gr(r.icon)+r.name+"</button>").join("")+'</div><h4>Pace</h4><div class="toggles">'+Object.entries(Mi).map(([s,r])=>'<button class="toggle" data-cmd="tempo-'+s+'"'+i(n.difficulty===s)+">"+r.name+"</button>").join("")+'</div><p class="tip">'+t+'</p><div class="row">'+Jt("Start meeting","play")+it("Copy invite link","copyinvite")+"</div></section>"}function L0(n,{over:e,name:t,owned:i,next:s}){return'<section class="pick perks">'+Hr(e)+"<h2>"+t+'</h2><div class="grid">'+n.map((r,o)=>'<button class="tile perk" data-cmd="perk-'+r+'"><small>'+(o+1)+"</small>"+Gr(On[r].icon)+"<h3>"+On[r].name+"</h3><p>"+On[r].blurb+"</p></button>").join("")+'</div><div class="foot"><span class="owned">'+(i.length?i.map(r=>'<span title="'+On[r].name+'">'+Gr(On[r].icon)+"</span>").join(""):"No perks yet")+"</span><span>"+s+"</span></div></section>"}function Kf({foes:n,art:e,won:t,over:i,title:s,quip:r,parts:o,total:a,record:c,beat:h,buttons:u,scale:f}){let d=f??Dc(a);return'<section class="result card"><div>'+(e===void 0?Uc(n):'<div class="poster art" style="--at:'+e%2*100+"% "+Math.floor(e/2)*50+'%"></div>')+"</div><div>"+Hr(i)+'<h2 class="long">'+s+'</h2><p class="quip">'+r+"</p><dl>"+o.map(([g,l],x)=>'<div style="--i:'+x+'"><dt>'+g+"</dt><dd>"+(typeof l=="number"?bn(l):l)+"</dd></div>").join("")+'</dl><div class="total">'+A0(d)+"<b>"+bn(a)+"</b><em>"+g0[d]+"</em></div>"+(h?'<p class="fine">'+(a>h?"You beat the invite by "+bn(a-h)+". Send it back.":bn(h-a)+" short of the score in the invite.")+"</p>":c?'<p class="fine">New personal best</p>':"")+'<div class="row">'+u+"</div></div></section>"}function D0({tab:n,list:e,name:t,note:i}){return'<section class="ladder"><div class="hline"><h2>High <span>scores</span></h2><p class="fine">'+(t?"You are <b>"+Ka(t)+"</b>":"Finish a run to put your name here")+'</p></div><div class="tabs">'+Object.entries(kc).map(([s,r])=>'<button data-cmd="scores-'+s+'"'+(s===n?' class="on" aria-current="true"':"")+">"+r+"</button>").join("")+"</div>"+(e?.length?"<ol>"+e.map((s,r)=>"<li"+(s.mine?' class="me"':"")+' style="--i:'+r+'"><i>'+(r+1)+"</i><b><bdi>"+Ka(s.name)+"</bdi></b><small>"+Ka(s.detail)+"</small><em>"+bn(s.score)+"</em></li>").join("")+"</ol>":'<p class="empty">'+i+"</p>")+'<div class="row">'+(t?it("Change name","rename"):"")+it("Modes","modes")+it("Menu")+"</div></section>"}var $f=(n="",e="Put it on the shared board as")=>'<form class="signup"><label>'+e+'<input name="n" maxlength="14" autocomplete="nickname" spellcheck="false" placeholder="Nickname" value="'+Ka(n)+'"></label><button class="btn">Post it</button><small>Anyone with the link to the game can see it.</small></form>',N0='<div class="sky"><canvas width="1600" height="900"></canvas></div><p class="once">A long time ago, in a calendar far, far away\u2026</p><div class="logo"><i>ASE<b>WARS</b></i><i>ASE<b>WARS</b></i><span>ASE<b>WARS</b></span></div><div class="tilt"><div class="scroll"><h3>Episode I</h3><h2>The Acting Manager</h2><p>It is a time of recurring meetings. The rightful manager has stepped out for coffee, and GAL has seized the throne room, promoted himself, and approved the promotion.</p><p>Across the open space, order collapses. One coworker has flattened the EARTH. Another has declared war on BREAD. A third has spent fifty thousand dollars looking for an egg.</p><p>Now a lone employee, armed with a borrowed stapler and a very hot sandwich, must fight through nine desks to reach CONFERENCE ROOM 09 and end the five-minute sync that has kept the galaxy waiting\u2026</p></div></div><button class="btn skip" data-cmd="skip">Skip intro</button>',iA=Si.length;var Lo={jesse:["Pet Jesse","I reviewed all 614 pages.","You missed one thing. Second dinner.",-1,"PERFORMANCE REVIEW","GOOD HUMAN"],gal:["Approve early leave","Yariv went for coffee. I\u2019m in charge.","I\u2019m off to miluim. I\u2019ve appointed myself as my replacement.",3,"MINISTRY OF GAL","EARLY LEAVE"],yariv:["Join quick sync","Relax. Five minutes, tops.","Per slide.",-1,"THE QUICK SYNC","REPLY ALL"],elad:["Draw a curve","If Earth spins, why is the marker still here?","I need to speak to whoever made this whiteboard.",3,"THE HORIZON INCIDENT","MAP FLATTENED"],sean:["Run one more prompt","It said the egg would be free range.","It meant the price range.",0,"THE GOLDEN INVOICE","TOKENS REFUNDED"],yehuda:["Scan cow passport","There\u2019s a gap in her CV.","Three months in a field. Which field?",6,"PASSPORT CONTROL","STEAK CLEARED"],michael:["Ring the bell","Phuket. Round one. Me versus one carb.","The bread came out swinging.",5,"CRUMB FIGHT","KETO KO"],tal:["Downgrade Tal","My luggage flies business.","It knows what it did.",4,"BOARDING DENIED","UPGRADE FEE"],yaron:["Call it ping-pong","I\u2019m here for serious table tennis training.","We\u2019re going to settle this at Lux.",8,"DISCIPLINARY HEARING","MATCH POINT"],daniel:["Soundcheck","They asked me to bring the band.","And if we\u2019re going to jam, we\u2019ll need toast.",1,"SIX STRINGS \u2022 SIX SLOTS","ENCORE"]};function k0(n){let e=n.clock%4.5;return n.h==="daniel"?n.activated<0?[0,1,2,3,0,1,2,3,1,2,3][Math.floor(e*4)]:[5,4,6,4,5,6,7,7,4,5,6,7,7,7,7,7][Math.floor(n.age*5)]:n.h==="elad"?n.activated>=0?5:e<.33?0:e<.88?1:e<1.29?2:e<1.62?3:e<1.89?2:e<2.45?3:e<2.9?4:5:n.h==="gal"?n.activated>=0?[1,2,3,3,4,5][Math.min(5,Math.floor(n.age*9))]:[0,0,1,1,2,3,3,4,5,5,5][Math.floor(e/4.5*11)]:Math.floor(n.clock*(n.h==="michael"?7:3.1))%6}function U0(n,e,t){let{h:i,clock:s,age:r}=e,o=e.activated>=0,a=s%4.5,c="#42ffd1",h="#08142a",u="#fb3852",f="#ffd144",d="#fff4d6",g=(_,R=0,w=0,y=960,b=416)=>{n.fillStyle=_,n.fillRect(R,w,y,b)},l=(_,R,w,y,b=d,N=608,L="Display")=>{n.fillStyle=b,n.font=y+"px "+L,n.textAlign="center",n.fillText(_,R,w,N)},x=(_,R,w,y,b=0)=>{n.save(),n.translate(R,w),n.rotate(b),n.drawImage(t,_%3*320,Math.floor(_/3)*320,320,320,-y/2,-y/2,y,y),n.restore()},m=(_,R,w,y=1)=>{n.lineJoin="round",n.lineCap="round",n.beginPath(),n.strokeStyle=_,n.lineWidth=R,n.moveTo(...w[0]);let b=Math.min(w.length-1,Math.max(0,y*(w.length-1)));for(let N=1;N<=Math.ceil(b);N++){let[L,E]=w[N-1],[T,M]=w[N],I=Math.min(1,b-N+1);n.lineTo(L+I*(T-L),E+I*(M-E))}n.stroke()},p=(_,R,w,y=313,b=u)=>{n.save(),n.translate(R,w),n.rotate(-.145),g(d,-y/2,-37,y,74),n.strokeStyle=b,n.lineWidth=7,n.strokeRect(-y/2,-37,y,74),l(_,0,21,56,b,y-22,"Impactful"),n.restore()};g(h);for(let _=0;_<960;_+=36)g("#112445",_,0,2,416);for(let _=0;_<416;_+=36)g("#112445",0,_,960,2);let v=a<2.4?Lo[i][1]:Lo[i][2];if(i==="elad"){g("#f4f2df");for(let y=0;y<960;y+=32)g("#c5d7d6",y,0,1,416);for(let y=0;y<416;y+=32)g("#c5d7d6",0,y,960,1);let _="#183991",R="#c32033",w=o?4:a;l("EARTH   /   SIDE VIEW",580,69,51,_,596),m(_,6,[[342,79],[805,76]],w*1.7),m(R,10,[[303,210],[454,209],[680,213],[890,211]],(w-.54)*1.6),m(R,5,[[890,211],[841,232],[610,241],[380,232],[303,210]],(w-1.12)*2.8),m(_,5,[[346,206],[380,151],[416,205],[443,169],[482,206]],(w-1.45)*2),m(_,6,[[713,207],[713,152],[774,152],[774,210],[774,182],[826,182],[826,210]],(w-1.75)*3),w>1.98&&l("TLV",759,143,35,_),w>2.3&&m(_,5,[[530,300],[658,302],[858,248],[828,246],[858,248],[838,274]],(w-2.3)*2),w>2.75&&l("WHERE\u2019S THE CURVE?",577,360,56,R,659),o&&(m("#019b71",12,Array.from({length:42},(y,b)=>[292+b*15,225-117*Math.sin(b*Math.PI/41)]),r*2.5),r>.44&&p("BAD MARKER",604,274,368)),g("#466077",0,398,960,18),g("#de273f",500,383,92,15),g(_,602,383,61,15);return}g("#051022",0,0,960,73),l(i.toUpperCase()+"   /   "+Lo[i][4],562,55,47,c,726,"Impactful");let S=620;if(i==="jesse"){l("DINNER   /   18:00",614,151,55,f),l(o?"GOOD HUMAN":"UNDER REVIEW",614,231,73,d,573,"Impactful");for(let _=0;_<5;_++){let R=o||s>1+_*.27,w=410+_*100,y=290+Math.sin(6*s+_)*5;n.fillStyle=R?f:"#3b4764";for(let b=0;b<4;b++)n.beginPath(),n.ellipse(w-21+b*14,y-12-10*Math.sin(b*Math.PI/3),5.5,8,(b-1.5)*.33,0,7),n.fill();n.beginPath(),n.ellipse(w,y+6,18,13,0,0,7),n.fill()}v=o?"Promotion approved. Bring snacks.":"Supervisor   /   Jesse from Canine Resources"}else if(i==="gal")g(d,305,92,600,244),l("YARIV   /   COFFEE BREAK",606,145,43,h),l("ACTING TEAM LEAD",607,192,37,h),l("GAL",610,289,102,"#6942ae",300,"Impactful"),(a>2.05||o)&&p(o?"LEAVE DENIED":"APPROVED BY GAL",626,249,o?428:505),(o||a>2.8)&&x(3,833,158+12*Math.sin(7*s),129,.18),v=o?"Gal rejected your appeal to Gal.":"First order of business. Promote Gal.",r>1.29&&(g("#202c22",305,92,600,244),l("WEEK 2    /    MILUIM",605,144,42,f),l("ACTING TEAM LEAD",607,194,36,d),p("ALSO GAL",605,258,417,"#174c38"),v="New reporting line. Same guy.");else if(i==="sean")x(0,776,209+Math.sin(s*8)*20,234+15*Math.sin(19*s)),l("COST PER EGG",453,149,46,f,330),l("$"+(o?"0":Math.floor(5e4+1729*s).toLocaleString("en-US")),455,254,84,d,332,"Impactful"),o&&p("FREE TRIAL",542,270),v=o?"The chicken is now a paid contractor.":"Prompt 1 of 50,000   /   Boil an egg.";else if(i==="yariv"){let _=o?300+Math.floor(r*60):Math.min(299,Math.floor(a*120)),R=String(Math.floor(_/60)).padStart(2,"0")+":"+String(_%60).padStart(2,"0");g("#142f4a",339,93,580,224),g(o?u:c,339,93,580,6),l(o?"OVERTIME":"ELAPSED",485,151,36,o?"#ff8291":c,229),l(R,485,243,84,d,233,"Impactful"),g("#476687",629,126,3,141),l("SLIDE",778,151,36,c),l(o?"1 / 614":"1 / ?",778,243,81,d,230,"Impactful"),g("#06162a",370,279,515,13),g(o?u:f,370,279,515*Math.min(1,_/300),13),o&&r>1.03&&p("51 HRS 10 MIN",486,207,296),v=o?"We\u2019re still on the title slide.":"Agenda item 1   /   Agree on the agenda."}else if(i==="yehuda")x(6,476,206,231,.08*Math.sin(s*4)),l("COW  0007",760,149,56,f,304),l("COUNTRY OF ORIGIN",760,206,38,d,306),l("\u201CMOO\u201D",760,287,70,c,300,"Impactful"),g("#56ffbb",347,105+188*Math.abs(Math.sin(s*2)),256,6),o&&p("PLATE DENIED",667,251,398),v=o?"Steak cleared. Plate held for questioning.":"I asked for the original. This is a photocow.";else if(i==="michael"){let _=Math.max(0,Math.sin(s*3.24))**4;(!o||r<.7)&&x(5,o?535+r*665:538+_*95,210-35*_-(o?175*Math.sin(r*5):0),211,o?r*13:_*.45),l(o?"KO!":"VS",817,220,92,f,151,"Impactful"),l("1 CARB",816,282,38,d,173),v=o?"The gluten has left the building.":"Phuket fight night   /   The weigh-in was in grams."}else if(i==="tal")x(4,484,206+8*Math.sin(s*5),220,.11*Math.sin(s*2)),l("ECONOMY",767,168,62,d,344,"Impactful"),l("Seat 38B",768,248,58,f,336),o&&p("BOUGHT AIRLINE",665,252,514),v=o?"It was cheaper than changing the ticket.":"I paid for the window. Why is there a wing?";else if(i==="yaron")x(8,481,216,223,.21*Math.sin(s*9)),l("PING-PONG",766,168,56,f,328),m(u,11,[[602,167],[930,132]],a*2),l("TABLE TENNIS",764,263,62,d,340,"Impactful"),o&&p("LUX ON YOU",650,203,367),v=o?"Menash, make that a table for three.":"One more word and you\u2019re paying for lunch.";else{for(let _=0;_<33;_++){let R=18+Math.pow(Math.sin(s*9+_*.56),4)*95;g(_%2?"#6a1843":"#84321e",329+_*19,338-R,13,R)}l("LEAD GUITAR",527,142,44,f),l("DANIEL",783,144,54,d,250,"Impactful"),l("DRUMS",527,216,44,f),l(o?"DANIEL":"???",783,218,54,d,250,"Impactful"),r>.77&&(x(1,660,266,168,.12*Math.sin(r*12)),p("SOLD OUT",778,276,271)),v=o?"The drummer would like a word with the guitarist.":"Opening for Daniel tonight\u2026 Daniel."}g(o?"#cb2946":"#24385a",0,338,960,78),l(v,S,392,43,d,646)}var sr=["gal","elad","michael","yehuda","tal","yariv","sean","daniel","yaron","jesse"];var{max:Vr,min:Oc,hypot:Wr,abs:ja,sin:O0,PI:z0}=Math;function F0(n,e){let t=n.p;n.land=Vr(0,n.land-e),n.padLock=Vr(0,n.padLock-e),n.jumpBuffer=Vr(0,n.jumpBuffer-e),n.high=Vr(0,n.high-e),n.grace=t.grounded?.095:Vr(0,n.grace-e);let i=n.room.pads.find(r=>Wr(r.x-t.x,r.z-t.z)<.89);i||(n.lastPad=null);let s=!n.padLock&&t.grounded&&t.y<.1&&i!==n.lastPad&&i;(s||n.jumpBuffer&&n.grace)&&(n.jumpBuffer=n.grace=0,t.grounded=!1,t.vy=s?12.8:n.tune.jump,n.stuck=0,n.jumps++,n.audio(s?"launch":"hop"),s&&(n.lastPad=s,n.padLock=.98,n.pop("FAST TRACK!",.45),n.burst(t,null,11,.13,3604479)))}function B0(n,e){let t=n.p,i=t.y,s=n.tune.gravity;t.y+=t.vy*e-s*.5*e*e,t.vy-=s*e,t.y>5.9&&(t.y=5.9,t.vy=Oc(0,t.vy));let r=Je(n.room,t.x,t.z,.29,i+(t.grounded?.21:.012));t.y<=r||t.grounded&&i-r<.212?(!t.grounded&&t.vy<-3.4&&(n.land=.205,n.audio("land",Oc(.42,-t.vy*.03))),t.y=r,t.vy=0,t.grounded=!0):t.grounded=!1;for(let o of n.room.prizes)o.wait=Vr(0,o.wait-e),!o.wait&&Wr(t.x-o.x,t.z-o.z)<1.1&&ja(t.y-o.y)<1.3&&(o.wait=14,n.high=6,n.ammo=n.cap,n.reload=0,n.dash=0,n.audio("upgrade",.62,1.38),n.pop("PROMOTED   /   DOUBLE DAMAGE",1.2),n.burst(o,null,15,o.y+.89,16761397))}function zc(n,e){let{p:t,boss:i,room:s}=n,r=1/0,o;if(e)for(let c of s.prizes){let h=Wr(c.x-t.x,c.z-t.z),u=ja(h-8.4)+Wr(c.x-i.x,c.z-i.z)*.23+ja(c.x)*.47+(c.z>0?4:0);h>3&&u<r&&(r=u,o={x:c.x,z:c.z,y:c.y})}else for(let c=0;c<72;c++){let h=c<24?4:c<48?6.3:8.1,u=c*z0/12,f=t.x+Math.cos(u)*h,d=t.z+O0(u)*h;if(ja(f)>s.x-.42||ja(d)>s.z-.42||Je(s,f,d,.53)||n.living.some(x=>x!==i&&Wr(x.x-f,x.z-d)<1.8))continue;let g=Gt(s,{x:f,z:d},t),l=Wr(f-i.x,d-i.z)+2*(h-4)+(g?.block.solid?36:0);l<r&&(r=l,o={x:f,z:d,y:0})}if(!o){e||(i.perch=!0);return}i.route=null,i.wind=0,i.rush=0,i.speed=0,i.recover=0,i.change=0,i.strike=0,i.muzzle=0,i.pulse=0,i.release=0,e&&(n.zones=[],n.shots=n.shots.filter(c=>c.owner!==i),n.queued=n.queued.filter(c=>c.owner!==i)),i.preview=null;let a=i.obscured>1.9?Oc(1.55,Vr(.81,Wr(o.x-i.x,o.z-i.z)/4.35)):.81;i.flight={from:{x:i.x,y:i.y,z:i.z},to:o,t:0,duration:e?.95:a,retreat:e},n.audio("launch")}function jf(n,e){let t=n.boss,i=t.flight,{from:s,to:r}=i;i.t=Oc(1,i.t+e/i.duration);let o=i.t;for(let a of["x","y","z"])t[a]=s[a]+(r[a]-s[a])*o;t.y+=O0(o*z0)*2.72,o===1&&(t.y=r.y,t.flight=null,t.perch=i.retreat,t.move="",t.cd=.55,t.recover=.43,t.exposed=.49,n.audio("land",.48),n.burst(t,null,14,t.y+.12,t.data.color))}var Qf={hello:[.15,2.606,`Hello! I have read
all of you.`],noraise:[2.906,1.349,`NO RAISE
FOR YOU.`],ase:[4.405,2.234,`ASE
CAN DO IT!`],quick:[6.789,2.363,`Quick task.
Very quick.`],yesterday:[9.302,1.563,`This was due
yesterday.`],everything:[11.015,2.803,`I have assigned you\u2026
everything.`],capacity:[13.969,2.957,`You have capacity.
I checked.`],small:[17.076,3.227,`Just one small thing.
Twelve times.`],asap:[20.452,2.126,`As soon as possible
means now.`],sure:[22.728,2.167,`I am ninety-nine
percent sure.`],source:[25.045,1.628,`Source:
trust me.`],jam:[26.823,2.38,`Paper jam.
Not my fault.`],tray:[29.354,1.707,`Please refill
tray two.`],learned:[31.211,2.482,`I learned this from
watching you.`],noted:[33.843,2.649,`Noted. In
your review.`],great:[36.642,2.268,`Great question!
No.`],ow:[39.06,4.172,`Ow.
Simulated ow.`],feelings:[43.382,2.714,`You have hurt my
feelings folder.`],reassigned:[46.246,2.248,`You cannot
reassign that!`],archive:[48.644,1.785,`I found
the archive!`],who:[50.579,1.309,`Who
invited him?`],lost:[52.038,1.902,`Great question!
You lost.`],limit:[54.09,4.115,`Usage limit\u2026 reached.
Good\u2026 bye\u2026`]},G0={tasks:["ase","noraise","quick","yesterday","everything","capacity","small","asap"],hallucinate:["sure","source"],paperJam:["jam","tray"],copy:["learned"],hit:["noted","great"],hurt:["ow","feelings"],back:["reassigned"]},cA=Object.keys(G0);function rr(n,e,t=!1){let i=Qf[e],s=n.sasson?.host||n.foes.find(r=>r.type==="amir");return!i||!s||n.cutIn&&!t||!t&&n.time<(n.mouth||0)?!1:(n.mouth=n.time+i[1]+.35,n.audio("voice-"+e,t?1:.92),n.talker=s,n.banter=i[2],n.talk=i[1]+.25,n.talkAfter=n.time+i[1]+1,n.voiced=n.time+i[1]+.25,!0)}function Xr(n,e,t=0){let i=G0[e],s=n.sayings??={};if(!i||n.time<(s[e+"At"]||0))return!1;let r=s[e]||0;return rr(n,i[r%i.length])?(s[e]=r+1,s[e+"At"]=n.time+t,!0):!1}var{atan2:Hv,sin:X0,cos:td,min:nd,max:Do,abs:ed,hypot:q0,ceil:H0,round:Vv}=Math,id=(n,e)=>Hv(e.x-n.x,n.z-e.z),No=(n,e)=>q0(n.x-e.x,n.z-e.z),Rt={smoke:1.15,booms:[2,2.7,3.4],shrink:4.75,reveal:5.35,hello:6,fight:7.5},V0=.28,W0=1.7;function Y0(n,e,t){let i=n.sasson;return e===i?(i.look==="sweater"?i.hp<=i.max*.5&&(i.hp=H0(i.max*.5),Jv(n,i)):i.hp||Kv(n,i),!0):e.type!=="amir"||i||!e.enraged||n.foes.length>1||t>=e.max||e.hp>e.max*V0?!1:(e.hp=H0(e.max*V0),Wv(n,e),!0)}var Fc=n=>{n.queued=[],n.shots=[],n.hazards=[]};function Wv(n,e){Fc(n),n.zones=[],Object.assign(e,{preview:null,echo:null,flight:null,perch:!1,takeOff:!1,route:null,move:"",wind:0,rush:0,recover:0,strike:0,speed:0,anim:0,hit:0,flinch:0}),e.y=Je(n.room,e.x,e.z,0,e.y+.05);let t=Vv(e.max*.2),{x:i,z:s}=J0(n),r=n.sasson={type:"sasson",small:!0,ghost:!0,enraged:!0,look:"sweater",mode:"entrance",host:e,show:{},t:0,data:{...e.data,icon:"s12",color:"#ffd24a",tip:"He is small and he throws chairs. Shoot them down, and jump when he stomps."},index:0,slot:0,zones:[],preview:null,x:i,y:Je(n.room,i,s),z:s,grounded:!0,hp:t,max:t,side:1,stuck:0,tries:0,leap:null,detour:0,stride:0,speed:0,cycle:0,cd:.7,turn:1,anim:0,wind:0,rush:0,recover:0,flinch:0,flinchLock:0,hit:0,exposed:0,strike:0,muzzle:0,release:0,pulse:0,change:0,move:""};n.foes=[r],n.boss=r,n.talker=e,n.banter=`You leave me
no choice.`,n.talk=1.1,n.pop("RELEASE THE SECRET WEAPON!",1.7),n.audio("upgrade",.6,.5)}function Z0(n,{x:e,z:t},i=.7){let s=Je(n,e,t);return[[i,0],[-i,0],[0,i],[0,-i]].every(([r,o])=>ed(Je(n,e+r,t+o)-s)<.02)?s:NaN}function J0({room:n,p:e}){let t={x:0,z:-n.z*.6},i=-1/0;for(let s=-10;s<=10;s++)for(let r=-10;r<=10;r++){let o={x:(n.x-1.6)*s/10,z:(n.z-1.6)*r/10},a=No(e,o),c=Z0(n,o);if(a<3.5||!(c<=1.7))continue;let h=!Gt(n,e,o,.3,.865+e.y,c+.3)&&!Gt(n,e,o,.3,.865+e.y,c+1),u=1.3*nd(a,10.5)-.8*Do(0,a-10.5)+6*td(id(e,o)-e.a)+(h?12:0)+(h&&c>.4?1:0);u>i&&(i=u,t=o)}return t}function K0(n,e){let t=n.sasson,i=t.t;t.t+=e;let s=o=>i<o&&t.t>=o;if(t.leap?Yv(n,t,e):t.y=Do(Je(n.room,t.x,t.z,0,t.y+.3),t.y-6*e),t.mode==="entrance"){Fc(n),s(Rt.smoke)&&(n.burst(t.host,null,26,1),n.audio("crash",.6,.5),n.shake=.05);for(let[o,a]of Rt.booms.entries())s(a)&&(n.audio("blam",.62+.16*o,.5-.06*o),n.shake=.05+.02*o,o===2&&n.pop("S  A  S  S  O  N",1.5));s(Rt.shrink)&&n.audio("whiff",.8,.5),s(Rt.reveal)&&n.audio("hop",.6,1.9),s(Rt.booms[2]+.5)&&rr(n,"who",!0),s(Rt.hello)&&(n.talker=t,n.banter=`Hi. Sorry.
Parking was terrible.`,n.talk=1.6),s(Rt.fight)&&(n.began+=Rt.fight,t.mode="fight",t.ghost=!1,n.pop("SASSON   \u2022   SECRET WEAPON",1.2),n.audio("royal",.6,1.3));return}if(t.mode==="strip"){s(W0*.5)&&(t.look="gold",n.audio("royal",.9,1.05),n.audio("blam",.5,1.2),n.shake=.06,n.fx.push({x:t.x,y:t.y+.9,z:t.z,vx:.5,vz:0,vy:5.4,sweater:!0,size:1.25,life:1.9,ttl:1.9}),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.burst(t,null,30,t.y+.7,16766023),n.pop("THE SWEATER IS OFF!",1.3)),s(W0)&&(t.mode="fight",t.ghost=!1,t.cd=.5,n.talker=t,n.banter=`I dressed
for the occasion.`,n.talk=1.3);return}if(t.leap)return;if(t.wind>0){t.wind=Do(0,t.wind-e),t.wind||Zv(n,t);return}if(t.speed=0,t.recover>0)return;t.cd-=e;let r=Gt(n.room,t,n.p,0,t.y+.6,.6+n.p.y);if(t.cd<=0&&(!r||t.cd<-1.6)){t.move=t.look==="gold"&&t.cycle++%2===0?"stomp":"chairs",t.label=t.move==="stomp"?"Tiny stomp":"Office chairs",t.wind=t.delay=(t.move==="stomp"?.82:.92)*n.tune.foeTime,n.audio(t.move==="stomp"?"hop":"clink",.4,1.5);return}Xv(n,t,e)}function Xv(n,e,t){let i=e.look==="gold"?3:2.05,s=No(e,n.p);e.detour=Do(0,e.detour-t);let r=Do(.12,nd(2.5,2.5-(s-3.2)*.72)),o=id(e,n.p)+e.side*(e.detour?1.7:r),a=e.x,c=e.z;zr({room:n.room,rush:0},e,X0(o)*i*t,-td(o)*i*t);let h=q0(e.x-a,e.z-c);e.speed=h/t,e.stride+=h*2.1,e.from??={x:a,z:c},e.stuck+=t,e.stuck>.45&&(No(e,e.from)<i*.45*.45?(e.side*=-1,e.detour=.95,++e.tries>1&&qv(n,e)):e.tries=0,e.stuck=0,e.from={x:e.x,z:e.z})}function qv(n,e){let{room:t,p:i}=n,s,r=1/0;for(let o=0;o<32;o++){let a=o*.3927,c=o<16?4.7:6.2,h={x:i.x+X0(a)*c,z:i.z-td(a)*c},u=No(e,h);if(u<1.6||u>=r||ed(h.x)>t.x-.8||ed(h.z)>t.z-.8)continue;let f=Z0(t,h,.45);!(f<=2.4)||Gt(t,h,i,.2,f+.6,i.y+.6)||(r=u,s={...h,y:f})}e.tries=0,s&&(e.leap={from:{x:e.x,y:e.y,z:e.z},to:s,t:0,time:.55+.05*r},n.audio("hop",.5,1.7))}function Yv(n,e,t){let{from:i,to:s}=e.leap,r=e.leap.t=nd(1,e.leap.t+t/e.leap.time);e.x=i.x+(s.x-i.x)*r,e.z=i.z+(s.z-i.z)*r,e.y=i.y+(s.y-i.y)*r+4*r*(1-r)*1.9,!(r<1)&&(e.y=s.y,e.leap=null,e.from=null,e.stuck=0,n.burst(e,null,7,e.y+.1,16769184),n.audio("land",.3,1.6))}function Zv(n,e){if(e.anim=.5,e.recover=.5,e.cd=(e.look==="gold"?1:1.35)*n.tune.foeTime,e.move==="stomp"){n.shake=Do(n.shake,.05),n.ring(e,5.4),n.later(.62,()=>{e.mode==="fight"&&n.ring(e,6)});return}e.target=n.ahead(e);let t=e.look==="gold"?3:e.throws?2:1;e.throws=1;for(let i=0;i<t;i++)n.launch(e,id(e,e.target)+(i-(t-1)/2)*.34,"s12",3.5,{hp:3,full:3,size:1,damage:12,y:.6});n.audio("toast",.6,.8)}function Jv(n,e){Fc(n),Object.assign(e,{mode:"strip",t:0,leap:null,ghost:!0,wind:0,recover:0,speed:0,flinch:0}),n.audio("upgrade",.6,1.1),n.talk=0}function Kv(n,e){let{host:t,x:i,z:s,y:r}=e;Fc(n),Object.assign(e,{mode:"out",leap:null,y:Je(n.room,i,s,0,r+.1),ghost:!0,wind:0,hit:0,zones:[],outAt:n.time});let o={x:0,z:-.48};(No(o,n.p)<2.6||No(o,e)<1.4)&&Object.assign(o,J0(n)),Object.assign(t,o,{y:Je(n.room,o.x,o.z),exposed:2.6,cd:2.2,flinch:0}),n.foes=[t],n.boss=t,n.burst({x:i,z:s},null,24,r+.6,16766023),n.burst(t,null,22,t.y+1),n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.heal(20),n.audio("blam",.8,.9),n.shake=.05,n.hitstop=.05,n.talker=t,n.banter=`That was my
only weapon.`,n.talk=1.6,n.pop("SASSON IS OUT   \u2022   HE LEFT YOU A SNACK   +20 HP",1.9)}var{sin:yA,cos:vA,PI:_A,min:sd,max:rd,abs:bA,atan2:SA}=Math,$v={gal:{ride:"jeep",title:"BACK FROM MILUIM",line:`I was gone a week.
Who\u2019s in my chair?`},elad:{door:"bathroom",title:"BACK FROM THE BATHROOM",line:`Just did a
FIRE hit!`},michael:{door:"scales",title:"STRAIGHT FROM THE WEIGH-IN",line:`Made weight.
Zero carbs.`},sean:{ride:"ev",title:"THE XPENG IS AT 100%",line:`I forgot to
unplug it.`},daniel:{ride:"bike",title:"BIKED TO WORK",line:`Zero emissions.
Maximum volume.`},yehuda:{door:"books",sign:"\u05DE\u05E0\u05D7\u05D4",title:"BACK FROM MINCHA",line:`Mincha\u2019s done.
Now, about the cow.`},tal:{ride:"limo",title:"THE ROLLS HAS ARRIVED",line:`Keep the engine warm
and the Coke Zero cold.`},yaron:{door:"restaurant",sign:"LUX",title:"STRAIGHT OUT OF LUX",line:`Lovely lunch.
You\u2019re paying.`},yariv:{ride:"jesse",title:"BACK FROM WALKING JESSE",line:`A five-minute walk.
It ran over.`},amir:{door:"rack",title:"NOW BOOTING: A.M.I.R.",line:`Hello! I have read
all of you.`}},Wt={in:.5,out:1.05,here:1.95,leave:2.75,end:3.7},Bc=1.45,Gc=(n,e,t)=>{let i=sd(1,rd(0,(t-n)/(e-n)));return i*i*(3-2*i)};function j0(n){let e=n.boss,t=$v[e.type];t&&(e.ghost=!0,n.arrival={...t,id:e.type,t:0,x:e.x,z:e.z,armed:!1,prop:{},extra:{}},e.type==="gal"&&Object.assign(e,{reserve:!0,week:0}))}function Q0(n){let{t:e}=n,t=n.ride==="limo"?-.95:n.ride==="jeep"?-.2:n.ride==="ev"?-.35:0;if(n.ride==="jesse")return{x:n.x-1.25+6.4*(1-Gc(0,Wt.here,e))-9*Gc(Wt.leave-.4,Wt.end,e)**2,moving:e<Wt.here||e>Wt.leave-.4};let i=sd(1,e/Wt.out),s=rd(0,e-Wt.leave+.35);return{x:n.x+t+9*(1-i)**2.2-7*s**2.1,moving:i<1||s>0}}var jv=[[.05,(n,e)=>n.audio(e.ride==="bike"?"bell":e.ride==="jesse"?"jesse":e.ride==="ev"?"hum":e.ride?"engine":e.door==="bathroom"?"flush":e.door==="rack"?"upgrade":"toast",.5,e.ride==="limo"?.7:1)],[Wt.in,(n,e)=>{e.door&&(n.audio("blam",.4,1.3),n.shake=rd(n.shake,.03)),e.id==="yaron"&&n.audio("ping",.4)}],[Wt.out,(n,e)=>{if(e.ride!=="bike"&&(n.boss.ghost=!1),e.door==="bathroom"){n.audio("blam",.45,1.7);for(let t=0;t<3;t++)n.burst({x:e.x,z:e.z-Bc+.2},null,9,.5+.6*t,12449238)}e.door==="rack"&&(n.audio("royal",.5,.6),n.shake=.06,n.burst({x:e.x,z:e.z-Bc},null,22,1.2,16753978)),e.ride==="limo"&&n.audio("bottle",.9,1),e.ride==="bike"&&n.audio("bell",.6)}],[Wt.here,(n,e)=>{e.ride==="bike"&&(n.boss.ghost=!1,n.burst(e,null,14,.9,16757575)),n.pop(e.title,1.5),n.talker=n.boss,n.banter=e.line,n.talk=Wt.end-Wt.here,n.audio("rack",.7,1),e.id==="gal"&&(n.boss.change=1.26),e.id==="amir"&&rr(n,"hello",!0)}],...e0.map(([n,e])=>[Wt.out+n,(t,i)=>{i.ride==="limo"&&t0(t,i,e)}]),[Wt.leave-.35,(n,e)=>{e.ride&&e.ride!=="bike"&&n.audio(e.ride==="jesse"?"jesse":e.ride==="ev"?"hum":"engine",.4,e.ride==="limo"?.8:1.15)}],[Wt.leave,(n,e)=>{(e.door||e.ride==="bike")&&(n.burst({x:e.x,z:e.z-Bc},null,18,.9,16773320),n.audio("whiff",.4,.7))}]];function $0(n){let e=n.arrival,t=n.boss;Object.assign(t,{x:e.x,z:e.z,ghost:!1,speed:0,change:0}),e.id==="gal"&&Object.assign(t,{reserve:!1,week:1}),t.y=Je(n.room,t.x,t.z,0,.1),n.arrival=null,n.began=n.time,n.talk=sd(n.talk,.5)}function eg(n,e,t){let i=n.arrival,s=n.boss,r=i.t;if(!t)i.armed=!0;else if(i.armed&&i.t>.25){$0(n);return}i.t+=e;for(let[u,f]of jv)r<u&&i.t>=u&&f(n,i);let o=s.x,a=s.z,c=Gc(Wt.out,Wt.here,i.t);if(i.ride==="jesse")s.ghost=i.t<.1,s.x=i.x+7*(1-Gc(0,Wt.here,i.t)),s.z=i.z-.35*(1-c);else{let u=i.ride==="limo"?.75:i.ride==="jeep"?.35:0;s.x=i.x+u*(1-c),s.z=i.z-(i.ride==="bike"?0:i.ride?.75:Bc-.12)*(1-c)}let h=Math.hypot(s.x-o,s.z-a);s.speed=h/e,s.stride+=h*(i.ride==="jesse"?.36:.85),s.dir=s.x<o-.001?-1:1,s.change>0&&n.uniform(s,e),i.t>=Wt.end&&$0(n)}var{sin:or,PI:od,min:Qv,max:e_,floor:t_,abs:tg}=Math,qr={yariv:{ends:3.1,lands:.98},tal:{ends:2.3,lands:.545},anyone:{ends:1.04,lands:.545}},n_=["My heel!","Same heel!",`Not the
Achilles!`,`It went
\u201Cpop\u201D.`];function ng(n,e,t){e.heel=(t?1.05:.72)*(e.enraged?1.3:1),e.heelLock=e.enraged?2.1:3,n.audio("snap",t?.6:.36,t?1:1.25);let i=e.cries=(e.cries||0)+1;i%2===0||n.talk||n.cutIn||n.result||n.time<n.talkAfter||(n.talker=e,n.banter=n_[(i>>1)%4],n.talk=1.1,n.talkAfter=n.time+2.4)}function ig(n){let e=n.heel;if(e<.2)return[0,0,0];let t=e*3.1%1,i=tg(or(t*od));return[i>.55?3:1,.3*i,.09*or(e*9.7)]}function sg(n){if(n<.34)return[2,0,.03*or(n*70)];if(n<.8){let e=(n-.34)/.46;return[3,.86*or(od*e),-.3*e]}if(n<.98){let e=(n-.8)/.18;return[4,.1*(1-e),.1-.35*e]}if(n<1.4){let e=(n-.98)/.42;return[5,.16*e_(0,or(od*Qv(1,e*1.6))),0]}return n<2.5?t_((n-1.4)/.28)%2?[5,0,.05*or(n*21)]:[6,.03*tg(or(n*21)),0]:[7,0,.035*or(n*5)]}var{max:Hc,min:og,hypot:i_,sin:s_,cos:r_,round:o_}=Math,rg=2.3,a_=.37,ag=n=>n.burnt>0?1:og(1,n.load||0);function lg(n,e,t,i){n.director||e.small||e.burnt>0||e.hp<=0||n.result||(e.load=(e.load||0)+og(t,e.max*.09)/(e.max*a_*(1+.5*(e.breaks||0)))*(i?1.25:1),e.calm=1.6,e.load>=1&&!e.flight&&!e.takeOff&&!n.cutIn&&!e.change&&!n.sasson?.mode.match(/entrance|strip/)&&l_(n,e))}function l_(n,e){Object.assign(e,{load:0,burnt:rg,breaks:(e.breaks||0)+1,exposed:rg,recover:0,wind:0,rush:0,strike:0,anim:0,release:0,muzzle:0,pulse:0,speed:0,flinch:0,heel:0,preview:null,echo:null,route:null,move:"",double:!1,zones:[]}),e.y=Je(n.room,e.x,e.z,0,e.y+.1),n.queued=n.queued.filter(t=>t.owner!==e),n.shots=n.shots.filter(t=>t.owner!==e||t.back||t.disc),n.fx.push({shock:!0,x:e.x,z:e.z,y:e.y,life:.365,ttl:.365}),n.burst(e,null,26,e.y+1.1,16752688),n.pop("BURNOUT!   \u2022   DASH INTO THEM",1.5),n.audio("upgrade",.7,.6),n.audio("blam",.6,.7),n.hitstop=.07,n.shake=Hc(n.shake,.06),n.dash=0,n.talk=0}function cg(n,e,t){return e.burnt>0?(e.burnt=Hc(0,e.burnt-t),e.burnt||(e.cd=.45,e.exposed=0,n.burst(e,null,10,e.y+.3,16769200),n.audio("hop",.3,.8)),!0):!1}function hg(n,e){n.calm>0?n.calm-=e:n.load>0&&(n.load=Hc(0,n.load-.13*e))}function ug(n){let{p:e}=n;if(!n.rush)return!1;for(let t of n.living){if(!(t.burnt>0)||i_(t.x-e.x,t.z-e.z)>2.15||Math.abs(t.y-e.y)>1.4)continue;let i=Math.atan2(t.x-e.x,e.z-t.z),s=o_(70*n.tune.power);return Object.assign(t,{burnt:0,exposed:0,cd:.9,recover:.7}),n.rush=0,n.protection=Hc(n.protection,.7),n.reviews=(n.reviews||0)+1,n.knockX=-s_(i)*6,n.knockZ=r_(i)*6,n.fx.push({shock:!0,x:t.x,z:t.z,y:t.y,life:.365,ttl:.365}),n.burst(t,t.data.icon,12,t.y+1.2),n.audio("royal",.95,1.1),n.audio("blam",.9,.8),n.hitstop=.1,n.shake=.09,n.pop("PERFORMANCE REVIEW!   \u2212"+s,1.2),n.power(3),n.hurt(s,!0,t),!0}return!1}var{sin:ad,cos:ld,tan:c_,abs:cd,min:h_,hypot:fg}=Math,dg=[[0,0],[-.115,.014],[.115,-.013],[-.057,-.071],[.057,.071],[0,-.086]];function pg(n,e,t){let{room:i,p:s,gun:r}=n,o=r===1,a=new Map,c=new Map,h=new Map,u=n.tune.size,f=Of(n),d;for(let[g,l]of o?dg:[dg[0]]){let x=s.a+g,m=c_(s.pitch+l),p=ad(x),v=-ld(x),S=Tc(f,s,p,v,48,0,m),_=S?S.range:1/0,R=null,w=null;if(e)_=fg(e.x-s.x,e.z-s.z);else{for(let y of n.living){let b=y.x-s.x,N=y.z-s.z,L=b*ld(x)+N*ad(x),E=b*p+N*v,T=s.y-y.y+E*m;E>.02&&E<_&&cd(L)<.49*(y.small?.82:u)+E*.012&&T<(y.small?.24:.81+1.75*(u-1))&&T>-.85&&(R=y,_=E,R.aimed=T>(y.small?-.22:.28+1.4*(u-1)))}for(let y of n.shots){if(!(y.hp>0)||y.back||y.gone||y.age<.05)continue;let b=y.x-s.x,N=y.z-s.z,L=b*p+N*v;if(L<.1||L>=_)continue;let E=b*ld(x)+N*ad(x),T=s.y+.865+L*m-y.y;fg(E,T)<.14+(y.size||.5)*.46+L*.008&&(w=y,R=null,_=L)}}if(w)h.set(w,1+(h.get(w)||0));else if(R){let y=c.get(R)||{landed:0,high:0};y.landed++,R.aimed&&y.high++,c.set(R,y)}else if(!e)if(S)a.set(S.block,1+(a.get(S.block)||0));else{let y=(i.x+.36-s.x*Math.sign(p))/(cd(p)||1e-4),b=(i.z+.36-s.z*Math.sign(v))/(cd(v)||1e-4);_=h_(y,b,m>0?(7.35-s.y)/m:m<0?(-.84-s.y)/m:48),d={x:s.x+p*_,z:s.z+v*_,y:s.y+.865+m*_}}n.traces.push({x:s.x+p*_,z:s.z+v*_,y:s.y+.865+m*_,color:t?15759615:o?16758592:6551039,bolt:t})}return{foes:c,hits:a,wall:d,popped:h}}var u_={gal:{stamp:[`That includes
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
the other way.`],cans:[`That one was
still cold.`,`Zero sugar.
It won\u2019t even stain.`],fizz:["That was a \u201996.",`I have a guy
for the stains.`]},yaron:{rally:["Loser pays for Lux.",`Can I review that
with VAR?`],serve:[`Eleven\u2013zero.
You owe me Lux.`,`That was
a practice ball.`],smash:["That\u2019s table tennis.",`The lighting
is terrible here.`]},yariv:{sync:[`I can see your
calendar is free.`,`Who gave you
decline rights?`],fetch:[`Good catch.
Wrong dog.`,`Jesse would have
caught that.`],replyAll:[`Please stop
replying all.`,`I said REPLY
TO ME ONLY.`]}};function Ts(n,e,t){if(n.boss.type==="amir"&&!n.result&&!n.cutIn){t&&Xr(n,"hit",7);return}let i=u_[n.boss.type]?.[e];!i||n.result||n.cutIn||n.said.has(e)||e!=="refund"&&e!=="signed"&&n.time<n.talkAfter||(n.said.add(e),n.talker=n.boss,n.banter=i[t?0:1],n.talk=1.69,n.talkAfter=n.time+3.65)}var{min:f_,max:LA,hypot:mg}=Math,Vc=n=>n==="fill"||n==="encore",d_=n=>n==="riff"||n==="solo",hd=n=>Vc(n)||d_(n);function gg(n){let{p:e,boss:t}=n;n.zones=[{x:e.x,z:e.z,y:n.p.grounded?n.p.y:0,r:t.beatIndex===3?1.08:.93,drum:!0}],t.label=(t.move==="encore"?"Encore":"Drum fill")+"   "+(t.beatIndex+1)+" / 4"}function xg(n){let e=n.boss;e.beatIndex=0,e.pulse=0,e.priorHP=n.hp,Vc(e.move)?(e.wind=e.delay=1.08,gg(n)):e.wind=e.delay=.96,n.audio("kit",.54,1.28)}function yg(n){let{boss:e,p:t}=n;if(e.route=null,e.pulse=.31,Vc(e.move)){let c=n.zones[0],h=e.beatIndex===3;if(n.zones=[],c.life=c.ttl=.36,c.impact=!0,n.fx.push(c),n.burst(c,null,12,.14,h?16751679:15352575),n.audio(h?"crashkit":"kit",.99,[.91,1.06,.79,1][e.beatIndex]),n.shake=h?.064:.027,t.y<=c.y+.45&&mg(t.x-c.x,t.z-c.z)<c.r&&n.damage(h?19:12,!1,e),n.result||e.downAt)return;if(!h){e.beatIndex++,e.wind=e.delay=e.enraged?.46:.52,gg(n);return}if(e.move==="encore")for(let u=0;u<6;u++)n.launch(e,e.aim+(u-2.5)*.355,3,3.56);Ts(n,e.move,n.hp<e.priorHP),e.recover=.72,e.cd=1.61,e.exposed=.76;return}let i=e.move==="solo",s=i?4:3,r=i?[0,-.32,.32,0]:[0,-.22,.22],o=e.enraged?.31:.37,a=c=>{c&&(e.target=n.ahead(e),e.aim=Math.atan2(e.target.x-e.x,e.z-e.target.z)),e.pulse=.31,e.beatIndex=c,n.audio("riff",.78,[1,.84,1.12,.75][c]),n.launch(e,e.aim+r[c]*e.turn,"chord"+c%2,4.57,{wave:!0,y:.6,damage:15}),n.burst(e,null,4,.74,c%2?4718591:16715635)};a(0);for(let c=1;c<s;c++)n.later(o*c,()=>a(c));e.recover=(s-1)*o+.5,e.cd=e.recover+(e.enraged?.87:1.17),n.later(f_(1.74,mg(t.x-e.x,t.z-e.z)/5.6+.27),()=>Ts(n,e.move,n.hp<e.priorHP))}function vg(n,e){return(n.wind||n.recover)&&Vc(n.move)?n.wind?n.pulse?n.beatIndex%2?5:6:4:7:n.wind?e<.3?0:1:n.pulse?n.pulse>.185?2:3:n.recover>.4?1:0}function _g(n,e){let t=e?"#20f6ff":"#ff2475";n.lineJoin="round",n.lineCap="round",n.shadowColor=t,n.shadowBlur=21;for(let[i,s]of[[24,t],[7,"#fffadc"]]){n.beginPath();for(let r=0;r<=175;r++){let o=r/175;n.lineTo(24+o*464,118+Math.sin(o*8*Math.PI)*Math.sin(o*Math.PI)*39)}n.strokeStyle=s,n.lineWidth=i,n.stroke()}n.save(),n.translate(256,90),n.rotate(-.15),n.strokeStyle="#180919",n.fillStyle="#fff8a9",n.lineWidth=9,n.beginPath(),n.moveTo(-43,39),n.lineTo(-43,-56),n.lineTo(56,-64),n.lineTo(56,28),n.lineTo(33,28),n.lineTo(33,-34),n.lineTo(-20,-30),n.lineTo(-20,39),n.closePath(),n.stroke(),n.fill();for(let[i,s]of[[-48,40],[30,29]])n.beginPath(),n.ellipse(i,s,29,21,-.36,0,Math.PI*2),n.stroke(),n.fill();n.restore()}var{min:ar,max:Yr,abs:As,sin:Qa,cos:el,hypot:p_,atan2:kA,exp:m_,PI:g_}=Math,ko=(n,e,t)=>Yr(e,ar(t,n)),Ti=(n,e)=>p_(n,e),x_={gal:[3.9,2.3,1.28,[1,0,-1,-1,1]],elad:[4.4,2.25,1.47,[0,1,-1,0,-1]],michael:[2.5,3.6,1.03,[-1,1,1,-1]],sean:[4.8,2.8,1.58,[-1,0,1,-1]],daniel:[3.4,2.4,1.34,[1,-1,0,-1]],yehuda:[3.95,2.05,1.11,[0,1,1,-1]],tal:[4.5,2.58,1.48,[-1,1,0,1]],yaron:[4.25,3.45,1.91,[1,-1,-1,1]],yariv:[4.15,3.1,1.75,[1,0,-1,1,-1]],amir:[4.9,2.9,1.8,[1,-1,0,1,-1]]};function y_(n){let{p:e,boss:t}=n,[i,s,r,o]=x_[t.type],a=t.type==="michael",c=t.enraged,h=o[t.cycle%o.length],u=s*(c?1.12:1),f=Yr(.36,t.cd-.13),d=ar(4.35,u*f*(Ti(e.x-t.x,e.z-t.z)>6?1.52:1.02)),g=t.reserve?4.7:i+(a&&t.cycle%2?.58:0),l=t.x-e.x,x=t.z-e.z,m=Yr(.1,Ti(l,x)),p=-l/m,v=-x/m,S=m<2.55,_=As(t.x)>n.room.x-1.5||As(t.z)>n.room.z-1.5,R=p*n.pvz-v*n.pvx,w=ko(R*.32,-.72,.72),y=a?w+h*.68:h*r*(c?1.15:1)-w*.37,b=ko(m-g,-d,d),N=p*b-v*y,L=v*b+p*y,E=1/0,T;for(let z=0;z<=3;z++)for(let k=0;k<(z?24:1);k++){let H=k*g_/12,B=t.x+el(H)*d*z/3,W=t.z+Qa(H)*d*z/3;if(As(B)>n.room.x-.21||As(W)>n.room.z-.21||Gt(n.room,t,{x:B,z:W},.405,.02,.02))continue;let oe=ar(n.room.x-As(B),n.room.z-As(W)),ue=Ti(B-e.x,W-e.z);if(ue<ar(m,2.33)-.001)continue;let $=Ti(B-t.x-N,W-t.z-L)*.84+As(ue-g)*(S?1.5:.66)+Yr(0,1.14-oe)**2*2.3-oe*(_?.37:.07)+(Gt(n.room,{x:B,z:W},e,.14)?4.6:0)+(ue<2.48?(2.48-ue)*4:0)+n.living.reduce((fe,ve)=>fe+(ve===t?0:Yr(0,2.6-Ti(B-ve.x,W-ve.z))*3.2),0);$<E&&(E=$,T={x:B,z:W})}let M=T||t,I=Ti(M.x-t.x,M.z-t.z),U=ar(f,Yr(.37,I*1.44/u));t.route={x:t.x,z:t.z,dx:M.x-t.x,dz:M.z-t.z,seconds:U,time:0,travel:I},I>.1&&(t.turn=-v*(M.x-t.x)+p*(M.z-t.z)>0?1:-1)}function bg(n,e){let{boss:t,p:i}=n;if(t.recover>0||t.cd<=.07){t.speed=0;return}t.route||y_(n);let s=t.route;s.time+=e;let r=ar(1,s.time/s.seconds),o=r*r*(3-2*r),a=s.x+s.dx*o,c=s.z+s.dz*o,h=a-t.x,u=c-t.z,f=Ti(h,u);if(f<1e-5||s.travel<.2){t.speed=0,t.cd>.42&&s.time>.23&&(Gt(n.room,t,i,.12)||Ti(t.x-i.x,t.z-i.z)>6.1)&&(t.route=null);return}if(Ti(a-i.x,c-i.z)<2.05&&Ti(a-i.x,c-i.z)<Ti(t.x-i.x,t.z-i.z)){t.speed=0,s.travel=0;return}let d=ar(f,e*4.25);t.x+=h*d/f,t.z+=u*d/f,t.speed=d/e,t.stride+=d*.79;let g=h*el(i.a)+u*Qa(i.a);As(g)>f*.23&&(t.dir=g<0?-1:1)}function Sg(n,e,t,i){let s=1-m_(-i*6);n.pvx+=(ko((n.p.x-e)/i,-3,3)-n.pvx)*s,n.pvz+=(ko((n.p.z-t)/i,-3,3)-n.pvz)*s}function Mg(n,e){let{boss:t,p:i}=n;t.rush=Yr(0,t.rush-e);let s=1-t.rush/.49,r=s*(2-s)*t.drive,o=ko(t.fromX+Qa(t.aim)*r,-n.room.x+.21,n.room.x-.21),a=ko(t.fromZ-el(t.aim)*r,-n.room.z+.21,n.room.z-.21),c=Gt(n.room,t,{x:o,z:a},.41,.02,.02);if(c){ns(n,c.block,3,t),t.rush=0,t.exposed=1.2,t.recover=.92,t.route=null,n.pop("CRASH!   \u2022   SHOOT NOW"),n.audio("blam",.54,.78);return}(!t.echo||t.echo[0]?.at<n.time-.042)&&(t.echo??=[],t.echo.unshift({x:t.x,z:t.z,at:n.time}),t.echo.length=ar(4,t.echo.length)),t.x=o,t.z=a;let h=Ti(i.x-t.x,i.z-t.z);if(h<1.92||!t.rush){if(As((i.x-t.x)*el(t.aim)+(i.z-t.z)*Qa(t.aim))<t.path.w*.5&&h<2.3&&i.y<t.y+1.32){let f=n.hp;n.damage(23,!1,t),n.hp<f&&(n.knockX=Qa(t.aim)*9.3,n.knockZ=-el(t.aim)*9.3,n.hitstop=.064,n.shake=.106,n.audio("blam",.75,.78),n.thump=t.turn,n.impact=.32)}else n.pop("WHIFF!   \u2022   SHOOT NOW",.7),t.exposed=.96;t.rush=0,t.anim=.56,n.burst(t,null,10),t.route=null}}var{sin:Sn,cos:Es,hypot:tl,min:Xc,max:v_,PI:Zr,tan:__}=Math,qc=(n,e,t)=>v_(e,Xc(n,t)),Wc=(n,e)=>qc(n,-e-.13,e+.13),Jr=(n,e,t)=>n+(e-n)*t,wg=.865;function ud(n,e){let t=n.boss,i=t.aim,s=(e%2?-1:1)*t.turn,r=t.x-.34*Es(i)+.17*Sn(i),o=t.z-.34*Sn(i)-.17*Es(i),a=e?s*(e===1?1.22:-1.14):0,c=Wc(t.target.x+Es(i)*a,n.room.x),h=Wc(t.target.z+Sn(i)*a,n.room.z),u=tl(c-r,h-o),f=s*Xc(1.18,.27*u);t.release=.27,n.shots.push({disc:!0,owner:t,x:r,y:t.y+.94,base:t.y,rise:t.target.y-t.y,z:o,sx:r,sz:o,tx:c,tz:h,age:0,trail:[],a:i,bend:f,yaw:i,bank:.66,side:s,travel:qc(u/((t.enraged?6.6:5.5)*n.tune.shotSpeed),.52,1.3)}),n.audio("orbit",.66,1.17+.1*e)}function Yc(n){let{p:e}=n,t=null,i=1/0;for(let s of n.shots){if(!s.disc||s.reflected||s.age<.135)continue;let r=s.x-e.x,o=s.z-e.z,a=r*Sn(e.a)-o*Es(e.a),c=r*Es(e.a)+o*Sn(e.a),h=e.y+wg+a*__(e.pitch)-s.y,u=(n.gun?.66:.49)*n.tune.reach;a>.18&&a<i&&tl(c,h*1.32)<u&&!Gt(n.room,e,s,0,e.y+wg,s.y)&&(t=s,i=a)}return t}var Tg=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function Zc(n,e){let t=e.owner=Tg(n,e);zn(n,.5,200),e.reflected=!0,e.age=0,e.sx=e.x,e.sy=e.y,e.sz=e.z,e.travel=qc(tl(t.x-e.x,t.z-e.z)/8,.27,.72),e.trail.length=0,n.hit=.16,n.hitstop=.044,n.parries++,n.burst(e,null,10,e.y,6422524),n.audio("upgrade",.5,1.55),n.pop("RETURN TO SENDER!",.55)}function b_(n,e){if(n.shield||n.rush)return Zc(n,e),n.rush&&n.perfect(),!0;if(n.protection)return!1;let t=Sn(e.yaw),i=-Es(e.yaw);return n.damage(19,!1,e),n.audio("blam",.85,.64),n.audio("crash",.58,.87),n.knockX=t*8.9,n.knockZ=i*8.9,n.hitstop=.073,n.impact=.45,n.thump=e.side,n.shake=.12,n.pop("YOU GOT FLATTENED",.87),n.burst(e,null,19,e.y,10415871),!1}function fd(n,e,t){let i=e.age/e.travel,s=Xc(1,i),r=qc((i-1)/1.25,0,1),o=e.bend*(Sn(Zr*s)-1.48*Sn(Zr*r)),a=Sn(Zr*r)*1.1*(1-r);return e.x=Wc(Jr(Jr(e.sx,e.tx,s),t.x,r*r)+Es(e.a)*o+Sn(e.a)*a,n.x),e.z=Wc(Jr(Jr(e.sz,e.tz,s),t.z,r*r)+Sn(e.a)*o-Es(e.a)*a,n.z),e.y=e.base+e.rise*s*(1-r)+.94+.18*Sn(Zr*s)+.33*Sn(Zr*r),r<1}function Ag(n,e,t){let i=e.owner=Tg(n,e),s=n.p,r=e.x,o=e.z,a=e.y;e.age+=t;let c=e.age/e.travel;if((!e.trail.length||e.age-e.trail[0].age>=.017)&&(e.trail.unshift({x:r,y:e.y,z:o,age:e.age}),e.trail.length>10&&e.trail.pop()),e.reflected){let u=Xc(1,c),f=Sn(u*Zr)*e.side*.4;if(e.x=Jr(e.sx,i.x,u)+Es(e.a)*f,e.z=Jr(e.sz,i.z,u)+Sn(e.a)*f,e.y=Jr(e.sy,1.1+i.y,u)+Sn(u*Zr)*.44,u>=1)return n.hurt(86*n.tune.returns*n.tune.power,!0,i),n.burst(i,null,17,1.15,16768830),n.audio("blam",.82,1.24),n.shake=.052,n.hitstop=.057,n.result||(n.as(i,()=>Ts(n,"refund",!0)),i.exposed=.8,n.pop("FACT CHECKED!   \u2212"+Math.round(86*n.tune.returns*n.tune.power),.83)),!1}else if(!fd(n.room,e,i))return!1;let h=Gt(n.room,{x:r,z:o},e,.19,a,e.y);if(h&&(ns(n,h.block,3,e),!e.reflected||h.block.solid))return!1;if(tl(e.x-r,e.z-o)>1e-4&&(e.yaw=Math.atan2(e.x-r,o-e.z)),e.bank=.62+.19*Sn(e.age*8)+.06*Sn(e.age*23),!e.reflected){let u=tl(s.x-e.x,s.z-e.z);if(!e.near&&u<1.55&&(e.near=!0,n.audio("orbit",.46,1.78)),u<.59&&s.y<e.y+.1&&s.y+1.77>e.y)return b_(n,e)}return!0}var{sin:Kr,cos:Jc,hypot:Kc,abs:$c,min:jc,max:nl,atan2:md,PI:Eg}=Math,Cg=(n,e,t)=>nl(e,jc(t,n)),S_=n=>md(Kr(n),Jc(n)),gd=n=>n.disc?.59:n.wave?.6:n.size?.2+n.size*.26:.34;function xd(n,e,t){e.age+=t;let i=(e.base||0)+(e.lift||0)*jc(1,e.age/(e.travel||1));if(e.back||(e.y+=i-(e.lastY??e.base??0)),e.lastY=i,!e.back){if(e.paper)e.y=i+.86+.23*Kr(Eg*jc(1,e.age/e.travel))+.045*Jc(e.age*14+e.copy);else if(e.ball&&!e.task)e.y=i+.28+.68*$c(Kr(e.age*5.1+1.1));else if(e.hatch)e.y=i+.75+.22*Kr(Eg*e.age/e.hatch);else if(e.gold)e.y=i+.71+.18*Kr(e.age*6+e.phase);else if(e.swing){let s=e.age*.95;e.vx=Kr(e.bearing+s*e.swing)*e.speed,e.vz=-Jc(e.bearing+s*e.swing)*e.speed}if(e.homing&&e.age<e.until){let s=md(e.vx,-e.vz),r=S_(md(n.x-e.x,e.z-n.z)-s);if($c(r)<1.5){let o=s+Cg(r,-e.homing*t,e.homing*t),a=Kc(e.vx,e.vz);e.vx=Kr(o)*a,e.vz=-Jc(o)*a}}}}function yd(n,e){let t=n.back||n.tracer?1:jc(1,.45+3.4*n.age);n.x+=n.vx*e*t,n.z+=n.vz*e*t}function vd(n,e,t){for(let i of["x","z"]){let s=n[i]+.29;if(!($c(e[i])<=s)){if(!(e.bounce>0))return!1;e.bounce--,e["v"+i]*=-1,e[i]=Math.sign(e[i])*s,e.swing=0,t?.()}}return!0}function _d(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s,o=r?Cg(((t.x-n.x)*i+(t.z-n.z)*s)/r,0,1):0;return{near:Kc(n.x+i*o-t.x,n.z+s*o-t.z),y:n.y+(e.y-n.y)*o,t:o}}var M_=(n,e,t)=>n.disc?t<e+.1&&t+1.77>e:e+.13>t&&e-.13<t+1.32,dd=1/60;function w_(n,e){let{room:t}=n,i={x:n.p.x,z:n.p.z},s={...e},r=[{x:e.x,y:e.y,z:e.z,t:0}],o=e.age,a=()=>r.push({x:s.x,y:s.y,z:s.z,t:s.age-o});if(e.lob){for(let c=1;c<=14;c++){let h=e.age+(e.travel-e.age)*c/14,u=h/e.travel;r.push({x:e.sx+(e.tx-e.sx)*u,y:e.sy+(e.ty+.12-e.sy)*u+e.apex*4*u*(1-u),z:e.sz+(e.tz-e.sz)*u,t:h-e.age})}return r}for(let c=1;c<360;c++){let h={x:s.x,y:s.y,z:s.z};if(e.disc){if(s.age+=dd,!fd(t,s,e.owner))break;if(Gt(t,h,s,.19,h.y,s.y)){a();break}}else if(xd(i,s,dd),yd(s,dd),Gt(t,h,s,s.wave?.34:.08,h.y,s.y)||!vd(t,s)||s.hatch&&s.age>s.hatch||s.age>=(s.brief||5.2)){a();break}c%3===0&&a()}return r}function pd(n,e){let{p:t}=n;return t.grounded?t.y:nl(Je(n.room,t.x,t.z,.29,t.y+.02),t.y+(t.vy||0)*e-.5*n.tune.gravity*e*e)}var T_=n=>n.room.blocks.reduce((e,t)=>e*4+t.hp,0),Rg=new WeakMap;function Uo(n,e){if(e.gone||e.fake||e.mail||e.back||e.reflected)return null;let t=Rg.get(e);if(t?.now===n.time&&t.x===n.p.x&&t.z===n.p.z)return t;if(e.ring){let i=Kc(n.p.x-e.x,n.p.z-e.z),s=(i-e.r)/e.speed;t={path:null,t:s,hit:!e.spent&&i>=e.r-.12&&pd(n,nl(0,s))<e.y+.42&&n.p.y>e.y-.6}}else if(e.hang!==void 0)t={path:null,hit:!1,t:9,aiming:!0};else{let i=T_(n);(!t?.path||t.broken!==i||t.owner!==e.owner||t.vx!==e.vx&&t.vz!==e.vz&&!e.swing&&!e.disc||e.age-t.age>(e.homing&&e.age<e.until||e.disc?.07:9))&&(t={path:w_(n,e),age:e.age,broken:i,owner:e.owner,vx:e.vx,vz:e.vz,version:(t?.version||0)+1});let s=e.age-t.age,r=gd(e);if(t.hit=!1,t.t=9,t.past=s,e.lob)t.t=e.travel-e.age,t.hit=Kc(n.p.x-e.tx,n.p.z-e.tz)<e.r&&$c(pd(n,t.t)-e.ty)<.85;else for(let o=1;o<t.path.length;o++){let a=t.path[o-1],c=t.path[o];if(c.t<s)continue;let{near:h,y:u,t:f}=_d(a,c,n.p),d=a.t+(c.t-a.t)*f-s;if(h<r&&d>-.03&&M_(e,u,pd(n,nl(0,d)))){t.hit=!0,t.t=nl(0,d);break}}}return t.now=n.time,t.x=n.p.x,t.z=n.p.z,Rg.set(e,t),t}var{sin:$r,cos:jr,hypot:Yn,abs:rl,min:bd,max:Rs,atan2:Oo,PI:A_,round:Pg,random:E_}=Math,Ig=(n,e,t)=>Rs(e,bd(t,n)),sl=(n,e)=>e.owner.downAt&&n.living[0]||e.owner;function Qc(n){let{p:e,room:t}=n,i,s=1/0;for(let r of n.shots){if(!(r.ball||r.hatch||r.paper)||r.back||r.gone||r.age<.11)continue;let o=r.x-e.x,a=r.z-e.z,c=o*$r(e.a)-a*jr(e.a);if(c<.15||c>=s)continue;let h=o*jr(e.a)+a*$r(e.a),u=e.y+.865+Math.tan(e.pitch)*c-r.y;Yn(h,u*.74)>(n.gun?.65:.44)*n.tune.reach||Gt(t,e,r,0,e.y+.865,r.y)||(s=c,i=r)}return i}function Sd(n,e){e.back=!0,e.hatch=0,e.age=0,e.bounce=0,e.returns=(e.returns||0)+1,n.burst(e,null,8,e.y,4259839),n.audio("ping",.64,1.4),n.parries++,n.hit=.13,n.hitstop=.032,zn(n,.45+.2*e.returns,200*e.returns),e.task&&Xr(n,"back",11),n.pop(e.paper?"SIGNED BY THE COW!":e.task?"REASSIGNED!":e.fetch?"GOOD THROW!":e.ball?e.returns>1?"RALLY  \xD7"+e.returns:"RETURN SERVE!":"CANCEL SUBSCRIPTION!",.65)}function eh(n,e,t=!1){if(!e.gone){if(e.gone=!0,n.burst(e,null,6,e.y,e.mail?16766044:13077503),e.mail){n.director.popped(e);return}e.can&&(n.audio("fizz",.5,1.2),n.burst(e,null,12,e.y+.1,16180164),n.fx.push({splat:!0,x:e.x,z:e.z,y:e.y-.2,size:1.1,life:.8,ttl:.8}),Qs(n,{x:e.x,z:e.z,y:e.y},1,{y:.1,up:4,ttl:1.4})),t||(n.audio("ping",.3,1.7),n.hit=.09),zn(n,.09,50),n.power(.2)}}function Md(n,e){e.grazed=!0,!(n.whiff>.2)&&(n.whiff=.32,n.grazes++,n.whiffSide=Math.sign((e.x-n.p.x)*jr(n.p.a)+(e.z-n.p.z)*$r(n.p.a))||1,n.audio("whiff",.3,.9+E_()*.3),zn(n,.24,75),n.power(.55))}function Lg(n,e,t){let{p:i}=n;if(e.fake)return n.burst(e,null,9,e.y,10906623),!1;if(n.rush&&(e.ball||e.hatch||e.paper))return Sd(n,e),n.perfect(),!0;let s=n.hp;return n.damage(t??e.damage,e.freeze,{x:e.x-e.vx*.32,z:e.z-e.vz*.32}),e.paper&&n.hp<s&&(n.denied=.57,n.paperStamp=!0,n.audio("royal",.7,1.14),n.burst(e,null,8,e.y,16766546)),!1}function R_(n,e,t){let{p:i,room:s}=n,r=e.r;e.age+=t,e.r+=e.speed*t;let o=Yn(i.x-e.x,i.z-e.z);return o>=r-.12&&o<=e.r+.12&&!e.spent&&(i.y<e.y+.42&&i.y>e.y-.6?(e.spent=!0,n.protection||n.as(e.owner,()=>n.damage(e.damage,!1,e))):i.y>=e.y+.42&&i.y<e.y+2.4&&!i.grounded&&!e.grazed&&Md(n,e)),e.r<Rs(s.x,s.z)*1.9&&!n.result}function C_(n,e,t){let{p:i}=n;e.age+=t;let s=bd(1,e.age/e.travel),r=e.x,o=e.z;if(e.x=e.sx+(e.tx-e.sx)*s,e.z=e.sz+(e.tz-e.sz)*s,e.y=e.sy+(e.ty+.12-e.sy)*s+e.apex*4*s*(1-s),e.vx=(e.x-r)/t,e.vz=(e.z-o)/t,s<1)return!0;n.fx.push({shock:!0,small:e.r,x:e.x,z:e.z,y:e.ty,life:.3,ttl:.3}),n.burst({x:e.tx,z:e.tz},null,9,e.ty+.25,e.puddle?8381695:e.can?16180164:16757588),e.can&&n.fx.push({splat:!0,x:e.tx,z:e.tz,y:e.ty,size:e.r*2.1,life:.9,ttl:.9}),n.audio(e.puddle?"bottle":e.can?"fizz":e.skip?"ping":"crash",.34,e.puddle?.8:1.6);let a=Yn(i.x-e.tx,i.z-e.tz);return a<e.r&&rl(i.y-e.ty)<.85?Lg(n,e):a<e.r+.55&&rl(i.y-e.ty)<.85&&Md(n,e),n.result||n.cutIn||(e.puddle&&n.hazards.push({x:e.tx,z:e.tz,y:e.ty,r:e.r*1.04,ttl:3.4,life:3.4}),e.skip&&n.as(sl(n,e),()=>{let c={x:e.tx,z:e.tz,y:e.ty},h=Oo(e.tx-e.sx,e.sz-e.tz),u=Oo(i.x-e.tx,e.tz-i.z)-h;n.launch(c,h+Rs(-.5,bd(.5,Oo($r(u),jr(u)))),"tennis",3.3,{ball:!0,fetch:!0,bounce:1,damage:10,size:.4,brief:2.8})}),e.rolls&&n.as(sl(n,e),()=>n.launch({x:e.tx,z:e.tz,y:e.ty},Oo(i.x-e.tx,e.tz-i.z),"can1",2.5,{can:!0,hp:1,y:.2,damage:8,size:.46,brief:2.6})),e.crumbs&&n.as(sl(n,e),()=>{for(let c=0;c<e.crumbs;c++)n.launch({x:e.tx,z:e.tz,y:e.ty},c*2*A_/e.crumbs+e.tx,e.crumb||"s11",2.3,{y:.42,damage:8,size:.4,brief:1.5})})),!1}function I_(n,e,t,i){if(e.gone)return!1;if(n.result||n.cutIn)return!n.result;if(e.disc)return Ag(n,e,t);if(e.ring)return R_(n,e,t);if(e.lob)return C_(n,e,t);if(e.mail)return n.director.fly(e,t);let{room:s,p:r}=n;if(e.flash=Rs(0,(e.flash||0)-t),e.hang!==void 0){if(e.hang>0)e.hang-=t;else if(e.wait>0){if(e.wait-=t,e.wait<=0){let c=n.ahead(e,6.6),h=Oo(c.x-e.x,e.z-c.z),u=6.6*n.tune.shotSpeed,f=Yn(c.x-e.x,c.z-e.z);e.vx=$r(h)*u,e.vz=-jr(h)*u,e.base=e.y-.78,e.lift=c.y-e.base,e.lastY=void 0,e.age=.2,e.travel=.2+f/u,e.hang=void 0,n.audio("pew",.2,1.5)}return!0}}let o={x:e.x,z:e.z,y:e.y};if(xd(r,e,t),e.back){let c=e.owner=sl(n,e),h=Yn(c.x-e.x,c.z-e.z);if(h<.44){if(e.ball&&e.rally>0&&!c.rush&&!c.exposed){e.rally--,e.back=!1,e.age=0,e.grazed=!1,e.closest=9,e.bounce=1,c.strike=.265,c.anim=.4,c.turn*=-1;let d=n.ahead(c,8),g=Oo(d.x-e.x,e.z-d.z),l=(7.2+1.7*e.returns)*n.tune.shotSpeed,x=Yn(d.x-e.x,d.z-e.z);return e.vx=$r(g)*l,e.vz=-jr(g)*l,e.base=c.y,e.lift=d.y-c.y,e.travel=Rs(.12,x/l),e.y=c.y+.9,e.lastY=c.y,n.audio("ping",.7,1.15+.2*e.returns),n.burst(e,null,6,e.y,16771918),n.pop("HE GOT TO IT!",.5),!0}let f=Pg((e.paper?72:e.ball?54+36*(e.returns-1):38)*n.tune.returns*n.tune.power);return n.burst(e,null,12,e.y,5434623),n.hurt(f,!0,c),e.paper&&n.as(c,()=>Ts(n,"signed",!0)),e.returns>1&&!n.result&&n.pop("MATCH POINT   \u2212"+f,.9),n.audio("blam",.49,1.34),n.shake=.041,c.exposed=Rs(c.exposed,.48),!1}let u=9+3*((e.returns||1)-1);e.vx=(c.x-e.x)*u/h,e.vz=(c.z-e.z)*u/h,e.y+=t*(c.y+1.16-e.y)*6}yd(e,t);let a=Gt(s,o,e,e.wave?.34:.08,o.y,e.y);if(a&&(ns(n,a.block,e.wave||e.back?3:1,e),n.result||n.cutIn||!e.back||a.block.solid))return!1;if(!vd(s,e,()=>{n.audio(e.ball?"ping":"pew",.12,1.36),n.burst(e,null,3,e.y,16771918)}))return e.tracer&&n.burst(e,null,4,e.y,16757018),!1;if(e.hatch&&e.age>e.hatch)return i.push(e),n.burst(e,null,5,e.y,16762694),!1;if(!e.back){let{near:c,y:h}=_d(o,e,r),u=h+.13>r.y&&h-.13<r.y+1.32;if(u&&c<gd(e))return Lg(n,e);c<e.closest?e.closest=c:!e.grazed&&!e.fake&&c>e.closest+.08&&e.closest<.95&&(u||h<r.y+.2)&&!n.shield&&Md(n,e)}return e.age<(e.brief||5.2)&&!n.result}function Dg(n,e){let t=[],i=n.shots;n.shots=[];let s=i.filter(r=>I_(n,r,e,t));if(n.shots=s.concat(n.shots),n.result){n.shots=[];return}for(let r of t)n.as(sl(n,r),()=>{n.audio("chirp",.16,1.4),n.chick({x:r.x,z:r.z,y:r.lastY||0})})}function il(n,e,t){let{x:i,y:s,z:r}=e,o=n.tune,{p:a}=n;n.fx.push({shock:!0,x:i,z:r,y:Je(n.room,i,r,0,s+.2),life:.365,ttl:.365}),n.burst({x:i,z:r},null,16,s+.2,16766834);for(let u=0;u<9;u++)n.fx.push({sheet:!0,x:i,y:s+.3,z:r,vx:$r(u*2.4)*(1.2+u%3),vz:jr(u*2.4)*(1.2+u%3),vy:2+u%4*.7,life:.8,ttl:.8});n.audio("crash",.6,.9),n.audio("blam",.62,.82),n.shake=Rs(n.shake,.075);let c=o.power*(n.high?2:a.grounded?1:1.5);for(let u of n.living){let f=Yn(u.x-i,u.z-r,(u.y+.8-s)*.7);if(u!==t&&f>2.3)continue;let d=(u===t?68:50*(1-f/3.4))*(u.exposed?1.65:u.recover>.05?1.32:1);if(n.boss=u,n.hurt(d*c,u===t,u),n.result||n.cutIn)return;n.power(u===t?3:1.5)}for(let u of n.room.blocks)if(u.hp&&Yn(u.x-i,u.z-r)<u.r+1.1&&(ns(n,u,3,u),n.result||n.cutIn))return;let h=0;for(let u of n.shots)!u.disc&&!u.ring&&!u.back&&!u.gone&&Yn(u.x-i,u.z-r)<2.5&&rl(u.y-s)<2.6&&(u.hp>3?u.hp-=3:(eh(n,u,!0),h++));h>2&&n.pop("INBOX CLEARED   \xD7"+h,.7),Yn(a.x-i,a.z-r)<2&&s<a.y+.9&&s>a.y-1.4&&(a.vy=Rs(a.vy,10.2),a.grounded=!1,n.grace=0,n.audio("launch",.3),zn(n,.35,150),n.pop("PAPER JUMP!",.6))}function Ng(n,e){if(n.result||n.cutIn){n.result&&(n.rockets=[]);return}n.rockets=n.rockets.filter(t=>{if(n.result||n.cutIn)return!1;t.age+=e;let{room:i}=n,s={...t};if(t.dog){let a=n.living.reduce((h,u)=>!h||Yn(u.x-t.x,u.z-t.z)<Yn(h.x-t.x,h.z-t.z)?u:h,null);if(!a)return!1;let c=Yn(a.x-t.x,a.z-t.z);return t.vx=(a.x-t.x)/c*9.5,t.vz=(a.z-t.z)/c*9.5,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=Ig(a.y-t.y,-7*e,7*e),c<.8?(n.hurt(45*n.tune.power,!0,a),a.exposed=Rs(a.exposed,.9),n.burst(t,null,12,t.y+.7,16742075),n.result||n.pop("GOOD GIRL!   \u2212"+Pg(45*n.tune.power),.7),!1):t.age<4}t.vy-=2.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;for(let a of n.living){let c=t.x-s.x,h=t.z-s.z,u=Ig(((a.x-s.x)*c+(a.z-s.z)*h)/(c*c+h*h||1),0,1),f=n.tune.size,d=s.y+(t.y-s.y)*u;if(Yn(s.x+c*u-a.x,s.z+h*u-a.z)<.62*f&&d>a.y-.2&&d<a.y+1.85*f)return il(n,{x:s.x+c*u,y:d,z:s.z+h*u},a),!1}for(let a of n.shots)if(a.mail&&!a.gone&&Yn(a.x-t.x,a.y-t.y,a.z-t.z)<.9)return il(n,t),!1;let r=Gt(i,s,t,.05,s.y,t.y);if(r)return il(n,{x:s.x+(t.x-s.x)*r.range*.95,y:t.y,z:s.z+(t.z-s.z)*r.range*.95}),!1;let o=Je(i,t.x,t.z,0,s.y+.05);return t.y<=o+.04?(il(n,{x:t.x,y:o+.05,z:t.z}),!1):rl(t.x)>i.x+.4||rl(t.z)>i.z+.4||t.y>7.2?(il(n,t),!1):t.age<4})}var{sin:rs,cos:Qr,hypot:th,min:eo,max:Cs,atan2:wd,PI:kg,round:P_,floor:iE,abs:Ug}=Math,ol=(n,e,t)=>Cs(e,eo(t,n));var nh={news:{icon:"s6",name:"Newsletter",tip:"Slow. Endless. You never signed up.",hp:1,speed:3.9,damage:7,size:.86,points:80,color:16767386},reply:{icon:"envelope",name:"Reply all",tip:"Shoot it and two more people reply.",hp:1,speed:3.5,damage:8,size:.92,points:110,color:8381695},urgent:{icon:"s5",name:"URGENT!!",tip:"Waits, then comes straight at you. Sidestep it.",hp:1,speed:12.5,damage:12,size:.86,points:170,color:16734780},question:{icon:"s4",name:"\u201CA friend is asking\u2026\u201D",tip:"Weaves about. Takes two hits.",hp:2,speed:3,damage:9,size:1,points:150,color:12880895},tag:{icon:"s9",name:"@all",tip:"Fast and clingy. Shoot it first.",hp:1,speed:5.4,damage:8,size:.72,points:130,color:5552383},phish:{icon:"s7",name:"Phishing",tip:"It\u2019s on a hook. Do NOT shoot. Let it go by.",hp:1,speed:3.7,damage:0,size:.96,points:0,color:9306010},invite:{icon:"meeting",name:"5-minute sync",tip:"Six hits. Runs over.",hp:6,speed:2.1,damage:18,size:1.35,points:320,color:16731491},chair:{icon:"s12",name:"The good chair",tip:"There is no good chair. Fourteen hits.",hp:14,speed:1.75,damage:26,size:1.95,points:900,color:14148338},gold:{icon:"s8",name:"Approved leave",tip:"Shoot it for double damage and a refill.",hp:2,speed:4.6,damage:0,size:.95,points:400,color:16765500}},Og=["Good morning, team","Per my last email","Quick question","Adding a few people","Yariv replied all","Mandatory security training","Friendly reminder","Moving this to a call","Looping in legal","The good chairs are gone","Circling back","Sorry for the double send","Please ignore my last email","Who has AAA batteries?","Yariv replied all. Again."],zg=[["news"],["news","news","urgent"],["news","question","question"],["reply","reply","news"],["reply","tag","envelope"],["phish","news","urgent","phish"],["question","tag","urgent"],["invite","news","reply","tag"],["phish","urgent","question","reply"],["invite","tag","urgent","reply"]],ih=class{constructor(e,t=1){Object.assign(e.boss,{ghost:!0,hp:1,max:1,y:-60,x:0,z:0}),this.g=e,this.roll=Fr(t),this.wave=0,this.rest=1.7,this.queue=[],this.clock=0,this.sent=0,this.read=0}get open(){return this.g.shots.reduce((e,t)=>e+(t.mail&&t.mail!=="phish"&&t.mail!=="gold"&&!t.gone?1:0),0)}get left(){return this.open+this.queue.filter(e=>e.kind!=="phish"&&e.kind!=="gold").length}start(){let e=++this.wave,{roll:t}=this,i=this.g;this.title=Og[(e-1)%Og.length];let s=e%5===0,r=zg[eo(e-1,zg.length-1)].filter(h=>nh[h]),o=P_(6+e*1.75+(s?5:0)),a=Cs(.24,1.02-.052*e)*(s?.62:1),c=e<3?.62:e<6?1.25:e<9?2.1:kg;this.queue=[];for(let h=0;h<o;h++)this.queue.push({at:.35+h*a,kind:s&&h%2?"reply":t.pick(r),off:(t()*2-1)*c});e%5===0&&this.queue.push({at:.35+o*a*.4,kind:"chair",off:(t()-.5)*.5}),e%3===2&&this.queue.push({at:1+t()*o*a*.6,kind:"gold",off:.8}),this.queue.sort((h,u)=>h.at-u.at),this.size=this.queue.length,this.clock=0,i.pop("WAVE "+e+"   /   "+this.title.toUpperCase(),1.7),i.audio("call")}step(e){let t=this.g;if(this.rest>0){this.rest-=e,this.rest<=0&&this.start();return}for(this.clock+=e;this.queue.length&&this.queue[0].at<=this.clock;)this.send(this.queue.shift());if(this.queue.length&&!this.open&&this.queue[0].at-this.clock>.5&&(this.clock=this.queue[0].at-.5),!this.queue.length&&!this.left){this.rest=2.3;for(let s of t.shots)s.mail&&(s.gone=!0);let i=eo(18,t.maxHP-t.hp);t.hp+=Cs(0,i),zn(t,.5,300+100*this.wave),t.audio("upgrade",.5,1.2),t.pop("INBOX ZERO"+(i>0?"   /   +"+i+" HP":""),1.3),this.wave%3===0&&(t.perkDue=!0)}}send({kind:e,off:t}){let{p:i,room:s}=this.g,r=i.a+t,o=13,a=ol(i.x+rs(r)*o,-s.x-.1,s.x+.1),c=ol(i.z-Qr(r)*o,-s.z-.1,s.z+.1);th(a-i.x,c-i.z)<5&&(a=ol(i.x-rs(r)*o,-s.x,s.x),c=ol(i.z+Qr(r)*o,-s.z,s.z)),this.post(e,a,2.7+this.roll()*1.5,c)}post(e,t,i,s,r={}){let o=nh[e],a=this.g,c=o.speed*(1+eo(.5,this.wave*.022))*a.tune.shotSpeed;a.shots.push({mail:e,icon:o.icon,x:t,y:i,z:s,vx:0,vz:0,hp:o.hp,full:o.hp,speed:c,damage:o.damage,size:o.size,age:0,bounce:0,closest:9,phase:this.sent*1.7,owner:a.boss,...e==="urgent"?{wait:.95}:{},...e==="gold"?{side:this.sent%2?1:-1}:{},...r}),this.sent++}fly(e,t){let i=this.g,{p:s,room:r}=i;e.age+=t,e.flash=Cs(0,(e.flash||0)-t);let o=th(s.x-e.x,s.z-e.z),a=wd(s.x-e.x,e.z-s.z);if(e.wait>0){if(e.wait-=t,e.y+=(s.y+1.9-e.y)*t*2,e.wait<=0){let g=i.ahead(e,e.speed),l=wd(g.x-e.x,e.z-g.z);e.vx=rs(l)*e.speed,e.vz=-Qr(l)*e.speed,e.dive=(s.y+.75-e.y)/Cs(.1,th(g.x-e.x,g.z-e.z)/e.speed),i.audio("pew",.3,.7)}return!0}let c={x:e.x,y:e.y,z:e.z};if(e.mail==="urgent")e.y=Cs(s.y+.3,e.y+e.dive*t);else if(e.mail==="gold")e.heading??=a+e.side*1.05,e.vx=rs(e.heading)*e.speed,e.vz=-Qr(e.heading)*e.speed,e.y=s.y+1.7+.35*rs(e.age*3);else{let g=e.mail==="question"?.95*Qr(e.age*2.6+e.phase):e.mail==="tag"?.5*rs(e.age*5+e.phase):.18*rs(e.age*2+e.phase),l=e.past?e.past:a+g*eo(1,o/3);e.vx=rs(l)*e.speed,e.vz=-Qr(l)*e.speed;let x=s.y+.8+eo(2.2,Cs(0,o-1.6)*.25);e.y+=(x-e.y)*eo(1,t*3.2),e.mail==="phish"&&!e.past&&o<1.7&&(e.past=a+.55*(rs(e.phase)<0?-1:1))}if(e.x+=e.vx*t,e.z+=e.vz*t,e.y=Cs(e.y,Je(r,e.x,e.z)+.42),e.mail==="phish"&&e.past&&o>3.2)return i.pop("REPORTED AS PHISHING   +250",.8),zn(i,.35,250),i.power(1),this.read++,i.audio("ping",.4,1.2),!1;if(Ug(e.x)>r.x+.8||Ug(e.z)>r.z+.8)return!1;let h=e.x-c.x,u=e.z-c.z,f=ol(((s.x-c.x)*h+(s.z-c.z)*u)/(h*h+u*u||1),0,1),d=th(c.x+h*f-s.x,c.z+u*f-s.z);return e.mail!=="phish"&&e.mail!=="gold"&&d<.24+e.size*.24&&e.y<s.y+1.6&&e.y>s.y-.5?i.protection&&!i.shield&&!i.rush?(i.burst(e,null,5,e.y),!1):i.shield||i.rush?(e.gone=!0,this.popped(e),i.parries++,i.rush&&i.perfect(),!1):(i.damage(e.damage,!1,c),i.burst(e,null,8,e.y,16734780),!1):e.age<26&&!i.result}popped(e){let t=this.g,i=nh[e.mail];if(t.audio("ping",.42,1.1+.3*(e.phase*7%1)),t.hit=.12,e.mail==="phish"){t.hitsTaken++,t.audio("hurt"),t.streak=0,t.protection=0,t.damage(14,!1,e),t.result||t.pop("YOU CLICKED THE LINK",1.1);return}if(this.read++,zn(t,.16+.02*i.hp,e.tiny?40:i.points),t.power(.3+.1*i.hp),t.streak++,t.streakTime=2.2,t.bestStreak=Cs(t.bestStreak,t.streak),e.mail==="gold"&&(t.high=6,t.ammo=t.cap,t.reload=0,t.dash=0,t.audio("upgrade",.6,1.4),t.pop("LEAVE APPROVED   /   DOUBLE DAMAGE",1.1)),e.mail==="reply"&&!e.tiny)for(let s of[-1,1]){let r=wd(e.x-t.p.x,t.p.z-e.z)+s*kg/2;this.post("reply",e.x+rs(r)*.8,e.y+.3,e.z-Qr(r)*.8,{tiny:!0,size:.56,damage:5})}i.hp>4&&t.fx.push({shock:!0,x:e.x,z:e.z,y:Je(t.room,e.x,e.z,0,e.y),life:.365,ttl:.365})}cleared(e){e.mail!=="phish"&&!e.gone&&(e.gone=!0,this.read++,zn(this.g,.08,nh[e.mail].points*.5))}};var{min:ri,max:Nt,abs:ll,PI:to,sin:mn,cos:Mn,hypot:al,floor:L_,atan2:cl,round:zo,random:lr}=Math,Rn=(n,e)=>cl(e.x-n.x,n.z-e.z),sh=n=>cl(mn(n),Mn(n)),oi=(n,e)=>al(n.x-e.x,n.z-e.z),si=(n,e,t)=>Nt(e,ri(t,n)),Fg={saucers:[{a:-.54},{a:0},{a:.54}],ruler:[{a:0}],discs:[{a:0}],return:[{a:0}],combo:[{a:0}],eggs:[-2,-1,0,1,2].map(n=>({a:n*.39})),prompt:[{a:-.44},{a:.44}],steak:[{a:-.44},{a:0},{a:.44}],serve:[{a:0}],rally:[{a:0}],papers:[{a:0}],riff:[{a:0}],solo:[{a:0}],tasks:[{a:-.36},{a:0},{a:.36}],paperJam:Array.from({length:11},(n,e)=>({a:(e/10-.5)*2.1})),hallucinate:[-3,-2,-1,0,1,2,3].map(n=>({a:n*.27}))},Oi=(n,e,t)=>({x:n.x+mn(e)*t,z:n.z-Mn(e)*t});function Td(n,e){if((e.y||0)>(n.y||0)+(n.id==="stamp"?5:n.id==="scan"||n.id==="cross"?1.23:.48))return!1;if(n.r)return oi(n,e)<n.r;let t=e.x-n.x,i=e.z-n.z;return ll(t*Mn(n.a)+i*mn(n.a))<n.w*.5&&ll(t*mn(n.a)-i*Mn(n.a))<n.d*.5}var no=class{constructor(e,t,i={}){let s=rn[e];if(!s)throw Error("Unknown arena");let r=i.tune||nr(),o=i.foes||[s.id];if(Object.assign(this,{level:e,events:t,data:s,tune:r,mode:i.mode||"story",story:!i.foes,room:r0(s.id),focus:0,boost:0,perfects:0,stinger:0,enemyBearing:0,bolt:0,hitScore:0,press:0,streak:0,streakTime:0,bestStreak:0,crit:0,said:new Set,talk:0,talkAfter:0,pvx:0,pvz:0,knockX:0,knockZ:0,hitstop:0,impact:0,thump:1,denied:0,time:0,cutIn:!1,maxHP:r.maxHP,hp:r.maxHP,shield:0,protection:0,ouch:0,roll:0,shake:0,bob:0,walk:0,recoil:0,stuck:0,sticky:0,rush:0,dash:0,charge:r.shieldStart,parries:0,grazes:0,hitsTaken:0,whiff:0,style:0,points:0,idle:0,promoted:0,rankUp:0,jumps:0,gun:r.onlyPanini?1:0,cap:r.cap,ammo:r.cap,fire:0,reload:0,shotAt:-10,swapAt:-10,rounds:0,hit:0,jumpBuffer:0,grace:0,land:0,high:0,padLock:0,fx:[],shots:[],rockets:[],hazards:[],queued:[],traces:[],popTime:0,p:{x:0,y:0,vy:0,grounded:!0,z:3.38,a:0,pitch:0}}),r.noCover)for(let c of this.room.blocks)c.hp=0;let a=o.length>1?[[-1.2,-.5],[1.2,-.7],[0,-2.4]]:[[0,-.48]];this.foes=o.map((c,h)=>{let u=rn.findIndex(l=>l.id===c),f=zo((880+(i.round??u)*62)*r.foeHP),[d,g]=a[h];return{type:c,data:rn[u],index:u,slot:h,zones:[],preview:null,x:d,y:0,z:g,hp:f,max:f,stride:0,speed:0,anim:0,hit:0,dir:1,cd:1.65*r.foeTime+h*.95,cycle:h*2,wind:0,rush:0,recover:0,enraged:!1,turn:h%2?-1:1,route:null,flinch:0,flinchLock:0,heel:0,heelLock:0,exposed:0,strike:0,change:0,reserve:!1,muzzle:0,release:0,pulse:0,week:1,move:""}}),o.length>1&&o[0]===o[1]&&(o[1]==="gal"&&Object.assign(this.foes[1],{reserve:!0,switched:2}),o[1]==="daniel"&&(this.foes[1].cycle=1)),this.host=this.boss=this.foes[0],this.fetchIn=r.fetch,Object.assign(this,i.carry),this.hp=ri(this.hp,this.maxHP),this.mode==="inbox"?this.director=new ih(this,i.seed):r.jesse&&Ac(this),this.began=0,i.entrance&&j0(this)}get zones(){return this.boss.zones}set zones(e){this.boss.zones=e}get living(){return this.foes.filter(e=>!e.downAt&&!e.ghost)}as(e,t){let i=this.boss;this.boss=e;try{return t()}finally{this.boss===e&&(this.boss=i)}}audio(...e){this.events.play(...e)}later(e,t){let i=this.boss;this.queued.push({t:e,owner:i,fn:()=>this.as(i,t)})}pop(e,t=.9){this.banner=e,this.popTime=t}burst(e,t,i=8,s=.82,r=16777215){for(let o=0;o<i;o++){let a=lr()*to*2,c=.5+lr()*1.5,h=(t?.54:.17)+lr()*.2;this.fx.push({x:e.x,y:s,z:e.z,vx:mn(a)*c,vz:Mn(a)*c,vy:lr()*2.7-.4,icon:t,size:t?.27:.14,color:r,life:h,ttl:h})}}word(e,t,i=.77){let s=Rn(this.p,e),r=.47;this.fx.push({...Oi(e,s+to*.5,(this.rounds%2?1:-1)*.52),y:1.19+(e.y||0),vy:.76,word:t,size:i,ttl:r,life:r})}finish(e){this.talk=0,this.cutIn=!1,this.result=e?"win":"lose",this.endTime=this.time-this.began,this.slow=.63,this.queued=[],this.shots=[],this.hazards=[],this.popTime=0;for(let t of this.foes)t.zones=[],t.wind=0,t.preview=null;if(this.jesse&&a0(this.jesse),this.sasson&&(this.boss=this.sasson.host),this.audio(e?"blam":"hurt",1,.8),this.boss.type==="amir"&&rr(this,e?"limit":"lost",!0),e){this.slow=(qr[this.boss.type]||qr.anyone).ends;let t=this.boss.data.icon;this.burst(this.boss,t,22,this.boss.y+1.03),this.burst(this.boss,null,28),this.hitstop=.064,this.shake=.073}else this.ouch=.6}fell(e){e.downAt=this.time||1e-4,e.zones=[],e.wind=e.rush=e.change=0,e.preview=null,this.queued=this.queued.filter(s=>s.owner!==e),zn(this,1,1e3),e.type==="tal"&&Qs(this,e,18,{y:2.6,tall:3.4,up:0,out:1.2,ttl:3.4}),e.type==="yariv"&&this.audio("snap",.8);let t=this.living;if(!t.length)return this.finish(!0);this.shots=this.shots.filter(s=>s.owner!==e),this.burst(e,e.data.icon,18,e.y+1),this.audio("blam",.9,.8),this.shake=.06,this.hitstop=.05,this.boss===e&&(this.boss=t[0]);let i=t[0];i.enraged||(i.enraged=!0,i.takeOff=!0),this.pop(e.type.toUpperCase()+" IS OUT   \u2022   "+i.type.toUpperCase()+" IS COVERING",1.5)}hurt(e,t=!1,i=this.boss){if(this.result||i.ghost||i.downAt||this.arrival)return;e=zo(e);let s=ri(e,i.hp);i.hp=Nt(0,i.hp-e),i.hit=.089,this.hit=.105,zn(this,s*.0052+(t?.1:0),s),this.tune.leech&&this.heal(s*this.tune.leech),this.streak++,this.streakTime=1.37,this.bestStreak=Nt(this.bestStreak,this.streak),!i.flinchLock&&(this.streak===1||t||e>=25||this.streak%4===0)&&(i.flinch=e>=30?.215:.123,i.flinchLock=.46,i.type==="amir"&&e>=25&&Xr(this,"hurt",14),i.type==="yariv"&&!i.heelLock&&i.hp&&ng(this,i,t||e>=25),i.type==="tal"&&(t||e>=25)&&Qs(this,i,1,{y:1.1,up:3})),t&&(this.crit=.17),t||e>=30?(this.audio("clink",.24,t?1.58:1.08),this.shake=Nt(this.shake,.04),this.hitstop=Nt(this.hitstop,t?.031:.024)):this.rounds%2&&this.audio("clink",.12,1.17);let r=Rn(i,this.p),o=Oi(i,r,.25),a=si(this.p.y+.865+Math.tan(this.p.pitch)*oi(this.p,i),i.y+.37,i.y+1.5);if(this.fx.push({...o,y:a,life:.154,ttl:.154,star:!0,size:e>25?.74:.38,crit:t}),(this.gun||t||this.rounds%3===1||e>24)&&this.word(i,t?"\u2212"+e+"!":"\u2212"+e,e>=30?.94:.76),this.burst({x:i.x+.26*(lr()-.5),z:i.z},null,3,i.y+.65+.48*lr()),!Y0(this,i,e)){if(!i.hp)return this.fell(i);if(!i.enraged&&i.hp<=i.max*.5){if(i.enraged=!0,i.takeOff=!0,this.talk=0,i.type==="amir"&&rr(this,"archive",!0),this.burst(i,i.data.icon,7),this.story){this.cutIn=!0,this.popTime=0,this.audio("upgrade",.56,.85);return}this.audio("upgrade",.56,.85),this.pop(i.data.enrage.toUpperCase(),1.6),i.type==="yariv"&&!this.jesse&&this.as(i,()=>Ac(this))}lg(this,i,s,t)}}heal(e){if(this.result||this.hp<=0)return;this.hpBank=(this.hpBank||0)+e;let t=L_(this.hpBank);t&&(this.hpBank-=t,this.hp=ri(this.maxHP,this.hp+t))}continueFight(){!this.cutIn||this.result||(this.cutIn=!1,this.press=this.jumpBuffer=0,this.protection=Nt(.54,this.protection),this.data.id==="yariv"&&!this.jesse&&Ac(this))}perfect(){if(!(this.focus||this.result)){this.perfects++,this.focus=.49,this.dash=ri(this.dash,.43),zn(this,.75,250),this.hitstop=.047,this.ammo=this.cap,this.reload=0;for(let e of this.living)e.exposed=Nt(e.exposed,1.02);this.audio("parry",.48),this.pop("PERFECT!   \u2022   FIRE NOW",.95)}}damage(e,t=!1,i=this.boss){if(!(this.protection>0||this.result)){if(this.shield||this.rush){this.parries++,this.pop("COUNTER!  +45 DAMAGE"),this.protection=.35,this.hurt(45*this.tune.power,!0),this.rush?this.perfect():this.audio("upgrade",.48,1.7);return}if(e=Nt(1,zo(e*this.tune.hurt)),this.hitsTaken++,M0(this),this.enemyBearing=Rn(this.p,i),this.stinger=.49,this.hitScore=e,this.hitstop=.032,this.knockX=-mn(this.enemyBearing)*2.34,this.knockZ=Mn(this.enemyBearing)*2.34,this.streak=0,this.ouch=.29,this.shake=.061,this.audio("hurt"),this.hp=Nt(0,this.hp-e),this.protection=.62,t&&(this.stuck=.77,this.pop("DETAINED  \u2022  KEEP FIRING")),!this.hp){if(this.tune.revive>0){this.tune.revive--,this.hp=zo(this.maxHP*.4),this.protection=1.9,this.stuck=0,this.shots=this.shots.filter(s=>s.back||s.reflected),this.audio("upgrade",.8,.7),this.shake=.09,this.fx.push({shock:!0,x:this.p.x,z:this.p.z,y:this.p.y,life:.365,ttl:.365}),this.pop("AUTO-REPLY   /   \u201CI AM OUT OF THE OFFICE\u201D",1.7);return}this.finish(!1)}}}ability(){if(this.result||this.shield||this.cutIn)return;if(this.charge<10){this.pop("Keep shooting to charge your shield");return}this.charge=0,this.shield=this.tune.shieldTime,this.stuck=0,this.audio("upgrade",.52,1.3);let e=this.shots.filter(t=>!t.disc&&!t.back);this.shots=this.shots.filter(t=>t.disc||t.back);for(let t of e)this.burst(t,null,3,t.y),t.mail&&this.director.cleared(t);if(e.length&&this.hurt(ri(65,e.length*12)*this.tune.power,!0),!this.result){this.pop("REPLY ALL  \u2022  SHIELD UP");for(let t of this.shots)t.disc&&!t.reflected&&Zc(this,t)}}refill(){!this.result&&!this.cutIn&&!this.reload&&this.ammo<this.cap&&(this.reload=this.tune.reload,this.audio("rack",.78,1.07))}swap(){this.equip((this.gun+1)%3)}equip(e){if(!(this.result||this.cutIn||e===this.gun)){if(this.tune.onlyPanini){this.pop("CARBS ONLY");return}this.swapAt=this.time,this.gun=e,this.fire=Nt(this.fire,.19),this.audio("toast",.48,1.3),this.pop(["CC-9000  \u2022  FULL AUTO","PANINI  \u2022  GET CLOSE","PDF-614  \u2022  LEAD THE TARGET"][e])}}onTarget(){return!!this.targetFoe()}targetFoe(){let{p:e}=this,t=Or(this),i=this.tune.size,s=null,r=1/0;for(let o of this.living){let a=oi(e,o),c=e.y-o.y+Math.tan(e.pitch)*a;a>r||t&&t.range<a||ll(sh(Rn(e,o)-e.a))<cl((this.gun===1?.79:.49)*(o.small?.82:i),a)+.012&&c<(o.small?.24:.81+1.75*(i-1))&&c>-.85&&(s=o,r=a)}return s}look(e){this.p.a+=e.mx||0,this.p.pitch=si(this.p.pitch-(e.my||0),-1.27,1.17),e.mx=e.my=0}trigger(e){this.result||this.cutIn||(e&&this.look(e),this.introTime=0,this.press=.145,this.shoot())}shoot(){if(this.reload||this.fire||this.result||this.cutIn||this.hitstop)return;let{p:e,gun:t,tune:i}=this,s=Yc(this),r=Qc(this),o=[1,3,8][t];if(this.ammo<ri(o,this.cap))return this.refill();if(this.press=0,this.ammo=Nt(0,this.ammo-o),this.rounds++,this.shotAt=this.time,this.recoil=1,this.shake=[.014,.045,.06][t],this.fire=[.129,.445,.74][t]*(this.boost?.63:1)*i.rate,t===2&&!s&&!r){this.audio("toast",.9,.62),this.audio("rack",.5,.8);let d=Mn(e.pitch),g=15.5;this.rockets.push({x:e.x+mn(e.a)*.45,y:e.y+.8+Math.sin(e.pitch)*.45,z:e.z-Mn(e.a)*.45,vx:mn(e.a)*d*g,vy:mn(e.pitch)*g,vz:-Mn(e.a)*d*g,age:0,spin:lr()*6}),this.ammo||this.refill();return}let a=this.streak%i.bolt===i.bolt-1;a&&(this.bolt=.276,this.audio("blam",.47,1.49));let{foes:c,hits:h,wall:u,popped:f}=pg(this,s||r,a);this.audio(t===1?"toast":"pew",t===1?.7:.39,.98+lr()*.075);for(let[d,g]of h){let l=d.solid?{...Oi(e,e.a,Nt(0,(Or(this)?.range??1)-.04)),y:e.y+.865+Math.tan(e.pitch)*(Or(this)?.range??1)}:Oi(d,Rn(d,e),d.r+.13);if(ns(this,d,a?3:g,l),this.result)return}s?Zc(this,s):r&&Sd(this,r);for(let[d,g]of f)if(d.hp-=a?3:g,d.flash=.09,d.hp<=0?eh(this,d):(this.audio("clink",.22,1.3),this.hit=.08),this.result)return;if(!s&&!r)for(let[d,{landed:g,high:l}]of c){let x=oi(e,d),m=l>g/2,p=t===1?g*(x<3.05?8:x<4.6?6:5)*i.panini:9;d.exposed?p*=1.65:d.recover>.05&&(p*=1.32),p*=this.high?2:e.grounded?1:1.5;let v=zo(p*i.power*(m?1.4:1))+(a?zo(24*i.power):0);if(this.boss=d,this.hurt(v,m||a,d),this.result||this.cutIn)break;this.streak%i.bolt===i.bolt-1&&this.audio("clink",.38,1.72),a&&(this.burst(d,null,13,d.y+1.2,16283903),this.shake=.069,this.hitstop=.047,this.pop(i.bolt+" HITS   \u2022   POWER SHOT",.6)),this.power(o*.5)}!c.size&&!s&&!r&&!f.size&&(this.streak=0),u&&!c.size&&this.burst(u,null,3,u.y,t?16747048:4386559),this.ammo<o&&this.refill()}power(e){this.shield||this.charge>=10||this.result||(this.charge=ri(10,this.charge+e*this.tune.charge),this.charge===10&&this.audio("upgrade",.28,1.4))}windup(){let{p:e,boss:t}=this,i=t.data,s=this.tune,r=Rn(t,e),o=t.cycle++,a=t.enraged,c=i.moves[o%4];if(this.voiced>this.time||(this.talk=0),t.delegate=null,t.route=null,t.preview=null,t.locked=!1,t.reserve?c=o%2?"sweep":"burst":t.type==="gal"&&o%8===5&&(c="soda"),t.type==="yariv"&&(c==="handover"||a&&o%2===0)){let f=Si[(o+(a?2:0))%8];c=f.moves[0],t.delegate=f.id,this.pop(f.id.toUpperCase()+"  \u2022  DELEGATED",1.18)}if(c==="copy"){let f=Si[(o*2+(a?3:0))%9];c=f.moves[(o>>1)%f.moves.length],c==="handover"&&(c="replyAll"),t.delegate=f.id,this.pop("TRAINED ON "+f.id.toUpperCase(),1.1)}if(t.move=c,t.label=l0[c],t.wind=t.delay=((a?.87:1.12)+(t.type==="gal"&&!t.reserve?.19:0))*s.foeTime,t.reserve&&(t.wind=t.delay=(a?.78:1.01)*s.foeTime),t.aim=r,t.target={x:e.x,z:e.z,y:Je(this.room,e.x,e.z,.29,e.y+.02)},t.speed=0,t.echo=null,t.strike=0,t.double&&(t.double=!1,t.wind=t.delay*=.8,this.pop("DOUBLE-BOOKED!",.6)),hd(c)){xg(this),t.wind=t.delay*=s.foeTime,t.preview=Fg[c]?.slice()||null;return}let h=(f,d,g)=>this.zones.push({y:t.target.y,x:si(f,-this.room.x,this.room.x),z:si(d,-this.room.z,this.room.z),r:g,id:c}),u=(f,d,g=0)=>this.zones.push({y:t.target.y,x:e.x+Mn(f)*g,z:e.z+mn(f)*g,w:d,d:43,a:f,id:c});switch(c){case"stamp":case"sync":case"hatch":case"replyAll":if(h(e.x,e.z,c==="stamp"?1.86:1.5),a||c!=="stamp")for(let f of[-1,1]){let d=Oi(e,r+(c==="replyAll"?1.57:.71)*f,2.52);h(d.x,d.z,1.04)}break;case"scan":case"carpet":case"clinch":case"upgrade":case"smash":u(r,c==="carpet"?2.52:1.53);break;case"cross":u(r,1.24),u(r+1.57,1.24);break;default:t.preview=Fg[c]?.slice()||null}this.audio("rack",.43,a?1.56:1.34),this.audio("warn",.1,a?1.2:1),t.type==="amir"&&Xr(this,t.delegate?"copy":c,t.delegate?16:0)}ahead(e,t=5.4){let{p:i,room:s}=this,r=ri(1.05,oi(i,e)/t)*this.tune.lead*.6,o=si(i.x+si(this.pvx*r,-1.7,1.7),-s.x,s.x),a=si(i.z+si(this.pvz*r,-1.7,1.7),-s.z,s.z);return{x:o,z:a,y:Je(s,i.x,i.z,.29,i.y+.02)}}track(e){if(!(e.zones.length||e.locked)){if(e.wind>e.delay*.3){let{p:t}=this;e.aim=Rn(e,t),e.target={x:t.x,z:t.z,y:Je(this.room,t.x,t.z,.29,t.y+.02)};return}e.locked=!0,e.target=this.ahead(e),e.aim=Rn(e,e.target),this.audio("clink",.2,1.9)}}launch(e,t,i,s=3.55,r={}){let o=this.boss,a=e.y??o.y,c=o.target,h=c?oi(c,e):0;s*=si(1+(h-5)*.068,1,1.72)*(r.wave?1.24:r.tracer?1.3:1.5),s*=this.tune.shotSpeed,r.swing&&(r.speed=s);let u={x:e.x,z:e.z,icon:i,vx:mn(t)*s,vz:-Mn(t)*s,age:0,damage:13,bounce:0,...r,owner:o,closest:9,y:a+(r.y??.78),base:a,lift:(c?.y??0)-a,travel:Nt(.125,h/s+(r.tracer?0:.075))};return u.bounce+=this.tune.bounce,this.shots.push(u),u}lob(e,t,i,s={}){let r=this.boss,o=oi(e,t),{room:a}=this,c=si(t.x,-a.x,a.x),h=si(t.z,-a.z,a.z),u=Je(a,c,h);s.falls&&(e={x:c,z:h,y:4.6});let f=(e.y??r.y)+1.05;this.shots.push({lob:!0,x:e.x,z:e.z,y:f,sx:e.x,sz:e.z,sy:f,tx:c,tz:h,ty:u,icon:i,vx:0,vz:0,age:0,bounce:0,damage:15,r:1.12,closest:9,...s,owner:r,travel:(s.falls||si(.62+o*.052,.8,1.35))/this.tune.shotSpeed,apex:s.falls?(f-u)/4:1.5+o*.13})}ring(e,t=6.1){this.shots.push({ring:!0,x:e.x,z:e.z,y:Je(this.room,e.x,e.z,0,(e.y||0)+.1),r:.7,speed:t*this.tune.shotSpeed,vx:0,vz:0,age:0,damage:14,closest:9,owner:this.boss}),this.audio("blam",.42,.7)}attack(){let{p:e,boss:t,zones:i}=this,s=t.move,r=t.aim,o=t.enraged,a=this.tune.foeTime;if(t.preview=null,hd(s)){yg(this),this.tag(t);return}let c=this.hp,h=i.length?.14:ri(1.42,oi(t,t.target)/5+.14);t.reserve&&(h=.78),["clinch","smash","upgrade"].includes(s)&&(h=.51),this.later(h,()=>Ts(this,s,this.hp<c)),t.anim=.77,t.strike=.23,t.recover=.61,t.cd=(o?1.52:1.87)-t.index*.022,t.route=null;let u=(l,x,m=.29,p=3.6,v={},S=0)=>{for(let _=0;_<l;_++)this.launch(t,t.aim+S+(_-(l-1)/2)*m,x,p,typeof v=="function"?v(_):{...v})},f=(l,x,m,p=!0)=>{m(0);for(let v=1;v<l;v++)this.later(x*v,()=>{p&&(t.target=this.ahead(t),t.aim=Rn(t,t.target)),m(v)})},d=(l,x,m)=>Oi(t.target,r+l*2*to/x,m),g=!t.perch&&["clinch","upgrade","smash"].includes(s);if(g)t.path=i[0],t.rush=.49,t.drive=oi(t.target,t)+.72,t.fromX=t.x,t.fromZ=t.z,t.recover=.98,t.cd=2.01;else if(i.length){for(let l of i)l.life=l.ttl=s==="stamp"?.8:.44,l.impact=!0,this.fx.push(l),l.r&&this.burst(l,t.data.icon,8,.24);if(i.some(l=>Td(l,e))){let l=this.hp;this.damage(s==="stamp"?22:20,["scan","cross"].includes(s)),s==="stamp"&&this.hp<l&&(this.denied=.57,this.paperStamp=!1,this.hitstop=.05)}if(this.result||t.downAt)return}switch(this.zones=[],s==="stamp"?this.audio("royal",.94,.97):i.length?this.audio("blam",.62,g?.87:1.22):!t.reserve&&!["ruler","discs","return"].includes(s)&&this.audio("toast",.57,1.22),s){case"stamp":o&&(this.ring(t.target),u(2,"gag3",.95,2.96));break;case"saucers":for(let l of o?[-2,-1,0,1,2]:[-1,0,1])this.launch(t,r+l*.54,"gag3",3.41,{swing:-.64*l,bearing:r+l*.54});break;case"soda":t.recover=o?1.22:.98,f(o?6:4,.2,l=>{t.strike=.16,this.audio("bottle",.4,1.5+.08*l),this.lob(t,l%2?d(l,5,1.75):t.target,"s0",{puddle:!0})});break;case"ruler":case"discs":case"return":{let l=s==="return"?3:s==="discs"||o?2:1;t.recover=.62+(l-1)*.32,t.cd+=.28*(l-1),f(l,.34,x=>ud(this,x));break}case"horizon":t.recover=o?1.35:.95,f(o?3:2,.52,l=>{t.strike=.2,this.ring(t,5.7+l*.85)},!1),o&&this.later(.3,()=>ud(this,0));break;case"burst":case"sweep":{let l=s==="burst"?3:5;t.recover=l*.135+.38,t.cd+=.19;let x=Oi(Oi(t,r,.17),r-to/2,.54);f(l,.135,m=>{let p=Oi(t.target,r+to/2,(m-(l-1)*.5)*(s==="burst"?.16:.62)*t.turn);t.muzzle=.078,this.launch(x,Rn(x,p),null,8.9,{tracer:!0,y:1.02,damage:12}),this.audio("pew",.27,1.33+.06*(m%2))},!1);break}case"bread":t.recover=1.02,f(o?4:3,.27,l=>{t.strike=.21,this.audio("blam",.36,1.25+.1*l),this.lob(t,l?d(l,3,1.5):t.target,"gag5",{crumbs:o?7:5,size:.78})});break;case"combo":t.recover=1.17,f(o?4:3,.32,l=>{t.strike=.22,this.audio("blam",.3,.95+.21*l);let x=Oi(t,t.aim+to*.5,l%2?.4:-.4),m=l===(o?3:2);this.launch(x,Rn(x,t.target),11,4.16+l*.62,{damage:m?21:12,size:m?.95:.65})});break;case"hatch":for(let l of i)this.later(.41,()=>{this.audio("chirp",.15,1.4),this.chick(l)});this.launch(t,r,2,2.86,{hatch:.72});break;case"eggs":u(5,2,.39,3.26,{hatch:.82}),this.audio("chirp",.33,1.22);break;case"prompt":{let l=o?15:11;t.recover=l*.088+.35,f(l,.088,x=>{t.strike=.1,x%2===0&&this.audio("ping",.16,1.3+x*.05),this.launch(t,t.aim+mn(x*.72)*.44*t.turn,"s2",4.35,{bounce:1,damage:9,size:.4})});break}case"scan":case"cross":this.audio("scan",.37),o&&this.later(.22,()=>u(3,5,.69,3.38,{freeze:!0}));break;case"papers":{let l={x:t.x+.37*Mn(r)+.18*mn(r),z:t.z+.37*mn(r)-.18*Mn(r),y:t.y},x=Rn(l,t.target),m=Nt(2,oi(l,t.target)),p=o?[0,1,-1,2,-2]:[0,1,-1];t.recover=o?1.16:.94,f(p.length,.145,v=>{let S=p[v]*t.turn;t.strike=.12,this.audio("rack",.38,1.22+v*.135),v||this.audio("royal",.39,1.32),this.launch(l,x+cl(S*1.66,m),"certificate",o?4.05:3.57,{paper:!0,copy:S,y:.91,damage:15})},!1);break}case"steak":t.recover=.99,f(3,.3,l=>{this.audio("scan",.22,1+.18*l),t.strike=.22,u(3,l===2?"gag6":"s13",.44,3.94,x=>({freeze:x===1&&l===2}))});break;case"carpet":if(this.audio("bottle",.83),u(2,"gag4",1.19,3.27),o)for(let l of[-1,1])this.lob(t,Oi(t.target,r+to/2,l*1.9),"gag4",{puddle:!0});break;case"cans":t.recover=o?1.62:1.24,this.audio("fizz",.9,.8),this.shake=Nt(this.shake,.03),f(o?12:8,.12,l=>{l%2===0&&(t.strike=.24,t.anim=.5),this.lob(t,l%3?d(l*3,8,1.15+l%3*.62):t.target,"can0",{falls:1.12,rolls:l%2===1,can:!0,damage:11,size:.52,r:.84})});break;case"fizz":this.audio("bottle",1.02,1.08),t.recover=1.16,f(6,.127,l=>{t.strike=.24,this.audio("bottle",.38,1.74-l*.12),u(2,"s1",.82,4.6-l*.12,{gold:!0,phase:l,bounce:1,damage:11,size:.5},t.turn*(l-2.5)*.207)},!1);break;case"serve":case"rally":{let l=s==="serve"?2:3;t.recover=.42*l+.24,f(l,.42,x=>{t.strike=.265,this.audio("ping",.54,1+x*.12),u(x===0?1:3,"ball",.6,4.94,{bounce:2,ball:!0,rally:o?2:1},x?.21*t.turn:0)});break}case"sync":u(5,"meeting",.54,3.75,l=>({bounce:1,hang:.3,wait:.44+.09*l,hp:1})),this.audio("call");break;case"replyAll":f(3,.31,l=>{this.audio("chirp",.2,1.08+.2*l),u(5,"envelope",.33,3.9,x=>x===2?{homing:1.25,until:1.25,hp:1}:{},.23*l*t.turn)},!1);break;case"fetch":t.recover=o?1.32:1.02,f(o?4:3,.3,l=>{t.strike=.21,this.audio("ping",.4,.9+.12*l),this.lob(t,l?d(l,3,1.35):t.target,"tennis",{skip:!0,damage:12,size:.4})});break;case"paperJam":{let x=o?22:11;t.recover=x*.075+.5,f(x,.075,m=>{let p=m>=11,v=(p?22-1.5-m:m)/10-.5;t.strike=.1,m%2===0&&this.audio("rack",.24,1.5+.03*m),this.launch(t,r+v*2.1*t.turn,"page",4,{damage:11,size:.5})},!1);break}case"tasks":{let l=o?4:3;t.recover=l*.42+.3,f(l,.42,x=>{if(t.strike=.24,t.anim=.5,this.audio("rack",.5,1.1+.12*x),this.audio("toast",.25,1.5),o&&x===3)return this.lob(t,t.target,"task6",{crumbs:6,crumb:"task1",size:.68,damage:16,r:1.2});u(3,"",.36,4.1,m=>({icon:"task"+(x*3+m)%6,size:.62,damage:12,task:!0,ball:m===1}))});break}case"hallucinate":{t.recover=o?1.2:.7,f(o?2:1,.5,l=>{let x=[[1,3,6],[0,3,4],[2,3,5]][(t.cycle+l)%3];u(7,"s14",.27,4.4,m=>({fake:!x.includes(m),damage:16,size:.72})),this.audio("orbit",.4,1.6)}),o&&this.later(.75,()=>this.ring(t));break}}t.cd=Nt(t.cd*a,t.recover+.32),this.tune.combo&&o&&t.cycle%3===0&&!g&&(t.cd=t.recover+.12,t.double=!0),this.tag(t)}tag(e){for(let t=0;t<this.tune.spam;t++)for(let i of[-1,1])this.launch(e,e.aim+i*(.9+.3*t),"s9",3,{homing:1.5,until:2.6,hp:1,damage:9,size:.62})}chick(e){this.result||this.launch(e,Rn(e,this.p),"s3",2.75,{homing:1.55,until:1.7,hp:1,y:.4,damage:10,size:.62,chick:!0})}think(e){let t=this.boss;if(this.director){this.director.step(e);return}if(t===this.sasson){K0(this,e);return}if(cg(this,t,e))return;if(t.takeOff&&t.summon>0){t.summon=Nt(0,t.summon-e),t.flight&&jf(this,e);return}t.takeOff&&(t.takeOff=!1,zc(this,!0));let i=!t.flight&&!t.perch&&Gt(this.room,t,this.p)?.block.solid;if(t.obscured=i?(t.obscured||0)+e:0,!t.perch&&!t.flight&&!t.wind&&!t.rush&&!t.change&&!t.recover&&!this.queued.some(s=>s.owner===t)&&(oi(this.p,t)>11.75||t.obscured>1.9)&&zc(this,!1),t.flight){jf(this,e);return}if(!(t.perch&&t.move&&!t.wind&&!t.recover&&t.cd<.54&&!this.queued.some(s=>s.owner===t)&&(t.perch=!1,zc(this,!1),t.flight))){if(t.wind>0){t.wind=Nt(0,t.wind-e),this.track(t),t.wind||this.attack();return}if(t.rush>0){Mg(this,e);return}if(t.change>0){this.uniform(t,e);return}if(t.type==="gal"&&t.cycle&&t.cycle%2===0&&t.switched!==t.cycle&&!t.recover){t.switched=t.cycle,t.change=1.26,t.cd=.54,t.speed=0,t.anim=0,t.route=null,this.talk=0,this.audio("call"),this.pop(t.reserve?"YARIV  \u2022  CAN YOU COVER?":"INCOMING CALL  \u2022  MILUIM",.72);return}if(t.cd-=e,t.cd<=0)if(this.living.some(s=>s!==t&&(s.wind>0||s.rush>0)))t.cd=.2;else{this.windup();return}t.perch||bg(this,e)}}uniform(e,t){let i=e.change;e.change=Nt(0,e.change-t),!(i<=.49||e.change>.49)&&(e.reserve=!e.reserve,e.week++,this.burst(e,null,21,.88,e.reserve?15986061:5308415),this.audio("rack",.92,e.reserve?.83:1.25),this.pop(e.reserve?"MILUIM  \u2022  CAMERA OFF, M16 ON":"BACK IN OFFICE  \u2022  847 UNREAD",1.15))}projectiles(e){Dg(this,e),Ng(this,e)}drop(e){for(let t of this.foes)t.downAt&&!t.ghost&&(t.y=Nt(Je(this.room,t.x,t.z,0,t.y+.01),t.y-7.5*e))}step(e,t){let{p:i,boss:s}=this;if(this.cutIn)return;if(t.doJump&&(this.result||(this.jumpBuffer=.16),t.doJump=!1),this.introTime)if(t.mx||t.my||t.fire||t.x||t.y||t.turn||t.doDash||this.jumpBuffer||this.rounds)this.introTime=0;else{this.introTime=Nt(0,this.introTime-e);return}if(this.result||this.look(t),this.hitstop>0){this.hitstop=Nt(0,this.hitstop-e);return}this.focus&&!this.result&&(this.focus=Nt(0,this.focus-e),e*=.35+.65*(1-this.focus/.49)**2),this.result==="win"&&this.time-this.began-this.endTime<.17&&(e*=.3),this.time+=e,this.streakTime=Nt(0,this.streakTime-e),this.streakTime||(this.streak=0),w0(this,e),this.tune.regen&&this.heal(this.tune.regen*e);for(let f of["protection","dash","fire","shield","stuck","sticky","whiff","ouch","popTime","hit","rush","impact","denied","talk","boost","crit","bolt","stinger","press"])this[f]=Nt(0,this[f]-e);for(let f of this.foes)hg(f,e);for(let f of this.foes)for(let d of["anim","recover","hit","exposed","muzzle","release","pulse","strike","flinch","flinchLock","heel","heelLock"])f[d]=Nt(0,f[d]-e);if(this.recoil*=Math.exp(-e*16),this.shake*=Math.exp(-e*11),this.fx=this.fx.filter(f=>(f.ttl-=e,f.can?Qm(this,f,e):f.vy!==void 0&&(f.y+=f.vy*e,f.x+=(f.vx||0)*e,f.z+=(f.vz||0)*e,f.word||(f.vy-=e*5)),f.ttl>0)),this.result){this.jesse&&Wf(this,e),this.drop(e),this.result==="win"&&!this.landed&&this.time-this.began-this.endTime>=(qr[s.type]||qr.anyone).lands&&(this.landed=!0,this.burst(s,null,19,s.y+.23),this.audio("blam",.49,.69),this.shake=.048),(this.slow-=e)<=0&&!this.done&&(this.done=!0,this.events.finish(this.result==="win"));return}this.reload&&(this.reload=Nt(0,this.reload-e),this.reload||(this.ammo=this.cap));let r=si(t.x,-1,1),o=si(t.y,-1,1),a=i.x,c=i.z;i.a+=e*(t.turn||0)*2.5,F0(this,e),t.doDash&&!this.dash&&(this.dash=this.tune.dash,this.rush=.235,this.rammed=new Set,this.stuck=0,this.audio("dash"),this.dir=i.a+cl(r||(o?0:1),o)),t.doDash=!1,this.walk+=(ri(1,al(r,o))-this.walk)*ri(1,e*11),this.bob+=e*7.65*this.walk,this.roll+=(-.029*r-this.roll)*e*10;let h=e*(this.stuck?.85:i.grounded?this.sticky?2.7:4.64:5.22)*this.tune.run/Nt(1,al(r,o));if(this.rush?zr(this,i,e*(9.9+9.35*this.rush/.235)*mn(this.dir),-e*(9.9+9.35*this.rush/.235)*Mn(this.dir)):zr(this,i,(Mn(i.a)*r+mn(i.a)*o)*h,(mn(i.a)*r-Mn(i.a)*o)*h),zr(this,i,e*this.knockX,e*this.knockZ),this.knockX*=Math.exp(-e*9),this.knockZ*=Math.exp(-e*9),ug(this)&&(this.result||this.cutIn))return;for(let f of this.living){let d=1.78-oi(i,f);if(d<=0||ll(i.y-f.y)>=1.55)continue;if(this.rush&&this.tune.dashHit&&!this.rammed.has(f)&&(this.rammed.add(f),this.hurt(this.tune.dashHit*this.tune.power,!0,f),this.audio("blam",.5,1.1),this.result||this.cutIn))return;let g=Rn(f,i),l=ri(d,e*7.6);zr(this,i,mn(g)*l,-Mn(g)*l),oi(i,f)<ri(1.775,oi({x:a,z:c},f))&&(i.x=a,i.z=c)}if(this.rush&&this.tune.vacuum)for(let f of this.shots)!f.back&&!f.disc&&!f.ring&&!f.gone&&f.mail!=="phish"&&al(f.x-i.x,f.z-i.z)<this.tune.vacuum&&eh(this,f,!0);if(this.result||this.cutIn)return;B0(this,e),o0(this,e),this.hazards=this.hazards.filter(f=>(i.grounded&&ll(i.y-f.y)<.3&&al(i.x-f.x,i.z-f.z)<f.r&&(this.sticky=.12),(f.ttl-=e)>0)),Sg(this,a,c,e);let u=[];this.queued=this.queued.filter(f=>(f.t-=e)>0||(u.push(f),!1));for(let f of u)if(!f.owner.downAt&&!this.cutIn&&f.fn(),this.result)return;if(this.drop(e),this.arrival){let f=!!(t.fire||this.press);if(eg(this,e,f),this.press=0,this.arrival||f)return}for(let f of this.foes)if(!f.downAt&&(this.as(f,()=>this.think(e)),this.result||this.cutIn))return;this.tune.fetch&&(this.fetchIn-=e)<=0&&this.living.length&&(this.fetchIn=this.tune.fetch,this.audio("jesse",.5,1.1),this.pop("FETCH!",.6),this.rockets.push({dog:!0,x:i.x+Mn(i.a)*.7,z:i.z+mn(i.a)*.7,y:i.y,vx:0,vy:0,vz:0,age:0})),!this.hitstop&&((t.fire||this.press)&&this.shoot(),!this.result&&!this.cutIn&&!this.hitstop&&this.jesse&&Wf(this,e),!this.result&&!this.cutIn&&!this.hitstop&&this.projectiles(e))}};function Fo(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.beginPath(),n.arc(0,0,.96,0,Math.PI*2),n.fillStyle="#ce115bc9",n.fill(),n.strokeStyle="#ffebfd",n.lineWidth=.065,n.stroke(),n.fillStyle="#fff";for(let s of[-1,1])n.beginPath(),n.ellipse(.2*s,-.45,.144,.215,.16*s,0,2*Math.PI),n.fill(),n.beginPath(),n.ellipse(.53*s,-.21,.136,.19,.53*s,0,2*Math.PI),n.fill();n.beginPath(),n.moveTo(0,-.12),n.bezierCurveTo(-.26,-.12,-.62,.36,-.44,.53),n.bezierCurveTo(-.31,.68,-.12,.53,0,.53),n.bezierCurveTo(.12,.53,.31,.68,.44,.53),n.bezierCurveTo(.62,.36,.26,-.12,0,-.12),n.fill(),n.restore()}var gx=0,rp=1,xx=2;var zl=1,yx=2,_a=3,_r=0,$n=1,Kt=2,fo=0,ba=1,gt=2,op=3,ap=4,vx=5;var po=100,_x=101,bx=102,Sx=103,Mx=104,wx=200,Tx=201,Ax=202,Ex=203,lp=204,cp=205,Rx=206,Cx=207,Ix=208,Px=209,Lx=210,Dx=211,Nx=212,kx=213,Ux=214,Uh=0,Oh=1,zh=2,ra=3,Fh=4,Bh=5,Gh=6,Hh=7,Fl=0,Ox=1,zx=2,gs=0,hp=1,up=2,fp=3,dp=4,pp=5,mp=6,gp=7;var xp=300,Bs=301,br=302,Bl=303,Gl=304,Us=1e3,ls=1001,Vh=1002,Pt=1003,fu=1004;var yp=1005;var gn=1006,Fx=1007;var Gs=1008;var ai=1009,vp=1010,_p=1011,Sa=1012,du=1013,Vi=1014,li=1015,Wi=1016,pu=1017,mu=1018,mo=1020,bp=35902,Sp=35899,Mp=1021,wp=1022,Xi=1023,hs=1026,xs=1027,Tp=1028,gu=1029,Sr=1030,xu=1031;var yu=1033,Hl=33776,Vl=33777,Wl=33778,Xl=33779,vu=35840,_u=35841,bu=35842,Su=35843,Mu=36196,wu=37492,Tu=37496,Au=37488,Eu=37489,ql=37490,Ru=37491,Cu=37808,Iu=37809,Pu=37810,Lu=37811,Du=37812,Nu=37813,ku=37814,Uu=37815,Ou=37816,zu=37817,Fu=37818,Bu=37819,Gu=37820,Hu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,Yl=36285,Zu=36286;var xl=2300,Wh=2301,Dh=2302,$d=2303,jd=2400,Qd=2401,ep=2402;var Bx=3200;var Zl=0,Gx=1,Hs="",Cn="srgb",yl="srgb-linear",vl="linear",Ct="srgb";var Nh=7680;var Hx=519,Vx=512,Wx=513,Xx=514,Ap=515,qx=516,Yx=517,Ep=518,Rp=519,Cp=35044;var Ip="300 es",Ei=2e3,oa=2001;function D_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var N_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N_.Float16Array=Float16Array);function k_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zx(){let n=aa("canvas");return n.style.display="block",n}var Bg={},la=null;function _l(...n){let e="THREE."+n.shift();la?la("log",e,...n):console.log(e,...n)}function Jx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Jx(n);let e="THREE."+n.shift();if(la)la("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Jx(n);let e="THREE."+n.shift();if(la)la("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function cs(...n){let e=n.join(" ");e in Bg||(Bg[e]=!0,et(...n))}function Kx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var $x={[Uh]:Uh,[zh]:Gh,[Fh]:Fh,[ra]:Bh,[Oh]:Oh,[Gh]:zh,[Hh]:Hh,[Bh]:ra},us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ad=Math.PI/180,Xh=180/Math.PI;function go(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function U_(n,e){return(n%e+e)%e}function Ed(n,e,t){return(1-t)*n+t*e}function Ju(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],l=r[o+2],x=r[o+3];if(f!==x||c!==d||h!==g||u!==l){let m=c*d+h*g+u*l+f*x;m<0&&(d=-d,g=-g,l=-l,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,c=c*p+d*a,h=h*p+g*a,u=u*p+l*a,f=f*p+x*a}else{c=c*p+d*a,h=h*p+g*a,u=u*p+l*a,f=f*p+x*a;let v=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=v,h*=v,u*=v,f*=v}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o],d=r[o+1],g=r[o+2],l=r[o+3];return e[t]=a*l+u*f+c*g-h*d,e[t+1]=c*l+u*d+h*f-a*g,e[t+2]=h*l+u*g+a*d-c*f,e[t+3]=u*l-a*f-c*d-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),g=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*g*l,this._y=h*g*f-d*u*l,this._z=h*u*l+d*g*f,this._w=h*u*f-d*g*l;break;case"YXZ":this._x=d*u*f+h*g*l,this._y=h*g*f-d*u*l,this._z=h*u*l-d*g*f,this._w=h*u*f+d*g*l;break;case"ZXY":this._x=d*u*f-h*g*l,this._y=h*g*f+d*u*l,this._z=h*u*l+d*g*f,this._w=h*u*f-d*g*l;break;case"ZYX":this._x=d*u*f-h*g*l,this._y=h*g*f+d*u*l,this._z=h*u*l-d*g*f,this._w=h*u*f+d*g*l;break;case"YZX":this._x=d*u*f+h*g*l,this._y=h*g*f+d*u*l,this._z=h*u*l-d*g*f,this._w=h*u*f-d*g*l;break;case"XZY":this._x=d*u*f-h*g*l,this._y=h*g*f-d*u*l,this._z=h*u*l+d*g*f,this._w=h*u*f+d*g*l;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(u-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);c=Math.sin(c*h)/u,t=Math.sin(t*h)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*h+o*f-a*u,this.y=i+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rd.copy(this).projectOnVector(e),this.sub(Rd)}reflect(e){return this.sub(Rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rd=new G,Gg=new fs,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],g=i[5],l=i[8],x=s[0],m=s[3],p=s[6],v=s[1],S=s[4],_=s[7],R=s[2],w=s[5],y=s[8];return r[0]=o*x+a*v+c*R,r[3]=o*m+a*S+c*w,r[6]=o*p+a*_+c*y,r[1]=h*x+u*v+f*R,r[4]=h*m+u*S+f*w,r[7]=h*p+u*_+f*y,r[2]=d*x+g*v+l*R,r[5]=d*m+g*S+l*w,r[8]=d*p+g*_+l*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=u*o-a*h,d=a*c-u*r,g=h*r-o*c,l=t*f+i*d+s*g;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/l;return e[0]=f*x,e[1]=(s*h-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=g*x,e[7]=(i*c-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cd=new nt,Hg=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O_(){let n={enabled:!0,workingColorSpace:yl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yl]:{primaries:e,whitePoint:i,transfer:vl,toXYZ:Hg,fromXYZ:Vg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Hg,fromXYZ:Vg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var pt=O_();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bo,qh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bo===void 0&&(Bo=aa("canvas")),Bo.width=e.width,Bo.height=e.height;let s=Bo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z_=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Id(s[o].image)):r.push(Id(s[o]))}else r=Id(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var F_=0,Pd=new G,In=class n extends us{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ls,s=ls,r=gn,o=Gs,a=Xi,c=ai,h=n.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=go(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case Vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case Vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=xp;In.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],f=c[8],d=c[1],g=c[5],l=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(l-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(l+m)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,_=(g+1)/2,R=(p+1)/2,w=(u+d)/4,y=(f+x)/4,b=(l+m)/4;return S>_&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=y/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-l)*(m-l)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-l)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends us{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Yh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bl=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zh=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,h,u,f,d,g,l,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,u,f,d,g,l,x,m)}set(e,t,i,s,r,o,a,c,h,u,f,d,g,l,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=f,p[14]=d,p[3]=g,p[7]=l,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Go.setFromMatrixColumn(e,0).length(),r=1/Go.setFromMatrixColumn(e,1).length(),o=1/Go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,g=o*f,l=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=h,t[1]=g+l*h,t[5]=d-x*h,t[9]=-a*c,t[2]=x-d*h,t[6]=l+g*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,g=c*f,l=h*u,x=h*f;t[0]=d+x*a,t[4]=l*a-g,t[8]=o*h,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=g*a-l,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,g=c*f,l=h*u,x=h*f;t[0]=d-x*a,t[4]=-o*f,t[8]=l+g*a,t[1]=g+l*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,g=o*f,l=a*u,x=a*f;t[0]=c*u,t[4]=l*h-g,t[8]=d*h+x,t[1]=c*f,t[5]=x*h+d,t[9]=g*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,g=o*h,l=a*c,x=a*h;t[0]=c*u,t[4]=x-d*f,t[8]=l*f+g,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=g*f+l,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,g=o*h,l=a*c,x=a*h;t[0]=c*u,t[4]=-f,t[8]=h*u,t[1]=d*f+x,t[5]=o*u,t[9]=g*f-l,t[2]=l*f-g,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B_,e,G_)}lookAt(e,t,i){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),cr.crossVectors(i,ui),cr.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),cr.crossVectors(i,ui)),cr.normalize(),rh.crossVectors(ui,cr),s[0]=cr.x,s[4]=rh.x,s[8]=ui.x,s[1]=cr.y,s[5]=rh.y,s[9]=ui.y,s[2]=cr.z,s[6]=rh.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],g=i[13],l=i[2],x=i[6],m=i[10],p=i[14],v=i[3],S=i[7],_=i[11],R=i[15],w=s[0],y=s[4],b=s[8],N=s[12],L=s[1],E=s[5],T=s[9],M=s[13],I=s[2],U=s[6],z=s[10],k=s[14],H=s[3],B=s[7],W=s[11],oe=s[15];return r[0]=o*w+a*L+c*I+h*H,r[4]=o*y+a*E+c*U+h*B,r[8]=o*b+a*T+c*z+h*W,r[12]=o*N+a*M+c*k+h*oe,r[1]=u*w+f*L+d*I+g*H,r[5]=u*y+f*E+d*U+g*B,r[9]=u*b+f*T+d*z+g*W,r[13]=u*N+f*M+d*k+g*oe,r[2]=l*w+x*L+m*I+p*H,r[6]=l*y+x*E+m*U+p*B,r[10]=l*b+x*T+m*z+p*W,r[14]=l*N+x*M+m*k+p*oe,r[3]=v*w+S*L+_*I+R*H,r[7]=v*y+S*E+_*U+R*B,r[11]=v*b+S*T+_*z+R*W,r[15]=v*N+S*M+_*k+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],f=e[6],d=e[10],g=e[14],l=e[3],x=e[7],m=e[11],p=e[15],v=c*g-h*d,S=a*g-h*f,_=a*d-c*f,R=o*g-h*u,w=o*d-c*u,y=o*f-a*u;return t*(x*v-m*S+p*_)-i*(l*v-m*R+p*w)+s*(l*S-x*R+p*y)-r*(l*_-x*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],u=e[10];return t*(o*u-a*h)-i*(r*u-a*c)+s*(r*h-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=e[9],d=e[10],g=e[11],l=e[12],x=e[13],m=e[14],p=e[15],v=t*a-i*o,S=t*c-s*o,_=t*h-r*o,R=i*c-s*a,w=i*h-r*a,y=s*h-r*c,b=u*x-f*l,N=u*m-d*l,L=u*p-g*l,E=f*m-d*x,T=f*p-g*x,M=d*p-g*m,I=v*M-S*T+_*E+R*L-w*N+y*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=(a*M-c*T+h*E)*U,e[1]=(s*T-i*M-r*E)*U,e[2]=(x*y-m*w+p*R)*U,e[3]=(d*w-f*y-g*R)*U,e[4]=(c*L-o*M-h*N)*U,e[5]=(t*M-s*L+r*N)*U,e[6]=(m*_-l*y-p*S)*U,e[7]=(u*y-d*_+g*S)*U,e[8]=(o*T-a*L+h*b)*U,e[9]=(i*L-t*T-r*b)*U,e[10]=(l*w-x*_+p*v)*U,e[11]=(f*_-u*w-g*v)*U,e[12]=(a*N-o*E-c*b)*U,e[13]=(t*E-i*N+s*b)*U,e[14]=(x*S-l*R-m*v)*U,e[15]=(u*R-f*S+d*v)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,f=a+a,d=r*h,g=r*u,l=r*f,x=o*u,m=o*f,p=a*f,v=c*h,S=c*u,_=c*f,R=i.x,w=i.y,y=i.z;return s[0]=(1-(x+p))*R,s[1]=(g+_)*R,s[2]=(l-S)*R,s[3]=0,s[4]=(g-_)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(l+S)*y,s[9]=(m-v)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Go.set(s[0],s[1],s[2]).length(),a=Go.set(s[4],s[5],s[6]).length(),c=Go.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let h=1/o,u=1/a,f=1/c;return zi.elements[0]*=h,zi.elements[1]*=h,zi.elements[2]*=h,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,t.setFromRotationMatrix(zi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Ei,c=!1){let h=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),l,x;if(c)l=r/(o-r),x=o*r/(o-r);else if(a===Ei)l=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)l=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=l,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ei,c=!1){let h=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),l,x;if(c)l=1/(o-r),x=o/(o-r);else if(a===Ei)l=-2/(o-r),x=-(o+r)/(o-r);else if(a===oa)l=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=l,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Go=new G,zi=new qt,B_=new G(0,0,0),G_=new G(1,1,1),cr=new G,rh=new G,ui=new G,Wg=new qt,Xg=new fs,ds=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xg.setFromEuler(this),this.setFromQuaternion(Xg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H_=0,qg=new G,Ho=new fs,Is=new qt,oh=new G,hl=new G,V_=new G,W_=new fs,Yg=new G(1,0,0),Zg=new G(0,1,0),Jg=new G(0,0,1),Kg={type:"added"},X_={type:"removed"},Vo={type:"childadded",child:null},Ld={type:"childremoved",child:null},Dd=!0,Nd=!0,Kn=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ds,i=new fs,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new nt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Dd,this.matrixWorldAutoUpdate=Nd,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.premultiply(Ho),this}rotateX(e){return this.rotateOnAxis(Yg,e)}rotateY(e){return this.rotateOnAxis(Zg,e)}rotateZ(e){return this.rotateOnAxis(Jg,e)}translateOnAxis(e,t){return qg.copy(e).applyQuaternion(this.quaternion),this.position.add(qg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yg,e)}translateY(e){return this.translateOnAxis(Zg,e)}translateZ(e){return this.translateOnAxis(Jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oh.copy(e):oh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(hl,oh,this.up):Is.lookAt(oh,hl,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Ho.setFromRotationMatrix(Is),this.quaternion.premultiply(Ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kg),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X_),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kg),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,V_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,W_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),g=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd=e}};Kn.DEFAULT_UP=new G(0,1,0);var ft=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},q_={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,l=.005;h.inputState.pinching&&d>g+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=g-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},e1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},io={h:0,s:0,l:0};function kd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=U_(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=kd(o,r,e+1/3),this.g=kd(o,r,e),this.b=kd(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let i=e1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return pt.workingToColorSpace(Bn.copy(this),e),Math.round(mt(Bn.r*255,0,255))*65536+Math.round(mt(Bn.g*255,0,255))*256+Math.round(mt(Bn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Cn){pt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(io),Fi.s===0&&(Fi.h=io.h),io.s===0&&(io.h=Fi.h);let i=Ed(Fi.h,io.h,t),s=Ed(Fi.s,io.s,t),r=Ed(Fi.l,io.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ye;Ye.NAMES=e1;var ha=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new G,Ps=new G,Ud=new G,Ls=new G,Wo=new G,Xo=new G,$g=new G,Od=new G,zd=new G,Fd=new G,Bd=new Tt,Gd=new Tt,Hd=new Tt,ua=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bi.subVectors(e,t),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Bi.subVectors(s,t),Ps.subVectors(i,t),Ud.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(Ps),c=Bi.dot(Ud),h=Ps.dot(Ps),u=Ps.dot(Ud),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(h*c-a*u)*d,l=(o*u-a*c)*d;return r.set(1-g-l,l,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ls.x),c.addScaledVector(o,Ls.y),c.addScaledVector(a,Ls.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Bd.setScalar(0),Gd.setScalar(0),Hd.setScalar(0),Bd.fromBufferAttribute(e,t),Gd.fromBufferAttribute(e,i),Hd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bd,r.x),o.addScaledVector(Gd,r.y),o.addScaledVector(Hd,r.z),o}static isFrontFacing(e,t,i,s){return Bi.subVectors(i,t),Ps.subVectors(e,t),Bi.cross(Ps).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),Bi.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Wo.subVectors(s,i),Xo.subVectors(r,i),Od.subVectors(e,i);let c=Wo.dot(Od),h=Xo.dot(Od);if(c<=0&&h<=0)return t.copy(i);zd.subVectors(e,s);let u=Wo.dot(zd),f=Xo.dot(zd);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Wo,o);Fd.subVectors(e,r);let g=Wo.dot(Fd),l=Xo.dot(Fd);if(l>=0&&g<=l)return t.copy(r);let x=g*h-c*l;if(x<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(Xo,a);let m=u*l-g*f;if(m<=0&&f-u>=0&&g-l>=0)return $g.subVectors(r,s),a=(f-u)/(f-u+(g-l)),t.copy(s).addScaledVector($g,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dr=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ah.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ah.copy(i.boundingBox)),ah.applyMatrix4(e.matrixWorld),this.union(ah)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),lh.subVectors(this.max,ul),qo.subVectors(e.a,ul),Yo.subVectors(e.b,ul),Zo.subVectors(e.c,ul),!Vd(Y_,qo,Yo,Zo,lh)))return!1;hr.subVectors(Yo,qo),ur.subVectors(Zo,Yo),so.subVectors(qo,Zo);let t=[0,-hr.z,hr.y,0,-ur.z,ur.y,0,-so.z,so.y,hr.z,0,-hr.x,ur.z,0,-ur.x,so.z,0,-so.x,-hr.y,hr.x,0,-ur.y,ur.x,0,-so.y,so.x,0];return Vd(t,qo,Yo,Zo,lh)?(ch.crossVectors(hr,ur),t=[ch.x,ch.y,ch.z],Vd(t,qo,Yo,Zo,lh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ds=[new G,new G,new G,new G,new G,new G,new G,new G],Gi=new G,ah=new dr,qo=new G,Yo=new G,Zo=new G,hr=new G,ur=new G,so=new G,ul=new G,lh=new G,ch=new G,ro=new G,Y_=[1,0,0,0,1,0,0,0,1];function Vd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ro.fromArray(n,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),c=e.dot(ro),h=t.dot(ro),u=i.dot(ro);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var hn=new G,hh=new We,Z_=0,tn=class extends us{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cp,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hh.fromBufferAttribute(this,t),hh.applyMatrix3(e),this.setXY(t,hh.x,hh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qx(e,this.array)}};var fa=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},J_=new dr,fl=new G,Wd=new G,pa=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):J_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);let t=fl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(Wd)),this.expandByPoint(fl.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},K_=0,Ai=new qt,Xd=new Kn,Jo=new G,fi=new dr,dl=new dr,os=new G,uh=new G,fh=new G,on=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D_(e)?da:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(uh.addVectors(this.boundingBox.min,fi.min),fh.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(uh),this.boundingBox.expandByPoint(fh)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dl.setFromBufferAttribute(a),this.morphTargetsRelative?(uh.addVectors(fi.min,dl.min),fh.addVectors(fi.max,dl.max),fi.expandByPoint(uh),fi.expandByPoint(fh)):(fi.expandByPoint(dl.min),fi.expandByPoint(dl.max))}fi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)os.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(os));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)os.fromBufferAttribute(a,h),c&&(Jo.fromBufferAttribute(e,h),os.add(Jo)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new G,c[N]=new G;let u=new G,f=new G,d=new G,g=new We,l=new We,x=new We,m=new G,p=new G;function v(N,L,E){h[N]=h[L]=h[E]=1,u.fromBufferAttribute(i,N),f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),g.fromBufferAttribute(r,N),l.fromBufferAttribute(r,L),x.fromBufferAttribute(r,E),f.sub(u),d.sub(u),l.sub(g),x.sub(g);let T=1/(l.x*x.y-x.x*l.y);isFinite(T)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-l.y).multiplyScalar(T),p.copy(d).multiplyScalar(l.x).addScaledVector(f,-x.x).multiplyScalar(T),a[N].add(m),a[L].add(m),a[E].add(m),c[N].add(p),c[L].add(p),c[E].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,L=S.length;N<L;++N){let E=S[N],T=E.start,M=E.count;for(let I=T,U=Math.min(e.count,T+M);I<U;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new G,R=new G,w=new G,y=new G;function b(N){w.fromBufferAttribute(s,N),y.copy(w);let L=a[N];_.copy(L),_.sub(w.multiplyScalar(w.dot(L))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),R.crossVectors(y,L);let T=R.dot(c[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,T)}for(let N=0,L=i.count;N<L;++N)h[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,h=new G,u=new G,f=new G;if(e)for(let d=0,g=e.count;d<g;d+=3){let l=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(u),c.add(u),h.add(u),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)os.fromBufferAttribute(e,t),os.normalize(),e.setXYZ(t,os.x,os.y,os.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),g=0,l=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*u;for(let p=0;p<u;p++)d[l++]=h[g++]}return new tn(d,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],g=e(d,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let g=h[f];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cp,this.updateRanges=[],this.version=0,this.uuid=go()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function jg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=go()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new G,ma=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qx(e,this.data.array)}},qd=new G,$_=new G,j_=new nt,Hi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qd.subVectors(i,t).cross($_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j_.getNormalMatrix(e),s=this.coplanarPoint(qd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q_=0,ps=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=go(),this.name="",this.type="Material",this.blending=ba,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lp,this.blendDst=cp,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nh,this.stencilZFail=Nh,this.stencilZPass=Nh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends ps{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko,pl=new G,$o=new G,jo=new G,Qo=new We,ml=new We,t1=new qt,dh=new G,gl=new G,ph=new G,Qg=new We,Yd=new We,ex=new We,zt=class extends Kn{constructor(e=new kt){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ml(t,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new ma(i,3,0,!1)),Ko.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new We(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$o.setFromMatrixScale(this.matrixWorld),t1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$o.multiplyScalar(-jo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;mh(dh.set(-.5,-.5,0),jo,o,$o,s,r),mh(gl.set(.5,-.5,0),jo,o,$o,s,r),mh(ph.set(.5,.5,0),jo,o,$o,s,r),Qg.set(0,0),Yd.set(1,0),ex.set(1,1);let a=e.ray.intersectTriangle(dh,gl,ph,!1,pl);if(a===null&&(mh(gl.set(-.5,.5,0),jo,o,$o,s,r),Yd.set(0,1),a=e.ray.intersectTriangle(dh,ph,gl,!1,pl),a===null))return;let c=e.ray.origin.distanceTo(pl);c<e.near||c>e.far||t.push({distance:c,point:pl.clone(),uv:ua.getInterpolation(pl,dh,gl,ph,Qg,Yd,ex,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function mh(n,e,t,i,s,r){Qo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ml.x=r*Qo.x-s*Qo.y,ml.y=s*Qo.x+r*Qo.y):ml.copy(Qo),n.copy(e),n.x+=ml.x,n.y+=ml.y,n.applyMatrix4(t1)}var Ns=new G,Zd=new G,gh=new G,xh=new G,Jh=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ns.copy(this.origin).addScaledVector(this.direction,t),Ns.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zd.copy(e).add(t).multiplyScalar(.5),gh.copy(t).sub(e).normalize(),xh.copy(this.origin).sub(Zd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gh),a=xh.dot(this.direction),c=-xh.dot(gh),h=xh.lengthSq(),u=Math.abs(1-o*o),f,d,g,l;if(u>0)if(f=o*c-a,d=o*a-c,l=r*u,f>=0)if(d>=-l)if(d<=l){let x=1/u;f*=x,d*=x,g=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+h;else d<=-l?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+h):d<=l?(f=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zd).addScaledVector(gh,d),g}intersectSphere(e,t){if(e.radius<0)return null;Ns.subVectors(e.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ns)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,h=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,g=e.z-o.z,l=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,_=Math.abs(c),R=Math.abs(h),w=Math.abs(u),y,b,N,L,E,T,M,I,U,z,k,H;if(_>=R&&_>=w?(N=c,T=f,U=l,H=p,c>=0?(y=h,b=u,L=d,E=g,M=x,I=m,z=v,k=S):(y=u,b=h,L=g,E=d,M=m,I=x,z=S,k=v)):R>=w?(N=h,T=d,U=x,H=v,h>=0?(y=u,b=c,L=g,E=f,M=m,I=l,z=S,k=p):(y=c,b=u,L=f,E=g,M=l,I=m,z=p,k=S)):(N=u,T=g,U=m,H=S,u>=0?(y=c,b=h,L=f,E=d,M=l,I=x,z=p,k=v):(y=h,b=c,L=d,E=f,M=x,I=l,z=v,k=p)),N===0)return null;let B=y/N,W=b/N,oe=1/N,ue=L-B*T,Ve=E-W*T,$=M-B*U,fe=I-W*U,ve=z-B*H,Y=k-W*H,j=ve*fe-Y*$,be=ue*Y-Ve*ve,ke=$*Ve-fe*ue;if(s){if(j<0||be<0||ke<0)return null}else if((j<0||be<0||ke<0)&&(j>0||be>0||ke>0))return null;let K=j+be+ke;if(K===0)return null;let he=oe*(j*T+be*U+ke*H);return(K>0?he<0:he>0)?null:this.at(he/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tx=new qt,oo=new Jh,yh=new pa,nx=new G,vh=new G,_h=new G,bh=new G,ix=new G,sx=new G,rx=new G,Sh=new We,Mh=new We,wh=new We,Jd=new Tt,Th=new Tt,ox=new G,Ah=new G,je=class extends Kn{constructor(e=new on,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Th.setScalar(0);for(let h=0,u=o.length;h<u;h++){let f=c[h];f!==0&&(Jd.fromBufferAttribute(o[h],t),a?Th.addScaledVector(Jd,f):Th.addScaledVector(Jd.sub(i),f))}i.add(Th)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yh.copy(i.boundingSphere),yh.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(yh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(yh,nx)===null||oo.origin.distanceToSquared(nx)>(e.far-e.near)**2))&&(tx.copy(r).invert(),oo.copy(e.ray).applyMatrix4(tx),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let m=d[l],p=o[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,R=S;_<R;_+=3){let w=a.getX(_),y=a.getX(_+1),b=a.getX(_+2);s=Eh(this,p,e,i,h,u,f,w,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let l=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let m=l,p=x;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=Eh(this,o,e,i,h,u,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,x=d.length;l<x;l++){let m=d[l],p=o[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let _=v,R=S;_<R;_+=3){let w=_,y=_+1,b=_+2;s=Eh(this,p,e,i,h,u,f,w,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let l=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let m=l,p=x;m<p;m+=3){let v=m,S=m+1,_=m+2;s=Eh(this,o,e,i,h,u,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function eb(n,e,t,i,s,r,o,a){let c;if(e.side===$n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===_r,a),c===null)return null;Ah.copy(a),Ah.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Ah);return h<t.near||h>t.far?null:{distance:h,point:Ah.clone(),object:n}}function Eh(n,e,t,i,s,r,o,a,c,h){n.getVertexAttribute("position",a,vh),n.getVertexAttribute("position",c,_h),n.getVertexAttribute("position",h,bh);let u=eb(n,e,t,i,vh,_h,bh,ox);if(u){let f=new G;ua.getBarycoord(ox,vh,_h,bh,f),s&&(n.getVertexAttribute("uv",a,Sh),n.getVertexAttribute("uv",c,Mh),n.getVertexAttribute("uv",h,wh),u.uv=new We().addScaledVector(Sh,f.x).addScaledVector(Mh,f.y).addScaledVector(wh,f.z)),r&&(n.getVertexAttribute("uv1",a,Sh),n.getVertexAttribute("uv1",c,Mh),n.getVertexAttribute("uv1",h,wh),u.uv1=new We().addScaledVector(Sh,f.x).addScaledVector(Mh,f.y).addScaledVector(wh,f.z)),o&&(n.getVertexAttribute("normal",a,ix),n.getVertexAttribute("normal",c,sx),n.getVertexAttribute("normal",h,rx),u.normal=new G().addScaledVector(ix,f.x).addScaledVector(sx,f.y).addScaledVector(rx,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new G,materialIndex:0};ua.getNormal(vh,_h,bh,d.normal),u.face=d,u.barycoord=f}return u}var Kh=class extends In{constructor(e=null,t=1,i=1,s,r,o,a,c,h=Pt,u=Pt,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=new pa,tb=new We(.5,.5),Rh=new G,pr=class{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],g=r[7],l=r[8],x=r[9],m=r[10],p=r[11],v=r[12],S=r[13],_=r[14],R=r[15];if(s[0].setComponents(h-o,g-u,p-l,R-v).normalize(),s[1].setComponents(h+o,g+u,p+l,R+v).normalize(),s[2].setComponents(h+a,g+f,p+x,R+S).normalize(),s[3].setComponents(h-a,g-f,p-x,R-S).normalize(),i)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(h-c,g-d,p-m,R-_).normalize();else if(s[4].setComponents(h-c,g-d,p-m,R-_).normalize(),t===Ei)s[5].setComponents(h+c,g+d,p+m,R+_).normalize();else if(t===oa)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=tb.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Rh.x=s.normal.x>0?e.max.x:e.min.x,Rh.y=s.normal.y>0?e.max.y:e.min.y,Rh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ax=new qt,$h=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ax.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new pr),i[s].setFromProjectionMatrix(ax,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wl=class extends In{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this}};var Tl=class extends In{constructor(e=[],t=Bs,i,s,r,o,a,c,h,u){super(e,t,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends In{constructor(e,t,i,s,r,o,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class extends In{constructor(e,t,i=Vi,s,r,o,a=Pt,c=Pt,h,u=hs,f=1){if(u!==hs&&u!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Al=class extends zs{constructor(e,t=Vi,i=Bs,s,r,o=Pt,a=Pt,c,h=hs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},El=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,g=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function l(x,m,p,v,S,_,R,w,y,b,N){let L=_/y,E=R/b,T=_/2,M=R/2,I=w/2,U=y+1,z=b+1,k=0,H=0,B=new G;for(let W=0;W<z;W++){let oe=W*E-M;for(let ue=0;ue<U;ue++){let Ve=ue*L-T;B[x]=Ve*v,B[m]=oe*S,B[p]=I,h.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=w>0?1:-1,u.push(B.x,B.y,B.z),f.push(ue/y),f.push(1-W/b),k+=1}}for(let W=0;W<b;W++)for(let oe=0;oe<y;oe++){let ue=d+oe+U*W,Ve=d+oe+U*(W+1),$=d+(oe+1)+U*(W+1),fe=d+(oe+1)+U*W;c.push(ue,Ve,fe),c.push(Ve,$,fe),H+=6}a.addGroup(g,H,N),g+=H,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ms=class n extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new G,u=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let g=i+f/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],l=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(g,2));function v(){let _=new G,R=new G,w=0,y=(t-e)/i;for(let b=0;b<=r;b++){let N=[],L=b/r,E=L*(t-e)+e;for(let T=0;T<=s;T++){let M=T/s,I=M*c+a,U=Math.sin(I),z=Math.cos(I);R.x=E*U,R.y=-L*i+m,R.z=E*z,f.push(R.x,R.y,R.z),_.set(U,y,z).normalize(),d.push(_.x,_.y,_.z),g.push(M,1-L),N.push(l++)}x.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let L=x[N][b],E=x[N+1][b],T=x[N+1][b+1],M=x[N][b+1];(e>0||N!==0)&&(u.push(L,E,M),w+=3),(t>0||N!==r-1)&&(u.push(E,T,M),w+=3)}h.addGroup(p,w,0),p+=w}function S(_){let R=l,w=new We,y=new G,b=0,N=_===!0?e:t,L=_===!0?1:-1;for(let T=1;T<=s;T++)f.push(0,m*L,0),d.push(0,L,0),g.push(.5,.5),l++;let E=l;for(let T=0;T<=s;T++){let I=T/s*c+a,U=Math.cos(I),z=Math.sin(I);y.x=N*z,y.y=m*L,y.z=N*U,f.push(y.x,y.y,y.z),d.push(0,L,0),w.x=U*.5+.5,w.y=z*.5*L+.5,g.push(w.x,w.y),l++}for(let T=0;T<s;T++){let M=R+T,I=E+T;_===!0?u.push(I,I+1,M):u.push(I+1,I,M),b+=3}h.addGroup(p,b,_===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class n extends Lt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rl=class n extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new G,_=new G,R=new G;for(let w=0;w<t.length;w+=3)g(t[w+0],S),g(t[w+1],_),g(t[w+2],R),c(S,_,R,v)}function c(v,S,_,R){let w=R+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let N=v.clone().lerp(_,b/w),L=S.clone().lerp(_,b/w),E=w-b;for(let T=0;T<=E;T++)T===0&&b===w?y[b][T]=N:y[b][T]=N.clone().lerp(L,T/E)}for(let b=0;b<w;b++)for(let N=0;N<2*(w-b)-1;N++){let L=Math.floor(N/2);N%2===0?(d(y[b][L+1]),d(y[b+1][L]),d(y[b][L])):(d(y[b][L+1]),d(y[b+1][L+1]),d(y[b+1][L]))}}function h(v){let S=new G;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let v=new G;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=m(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;o.push(_,1-R)}l(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],R=o[v+4],w=Math.max(S,_,R),y=Math.min(S,_,R);w>.9&&y<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function g(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function l(){let v=new G,S=new G,_=new G,R=new G,w=new We,y=new We,b=new We;for(let N=0,L=0;N<r.length;N+=9,L+=6){v.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),w.set(o[L+0],o[L+1]),y.set(o[L+2],o[L+3]),b.set(o[L+4],o[L+5]),R.copy(v).add(S).add(_).divideScalar(3);let E=m(R);x(w,L+0,v,E),x(y,L+2,S,E),x(b,L+4,_,E)}}function x(v,S,_,R){R<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Cl=class n extends Rl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ga=class n extends Rl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yt=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,f=e/a,d=t/c,g=[],l=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let S=0;S<h;S++){let _=S*f-r;l.push(_,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let S=v+h*p,_=v+h*(p+1),R=v+1+h*(p+1),w=v+1+h*p;g.push(S,_,w),g.push(_,R,w)}this.setIndex(g),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Il=class n extends on{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=e,d=(t-e)/s,g=new G,l=new We;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;g.x=f*Math.cos(p),g.y=f*Math.sin(p),c.push(g.x,g.y,g.z),h.push(0,0,1),l.x=(g.x/t+1)/2,l.y=(g.y/t+1)/2,u.push(l.x,l.y)}f+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,_=v+i+1,R=v+i+2,w=v+1;a.push(S,_,w),a.push(_,R,w)}}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pl=class n extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new G,d=new G,g=[],l=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,_=o+S*a,R=e*Math.cos(_),w=Math.sqrt(e*e-R*R),y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let N=b/t,L=s+N*r;f.x=-w*Math.cos(L),f.y=R,f.z=w*Math.sin(L),l.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(N+y,1-S),v.push(h++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let S=u[p][v+1],_=u[p][v],R=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&g.push(S,_,w),(p!==i-1||c<Math.PI)&&g.push(_,R,w)}this.setIndex(g),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ri=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],d=new G,g=new G,l=new G;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let p=0;p<=s;p++){let v=p/s*r;g.x=(e+t*Math.cos(m))*Math.cos(v),g.y=(e+t*Math.cos(m))*Math.sin(v),g.z=t*Math.sin(m),h.push(g.x,g.y,g.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),l.subVectors(g,d).normalize(),u.push(l.x,l.y,l.z),f.push(p/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,_=(s+1)*x+m;c.push(p,v,_),c.push(v,S,_)}this.setIndex(c),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function xo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(lx(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=xo(n[t]);for(let s in i)e[s]=i[s]}return e}function lx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var n1={clone:xo,merge:Gn},ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ib,this.fragmentShader=sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=nb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jh=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ll=class extends ps{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dl=class extends ps{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qh=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ch(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tu=class extends gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jd,endingEnd:jd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qd:r=e,a=2*t-i;break;case ep:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Qd:o=e,c=2*i-t;break;case ep:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,l=(i-t)/(s-t),x=l*l,m=x*l,p=-d*m+2*d*x-d*l,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*l+1,S=(-1-g)*m+(1.5+g)*x+.5*l,_=g*m-g*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+v*o[h+R]+S*o[c+R]+_*o[f+R];return r}},nu=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},iu=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},su=class extends gr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let l=(i-t)/(s-t),x=1-l;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[c+m]*l;return r}let d=a*2,g=e-1;for(let l=0;l!==a;++l){let x=o[h+l],m=o[c+l],p=g*d+l*2,v=f[p],S=f[p+1],_=e*d+l*2,R=u[_],w=u[_+1],y=ob(i,t,v,R,s);r[l]=i1(y,x,S,w,m)}return r}};function i1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function rb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ob(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=i1(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=rb(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ch(e.settings)&&(i.settings={inTangents:ea(e.settings.inTangents,Array),outTangents:ea(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xl:t=this.InterpolantFactoryMethodDiscrete;break;case Wh:t=this.InterpolantFactoryMethodLinear;break;case Dh:t=this.InterpolantFactoryMethodSmooth;break;case $d:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return Wh;case this.InterpolantFactoryMethodSmooth:return Dh;case this.InterpolantFactoryMethodBezier:return $d}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ch(this.settings)&&(cx(this.settings.inTangents,e),cx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ch(this.settings)&&(hx(this.settings.inTangents,e),hx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&k_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dh,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let f=a*i,d=f-i,g=f+i;for(let l=0;l!==i;++l){let x=t[f+l];if(x!==t[d+l]||x!==t[g+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[f+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ch(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Wh;var xr=class extends di{constructor(e,t,i){super(e,t,i)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=xl;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};ru.prototype.ValueTypeName="color";var ou=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};ou.prototype.ValueTypeName="number";var au=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)fs.slerpFlat(r,0,o,h-a,o,h,c);return r}},Nl=class extends di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};Nl.prototype.ValueTypeName="quaternion";Nl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends di{constructor(e,t,i){super(e,t,i)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=xl;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};lu.prototype.ValueTypeName="vector";var kh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ux(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ux(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ux(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let g=h[f],l=h[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s1=new cu,xa=class{constructor(e){this.manager=e!==void 0?e:s1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=new WeakMap,hu=class extends xa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kh.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ta.get(o);f===void 0&&(f=[],ta.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=aa("img");function c(){u(),t&&t(this);let f=ta.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onLoad&&g.onLoad(this)}ta.delete(this),r.manager.itemEnd(e)}function h(f){u(),s&&s(f),kh.remove(`image:${e}`);let d=ta.get(this)||[];for(let g=0;g<d.length;g++){let l=d[g];l.onError&&l.onError(f)}ta.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kh.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var kl=class extends xa{constructor(e){super(e)}load(e,t,i,s){let r=new In,o=new hu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ya=class extends Kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ho=class extends ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kd=new qt,fx=new G,dx=new G,Ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fx.setFromMatrixPosition(e.matrixWorld),t.position.copy(fx),dx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=new G,Ph=new fs,as=new G,uo=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ih,Ph,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ih,Ph,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ih,Ph,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ih,Ph,as.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fr=new G,px=new We,mx=new We,wn=class extends uo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xh*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,px,mx),t.subVectors(mx,px)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ad*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tp=class extends Ul{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends ya{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ol=class extends uo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends Ul{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var na=-90,ia=1,va=class extends Kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new wn(na,ia,e,t);r.layers=this.layers,this.add(r);let o=new wn(na,ia,e,t);o.layers=this.layers,this.add(o);let a=new wn(na,ia,e,t);a.layers=this.layers,this.add(a);let c=new wn(na,ia,e,t);c.layers=this.layers,this.add(c);let h=new wn(na,ia,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,g),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},uu=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lp="\\[\\]\\.:\\/",ab=new RegExp("["+Lp+"]","g"),Dp="[^"+Lp+"]",lb="[^"+Lp.replace("\\.","")+"]",cb=/((?:WC+[\/:])*)/.source.replace("WC",Dp),hb=/(WCOD+)?/.source.replace("WCOD",lb),ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dp),fb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dp),db=new RegExp("^"+cb+hb+ub+fb+"$"),pb=["material","materials","bones","map"],Lh=["__proto__","constructor","prototype"],ip=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ab,"")}static parseTrackName(e){let t=db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lh.includes(i)||Lh.includes(t.objectIndex)||Lh.includes(s)||Lh.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=ip;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EE=new Float32Array(1);var sp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Np(n,e,t,i){let s=mb(i);switch(t){case Mp:return n*e;case Tp:return n*e/s.components*s.byteLength;case gu:return n*e/s.components*s.byteLength;case Sr:return n*e*2/s.components*s.byteLength;case xu:return n*e*2/s.components*s.byteLength;case wp:return n*e*3/s.components*s.byteLength;case Xi:return n*e*4/s.components*s.byteLength;case yu:return n*e*4/s.components*s.byteLength;case Hl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:case Su:return Math.max(n,16)*Math.max(e,8)/4;case vu:case bu:return Math.max(n,8)*Math.max(e,8)/2;case Mu:case wu:case Au:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tu:case ql:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yl:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(n){switch(n){case ai:case vp:return{byteLength:1,components:1};case Sa:case _p:case Wi:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Vi:case du:case li:return{byteLength:4,components:1};case bp:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function A1(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sb(n){let e=new WeakMap;function t(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),c.onUploadCallback();let l;if(u instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=n.HALF_FLOAT;else if(u instanceof Uint16Array)l=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=n.SHORT;else if(u instanceof Uint32Array)l=n.UNSIGNED_INT;else if(u instanceof Int32Array)l=n.INT;else if(u instanceof Int8Array)l=n.BYTE;else if(u instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,h,u){let f=h.array,d=h.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let g=0;for(let l=1;l<d.length;l++){let x=d[g],m=d[l];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++g,d[g]=m)}d.length=g+1;for(let l=0,x=d.length;l<x;l++){let m=d[l];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,h),u.version=c.version}}return{get:r,remove:o,update:a}}var Mb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wb=`#ifdef USE_ALPHAHASH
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
#endif`,Tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cb=`#ifdef USE_AOMAP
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
#endif`,Ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pb=`#ifdef USE_BATCHING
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
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Db=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ub=`#ifdef USE_IRIDESCENCE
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
#endif`,Ob=`#ifdef USE_BUMPMAP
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qb=`#define PI 3.141592653589793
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
} // validated`,Yb=`vec3 transformedNormal = objectNormal;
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
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eS=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cS=`#ifdef USE_GRADIENTMAP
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
}`,hS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pS=`#ifdef USE_ANISOTROPY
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
#endif`,mS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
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
#endif`,_S=`uniform sampler2D dfgLUT;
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
}`,bS=`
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ES=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LS=`#if defined( USE_POINTS_UV )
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
#endif`,DS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,US=`#if defined( USE_MORPHCOLORS )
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
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`#ifdef USE_MORPHTARGETS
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
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XS=`#ifdef USE_NORMALMAP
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
#endif`,qS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aM=`float getShadowMask() {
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
}`,lM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,hM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform float backgroundBlurriness;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`#include <common>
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
}`,CM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,OM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,GM=`#define MATCAP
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
}`,HM=`#define NORMAL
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
}`,VM=`#define NORMAL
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
}`,WM=`#define PHONG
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
}`,XM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,YM=`#define STANDARD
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
}`,ZM=`#define TOON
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
}`,JM=`#define TOON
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
}`,KM=`uniform float size;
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
}`,$M=`uniform vec3 diffuse;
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
}`,jM=`#include <common>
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
}`,QM=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,t2=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Mb,alphahash_pars_fragment:wb,alphamap_fragment:Tb,alphamap_pars_fragment:Ab,alphatest_fragment:Eb,alphatest_pars_fragment:Rb,aomap_fragment:Cb,aomap_pars_fragment:Ib,batching_pars_vertex:Pb,batching_vertex:Lb,begin_vertex:Db,beginnormal_vertex:Nb,bsdfs:kb,iridescence_fragment:Ub,bumpmap_pars_fragment:Ob,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Fb,clipping_planes_pars_vertex:Bb,clipping_planes_vertex:Gb,color_fragment:Hb,color_pars_fragment:Vb,color_pars_vertex:Wb,color_vertex:Xb,common:qb,defaultnormal_vertex:Yb,displacementmap_pars_vertex:Zb,displacementmap_vertex:Jb,emissivemap_fragment:Kb,emissivemap_pars_fragment:$b,colorspace_fragment:jb,colorspace_pars_fragment:Qb,envmap_fragment:eS,envmap_common_pars_fragment:tS,envmap_pars_fragment:nS,envmap_pars_vertex:iS,envmap_physical_pars_fragment:pS,envmap_vertex:sS,fog_vertex:rS,fog_pars_vertex:oS,fog_fragment:aS,fog_pars_fragment:lS,gradientmap_pars_fragment:cS,lightmap_pars_fragment:hS,lights_lambert_fragment:uS,lights_lambert_pars_fragment:fS,lights_pars_begin:dS,lights_toon_fragment:mS,lights_toon_pars_fragment:gS,lights_phong_fragment:xS,lights_phong_pars_fragment:yS,lights_physical_fragment:vS,lights_physical_pars_fragment:_S,lights_fragment_begin:bS,lights_fragment_maps:SS,lights_fragment_end:MS,lightprobes_pars_fragment:wS,logdepthbuf_fragment:TS,logdepthbuf_pars_fragment:AS,logdepthbuf_pars_vertex:ES,logdepthbuf_vertex:RS,map_fragment:CS,map_pars_fragment:IS,map_particle_fragment:PS,map_particle_pars_fragment:LS,metalnessmap_fragment:DS,metalnessmap_pars_fragment:NS,morphinstance_vertex:kS,morphcolor_vertex:US,morphnormal_vertex:OS,morphtarget_pars_vertex:zS,morphtarget_vertex:FS,normal_fragment_begin:BS,normal_fragment_maps:GS,normal_pars_fragment:HS,normal_pars_vertex:VS,normal_vertex:WS,normalmap_pars_fragment:XS,clearcoat_normal_fragment_begin:qS,clearcoat_normal_fragment_maps:YS,clearcoat_pars_fragment:ZS,iridescence_pars_fragment:JS,opaque_fragment:KS,packing:$S,premultiplied_alpha_fragment:jS,project_vertex:QS,dithering_fragment:eM,dithering_pars_fragment:tM,roughnessmap_fragment:nM,roughnessmap_pars_fragment:iM,shadowmap_pars_fragment:sM,shadowmap_pars_vertex:rM,shadowmap_vertex:oM,shadowmask_pars_fragment:aM,skinbase_vertex:lM,skinning_pars_vertex:cM,skinning_vertex:hM,skinnormal_vertex:uM,specularmap_fragment:fM,specularmap_pars_fragment:dM,tonemapping_fragment:pM,tonemapping_pars_fragment:mM,transmission_fragment:gM,transmission_pars_fragment:xM,uv_pars_fragment:yM,uv_pars_vertex:vM,uv_vertex:_M,worldpos_vertex:bM,background_vert:SM,background_frag:MM,backgroundCube_vert:wM,backgroundCube_frag:TM,cube_vert:AM,cube_frag:EM,depth_vert:RM,depth_frag:CM,distance_vert:IM,distance_frag:PM,equirect_vert:LM,equirect_frag:DM,linedashed_vert:NM,linedashed_frag:kM,meshbasic_vert:UM,meshbasic_frag:OM,meshlambert_vert:zM,meshlambert_frag:FM,meshmatcap_vert:BM,meshmatcap_frag:GM,meshnormal_vert:HM,meshnormal_frag:VM,meshphong_vert:WM,meshphong_frag:XM,meshphysical_vert:qM,meshphysical_frag:YM,meshtoon_vert:ZM,meshtoon_frag:JM,points_vert:KM,points_frag:$M,shadow_vert:jM,shadow_frag:QM,sprite_vert:e2,sprite_frag:t2},$l=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:fo});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Gs&&(t.minFilter=gn),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Qu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new va(1,10,null),this._boxMesh=new je(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Bs||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=o1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ef(n,e,t){return new $l(n,{minFilter:Gs,generateMipmaps:e,type:Wi,colorSpace:yl,depthBuffer:t})}function wa(n,e,t){return new Ci({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:$n,blending:fo,depthTest:!1,depthWrite:!1})}function r1(n){return wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o1(n){return wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n2=256,a1=256,i2=512,Op=class{constructor(e){this._cubeMapGenerator=new Qu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ju(6/r),16),n2),a=Math.min(2*o,a1),c=2/a,h=2/o,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ef(o,!1,!1),i.texture.minFilter=gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s2());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bs||e.mapping===br?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ju(s),a1),i2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ef(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s2(){return wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vs={basic:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Gn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Gn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Gn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Gn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Gn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Gn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Gn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Gn([Ie.lights,Ie.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};vs.physical={uniforms:Gn([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var $u={r:0,b:0,g:0},r2=new qt,E1=new nt;E1.set(-1,0,0,0,1,0,0,0,1);function o2(n,e,t,i,s,r){let o=new Ye(0),a=s===!0?0:1,c,h,u=null,f=0,d=null,g=new WeakMap,l=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Bs||y===br||y===Bl||y===Gl)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=e.get(w)}return w}function m(R){let w=R.background,y=g.get(R);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(R,y));let b=R.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==b){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;l===null&&(l=new Op(n)),y.renderTarget=l.fromTexture(w,b,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function p(R){let w=!1,y=x(R);y===null?S(o,a):y&&y.isColor&&(S(y,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,w){let y=x(w);y&&y.isCubeTexture?(h===void 0&&(h=new je(new Mt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:xo(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(E1),h.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ct,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new je(new yt(2,2),new Ci({name:"BackgroundMaterial",uniforms:xo(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,w){R.getRGB($u,Pp(n)),t.buffers.color.setClear($u.r,$u.g,$u.b,w,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,l!==null&&(l.dispose(),l=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,S(o,a)},render:p,addToRenderList:v,dispose:_}}function a2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(E,T,M,I,U){let z=!1,k=f(E,I,M,T);r!==k&&(r=k,h(r.object)),z=g(E,I,M,U),z&&l(E,I,M,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(E,T,M,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,T,M,I){let U=I.wireframe===!0,z=i[T.id];z===void 0&&(z={},i[T.id]=z);let k=E.isInstancedMesh===!0?E.id:0,H=z[k];H===void 0&&(H={},z[k]=H);let B=H[M.id];B===void 0&&(B={},H[M.id]=B);let W=B[U];return W===void 0&&(W=d(c()),B[U]=W),W}function d(E){let T=[],M=[],I=[];for(let U=0;U<t;U++)T[U]=0,M[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:M,attributeDivisors:I,object:E,attributes:{},index:null}}function g(E,T,M,I){let U=r.attributes,z=T.attributes,k=0,H=M.getAttributes();for(let B in H)if(H[B].location>=0){let oe=U[B],ue=z[B];if(ue===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function l(E,T,M,I){let U={},z=T.attributes,k=0,H=M.getAttributes();for(let B in H)if(H[B].location>=0){let oe=z[B];oe===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),U[B]=ue,k++}r.attributes=U,r.attributesNum=k,r.index=I}function x(){let E=r.newAttributes;for(let T=0,M=E.length;T<M;T++)E[T]=0}function m(E){p(E,0)}function p(E,T){let M=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;M[E]=1,I[E]===0&&(n.enableVertexAttribArray(E),I[E]=1),U[E]!==T&&(n.vertexAttribDivisor(E,T),U[E]=T)}function v(){let E=r.newAttributes,T=r.enabledAttributes;for(let M=0,I=T.length;M<I;M++)T[M]!==E[M]&&(n.disableVertexAttribArray(M),T[M]=0)}function S(E,T,M,I,U,z,k){k===!0?n.vertexAttribIPointer(E,T,M,U,z):n.vertexAttribPointer(E,T,M,I,U,z)}function _(E,T,M,I){x();let U=I.attributes,z=M.getAttributes(),k=T.defaultAttributeValues;for(let H in z){let B=z[H];if(B.location>=0){let W=U[H];if(W===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let oe=W.normalized,ue=W.itemSize,Ve=e.get(W);if(Ve===void 0)continue;let $=Ve.buffer,fe=Ve.type,ve=Ve.bytesPerElement,Y=fe===n.INT||fe===n.UNSIGNED_INT||W.gpuType===du;if(W.isInterleavedBufferAttribute){let j=W.data,be=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ke=W.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,j.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);n.bindBuffer(n.ARRAY_BUFFER,$);for(let K=0;K<B.locationSize;K++)S(B.location+K,ue/B.locationSize,fe,oe,be*ve,(ke+ue/B.locationSize*K)*ve,Y)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)p(B.location+j,W.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);n.bindBuffer(n.ARRAY_BUFFER,$);for(let j=0;j<B.locationSize;j++)S(B.location+j,ue/B.locationSize,fe,oe,ue*ve,ue/B.locationSize*j*ve,Y)}}else if(k!==void 0){let oe=k[H];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(B.location,oe);break;case 3:n.vertexAttrib3fv(B.location,oe);break;case 4:n.vertexAttrib4fv(B.location,oe);break;default:n.vertexAttrib1fv(B.location,oe)}}}}v()}function R(){N();for(let E in i){let T=i[E];for(let M in T){let I=T[M];for(let U in I){let z=I[U];for(let k in z)u(z[k].object),delete z[k];delete I[U]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let T=i[E.id];for(let M in T){let I=T[M];for(let U in I){let z=I[U];for(let k in z)u(z[k].object),delete z[k];delete I[U]}}delete i[E.id]}function y(E){for(let T in i){let M=i[T];for(let I in M){let U=M[I];if(U[E.id]===void 0)continue;let z=U[E.id];for(let k in z)u(z[k].object),delete z[k];delete U[E.id]}}}function b(E){for(let T in i){let M=i[T],I=E.isInstancedMesh===!0?E.id:0,U=M[I];if(U!==void 0){for(let z in U){let k=U[z];for(let H in k)u(k[H].object),delete k[H];delete U[z]}delete M[I],Object.keys(M).length===0&&delete i[T]}}}function N(){L(),o=!0,r!==s&&(r=s,h(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function l2(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ai&&y!==li&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(et("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:l,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:R,samples:w}}function h2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hi,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,g){let l=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||l===null||l.length===0||r&&!m)r?u(null):h();else{let v=r?0:i,S=v*4,_=p.clippingState||null;c.value=_,_=u(l,d,S,g);for(let R=0;R!==S;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,g,l){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,l!==!0||m===null){let p=g+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=g;S!==x;++S,_+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var l1=256,u2=3,f2=20,R1=256,C1=16,d2=3,p2=new G,m2=new Ye,tf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=p2}=r,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,l=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(m2));let m=new va(i,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=l,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l1,Ju(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===br?this._setSize(e.image.length===0?l1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),i=Math.log2(e)-u2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g2(),this._integrationMaterial=x2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/C1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-d2)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(R1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function g2(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R1}u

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
	`)}function x2(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C1}},`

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
	`)}function y2(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f2}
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
	`)}function v2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Bl||g===Gl)if(e.has(d)){let l=e.get(d).texture;return a(l,d.mapping)}else{let l=d.image;if(l&&l.height>0){let x=new $l(l.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,l=g===Bl||g===Gl,x=g===Bs||g===br;if(l||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new tf(n)),m=l?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return l&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new tf(n)),m=l?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,g){return g===Bl?d.mapping=Bs:g===Gl&&(d.mapping=br),d}function c(d){let g=0,l=6;for(let x=0;x<l;x++)d[x]!==void 0&&g++;return g===l}function h(d){let g=d.target;g.removeEventListener("dispose",h);let l=e.get(g);l!==void 0&&(e.delete(g),l.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let l=t.get(g);l!==void 0&&(t.delete(g),l.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function _2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&cs("WebGLRenderer: "+i+" extension not supported."),s}}}function b2(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(l=>delete s[l]);function a(l){c(l.target)}function c(l){l.index!==null&&e.remove(l.index);for(let m in l.attributes)e.remove(l.attributes[m]);l.removeEventListener("dispose",a),delete s[l.id],o.unregister(l);let x=r.get(l);x&&(e.remove(x),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function h(l,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(l){let x=l.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(l){let x=l.index,m=l.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?da:fa,_=new S(Math.ceil(v/3)*6,1),R=_.array;if(x!==null){let y=x.array;p=x.version;for(let b=0,N=0;b<v;b+=3){let L=y[b+0],E=y[b+1],T=y[b+2];R[N++]=L,R[N++]=E,R[N++]=E,R[N++]=T,R[N++]=T,R[N++]=L}}else{p=m.version;for(let y=0,b=0;y<v;y+=3){let N=y+0,L=y+1,E=y+2;R[b++]=N,R[b++]=L,R[b++]=L,R[b++]=E,R[b++]=E,R[b++]=N}}_.version=p;let w=r.get(l);w&&e.remove(w),r.set(l,_)}function d(l){let x=r.get(l);if(x){let m=l.index;m!==null&&x.version<m.version&&f(l)}else f(l);return r.get(l)}function g(){for(let l in s){let x=s[l].deref();x!==void 0&&c(x)}}return{get:h,update:u,getWireframeAttribute:d,dispose:g}}function S2(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function h(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=d[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function M2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w2(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let N=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;g===!0&&(S=1),l===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*R*4*f),y=new bl(w,_,R,f);y.type=li,y.needsUpdate=!0;let b=S*4;for(let L=0;L<f;L++){let E=m[L],T=p[L],M=v[L],I=_*R*4*L;for(let U=0;U<E.count;U++){let z=U*b;g===!0&&(s.fromBufferAttribute(E,U),w[I+z+0]=s.x,w[I+z+1]=s.y,w[I+z+2]=s.z,w[I+z+3]=0),l===!0&&(s.fromBufferAttribute(T,U),w[I+z+4]=s.x,w[I+z+5]=s.y,w[I+z+6]=s.z,w[I+z+7]=0),x===!0&&(s.fromBufferAttribute(M,U),w[I+z+8]=s.x,w[I+z+9]=s.y,w[I+z+10]=s.z,w[I+z+11]=M.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new We(_,R)},i.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<h.length;x++)g+=h[x];let l=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function T2(n,e,t,i,s){let r=new WeakMap;function o(h){let u=s.render.frame,f=h.geometry,d=e.get(h,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function a(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var A2={[hp]:"LINEAR_TONE_MAPPING",[up]:"REINHARD_TONE_MAPPING",[fp]:"CINEON_TONE_MAPPING",[dp]:"ACES_FILMIC_TONE_MAPPING",[mp]:"AGX_TONE_MAPPING",[gp]:"NEUTRAL_TONE_MAPPING",[pp]:"CUSTOM_TONE_MAPPING"};function E2(n,e,t,i,s,r){let o=new Jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,h=null,u=new on;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new jh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(u,f),g=new Ol(-1,1,1,-1,0,1),l=null,x=null,m=!1,p,v=null,S=[],_=!1,R=performance.now();this.setSize=function(w,y){o.setSize(w,y),a!==null&&a.setSize(w,y),c!==null&&c.setSize(w,y);for(let b=0;b<S.length;b++){let N=S[b];N.setSize&&N.setSize(w,y)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let y=o.width,b=o.height;S.length>0&&a===null&&(a=new Jn(y,b,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),c=new Jn(y,b,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(L=>L.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&h===null&&(h=new zs(y,b),r===!0&&(h.format=xs,h.type=mo)),o.dispose(),o.depthTexture=N?h:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let L=0;L<S.length;L++){let E=S[L];E.setSize&&E.setSize(y,b),N&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(w,y){if(m||w.toneMapping===gs&&S.length===0)return!1;if(v=y,y!==null){let b=y.width,N=y.height;(o.width!==b||o.height!==N)&&this.setSize(b,N)}return _===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=gs,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=p,m=!0;let y=performance.now(),b=(y-R)/1e3;R=y;let N=o,L=a;for(let E=0;E<S.length;E++){let T=S[E];T.enabled!==!1&&(T.render(w,L,N,b),T.needsSwap!==!1&&(N=L,L=L===a?c:a))}if(l!==w.outputColorSpace||x!==w.toneMapping){l=w.outputColorSpace,x=w.toneMapping,f.defines={},pt.getTransfer(l)===Ct&&(f.defines.SRGB_TRANSFER="");let E=A2[x];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(v),w.render(d,g),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var I1=new In,P1=new zs(1,1),L1=new Al(1),D1=new bl,N1=new Zh,k1=new Tl,c1=[],h1=[],u1=new Float32Array(16),f1=new Float32Array(9),d1=new Float32Array(4);function Ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=c1[s];if(r===void 0&&(r=new Float32Array(s),c1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sf(n,e){let t=h1[e];t===void 0&&(t=new Int32Array(e),h1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function L2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;d1.set(i),n.uniformMatrix2fv(this.addr,!1,d1),yn(t,i)}}function D2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;f1.set(i),n.uniformMatrix3fv(this.addr,!1,f1),yn(t,i)}}function N2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;u1.set(i),n.uniformMatrix4fv(this.addr,!1,u1),yn(t,i)}}function k2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function O2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function F2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function rf(n){return n.version===0&&(n.compareFunction=Rp,n.needsUpdate=!0),n}function V2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rf(P1):r=I1,t.setTexture2D(e||r,s)}function W2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||N1,s)}function X2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rf(L1):r=k1,t.setTextureCube(e||r,s)}function q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||D1,s)}function Y2(n){switch(n){case 5126:return R2;case 35664:return C2;case 35665:return I2;case 35666:return P2;case 35674:return L2;case 35675:return D2;case 35676:return N2;case 5124:case 35670:return k2;case 35667:case 35671:return U2;case 35668:case 35672:return O2;case 35669:case 35673:return z2;case 5125:return F2;case 36294:return B2;case 36295:return G2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}function Z2(n,e){n.uniform1fv(this.addr,e)}function J2(n,e){let t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function K2(n,e){let t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function $2(n,e){let t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function j2(n,e){let t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q2(n,e){let t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ew(n,e){let t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tw(n,e){n.uniform1iv(this.addr,e)}function nw(n,e){n.uniform2iv(this.addr,e)}function iw(n,e){n.uniform3iv(this.addr,e)}function sw(n,e){n.uniform4iv(this.addr,e)}function rw(n,e){n.uniform1uiv(this.addr,e)}function ow(n,e){n.uniform2uiv(this.addr,e)}function aw(n,e){n.uniform3uiv(this.addr,e)}function lw(n,e){n.uniform4uiv(this.addr,e)}function cw(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rf(P1):o=I1;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hw(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||N1,r[o])}function uw(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rf(L1):o=k1;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function fw(n,e,t){let i=this.cache,s=e.length,r=sf(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||D1,r[o])}function dw(n){switch(n){case 5126:return Z2;case 35664:return J2;case 35665:return K2;case 35666:return $2;case 35674:return j2;case 35675:return Q2;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return fw}}var zp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y2(t.type)}},Fp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dw(t.type)}},Bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},kp=/(\w+)(\])?(\[|\.)?/g;function p1(n,e){n.seq.push(e),n.map[e.id]=e}function pw(n,e,t){let i=n.name,s=i.length;for(kp.lastIndex=0;;){let r=kp.exec(i),o=kp.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){p1(t,h===void 0?new zp(a,n,e):new Fp(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Bp(a),p1(t,f)),t=f}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);pw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function m1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mw=37297,gw=0;function xw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var g1=new nt;function yw(n){pt._getMatrix(g1,pt.workingColorSpace,n);let e=`mat3( ${g1.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case vl:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function x1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xw(n.getShaderSource(e),a)}else return r}function vw(n,e){let t=yw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _w={[hp]:"Linear",[up]:"Reinhard",[fp]:"Cineon",[dp]:"ACESFilmic",[mp]:"AgX",[gp]:"Neutral",[pp]:"Custom"};function bw(n,e){let t=_w[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new G;function Sw(){pt.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kl).join(`
`)}function ww(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Kl(n){return n!==""}function y1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(n){return n.replace(Aw,Ew)}function Ew(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gp(t)}var Rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _1(n){return n.replace(Rw,Cw)}function Cw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function b1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Iw={[zl]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function Pw(n){return Iw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lw={[br]:"ENVMAP_MODE_REFRACTION"};function Dw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nw={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[Ox]:"ENVMAP_BLENDING_MIX",[zx]:"ENVMAP_BLENDING_ADD"};function kw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nw[n.combine]||"ENVMAP_BLENDING_NONE"}function Uw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Pw(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dw(t),f=kw(t),d=Mw(t),g=ww(r),l=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kl).join(`
`),m.length>0&&(m+=`
`)):(x=[b1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kl).join(`
`),m=[b1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?at.tonemapping_pars_fragment:"",t.toneMapping!==gs?bw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,vw("linearToOutputTexel",t.outputColorSpace),Sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kl).join(`
`)),o=Gp(o),o=y1(o,t),o=v1(o,t),a=Gp(a),a=y1(a,t),a=v1(a,t),o=_1(o),a=_1(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+o,S=p+m+a,_=m1(s,s.VERTEX_SHADER,v),R=m1(s,s.FRAGMENT_SHADER,S);s.attachShader(l,_),s.attachShader(l,R),t.index0AttributeName!==void 0?s.bindAttribLocation(l,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(l,0,"position"),s.linkProgram(l);function w(L){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(l)||"",T=s.getShaderInfoLog(_)||"",M=s.getShaderInfoLog(R)||"",I=E.trim(),U=T.trim(),z=M.trim(),k=!0,H=!0;if(s.getProgramParameter(l,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,l,_,R);else{let B=x1(s,_,"vertex"),W=x1(s,R,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(l,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+B+`
`+W)}else I!==""?et("WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(H=!1);H&&(L.diagnostics={runnable:k,programLog:I,vertexShader:{log:U,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(_),s.deleteShader(R),y=new Ma(s,l),b=Tw(s,l)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(l,mw)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gw++,this.cacheKey=e,this.usedTimes=1,this.program=l,this.vertexShader=_,this.fragmentShader=R,this}var Ow=0,Hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vp(e),t.set(e,i)),i}},Vp=class{constructor(e){this.id=Ow++,this.code=e,this.usedTimes=0}};function zw(n){return n===Sr||n===ql||n===Yl}function Fw(n,e,t,i,s,r){let o=new Sl,a=new Hp,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function l(y,b,N,L,E,T){let M=L.fog,I=E.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||U,z),H=d[y.type],B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&et("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,oe=W!==void 0?W.length:0,ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let Ve,$,fe,ve;if(H){let Re=vs[H];Ve=Re.vertexShader,$=Re.fragmentShader}else{Ve=y.vertexShader,$=y.fragmentShader;let Re=a.getVertexShaderStage(y),ot=a.getFragmentShaderStage(y);a.update(y,Re,ot),fe=Re.id,ve=ot.id}let Y=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),be=E.isInstancedMesh===!0,ke=E.isBatchedMesh===!0,K=!!y.map,he=!!y.matcap,Ae=!!k,ce=Ae&&k.isPMREMTexture===!0,Ce=!!y.aoMap,Be=!!y.lightMap,rt=!!y.bumpMap&&y.wireframe===!1,Xe=!!y.normalMap,jt=!!y.displacementMap,sn=!!y.emissiveMap,En=!!y.metalnessMap,ii=!!y.roughnessMap,Z=y.anisotropy>0,D=y.clearcoat>0,xe=y.diffuseRoughness>0,_e=y.dispersion>0,we=y.retroreflectivity>0,ne=y.iridescence>0,Ze=y.sheen>0,Le=y.transmission>0,Ue=Z&&!!y.anisotropyMap,P=D&&!!y.clearcoatMap,A=D&&!!y.clearcoatNormalMap,V=D&&!!y.clearcoatRoughnessMap,re=xe&&!!y.diffuseRoughnessMap,ie=ne&&!!y.iridescenceMap,pe=ne&&!!y.iridescenceThicknessMap,se=Ze&&!!y.sheenColorMap,Q=Ze&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ye=!!y.specularColorMap,Oe=!!y.specularIntensityMap,O=Le&&!!y.transmissionMap,te=Le&&!!y.thicknessMap,ae=!!y.gradientMap,me=!!y.alphaMap,Te=y.alphaTest>0,Ee=!!y.alphaHash,$e=!!y.extensions,le=gs;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=n.toneMapping);let st=ce?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,He={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:$,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:ke,batchingColor:ke&&E._colorsTexture!==null,instancing:be,instancingColor:be&&E.instanceColor!==null,instancingMorph:be&&E.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:K,matcap:he,envMap:Ae,envMapMode:Ae&&k.mapping,envMapPMREM:ce,envMapMaxLod:ce?st.length-1:null,envMapSize:ce?st[0].width:null,aoMap:Ce,lightMap:Be,bumpMap:rt,normalMap:Xe,displacementMap:jt,emissiveMap:sn,normalMapObjectSpace:Xe&&y.normalMapType===Gx,normalMapTangentSpace:Xe&&y.normalMapType===Zl,packedNormalMap:Xe&&y.normalMapType===Zl&&zw(y.normalMap.format),metalnessMap:En,roughnessMap:ii,anisotropy:Z,anisotropyMap:Ue,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:xe,diffuseRoughnessMap:re,dispersion:_e,retroreflection:we,iridescence:ne,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:Ze,sheenColorMap:se,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ye,specularIntensityMap:Oe,transmission:Le,transmissionMap:O,thicknessMap:te,gradientMap:ae,opaque:y.transparent===!1&&y.blending===ba&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:Te,alphaHash:Ee,combine:y.combine,mapUv:K&&g(y.map.channel),aoMapUv:Ce&&g(y.aoMap.channel),lightMapUv:Be&&g(y.lightMap.channel),bumpMapUv:rt&&g(y.bumpMap.channel),normalMapUv:Xe&&g(y.normalMap.channel),displacementMapUv:jt&&g(y.displacementMap.channel),emissiveMapUv:sn&&g(y.emissiveMap.channel),metalnessMapUv:En&&g(y.metalnessMap.channel),roughnessMapUv:ii&&g(y.roughnessMap.channel),anisotropyMapUv:Ue&&g(y.anisotropyMap.channel),clearcoatMapUv:P&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(y.sheenRoughnessMap.channel),specularMapUv:ee&&g(y.specularMap.channel),specularColorMapUv:ye&&g(y.specularColorMap.channel),specularIntensityMapUv:Oe&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:te&&g(y.thicknessMap.channel),alphaMapUv:me&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Xe||Z),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(K||me),fog:!!M,useFog:y.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:K&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:sn&&y.emissiveMap.isVideoTexture===!0&&pt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===$n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)b.push(N),b.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=d[y.type],N;if(b){let L=vs[b];N=n1.clone(L.uniforms)}else N=y.uniforms;return N}function S(y,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new Uw(n,b,y,s),h.push(N),u.set(b,N)),N}function _(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){a.remove(y)}function w(){a.dispose()}return{getParameters:l,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:R,programs:h,dispose:w}}function Bw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function S1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,l,x,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:g,material:l,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=g,v.material=l,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function c(d,g,l,x,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(d,g,l,x,m,p);l.transmission>0?i.push(S):l.transparent===!0?s.push(S):t.push(S)}function h(d,g,l,x,m,p){let v=a(d,g,l,x,m,p);l.transmission>0?i.unshift(v):l.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,g){t.length>1&&t.sort(d||Gw),i.length>1&&i.sort(g||S1),s.length>1&&s.sort(g||S1)}function f(){for(let d=e,g=n.length;d<g;d++){let l=n[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function Hw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new M1,n.set(i,[o])):s>=r.length?(o=new M1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ye};break;case"SpotLight":t={position:new G,direction:new G,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Ww(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Xw=0;function qw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yw(n){let e=new Vw,t=Ww(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new qt,o=new qt;function a(h){let u=0,f=0,d=0,g=0,l=0,x=0,m=0,p=0,v=0,S=0,_=0,R=0,w=0,y=0,b=0,N=0;h.sort(qw);for(let E=0,T=h.length;E<T;E++){let M=h[E],I=M.color,U=M.intensity,z=M.distance,k=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Sr?k=M.shadow.map.texture:k=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)u+=I.r*U,f+=I.g*U,d+=I.b*U;else if(M.isSunLight){let H=e.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,W=t.get(M);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[l]=W,i.sunShadowMap[l]=k;let oe=B.getViewportCount();for(let ue=0;ue<oe;ue++)i.sunShadowMatrix[x+ue]=B.getMatrix(ue),i.sunShadowCascade[x+ue]=B._cascadeData[ue];x+=oe,l++}i.sun[g]=H,g++}else if(M.isDirectionalLight){let H=e.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,W=t.get(M);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=M.shadow.matrix,R++}i.directional[m]=H,m++}else if(M.isSpotLight){let H=e.get(M);H.position.setFromMatrixPosition(M.matrixWorld),H.color.copy(I).multiplyScalar(U),H.distance=z,H.coneCos=Math.cos(M.angle),H.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),H.decay=M.decay,i.spot[v]=H;let B=M.shadow;if(M.map&&(i.spotLightMap[b]=M.map,b++,B.updateMatrices(M),M.castShadow&&N++),i.spotLightMatrix[v]=B.matrix,M.castShadow){let W=t.get(M);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=k,y++}v++}else if(M.isRectAreaLight){let H=e.get(M);H.color.copy(I).multiplyScalar(U),H.halfWidth.set(M.width*.5,0,0),H.halfHeight.set(0,M.height*.5,0),i.rectArea[S]=H,S++}else if(M.isPointLight){let H=e.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),H.distance=M.distance,H.decay=M.decay,M.castShadow){let B=M.shadow,W=t.get(M);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=M.shadow.matrix,w++}i.point[p]=H,p++}else if(M.isHemisphereLight){let H=e.get(M);H.skyColor.copy(M.color).multiplyScalar(U),H.groundColor.copy(M.groundColor).multiplyScalar(U),i.hemi[_]=H,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.sunLength!==g||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==_||L.numSunShadows!==l||L.numDirectionalShadows!==R||L.numPointShadows!==w||L.numSpotShadows!==y||L.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=_,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,L.sunLength=g,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=_,L.numSunShadows=l,L.numDirectionalShadows=R,L.numPointShadows=w,L.numSpotShadows=y,L.numSpotMaps=b,i.version=Xw++)}function c(h,u){let f=0,d=0,g=0,l=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,S=h.length;v<S;v++){let _=h[v];if(_.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(_.isSpotLight){let R=i.spot[l];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),l++}else if(_.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(p),g++}else if(_.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function w1(n){let e=new Yw(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function Zw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new w1(n),e.set(s,[a])):r>=o.length?(a=new w1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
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
}`,$w=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jw=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],T1=new qt,Jl=new G,Up=new G;function Qw(n,e,t){let i=new pr,s=new We,r=new We,o=new Tt,a=new Qh,c=new eu,h={},u=t.maxTextureSize,f={[_r]:$n,[$n]:_r,[Kt]:Kt},d=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Jw,fragmentShader:Kw}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let l=new on;l.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(l,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let p=this.type;this.render=function(w,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===yx&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zl);let N=n.getRenderTarget(),L=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),T=n.state;T.setBlending(fo),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let M=p!==this.type;M&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let z=w[I],k=z.shadow;if(k===void 0){et("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let H=k.getFrameExtents();s.multiply(H),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,k.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||M===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_a){if(z.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(s.x,s.y,{format:Sr,type:Wi,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new zs(s.x,s.y,li),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=hs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt}else z.isPointLight?(k.map=new $l(s.x),k.map.depthTexture=new Al(s.x,Vi)):(k.map=new Jn(s.x,s.y),k.map.depthTexture=new zs(s.x,s.y,Vi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=hs,this.type===zl?(k.map.depthTexture.compareFunction=B?Ep:Ap,k.map.depthTexture.minFilter=gn,k.map.depthTexture.magFilter=gn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,b);let oe=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ue=0;ue<W;ue++){let Ve=k.getCamera(ue);if(z.isPointLight){let $=k.camera,fe=k.matrix,ve=z.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),Jl.setFromMatrixPosition(z.matrixWorld),$.position.copy(Jl),Up.copy($.position),Up.add($w[ue]),$.up.copy(jw[ue]),$.lookAt(Up),$.updateMatrixWorld(),fe.makeTranslation(-Jl.x,-Jl.y,-Jl.z),T1.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(T1,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(k.map),n.clear());let $=k.getViewport(ue);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),T.viewport(o)}i=k.getFrustum(ue),_(y,b,Ve,z,oe,this.type)}k.isPointLightShadow!==!0&&this.type===_a&&v(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(N,L,E)};function v(w,y){let b=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jn(s.x,s.y,{format:Sr,type:Wi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,d,x,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,g,x,null)}function S(w,y,b,N){let L=null,E=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)L=E;else if(L=b.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let T=L.uuid,M=y.uuid,I=h[T];I===void 0&&(I={},h[T]=I);let U=I[M];U===void 0&&(U=L.clone(),I[M]=U,y.addEventListener("dispose",R)),L=U}if(L.visible=y.visible,L.wireframe=y.wireframe,N===_a?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:f[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let T=n.properties.get(L);T.light=b}return L}function _(w,y,b,N,L,E){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===_a)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),U=w.material;if(Array.isArray(U)){let z=I.groups;for(let k=0,H=z.length;k<H;k++){let B=z[k],W=U[B.materialIndex];if(W&&W.visible){let oe=S(w,W,N,E);w.onBeforeShadow(n,w,y,b,I,oe,B),n.renderBufferDirect(b,null,I,oe,w,B),w.onAfterShadow(n,w,y,b,I,oe,B)}}}else if(U.visible){let z=S(w,U,N,E);w.onBeforeShadow(n,w,y,b,I,z,null),n.renderBufferDirect(b,null,I,z,w,null),w.onAfterShadow(n,w,y,b,I,z,null)}}let M=w.children;for(let I=0,U=M.length;I<U;I++)_(M[I],y,b,N,L,E)}function R(w){w.target.removeEventListener("dispose",R);for(let b in h){let N=h[b],L=w.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function eT(n,e){function t(){let O=!1,te=new Tt,ae=null,me=new Tt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!O&&(n.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Ee,$e,le,st){st===!0&&(Te*=le,Ee*=le,$e*=le),te.set(Te,Ee,$e,le),me.equals(te)===!1&&(n.clearColor(Te,Ee,$e,le),me.copy(te))},reset:function(){O=!1,ae=null,me.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,ae=null,me=null,Te=null;return{setReversed:function(Ee){if(te!==Ee){let $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),te=Ee;let le=Te;Te=null,this.setClear(le)}},getReversed:function(){return te},setTest:function(Ee){Ee?j(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!O&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(te&&(Ee=$x[Ee]),me!==Ee){switch(Ee){case Uh:n.depthFunc(n.NEVER);break;case Oh:n.depthFunc(n.ALWAYS);break;case zh:n.depthFunc(n.LESS);break;case ra:n.depthFunc(n.LEQUAL);break;case Fh:n.depthFunc(n.EQUAL);break;case Bh:n.depthFunc(n.GEQUAL);break;case Gh:n.depthFunc(n.GREATER);break;case Hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,te&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){O=!1,ae=null,me=null,Te=null,te=!1}}}function s(){let O=!1,te=null,ae=null,me=null,Te=null,Ee=null,$e=null,le=null,st=null;return{setTest:function(He){O||(He?j(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(He){te!==He&&!O&&(n.stencilMask(He),te=He)},setFunc:function(He,Re,ot){(ae!==He||me!==Re||Te!==ot)&&(n.stencilFunc(He,Re,ot),ae=He,me=Re,Te=ot)},setOp:function(He,Re,ot){(Ee!==He||$e!==Re||le!==ot)&&(n.stencilOp(He,Re,ot),Ee=He,$e=Re,le=ot)},setLocked:function(He){O=He},setClear:function(He){st!==He&&(n.clearStencil(He),st=He)},reset:function(){O=!1,te=null,ae=null,me=null,Te=null,Ee=null,$e=null,le=null,st=null}}}let r=new t,o=new i,a=new s,c={},h=new WeakMap,u={},f={},d={},g=new WeakMap,l=[],x=null,m=!1,p=null,v=null,S=null,_=null,R=null,w=null,y=null,b=new Ye(0,0,0),N=0,L=!1,E=null,T=null,M=null,I=null,U=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=H>=2);let W=null,oe={},ue=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),$=new Tt().fromArray(ue),fe=new Tt().fromArray(Ve);function ve(O,te,ae,me){let Te=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(O,Ee),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(te+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ee}let Y={};Y[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(ra),Xe(!1),jt(rp),j(n.CULL_FACE),Be(fo);function j(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function be(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ke(O,te){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===te&&d[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),d[n.DRAW_FRAMEBUFFER]=te,d[n.READ_FRAMEBUFFER]=te,!0):d[O]===te?!1:(n.bindFramebuffer(O,te),d[O]=te,!0)}function K(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function he(O,te){let ae=l,me=!1;if(O){ae=g.get(te),ae===void 0&&(ae=[],g.set(te,ae));let Te=O.textures;if(ae.length!==Te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,$e=Te.length;Ee<$e;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=Te.length,me=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,me=!0);me&&n.drawBuffers(ae)}function Ae(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let ce={[po]:n.FUNC_ADD,[_x]:n.FUNC_SUBTRACT,[bx]:n.FUNC_REVERSE_SUBTRACT};ce[Sx]=n.MIN,ce[Mx]=n.MAX;let Ce={[wx]:n.ZERO,[Tx]:n.ONE,[Ax]:n.SRC_COLOR,[lp]:n.SRC_ALPHA,[Lx]:n.SRC_ALPHA_SATURATE,[Ix]:n.DST_COLOR,[Rx]:n.DST_ALPHA,[Ex]:n.ONE_MINUS_SRC_COLOR,[cp]:n.ONE_MINUS_SRC_ALPHA,[Px]:n.ONE_MINUS_DST_COLOR,[Cx]:n.ONE_MINUS_DST_ALPHA,[Dx]:n.CONSTANT_COLOR,[Nx]:n.ONE_MINUS_CONSTANT_COLOR,[kx]:n.CONSTANT_ALPHA,[Ux]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(O,te,ae,me,Te,Ee,$e,le,st,He){if(O===fo){m===!0&&(be(n.BLEND),m=!1);return}if(m===!1&&(j(n.BLEND),m=!0),O!==vx){if(O!==p||He!==L){if((v!==po||R!==po)&&(n.blendEquation(n.FUNC_ADD),v=po,R=po),He)switch(O){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gt:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",O);break}else switch(O){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case op:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",O);break}S=null,_=null,w=null,y=null,b.set(0,0,0),N=0,p=O,L=He}return}Te=Te||te,Ee=Ee||ae,$e=$e||me,(te!==v||Te!==R)&&(n.blendEquationSeparate(ce[te],ce[Te]),v=te,R=Te),(ae!==S||me!==_||Ee!==w||$e!==y)&&(n.blendFuncSeparate(Ce[ae],Ce[me],Ce[Ee],Ce[$e]),S=ae,_=me,w=Ee,y=$e),(le.equals(b)===!1||st!==N)&&(n.blendColor(le.r,le.g,le.b,st),b.copy(le),N=st),p=O,L=!1}function rt(O,te){O.side===Kt?be(n.CULL_FACE):j(n.CULL_FACE);let ae=O.side===$n;te&&(ae=!ae),Xe(ae),O.blending===ba&&O.transparent===!1?Be(fo):Be(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;a.setTest(me),me&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),En(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(O){E!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),E=O)}function jt(O){O!==gx?(j(n.CULL_FACE),O!==T&&(O===rp?n.cullFace(n.BACK):O===xx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),T=O}function sn(O){O!==M&&(k&&n.lineWidth(O),M=O)}function En(O,te,ae){O?(j(n.POLYGON_OFFSET_FILL),(I!==te||U!==ae)&&(I=te,U=ae,o.getReversed()&&(te=-te,ae=-ae),n.polygonOffset(te,ae))):be(n.POLYGON_OFFSET_FILL)}function ii(O){O?j(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Z(O){O===void 0&&(O=n.TEXTURE0+z-1),W!==O&&(n.activeTexture(O),W=O)}function D(O,te,ae){ae===void 0&&(W===null?ae=n.TEXTURE0+z-1:ae=W);let me=oe[ae];me===void 0&&(me={type:void 0,texture:void 0},oe[ae]=me),(me.type!==O||me.texture!==te)&&(W!==ae&&(n.activeTexture(ae),W=ae),n.bindTexture(O,te||Y[O]),me.type=O,me.texture=te)}function xe(){let O=oe[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function ne(){try{n.texSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function P(){try{n.texStorage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function A(){try{n.texStorage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function V(){try{n.texImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function re(){try{n.texImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function ie(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function pe(O,te){f[O]!==te&&(n.pixelStorei(O,te),f[O]=te)}function se(O){$.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Q(O){fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function ee(O,te){let ae=h.get(te);ae===void 0&&(ae=new WeakMap,h.set(te,ae));let me=ae.get(O);me===void 0&&(me=n.getUniformBlockIndex(te,O.name),n.uniformBlockBinding(te,me,me),ae.set(O,me))}function ye(O,te,ae){let Te=h.get(te).get(O);c[Te]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ae),c[Te]=ae)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},W=null,oe={},d={},c={},g=new WeakMap,l=[],x=null,m=!1,p=null,v=null,S=null,_=null,R=null,w=null,y=null,b=new Ye(0,0,0),N=0,L=!1,E=null,T=null,M=null,I=null,U=null,$.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:be,bindFramebuffer:ke,getBoundFramebuffer:K,drawBuffers:he,useProgram:Ae,setBlending:Be,setMaterial:rt,setFlipSided:Xe,setCullFace:jt,setLineWidth:sn,setPolygonOffset:En,setScissorTest:ii,activeTexture:Z,bindTexture:D,unbindTexture:xe,compressedTexImage2D:_e,compressedTexImage3D:we,texImage2D:V,texImage3D:re,pixelStorei:pe,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ye,texStorage2D:P,texStorage3D:A,texSubImage2D:ne,texSubImage3D:Ze,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ue,scissor:se,viewport:Q,reset:Oe}}function tT(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new We,u=new WeakMap,f=new Set,d,g=new WeakMap,l=new Set,x=new FinalizationRegistry(P=>l.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return m?new OffscreenCanvas(P,A):aa("canvas")}function v(P,A,V){let re=1,ie=Ue(P);if((ie.width>V||ie.height>V)&&(re=V/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pe=Math.floor(re*ie.width),se=Math.floor(re*ie.height);d===void 0&&(d=p(pe,se));let Q=A?p(pe,se):d;return Q.width=pe,Q.height=se,Q.getContext("2d").drawImage(P,0,0,pe,se),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+se+")."),Q}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,A,V,re,ie,pe=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let se;re&&(se=e.get("EXT_texture_norm16"),se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&se&&(Q=se.R16_EXT),V===n.SHORT&&se&&(Q=se.R16_SNORM_EXT)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),A===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&se&&(Q=se.RG16_EXT),V===n.SHORT&&se&&(Q=se.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_SHORT&&se&&(Q=se.RGB16_EXT),V===n.SHORT&&se&&(Q=se.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),A===n.RGBA){let ee=pe?vl:pt.getTransfer(ie);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=ee===Ct?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&se&&(Q=se.RGBA16_EXT),V===n.SHORT&&se&&(Q=se.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,A){let V;return P?A===null||A===Vi||A===mo?V=n.DEPTH24_STENCIL8:A===li?V=n.DEPTH32F_STENCIL8:A===Sa&&(V=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===mo?V=n.DEPTH_COMPONENT24:A===li?V=n.DEPTH_COMPONENT32F:A===Sa&&(V=n.DEPTH_COMPONENT16),V}function b(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pt&&P.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function N(P){let A=new WeakRef(P);i.get(P).__ref=A,l.add(A),x.register(P,A,A)}function L(P){let A=i.get(P).__ref;A!==void 0&&(l.delete(A),x.unregister(A))}function E(P){M(P.target)}function T(P){I(P.target)}function M(P){P.removeEventListener("dispose",E),L(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function I(P){P.removeEventListener("dispose",T),L(P),H(P)}function U(){for(let P of l){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):M(A))}l.clear(),f.clear()}function z(P){let A=i.get(P);if(A.__webglInit===void 0)return;let V=P.source,re=g.get(V);if(re){let ie=re[A.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(P),Object.keys(re).length===0&&g.delete(V)}i.remove(P)}function k(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let V=P.source,re=g.get(V);delete re[A.__cacheKey],o.memory.textures--}function H(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&M(V),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let pe=0;pe<A.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)n.deleteFramebuffer(A.__webglFramebuffer[ie]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let re=P.textures;for(let ie=0,pe=re.length;ie<pe;ie++){let se=i.get(re[ie]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(P)}let B=0;function W(){B=0}function oe(){return B}function ue(P){B=P}function Ve(){let P=B;return P>=s.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function $(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function fe(P,A){let V=i.get(P);if(P.isVideoTexture&&Ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let re=P.image;if(re===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(V,P,A);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function ve(P,A){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Be(V,P,A);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Be(V,P,A);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function j(P,A){let V=i.get(P);if(P.version>0&&V.__version!==P.version){rt(V,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}let be={[Us]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Vh]:n.MIRRORED_REPEAT},ke={[Pt]:n.NEAREST,[fu]:n.NEAREST_MIPMAP_NEAREST,[yp]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Fx]:n.LINEAR_MIPMAP_NEAREST,[Gs]:n.LINEAR_MIPMAP_LINEAR},K={[Vx]:n.NEVER,[Rp]:n.ALWAYS,[Wx]:n.LESS,[Ap]:n.LEQUAL,[Xx]:n.EQUAL,[Ep]:n.GEQUAL,[qx]:n.GREATER,[Yx]:n.NOTEQUAL};function he(P,A){let V=A.magFilter,re=A.minFilter;if(A.type===li&&A.format!==hs&&A.format!==xs&&e.has("OES_texture_float_linear")===!1&&((V!==Pt||re!==Pt&&re!==fu)&&cs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pt,re=re!==Pt&&re!==gn&&A.mipmaps.length>0?fu:Pt),n.texParameteri(P,n.TEXTURE_WRAP_S,be[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,be[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,be[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ke[V]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ke[re]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==yp&&A.minFilter!==Gs||A.type===li&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(P,A){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E),N(A));let re=A.source,ie=g.get(re);ie===void 0&&(ie={},g.set(re,ie));let pe=$(A);if(pe!==P.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[pe].usedTimes++;let se=ie[P.__cacheKey];se!==void 0&&(ie[P.__cacheKey].usedTimes--,se.usedTimes===0&&k(A)),P.__cacheKey=pe,P.__webglTexture=ie[pe].texture}return V}function ce(P,A,V){return Math.floor(Math.floor(P/V)/A)}function Ce(P,A,V,re){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,re,A.data);else{pe.sort((Oe,O)=>Oe.start-O.start);let se=0;for(let Oe=1;Oe<pe.length;Oe++){let O=pe[se],te=pe[Oe],ae=O.start+O.count,me=ce(te.start,A.width,4),Te=ce(O.start,A.width,4);te.start<=ae+1&&me===Te&&ce(te.start+te.count-1,A.width,4)===me?O.count=Math.max(O.count,te.start+te.count-O.start):(++se,pe[se]=te)}pe.length=se+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Oe=0,O=pe.length;Oe<O;Oe++){let te=pe[Oe],ae=Math.floor(te.start/4),me=Math.ceil(te.count/4),Te=ae%A.width,Ee=Math.floor(ae/A.width),$e=me,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Te,Ee,$e,le,V,re,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Be(P,A,V){let re=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=n.TEXTURE_3D);let ie=Ae(P,A),pe=A.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+V);let se=i.get(pe);if(pe.version!==se.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let le=pt.getPrimaries(pt.workingColorSpace),st=A.colorSpace===Hs?null:pt.getPrimaries(A.colorSpace),He=A.colorSpace===Hs||le===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ee=v(A.image,!1,s.maxTextureSize);ee=Le(A,ee);let ye=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),O=w(A.internalFormat,ye,Oe,A.normalized,A.colorSpace,A.isVideoTexture);he(re,A);let te,ae=A.mipmaps,me=A.isVideoTexture!==!0,Te=se.__version===void 0||ie===!0,Ee=pe.dataReady,$e=b(A,ee);if(A.isDepthTexture)O=y(A.format===xs,A.type),Te&&(me?t.texStorage2D(n.TEXTURE_2D,1,O,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,O,ee.width,ee.height,0,ye,Oe,null));else if(A.isDataTexture)if(ae.length>0){me&&Te&&t.texStorage2D(n.TEXTURE_2D,$e,O,ae[0].width,ae[0].height);for(let le=0,st=ae.length;le<st;le++)te=ae[le],me?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ye,Oe,te.data):t.texImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,ye,Oe,te.data);A.generateMipmaps=!1}else me?(Te&&t.texStorage2D(n.TEXTURE_2D,$e,O,ee.width,ee.height),Ee&&Ce(A,ee,ye,Oe)):t.texImage2D(n.TEXTURE_2D,0,O,ee.width,ee.height,0,ye,Oe,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,O,ae[0].width,ae[0].height,ee.depth);for(let le=0,st=ae.length;le<st;le++)if(te=ae[le],A.format!==Xi)if(ye!==null)if(me){if(Ee)if(A.layerUpdates.size>0){let He=Np(te.width,te.height,A.format,A.type);for(let Re of A.layerUpdates){let ot=te.data.subarray(Re*He/te.data.BYTES_PER_ELEMENT,(Re+1)*He/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Re,te.width,te.height,1,ye,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ee.depth,ye,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,O,te.width,te.height,ee.depth,0,te.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ee.depth,ye,Oe,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,O,te.width,te.height,ee.depth,0,ye,Oe,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{me&&Te&&t.texStorage2D(n.TEXTURE_2D,$e,O,ae[0].width,ae[0].height);for(let le=0,st=ae.length;le<st;le++)te=ae[le],A.format!==Xi?ye!==null?me?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,te.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,ye,Oe,te.data):t.texImage2D(n.TEXTURE_2D,le,O,te.width,te.height,0,ye,Oe,te.data)}else if(A.isDataArrayTexture)if(me){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,O,ee.width,ee.height,ee.depth),Ee)if(A.layerUpdates.size>0){let le=Np(ee.width,ee.height,A.format,A.type);for(let st of A.layerUpdates){let He=ee.data.subarray(st*le/ee.data.BYTES_PER_ELEMENT,(st+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ee.width,ee.height,1,ye,Oe,He)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ye,Oe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ee.width,ee.height,ee.depth,0,ye,Oe,ee.data);else if(A.isData3DTexture)me?(Te&&t.texStorage3D(n.TEXTURE_3D,$e,O,ee.width,ee.height,ee.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ye,Oe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,O,ee.width,ee.height,ee.depth,0,ye,Oe,ee.data);else if(A.isFramebufferTexture){if(Te)if(me)t.texStorage2D(n.TEXTURE_2D,$e,O,ee.width,ee.height);else{let le=ee.width,st=ee.height;for(let He=0;He<$e;He++)t.texImage2D(n.TEXTURE_2D,He,O,le,st,0,ye,Oe,null),le>>=1,st>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),f.add(A),le.onpaint=ot=>{let cn=ot.changedElements;for(let ki of f)cn.includes(ki.image)&&(ki.needsUpdate=!0)},le.requestPaint();return}let st;try{st=le.getElementImageDefaultSize(ee)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;le.requestPaint();return}let He=Math.ceil(st.width),Re=Math.ceil(st.height);if(He===0||Re===0)return;(Te||P.__width!==He||P.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,He,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=He,P.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:He,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(me&&Te){let le=Ue(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,O,le.width,le.height)}for(let le=0,st=ae.length;le<st;le++)te=ae[le],me?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye,Oe,te):t.texImage2D(n.TEXTURE_2D,le,O,ye,Oe,te);A.generateMipmaps=!1}else if(me){if(Te){let le=Ue(ee);t.texStorage2D(n.TEXTURE_2D,$e,O,le.width,le.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Oe,ee)}else t.texImage2D(n.TEXTURE_2D,0,O,ye,Oe,ee);S(A)&&A.mipmapsAutoUpdate===!0&&_(re),se.__version=pe.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function rt(P,A,V){if(A.image.length!==6)return;let re=Ae(P,A),ie=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let pe=i.get(ie);if(ie.version!==pe.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let se=pt.getPrimaries(pt.workingColorSpace),Q=A.colorSpace===Hs?null:pt.getPrimaries(A.colorSpace),ee=A.colorSpace===Hs||se===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Oe=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Re=0;Re<6;Re++)!ye&&!Oe?O[Re]=v(A.image[Re],!0,s.maxCubemapSize):O[Re]=Oe?A.image[Re].image:A.image[Re],O[Re]=Le(A,O[Re]);let te=O[0],ae=r.convert(A.format,A.colorSpace),me=r.convert(A.type),Te=w(A.internalFormat,ae,me,A.normalized,A.colorSpace),Ee=A.isVideoTexture!==!0,$e=pe.__version===void 0||re===!0,le=ie.dataReady,st=b(A,te);he(n.TEXTURE_CUBE_MAP,A);let He;if(A.isDepthTexture){if(Te=y(A.format===xs,A.type),$e)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,te.width,te.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,te.width,te.height,0,ae,me,null)}else if(ye){Ee&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Te,te.width,te.height);for(let Re=0;Re<6;Re++){He=O[Re].mipmaps;for(let ot=0;ot<He.length;ot++){let cn=He[ot];A.format!==Xi?ae!==null?Ee?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot,0,0,cn.width,cn.height,ae,cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot,Te,cn.width,cn.height,0,cn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot,0,0,cn.width,cn.height,ae,me,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot,Te,cn.width,cn.height,0,ae,me,cn.data)}}}else{if(He=A.mipmaps,Ee&&$e){He.length>0&&st++;let Re=Ue(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Oe){Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,O[Re].width,O[Re].height,ae,me,O[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,O[Re].width,O[Re].height,0,ae,me,O[Re].data);for(let ot=0;ot<He.length;ot++){let ki=He[ot].image[Re].image;Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot+1,0,0,ki.width,ki.height,ae,me,ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot+1,Te,ki.width,ki.height,0,ae,me,ki.data)}}else{Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae,me,O[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ae,me,O[Re]);for(let ot=0;ot<He.length;ot++){let cn=He[ot];Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot+1,0,0,ae,me,cn.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ot+1,Te,ae,me,cn.image[Re])}}}S(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Xe(P,A,V,re,ie,pe){let se=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ee=w(V.internalFormat,se,Q,V.normalized,V.colorSpace),ye=i.get(A),Oe=i.get(V);if(Oe.__renderTarget=A,!ye.__hasExternalTextures){let O=Math.max(1,A.width>>pe),te=Math.max(1,A.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,ee,O,te,A.depth,0,se,Q,null):t.texImage2D(ie,pe,ee,O,te,0,se,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ne(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,Oe.__webglTexture,0,we(A)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,Oe.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(P,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let re=A.depthTexture,ie=re&&re.isDepthTexture?re.type:null,pe=y(A.stencilBuffer,ie),se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ne(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),pe,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),pe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,P)}else{let re=A.textures;for(let ie=0;ie<re.length;ie++){let pe=re[ie],se=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),ee=w(pe.internalFormat,se,Q,pe.normalized,pe.colorSpace);ne(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),ee,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),ee,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ee,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function sn(P,A,V){let re=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(A.depthTexture);ie.__renderTarget=A;let pe=re?A.depthTexture.image[0]:A.depthTexture.image;(!ie.__webglTexture||pe.width!==A.width||pe.height!==A.height)&&(pe.width=A.width,pe.height=A.height,A.depthTexture.needsUpdate=!0),re?j(A.depthTexture,0):fe(A.depthTexture,0);let se=ie.__webglTexture,Q=we(A),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ye=A.depthTexture.format===xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===hs)ne(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ee,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ee,se,0);else if(A.depthTexture.format===xs)ne(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ee,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ee,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(P){let A=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let ie=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),A.__depthDisposeCallback=ie}A.__boundDepthTexture=re}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)sn(A.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?sn(A.__webglFramebuffer[0],P,0):sn(A.__webglFramebuffer,P,0);else if(V){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=n.createRenderbuffer(),jt(A.__webglDepthbuffer[re],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),jt(A.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(P,A,V){let re=i.get(P);A!==void 0&&Xe(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&En(P)}function Z(P){let A=P.texture,V=i.get(P),re=i.get(A);P.addEventListener("dispose",T),N(P);let ie=P.textures,pe=P.isWebGLCubeRenderTarget===!0,se=ie.length>1;if(se||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=A.version,o.memory.textures++),pe){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ee=0;ee<A.mipmaps.length;ee++)V.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(se)for(let Q=0,ee=ie.length;Q<ee;Q++){let ye=i.get(ie[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ne(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ye=r.convert(ee.format,ee.colorSpace),Oe=r.convert(ee.type),O=w(ee.internalFormat,ye,Oe,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),te=we(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,O,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),he(n.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)Xe(V.__webglFramebuffer[Q][ee],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Xe(V.__webglFramebuffer[Q],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(se){for(let Q=0,ee=ie.length;Q<ee;Q++){let ye=ie[Q],Oe=i.get(ye),O=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),he(O,ye),Xe(V.__webglFramebuffer,P,ye,n.COLOR_ATTACHMENT0+Q,O,0),S(ye)&&_(O)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),he(Q,A),A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)Xe(V.__webglFramebuffer[ee],P,A,n.COLOR_ATTACHMENT0,Q,ee);else Xe(V.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,Q,0);S(A)?_(Q):A.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&En(P)}function D(P){let A=P.textures;for(let V=0,re=A.length;V<re;V++){let ie=A[V];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let pe=R(P),se=i.get(ie).__webglTexture;t.bindTexture(pe,se),_(pe),t.unbindTexture()}}}let xe=[];function _e(P){if(P.samples>0){if(ne(P)===!1){let A=P.textures,V=P.width,re=P.height,ie=n.COLOR_BUFFER_BIT,pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(P),Q=A.length>1;if(Q)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);let Oe=i.get(A[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,V,re,0,0,V,re,ie,n.NEAREST),c===!0&&(xe.length=0,xe.push(n.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xe.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);let Oe=i.get(A[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function ne(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Le(P,A){let V=P.colorSpace,re=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==yl&&V!==Hs&&(pt.getTransfer(V)===Ct?(re!==Xi||ie!==ai)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",V)),A}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Ve,this.resetTextureUnits=W,this.getTextureUnits=oe,this.setTextureUnits=ue,this.setTexture2D=fe,this.setTexture2DArray=ve,this.setTexture3D=Y,this.setTextureCube=j,this.rebindTextures=ii,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=ne,this.dispose=U}function nT(n,e){function t(i,s=Hs){let r,o=pt.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vp)return n.BYTE;if(i===_p)return n.SHORT;if(i===Sa)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Mp)return n.ALPHA;if(i===wp)return n.RGB;if(i===Xi)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===Tp)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===Sr)return n.RG;if(i===xu)return n.RG_INTEGER;if(i===yu)return n.RGBA_INTEGER;if(i===Hl||i===Vl||i===Wl||i===Xl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vu||i===_u||i===bu||i===Su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mu||i===wu||i===Tu||i===Au||i===Eu||i===ql||i===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mu||i===wu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Au)return r.COMPRESSED_R11_EAC;if(i===Eu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ql)return r.COMPRESSED_RG11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cu||i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===ku||i===Uu||i===Ou||i===zu||i===Fu||i===Bu||i===Gu||i===Hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Iu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Du)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ku)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ou)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vu||i===Wu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vu)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===Yu||i===Yl||i===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sT=`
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

}`,Wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ci({vertexShader:iT,fragmentShader:sT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xp=class extends us{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,g=null,l=null,x=typeof XRWebGLBinding<"u",m=new Wp,p={},v=t.getContextAttributes(),S=null,_=null,R=[],w=[],y=new We,b=null,N=null,L=new wn;L.viewport=new Tt;let E=new wn;E.viewport=new Tt;let T=[L,E],M=new uu,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=R[$];return fe===void 0&&(fe=new ca,R[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=R[$];return fe===void 0&&(fe=new ca,R[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=R[$];return fe===void 0&&(fe=new ca,R[$]=fe),fe.getHandSpace()};function z($){let fe=w.indexOf($.inputSource);if(fe===-1)return;let ve=R[fe];ve!==void 0&&(ve.update($.inputSource,$.frame,h||o),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let $=0;$<R.length;$++){let fe=w[$];fe!==null&&(w[$]=null,R[$].disconnect(fe))}I=null,U=null,m.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(S),g=null,d=null,f=null,s=null,_=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Y=null,j=null;v.depth&&(j=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?xs:hs,Y=v.stencil?mo:Vi);let be={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Jn(d.textureWidth,d.textureHeight,{format:Xi,type:ai,depthTexture:new zs(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Jn(g.framebufferWidth,g.framebufferHeight,{format:Xi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let fe=0;fe<$.removed.length;fe++){let ve=$.removed[fe],Y=w.indexOf(ve);Y>=0&&(w[Y]=null,R[Y].disconnect(ve))}for(let fe=0;fe<$.added.length;fe++){let ve=$.added[fe],Y=w.indexOf(ve);if(Y===-1){for(let be=0;be<R.length;be++)if(be>=w.length){w.push(ve),Y=be;break}else if(w[be]===null){w[be]=ve,Y=be;break}if(Y===-1)break}let j=R[Y];j&&j.connect(ve)}}function B($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let fe=$.near,ve=$.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),M.near=E.near=L.near=fe,M.far=E.far=L.far=ve,(I!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,U=M.far),M.layers.mask=$.layers.mask|6,L.layers.mask=M.layers.mask&-5,E.layers.mask=M.layers.mask&-3;let Y=$.parent,j=M.cameras;B(M,Y);for(let be=0;be<j.length;be++)B(j[be],Y);M.projectionMatrix.copy(L.projectionMatrix),M.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),W($,M,Y)};function W($,fe,ve){ve===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Xh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)},this.getCameraTexture=function($){return p[$]};let oe=null;function ue($,fe){if(u=fe.getViewerPose(h||o),l=fe,u!==null){let ve=u.views;g!==null&&(e.setRenderTargetFramebuffer(_,g.framebuffer),e.setRenderTarget(_));let Y=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,Y=!0);for(let K=0;K<ve.length;K++){let he=ve[K],Ae=null;if(g!==null)Ae=g.getViewport(he);else{let Ce=f.getViewSubImage(d,he);Ae=Ce.viewport,K===0&&(e.setRenderTargetTextures(_,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(_))}let ce=T[K];ce===void 0&&(ce=new wn,ce.layers.enable(K),ce.viewport=new Tt,T[K]=ce),ce.matrix.fromArray(he.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(he.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),K===0&&(M.matrix.copy(ce.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Y===!0&&M.cameras.push(ce)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let K=f.getDepthInformation(ve[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let K=0;K<ve.length;K++){let he=ve[K].camera;if(he){let Ae=p[he];Ae||(Ae=new El,p[he]=Ae);let ce=f.getCameraImage(he);Ae.sourceTexture=ce}}}}for(let ve=0;ve<R.length;ve++){let Y=w[ve],j=R[ve];Y!==null&&j!==void 0&&j.update(Y,fe,h||o)}oe&&oe($,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),l=null}let Ve=new A1;Ve.setAnimationLoop(ue),this.setAnimationLoop=function($){oe=$},this.dispose=function(){}}},rT=new qt,U1=new nt;U1.set(-1,0,0,0,1,0,0,0,1);function oT(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Pp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&g(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),l(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,S):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(rT.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(U1),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function l(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aT(n,e,t,i){let s={},r={};function o(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,S){let _=s[v.id];_===void 0&&(l(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(v,R);let w=e.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function c(v){let S=n.createBuffer(),_=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(v){let S=s[v.id],_=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,y=_.length;w<y;w++){let b=_[w];if(Array.isArray(b))for(let N=0,L=b.length;N<L;N++)u(b[N],w,N,R);else u(b,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,_,R){if(d(v,S,_,R)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let N=0;N<y.length;N++){let L=y[N],E=x(L,!0);f(L,v.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,R){let w=v.value,y=S+"_"+_;if(Array.isArray(w)){R[y]===void 0&&(R[y]=[]);let b=R[y],N=!1;for(let L=0;L<w.length;L++)g(w[L],b,L)===!0&&(N=!0);return N}return g(w,R,y)}function g(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let R=S[_];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function l(v){let S=v.uniforms,_=0,R=16;for(let y=0,b=S.length;y<b;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let L=0,E=N.length;L<E;L++){let T=N[L],M=Array.isArray(T.value)?T.value:[T.value],I=Array.isArray(S[y])||Array.isArray(T.value),U=_;for(let k=0,H=M.length;k<H;k++){let B=M[k],W=x(B,I),oe=_%R,ue=oe%W.boundary,Ve=oe+ue;_+=ue,Ve!==0&&R-Ve<W.storage&&(_+=R-Ve),k===0&&(U=_),_+=W.storage}let z=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new z((_-U)/Float32Array.BYTES_PER_ELEMENT),T.__offset=U}}let w=_%R;return w>0&&(_+=R-w),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var lT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function cT(){return ys===null&&(ys=new Kh(lT,16,16,Sr,Wi),ys.name="DFG_LUT",ys.minFilter=gn,ys.magFilter=gn,ys.wrapS=ls,ys.wrapT=ls,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var nf=class{constructor(e={}){let{canvas:t=Zx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=ai}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;let x=g,m=new Set([yu,xu,gu]),p=new Set([ai,Vi,Sa,mo,pu,mu]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,y=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,E=!1,T=null,M=null,I=null,U=null;this._outputColorSpace=Cn;let z=0,k=0,H=null,B=-1,W=null,oe=new Tt,ue=new Tt,Ve=null,$=new Ye(0),fe=0,ve=t.width,Y=t.height,j=1,be=null,ke=null,K=new Tt(0,0,ve,Y),he=new Tt(0,0,ve,Y),Ae=!1,ce=new pr,Ce=new $h,Be=!1,rt=!1,Xe=new qt,jt=new G,sn=new Tt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Z(){return H===null?j:1}let D=i;function xe(C,F){return t.getContext(C,F)}let _e,we,ne,Ze,Le,Ue,P,A,V,re,ie,pe,se,Q,ee,ye,Oe,O,te,ae,me,Te,Ee;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),D===null){let F="webgl2";if(D=xe(F,C),D===null)throw xe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(C){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ke("WebGLRenderer: "+C.message),C}function $e(){_e=new _2(D),_e.init(),me=new nT(D,_e),we=new c2(D,_e,e,me),ne=new eT(D,_e),we.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),M=D.createFramebuffer(),I=D.createFramebuffer(),U=D.createFramebuffer(),Ze=new M2(D),Le=new Bw,Ue=new tT(D,_e,ne,Le,we,me,Ze),P=new v2(L),A=new Sb(D),Te=new a2(D,A),V=new b2(D,A,Ze,Te),re=new T2(D,V,A,Te,Ze),O=new w2(D,we,Ue),ee=new h2(Le),ie=new Fw(L,P,_e,we,Te,ee),pe=new oT(L,Le),se=new Hw,Q=new Zw(_e),Oe=new o2(L,P,ne,re,l,c),ye=new Qw(L,re,we),Ee=new aT(D,Ze,we,ne),te=new l2(D,_e,Ze),ae=new S2(D,_e,Ze),Ze.programs=ie.programs,L.capabilities=we,L.extensions=_e,L.properties=Le,L.renderLists=se,L.shadowMap=ye,L.state=ne,L.info=Ze}x!==ai&&(N=new E2(x,t.width,t.height,a,s,r));let le=new Xp(L,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C===void 0||C===j||(j=C,this.setSize(ve,Y,!1))},this.getSize=function(C){return C.set(ve,Y)},this.setSize=function(C,F,J=!0){if(le.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=C,Y=F,t.width=Math.floor(C*j),t.height=Math.floor(F*j),J===!0&&(t.style.width=C+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(ve*j,Y*j).floor()},this.setDrawingBufferSize=function(C,F,J){ve=C,Y=F,j=J,t.width=Math.floor(C*J),t.height=Math.floor(F*J),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,F)},this.setEffects=function(C){if(x===ai){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let F=0;F<C.length;F++)if(C[F].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(oe)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,F,J,X){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,F,J,X),ne.viewport(oe.copy(K).multiplyScalar(Z()).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,F,J,X){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,F,J,X),ne.scissor(ue.copy(he).multiplyScalar(Z()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(C){ne.setScissorTest(Ae=C)},this.setOpaqueSort=function(C){be=C},this.setTransparentSort=function(C){ke=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,J=!0){let X=0;if(C){let q=!1;if(H!==null){let Se=H.texture.format;q=m.has(Se)}if(q){let Se=H.texture.type,ze=p.has(Se),Me=Oe.getClearColor(),De=Oe.getClearAlpha(),qe=Me.r,Qe=Me.g,dt=Me.b;ze?(v[0]=qe,v[1]=Qe,v[2]=dt,v[3]=De,D.clearBufferuiv(D.COLOR,0,v)):(S[0]=qe,S[1]=Qe,S[2]=dt,S[3]=De,D.clearBufferiv(D.COLOR,0,S))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),N!==null&&N.dispose(),Oe.dispose(),se.dispose(),Q.dispose(),Ue.dispose(),Le.dispose(),P.dispose(),re.dispose(),V.dispose(),Te.dispose(),Ee.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Bm),le.removeEventListener("sessionend",Gm),Dr.stop()};function st(C){C.preventDefault(),_l("WebGLRenderer: Context Lost."),E=!0}function He(){_l("WebGLRenderer: Context Restored."),E=!1;let C=Ze.autoReset,F=ye.enabled,J=ye.autoUpdate,X=ye.needsUpdate,q=ye.type;$e(),Ze.autoReset=C,ye.enabled=F,ye.autoUpdate=J,ye.needsUpdate=X,ye.type=q}function Re(C){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){let F=C.target;F.removeEventListener("dispose",ot),cn(F)}function cn(C){ki(C),Le.remove(C)}function ki(C){let F=Le.get(C).programs;F!==void 0&&(F.forEach(function(J){ie.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,J,X,q,Se){F===null&&(F=En);let ze=q.isMesh&&q.matrixWorld.determinantAffine()<0,Me=fv(C,F,J,X,q);ne.setMaterial(X,ze);let De=J.index,qe=1;if(X.wireframe===!0){if(De=V.getWireframeAttribute(J),De===void 0)return;qe=2}let Qe=J.drawRange,dt=J.attributes.position,Ge=Qe.start*qe,ht=(Qe.start+Qe.count)*qe;Se!==null&&(Ge=Math.max(Ge,Se.start*qe),ht=Math.min(ht,(Se.start+Se.count)*qe)),De!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,De.count)):dt!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,dt.count));let en=ht-Ge;if(en<0||en===1/0)return;Te.setup(q,X,Me,J,De);let Bt,Ot=te;if(De!==null&&(Bt=A.get(De),Ot=ae,Ot.setIndex(Bt)),q.isMesh)X.wireframe===!0?(ne.setLineWidth(X.wireframeLinewidth*Z()),Ot.setMode(D.LINES)):Ot.setMode(D.TRIANGLES);else if(q.isLine){let kn=X.linewidth;kn===void 0&&(kn=1),ne.setLineWidth(kn*Z()),q.isLineSegments?Ot.setMode(D.LINES):q.isLineLoop?Ot.setMode(D.LINE_LOOP):Ot.setMode(D.LINE_STRIP)}else q.isPoints?Ot.setMode(D.POINTS):q.isSprite&&Ot.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kn=q._multiDrawStarts,Fe=q._multiDrawCounts,Xn=q._multiDrawCount,wt=De?A.get(De).bytesPerElement:1,Nr=Le.get(X).currentProgram.getUniforms();for(let Un=0;Un<Xn;Un++)Nr.setValue(D,"_gl_DrawID",Un),Ot.render(kn[Un]/wt,Fe[Un])}else if(q.isInstancedMesh)Ot.renderInstances(Ge,en,q.count);else if(J.isInstancedBufferGeometry){let kn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Fe=Math.min(J.instanceCount,kn);Ot.renderInstances(Ge,en,Fe)}else Ot.render(Ge,en)};function Fm(C,F,J,X){T!==null&&C.isNodeMaterial&&T.setObject(X,C),Be===!0&&ee.setState(C,J,!1),C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,Wa(C,F,X),C.side=_r,C.needsUpdate=!0,Wa(C,F,X),C.side=Kt):Wa(C,F,X)}this.compile=function(C,F,J=null){J===null&&(J=C),T!==null&&T.renderStart(C,F,J),w=Q.get(J),w.init(F),b.push(w),J.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),T!==null&&T.updateLights(w.state.lightsArray),rt=this.localClippingEnabled,Be=ee.init(this.clippingPlanes,rt),Be===!0&&ee.setGlobalState(this.clippingPlanes,F),T!==null&&ye.render(w.state.shadowsArray,J,F);let X=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let ze=0;ze<Se.length;ze++){let Me=Se[ze];Fm(Me,J,F,q),X.add(Me)}else Fm(Se,J,F,q),X.add(Se)}),w=b.pop(),T!==null&&T.renderEnd(),X},this.compileAsync=function(C,F,J=null){let X=this.compile(C,F,J);return new Promise(q=>{function Se(){if(X.forEach(function(ze){let De=Le.get(ze).currentProgram;(De===void 0||De.isReady())&&X.delete(ze)}),X.size===0){q(C);return}setTimeout(Se,10)}_e.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let kf=null;function hv(C){kf&&kf(C)}function Bm(){Dr.stop()}function Gm(){Dr.start()}let Dr=new A1;Dr.setAnimationLoop(hv),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(C){kf=C,le.setAnimationLoop(C),C===null?Dr.stop():Dr.start()},le.addEventListener("sessionstart",Bm),le.addEventListener("sessionend",Gm),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;T!==null&&T.renderStart(C,F);let J=le.enabled===!0&&le.isPresenting===!0,X=N!==null&&(H===null||J)&&N.begin(L,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,F,H),w=Q.get(C,b.length),w.init(F),w.state.textureUnits=Ue.getTextureUnits(),b.push(w),Xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ce.setFromArrayCamera(F):ce.setFromProjectionMatrix(Xe,Ei,F.reversedDepth),rt=this.localClippingEnabled,Be=ee.init(this.clippingPlanes,rt),R=se.get(C,y.length),R.init(),y.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let ze=L.xr.getDepthSensingMesh();ze!==null&&Uf(ze,F,-1/0,L.sortObjects)}Uf(C,F,0,L.sortObjects),R.finish(),T!==null&&T.updateLights(w.state.lightsArray),L.sortObjects===!0&&R.sort(be,ke),ii=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ii&&Oe.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),Be===!0&&ee.beginShadows();let q=w.state.shadowsArray;if(ye.render(q,C,F),Be===!0&&ee.endShadows(),(X&&N.hasRenderPass())===!1){let ze=R.opaque,Me=R.transmissive;if(w.setupLights(),F.isArrayCamera){let De=F.cameras;if(Me.length>0)for(let qe=0,Qe=De.length;qe<Qe;qe++){let dt=De[qe];Vm(ze,Me,C,dt)}ii&&Oe.render(C);for(let qe=0,Qe=De.length;qe<Qe;qe++){let dt=De[qe];Hm(R,C,dt,dt.viewport)}}else Me.length>0&&Vm(ze,Me,C,F),ii&&Oe.render(C),Hm(R,C,F)}H!==null&&k===0&&(Ue.updateMultisampleRenderTarget(H),Ue.updateRenderTargetMipmap(H)),X&&N.end(L),C.isScene===!0&&C.onAfterRender(L,C,F),Te.resetDefaultState(),B=-1,W=null,b.pop(),b.length>0?(w=b[b.length-1],Ue.setTextureUnits(w.state.textureUnits),Be===!0&&ee.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,T!==null&&T.renderEnd()};function Uf(C,F,J,X){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let ze=F.isArrayCamera?Ce:ce;if(!C.frustumCulled||C.intersectsFrustum(ze)){X&&sn.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Xe);let Me=re.update(C),De=C.material;De.visible&&R.push(C,Me,De,J,sn.z,null,F)}}else if(C.isMesh||C.isLine||C.isPoints){let ze=F.isArrayCamera?Ce:ce;if(!C.frustumCulled||C.intersectsFrustum(ze)){let Me=re.update(C),De=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),sn.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),sn.copy(Me.boundingSphere.center)),sn.applyMatrix4(C.matrixWorld).applyMatrix4(Xe)),Array.isArray(De)){let qe=Me.groups;for(let Qe=0,dt=qe.length;Qe<dt;Qe++){let Ge=qe[Qe],ht=De[Ge.materialIndex];ht&&ht.visible&&R.push(C,Me,ht,J,sn.z,Ge,F)}}else De.visible&&R.push(C,Me,De,J,sn.z,null,F)}}}let Se=C.children;for(let ze=0,Me=Se.length;ze<Me;ze++)Uf(Se[ze],F,J,X)}function Hm(C,F,J,X){let{opaque:q,transmissive:Se,transparent:ze}=C;w.setupLightsView(J),Be===!0&&ee.setGlobalState(L.clippingPlanes,J),X&&ne.viewport(oe.copy(X)),q.length>0&&bc(q,F,J),Se.length>0&&bc(Se,F,J),ze.length>0&&bc(ze,F,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Vm(C,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ge=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Jn(1,1,{generateMipmaps:!0,type:Ge?Wi:ai,minFilter:Gs,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Se=w.state.transmissionRenderTarget[X.id],ze=X.viewport||oe;Se.setSize(ze.z*L.transmissionResolutionScale,ze.w*L.transmissionResolutionScale);let Me=L.getRenderTarget(),De=L.getActiveCubeFace(),qe=L.getActiveMipmapLevel();L.setRenderTarget(Se),L.getClearColor($),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),ii&&Oe.render(J);let Qe=L.toneMapping;L.toneMapping=gs;let dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),Be===!0&&ee.setGlobalState(L.clippingPlanes,X),bc(C,J,X),Ue.updateMultisampleRenderTarget(Se),Ue.updateRenderTargetMipmap(Se),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ht=0,en=F.length;ht<en;ht++){let Bt=F[ht],{object:Ot,geometry:kn,material:Fe,group:Xn}=Bt;if(Fe.side===Kt&&Ot.layers.test(X.layers)){let wt=Fe.side;Fe.side=$n,Fe.needsUpdate=!0,Wm(Ot,J,X,kn,Fe,Xn),Fe.side=wt,Fe.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ue.updateMultisampleRenderTarget(Se),Ue.updateRenderTargetMipmap(Se))}L.setRenderTarget(Me,De,qe),L.setClearColor($,fe),dt!==void 0&&(X.viewport=dt),L.toneMapping=Qe}function bc(C,F,J){let X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Se=C.length;q<Se;q++){let ze=C[q],{object:Me,geometry:De,group:qe}=ze,Qe=ze.material;Qe.allowOverride===!0&&X!==null&&(Qe=X),Me.layers.test(J.layers)&&Wm(Me,F,J,De,Qe,qe)}}function Wm(C,F,J,X,q,Se){T!==null&&q.isNodeMaterial&&T.setObject(C,q),C.onBeforeRender(L,F,J,X,q,Se),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(L,F,J,X,C,Se),q.transparent===!0&&q.side===Kt&&q.forceSinglePass===!1?(q.side=$n,q.needsUpdate=!0,L.renderBufferDirect(J,F,X,q,C,Se),q.side=_r,q.needsUpdate=!0,L.renderBufferDirect(J,F,X,q,C,Se),q.side=Kt):L.renderBufferDirect(J,F,X,q,C,Se),C.onAfterRender(L,F,J,X,q,Se)}function Xm(C){let F=0;for(let J of C)J.texture!==null&&F++;return F}function Wa(C,F,J){F.isScene!==!0&&(F=En);let X=Le.get(C),q=w.state.lights,Se=w.state.shadowsArray,ze=q.state.version,Me=ie.getParameters(C,q.state,Se,F,J,w.state.lightProbeGridArray),De=ie.getProgramCacheKey(Me),qe=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Qe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=P.get(C.envMap||X.environment,Qe),X.envMapRotation=X.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",ot),qe=new Map,X.programs=qe,X.programVariants=new Map);let dt=qe.get(De);if(dt!==void 0){if(X.currentProgram===dt&&X.lightsStateVersion===ze)return Ym(C,Me),dt}else Me.uniforms=ie.getUniforms(C),T!==null&&C.isNodeMaterial&&T.build(C,J,Me),C.onBeforeCompile(Me,L),dt=ie.acquireProgram(Me,De),qe.set(De,dt),X.uniforms=Me.uniforms;let Ge=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),Ym(C,Me),X.needsLights=pv(C),X.lightsStateVersion=ze,X.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.sunLights.value=q.state.sun,Ge.sunLightShadows.value=q.state.sunShadow,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.sunShadowMatrix.value=q.state.sunShadowMatrix,Ge.sunShadowCascade.value=q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Xm(w.state.lightProbeGridArray),X.currentProgram=dt,X.uniformsList=null,dt}function uv(C,F,J,X,q){let Se=Le.get(C),ze=Se.currentProgram.id+","+X+","+q,Me=Se.programVariants.get(ze);return Me===void 0?(Me=Wa(C,F,J),Se.programVariants.set(ze,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=X,Se.toneMapping=q),Me}function qm(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=Ma.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Ym(C,F){let J=Le.get(C);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function fv(C,F,J,X,q){F.isScene!==!0&&(F=En),Ue.resetTextureUnits();let Se=F.fog,ze=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Me=H===null?L.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pt.workingColorSpace,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=P.get(X.envMap||ze,De),Qe=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,dt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ge=!!J.morphAttributes.position,ht=!!J.morphAttributes.normal,en=!!J.morphAttributes.color,Bt=gs;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Bt=L.toneMapping);let Ot=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,kn=Ot!==void 0?Ot.length:0,Fe=Le.get(X),Xn=w.state.lights;if(Be===!0&&(rt===!0||C!==W)){let Vt=C===W&&X.id===B;ee.setState(X,C,Vt)}let wt=!1,Nr=!1;X.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Xn.state.version||q.isBatchedMesh&&Fe.batching===!1||!q.isBatchedMesh&&Fe.batching===!0||q.isBatchedMesh&&Fe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Fe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Fe.instancing===!1||!q.isInstancedMesh&&Fe.instancing===!0||q.isSkinnedMesh&&Fe.skinning===!1||!q.isSkinnedMesh&&Fe.skinning===!0||q.isInstancedMesh&&Fe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Fe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Fe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Fe.instancingMorph===!1&&q.morphTexture!==null||Fe.envMap!==qe||X.fog===!0&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==dt||Fe.morphTargets!==Ge||Fe.morphNormals!==ht||Fe.morphColors!==en||Fe.morphTargetsCount!==kn||Fe.numLightProbeGrids!==Xm(w.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==Me||Fe.toneMapping!==Bt)&&(Nr=!0):(wt=!0,Fe.__version=X.version);let Un=Fe.currentProgram;(wt===!0||Nr===!0)&&(Un=Nr===!0?uv(X,F,q,Me,Bt):Wa(X,F,q),T&&X.isNodeMaterial&&T.onUpdateProgram(X,Un,Fe));let Sc=!1,js=!1,kr=!1,vt=Un.getUniforms(),_n=Fe.uniforms;if(ne.useProgram(Un.program)&&(Sc=!0,js=!0,kr=!0),X.id!==B&&(B=X.id,js=!0),Sc||W!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",C.projectionMatrix),vt.setValue(D,"viewMatrix",C.matrixWorldInverse);let pn=vt.map.cameraPosition;pn!==void 0&&pn.setValue(D,jt.setFromMatrixPosition(C.matrixWorld)),we.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,js=!0,kr=!0)}if(Fe.needsLights&&(Xn.state.sunShadowMap.length>0&&vt.setValue(D,"sunShadowMap",Xn.state.sunShadowMap,Ue),Xn.state.directionalShadowMap.length>0&&vt.setValue(D,"directionalShadowMap",Xn.state.directionalShadowMap,Ue),Xn.state.spotShadowMap.length>0&&vt.setValue(D,"spotShadowMap",Xn.state.spotShadowMap,Ue),Xn.state.pointShadowMap.length>0&&vt.setValue(D,"pointShadowMap",Xn.state.pointShadowMap,Ue)),q.isSkinnedMesh){vt.setOptional(D,q,"bindMatrix"),vt.setOptional(D,q,"bindMatrixInverse");let Vt=q.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(D,"boneTexture",Vt.boneTexture,Ue))}q.isBatchedMesh&&(vt.setOptional(D,q,"batchingTexture"),vt.setValue(D,"batchingTexture",q._matricesTexture,Ue),vt.setOptional(D,q,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",q._indirectTexture,Ue),vt.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",q._colorsTexture,Ue));let Ui=J.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&O.update(q,J,Un),(js||Fe.receiveShadow!==q.receiveShadow)&&(Fe.receiveShadow=q.receiveShadow,vt.setValue(D,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=cT()),js){if(vt.setValue(D,"toneMappingExposure",L.toneMappingExposure),Fe.needsLights&&dv(_n,kr),Se&&X.fog===!0&&pe.refreshFogUniforms(_n,Se),pe.refreshMaterialUniforms(_n,X,j,Y,w.state.transmissionRenderTarget[C.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Vt=_,pn=0;for(let es of w.state.lightProbeGridArray)es.texture!==null&&(Vt.textures[pn]=es.texture,Vt.min[pn]=es.boundingBox.min,Vt.max[pn]=es.boundingBox.max,Vt.resolution[pn]=es.resolution,Vt.intensity[pn]=es.intensity,pn++);for(let es in Vt)Vt[es].length=pn;_n.probesSH.value=Vt.textures,_n.probesMin.value=Vt.min,_n.probesMax.value=Vt.max,_n.probesResolution.value=Vt.resolution,_n.probesIntensity.value=Vt.intensity}Ma.upload(D,qm(Fe),_n,Ue)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ma.upload(D,qm(Fe),_n,Ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(D,"center",q.center),vt.setValue(D,"modelViewMatrix",q.modelViewMatrix),vt.setValue(D,"normalMatrix",q.normalMatrix),vt.setValue(D,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Vt=X.uniformsGroups;for(let pn=0,es=Vt.length;pn<es;pn++){let Jm=Vt[pn];Ee.update(Jm,Un),Ee.bind(Jm,Un)}}return Un}function dv(C,F){C.ambientLightColor.needsUpdate=F,C.sunLights.needsUpdate=F,C.sunLightShadows.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function pv(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,F,J){let X=Le.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Le.get(C.texture).__webglTexture=F,Le.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let J=Le.get(C);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,J=0){H=C,z=F,k=J;let X=null,q=!1,Se=!1;if(C){let Me=Le.get(C);if(Me.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(D.FRAMEBUFFER,Me.__webglFramebuffer),oe.copy(C.viewport),ue.copy(C.scissor),Ve=C.scissorTest,ne.viewport(oe),ne.scissor(ue),ne.setScissorTest(Ve),B=-1;return}else if(Me.__webglFramebuffer===void 0)Ue.setupRenderTarget(C);else if(Me.__hasExternalTextures)Ue.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(Me.__boundDepthTexture!==Qe){if(Qe!==null&&Le.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(C)}}let De=C.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Se=!0);let qe=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?X=qe[F][J]:X=qe[F],q=!0):C.samples>0&&Ue.useMultisampledRTT(C)===!1?X=Le.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[J]:X=qe,oe.copy(C.viewport),ue.copy(C.scissor),Ve=C.scissorTest}else oe.copy(K).multiplyScalar(j).round(),ue.copy(he).multiplyScalar(j).round(),Ve=Ae;if(J!==0&&(X=M),ne.bindFramebuffer(D.FRAMEBUFFER,X)&&ne.drawBuffers(C,X),ne.viewport(oe),ne.scissor(ue),ne.setScissorTest(Ve),q){let Me=Le.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,J)}else if(Se){let Me=F;for(let De=0;De<C.textures.length;De++){let qe=Le.get(C.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,qe.__webglTexture,J,Me)}}else if(C!==null&&J!==0){let Me=Le.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,J)}B=-1};function Zm(C){let F=Le.get(C);return(F.__readFormat!==C.format||F.__readType!==C.type)&&(F.__readFormat=C.format,F.__readType=C.type,F.__formatReadable=we.textureFormatReadable(C.format),F.__typeReadable=we.textureTypeReadable(C.type)),F}this.readRenderTargetPixels=function(C,F,J,X,q,Se,ze,Me=0){if(!(C&&C.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let qe=ne.getBoundFramebuffer(D.READ_FRAMEBUFFER);ne.bindFramebuffer(D.READ_FRAMEBUFFER,De);try{let Qe=C.textures[Me],dt=Qe.format,Ge=Qe.type;C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);let ht=Zm(Qe);if(ht.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-X&&J>=0&&J<=C.height-q&&D.readPixels(F,J,X,q,me.convert(dt),me.convert(Ge),Se)}finally{ne.bindFramebuffer(D.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,F,J,X,q,Se,ze,Me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(F>=0&&F<=C.width-X&&J>=0&&J<=C.height-q){let qe=ne.getBoundFramebuffer(D.READ_FRAMEBUFFER);ne.bindFramebuffer(D.READ_FRAMEBUFFER,De);let Qe=C.textures[Me],dt=Qe.format,Ge=Qe.type;C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);let ht=Zm(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,en),D.bufferData(D.PIXEL_PACK_BUFFER,Se.byteLength,D.STREAM_READ),D.readPixels(F,J,X,q,me.convert(dt),me.convert(Ge),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(D.READ_FRAMEBUFFER,qe);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kx(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,en),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Se),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(en),D.deleteSync(Bt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,J=0){let X=Math.pow(2,-J),q=Math.floor(C.image.width*X),Se=Math.floor(C.image.height*X),ze=F!==null?F.x:0,Me=F!==null?F.y:0;Ue.setTexture2D(C,0),ne.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,ze,Me,q,Se),ne.unbindTexture()},this.copyTextureToTexture=function(C,F,J=null,X=null,q=0,Se=0){let ze,Me,De,qe,Qe,dt,Ge,ht,en,Bt=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(J!==null)ze=J.max.x-J.min.x,Me=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,Qe=J.min.y,dt=J.isBox3?J.min.z:0;else{let vt=Math.pow(2,-q);ze=Math.floor(C.width*vt),Me=Math.floor(C.height*vt),C.isDataArrayTexture?De=Bt.depth:C.isData3DTexture?De=Math.floor(Bt.depth*vt):De=1,qe=0,Qe=0,dt=0}X!==null?(Ge=X.x,ht=X.y,en=X.z):(Ge=0,ht=0,en=0);let Ot=me.convert(F.format),kn=me.convert(F.type),Fe;F.isData3DTexture?(Ue.setTexture3D(F,0),Fe=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),Fe=D.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),Fe=D.TEXTURE_2D),ne.activeTexture(D.TEXTURE0),ne.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),ne.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ne.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Xn=ne.getParameter(D.UNPACK_ROW_LENGTH),wt=ne.getParameter(D.UNPACK_IMAGE_HEIGHT),Nr=ne.getParameter(D.UNPACK_SKIP_PIXELS),Un=ne.getParameter(D.UNPACK_SKIP_ROWS),Sc=ne.getParameter(D.UNPACK_SKIP_IMAGES);ne.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),ne.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),ne.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),ne.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),ne.pixelStorei(D.UNPACK_SKIP_IMAGES,dt);let js=C.isDataArrayTexture||C.isData3DTexture,kr=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let vt=Le.get(C),_n=Le.get(F),Ui=Le.get(vt.__renderTarget),Vt=Le.get(_n.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,Ui.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let pn=0;pn<De;pn++)js&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,q,dt+pn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,Se,en+pn)),D.blitFramebuffer(qe,Qe,qe+ze,Qe+Me,Ge,ht,Ge+ze,ht+Me,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Le.has(C)){let vt=Le.get(C),_n=Le.get(F);ne.bindFramebuffer(D.READ_FRAMEBUFFER,I),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,U);for(let Ui=0;Ui<De;Ui++)js?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,q,dt+Ui):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,q),kr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,Se,en+Ui):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,Se),q!==0?D.blitFramebuffer(qe,Qe,qe+ze,Qe+Me,Ge,ht,Ge+ze,ht+Me,D.COLOR_BUFFER_BIT,D.NEAREST):kr?D.copyTexSubImage3D(Fe,Se,Ge,ht,en+Ui,qe,Qe,ze,Me):D.copyTexSubImage2D(Fe,Se,Ge,ht,qe,Qe,ze,Me);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else kr?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Fe,Se,Ge,ht,en,ze,Me,De,Ot,kn,Bt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Fe,Se,Ge,ht,en,Bt.width,Bt.height,De,Ot,Bt.data):D.texSubImage3D(Fe,Se,Ge,ht,en,ze,Me,De,Ot,kn,Bt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Se,Ge,ht,ze,Me,Ot,kn,Bt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Se,Ge,ht,Bt.width,Bt.height,Ot,Bt.data):D.texSubImage2D(D.TEXTURE_2D,Se,Ge,ht,ze,Me,Ot,kn,Bt);ne.pixelStorei(D.UNPACK_ROW_LENGTH,Xn),ne.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt),ne.pixelStorei(D.UNPACK_SKIP_PIXELS,Nr),ne.pixelStorei(D.UNPACK_SKIP_ROWS,Un),ne.pixelStorei(D.UNPACK_SKIP_IMAGES,Sc),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Fe),ne.unbindTexture()},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&Ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ue.setTextureCube(C,0):C.isData3DTexture?Ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ue.setTexture2DArray(C,0):Ue.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){z=0,k=0,H=null,ne.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var{sin:Mr,cos:of,PI:_s,min:qp,max:B4,hypot:hT,atan2:G4,abs:uT}=Math,Dt={dodge:16724040,back:3538938,pop:12675327,jump:16762409,safe:4063152};function Vs(n){return n.back||n.reflected||n.ball||n.hatch||n.paper?Dt.back:n.mail?n.mail==="phish"?Dt.safe:n.mail==="gold"?Dt.jump:n.mail==="urgent"?Dt.dodge:Dt.pop:n.ring||n.wave?Dt.jump:n.hp?Dt.pop:Dt.dodge}function O1(n,e){e.ribbon=n(64,256,(t,i,s)=>{let r=t.createLinearGradient(0,s,0,0);r.addColorStop(0,"#ffffffe0"),r.addColorStop(.7,"#ffffff90"),r.addColorStop(1,"#ffffff00"),t.fillStyle=r,t.fillRect(0,0,6,s),t.fillRect(i-6,0,6,s),t.globalAlpha=.34,t.fillRect(6,0,i-12,s),t.globalAlpha=.9,t.lineWidth=9,t.strokeStyle=r;for(let o=34;o<s;o+=62)t.beginPath(),t.moveTo(14,o+22),t.lineTo(i/2,o),t.lineTo(i-14,o+22),t.stroke()}),e.spot=n(256,256,t=>{t.beginPath(),t.arc(128,128,121,0,2*_s),t.fillStyle="#ffffff5c",t.fill(),t.lineWidth=11,t.strokeStyle="#fff",t.stroke(),t.lineWidth=7;for(let i=0;i<4;i++)t.save(),t.translate(128,128),t.rotate(i*_s/2),t.beginPath(),t.moveTo(0,-112),t.lineTo(0,-72),t.stroke(),t.restore()}),e.puddle=n(256,256,t=>{t.translate(128,128),t.fillStyle="#35bfff8c",t.strokeStyle="#d8fbffd0",t.lineWidth=6,t.beginPath();for(let i=0;i<=40;i++){let s=i*_s/20,r=99+15*Mr(s*3)+9*Mr(s*5+1);t.lineTo(of(s)*r,Mr(s)*r)}t.closePath(),t.fill(),t.stroke(),t.fillStyle="#f2ffffb8";for(let i=0;i<17;i++){let s=i*2.4,r=22+i*4;t.beginPath(),t.arc(of(s)*r,Mr(s)*r,3+i%4*2,0,2*_s),t.fill()}}),e.sheet=n(96,128,(t,i,s)=>{t.fillStyle="#fffdf0",t.fillRect(0,0,i,s),t.fillStyle="#40507a",t.fillRect(10,12,50,8);for(let r=32;r<116;r+=12)t.fillRect(10,r,r%24?74:58,4)}),e.page=n(128,128,t=>{t.fillStyle="#fffdf0",t.strokeStyle="#26304f",t.lineWidth=5,t.fillRect(18,5,92,118),t.strokeRect(18,5,92,118),t.fillStyle="#ff4a63",t.fillRect(30,18,44,9),t.fillStyle="#7f8bb0";for(let i=38;i<110;i+=13)t.fillRect(30,i,i%2?66:50,6)}),["ASAP","TODO","BY EOD","P1","\xD712","FYI","EPIC"].forEach((t,i)=>{e["task"+i]=n(192,192,s=>{let r=i===6;s.translate(96,96),s.rotate([-.09,.07,-.04,.1,-.07,.05,-.03][i]),s.fillStyle="#1b1230",s.fillRect(-84,-80,168,162),s.fillStyle=r?"#c58bff":["#ffe14d","#ffb3d9","#9af0ff"][i%3],s.fillRect(-77,-73,154,148),s.fillStyle="#00000024",s.fillRect(-77,-73,154,24),s.beginPath(),s.moveTo(77,75),s.lineTo(40,75),s.lineTo(77,38),s.fill(),s.textAlign="center",s.fillStyle="#1b1230",s.font=(r?70:62)+"px Impactful",s.fillText(t,0,26,138),s.fillRect(-52,42,74,7),s.fillRect(-52,56,48,7)})}),e.tennis=n(128,128,t=>{t.beginPath(),t.arc(64,64,57,0,2*_s),t.fillStyle="#d6f02c",t.fill(),t.save(),t.clip(),t.beginPath(),t.arc(46,46,62,0,2*_s),t.lineWidth=0,t.fillStyle="#ecff62",t.fill(),t.strokeStyle="#fbffe6",t.lineWidth=9;for(let i of[-14,142])t.beginPath(),t.arc(i,64,52,0,2*_s),t.stroke();t.restore(),t.beginPath(),t.arc(64,64,57,0,2*_s),t.strokeStyle="#4b5a10",t.lineWidth=6,t.stroke()})}var Yp=n=>new xt({transparent:!0,depthWrite:!1,...n}),fT=()=>new yt(1,1).rotateX(-_s/2);function af(n,e,t,i=1,s={}){let r=new je(fT(),Yp({map:e,color:t,opacity:i,...s}));return n.add(r),r}function z1(n){let e=new ft;return e.lanes=[],e.sync=(t,i,s)=>{let r=(i.wind>0&&i.preview||[]).map(c=>({a:c.a||0,bend:i.move==="saucers"&&c.a}));for(;e.lanes.length<r.length;)e.lanes.push(af(e,n.ribbon,16777215,.8,{side:Kt}));let o=1-(i.wind/i.delay||0),a=i.target?hT(i.target.x-i.x,i.target.z-i.z)+3.4:9;e.lanes.forEach((c,h)=>{let u=r[h];if(c.visible=!!u,!u)return;let f=i.aim+u.a,d=(i.target?.y||0)-i.y,g=a*qp(1,.25+o*2.4),l=i.x+Mr(f)*(g/2+.4),x=i.z-of(f)*(g/2+.4);c.position.set(l,i.y+.06+d*qp(1,g/2/a),x),c.rotation.set(Math.atan2(d,a),-f,0,"YXZ"),c.scale.set(.34,1,g);let m=uT((t.p.x-i.x)*of(f)+(t.p.z-i.z)*Mr(f)),p=m>.37;c.material.color.setHex(i.locked?u.bend?16777215:p?Dt.safe:Dt.dodge:16753198),c.material.opacity=i.locked?.95:.4+.3*o})},e}function F1(n){let e=new ft,t=af(e,n.spot,Dt.dodge,.8),i=af(e,n.ring,16773296,1);return e.sync=(s,r)=>{let o=qp(1,s.age/s.travel);e.position.set(s.tx,s.ty+.055,s.tz),t.scale.setScalar(s.r*2),t.material.opacity=(s.doomed?.5:.22)+.4*o+.1*Mr(r*24),t.rotation.y=r*1.3,t.material.color.setHex(s.doomed?Dt.dodge:Dt.safe),i.material.color.setHex(s.doomed?16773296:Dt.safe),i.position.y=.02,i.scale.setScalar(s.r*2*(2.3-1.2*o)),i.material.opacity=.4+.6*o},e}function B1(n){let e=new ft,t=new je(new Lt(1,1,.42,72,1,!0),Yp({color:Dt.jump,side:Kt,opacity:.55,blending:gt})),i=new je(new Ri(1,.02,6,80).rotateX(_s/2),Yp({color:16774336})),s=af(e,n.ring,Dt.jump,.9);return e.add(t,i),e.sync=(r,o)=>{e.position.set(r.x,r.y,r.z),t.scale.set(r.r,1,r.r),t.position.y=.21,i.scale.set(r.r,1,r.r),i.position.y=.42,s.scale.setScalar(r.r*2.29),s.position.y=.035;let a=r.doomed?Dt.jump:Dt.safe;t.material.color.setHex(a),s.material.color.setHex(a),t.material.opacity=(r.doomed?.42:.2)+.14*Mr(o*30)},e}var Zp=n=>"#"+n.toString(16).padStart(6,"0"),{sin:lf,cos:G1,PI:mi,min:Jp,max:dT,hypot:pT}=Math;function H1(n,e,t){let i=e.getContext("2d"),{p:s,room:r}=n,o=81/dT(r.w,r.h);i.clearRect(0,0,256,256),i.save(),i.translate(128,128),i.beginPath(),i.arc(0,0,120,0,mi*2),i.fillStyle="#050b20c7",i.fill(),i.strokeStyle="#95cedbc2",i.lineWidth=3,i.stroke(),i.clip(),i.rotate(-s.a),i.scale(o,o),i.strokeStyle="#ddddee",i.lineWidth=2/o,i.fillStyle="#111735c9",i.fillRect(-r.w,-r.h,2*r.w,2*r.h),i.strokeRect(-r.w,-r.h,2*r.w,2*r.h),i.beginPath(),i.rect(-r.w,-r.h,2*r.w,2*r.h),i.clip();for(let a of r.terrain)i.fillStyle=a.style==="post"?"#bbcbdd":a.style==="ramp"?"#87accd":"#5c668d",i.fillRect(a.x-a.rx,a.z-a.rz,2*a.rx,2*a.rz);for(let a of[...r.pads,...r.prizes])a.wait||(i.fillStyle=a.wait===void 0?"#5cffff":"#ffca3a",i.beginPath(),i.arc(a.x,a.z,5.25/o,0,2*mi),i.fill());i.beginPath(),i.moveTo(s.x,s.z),i.arc(s.x,s.z,22,-mi/2+s.a-t,-mi/2+s.a+t),i.closePath(),i.fillStyle="#4dfcff35",i.fill(),i.fillStyle="rgba(255,42,70,"+(.37+.15*lf(14*n.time))+")";for(let a of n.foes.flatMap(c=>c.zones))i.save(),i.translate(a.x,a.z),a.r?(i.beginPath(),i.arc(0,0,a.r,0,mi*2),i.fill()):(i.rotate(a.a),i.fillRect(-a.w/2,-a.d/2,a.w,a.d)),i.restore();for(let a of r.blocks)a.hp?(i.fillStyle="#adc2d3",i.fillRect(a.x-a.r,a.z-a.r,2*a.r,2*a.r)):a.drop&&(i.fillStyle=a.loot?"#51fbff":"#67ff80",i.fillRect(a.x-.21,a.z-.56,.42,1.12),i.fillRect(a.x-.56,a.z-.21,1.12,.42));for(let a of n.shots)if(!(a.gone||a.fake)){if(i.fillStyle=i.strokeStyle=a.disc?a.reflected?"#67fff5":"#ffb330":Zp(Vs(a)),a.ring){i.lineWidth=5/o,i.beginPath(),i.arc(a.x,a.z,a.r,0,2*mi),i.stroke();continue}a.lob&&(i.lineWidth=3/o,i.beginPath(),i.arc(a.tx,a.tz,a.r,0,2*mi),i.stroke()),i.beginPath(),i.arc(a.x,a.z,(a.disc?7:a.mail?6:4.7)/o,0,2*mi),i.fill()}if(n.jesse){let{x:a,z:c,mark:h}=n.jesse;h&&(i.beginPath(),i.arc(h.x,h.z,h.r,0,2*mi),i.fillStyle="#f73590aa",i.fill(),i.strokeStyle="#ff98da",i.lineWidth=2/o,i.stroke()),i.save(),i.translate(a,c),i.rotate(s.a),Fo(i,0,0,10.5/o),i.restore()}for(let a of n.living)i.save(),i.translate(a.x,a.z),i.rotate(s.a+mi/4),i.fillStyle="#fa173e",i.strokeStyle="#ffe398",i.lineWidth=2/o,i.fillRect(-.7,-.7,1.4,1.4),i.strokeRect(-.7,-.7,1.4,1.4),i.restore();i.translate(s.x,s.z),i.rotate(s.a),i.fillStyle="#80ffff",i.strokeStyle="#061226",i.lineWidth=3/o,i.beginPath(),i.moveTo(0,-1.07),i.lineTo(.81,.92),i.lineTo(0,.63),i.lineTo(-.81,.92),i.closePath(),i.stroke(),i.fill(),i.restore()}function V1(n,e){if(e.hidden=!n.rush&&!n.focus&&!n.result,e.hidden)return;let t=e.getContext("2d"),i=n.result==="win",s=i?Jp(1,n.slow*2):n.focus?n.focus/.49:lf(n.rush/.235*mi);if(t.clearRect(0,0,960,540),s<=0)return;t.save(),t.translate(480,270);let r=t.createRadialGradient(0,0,64,0,0,520);r.addColorStop(.28,"#00000000"),r.addColorStop(1,i?"#fa800e88":"#00bbde6c"),t.globalAlpha=s,t.fillStyle=r,t.fillRect(-480,-270,960,540);for(let o=0;o<43;o++){t.rotate(2.4);let a=(o*.727+n.time*3.1)%1,c=(.56+a*.5)*Jp(480/(.001+Math.abs(G1((o+1)*2.4))),270/(.001+Math.abs(lf((o+1)*2.4))));t.globalAlpha=s*(.71-.51*a),t.fillStyle=o%3?"#fffadd":i?"#ffe247":"#44ffff",t.beginPath(),t.moveTo(c,0),t.lineTo(c+270,2+o%7),t.lineTo(c+320,-1-o%4),t.closePath(),t.fill()}t.restore()}function W1(n,e,t){let i=e.getContext("2d"),{p:s}=n;if(i.clearRect(0,0,512,512),!(n.result||n.introTime)){i.save(),i.translate(256,256),i.lineCap="round";for(let r of n.shots){if(r.back||r.reflected||r.fake||r.gone||r.ring||r.mail==="phish"||r.mail==="gold")continue;let o=(r.lob?r.tx:r.x)-s.x,a=(r.lob?r.tz:r.z)-s.z,c=pT(o,a);if(c>11||r.lob&&c>r.r+1.4)continue;let h=Math.atan2(lf(Math.atan2(o,-a)-s.a),G1(Math.atan2(o,-a)-s.a));if(Math.abs(h)<t*.92||!r.homing&&!r.mail&&!r.disc&&!r.lob&&r.vx*o+r.vz*a>0)continue;let u=Uo(n,r);if(u&&!u.hit&&!u.aiming)continue;let f=u?.hit?1-Jp(1,u.t/1.6):1-c/11,d=.05+.13*f;i.globalAlpha=.35+.65*f,i.lineWidth=6+13*f,i.strokeStyle=u?.hit?Zp(Dt.dodge):Zp(Vs(r)),i.beginPath(),i.arc(0,0,206,h-mi/2-d,h-mi/2+d),i.stroke()}i.restore()}}function mT(n,e){for(let t of[-1,1]){let i=(e-(t>0?.072:0))/.52;if(i<0||i>=1)continue;n.save(),n.globalAlpha=.88*Math.min(1,(1-i)*2.7),n.translate(640+t*320,346+t*38+i*i*74),n.scale(1280/innerWidth,720/innerHeight);let s=Math.min(innerWidth,innerHeight)*(.075+.04*(1-i)**7);n.rotate(t*.32),Fo(n,0,0,s),n.fillStyle="#ff8ac0";for(let r=0;r<3;r++)n.save(),n.translate((r-1)*s*(1+1.19*i),-s*(1.29+i*1.5+r%2*.47)),n.scale(s*.25,s*.25),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2,-.27,-.54,-1.56,0,-.59),n.bezierCurveTo(.54,-1.56,2,-.27,0,1),n.fill(),n.restore();n.restore()}}function X1(n,e,t){if(t.hidden=!n.denied,n.denied){let h=n.paperStamp?"\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3":"DENIED";t.textContent!==h&&(t.textContent=h,t.lang=n.paperStamp?"he":"en");let u=n.denied/.57;t.style.transform="translate(-50%,-50%) rotate(-13deg) scale("+(.9+.5*u**8)+")",t.style.opacity=Math.min(.95,3*u)}let i=n.jesse,s=i?.mode==="rest"&&i.hug&&i.t*i.duration<.6;if(e.hidden=!n.impact&&!n.stinger&&!s,e.hidden)return;let r=e.getContext("2d"),o=n.impact/.45,a=1-o;if(r.clearRect(0,0,1280,720),s&&mT(r,i.t*i.duration),n.stinger){let h=n.stinger/.49,u=n.enemyBearing-n.p.a;r.save(),r.translate(640,360),r.rotate(u-1.571),r.globalAlpha=Math.min(1,h*2.7);let f=95+24*h;r.beginPath(),r.arc(0,0,f,-.56,.56),r.lineTo(f+14,0),r.closePath(),r.fillStyle="#e70b36",r.strokeStyle="#480c24",r.lineWidth=4,r.stroke(),r.fill(),r.beginPath(),r.arc(0,0,f-9,-.36,.36),r.strokeStyle="#ff6553",r.lineWidth=4,r.stroke(),r.restore(),r.save(),r.globalAlpha=Math.min(1,2.4*h),r.textAlign="center",r.lineWidth=6,r.strokeStyle="#36061b",r.fillStyle="#ff675f",r.font="italic 38px Impactful";let d=552,g=440+36*(1-h);r.strokeText("\u2212"+n.hitScore,d,g),r.fillText("\u2212"+n.hitScore,d,g),r.restore()}if(!n.impact)return;r.save(),r.translate(640+n.thump*164,353);let c=r.createRadialGradient(0,0,10,0,0,565);c.addColorStop(0,"#fffef5"),c.addColorStop(.6,"#fee08c"),c.addColorStop(1,"#ff5f00"),r.fillStyle=c,r.globalAlpha=.5*o**9,r.fillRect(-840,-520,1680,1040);for(let h=0;h<33;h++){let u=h*2.4,f=170+Math.sin(9*h)*106+a*296;r.save(),r.rotate(u),r.globalAlpha=o*.92,r.fillStyle=h%3?"#fcf5bf":"#53f5ff",r.beginPath(),r.moveTo(f,0),r.lineTo(f+69,-13),r.lineTo(f+35,-3),r.lineTo(f+410,14),r.closePath(),r.fill(),r.restore()}for(let h=0;h<8;h++){r.save(),r.rotate(h*.79),r.globalAlpha=o**.9,r.strokeStyle="#fff6c9",r.lineWidth=2.6,r.beginPath(),r.moveTo(46,0);for(let u=1;u<8;u++){let f=49+u*69,d=Math.sin(u*4+h)*31;r.lineTo(f,d),u%2===1&&(r.lineTo(f+17,d+40),r.lineTo(f+66,d+53),r.moveTo(f,d))}r.stroke(),r.restore()}r.restore()}var{sin:bs,cos:gT,min:jn,max:wr,PI:yo,hypot:q1,random:an}=Math,ut={slam:3.3,text:6.4,end:30.4,chase:30.5,boss:32,jump:36.45,out:37.8},xT=n=>n<=0?0:n>=1?1:n*n*(3-2*n),qi=(n,e,t)=>xT((n-e)/(t-e));function yT(n){return .035+2.6*Math.exp(-Math.max(0,n-ut.slam)*1.9)*(n>=ut.slam?1:0)+.5*qi(n,2.7,ut.slam)*(n<ut.slam?1:0)+5*qi(n,ut.jump,ut.jump+.7)**2}var vT=n=>qi(n,ut.end-1.1,ut.chase+.9),Kp=n=>{let e=new Image;return e.src="assets/"+n+".webp",e},_T;function $p(){return _T??={cruiser:Kp("cruiser"),chair:Kp("chair"),station:Kp("station")}}function bT(){let n=document.createElement("canvas");n.width=960,n.height=640;let e=n.getContext("2d");e.globalCompositeOperation="lighter";for(let t=0;t<5;t++){let i=120+t*110,s=-.35+.12*t,r=[265,205,318,28,225][t];for(let o=0;o<46;o++){let a=o/45,c=a*1100-70,h=i+s*(c-480)*.5+60*bs(a*7+t*2)+(an()-.5)*70,u=40+an()*120,f=e.createRadialGradient(c,h,0,c,h,u);f.addColorStop(0,"hsla("+(r+an()*24)+",85%,55%,.085)"),f.addColorStop(1,"hsla("+r+",85%,30%,0)"),e.fillStyle=f,e.fillRect(c-u,h-u,2*u,2*u)}}return n}function Y1(n,{cue:e,done:t,still:i=!1,clock:s=()=>performance.now()}){let r=n.getContext("2d"),{cruiser:o,chair:a,station:c}=$p(),h=bT(),u=s(),f=new Set,d=0,g=0,l=0,x=0,m=!1,p=Array.from({length:900},()=>({x:an()*2-1,y:an()*2-1,z:an(),s:.5+an()**4*2.2,c:["#fff","#fff","#cfe4ff","#ffe7b0","#ffc9e6"][an()*5|0]})),v=[],S=[],_=(T,M,I,...U)=>{if(M>=I&&!f.has(T))return f.add(T),M<I+.6&&e(...U),!0};function R(){let T=jn(1.5,devicePixelRatio||1),M=Math.round(innerWidth*T),I=Math.round(innerHeight*T),U=jn(1,1700/wr(M,I));(n.width!==Math.round(M*U)||n.height!==Math.round(I*U))&&(n.width=Math.round(M*U),n.height=Math.round(I*U)),d=n.width,g=n.height}function w(T,M,I,U,z){if(I<=0||z<=0)return;let k=r.createRadialGradient(T,M,0,T,M,I);k.addColorStop(0,U),k.addColorStop(1,"transparent"),r.globalAlpha=jn(1,z),r.fillStyle=k,r.fillRect(T-I,M-I,2*I,2*I),r.globalAlpha=1}function y(T,M,I,U="#9fd8ff"){if(I<=.01)return;let z=jn(d,g);r.globalCompositeOperation="lighter",w(T,M,z*.3*I,"#ffffff",I),w(T,M,z*.75,U,.5*I),r.globalAlpha=jn(1,I);let k=r.createLinearGradient(T-d*.7,0,T+d*.7,0);k.addColorStop(0,"transparent"),k.addColorStop(.5,U),k.addColorStop(1,"transparent"),r.fillStyle=k,r.fillRect(T-d*.7,M-z*.004,d*1.4,z*.008),r.fillRect(T-d*.35,M-z*.0015,d*.7,z*.003);for(let[H,B,W]of[[.45,.05,"#6affd0"],[.8,.09,"#ff9b5e"],[1.35,.035,"#8f8bff"],[1.7,.13,"#4fb6ff"]]){let oe=T+(d/2-T)*H,ue=M+(g/2-M)*H;r.globalAlpha=.13*I,r.fillStyle=W,r.beginPath(),r.arc(oe,ue,z*B,0,2*yo),r.fill()}r.globalAlpha=1,r.globalCompositeOperation="source-over"}function b(T,M,I,U,z=0,k=1){if(!T.complete||!T.naturalWidth)return;r.save(),r.globalAlpha=k,r.translate(M,I),r.rotate(z);let H=U*T.naturalHeight/T.naturalWidth;r.drawImage(T,-U/2,-H/2,U,H),r.restore()}function N(T,M){let I=jn(d,g),U=i?0:yT(T),z=vT(T),k=-z*g*.55,H=i?0:.02*Math.exp(-(T-ut.slam)*5)*(T>=ut.slam)+.007*qi(T,ut.boss,ut.boss+1)*(1-qi(T,ut.jump,ut.jump+.4));r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.fillStyle="#02010a",r.fillRect(0,0,d,g),r.translate((an()-.5)*H*I,(an()-.5)*H*I);let B=i?.6:qi(T,ut.slam-.2,ut.slam+1.6);if(B){let Y=1.25+.012*T;r.globalAlpha=.85*B,r.drawImage(h,d/2-d*Y/2+bs(T*.05)*d*.04,g/2-g*Y*.75+k*.4,d*Y,g*Y*1.5),r.globalAlpha=1}let W=d/2,oe=g*.42+k*.6,ue=wr(d,g)*.62;r.lineCap="round";for(let Y of p){Y.z-=U*M*.34,Y.z<=.03&&(Y.z=1,Y.x=an()*2-1,Y.y=an()*2-1);let j=W+Y.x/Y.z*ue*.8,be=oe+Y.y/Y.z*ue*.8;if(j<-80||j>d+80||be<-g||be>g*2){U>.3&&(Y.z=1);continue}let ke=jn(1,Y.z+jn(.35,U*.055)),K=W+Y.x/ke*ue*.8,he=oe+Y.y/ke*ue*.8,Ae=1-Y.z;r.globalAlpha=jn(1,(.42+Ae*.9)*(i?1:jn(1,.25+T*.5))*(.8+.2*bs(T*3+Y.x*40))),r.strokeStyle=Y.c,r.lineWidth=wr(1,Y.s*(.7+Ae)*I/700),r.beginPath(),r.moveTo(j,be),r.lineTo(q1(j-K,be-he)<1?j+.6:K,he),r.stroke()}r.globalAlpha=1;let Ve=i?1:qi(T,8,15);if(Ve){let Y=I*(.24+.05*qi(T,8,34)),j=d*(.86-.05*qi(T,8,34)),be=g*.2+k*.75;r.globalCompositeOperation="lighter",w(j-Y*.35,be-Y*.35,Y*1.35,"#4a7dff",.35*Ve),r.globalCompositeOperation="source-over",b(c,j,be,Y,.05*bs(T*.1),Ve),!i&&T%6.5<.5&&y(j-Y*.18,be-Y*.2,.4*bs(T%6.5/.5*yo),"#ff5a5a")}if(i)return;let $=T-ut.slam;if($>=0&&$<2.4){r.globalCompositeOperation="lighter";for(let Y=0;Y<3;Y++){let j=$*1.15-Y*.13;j<=0||j>1||(r.globalAlpha=(1-j)**1.5*.9,r.strokeStyle=["#fff3c0","#ffb021","#4fd5ff"][Y],r.lineWidth=I*.03*(1-j)+1,r.beginPath(),r.ellipse(W,g/2,j*d*.85,j*d*.85*.42,-.12,0,2*yo),r.stroke())}r.globalAlpha=1,r.globalCompositeOperation="source-over",y(W,g/2,Math.exp(-$*2.1),"#ffc861")}if(z>0){let Y=wr(d,g)*1.35,j=g*(1.62-.86*z)+Y,be=d*.42;r.globalCompositeOperation="lighter",w(be,j,Y*1.13,"#37a6ff",.9*z),r.globalCompositeOperation="source-over";let ke=r.createRadialGradient(be-Y*.28,j-Y*.86,Y*.02,be,j,Y);ke.addColorStop(0,"#7fe0ff"),ke.addColorStop(.16,"#2878c8"),ke.addColorStop(.42,"#142a6b"),ke.addColorStop(1,"#050720"),r.fillStyle=ke,r.beginPath(),r.arc(be,j,Y,0,2*yo),r.fill(),r.save(),r.clip(),r.strokeStyle="#cdefff";for(let K=0;K<26;K++){let he=K/26,Ae=be+((K*.37+T*.004*(1+he))%1*2-1)*d*.9,ce=j-Y*.992+he*he*I*.5,Ce=d*(.05+.13*(K*7%5)/5)*(1+he);for(let[Be,rt]of[[2.6,.05],[1.4,.08],[.6,.13]])r.globalAlpha=rt,r.lineWidth=I*(.006+.014*he)*Be,r.beginPath(),r.moveTo(Ae-Ce,ce+I*.006),r.quadraticCurveTo(Ae,ce-I*.012,Ae+Ce,ce+I*.004),r.stroke()}r.restore(),r.globalAlpha=1,r.globalCompositeOperation="lighter",r.strokeStyle="#bff2ff",r.lineWidth=I*.006,r.globalAlpha=.8*z,r.beginPath(),r.arc(be,j,Y,-yo*.9,-yo*.1),r.stroke(),r.globalAlpha=1,r.globalCompositeOperation="source-over"}let fe=(T-ut.chase)/(ut.jump-ut.chase);if(fe>0){let Y=qi(T,ut.jump,ut.jump+.55),j=I*.42*(1-.5*jn(1,fe))*(1-Y*.92),be=d*(1.12-.78*jn(1,fe)**.8)-Y*d*.2,ke=g*(.12+.42*jn(1,fe)**.9)+bs(T*6)*I*.012-Y*g*.13,K=wr(d,g*1.25)*1.12,he=wr(0,jn(1,(T-ut.boss)/(ut.jump+1.2-ut.boss)))**.8,Ae=d*.97+K*(.5-.8*he),ce=g*(.52-.32*he);T>ut.boss&&(r.globalCompositeOperation="lighter",w(Ae+d*.36,ce+I*.2,I*.8,"#23d9ff",.5),r.globalCompositeOperation="source-over",b(o,Ae,ce,K,.02*bs(T))),r.globalCompositeOperation="lighter",w(be+j*.24,ke+j*.3,j*.62,"#ff8a24",.75+.2*bs(T*40)),r.globalCompositeOperation="source-over";for(let Ce=0;Ce<2;Ce++)S.push({x:be+j*.24,y:ke+j*.32,vx:(.25+an()*.5)*I,vy:(.1+an()*.5)*I,t:.5});if(b(a,be,ke,j,.12*bs(T*5)+Y*.4),T>ut.boss+.5&&T<ut.jump&&an()<M*7){let Ce=be+(an()-.5)*I*.5,Be=ke+(an()-.35)*I*.5,rt=Ae-d*.18,Xe=ce+I*.1,jt=q1(Ce-rt,Be-Xe)||1;v.push({x:rt,y:Xe,vx:(Ce-rt)/jt*I*2.4,vy:(Be-Xe)/jt*I*2.4,t:jt/I/2.4,end:[Ce,Be]}),e("pew",.2,.55+an()*.25)}y(be+j*.24,ke+j*.3,.34*(1-Y)+1.2*Y*(1-Y),"#ffb861")}r.globalCompositeOperation="lighter";for(let Y of v){if(Y.t-=M,Y.x+=Y.vx*M,Y.y+=Y.vy*M,Y.t<=0&&!Y.gone){Y.gone=!0;for(let j=0;j<14;j++){let be=an()*2*yo;S.push({x:Y.x,y:Y.y,vx:gT(be)*I*.4*an(),vy:bs(be)*I*.4*an(),t:.45,big:!0})}}if(!Y.gone)for(let[j,be]of[[.017,"#ff1f3c"],[.006,"#ffe9e2"]])r.strokeStyle=be,r.lineWidth=I*j,r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(Y.x-Y.vx*.04,Y.y-Y.vy*.04),r.stroke()}for(let Y of S)Y.t-=M,Y.x+=Y.vx*M,Y.y+=Y.vy*M,Y.t>0&&w(Y.x,Y.y,I*(Y.big?.03:.022)*Y.t*2,Y.big?"#ffd27a":"#ff7a1e",Y.t*2);r.globalCompositeOperation="source-over";for(let Y of[v,S])for(let j=Y.length;j--;)(Y[j].gone||Y[j].t<=0)&&Y.splice(j,1);let ve=wr($>=0?.95*Math.exp(-$*7):0,qi(T,ut.jump+.4,ut.jump+.85));ve>.01&&(r.setTransform(1,0,0,1,0,0),r.globalAlpha=ve,r.fillStyle="#fff8e6",r.fillRect(0,0,d,g),r.globalAlpha=1)}function L(){if(m)return;let T=(s()-u)/1e3,M=jn(.05,wr(0,T-l));if(l=T,R(),N(T,M),!i){if(_("rise",T,ut.slam-.62,"dash",.5,.55),_("slam",T,ut.slam,"blam",.95,.6),_("slam2",T,ut.slam+.02,"crash",.35,.6),_("chair",T,ut.chase+.1,"launch",.55,.9),_("boss",T,ut.boss,"orbit",.55,.45),_("hyper",T,ut.jump,"dash",.9,.42),_("bang",T,ut.jump+.55,"blam",.7,1.1),T>=ut.out){m=!0,t();return}x=requestAnimationFrame(L)}}let E=()=>{i&&!m&&(R(),N(20,0))};return i?(R(),N(20,0),c.addEventListener("load",E),addEventListener("resize",E)):L(),()=>{m=!0,cancelAnimationFrame(x),removeEventListener("resize",E)}}function Aa(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new on;c.morphTargetsRelative=a;let h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,g=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[l].length!==n[0].morphAttributes[l].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+l+'" morph attribute.'),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let l;if(t)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let l=0;l<g.count;++l)f.push(g.getX(l)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Z1(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let g=[];for(let x=0;x<o[u].length;++x)g.push(o[u][x][d]);let l=Z1(g);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(l)}}}return c}function Z1(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?li:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new tn(o,t,i),c=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,g=u.count;d<g;d++)for(let l=0;l<t;l++){let x=u.getComponent(d,l);a.setComponent(d+f,l,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var ST=new Float64Array(1),$4=new Int32Array(ST.buffer);var{sin:Ii,cos:Ea,PI:Pn}=Math;function J1(n,e){let{cylinder:t,stamp:i,painted:s,lit:r,box:o,glow:a,flat:c,ao:h,pool:u,geo:f,material:d,mesh:g,scene:l,mat:x,maps:m,machines:p,light:v,add:S,color:_,edge:R,black:w,gold:y,ivory:b,blue:N,tint:L,decal:E,slogans:T}=e,{level:M,room:I}=n,{w:U,h:z}=I,k=M===0||M===6,H=M===2,B=L(_,.21),W=L(_,.67),oe=x({map:v,color:_,...S,opacity:.76}),ue=x({map:m[n.data.emblem],alphaTest:.18});for(let ke of I.terrain){if(ke.style!=="post")continue;let{x:K,z:he,height:Ae,rx:ce}=ke;if(c(u,K,.019,he,4.1,4.1),k){t(K,Ae/2,he,.79*ce,Ae,w,!1,.68*ce);for(let Ce=0;Ce<12;Ce++){let Be=Ce*Pn/6;t(K+Ea(Be)*.74*ce,Ae*.53,he+Ii(Be)*.74*ce,.055,Ae-.68,Ce%3===0?y:W,Ce%3===0,.042,7)}for(let Ce of[.14,.36,.69,Ae-.89,Ae-.63,Ae-.26])t(K,Ce,he,ce,.21,W,!1,ce*.94),t(K,Ce+.105,he,ce,.035,b,!0);t(K,Ae+.13,he,ce*1.24,.56,w,!1,ce*1.38),t(K,Ae+.14,he,ce*1.28,.16,_,!0),t(K,(Ae+7.5)/2,he,.36,7.5-Ae,B)}else if(M===8){o(K,Ae*.5,he,ce*1.94,Ae,ce*1.94,w);for(let Ce of[-1,1]){for(let Be=0;Be<5;Be++){let rt=.58+Be*1.02;o(K,rt,he+Ce*.97*ce,1.76*ce,.955,.06,Be%2?1916246:3166832),o(K,rt+.26,he+Ce*(ce+.03),.68,.087,.093,W),o(K,rt+.29,he+Ce*(ce+.055),.63,.036,.065,b,!0),o(K,rt-.17,he+Ce*(ce+.01),.61,.23,.041,Be===4?R:10076103);for(let Xe of[0,1])o(K,rt-.13-.08*Xe,he+Ce*(ce+.034),Xe?.27:.44,.036,.013,w)}for(let Be of[-1,1])o(K+Be*.92*ce,Ae*.5,he+Ce*.96*ce,.041,Ae-.03,.08,_,!0);E(ue,K+Ce*(ce+.01),3.68,he,1.36,1.36,Ce*Pn/2)}o(K,Ae-.09,he,2*ce,.13,2*ce,_,!0);for(let Ce=0;Ce<6;Ce++){let Be=Ii(Ce*1.5+K+he)*.24;o(K,Ae+.09+Ce*.173,he,1.14,.155,.85,b,!1,Be),o(K,Ae+.166+Ce*.173,he,1.18,.024,.92,Ce%2?R:W,!1,Be)}}else if(M===4||M===7){for(let Ce of[-1,1])for(let Be of[-1,1]){let rt=Be===1?0:Pn/2;t(K+Ce*ce*.77,3.56,he+Be*ce*.77,.071,7.12,W);for(let Xe=0;Xe<8;Xe++)o(K+Ce*Ii(rt)*ce*.77,.45+.88*Xe,he+Ce*Ea(rt)*ce*.77,Math.hypot(1.54*ce,.89),.051,.051,Xe%2?_:B,!0,rt,Xe%2?.76:-.76)}if(M===4){o(K,1.3,he,2*ce,2.6,2*ce,w);for(let Ce of[-1,1])for(let Be of[.66,1.86])for(let rt=0;rt<4;rt++){let Xe=.58-.14*rt;i(rt===1?r:s,new Lt(Xe,Xe,.06,24).rotateX(Pn/2),[3817819,R,1446696,5261147][rt],K,Be,he+Ce*(ce+rt*.062))}}}else{t(K,.5*Ae,he,ce,Ae,M===2?R:w,!1,ce,10);for(let Ce of[.21,.44,2.75,3.09,Ae-.44,Ae-.09])t(K,Ce,he,ce*1.1,.17,w),t(K,Ce+.012,he,ce*1.13,.054,_,!0);for(let Ce of[-1,1])if(E(ue,K,1.63,he+Ce*(ce+.016),ce*1.46,ce*1.46,Ce===1?0:Pn),M===3||M===5||M===9)for(let Be=0;Be<11;Be++)o(K+Ce*(ce+.014),.59+Be*.174,he,.034,.078,ce*1.18,Be%4?_:R,!0),o(K+Ce*ce*.82,.59+Be*.174,he+ce*.64,.095,.081,.09,Be%3?R:b,!0)}a(_,K,3.17,he,2.53,.48)}let Ve=M===1?4.63:4.96,$=-z*.69,fe=new ft;l.add(fe),fe.position.set(0,Ve,$);let ve=d({color:y,emissive:8406551,flatShading:!0}),Y=x({color:b});function j(ke,K,he=0,Ae=0,ce=0){return g(K,f(ke),he,Ae,ce,fe)}function be(ke,K,he){return j(new Ri(ke,K,8,48),he)}if(M===0){j(new Lt(1.14,1.04,.55,16),ve,0,-.29);for(let ke of[-.55,-.07])be(1.11,.058,Y).rotation.x=Pn/2;for(let ke=0;ke<10;ke++){let K=ke*Pn/5,he=ke%2?.64:1.12;j(new mr(.46,he,4),ve,Ii(K)*1.134,he*.5-.12,Ea(K)*1.134).rotation.y=K,j(new ga(.115),Y,Ii(K)*1.13,he-.07,Ea(K)*1.13),j(new ga(.166),x({color:16719984}),Ii(K)*1.14,-.3,Ea(K)*1.14)}fe.rotation.x=.21}else if(M===1)j(new Lt(1.72,1.72,.14,48),ve),j(new ms(1.73,48),x({map:m.planet,side:Kt}),0,.079).rotation.x=-Pn/2,be(2.03,.031,Y).rotation.x=Pn/2,be(2.24,.023,x({color:N})).rotation.x=1.29,j(new Cl(.29,1),ve,2.04),fe.rotation.x=.47;else if(M===3||M===7){let ke=j(new Pl(1,32,16),M===3?ve:Y);ke.scale.y=M===3?1.33:1;for(let K=0;K<3;K++)be(1.53+K*.23,.032,x({color:K===1?R:_})).rotation.set(1.22,.6,K*Pn/3)}else if(M===8){let ke=x({color:529197}),K=x({color:_});j(new Lt(1.41,1.41,.23,48).rotateX(Pn/2),ke),be(1.41,.092,ve),be(1.56,.026,K);for(let Xe=0;Xe<12;Xe++){let jt=Xe*Pn/6;j(new Mt(Xe%3?.063:.13,Xe%3?.15:.26,.03),Xe%3?Y:K,1.18*Ii(jt),1.18*Ea(jt),.136).rotation.z=-jt}let he=(Xe,jt,sn,En)=>j(new Mt(jt,Xe,.04).translate(0,Xe*.5-.09,0),sn,0,0,En),Ae=he(.81,.14,Y,.18),ce=he(1.16,.094,K,.23),Ce=he(1.39,.037,x({color:16730692}),.28);j(new Lt(.121,.121,.09,20).rotateX(Pn/2),ve,0,0,.31);let Be=0,rt=0;p.push(Xe=>{Be+=Math.max(0,Xe-rt)*(n.host.enraged?2:1),rt=Xe,K.color.set(n.host.enraged?16736399:_),Ae.rotation.z=-Pn*(9+Be/60)/6,ce.rotation.z=-Pn*Be/30,Ce.rotation.z=-Pn*Be*2})}else be(1.39,.094,ve),be(1.58,.028,Y),j(new ms(1.38,48),x({color:w})),j(new yt(2.24,2.24),ue,0,0,.05);if(a(_,0,0,0,5.84,.38,fe),p.push(ke=>{fe.position.y=Ve+.17*Ii(ke*1.9),fe.rotation.y=M===0||M===1||M===3||M===7?ke*.61:.38*Ii(ke*1.41),fe.rotation.z=.132*Ii(ke*1.32)}),!H)for(let ke of[-1,1]){let K=ke*z*.48;o(0,6.76,K,1.85*U,.48,.67,w),o(0,6.52,K,1.85*U,.072,.74,R,!0);for(let he=-3;he<=3;he++){let Ae=he*U*.244;t(Ae,6.23,K,.37,.55,w,!1,.26),t(Ae,5.99,K,.345,.097,_,!0),E(oe,Ae,5.97,K+.33,2.74,2.74),c(u,Ae,.018,K,5.73,4.2)}}if(M===4)for(let ke of[-1,1])for(let K=0;K<11;K++){let he=ke*(2.56+K*.52),Ae=g(x({color:K%3===0?R:_}),f(new Mt(.34,1,.22)),he,2.36,-8.6);p.push(ce=>{let Ce=.37+(1+Ii(K*.81+ce*7))*(.46+n.host.pulse*2.52);Ae.scale.y=Ce,Ae.position.y=1.4+Ce/2})}if(M===5||M===3)for(let ke of[-1,1]){let K=ke*(M===3?6.66:4.21);o(K,5.21,0,.45,.41,z*1.8,w),o(K,5,0,.46,.073,z*1.8,_,!0);for(let he=0;he<5;he++){let Ae=z*(he-2)*.335;t(K,4.66,Ae,.029,.79,b);let ce=new zt(new kt({map:m[M===5?5:2],transparent:!0,depthWrite:!1}));l.add(ce),e.surface.push(ce.material),ce.position.set(K,3.93,Ae),ce.scale.setScalar(1.07),p.push(Ce=>{ce.material.rotation=.14*Ii(Ce*2+he)})}}for(let ke of[-1,1]){let K=ke*(U-.49);o(K,3.97,0,.15,1.04,8,w),E(T[ke<0?0:1],K-ke*.085,3.97,0,7.68,.92,-ke*Pn/2)}}var{PI:Yi,sin:jp,cos:MT,abs:iI,max:Qp,min:wT}=Math,TT=[["GAL   /   OFFICE OF GAL","APPEALS  \u2191  ALSO GAL"],["END OF THE WORLD","NO ROUND TRIPS"],["PHUKET   /   FIGHT CLUB","BREAD IS A BANNED SUBSTANCE"],["INFERENCE LAB","COST PER EGG   $50,000"],["DANIEL   /   LIVE","FEAT. DANIEL ON DRUMS"],["RIBEYE CONTROL","PASSPORTS OPEN AT THE COW"],["TERMINAL 1A","ECONOMY  \u2193  SEE OTHER PLANE"],["LUX OPEN","11 \u2013 0   /   STILL WARMING UP"],["ROOM 09   /   QUICK SYNC","SLIDE 1 OF 614   /   WELCOME"],["MODEL WEIGHTS   /   DO NOT SIT","CONTEXT WINDOW   \u2191   SEA VIEW"]];function K1(n,{scene:e,mat:t,maps:i,canvas:s,surface:r,machines:o,shadows:a}){let{room:c,data:h}=n,{w:u,h:f}=c,{color:d,base:g}=h,l=n.level,x=["#fc52bd","#04a7e1","#df1832","#25dace","#ff2172","#f22645","#bd4a68","#53d1fa","#fd8a45","#2fe6e0"][l],m="#5bffff",p="#fff4c4",v="#ffae30",S="#0c0c22",_=(Z,D)=>new Ye(Z).multiplyScalar(D),R=new Map,w=(Z={})=>{let D=new Dl(Z);return r.push(D),D},y=w({vertexColors:!0,flatShading:!0}),b=t({vertexColors:!0});e.add(new ho(13820415,14990335,1.41));let N=new vr(16772570,2.21);N.position.set(6,13,9),e.add(N);let L=new vr(d,1.64);L.position.set(-7,4,-5),e.add(L);let E=new Fs(16755298,0,5.25);e.add(E),o.push(Z=>{let D=n.p;E.position.set(D.x+jp(D.a)*.9,D.y+.7,D.z-MT(D.a)*.9),E.intensity=Qp(0,1-10*(Z-n.shotAt))*6});let T=Z=>(r.push(Z),Z);function M(Z,D,xe,_e,we,ne=e){let Ze=new je(D,Z);return ne.add(Ze),Ze.position.set(xe,_e,we),Ze}function I(Z,D,xe,_e,we,ne,Ze=0){D.rotateY(Ze),D.translate(_e,we,ne);let Le=new Ye(xe),Ue=D.attributes.position,P=new tn(new Float32Array(3*Ue.count),3);for(let A=0;A<Ue.count;A++)P.setXYZ(A,Le.r,Le.g,Le.b);D.setAttribute("color",P),R.has(Z)||R.set(Z,[]),R.get(Z).push(D)}function U(Z,D,xe,_e,we,ne,Ze,Le=!1,Ue=0,P=0){I(Le?b:y,new Mt(_e,we,ne).rotateZ(P),Ze,Z,D,xe,Ue)}function z(Z,D,xe,_e,we,ne,Ze=!1,Le=_e,Ue=16){I(Ze?b:y,new Lt(Le,_e,we,Ue),ne,Z,D,xe)}function k(Z,D,xe,_e,we,ne,Ze=0){I(Z,new yt(we,ne).rotateX(-Yi/2),16777215,D,xe,_e,Ze)}function H(Z,D,xe,_e,we,ne,Ze=0){I(Z,new yt(we,ne),16777215,D,xe,_e,Ze)}let B={transparent:!0,depthWrite:!1,blending:gt},W=s(128,128,Z=>{let D=Z.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#ffffffff"),D.addColorStop(.29,"#ffffff73"),D.addColorStop(.62,"#ffffff22"),D.addColorStop(1,"#ffffff00"),Z.fillStyle=D,Z.fillRect(0,0,128,128)}),oe=new Map;function ue(Z,D,xe,_e,we,ne=.6,Ze=e){let Le=Z+":"+ne;if(!oe.has(Le)){let P=new kt({map:W,color:Z,opacity:ne,...B});r.push(P),oe.set(Le,P)}let Ue=new zt(oe.get(Le));return Ue.position.set(D,xe,_e),Ue.scale.setScalar(we),Ze.add(Ue),Ue}let Ve=t({map:W,color:d,...B,opacity:.55}),$=t({map:a,transparent:!0,opacity:.91,depthWrite:!1}),fe=t({map:W,color:m,...B,opacity:.7}),ve=s(512,512,(Z,D)=>{Z.fillStyle=S,Z.fillRect(0,0,D,D);for(let xe=0;xe<4;xe++)for(let _e=0;_e<4;_e++){let we=xe*128,ne=_e*128;Z.fillStyle=g,Z.fillRect(we+1,ne+1,126,126),Z.fillStyle=(xe+_e)%2?"#b9b5fa1a":"#15123738",Z.fillRect(we+1,ne+1,126,126),Z.fillStyle="#fafaff40",Z.fillRect(we+2,ne+2,124,2),Z.fillRect(we+2,ne+2,2,124),Z.fillStyle="#00002175",Z.fillRect(we+2,ne+123,124,3);for(let Ze=0;Ze<12;Ze++)Z.fillRect(we+8+Ze*9,ne+106,5,5);Z.fillStyle=d+"60";for(let Ze of[8,116])for(let Le of[8,116])Z.fillRect(we+Ze,ne+Le,4,4)}});ve.wrapS=ve.wrapT=Us,ve.anisotropy=8;let Y=w({map:ve}),j=s(512,256,Z=>{let D=Z.createLinearGradient(0,0,0,256);D.addColorStop(0,"#09091d"),D.addColorStop(.3,g),D.addColorStop(.75,"#131426"),D.addColorStop(1,"#000211"),Z.fillStyle=D,Z.fillRect(0,0,512,256),Z.lineWidth=6,Z.strokeStyle=S,Z.strokeRect(4,2,504,252),Z.strokeStyle=d+"72",Z.lineWidth=2,Z.strokeRect(24,38,464,184);for(let we=0;we<2;we++){let ne=we*398+30;Z.fillStyle="#000519",Z.fillRect(ne,48,55,148);for(let Ze=0;Ze<8;Ze++)Z.fillStyle="#384364",Z.fillRect(ne+2,53+Ze*18,51,8),Z.fillStyle="#73779c",Z.fillRect(ne+2,53+Ze*18,51,2)}for(let we of[102,389])for(let ne of[51,169])Z.fillStyle="#737290",Z.fillRect(we,ne,14,14);Z.fillStyle=d,Z.fillRect(29,14,451,5),Z.fillStyle=x,Z.fillRect(25,228,462,6),Z.save(),Z.translate(256,128);for(let we=0;we<4;we++)Z.rotate(Yi/2),Z.fillStyle=d+"70",Z.fillRect(-64,-64,105,4);let xe=i[h.emblem],_e=xe.image;Z.drawImage(_e,_e.width*xe.offset.x,_e.height*(1-xe.offset.y-xe.repeat.y),_e.width*xe.repeat.x,_e.height*xe.repeat.y,-52,-52,104,104),Z.restore()});j.wrapS=Us,j.anisotropy=4;let be=w({map:j}),ke=s(256,512,(Z,D,xe)=>{Z.fillStyle="#13152a",Z.fillRect(0,0,D,xe);for(let _e of[6,231]){Z.fillStyle=d,Z.fillRect(_e,0,19,xe),Z.fillStyle=S;for(let we=0;we<512;we+=32)Z.fillRect(_e,we,19,9)}for(let _e=8;_e<xe;_e+=32)Z.fillStyle="#343249",Z.fillRect(33,_e,190,8);for(let _e=0;_e<3;_e++)Z.strokeStyle=_e===1?"#fffdd1":d,Z.lineWidth=16,Z.beginPath(),Z.moveTo(63,_e*153+125),Z.lineTo(128,_e*153+66),Z.lineTo(193,_e*153+125),Z.stroke()});ke.anisotropy=8;let K=t({map:ke});function he(Z){let D=s(768,110,(xe,_e,we)=>{xe.fillStyle="#08091b",xe.fillRect(0,0,_e,we),xe.fillStyle=x,xe.fillRect(0,0,_e,6),xe.fillRect(0,104,_e,6),xe.font="67px Display",xe.textAlign="center",xe.fillStyle=p,xe.fillText(Z,384,79,705),xe.fillStyle=d;for(let ne of[7,748])xe.fillRect(ne,17,13,76)});return D.anisotropy=4,t({map:D})}let Ae=TT[l].map(he);for(let Z of c.terrain){let{x:D,z:xe,rx:_e,rz:we,height:ne,style:Ze}=Z,Le=_e*2,Ue=we*2;if(k($,D,.006,xe,Le*1.83+1.5,Ue*1.83+1.5),Ze==="post")continue;let P=new Mt(Le,ne,Ue),A=P.attributes.position,V=P.attributes.uv;for(let se=0;se<A.count;se++){let Q=Ur(Z,D+A.getX(se),xe+A.getZ(se));A.setY(se,A.getY(se)>0?Qp(.002,Q):0);let ee=Math.floor(se/4);V.setX(se,V.getX(se)*Qp(1,Math.round((ee<2?Ue:Le)/2.48)))}P.computeVertexNormals(),I(be,P,16777215,D,0,xe);let re=new yt(Le+.012,Ue+.012).rotateX(-Yi/2),ie=re.attributes.position,pe=re.attributes.uv;for(let se=0;se<ie.count;se++){let Q=pe.getX(se),ee=pe.getY(se);ie.setY(se,Ur(Z,D+ie.getX(se),xe+ie.getZ(se))+.009),Ze==="deck"?pe.setXY(se,Q*Le/4,ee*Ue/4):Z.az>0?pe.setXY(se,1-Q,1-ee):Z.ax&&pe.setXY(se,ee,Z.ax>0?Q:1-Q)}if(re.computeVertexNormals(),I(Ze==="deck"?Y:K,re,16777215,D,0,xe),Ze!=="ramp"){for(let se of[-1,1]){for(let[Q,ee,ye]of[[ne-.12,.14,S],[ne-.057,.054,d],[.068,.048,x]])U(D,Q,xe+se*we,Le+.045,ee,.035,ye,!0),U(D+se*_e,Q,xe,.035,ee,Ue+.045,ye,!0);U(D,ne+.024,xe+se*(we-.108),Le-.13,.018,.038,d,!0),U(D+se*(_e-.108),ne+.024,xe,.038,.018,Ue-.13,d,!0),Ue>7&&Math.sign(D)!==se&&H(Ae[D<0?1:0],D+se*(_e+.028),.68,xe,4.45,.61,se*Yi/2)}Le>=5&&xe!==0&&H(Ae[xe>0?1:0],D,ne*.51,xe-Math.sign(xe)*(we+.031),wT(Le-.6,5.2),.64,xe<0?0:Yi)}}let ce=s(384,384,Z=>{Z.translate(192,192);for(let[D,xe,_e]of[[182,8,m],[166,15,"#187dab"],[141,4,p]])Z.beginPath(),Z.arc(0,0,D,0,2*Yi),Z.lineWidth=xe,Z.strokeStyle=_e,Z.stroke();for(let D=0;D<4;D++){Z.rotate(Yi/2),Z.lineWidth=15,Z.strokeStyle=m;for(let xe of[84,120])Z.beginPath(),Z.moveTo(-46,xe-35),Z.lineTo(0,xe),Z.lineTo(46,xe-35),Z.stroke()}}),Ce=t({map:ce,alphaTest:.4}),Be=t({color:m,...B}),rt=T(new Ri(.858,.018,5,32).rotateX(Yi/2));for(let{x:Z,z:D}of c.pads){z(Z,.035,D,1,.07,S),z(Z,.047,D,1.018,.028,m,!0),k(Ce,Z,.076,D,1.97,1.97),k(fe,Z,.081,D,3.6,3.6);let xe=M(Be,rt,Z,.2,D);ue(m,Z,.18,D,1.97,.58),o.push(_e=>{let we=_e*1.32%1;xe.position.y=.12+.46*we,xe.scale.setScalar(1-.32*we),Be.opacity=.81*(1-we)})}let Xe=s(192,192,(Z,D,xe)=>{Z.fillStyle=S,Z.beginPath(),Z.arc(96,96,92,0,2*Yi),Z.fill(),Z.lineWidth=8,Z.strokeStyle=v,Z.stroke(),Z.fillStyle=p,Z.textAlign="center",Z.font="96px Impactful",Z.fillText("2\xD7",96,136)}),jt=T(new ms(.435,32)),sn=t({map:Xe}),En=T(new Lt(.46,.46,.125,24).rotateX(Yi/2)),ii=w({color:v,emissive:8139778,flatShading:!0});for(let Z of c.prizes){let{x:D,z:xe,y:_e}=Z,we=new ft;e.add(we),we.position.set(D,0,xe),M(ii,En,0,0,0,we);for(let ne of[-1,1])M(sn,jt,0,0,.067*ne,we).rotation.y=ne<0?Yi:0;ue(v,0,0,0,2.66,.67,we),k(Ve,D,_e+.032,xe,2.2,2.2),o.push(ne=>{we.visible=!Z.wait&&Math.hypot(D-n.host.x,xe-n.host.z)>1.25,we.position.y=_e+.87+.128*jp(ne*3.82+D),we.rotation.y=ne*2.14+D,we.rotation.z=.145*jp(3*ne)})}J1(n,{surface:r,cylinder:z,stamp:I,painted:y,lit:b,box:U,glow:ue,flat:k,ao:$,pool:Ve,geo:T,material:w,mesh:M,scene:e,mat:t,maps:i,machines:o,light:W,add:B,color:d,edge:x,black:S,gold:v,ivory:p,blue:m,tint:_,decal:H,label:he,slogans:Ae});for(let[Z,D]of R){let xe=T(Aa(D));M(Z,xe,0,0,0);for(let _e of D)_e.dispose()}}var{hypot:$1,min:jl,max:AT,sin:ET,PI:lI}=Math,Ql=130;function j1(n,e){e.road=n(64,64,(t,i,s)=>{t.fillStyle="#ffffff66",t.fillRect(0,0,i,s),t.fillStyle="#fff",t.fillRect(0,0,7,s),t.fillRect(i-7,0,7,s),t.lineWidth=11,t.strokeStyle="#fff",t.lineJoin="miter",t.beginPath(),t.moveTo(13,16),t.lineTo(i/2,42),t.lineTo(i-13,16),t.stroke()}),e.road.wrapT=Us}function RT(n){let e=new on,t=new tn(new Float32Array(Ql*6),3),i=new tn(new Float32Array(Ql*4),2),s=[];for(let o=0;o<Ql-1;o++)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);e.setAttribute("position",t),e.setAttribute("uv",i),e.setIndex(s);let r=new je(e,new xt({map:n.road,transparent:!0,depthWrite:!1,side:Kt,color:Dt.dodge}));return r.frustumCulled=!1,r.renderOrder=2,r}function Q1(n){let e=new ft,t=RT(n),i=new zt(new kt({map:n.ring,transparent:!0,depthWrite:!1,color:Dt.dodge,blending:gt}));i.renderOrder=4,e.add(t,i);let s=0,r=0;function o(a,c,h){let u=t.geometry.attributes.position,f=t.geometry.attributes.uv,d=jl(Ql,c.length),g=0;for(let l=0;l<d;l++){let x=c[AT(0,l-1)],m=c[jl(d-1,l+1)],p=c[l],v=m.x-x.x,S=m.z-x.z,_=$1(v,S)||1;l&&(g+=$1(p.x-c[l-1].x,p.z-c[l-1].z));let R=Je(a.room,p.x,p.z,0,p.y+.1)+.075,w=S/_*h/2,y=-v/_*h/2;u.setXYZ(l*2,p.x-w,R,p.z-y),u.setXYZ(l*2+1,p.x+w,R,p.z+y),f.setXY(l*2,0,g/.62),f.setXY(l*2+1,1,g/.62)}u.needsUpdate=f.needsUpdate=!0}return e.sync=(a,c,h)=>{let u=Uo(a,c);if(e.visible=!!u?.path,!e.visible)return;let f=u.hit?.36:.11;(s!==u.version||r!==f)&&(s=u.version,r=f,o(a,u.path,f));let d=jl(Ql,u.path.length),g=0,l=d-1;for(;g<d-2&&u.path[g+1].t<=u.past;)g++;if(u.hit)for(;l>g+1&&u.path[l-1].t>u.past+u.t+.12;)l--;t.geometry.setDrawRange(g*6,(l-g)*6);let x=1-jl(1,u.t/1.1),m=Vs(c)===Dt.back?Dt.back:Dt.dodge;t.material.color.setHex(u.hit?m:Dt.safe),i.material.color.setHex(m),t.material.opacity=u.hit?.62+.3*x+.08*ET(h*22):.5,i.visible=u.hit&&!c.lob,i.visible&&(i.position.set(c.x,c.y,c.z),i.scale.setScalar(.62+1.15*jl(1,u.t)),i.material.opacity=.5+.5*x,i.material.rotation=h*3)},e}var{sin:gi,cos:em,PI:ec,min:hf,max:cf,hypot:CT}=Math,Zi=(n,e,t)=>{let i=hf(1,cf(0,(t-n)/(e-n)));return i*i*(3-2*i)},ey=[.4,.68,1];function ty(n,e){e.smoke=n(48,48,t=>{for(let i=0;i<26;i++){let s=i*2.4,r=1.1*Math.sqrt(i)*2.6,o=9.5-i*.17;t.fillStyle=i%3?"#ffffff3a":"#d9d5ea40",t.beginPath(),t.arc(24+em(s)*r,24+gi(s)*r,o,0,2*ec),t.fill()}}),e.smoke.magFilter=Pt,e.halo=n(128,128,t=>{let i=t.createRadialGradient(64,64,2,64,64,63);i.addColorStop(0,"#fff"),i.addColorStop(.25,"#ffffffb0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,128,128)}),e.beams=n(256,256,t=>{t.translate(128,128);let i=t.createRadialGradient(0,0,8,0,0,127);i.addColorStop(0,"#ffffffd0"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i;for(let s=0;s<14;s++){let r=s*ec/7,o=.07+.05*(s%3);t.beginPath(),t.moveTo(0,0),t.lineTo(em(r-o)*128,gi(r-o)*128),t.lineTo(em(r+o)*128,gi(r+o)*128),t.fill()}}),e.blank=n(4,4,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s)})}function IT(n,e,t=8.5){let i=0;Rt.booms.forEach((r,o)=>{if(n<r)return;let a=hf(1,(n-r)/.34),c=o?ey[o-1]:0;i=c+(ey[o]-c)*(1+1.7*(a-1)**3+.7*(a-1)**2)});let s=Zi(Rt.shrink,Rt.reveal,n);return i*t+(e-i*t)*s}function ny(n){let e=new ft,t=(u,f,d,g)=>{let l=new zt(new kt({map:u,transparent:!0,depthWrite:!1,depthTest:!1,color:d,opacity:0,...g?{blending:gt}:{alphaTest:.012}}));return l.renderOrder=f,e.add(l),l},i=new je(new yt(1,1),new xt({map:n.blank,color:197132,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));i.renderOrder=5,e.add(i);let s=t(n.beams,6,16758344,!0),r=t(n.halo,6,16762726,!0),o=t(n.sasson0,8,459791),a=Array.from({length:34},(u,f)=>{let d=f%2;return{s:t(n.smoke,d?9:7,16777215),front:d,side:gi(f*12.9)*.5+(f%7-3)*.74,y:.2+(f*.618%1)**1.5*4.4,size:1.9+f*.37%1*2.1,at:f*.271%1*1.15,spin:(f%5-2)*.12,tilt:f*1.7}}),c=Array.from({length:12},(u,f)=>{let d=new je(new yt(1,1),new xt({map:n.smoke,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0}));return d.rotation.x=-ec/2,d.renderOrder=9,e.add(d),{m:d,side:(f%6-2.5)*1.45,near:f<6?1.1:2.3+.5*gi(f*3),size:3.4+f%3}}),h=Array.from({length:32},(u,f)=>({s:t(n.blank,10,f%4?16763730:5894911,!0),k:f*.618%1,side:(f*.383%1-.5)*7,v:.16+f*.27%1*.2}));return e.sync=(u,f,d,g)=>{let l=u.t,x=CT(u.x-f.x,u.z-f.z)||1,m=(u.x-f.x)/x,p=(u.z-f.z)/x,v=hf(x,5.4),S=x-v,_=hf(u.y,f.y),R=1.2,w=(M,I,U,z,k=1)=>M.position.set(u.x-p*I-m*(z+S*k),u.y+(_-u.y)*k+U,u.z+m*I-p*(z+S*k)),y=Zi(.9,2,l),b=Zi(Rt.shrink,Rt.hello,l),N=Zi(1.7,3.4,l)*(1-b);i.position.copy(d.position),i.quaternion.copy(d.quaternion),i.translateZ(-.1),i.scale.set(.9,.5,1),i.material.opacity=.7*Zi(.15,1.2,l)*(1-Zi(Rt.reveal,Rt.fight-.3,l));let L=1-Zi(Rt.shrink,Rt.reveal,l),E=.865+f.y-_+v*Math.tan(d.fov*ec/360)*.93,T=IT(l,g,E/.7);w(s,0,2.7*R,-.7),s.scale.setScalar((12+gi(l*1.3))*R),s.material.rotation=l*.11,s.material.opacity=.62*N,w(r,0,2.6*R,-.6),r.scale.setScalar((8.8+.35*gi(l*2.1))*R),r.material.opacity=.92*N,o.visible=l>=Rt.booms[0]&&l<Rt.reveal,w(o,0,T*.469,0,L),o.scale.setScalar(cf(.01,T)),o.material.opacity=.97;for(let M of a){let I=Zi(Rt.smoke+M.at,Rt.smoke+M.at+1.1,l),U=b*b,z=M.size*(.45+.55*I+.7*U)*R;w(M.s,M.side*(.6+.4*I+1.5*U)*R,cf(z*.36,M.y*(.35+.65*I)*R)+.9*U+.1*gi(l*1.1+M.tilt),M.front?.7+.5*gi(M.tilt):-.35),M.s.scale.setScalar(z),M.s.material.rotation=M.tilt+l*M.spin,M.s.material.opacity=y*I*(1-b)*(M.front?M.y>1.9?.34:.72:.85);let k=N*cf(0,1-Math.abs(M.side)/3.2);M.s.material.color.setRGB(.42+.5*k,.4+.27*k,.56-.12*k)}for(let[M,I]of c.entries()){let U=Zi(Rt.smoke+.3,Rt.smoke+2,l)*(1-b);w(I.m,(I.side+.3*gi(l*.5+M))*R,.05+M*.006,I.near*(.5+.5*U)),I.m.rotation.z=M*1.9+l*.07,I.m.scale.setScalar(I.size*R*(.6+.4*U)),I.m.material.opacity=.62*U,I.m.material.color.setRGB(.42+.4*N,.4+.2*N,.56-.1*N)}for(let M of h){let I=(M.k+l*M.v)%1;w(M.s,(M.side*(1-.35*I)+.35*gi(l*2+M.k*20))*R,I*5.4,.3*gi(M.k*40)),M.s.scale.setScalar(.035+.05*(M.k*7%1)),M.s.material.opacity=Zi(1.4,2.4,l)*(1-Zi(Rt.reveal,Rt.fight,l))*gi(I*ec)}},e}function iy(n,e){let t=n.look==="gold",i=t?8:0;return n.mode==="out"?e-n.outAt<.42?14:15:n.mode==="strip"?t?7:6:n.mode==="entrance"?0:n.leap?i+1:n.wind>0?n.move==="stomp"?11:t?8:3:n.anim>.12?n.move==="stomp"?12:t?9:4:n.flinch>0?i+5:n.speed>.4?i+1+Math.floor(n.stride*1.6)%2:i}var tc=new G;function Pi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;tc.copy(e),tc[i]=0,tc.normalize();let h=.5*o/(o+a),u=1-tc.angleTo(n)/c;return Math.sign(tc[t])===1?u*h:a/(o+a)+h+h*(1-u)}var uf=class n extends Mt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,h=new G,u=new G(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,l=f.length/6,x=new G,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),f[p+0]=u.x*Math.sign(c.x)+h.x*r,f[p+1]=u.y*Math.sign(c.y)+h.y*r,f[p+2]=u.z*Math.sign(c.z)+h.z*r,d[p+0]=h.x,d[p+1]=h.y,d[p+2]=h.z,Math.floor(p/l)){case 0:x.set(1,0,0),g[v+0]=Pi(x,h,"z","y",r,i),g[v+1]=1-Pi(x,h,"y","z",r,t);break;case 1:x.set(-1,0,0),g[v+0]=1-Pi(x,h,"z","y",r,i),g[v+1]=1-Pi(x,h,"y","z",r,t);break;case 2:x.set(0,1,0),g[v+0]=1-Pi(x,h,"x","z",r,e),g[v+1]=Pi(x,h,"z","x",r,i);break;case 3:x.set(0,-1,0),g[v+0]=1-Pi(x,h,"x","z",r,e),g[v+1]=1-Pi(x,h,"z","x",r,i);break;case 4:x.set(0,0,1),g[v+0]=1-Pi(x,h,"x","y",r,e),g[v+1]=1-Pi(x,h,"y","x",r,t);break;case 5:x.set(0,0,-1),g[v+0]=Pi(x,h,"x","y",r,e),g[v+1]=1-Pi(x,h,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:Qn,sin:Tn,cos:df,min:Ss,max:vo,exp:sy,pow:PT}=Math,Ht=1119012,ci=4542051,Ws=12176081,Ji=593176,cy=16738828,pf=16758315,ry=34177,sm=6422517,Xs,ic,im,Ca,sc,oy,_o=0,ff=0,ay=0,tm=0,nm=0,Ra=0,nc=0;function Ki(n){let e=new ft;return n.add(e),e.userData.pieces=[[],[]],e}function Ia(n,e,t,i,s,r,o=0,a=0,c=0,h=0){let u=e.index?e.toNonIndexed():e;u.rotateX(o),u.rotateY(a),u.rotateZ(c),u.translate(i,s,r);let f=new Ye(t),d=new Float32Array(u.attributes.position.count*3);for(let g=0;g<d.length;g+=3)f.toArray(d,g);u.setAttribute("color",new tn(d,3)),n.userData.pieces[h].push(u)}function ct(n,e,t,i,s,r,o,a,c=0,h=0,u=0){Ia(n,c?new uf(r,o,a,1,c):new Mt(r,o,a),e,t,i,s,0,0,h,u)}function At(n,e,t,i,s,r,o,a=0,c=12){Ia(n,new Lt(r,r,o,c),e,t,i,s,Qn/2,0,0,a)}function rm(n){for(let[e,t]of n.userData.pieces.entries()){if(!t.length)continue;let i=e?new xt({vertexColors:!0}):new Ll({vertexColors:!0,specular:3421762,shininess:34,flatShading:!0});n.add(new je(Aa(t),i));for(let s of t)s.dispose()}delete n.userData.pieces}function mf(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new co(t);return i.colorSpace=Cn,i.magFilter=Pt,i}function ly(n){let e=Ki(Xs),t=Ki(e),i=Ki(e),s=Ki(e),r=Ki(e),o=n?ry:cy,a=n?16766309:sm,c=(...x)=>ct(e,...x);c(Ht,0,-.042,0,.138,.178,.219,.021),c(ci,0,.003,0,.141,.124,.181,.019),c(o,0,.008,.014,.148,.122,.15,.018),c(Ji,0,.013,.076,.14,.112,.052,.013),c(Ws,0,.014,.094,.129,.097,.024,.012),c(Ht,0,.015,.1,.121,.091,.02,.011),c(Ji,0,.019,.11,.108,.057,.009,.004),c(o,0,-.025,.101,.095,.01,.018,.003);for(let x of[-1,1]){let m=x*.073;c(Ht,m,0,-.035,.018,.085,.206,.005),c(o,m,.009,-.034,.023,.072,.186,.006),c(ci,m,.046,-.044,.017,.012,.155,.004),c(Ji,m*1.16,.014,-.038,.005,.027,.113);for(let p=0;p<5;p++)c(a,m*1.198,.014,-.08+p*.021,.003,.014,.012,0,0,1);for(let p of[-.021,.053])At(e,ci,x*.053,p,.111,.005,.005,0,6),At(e,Ji,x*.053,p,.114,.002,.002,0,6);c(Ht,x*.047,.074,-.036,.015,.034,.037,.004),c(a,x*.047,.08,-.016,.007,.008,.003,0,0,1)}for(let x of[-1,1]){c(Ji,x*.063,.061,-.093,.024,.015,.077,.004);for(let m=0;m<5;m++)c(pf,x*.063,.069,-.122+m*.015,.023,.003,.008,0,0,1);At(e,Ws,x*.069,.053,.069,.012,.032,0,8),At(e,Ji,x*.069,.053,.087,.007,.006,0,6),c(ci,x*.047,.071,.026,.009,.007,.089),c(Ht,x*.047,.071,.042,.014,.011,.016,.002)}c(ci,0,.053,-.152,.075,.016,.14,.003);for(let x=0;x<8;x++)c(Ht,0,.065,-.212+.015*x,.071,.015,.009);ct(t,Ji,0,.062,.005,.076,.02,.158,.005),ct(t,o,0,.074,.009,.067,.017,.129,.005);for(let x=0;x<6;x++)ct(t,Ht,0,.083,-.041+.016*x,.046,.004,.009);ct(t,a,0,.074,.075,.047,.007,.003,0,0,1),ct(s,Ht,-.076,-.065,-.014,.066,.11,.129,.012),ct(s,ci,-.083,-.051,-.014,.068,.079,.112,.008),ct(s,Ji,-.09,-.049,-.014,.064,.058,.094,.006);for(let x=-1;x<=1;x++){let m=-.014+x*.03;ct(s,a,-.122,-.047,m,.01,.041,.02,.004,0,1),ct(s,Ws,-.121,-.021,m,.013,.01,.023,.003)}ct(s,o,-.088,-.093,-.014,.073,.021,.119,.004),At(r,Ht,-.053,-.083,-.187,.043,.135),Ia(r,new Lt(.047,.058,.225,9),2630714,-.101,-.152,-.135,-.61,0,-.63),ct(r,ci,-.094,-.115,-.16,.072,.04,.091,.009,-.48),ct(r,o,-.094,-.105,-.16,.071,.012,.074,.004,-.48);for(let x=0;x<4;x++)ct(r,Ht,-.065,-.05,-.235+x*.025,.049,.068,.023,.01,-.2),ct(r,ci,-.083,-.04,-.235+x*.025,.016,.025,.021,.006,-.3);if(ct(r,3288132,-.074,-.026,-.161,.037,.077,.042,.013,-.37),n){ct(e,ry,0,-.01,-.202,.194,.143,.22,.024),ct(e,Ht,0,.046,-.218,.176,.041,.176,.013);for(let x of[-1,1]){ct(e,Ws,.049*x,.058,-.216,.063,.024,.166,.006),ct(e,Ji,.049*x,.071,-.216,.042,.006,.148,.003),ct(i,10897176,.05*x,.067,-.213,.029,.112,.122,.011),ct(i,16758088,.05*x,.069,-.213,.031,.097,.11,.009),ct(i,13070630,.05*x,.113,-.213,.047,.023,.129,.011),ct(i,16762474,.05*x,.116,-.213,.039,.023,.116,.009);for(let m=-2;m<=2;m++)ct(i,11752733,.05*x,.127,-.213+.018*m,.026,.004,.007);for(let m=-1;m<=1;m++){let p=m*.049;At(r,Ht,x*.049,p,-.375,.026,.162);for(let v=0;v<4;v++)At(r,16736790,x*.049,p,-.322-.022*v,.027,.01,1);At(r,ci,x*.049,p,-.425,.032,.042),At(r,pf,x*.049,p,-.438,.033,.011)}ct(e,Ws,x*.095,.006,-.187,.022,.106,.173,.008);for(let m=0;m<5;m++)ct(e,Ht,x*.105,.01,-.253+m*.029,.009,.077,.018,.004)}}else{At(e,ci,0,0,-.165,.069,.099),At(e,Ht,0,0,-.212,.075,.038),At(e,o,0,0,-.235,.073,.022),At(e,a,0,0,-.248,.067,.006,1);for(let x=0;x<6;x++){let m=Tn(Qn*x/3)*.046,p=df(Qn*x/3)*.046;At(i,ci,m,p,-.363,.021,.213),At(i,Ht,m,p,-.338,.017,.119),At(i,a,m,p,-.35,.018,.063,1);for(let v of[-.27,-.306,-.393,-.458])At(i,Ws,m,p,v,.022,.011)}for(let x of[-.28,-.42]){At(i,Ht,0,0,x,.077,.042),At(i,o,0,0,x,.078,.024);for(let m=0;m<12;m++){let p=Qn*m/6;ct(i,Ji,Tn(p)*.077,df(p)*.077,x,.017,.006,.026,0,-p)}}At(i,Ht,0,0,-.469,.072,.024),At(i,a,0,0,-.477,.073,.006,1)}for(let x of[e,i,s,t,r])rm(x);let h=mf(240,112),u=new je(new yt(.094,.046),new xt({map:h}));u.position.set(0,.018,.115),e.add(u);let f=mf(256,256),d=f.image.getContext("2d");d.translate(128,128);let g=d.createRadialGradient(0,0,1,0,0,124);for(let[x,m]of[[0,"#fff"],[.22,"#fffae9"],[.42,n?"#ffdc42":"#aaffff"],[.72,n?"#f94f19":"#17beff"],[1,"#20103e00"]])g.addColorStop(x,m);d.beginPath();for(let x=0;x<32;x++){let m=x*Qn/16,p=x%2?29+x*57%17:83+x*39%42;d.lineTo(p*df(m),p*Tn(m))}d.closePath(),d.fillStyle=g,d.fill(),d.globalAlpha=.4,d.fillRect(-128,-128,256,256);let l=new zt(new kt({map:f,depthTest:!1,depthWrite:!1,blending:gt}));return l.position.set(0,0,-.51),e.add(l),{root:e,wheel:i,feed:s,slide:t,arm:r,lcd:h,flash:l}}function LT(){let n=Ki(Xs),e=Ki(n),t=Ki(n),i=Ki(n),s=Ki(n),r=4016774,o=15018821,a=16775394,c=16734838,h=(...m)=>ct(n,...m);At(n,r,0,.012,-.21,.079,.43,0,18),At(n,Ht,0,.012,-.05,.086,.12,0,18),At(n,ci,0,.012,-.28,.085,.03,0,18),At(n,ci,0,.012,-.355,.085,.022,0,18),Ia(n,new Lt(.108,.08,.075,18),Ht,0,.012,-.45,-Qn/2),Ia(n,new Lt(.111,.102,.02,18),o,0,.012,-.488,-Qn/2),At(n,395023,0,.012,-.497,.09,.006,1,18);for(let m=0;m<8;m++){let p=m*Qn/4;At(n,pf,.086*Tn(p),.012+.086*df(p),-.28,.006,.036,0,6)}for(let m of[-1,1]){h(Ht,m*.079,.012,-.17,.016,.05,.19,.004);for(let p=0;p<6;p++)h(c,m*.089,.012,-.245+p*.03,.004,.022,.015,0,0,1)}h(Ht,0,-.05,.01,.125,.12,.2,.018),h(r,0,-.036,.02,.134,.08,.16,.014),h(Ji,0,.018,.104,.122,.076,.014,.006),h(ci,0,.062,.08,.1,.014,.05,.004),ct(e,Ht,0,.097,-.12,.15,.014,.21,.004);for(let m=0;m<7;m++)ct(e,m%3===2?14275520:a,.002*(m%2?1:-1),.108+.0085*m,-.12+.003*(m%3-1),.13,.0068,.182);ct(e,o,0,.137,-.205,.07,.05,.02,.004);for(let m of[-1,1])ct(e,Ws,m*.021,.172,-.203,.006,.036,.006);ct(e,Ws,0,.189,-.203,.046,.006,.006);for(let m=0;m<4;m++)ct(e,5464191,-.012,.166,-.075-.028*m,.08,.001,.008);ct(i,Ht,-.1,-.03,-.03,.05,.09,.12,.01);for(let m=0;m<3;m++)ct(i,[2152447,16727972,16767034][m],-.127,-.03,-.065+m*.034,.006,.05,.022,0,0,1);At(s,Ht,-.02,-.093,-.27,.038,.12),Ia(s,new Lt(.047,.058,.225,9),2630714,-.085,-.165,-.21,-.61,0,-.5);for(let m=0;m<4;m++)ct(s,Ht,-.04,-.07,-.318+m*.026,.075,.04,.023,.01,-.2);ct(s,r,-.075,-.115,-.235,.071,.014,.074,.004,-.4);for(let m of[n,t,i,e,s])rm(m);let u=mf(240,112),f=new je(new yt(.098,.048),new xt({map:u}));f.position.set(0,.018,.1125),n.add(f);let d=mf(128,128),g=d.image.getContext("2d"),l=g.createRadialGradient(64,64,2,64,64,62);l.addColorStop(0,"#fff"),l.addColorStop(.3,"#fff2b8"),l.addColorStop(.6,"#ff6a2e"),l.addColorStop(1,"#ff2a4400"),g.fillStyle=l,g.fillRect(0,0,128,128);let x=new zt(new kt({map:d,depthTest:!1,depthWrite:!1,blending:gt}));return x.position.set(0,.012,-.56),n.add(x),{root:n,wheel:t,feed:i,slide:e,arm:s,lcd:u,flash:x}}function DT(n,e,t){let i=e.reload?"LOAD":String(e.ammo).padStart(2,"0"),s=e.streak%e.tune.bolt===e.tune.bolt-1,r=i+":"+e.charge+":"+s;if(r===n.last)return;n.last=r;let o=n.lcd.image.getContext("2d"),a=s?"#f690ff":e.charge===10?"#ff48c8":["#5ffff0","#ffbd3e","#ff8296"][t];o.fillStyle="#020717",o.fillRect(0,0,240,112),o.fillStyle=a,o.font="74px Impactful",o.fillText(i,9,78,102),o.font="bold 29px Display",o.fillText(s?"POWER":["CC-9000","PANINI","PDF-614"][t],126,39,102),o.fillStyle="#fff2da",o.fillText(s?"SHOT":e.charge===10?"ALL!":"REPLY",126,73,102);for(let c=0;c<10;c++)o.fillStyle=c<e.charge?a:"#263441",o.fillRect(7+23*c,91,19,13);n.lcd.needsUpdate=!0}function NT(){Xs=new Os,ic=new wn(56,1,.012,4),im=[ly(!1),ly(!0),LT()],Xs.add(new ho(16448255,9606600,1.35));for(let[n,e,t,i,s]of[[16772569,2.33,-1,3,1],[6736639,3,2,1,-3],[16749410,1.25,-2,-1,-2]]){let r=new vr(n,e);r.position.set(t,i,s),Xs.add(r)}Ca=new Fs(sm,0,1.5),Xs.add(Ca),sc=Array.from({length:9},()=>{let n=Ki(Xs);return At(n,pf,0,0,0,.006,.026,0,7),At(n,Ht,0,0,.005,.0063,.006),At(n,Ws,0,0,-.012,.0067,.004),rm(n),n.visible=!1,n})}function hy(n,e,t){if(e.result)return;Xs||NT();let i=e.time,s=Ss(.08,vo(0,i-ay)),r=e.p;if(oy!==e){oy=e,_o=0,ff=0,tm=r.a,nm=r.pitch,Ra=nc=0;for(let T of sc)T.visible=!1}ay=i,ic.aspect!==t&&(ic.aspect=t,ic.updateProjectionMatrix());let o=e.gun,a=i-e.shotAt,c=i-e.swapAt;(c>.075||e.recoil)&&(_o=o),im.forEach((T,M)=>T.root.visible=M===_o);let h=im[_o],u=Ss(1,t*1.1),f=e.reload/e.tune.reload,d=Tn(Qn*f),g=c<.18?Tn(c/.18*Qn):0,l=e.bolt>.11,x=Tn(Qn*e.rush/.235),m=Tn(Ss(Qn,a*(o?20:38)))*sy(-a*(o?8:13))*(l?1.28:1)*(o===2?1.45:1),p=Tn(e.stinger/.49*Qn)*Tn(e.enemyBearing-r.a),v=o===1&&a<.43?vo(0,Tn((a-.115)*10)):0,S=Tn(a*32)*sy(-a*8),_=r.grounded?e.walk:0,R=e.bob,w=vo(-1,Ss(1,r.vy*.12)),y=Tn(e.land*Qn/.205),b=Tn(r.a-tm);Ra+=(vo(-.064,Ss(.064,b*.48))-Ra)*Ss(1,s*17),nc+=(vo(-.035,Ss(.035,(r.pitch-nm)*.44))-nc)*Ss(1,s*17),nm=r.pitch,tm=r.a;let N=(e.impact/.45)**2,L=-w*.136-N*e.thump*.38-d*.81+.048*Tn(R)*_+Ra*1.8+S*.098-p*.34-.11*v-.24*x;h.root.scale.setScalar(.94*u),h.root.rotation.set(.082+m*(o?.27:.13)-d*.06+nc,.171+d*.36+Ra,L,"YXZ"),h.root.position.set((.158+.009*Tn(R)*_+Ra*.52-d*.014+.03*p+.035*x)*u*Ss(1,t*1.12),-.185*u-.029*w-.048*y-.086*N-(1-u)*.155-.097*g-.018*d+.008*Tn(2*R)*_+.003*Tn(2.3*i)-nc-.049*x+.004*S-.011*v,(-.483+m*(o?.058:.031))*vo(.82,u)),h.slide.position.z=m*.06+d*.055,h.feed.position.set(-d*.045,-PT(d,3)*.19,.016*d),h.arm.position.z=v*.092+d*.047,_o?_o===1?h.wheel.position.y=.061*S-d*.055:(h.slide.position.y=-d*.09-(1-e.ammo/e.cap)*.028,h.slide.rotation.z=.05*S):h.wheel.rotation.z=(e.rounds-Math.exp(-a*19))*Qn/3,DT(h,e,_o);let E=vo(0,1-a/(o?.127:.086));if(Ca.intensity=E*(o?.76:.42),E&&(Ca.color.setHex(l?14032639:o?cy:sm),h.flash.material.color.setHex(l?16740858:16777215),h.flash.getWorldPosition(Ca.position),Ca.position.y+=.11,h.flash.material.rotation=i*21,h.flash.material.opacity=Ss(1,E*1.7),h.flash.scale.setScalar(u*(l?.57:o?.425:.262)*Math.sqrt(E))),h.flash.visible=E>0,ff!==e.rounds){ff=e.rounds;for(let T=0;T<(o===2?0:o?3:1);T++){let M=sc[(ff*2+T)%sc.length];M.visible=!0,M.at=i,M.v=.67+Math.random()*.4,M.side=T===1?1:-1,M.speed=.54+Math.random()*.57}}for(let T of sc)if(T.visible){let M=i-T.at;if(M>.49){T.visible=!1;continue}T.position.set((.105+T.side*T.speed*M)*u,(-.127+T.v*M-3.3*M*M)*u,(-.52+M*.38)*u),T.rotation.set(M*22,M*17+T.speed,M*13)}n.autoClear=!1,n.clearDepth(),n.render(Xs,ic),n.autoClear=!0}var{sin:La,cos:om,PI:Pa,min:gf}=Math;function am(n,e){let t="#102b50",i="#d79028",s=e?"#007452":"#c41c28",r=n.createLinearGradient(0,0,230,480);r.addColorStop(0,"#fff9df"),r.addColorStop(.48,"#fffedc"),r.addColorStop(1,"#ffda8b"),n.fillStyle=t,n.fillRect(0,0,640,480),n.fillStyle=r,n.fillRect(8,8,624,464);for(let[o,a,c]of[[17,i,6],[26,t,3]])n.strokeStyle=a,n.lineWidth=c,n.strokeRect(o,o,640-2*o,480-2*o);n.fillStyle=t,n.fillRect(35,36,570,119),n.fillStyle="#fff8d9",n.textAlign="center",n.direction="rtl",n.font="bold 92px Hebrew, sans-serif",n.fillText("\u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA",320,127,545),n.fillStyle=t,n.font="bold 46px Hebrew, sans-serif",n.fillText("\u05D1\u05E9\u05E8\u05D9",497,222),n.fillStyle=i;for(let o of[244,267,290])n.fillRect(400,o,183,7);n.save(),n.translate(201,269),n.rotate(-.24),n.fillStyle=t,n.beginPath(),n.ellipse(0,0,133,86,0,0,2*Pa),n.fill(),n.fillStyle="#fff6d5",n.beginPath(),n.ellipse(0,-5,123,74,0,0,2*Pa),n.fill(),n.fillStyle="#b72126",n.beginPath(),n.ellipse(-2,-6,110,60,0,0,2*Pa),n.fill(),n.lineCap="round",n.lineWidth=11,n.strokeStyle="#ffb77b";for(let o of[-88,-49,-10])n.beginPath(),n.moveTo(o,-26),n.quadraticCurveTo(o+18,-21,o+30,28),n.stroke();n.lineWidth=13,n.strokeStyle="#fffde3",n.beginPath(),n.ellipse(61,-11,22,28,0,0,2*Pa),n.stroke(),n.restore(),n.strokeStyle="#174a91",n.lineWidth=7,n.beginPath(),n.moveTo(112,418),n.bezierCurveTo(306,335,97,389,165,418),n.bezierCurveTo(211,437,232,349,214,404),n.lineTo(253,387),n.lineTo(235,413),n.lineTo(332,398),n.stroke(),n.save(),n.translate(477,368),n.rotate(-.16),n.fillStyle="#fff4cd",n.fillRect(-115,-51,230,102),n.lineWidth=10,n.strokeStyle=s,n.strokeRect(-115,-51,230,102),n.font="bold 77px Hebrew, sans-serif",n.fillStyle=s,n.fillText(e?"\u05DE\u05D0\u05D5\u05E9\u05E8":"\u05DB\u05E9\u05E8",0,24,208),n.restore()}function uy(n,e,t,i){let s=e.move==="papers"&&e.wind>0;if(!s&&!n.copies)return;n.copies||(n.copies=[-1,1,0].map(()=>{let o=new zt(new kt({map:i.certificate,depthWrite:!1,transparent:!0}));return n.add(o),o.renderOrder=3,o}));let r=gf(1,t*1.55);n.copies.forEach((o,a)=>{if(o.visible=!!s,!s)return;let c=[-1,1,0][a],h=.47+r*(.19+.27*c),u=.32+.045*a,f=.13+.51*r;o.position.set(h*om(e.aim)+u*La(e.aim),.85+r*(.39+.065*a),h*La(e.aim)-u*om(e.aim)),o.material.rotation=c*r*.56+.115*La(t*13),o.scale.set(f,f*.75,1)})}function fy(n,e){let t=new ft,i=new je(new yt(.92,.69,10,6),new xt({map:n.certificate,side:Kt})),s=new zt(new kt({map:n.fire,color:4059135,transparent:!0,depthWrite:!1,blending:gt})),r=new je(new yt(1.32,.83),new xt({map:e,transparent:!0,depthWrite:!1}));r.rotation.x=-Pa/2,t.add(i,s,r);let o=i.geometry.attributes.position;return t.sync=(a,c)=>{t.position.set(a.x,a.y,a.z);let h=gf(1,a.age/a.travel),u=(a.copy<0?-1:1)*2*Pa;i.quaternion.copy(c.quaternion),i.rotateZ((a.back?-1:1)*u*gf(1,h*1.9)+.12*La(a.age*11));let f=gf(1,.78*c.position.distanceTo(t.position));i.scale.setScalar(f),i.rotateX(.26*La(a.age*12)),i.rotateY(.34*om(8*a.age+a.copy)),i.material.map=a.back?n.approved:n.certificate;for(let d=0;d<o.count;d++){let g=o.getX(d),l=o.getY(d);o.setZ(d,.06*La(l*8-g*5+a.age*19)+g*g*.25)}o.needsUpdate=!0,r.position.y=.02-a.y,s.scale.setScalar((a.back?1.97:1.46)*f),s.material.opacity=.26,s.material.color.setHex(a.back?2752417:3801087)},t}var{sin:lm,cos:dy,PI:rc}=Math;function qs(n,e,t,i={}){let s=new je(e,new xt({color:t,...i}));return n.add(s),s}function kT(n,e){let t=new on,i=new tn(new Float32Array(66),3),s=[];for(let o=0;o<20;o+=2)s.push(o,o+1,o+2,o+2,o+1,o+3);t.setAttribute("position",i),t.setIndex(s);let r=qs(n,t,6815743,{side:Kt,transparent:!0,opacity:.68,blending:gt,depthWrite:!1});return r.frustumCulled=!1,r.redraw=o=>{t.setDrawRange(0,o.trail.length*6),r.material.color.setHex(o.reflected?16759047:e?4845055:1861870);for(let a=0;a<=o.trail.length;a++){let c=a?o.trail[a-1]:o,h=o.trail[a]||c,u=c===h?o.yaw:Math.atan2(c.x-h.x,h.z-c.z),f=1-a/11,d=(e?.048:.31)*f,g=e*.386*f;i.setXYZ(a*2,c.x+dy(u)*(g-d),c.y-.035-d*.45,c.z+lm(u)*(g-d)),i.setXYZ(a*2+1,c.x+dy(u)*(g+d),c.y-.035+d*.45,c.z+lm(u)*(g+d))}i.needsUpdate=!0},r}function UT(n,e){let t=new ft,i=new ft;t.add(i);let s=qs(i,new Lt(.469,.458,.09,48),1057619),r=qs(i,new Lt(.479,.479,.032,48),16747308),o=[];for(let u of[-1,1]){let f=qs(i,new ms(.459,56),16777215,{map:n.planet,side:Kt});f.position.y=.049*u,f.rotation.x=-rc/2;let d=qs(i,new Ri(.463,.015,6,56),14483454);d.rotation.x=rc/2,d.position.y=.042*u,o.push(d)}let a=qs(i,new Ri(.47,.016,5,14,.8),16777215);a.rotation.x=rc/2,a.position.y=.056;let c=qs(t,new yt(1.9,1.14),16777215,{map:e,transparent:!0,depthWrite:!1});c.rotation.x=-rc/2;let h=[-1,0,1].map(u=>kT(t,u));return t.sync=u=>{i.position.set(u.x,u.y,u.z),i.rotation.set(u.bank,-u.yaw+rc,.25*u.side*lm(u.age*7),"YXZ");for(let f of i.children)(f.material.map||f===a)&&(f.rotation.z=u.side*u.age*(u.reflected?24:14));s.material.color.setHex(u.reflected?10238217:1057619),r.material.color.setHex(u.reflected?16777215:16749353);for(let f of o)f.material.color.setHex(u.reflected?16768050:10944511);c.position.set(u.x,.021,u.z);for(let f of h)f.redraw(u)},t}function OT(n){let e=new ft,t=qs(e,new Mt(.041,.041,.61),16776110);t.position.z=-.29;let i=qs(e,new Mt(.074,.074,.76),16736288,{transparent:!0,opacity:.51,depthWrite:!1,blending:gt});i.position.z=-.37;let s=new zt(new kt({map:n.fire,transparent:!0,depthWrite:!1,blending:gt}));return s.scale.setScalar(.36),e.add(s),e.sync=r=>{e.position.set(r.x,r.y,r.z),e.rotation.y=Math.atan2(r.vx,r.vz)},e}function py(n,e,t){return n.disc?UT(e,t):OT(e)}var{sin:$i,cos:my,PI:bo,min:zT,max:FT}=Math,xf=["michael","sean","yehuda","tal","yaron","yariv","amir"];function gy(n,{scene:e,mat:t,maps:i,surface:s,canvas:r,machines:o,shadows:a}){let c=i["case"+n.level],h=t({map:a,transparent:!0,depthWrite:!1,opacity:.9}),u=t({map:a,transparent:!0,depthWrite:!1,opacity:.45}),f=_=>(s.push(_),_),d=f(new yt(1,1).rotateX(-bo/2)),g=f(new Mt(1,.028,1)),l=[16744514,5439481].map(_=>t({color:_}));function x(_,R,w,y,b,N){let L=new je(R,w);return _.add(L),L.position.set(y,b,N),L}let m=f(new Mt),p=[];for(let _ of[.55,.41,1,.32,.94,.77])for(let R of[1,1,.67,.67])p.push(_*R,_*R,_*R);m.setAttribute("color",new _t(p,3));let v=r(256,256,_=>{_.strokeStyle="#130a1c",_.lineWidth=7;for(let R=0;R<8;R++){_.beginPath(),_.moveTo(136,124);for(let w=1;w<=6;w++){let y=R*.785+$i(R+w*3.8)*.16;_.lineTo(136+34*w*my(y),124+34*w*$i(y))}_.stroke()}});for(let _ of n.room.blocks){let R=new ft,w=_.r*2;e.add(R),R.position.set(_.x,0,_.z);let y=t({map:n.data.id==="tal"&&_.loot?i.cooler:c,vertexColors:!0});x(R,m,y,0,_.height*.5,0).scale.set(w,_.height,w);let b=x(R,m,t({map:v,transparent:!0,depthWrite:!1}),0,_.height*.5,0);b.scale.set(w+.005,_.height+.006,w+.005),x(R,g,l[_.loot],0,.054,0).scale.set(w+.03,1,w+.03),x(R,d,h,0,.009,0).scale.setScalar(w*2.18),x(R,d,u,0,.012,0).scale.setScalar(w*2.54);let N=x(R,d,t({map:i.fire,color:l[_.loot].color,transparent:!0,depthWrite:!1,blending:gt,opacity:.45}),0,.019,0);N.scale.set(w*1.75,1,w*2.2),o.push(L=>{R.visible=_.hp>0,R.visible&&(y.color.setRGB(1+_.flash*24,1+_.flash*17,1+_.flash*13),N.material.opacity=.28+.1*$i(L*4+_.x)+_.flash,R.rotation.z=_.flash*.14*$i(L*85),b.visible=_.hp===1)})}if([0,4,6,7,9].includes(n.level)){let _=r(8,64,w=>{let y=w.createLinearGradient(0,0,0,64);y.addColorStop(0,"#ffffff"),y.addColorStop(.32,"#ffffff66"),y.addColorStop(1,"#ffffff00"),w.fillStyle=y,w.fillRect(0,0,8,64)}),R=f(new Lt(.085,1.44,5.55,12,1,!0).translate(0,-2.775,0));for(let w of[-1,1]){let y=x(e,R,t({map:_,color:n.data.color,transparent:!0,depthWrite:!1,blending:gt}),w*n.room.w*.49,5.79,-n.room.h*.34);o.push(b=>{y.rotation.z=-w*(.39+$i(b*.97)*.33),y.rotation.x=-.12*$i(b*.84),y.material.opacity=.157+n.host.pulse*.68})}}}function xy(n,e){e.spark=n(256,256,t=>{t.translate(128,128);for(let[i,s]of[[1,"#f56012"],[.86,"#ffd020"],[.59,"#fffce9"]]){t.beginPath();for(let r=0;r<24;r++){let o=r*bo/12,a=(r%2?30:r%4?78:124)*i;t.lineTo(my(o)*a,$i(o)*a)}t.closePath(),t.fillStyle=s,t.fill()}}),e.ball=n(128,128,t=>{let i=t.createRadialGradient(49,44,3,65,65,53);i.addColorStop(0,"white"),i.addColorStop(.48,"#ffffec"),i.addColorStop(.76,"#ffd445"),i.addColorStop(1,"#de451d"),t.beginPath(),t.arc(64,64,55,0,bo*2),t.fillStyle=i,t.fill(),t.strokeStyle="#581226",t.lineWidth=4,t.stroke()})}function yy(n,e,t){e.meeting=n(256,256,i=>{i.translate(128,128),i.rotate(-.15),i.fillStyle="#141029",i.fillRect(-105,-95,210,190),i.fillStyle="#fff0ba",i.fillRect(-99,-88,198,176),i.fillStyle="#ee2e41",i.fillRect(-99,-88,198,57),i.textAlign="center",i.fillStyle="#fff",i.font="40px Display",i.fillText("DAILY",0,-46),i.fillStyle="#1a1238",i.font="80px Impactful",i.fillText("5 MIN",0,61,178);for(let s of[-68,68])i.fillRect(s,-108,14,32)}),e.envelope=n(256,256,i=>{let s=(r,o,a,c,h)=>{i.fillStyle=r,i.fillRect(o,a,c,h)};s("#101633",10,51,236,166),s("#74c8e1",20,61,216,146),i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#243868",i.beginPath(),i.moveTo(19,203),i.lineTo(128,113),i.lineTo(237,203),i.stroke(),i.beginPath(),i.moveTo(18,60),i.lineTo(128,151),i.lineTo(238,60),i.closePath(),i.fillStyle="#fff8d9",i.fill(),i.stroke(),i.beginPath(),i.arc(200,62,47,0,2*bo),i.fillStyle="#ff304d",i.fill(),i.strokeStyle="#fff8d9",i.lineWidth=6,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.font="47px Impactful",i.fillText("99+",200,80,73)}),e["case"+t]=n(384,384,i=>{let s=(r,o,a,c,h)=>{i.fillStyle=r,i.fillRect(o,a,c,h)};s("#050d1d",0,0,384,384),s("#396584",6,6,372,372),s("#0e2038",14,14,356,356),s("#264463",24,24,336,336);for(let r=25;r<360;r+=8)s("#305072",24,r,336,2);for(let r of[8,334])for(let o of[8,334])s("#0a1025",r,o,42,42),s("#7ea6be",r+4,o+4,34,34),s("#1d2a44",r+13,o+13,16,16);for(let r of[30,342])s("#42eedc",r,70,12,243);for(let r of[30,342])s("#a5ccdc",72,r,240,9);s("#061129",59,58,266,268),s("#15233d",64,64,256,254),i.drawImage(e.envelope.image,84,62,216,216),i.fillStyle="#9ffff2",i.textAlign="center",i.font="53px Impactful",i.fillText("INBOX",192,304)})}function vy({move:n,wind:e,strike:t,recover:i},s){return n!=="cans"?6:e?s<.12?0:s<.72?1+Math.floor(s*13)%2:3:t>.14?4:t||i>.3?5:6}function _y(n,e){let{move:t,wind:i,rush:s,strike:r,recover:o}=n;return i?n.type==="sean"?e<.18?0:e<.37?1:e<.59?2:e<.79?3:4:n.type==="tal"?e<.13?0:e<.67?1+Math.floor(e*11)%2:3:n.type==="yehuda"?e<.15?0:e<.33?1:e<.57?2:e<.8?3:4:n.type==="michael"?e<.18?0:e<.53?1:e<.89?2:3:e<.18?0:e<.4?1:e<.79?2:3:n.type==="michael"&&t==="clinch"?s?s>.26?4:5:n.anim>.445?4:n.anim>.36?5:o>.28?6:o?7:0:n.type==="yaron"&&t==="smash"&&s?s>.28?4:5:n.type==="sean"||n.type==="yehuda"?r?5:o>.29?6:o?7:0:r?r>.115?4:5:o>.38?5:o>.19?6:o?7:0}function by(n,e,t,i){let s=n.speed>.4&&!n.wind&&!n.recover,r=n.type==="michael"||n.type==="yaron",o=n.rush?$i(bo*n.rush/.49):0,a=r&&!s?i===3&&n.wind?FT(0,e-.86)*1.77:i===4?.24:i===5?.089:0:0,c=s?.029*Math.abs($i(n.stride*2*bo)):.014*(1+$i(t*4.9)),h=n.wind?-.038*$i(bo*e):n.strike*.14-n.hit*.31;return{up:c+a+o*.13,tilt:(s?-n.dir*.046*zT(1,n.speed/3):0)+n.hit*.62*n.turn,scale:h}}var{sin:Da,PI:Sy}=Math;function yf(n,e,t,i,s){let r=new je(new Mt(e,t,i),new xt({color:s,transparent:!0,depthWrite:!1,blending:gt}));return n.add(r),r}function My(n,e,t){let i=e.id==="scan"||e.id==="cross",s=e.id==="carpet"||e.id==="upgrade";if(!e.r)s&&(n.base.material.map=t.carpet),n.rails=[-1,1].map(r=>{let o=yf(n,.024,.034,e.d,s?16768083:16733248);return o.position.x=r*(e.w/2-.025),o}),i&&(n.scanner=yf(n,.029,1.25,e.d,16717339),n.scanner.position.y=.628,n.laser=yf(n,.046,.046,e.d,16741213));else if(e.id==="hatch"||e.id==="sync"||e.id==="replyAll"||e.drum){let r=e.drum?"note":e.id==="hatch"?2:e.id==="replyAll"?"envelope":"meeting";n.holo=new zt(new kt({map:t[r],transparent:!0,depthWrite:!1})),n.add(n.holo)}}function wy(n,e,t,i,s){let r=n.time;if(e.rails){for(let o of e.rails)o.position.y=s?.03+.48*(1-i):.23+.08*Da(r*16),o.material.opacity=s?i:.88;e.scanner&&(e.scanner.position.x=.47*t.w*Da(i*Sy*4),e.laser.position.set(e.scanner.position.x,.62+.57*Da(r*14),0),e.scanner.material.opacity=s?.51*i:.21,e.laser.material.opacity=s?i:.89)}if(e.holo){let o=Math.hypot(n.p.x-t.x,n.p.z-t.z);e.holo.visible=o>1.12,e.holo.scale.setScalar((.81+i*.14)*(t.drum?.62:1)),e.holo.position.y=.4+i**2*.72+.06*Da(r*12),e.holo.material.rotation=.15*Da(r*6),e.holo.material.opacity=s?i:.87}t.r&&(e.clock||(e.clock=new je(new Il(.941,1,44),new xt({color:16772769,transparent:!0,depthWrite:!1,side:Kt})),e.clock.rotation.x=-Sy/2,e.add(e.clock)),e.clock.position.y=s?.17+.18*(1-i):.051,e.clock.scale.setScalar(t.r*(s?2-i:i)),e.clock.material.opacity=s?i:.88)}function Ty(n,e){e.carpet=n(256,2048,(t,i,s)=>{t.fillStyle="#ac0020",t.fillRect(0,0,i,s),t.fillStyle="#ffdf73";for(let r of[2,12,i-6,i-16])t.fillRect(r,0,4,s);t.font="76px Impactful",t.textAlign="center";for(let r=0;r<13;r++)t.fillText("VIP",128,107+r*157),t.fillRect(81,120+r*157,94,3)}),e.note=n(128,128,t=>{t.lineWidth=9,t.font="bold 127px serif",t.textAlign="center",t.strokeStyle="#320418",t.strokeText("\u266B",64,108),t.fillStyle="#fff048",t.fillText("\u266B",64,108)})}function Ay(n,e,t,i){let s=n.boss;if(!(!n.result&&s.type==="yehuda"&&s.move!=="papers"&&(s.wind&&t>.77||s.strike))){e.ray&&(e.ray.visible=e.source.visible=!1);return}e.ray||(e.ray=yf(e,.017,.017,1,16724002),e.source=new zt(new kt({map:i.fire,blending:gt,transparent:!0,depthWrite:!1})),e.add(e.source));let o=.37*Math.cos(s.aim)+.18*Math.sin(s.aim),a=.37*Math.sin(s.aim)-.18*Math.cos(s.aim),c=s.target.x-s.x-o,h=s.target.z-s.z-a;e.ray.position.set(o+.435*c,.99,a+.435*h),e.ray.scale.z=.87*Math.hypot(c,h),e.ray.rotation.y=Math.atan2(c,h),e.ray.visible=e.source.visible=!0,e.ray.material.opacity=.57+.29*Da(n.time*42),e.source.position.set(o,.99,a),e.source.scale.setScalar(s.strike?.53:.33)}var{hypot:BT,min:GT,max:SI,sin:HT}=Math,Ey=16752704,VT=16751150,WT=4653047,XT=16719928;function qT(n){let{p:e,time:t}=n,i=[],s=(r,o,a,c,h,u,f)=>i.push({on:r,x:o,y:a,z:c,color:h,power:u,reach:f,rank:u/(1+.12*BT(o-e.x,c-e.z)**2)});for(let r of n.shots)if(!(r.gone||r.fake)){if(r.ring){s(r,e.x+(r.x-e.x)*.5,r.y+.5,e.z+(r.z-e.z)*.5,16762409,3,7);continue}s(r,r.x,r.y+.15,r.z,Vs(r),3.4+4*GT(1,r.size||.5),4.6)}for(let r of n.fx)r.shock&&s(r,r.x,(r.y||0)+.9,r.z,Ey,30*(r.ttl/r.life)**1.5*(r.small?.4:1),9.5);for(let r of n.rockets)s(r,r.x,r.y,r.z,Ey,5,4.5);for(let r of n.foes)r.burnt>0?s(r,r.x,r.y+1.7,r.z,VT,7+2*HT(t*9),6):r.exposed>0?s(r,r.x,r.y+1.3,r.z,WT,4.5,5):r.wind>0&&s(r,r.x,r.y+1.2,r.z,XT,2+8*(1-r.wind/(r.delay||1)),6);return i.sort((r,o)=>o.rank-r.rank)}function Cy(n,e){let t=Array.from({length:e},()=>{let i=new Fs(16777215,0,5);return n.add(i),{o:i,on:null}});return i=>{let s=qT(i).slice(0,e),r=[];for(let o of t){let a=s.find(c=>c.on===o.on);a?Ry(o,a):(o.on=null,r.push(o))}for(let o of s)if(!t.some(a=>a.on===o.on)){let a=r.pop();a&&(a.on=o.on,Ry(a,o))}for(let o of r)o.o.intensity*=.72}}function Ry({o:n},e){n.position.set(e.x,e.y,e.z),n.color.setHex(e.color),n.distance=e.reach,n.intensity+=(e.power-n.intensity)*.45}var{min:Na,max:oc,round:Iy}=Math,YT="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",cm=(n,e)=>new Ci({uniforms:n,vertexShader:YT,fragmentShader:e,depthTest:!1,depthWrite:!1}),vf=()=>new Jn(4,4,{depthBuffer:!1}),Hn,Py=!1,hm=0,Ly=0;function ZT(){let n=o=>({value:o}),e=cm({map:n(null),px:n(new We)},`varying vec2 v;uniform sampler2D map;uniform vec2 px;
 vec3 take(vec2 o){vec3 c=texture2D(map,v+o*px).rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));
  // Neon glows. White paper mostly does not.
  return c*smoothstep(.72,1.,hi)*(.1+.9*smoothstep(.3,.85,hi-lo));}
 void main(){gl_FragColor=vec4((take(vec2(-1.,-1.))+take(vec2(1.,-1.))+take(vec2(-1.,1.))+take(vec2(1.,1.)))*.25,1.);}`),t=cm({map:n(null),step:n(new We)},`varying vec2 v;uniform sampler2D map;uniform vec2 step;
 void main(){vec3 c=texture2D(map,v).rgb*.227;
  c+=(texture2D(map,v+step*1.385).rgb+texture2D(map,v-step*1.385).rgb)*.316;
  c+=(texture2D(map,v+step*3.231).rgb+texture2D(map,v-step*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`),i=cm({map:n(null),near:n(null),far:n(null),glow:n(1),aspect:n(1),wave:n(new Tt),split:n(0),spot:n(new Tt),edge:n(new Tt)},`varying vec2 v;
 uniform sampler2D map,near,far;uniform float glow,aspect,split;uniform vec4 wave,spot,edge;
 void main(){
  vec2 at=v,d=(v-wave.xy)*vec2(aspect,1.);float r=length(d),k=(r-wave.z)/.075;
  at-=d/max(r,.001)/vec2(aspect,1.)*wave.w*exp(-k*k);
  vec2 out2=(v-.5)*split*dot(v-.5,v-.5);
  vec3 c=vec3(texture2D(map,at+out2).r,texture2D(map,at).g,texture2D(map,at-out2).b);
  // Lift the dark parts, leave the bright ones alone.
  vec3 g=(texture2D(near,at).rgb*.6+texture2D(far,at).rgb*.8)*glow;c+=g*(1.-.75*c);
  float rim=smoothstep(.34,.92,length((v-.5)*vec2(min(aspect,1.5),1.)));
  c*=1.-.3*rim;c+=edge.rgb*edge.a*rim;
  float s=smoothstep(spot.z,spot.z*2.5,length((v-spot.xy)*vec2(aspect,1.)));
  c*=1.-spot.w*s;
  gl_FragColor=vec4(c,1.);}`),s=new je(new yt(2,2));s.frustumCulled=!1;let r=new Os;r.add(s),Hn={bright:e,blur:t,final:i,mesh:s,scene:r,eye:new uo,a:vf(),b:vf(),c:vf(),d:vf(),w:0,h:0,frame:null,size:new We}}function um(n,e,t){Hn.mesh.material=e,n.setRenderTarget(t),n.render(Hn.scene,Hn.eye)}function JT(n,e){Hn.w=n,Hn.h=e,Hn.frame?.dispose(),Hn.frame=new wl(n,e),Hn.frame.minFilter=Hn.frame.magFilter=gn;for(let[t,i]of[["a",4],["b",4],["c",12],["d",12]])Hn[t].setSize(oc(2,Iy(n/i)),oc(2,Iy(e/i)))}function KT(){let n=performance.now(),e=n-Ly;return Ly=n,e<120&&(hm=oc(0,hm+(e>24?1:-1.5))),hm>110&&(Py=!0),!Py}function Dy(n,e){if(!KT())return;Hn||ZT();let{size:t}=Hn;n.getDrawingBufferSize(t),(t.x!==Hn.w||t.y!==Hn.h)&&JT(t.x,t.y);let{bright:i,blur:s,final:r,a:o,b:a,c,d:h,frame:u}=Hn,f=n.autoClear;n.copyFramebufferToTexture(u),n.autoClear=!1,i.uniforms.map.value=u,i.uniforms.px.value.set(1/t.x,1/t.y),um(n,i,o);let d=(l,x,m,p)=>{s.uniforms.map.value=l.texture,s.uniforms.step.value.set(m/l.width,p/l.height),um(n,s,x)};d(o,a,1,0),d(a,o,0,1),d(o,c,1,0),d(c,h,1.4,0),d(h,c,0,1.4);let g=r.uniforms;g.map.value=u,g.near.value=o.texture,g.far.value=c.texture,g.aspect.value=t.x/t.y,g.glow.value=e.glow,g.split.value=e.split,g.wave.value.set(...e.wave),g.spot.value.set(...e.spot),g.edge.value.set(...e.edge),um(n,r,null),n.autoClear=f}var fm=globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches;function Ny(n,e){let t=n.boss,i=Na(1,n.impact/.45),s=Na(1,n.stinger/.49),r={glow:.6+.4*i,split:0,wave:[.5,.5,9,0],spot:[.5,.5,9,0],edge:[1,.05,.12,0]},o=n.fx.findLast(c=>c.shock&&!c.small);if(o&&!fm){let c=e(o.x,(o.y||0)+.7,o.z),h=1-o.ttl/o.life;c&&(r.wave=[c.x,c.y,.05+h*.75/oc(1,c.far*.16),.032*(1-h)**1.4/oc(1,c.far*.2)],r.glow+=.5*(1-h))}fm||(r.split=.05*s**2+.09*i**2+.035*Na(1,n.rush/.235)),s?r.edge[3]=.38*s**1.5:n.hp>0&&n.hp<=n.maxHP*.25&&!n.result&&(r.edge[3]=fm?.2:.16+.13*Math.sin(n.time*6.5)**8);let a=t.hp<=0&&n.result==="win"?Na(1,(n.time-(t.downAt??n.time))*3):0;if(a||t.burnt>0){let c=e(t.x,t.y+.7,t.z);c&&(r.spot=[c.x,c.y,Na(.6,1.5/c.far+.05),a?.62*a:.34*Na(1,t.burnt*3)])}return r}var{min:bt,max:ei,cos:nn,sin:Pe,floor:St,PI:$t}=Math,ka=16777215,$T=new kl,ge={},It=new Map,Ua=new Map,pm=[],Tr=[],Yt,Er,Ut,uc=[],hc=[],ky=[],Oa,za,lc,jT=n=>"assets/"+n+".webp";function mm(n){return n.colorSpace=Cn,n.magFilter=gn,n.minFilter=Gs,n.anisotropy=2,n.needsUpdate=!0,n}function Qt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=mm(new co(i));return ky.push(s),s}function ln(n,e,t,i,s){let r=n.clone();return r.repeat.set(i,s),r.offset.set(e,1-t-s),mm(r)}async function QT(n){for(let e=0;e<3;e++)try{return await $T.loadAsync(jT(n))}catch(t){if(e===2)throw t;await new Promise(i=>setTimeout(i,300*(e+1)))}}var Uy=Promise.all(["cases","stampgal","callgal",...["A","B","C","D","E","F"].map(n=>"recoil"+n),...xf.map(n=>"act-"+n),...is,"jesse",...[...is,"jesse","amir"].map(n=>"run-"+n),"tlv","gags","show-elad","show-gal","reserve","planet","fling","miluim","band","amp","arena0","arena1","arena2","arena3","case9","shots","sasson","doors","rides","bike","heel","cola","cans","cooler","side0","side1","side2","room09","loot"].map(async n=>{let e=mm(await QT(n));if(is.includes(n)||n==="jesse"||n==="reserve")for(let t=0;t<6;t++)ge[n+t]=ln(e,t%3/3+.001,St(t/3)*.5+.001,1/3-.002,.498);else if(n.startsWith("show-"))for(let t=0;t<6;t++)ge[n+t]=ln(e,t%3/3+.001,St(t/3)*.5+.001,1/3-.002,.498);else if(n==="gags"){ge.gagArt=e.image;for(let t=0;t<9;t++)ge["gag"+t]=ln(e,t%3/3+.002,St(t/3)/3+.002,1/3-.004,1/3-.004)}else if(n==="shots")for(let t=0;t<16;t++)ge["s"+t]=ln(e,t%4*.25+.002,St(t/4)*.25+.002,.246,.246);else if(n==="sasson"){for(let t=0;t<16;t++)ge["sasson"+t]=ln(e,t%5*.2+.001,St(t/5)*.25+.001,.198,.248);ge.sweater=ln(e,.201,.751,.198,.248)}else if(n==="doors")for(let t=0;t<6;t++)ge["door"+t]=ln(e,t%3/3+.001,St(t/3)*.5+.001,1/3-.002,.498);else if(n==="cans")for(let t=0;t<6;t++)ge["can"+t]=ln(e,t%3/3+.002,St(t/3)*.5+.002,1/3-.004,.496);else if(n==="rides")for(let t=0;t<4;t++)ge["ride"+t]=ln(e,t%2*.5+.001,St(t/2)*.5+.001,.498,.498);else if(n==="bike")for(let t=0;t<8;t++)ge["bike"+t]=ln(e,t%4*.25+.001,St(t/4)*.5+.001,.248,.498);else if(n==="arena3")ge.vista9=ln(e,.002,.004,.996,.49),ge.wing9=ln(e,.002,.506,.996,.488);else if(n==="cases")for(let t=0;t<9;t++)ge["case"+t]=ln(e,t%3/3+.001,St(t/3)/3+.001,1/3-.002,1/3-.002);else if(n.startsWith("recoil")||n==="heel"||n==="cola"||n==="stampgal"||n==="callgal"||n.startsWith("act-")||n==="fling"||n==="band"||n.startsWith("run-"))for(let t=0;t<8;t++){let i=t%4*.25+.001,s=St(t/4)*.5+.001;ge[n+t]=ln(e,i,s,.248,.498),ge[n+t+"L"]=ln(e,i+.248,s,-.248,.498)}else if(n==="tlv")for(let t=0;t<9;t++)ge["wall"+(9+t)]=ln(e,t%3/3+.004,St(t/3)/3+.004,1/3-.008,1/3-.008);else if(n==="room09")ge.conference=ln(e,.002,.006,.996,.488),ge.skyline=ln(e,.002,.506,.996,.488);else if(n==="loot")for(let t=0;t<16;t++)ge[t]=ln(e,t%4*.25+.002,St(t/4)*.25+.002,.246,.246);else if(n.startsWith("arena"))for(let t=0;t<3;t++)ge["vista"+(+n.slice(-1)*3+t)]=ln(e,.002,t/3+.006,.996,1/3-.012);else if(n.startsWith("side"))for(let t=0;t<3;t++)ge["wing"+(+n.slice(-1)*3+t)]=ln(e,.002,t/3+.008,.996,1/3-.016);else ge[n]=e})).then(()=>!0).catch(()=>!1);function An(n){let e=new xt(n);return hc.push(e),e}function cc(n,e,t,i,s,r=0){e.rotateY(r),e.translate(t,i,s),Oa.has(n)||Oa.set(n,[]),Oa.get(n).push(e)}function e3(n,e,t,i,s,r,o){cc(n,new yt(s,r),e,t,i,o)}function Oy(n,e,t,i=0){let s=e==="elad"?3.2:2.58,r={h:e,clock:bt(t,4.36),age:ei(0,t-s),activated:t>=s?1:-1};n.save(),U0(n,r,ge.gagArt);let o=e==="jesse"?[0,1,2,3,4,5,4,3][St(t*4)%8]:k0(r),a=["gal","elad"].includes(e)?"show-"+e:e;e==="gal"&&r.age>.57&&(r.age<1.82?(a="callgal",o=[0,1,1,1,2,3,4,5,6,7][bt(9,St((r.age-.57)*8))]):(a="reserve",o=[0,1,2,3,2,2,3,2,1,0][bt(9,St((r.age-1.82)*7.5))])),e==="daniel"&&(a="band");let c=e==="daniel"?-8:e==="yariv"?0:-27,h=0;if(xf.includes(e)&&t>1.07){a="act-"+e;let x=[0,0,1,1,2,1,2,2,3,3,3,3],m=[4,4,5,5,6,6,7,7,7,7,7,0,1,2,3,4,5,6,7,7,7,7,7,7,7,7];o=r.activated<0?x[bt(11,St((t-1.07)*8))]:m[bt(25,St(r.age*8))],(e==="michael"||e==="yaron")&&(h=39*ei(0,Pe((t-s+.13)*5.2)),c+=h*.85)}if(e==="jesse"){if(t<.97&&!i)a="run-jesse",o=St(t*13)%8,c=-320+300*(1-(1-t/.97)**2);else if(i){o=[1,2,3,4,5,0][bt(5,St((1-i)*6))],h=39*Pe($t*i),n.font="bold 48px sans-serif",n.fillStyle="#ff7997";for(let x=0;x<3;x++)n.fillText("\u2665",57+x*92,106+19*Pe(8*i+x)-73*(1-i))}}let u=e==="daniel"||a==="callgal"||a==="run-jesse"||a.startsWith("act-")?4:3,f=ge[a+o].image,d=f.width/u,g=f.height/2,l=e==="jesse"?338:e==="daniel"?345:e==="yariv"?354:378;n.imageSmoothingEnabled=!1,n.drawImage(f,o%u*d,St(o/u)*g,d,g,c,417-l-h-Ms(Pe(t*(e==="jesse"?7:5)))*6,l,l),n.restore()}function t3(n,e){let{color:t,base:i,wall:s,emblem:r,room:o}=n.data,a=An({color:t}),c=An({color:592664}),h=An({color:16775124}),u=An({color:i}),f=An({color:new Ye(t).multiplyScalar(.34)}),d=An({color:3224650}),g=An({color:[12994303,898303,16725037,16756264,16728590,16717627,13998434,12333085,2871551,16742940][s]}),l=s===7?ge.conference:ge["vista"+s],x=Qt(2048,2048,(E,T)=>{let M=T/2;E.fillStyle=i,E.fillRect(0,0,T,T);let I=E.createRadialGradient(M,M,60,M,M,994);I.addColorStop(0,"#00001582"),I.addColorStop(.69,"#09081938"),I.addColorStop(.91,"#01061e84"),I.addColorStop(1,"#000011ee"),E.fillStyle=I,E.fillRect(0,0,T,T);let U=[0,2,6,7].includes(s);for(let H=0;H<T;H+=U?48:192)for(let B=U?H/48%3*128-384:0;B<T;B+=U?384:192){let W=U?48:192,oe=U?384:192;if(E.fillStyle="rgba(0,0,23,"+Math.random()*.21+")",E.fillRect(B,H,oe,W),E.strokeStyle="#09081dba",E.lineWidth=3,E.strokeRect(B,H,oe,W),E.lineWidth=1,E.strokeStyle=t+"40",E.strokeRect(B+3,H+3,oe-6,W-6),!U)for(let ue of[8,184])for(let Ve of[8,184])E.fillStyle="#060817b0",E.fillRect(B+ue,H+Ve,5,5)}for(let H=0;H<51e3;H++)E.fillStyle=H%2?"#fffff408":"#00001714",E.fillRect(Math.random()*T,Math.random()*T,U?52:3,2);E.translate(M,M);for(let H=0;H<4;H++){E.rotate($t/2),E.save(),E.beginPath(),E.moveTo(-M,-M),E.lineTo(M,-M),E.lineTo(0,0),E.closePath(),E.clip();let B=l.image;E.globalAlpha=.17,E.drawImage(B,0,(1-l.offset.y-l.repeat.y)*B.height,B.width,l.repeat.y*B.height,-M,-90,T,-M+90),E.restore();for(let W of n.room.terrain){if(H||W.style!=="post")continue;let oe=W.x*M/n.room.w,ue=W.z*M/n.room.h,Ve=E.createRadialGradient(ue,-oe,0,ue,-oe,300);Ve.addColorStop(0,t+"85"),Ve.addColorStop(.32,t+"2a"),Ve.addColorStop(1,t+"00"),E.fillStyle=Ve,E.fillRect(ue-300,-oe-300,600,600)}for(let[W,oe]of[[655,5],[670,2],[729,9]])E.fillStyle=t+"b0",E.fillRect(-W,-W,2*W,oe);E.fillStyle=t+"80";for(let W=-590;W<620;W+=41)E.fillRect(W,-704,23,7);E.font="35px Code",E.fillStyle="#fff5ce8c",E.textAlign="center",E.fillText(o.toUpperCase(),0,-574)}if(s===0||s===6){E.fillStyle=s?"#68132dbc":"#400c61c4",E.fillRect(-198,-T,396,2*T);for(let H of[-1,1])E.fillStyle=t+"9b",E.fillRect(H*188,-T,4,2*T),E.fillRect(H*180,-T,2,2*T)}s===8&&(E.strokeStyle="#f5dfff95",E.lineWidth=5,E.strokeRect(-533,-582,1066,1164),E.fillRect(-2,-582,4,1164));for(let[H,B,W]of[[477,.55,5],[461,.49,2],[405,.52,15],[226,.78,6],[212,.41,2]])E.globalAlpha=B,E.strokeStyle=t,E.lineWidth=W,E.setLineDash(H===405?[4,35.76]:[]),E.beginPath(),E.arc(0,0,H,0,2*$t),E.stroke();let z=ge[r],k=z.image;E.globalAlpha=.43,E.drawImage(k,k.width*z.offset.x,k.height*(1-z.offset.y-z.repeat.y),k.width*z.repeat.x,k.height*z.repeat.y,-148,-148,296,296)});x.anisotropy=8;let m=An({map:x});cc(m,new yt(10,10).rotateX(-$t/2),0,0,0);let p=s===4?ge.amp:l,v=An({map:s===7?ge.skyline:ge["wing"+s],color:15130868}),S=An({map:p}),_=s===2,R=Qt(128,300,E=>{let T=E.createLinearGradient(0,0,0,300);T.addColorStop(0,_?"#3aaefe":"#0a0816"),T.addColorStop(1,_?"#cdfaff":i),E.fillStyle=T,E.fillRect(0,0,128,300)}),w=An({map:R});cc(w,new yt(12,12).rotateX($t/2),0,4.42,0);let y=An({map:ge[r],transparent:!0,alphaTest:.12});if(Tr=[],s===0){let E=a.color.clone(),T=g.color.clone(),M=!1;Tr.push(I=>{let U=n.host.reserve;U!==M&&(M=U,S.map=U?ge.miluim:p,v.color.setHex(U?9350022:15130868),m.color.setHex(U?10010752:16777215),U?(a.color.setHex(16756023),g.color.setHex(15803938)):(a.color.copy(E),g.color.copy(T)));let z=1+Math.max(0,1-Ms(n.host.change-.49)*4)**2*.85;S.color.setScalar(z),U&&g.color.setRGB(.69+.3*Pe(I*11),.035,.02)})}if(s===4){let E=[-1,1].map(T=>{let M=[];for(let I=0;I<5;I++){let U=new je(new Mt(.069,1,.046),An({color:I%2?16759863:16724849}));U.position.set(T*(2.73+.106*I),.85,-4.71),uc.push(U.geometry),e.add(U),M.push(U)}return M});Tr.push(T=>{let M=(n.host.pulse/.31)**1.7;S.color.setRGB(.8+.38*M,.71+.32*M,.77+.37*M),g.color.setRGB(1,.03+.36*M,.15+.66*M);for(let I of E)I.forEach((U,z)=>{let k=U.scale.y=.08+(.22+M*.66)*(.6+.4*Pe(T*10+z*2.1));U.position.y=.36+k*.5})})}let b=Qt(2048,72,()=>{});lc={tex:b,last:""};let N=An({map:b});for(let E=0;E<4;E++){let M=function(z,k,H,B,W,oe){e3(z,k*nn(T)+B*Pe(T),H,-k*Pe(T)+B*nn(T),W,oe,T)},I=function(z,k,H,B,W,oe,ue){cc(z,new Mt(W,oe,ue),k*nn(T)+B*Pe(T),H,-k*Pe(T)+B*nn(T),T)},U=function(z,k,H,B,W,oe,ue=W,Ve=12){cc(z,new Lt(ue,W,oe,Ve),k*nn(T)+B*Pe(T),H,-k*Pe(T)+B*nn(T),T)},T=E*$t/2;M(E?v:S,0,2.15,-5,10,3.94),M(w,0,4.21,-5.01,10,.55),I(c,0,.138,-4.89,10,.32,.23),I(f,0,.285,-4.82,10,.045,.22),I(a,0,.175,-4.747,10,.032,.06),I(g,0,.045,-4.76,10,.045,.11),I(c,0,4.13,-4.91,10,.36,.29),I(f,0,3.96,-4.86,10,.07,.3),I(a,0,3.92,-4.735,10,.029,.07),M(N,0,4.142,-4.755,9.32,.295);for(let z of[-4.65,4.65]){I(c,z,2.12,-4.753,.51,4.24,.47),I(u,z,2.1,-4.706,.42,4.2,.49),I(f,z,2.1,-4.46,.27,4,.06),I(a,z,2.1,-4.42,.048,4,.03);for(let k of[.22,.59,3.67,4.03])I(f,z,k,-4.7,.62,.17,.66),I(a,z,k+.072,-4.69,.64,.017,.67)}if(E===2){let z=An({map:ge["wall"+[9,11,17,11,16,15,12,10,17,11][s]]});I(c,0,1.58,-4.93,2.81,2.89,.19),M(z,0,1.61,-4.826,2.48,2.54);for(let k of[-1.29,1.29])I(a,k,1.61,-4.804,.054,2.65,.08);I(f,0,2.95,-4.806,2.82,.15,.08),I(a,0,2.96,-4.749,1.95,.04,.04)}if(E%2)for(let z of[-1,1]){let k=z*2.68;if(s===2){U(c,k,3.31,-4.73,.027,1.57),U(c,k,2.47,-4.73,.28,.19,.09),U(g,k,1.68,-4.73,.28,1.49);for(let H of[1.09,2.22])U(a,k,H,-4.73,.292,.07);M(y,k,1.68,-4.44,.42,.42)}else if(s===0||s===6||s===7){U(f,k,.34,-4.74,.37,.68,.28),U(u,k,.93,-4.74,.28,.55,.38);for(let H of[.09,.67,1.21])U(a,k,H,-4.74,.402,.061);if(s===0||s===7)M(An({map:ge[15],transparent:!0,alphaTest:.08}),k,1.88,-4.64,1.62,1.62);else for(let H=0;H<3;H++)for(let B=0;B<3-H;B++){let W=k+.22*(B-1+.5*H),oe=1.25+H*.25;U(h,W,oe+.065,-4.67,.014,.13),U(a,W,oe+.19,-4.67,.04,.12,.109)}}else if(s===1||s===3){for(let B of[.22,.42,2.44,2.6])U(B===.42||B===2.44?a:f,k,B,-4.81,.46,.14);for(let B of[-.42,.42])I(d,k+B,1.42,-4.71,.064,2,.1);let H=new zt(new kt({map:ge[s===3?"gag0":10],transparent:!0}));hc.push(H.material),e.add(H),H.scale.setScalar(.89),H.position.set(k*nn(T)-4.65*Pe(T),1.46,-k*Pe(T)-4.65*nn(T)),Tr.push(B=>{H.position.y=1.46+.2*Pe(B*2.4+k),H.material.rotation=.14*Pe(B*3+T)})}else if(s===4||s===5||s===9){I(d,k,1.85,-4.85,.27,3.83,.31);for(let H of[.39,.65,2.9,3.5])I(c,k,H,-4.76,.38,.14,.39);I(a,k,1.78,-4.674,.08,2.15,.04)}}if(s===2||s===8)for(let z=0;z<3;z++)I([g,h,g][z],0,.43+.22*z,-4.55,9.36,.045,.045);if(s===4||s===5||s===9){I(c,0,.43,-4.76,9.55,.43,.49),I(a,0,.59,-4.498,9.55,.035,.024);for(let z=0;z<7;z++){let k=new zt(new kt({map:ge[s===4?3:s===9?"s2":5],transparent:!0}));hc.push(k.material),e.add(k),k.scale.setScalar(.44),Tr.push(H=>{let B=(z*1.19+H*.94)%8.33-4.165;k.position.set(B*nn(T)-4.67*Pe(T),.83+(s===4?ei(0,Pe(B*3))**6*.75:0),-B*Pe(T)-4.67*nn(T))})}}if(s===6||s===0)for(let z of[-3.74,3.74]){U(f,z,3.76,-4.59,.026,1.08);for(let k=0;k<3;k++)U(k===1?h:a,z,3.04-.12*k,-4.59,.22-.056*k,.13)}if(s===8)for(let z of[-3.95,-3.43,3.43,3.95]){I(g,z,2.16,-4.82,.057,3.26,.15);for(let k=0;k<7;k++)I(h,z,1+k*.39,-4.732,.08,.088,.04)}if(!_)for(let z of[-3.8,-1.72,1.72,3.8])I(c,z,4.26,-2.31,.35,.25,5.3),I(f,z,4.11,-2.31,.38,.09,5.3),I(a,z,4.05,-2.31,.108,.04,5.3)}let L=Qt(64,64,E=>{let T=E.createRadialGradient(32,32,0,32,32,32);T.addColorStop(0,"#ffffff"),T.addColorStop(.18,"#ffffff80"),T.addColorStop(1,"#ffffff00"),E.fillStyle=T,E.fillRect(0,0,64,64)});pm=[],delete ge.area,delete ge.mark,delete ge.lane;for(let E=0;E<88;E++){let T=E<16,M=new zt(new kt({map:L,color:t,blending:gt,transparent:!0,depthWrite:!1})),I=E*$t/8,U=T?4.37*nn(I):Math.random()*9-4.5,z=T?4.37*Pe(I):Math.random()*9-4.5;hc.push(M.material),e.add(M),M.position.set(U,0,z),M.scale.setScalar(T?.98:.02+Math.random()*.048),pm.push(M)}for(let[E,T]of Oa){let M=Aa(T),I=new je(M,E);e.add(I),uc.push(M);for(let U of T)U.dispose()}Oa.clear()}function gm(n){Er||(Er=new nf({canvas:document.querySelector("#world"),antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"}),Er.setPixelRatio(1)),n3(),Yt=new Os,Yt.background=new Ye(n.data.base),Ut=new wn(67,1,.025,65),Ut.rotation.order="YXZ",Fy();let e=(...i)=>n.director||n.foes.some(s=>s.type==="amir"||i.includes(s.type));e("yariv")&&yy(Qt,ge,n.data.id==="yariv"?8:"Spare");let t=new ft;Oa=new Map,t3(n,t),Yt.add(t),t.scale.set(n.room.w/5,1.83,n.room.h/5),Yt.fog=n.tune.haze?new ha(11450825,1.6,11.5):new ha(new Ye(n.data.base).multiplyScalar(.47),8.4,38),n.tune.haze&&Yt.background.setHex(11450825),za=Qt(64,64,i=>{let s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#000118ed"),s.addColorStop(1,"#00011800"),i.fillStyle=s,i.fillRect(0,0,64,64)});for(let i=0;i<2;i++)ge["chord"+i]=Qt(512,224,s=>_g(s,i));ge.fire=Qt(64,64,i=>{let s=i.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,"#ffffff"),s.addColorStop(.34,"#ffff9e"),s.addColorStop(.48,"#ff4d13"),s.addColorStop(1,"#ea0a0000"),i.fillStyle=s,i.fillRect(0,0,64,64)}),ge.ring=Qt(128,128,i=>{i.strokeStyle="#fff",i.lineWidth=5,i.beginPath(),i.arc(64,64,56,0,2*$t),i.stroke()}),xy(Qt,ge),Ty(Qt,ge),O1(Qt,ge),ty(Qt,ge),j1(Qt,ge),ge.paw=Qt(256,256,i=>Fo(i,128,128,127)),e("yehuda","yariv")&&(ge.certificate=Qt(640,480,i=>am(i,!1)),ge.approved=Qt(640,480,i=>am(i,!0))),K1(n,{scene:Yt,mat:An,maps:ge,surface:uc,canvas:Qt,machines:Tr,shadows:za}),gy(n,{scene:Yt,mat:An,maps:ge,surface:uc,canvas:Qt,machines:Tr,shadows:za}),zy=Cy(Yt,matchMedia("(pointer:coarse)").matches?2:4)}var zy;function n3(){if(Yt){for(let n of It.values())Gy(n);It.clear(),Ua.clear();for(let n of[ky,hc,uc]){for(let e of n)e.dispose();n.length=0}Yt.clear()}}function Fy(){if(!Er)return;let n=innerWidth/innerHeight,e=bt(matchMedia("(pointer:coarse)").matches?920:1260,Math.round(innerHeight*bt(1.6,devicePixelRatio)));Er.setSize(Math.round(e*n),e,!1),Ut.aspect=n,Ut.baseFov=Ut.fov=ei(59,bt(98,66*Math.pow(1.62/n,.5))),Ut.updateProjectionMatrix()}window.addEventListener("resize",Fy);var i3=new G;function By(n){return i3.set(n.x,n.y+(n.small?1.15:1.63),n.z).project(Ut)}var ac=new G;function s3(n,e,t){let i=ac.set(n,e,t).distanceTo(Ut.position);return ac.project(Ut),ac.z<1?{x:ac.x/2+.5,y:ac.y/2+.5,far:i}:null}function fc(){return Math.atan(Math.tan(Ut.fov*$t/360)*Ut.aspect)}function Gy(n){n.traverse(e=>{e.material?.dispose(),e.isSprite||e.geometry?.dispose()}),Yt.remove(n)}function Ar(n,e){let t=new zt(new kt({map:e,transparent:!0,depthWrite:!1,alphaTest:.045}));return n.add(t),t}var dm=new Ye,r3=new Ye;function o3(n,e,t,i,s,r){n.aura||(n.aura=Ar(n,ge.halo),n.aura.material.blending=gt,n.aura.renderOrder=0,n.aura.material.color.set(e.data?.color||"#ffffff"));let o=n.aura,a=e.burnt>0?16751150:e.exposed>0?3135743:e.wind>0?16719928:0;dm.set(e.data?.color||"#ffffff"),a&&dm.setHex(a),o.material.color.lerp(r3.copy(dm),.2),o.material.opacity=r?0:(a?.42:e.enraged?.34:.2)+.05*Pe(t*(e.enraged?9:3))+(e.wind>0?.3*i:0),o.position.y=n.s.position.y,o.scale.setScalar(s*(1.36+(e.wind>0?.3*i:0)))}function Li(n,e,t,i){let s=new je(new yt(1,1),new xt({map:e,transparent:!0,opacity:i,depthWrite:!1,color:t}));return s.rotation.x=-$t/2,n.add(s),s}function xm(n){return Ua.has(n)||Ua.set(n,Qt(384,128,e=>{e.font="italic 92px Impactful",e.lineWidth=17,e.lineJoin="round",e.textAlign="center",e.strokeStyle="#130d24",e.strokeText(n,191,103,344),e.fillStyle=n.startsWith("\u2212")?"#fff2ca":"#ffdf39",e.fillText(n,191,103,344)})),Ua.get(n)}function a3(n){let{host:e,data:t,time:i}=n,s=n.director?"Wave "+n.director.wave+"  \u2022  "+(n.director.title||"Checking for new mail"):e.wind?e.label:e.reserve?"Miluim \u2022 Available on Teams":e.type==="gal"?"I report directly to myself":e.enraged?t.title:t.room,r=St(i*10);if(lc.last===r)return;lc.last=r;let o=lc.tex.image.getContext("2d");o.fillStyle=e.wind?"#a70923":"#090818",o.fillRect(0,0,2048,72),o.font="50px Display",o.textAlign="center",o.fillStyle=e.wind?"#fff6e5":t.color;for(let a=-(r*8%1024);a<2500;a+=1024)o.fillText("\u2726    "+(n.director?"INBOX ZERO":n.foes.map(c=>c.type).join(" + ").toUpperCase())+"    /    "+s.toUpperCase()+"    \u2726",a,55,928);lc.tex.needsUpdate=!0}function l3(n){return Qt(n?384:128,n?384:512,(e,t,i)=>{if(e.fillStyle="#ff1232a6",e.strokeStyle="#ffb288",e.lineWidth=n?9:7,n)e.beginPath(),e.arc(t/2,i/2,t*.476,0,2*$t),e.fill(),e.stroke(),e.save(),e.translate(t/2,i/2),e.rotate(-.23),e.fillStyle="#fff4df",e.font="68px Impactful",e.textAlign="center",e.fillText("DENIED",0,29),e.strokeRect(-110,-55,220,106),e.restore();else{e.fillRect(0,0,t,i),e.strokeRect(3,2,t-6,i-4);for(let s=0;s<10;s++)e.beginPath(),e.moveTo(20,s*54),e.lineTo(64,s*54+25),e.lineTo(108,s*54),e.stroke()}})}var c3={bathroom:[0,.897,.44,"#063a55"],restaurant:[2,.763,.42,"#b0123c"],books:[3,.84,.3,"#ffe2a0"],scales:[4],rack:[5]},h3={limo:[0,5.3],ev:[1,4.3],jeep:[2,3.3],bike:[3,1.8]};function u3(n,e){return Ua.get("~"+n)||Ua.set("~"+n,Qt(256,96,t=>{t.font=/[א-ת]/.test(n)?"700 78px Hebrew":"84px Impactful",t.textAlign="center",t.textBaseline="middle",t.fillStyle=e,t.shadowColor=e,t.shadowBlur=9,t.fillText(n,128,51,240)})).get("~"+n)}function f3(n,e){let t=n.arrival,i=t.t,{prop:s,extra:r}=t,o=bt(1,i/Wt.in),a=ei(0,bt(1,(i-Wt.leave)/.4)),c=(1+2.2*(o-1)**3+1.2*(o-1)**2)*(1-a*a);if(t.door){let[x,m,p,v]=c3[t.door],S=2.95;s.x=t.x,s.z=t.z-1.45;let _=e(s,"door"+(t.door==="bathroom"&&i>=Wt.out?1:x),S*(c/2-.013),S,{ground:!0});_.s.scale.set(S*(1+.25*(1-c)*(1-a)),ei(.001,S*c),1),_.s.renderOrder=0,_.visible=c>.01;let R=t.sign||(t.door==="bathroom"?"WC":"");R&&(_.sign||(_.sign=Ar(_,u3(R,v)),_.sign.renderOrder=1),_.sign.position.y=S*c*m,_.sign.scale.set(S*p,ei(.001,S*p*.375*c),1));return}let{x:h,moving:u}=Q0(t);if(t.ride==="jesse"){r.x=h,r.z=t.z+.1,e(r,"run-jesse"+(u?St(i*15)%8:0)+"L",.5,1.25,{ground:!0});let x=n.boss.x-.35,m=e(s,"blank",-5,.01);s.x=r.x,s.z=r.z,m.leash||(m.leash=new je(new Mt(1,.022,.022),new xt({color:16732043})),m.add(m.leash));let p=x-h-.25,v=.38,S=Math.hypot(p,v);m.leash.visible=i<Wt.leave-.4,m.leash.position.set(.25+p/2,.62+v/2,0),m.leash.scale.x=S,m.leash.rotation.z=Math.atan2(v,p);return}let[f,d]=h3[t.ride];if(s.x=h,s.z=t.z-(t.ride==="bike"?.35:1.2),t.ride==="bike"&&i<Wt.here){let x=i<.78?St(i*13)%6:i<1.12?6:7;e(s,"bike"+x,.97,2,{ground:!0,rot:x===7&&i%.3<.1?.02:0});return}let g=d*.6,l=e(s,"ride"+f,g*.484*(t.ride==="bike"?c:1)+(u?.025*Ms(Pe(i*31)):0),d,{ground:!0,rot:u?.006*Pe(i*23):0});l.s.scale.set(d,ei(.001,g*(t.ride==="bike"?c:1)),1),l.s.renderOrder=0,l.sh.scale.set(d*.95,d*.2,1),l.visible=h>t.x-9.5&&(t.ride!=="bike"||c>.01)}function d3(n,e,t,i){let{sasson:s,time:r}=n,o=1.3,a=s.mode==="entrance";if(a&&(s.t<Rt.smoke+.25&&t(s.host),i(s.show,()=>ny(ge)).sync(s,n.p,Ut,o),s.t<Rt.reveal))return;let c=iy(s,r),u=s.speed>.4&&!s.wind?.05*Ms(Pe(s.stride*2.5)):.012*Pe(r*5),f=s.wind>0?1-s.wind/s.delay:0,d=s.mode==="out"?.5*Pe($t*bt(1,(r-s.outAt)/.42)):0,g=e(s,"sasson"+c,s.y+o*.469+u+d,o,{ground:!0,rot:s.mode==="strip"&&s.look==="sweater"?.05*Pe(r*70):0});g.s.scale.y*=1-.05*f;let l=s.hit/.089;g.s.material.color.setRGB(1+l*1.9,1-l*.2,1-l*.3),g.s.renderOrder=a?8:1;let x=Je(n.room,s.x,s.z,0,s.y+.05);g.sh.position.y=x+.02,g.sh.scale.set(.72,.42,1),g.mark||(g.mark=Li(g,ge.ring,16760146,.95),g.tag=Ar(g,xm("SASSON")),g.tag.scale.set(.93,.31,1)),g.mark.visible=s.mode==="fight",g.mark.position.y=x+.025,g.mark.scale.setScalar(s.wind?1.5-.5*f:1),g.mark.material.color.setHex(s.wind?16201767:16760146),g.tag.visible=s.mode!=="strip"&&!(a&&s.t<Rt.hello),g.tag.position.y=s.y+1.2+u,g.tag.renderOrder=a?8:1}function p3(n,e){let{jesse:t,p:i,time:s}=n,{mark:r,mode:o,from:a,to:c,t:h}=t,u=o==="run",f=o==="pounce",d=o==="warn",g=(c.x-a.x)*nn(i.a)+(c.z-a.z)*Pe(i.a)<0,l=u?"run-jesse"+St(s*15)%8+(g?"L":""):d?"jesse1":f?h<.69?"jesse2":"jesse3":o==="sit"||h<.38?"jesse4":St(s*5)%2?"jesse0":"jesse5",x=u?1.43:f?1.13:1.15,m=Math.hypot(t.x-i.x,t.z-i.z),p=bt(1,ei(0,(m-.48)/1.05)),v=u?.04*Ms(Pe(s*13)):d?.036*Ms(Pe(h*$t*3)):.014*Pe(s*7),S=e(t,l,t.y+x*(u?.37:.44)+v,x,{ground:!0,alpha:p,rot:f?.19*t.side*Pe(h*$t):0});d&&(S.s.scale.y*=1-.12*h),f&&(S.s.scale.x*=1+.07*Pe($t*h));let _=Je(n.room,t.x,t.z);S.sh.position.y=_+.021,S.sh.material.opacity=.74/(1+ei(0,t.y-_)),S.paw||(S.paw=Li(S,ge.paw,ka,.88),S.timer=Li(S,ge.ring,16759019,1),S.paw.renderOrder=1,S.timer.renderOrder=2,S.tag=Ar(S,xm("JESSE")),S.tag.scale.set(.93,.31,1)),S.tag.visible=!f&&p>.68&&m>2,S.tag.position.y=t.y+1.24+v,S.paw.visible=S.timer.visible=!!r,r&&(S.paw.position.set(r.x-t.x,r.y+.047,r.z-t.z),S.paw.rotation.z=i.a,S.paw.scale.setScalar(r.r*2),S.timer.position.copy(S.paw.position),S.timer.position.y+=.01,S.timer.scale.setScalar(r.r*(2.25+.7*Ec(t))),S.paw.material.opacity=.77+.19*Pe(s*17))}function _f(n){let{p:e,time:t}=n,i=n.shake*(Math.random()-.5),s=(n.impact/.45)**2,r=Pe($t*n.rush/.235),o=(n.introTime||0)/.86,a=o*o*(3-2*o),c=Ut.baseFov+a*9+r*7+s*3.6-n.focus*11.7+n.bolt*9+(n.gun?1.04:.34)*n.recoil;Ms(Ut.fov-c)>.015&&(Ut.fov=c,Ut.updateProjectionMatrix()),Ut.position.set(e.x,e.y+.865,e.z),Ut.rotation.set(e.pitch,-e.a,i*.28+n.roll+.073*s*n.thump,"YXZ"),a&&(Ut.position.x-=1.55*a,Ut.position.y+=4.48*a,Ut.position.z+=5.12*a,Ut.rotation.x-=.47*a,Ut.rotation.y-=.15*a),Ut.updateMatrixWorld(),a3(n);for(let l of Tr)l(t);pm.forEach((l,x)=>{l.position.y=x<16?.25:(t*.26+x*.851)%3.8,l.material.opacity=(.62+Pe(x*7+t*(x<16?3:1.9))*.27)*(x<16?.36:.88)});for(let l of n.traces)m3(n,l.x,l.y,l.z,l.color,l.bolt);n.traces.length=0;let h=new Set;function u(l,x,m,p,v={}){let S=It.get(l);return S||(S=new ft,It.set(l,S),Yt.add(S),S.s=Ar(S,ge[x]),v.ground&&(S.sh=Li(S,za,ka,.78)),v.ring&&(S.ring=Li(S,ge.ring,v.ring,.95))),h.add(l),S.position.set(l.x,0,l.z),S.s.position.y=m,S.s.scale.setScalar(p),S.s.material.map=ge[x],S.s.material.rotation=v.rot||0,S.sh&&(S.sh.position.y=.007,S.sh.scale.set(p*.84,p*.52,1)),S.ring&&(S.ring.position.y=.014,S.ring.scale.setScalar(p*(1+.06*Pe(t*6)))),S.s.material.color.set(v.color||ka),S.s.material.opacity=v.alpha??1,S}function f(l,x,m){let p=It.get(l);if(!p){p=new ft,Yt.add(p),It.set(l,p);let v=l.r?"mark":"lane";if(ge[v]||(ge[v]=l3(l.r)),p.base=Li(p,ge[v],ka,.85),p.base.scale.set(l.r?l.r*2:l.w,l.r?l.r*2:l.d,1),l.r){if(p.flash=Li(p,ge.ring,16771728,.9),l.id!=="stamp"&&(ge.area||(ge.area=Qt(256,256,S=>{S.fillStyle="#ff1739b0",S.strokeStyle="#ffa987",S.lineWidth=8,S.beginPath(),S.arc(128,128,123,0,2*$t),S.fill(),S.stroke()})),p.base.material.map=ge.area),l.id==="stamp"){p.plunger=[];for(let[S,_,R,w,y]of[[1.37,1.37,.12,.18,3476e3],[1.38,1.37,.26,.11,16762198],[1.37,.86,.51,.44,12324900],[.84,.32,.86,.26,16529456],[.31,.35,1.21,.67,9703470],[.46,.59,1.6,.32,14821411],[.6,.4,1.86,.22,16207679],[.41,.24,1.99,.08,16561744]]){let b=new je(new Lt(_,S,w,20),new xt({color:y}));b.userData.height=R,p.add(b),p.plunger.push(b)}}}else p.rotation.y=-l.a;p.position.set(l.x,.034+(l.y||0),l.z),My(p,l,ge)}if(h.add(l),wy(n,p,l,x,m),p.plunger){let v=Math.hypot(l.x-n.p.x,l.z-n.p.z);for(let S of p.plunger)S.position.y=S.userData.height+(m?(1-x)**2*13:x**1.8*64),S.visible=v>1.56&&S.position.y<4.2}p.base.material.opacity=m?x:.77+.21*Pe(t*23),m&&(p.base.position.y=(1-x)*.27,p.base.material.blending=gt),p.flash&&(p.flash.scale.setScalar(l.r*(m?3.8-x:2.24)),p.flash.position.y=m?.15:.39,p.flash.material.opacity=m?x:.59+.27*Pe(12*t))}for(let l of n.room.blocks)if(l.drop){let x=t-l.at,m=u(l,l.loot,.52+.075*Pe(x*4.7)+.51*Pe($t*bt(1,x*2)),.62,{rot:.11*Pe(x*3),ground:!0,ring:l.loot?5701631:16736330});m.s.renderOrder=3}for(let l of n.hazards){let x=It.get(l);x||(x=new ft,Yt.add(x),It.set(l,x),x.map=Li(x,ge.puddle,ka,.9),x.position.set(l.x,l.y+.045,l.z)),h.add(l),x.map.scale.setScalar(l.r*2.2*bt(1,(l.life-l.ttl)*9)),x.map.material.opacity=bt(.9,l.ttl)}for(let l of n.foes)!l.ghost&&l!==n.sasson&&n.as(l,()=>d(l));function d(l){let x=!!l.downAt,m=x?bt(1.04,t-l.downAt):0;for(let M of l.zones)f(M,l.wind/l.delay,!1);if(l.preview){let M=It.get(l.preview);M||(M=z1(ge),Yt.add(M),It.set(l.preview,M)),h.add(l.preview),M.sync(n,l,t)}let p=2.04,v=1-(l.wind/l.delay||0),S=l.type,_=l.anim>0?bt(5,2+St((.69-l.anim)*6.1)):l.wind>0?St(v*2.88):0;if(l.type==="gal")l.change?(S="callgal",_=(l.change>.49?l.reserve:!l.reserve)?[7,6,5,4,3,2,1,0][bt(7,St((1.26-l.change)*5.18)+(l.change<=.49?1:0))]:l.change>.49?l.change>1.04?0:l.change>.73?1:l.change>.61?2:3:l.change>.355?4:l.change>.225?5:l.change>.116?6:7):l.reserve?(S="reserve",_=l.muzzle?3:l.wind?v>.44?2:1:l.recover>.28?2:l.recover?1:0):l.move==="stamp"||!l.move?(S="stampgal",_=l.wind?v<.18?0:v<.34?1:v<.51?2:v<.923?3:4:l.anim>.599?5:l.anim>.382?6:l.anim?7:0,_===3&&(p*=1.14)):_=l.wind?v>.6?2:1:l.anim?l.anim>.41?3:4:0,l.change&&(p*=1+.12*Math.exp(-((l.change-.49)**2)/.008));else if(l.type==="daniel")S="band",_=vg(l,v),_>=4&&(p*=1.12),p+=l.pulse*.18;else if(l.type==="elad")S="fling",l.wind?_=v<.16?0:v<.44?1:v<.89?2:3:l.release?_=l.release>.17?4:l.release>.079?5:6:l.recover>.58?_=3:_=l.recover||n.shots.some(M=>M.disc&&M.owner===l)?7:0;else if(xf.includes(l.type)){if(S="act-"+l.type,_=_y(l,v),l.move==="fetch"&&!x)if(l.wind){if(_=v<.22?0:1,v>.4){let M=l.toy??={};M.x=l.x+nn(l.aim)*.62,M.z=l.z+Pe(l.aim)*.62,u(M,"tennis",l.y+.2+.62*Ms(Pe((v-.4)*13)),.3).s.renderOrder=3}}else(l.strike||l.recover)&&(S="yariv",_=l.strike||l.recover>.45?4:0);l.type==="tal"&&!(l.burnt>0)&&(l.move==="cans"||!l.wind&&!l.recover)&&(S="cola",_=vy(l,v))}if(l.flight&&!x)S="run-"+l.type+(l.reserve?6:2)+(l.dir<0?"L":"");else if(!l.wind&&!l.recover&&!l.change&&l.speed>.4){let M=l.type==="gal"?St(l.stride*7)%4+(l.reserve?4:0):St(l.stride*8)%8;S="run-"+l.type+M+(l.dir<0?"L":"")}else S+=_;l.wind>0&&(p*=1+.064*v);let R=by(l,v,t,_),w=l.wind||l.change||l.rush||l.muzzle||l.strike||l.release||l.pulse||l.flight||l.type==="daniel"&&l.recover,y=l.flinch>0&&!w,b=!x&&l.burnt>0;if(x||y||b){let M=["gal","reserve","elad","daniel","michael","sean","yehuda","tal","yaron","yariv","amir"].indexOf(l.reserve?"reserve":l.type),I=b?3:x?m<.09?0:m<.23?1:m<.545?2:3:l.flinch>.126?1:0;S="recoil"+"ABCDEF"[St(M/2)]+(M%2*4+I),p=1.91*(b?1:x?1+.068*Pe(bt(1,m*3.5)*$t)-.13*m:1)}let N=null;l.type==="yariv"&&(x||y||b||!w&&l.heel>0)&&(N=x?sg(t-l.downAt):b?[7,0,.035*Pe(t*5)]:ig(l),S="heel"+N[0],p=2.04),l.type==="tal"&&(b||x&&m>=.545)&&(S="cola7",p=2.04),p*=n.tune.size;let L=N?N[1]:x?.61*ei(0,Pe(bt(1,m/.545)*$t))+.073*ei(0,Pe((m-.545)*17))*(m>.545?1:0):R.up,E=u(l,S,p*.478+L,p,{ground:!0,ring:l.enraged?16723798:16760146,rot:N?N[2]:x?.125*Pe(m*11)*l.turn:R.tilt,alpha:1});if(E.position.y=l.y,x&&n.result!=="win"&&(E.s.material.opacity=bt(1,ei(.42,2.2-m*1.7))),l.flight){let M=Je(n.room,l.x,l.z,0,l.y)-l.y;E.sh.position.y=M+.02,E.ring.position.y=M+.025,E.s.material.rotation=.18*Pe($t*2*l.flight.t)}else E.sh.position.y=.018,E.ring.position.y=.021;let T=l.hit/.089;if(E.s.material.color.setRGB(1+T*1.98,1-T*.21,1-T*.31),x||(E.s.scale.y*=1+R.scale,E.s.scale.x*=1-R.scale*.59),o3(E,l,t,v,p,x),T&&!x&&(E.position.x+=Pe(e.a)*T*.11,E.position.z-=nn(e.a)*T*.11,E.s.material.rotation+=.07*T*(n.rounds%2?1:-1)),b)for(let M=0;M<3;M++){let I=t*4.2+M*2.094,U=(l.stars??=[{},{},{}])[M];U.x=l.x+nn(I)*.52,U.z=l.z+Pe(I)*.52,u(U,"spark",l.y+1.28+.06*Pe(t*7+M),.2+.04*Pe(t*13+M*2),{rot:I}).s.renderOrder=Pe(I)>0?4:0}if(E.ring.material.color.setHex(l.exposed?4653047:l.wind?16201767:l.enraged?16723798:16760146),l.wind&&E.ring.scale.setScalar(p*(1.44-.59*v)),!x&&l.echo)for(let M of l.echo){let I=1-(t-M.at)/.165;if(I<=0)continue;let U=u(M,S,E.s.position.y,p*(.86+I*.12),{alpha:I*.34,color:16742208});U.s.renderOrder=0}if(E.s.renderOrder=1,l.rush&&!x&&E.s.scale.multiplyScalar(1.05),x&&(E.ring.visible=!1),l.change&&!x?(E.wipe||(E.wipe=Li(E,ge.ring,16768359,.92),E.wipe.scale.setScalar(1.85)),E.wipe.visible=l.change<.87,E.wipe.position.y=(.87-l.change)*2.32,E.wipe.material.opacity=bt(1,l.change*4)):E.wipe&&(E.wipe.visible=!1),Ay(n,E,v,ge),(l.move==="papers"||E.copies)&&uy(E,l,v,ge),l.reserve&&(l.wind||l.muzzle)&&!n.result){E.sight||(E.sight=new je(new Mt(.014,.014,1),new xt({color:16725296,transparent:!0,depthWrite:!1})),E.add(E.sight),E.flash=Ar(E,ge.fire),E.flash.renderOrder=3);let M=-.54*nn(l.aim)+.17*Pe(l.aim),I=-.54*Pe(l.aim)-.17*nn(l.aim),U=l.target.x-l.x-M,z=l.target.z-l.z-I,k=E.sight;k.visible=!!l.wind&&v>.44,k.position.set(M+U*.44,1,I+z*.44),k.scale.z=.88*Math.hypot(U,z),k.rotation.y=Math.atan2(U,z),k.material.opacity=.4+.25*Pe(t*32)+.26*v,E.flash.visible=!0,E.flash.position.set(M,1.04,I),E.flash.scale.setScalar(l.muzzle?.57:.16+.085*v)}else E.sight&&(E.sight.visible=E.flash.visible=!1)}n.arrival&&f3(n,u),n.jesse&&p3(n,u);let g=(l,x)=>{let m=It.get(l);return m||(m=x(),Yt.add(m),It.set(l,m)),h.add(l),m.sync(l,t),m};n.sasson&&d3(n,u,l=>n.as(l,()=>d(l)),(l,x)=>{let m=It.get(l);return m||(m=x(),Yt.add(m),It.set(l,m)),h.add(l),m});for(let l of n.shots){if(l.gone)continue;let x=Uo(n,l);if(x?.path){l.road??={};let E=It.get(l.road);E||(E=Q1(ge),Yt.add(E),It.set(l.road,E)),h.add(l.road),E.sync(n,l,t)}if(l.doomed=!!x?.hit,l.ring){g(l,()=>B1(ge));continue}let m=Je(n.room,l.x,l.z,0,l.y);if(l.wave){let E=u(l,l.icon,l.y+.055*Pe(t*12),1.44,{rot:.125*Pe(l.age*8),ground:!0});E.sh.position.y=m+.02,E.s.scale.y*=.46,E.s.renderOrder=3;continue}if(l.paper||l.disc||l.tracer){let E=It.get(l);E||(E=l.paper?fy(ge,za):py(l,ge,za),Yt.add(E),It.set(l,E)),h.add(l),E.sync(l,Ut);continue}if(l.lob){l.spot??={};let E=It.get(l.spot);E||(E=F1(ge),Yt.add(E),It.set(l.spot,E)),h.add(l.spot),E.sync(l,t)}let p=Vs(l),v=p===Dt.back,S=Math.hypot(l.x-e.x,l.z-e.z),_=l.ball?.34:l.hatch?.52:l.icon===11?.65:l.gold?.42:l.icon==="envelope"&&!l.mail?.64:.54,R=(l.size??_)*(l.mail?1.12:1)*bt(1,.42+S*.4),w=l.lob?l.age*9:l.icon===5||l.icon==="s11"||l.icon==="s13"?l.age*8:l.mail?.16*Pe(t*4+l.phase):l.chick?.2*Pe(t*22):Pe(t*7+l.age)*.2,y=l.fake?.24+.12*Pe(t*31+l.x*5):l.wait>0&&!l.mail?.62+.3*Pe(t*26):1,b=u(l,l.icon,l.y+(v||l.lob?0:.05*Pe(l.age*8)),R,{rot:w,ground:!0,ring:p,alpha:y});b.s.renderOrder=3,b.sh.position.y=m+.02,b.ring.position.y=m+.028,b.sh.scale.set(.46+R*.5,.34+R*.3,1),b.ring.material.color.setHex(p),b.ring.visible=!l.lob&&!l.fake,b.ring.scale.setScalar((.4+R*.55)*(1+.09*Pe(t*9))),b.pool||(b.pool=Li(b,ge.halo,p,.4),b.pool.material.blending=gt,b.pool.renderOrder=1);let N=ei(0,l.y-m);b.pool.visible=!l.fake,b.pool.material.color.setHex(p),b.pool.position.y=m+.024,b.pool.scale.setScalar(1.1+R+N*.7),b.pool.material.opacity=.5/(1+N*.8),l.flash>0?b.s.material.color.setRGB(3,2.4,2.4):l.fake&&b.s.material.color.setHex(12033023),b.glow||(b.glow=Ar(b,ge.fire),b.glow.renderOrder=2,b.glow.material.blending=gt,b.streak=new je(new mr(1,1,7).rotateX(-$t/2),new xt({blending:gt,transparent:!0,opacity:.62,depthWrite:!1})),b.add(b.streak)),b.glow.visible=!l.fake,b.glow.material.color.setHex(p),b.glow.material.opacity=l.mail?.4:.72,b.glow.position.y=b.s.position.y,b.glow.scale.setScalar(R*(v?2.1:1.65));let L=Math.hypot(l.vx,l.vz);if(b.streak.visible=!l.fake&&!l.lob&&L>1.2,b.streak.visible){let E=b.streak,T=bt(l.mail&&l.mail!=="urgent"?.5:1.35,l.age*5,L*.17),M=Math.atan2(l.vx,l.vz),I=.1+R*.17;E.scale.set(I,I,T),E.material.color.setHex(p),E.rotation.y=M,E.position.set(-Pe(M)*T*.55,l.y,-nn(M)*T*.55)}l.full>1&&(b.bar||(b.bar=new je(new yt(1,.09),new xt({color:16769356,depthWrite:!1,transparent:!0})),b.add(b.bar),b.bar.renderOrder=4),b.bar.visible=l.hp<l.full,b.bar.quaternion.copy(Ut.quaternion),b.bar.position.y=l.y+R*.62,b.bar.scale.x=.9*R*ei(.05,l.hp/l.full))}for(let l of n.rockets){if(l.dog){let S=l.vx*nn(e.a)+l.vz*Pe(e.a)<0,_=u(l,"run-jesse"+St(t*17)%8+(S?"L":""),l.y+.5,1.25,{ground:!0});_.sh.position.y=Je(n.room,l.x,l.z,0,l.y+.1)+.02,_.s.renderOrder=3;continue}let x=u(l,"s10",l.y,.5*bt(1,.5+l.age*3),{rot:l.spin+l.age*11,ground:!0});x.sh.position.y=Je(n.room,l.x,l.z,0,l.y)+.02,x.s.renderOrder=3,x.streak||(x.streak=new je(new mr(.15,1,8).rotateX(-$t/2),new xt({color:16758076,blending:gt,transparent:!0,opacity:.7,depthWrite:!1})),x.add(x.streak));let m=Math.atan2(l.vx,l.vz),p=bt(1.7,l.age*9),v=Math.hypot(l.vx,l.vz);x.streak.scale.z=p,x.streak.rotation.set(-Math.atan2(l.vy,v),m,0,"YXZ"),x.streak.position.set(-Pe(m)*p*.5,l.y,-nn(m)*p*.5)}for(let l of n.fx){let x=l.ttl/l.life,m=bt(1,x*2);if(l.impact)f(l,x,!0);else if(l.star){let p=u(l,"spark",l.y,l.size*(.4+Pe($t*x)),{alpha:m,rot:x*.56,color:l.crit?16763986:16774337});p.s.renderOrder=4}else if(l.shock){let p=It.get(l);if(!p){p=new ft;for(let v=0;v<2;v++){let S=Li(p,ge.ring,v?16760373:16773090,1);S.material.blending=gt}Yt.add(p),It.set(l,p),p.position.set(l.x,l.y||0,l.z)}for(let[v,S]of p.children.entries())S.position.y=.12+.38*x*(1+v),S.scale.setScalar((1-.8*x**2)*(v?4.65:5.21)*(l.small?l.small/2.1:1)),S.material.opacity=m;h.add(l)}else if(l.chip){let p=It.get(l);if(!p){let v=new Mt(.155,.19,.12);for(let S=0;S<v.attributes.uv.count;S++){let _=v.attributes.uv;_.setXY(S,_.getX(S)*.29+Ms(l.vx%1)*.67,_.getY(S)*.3+Ms(l.vy%1)*.7)}p=new je(v,new xt({map:ge["case"+n.level]})),Yt.add(p),It.set(l,p)}h.add(l),p.position.set(l.x,l.y,l.z),p.scale.setScalar(m),p.rotation.set(x*13,l.vy*6,x*9)}else if(l.sweater){let p=u(l,"sweater",l.y,l.size,{alpha:bt(1,x*4),rot:.5*Pe((1-x)*9)});p.glow||(p.glow=Ar(p,ge.halo),p.glow.material.blending=gt,p.glow.material.color.setHex(16759098),p.glow.renderOrder=3,p.s.renderOrder=4),p.s.material.color.setRGB(2.5,2.4,3),p.glow.position.y=l.y,p.glow.scale.setScalar(l.size*1.5),p.glow.material.opacity=bt(.8,x*3)}else if(l.can)u(l,l.icon,l.y,l.size,{alpha:bt(1,x*5),rot:l.rot,ground:!0});else if(l.splat){let p=It.get(l);p||(p=new ft,Yt.add(p),It.set(l,p),p.map=Li(p,ge.can4,ka,1),p.map.rotation.z=l.x*9,p.position.set(l.x,(l.y||0)+.05,l.z)),h.add(l),p.map.scale.setScalar(l.size*(1.05-.55*x**5)),p.map.material.opacity=bt(.92,x*1.7)}else if(l.sheet)u(l,"sheet",l.y,.36,{alpha:bt(1,x*3),rot:l.vx*5+l.ttl*9}).s.scale.x*=.74;else if(l.word){let p=u(l,"ring",l.y,l.size,{alpha:m,rot:.12});p.s.material.map=xm(l.word),p.s.scale.y*=.34,p.s.renderOrder=4}else if(l.line){let p=It.get(l);if(!p){p=new ft,Yt.add(p),It.set(l,p);let v=new je(new Mt(l.width,l.width,l.len),new xt({color:l.color,transparent:!0,depthWrite:!1}));p.add(v),p.position.copy(l.pos),p.lookAt(l.target)}p.children[0].material.opacity=m,p.children[0].scale.x=p.children[0].scale.y=.3+x*.7,h.add(l)}else u(l,l.icon??"fire",l.y,l.size*(.55+.45*x),{color:l.color,alpha:m,rot:l.ttl*9})}for(let[l,x]of It)h.has(l)||(Gy(x),It.delete(l));zy(n),Er.render(Yt,Ut),a||hy(Er,n,Ut.aspect),Dy(Er,Ny(n,s3))}var Ms=Math.abs;function m3(n,e,t,i,s,r=!1){let o=r?.135:n.gun?.079:.058,a=r?.061:n.gun?.019:.013,{p:c}=n,h=new G(c.x+Pe(c.a)*.44+nn(c.a)*.064,c.y+.77+c.pitch*.43,c.z-nn(c.a)*.44+Pe(c.a)*.064),u=new G(e,t,i);n.fx.push({line:!0,width:a,target:u,pos:h.clone().lerp(u,.5),len:h.distanceTo(u),color:s,ttl:o,life:o})}var de=n=>document.getElementById(n),{min:yi,max:Ks,sin:xP,cos:yP,round:Rf,floor:Tf,PI:vP}=Math,_m=de("menu"),Vn=de("hud"),un=de("content"),To=de("world"),Zt="home",tt,Dn=!1,ni=0,vi=!1,Cr=null,Cf=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,dn=Cf;Vn.classList.toggle("touch",dn);document.addEventListener("pointerdown",n=>{Dn||!n.pointerType||(dn=Cf||n.pointerType!=="mouse",Vn.classList.toggle("touch",dn))},!0);var bm=new Map,Et,Ao,_i=!1,Rr,mc,Ba={},Qi=(n,e)=>{if(bm.has(n))return bm.get(n);try{return JSON.parse(localStorage.getItem("ase-"+n))??e}catch{return e}};function Ln(n,e){bm.set(n,e);try{localStorage.setItem("ase-"+n,JSON.stringify(e))}catch{}}var Ir=Qi("duels",{}),bi=Qi("round",0),Ga=Qi("order",null),Ys=0,Js=Qi("sensitivity",1);_i=Qi("mute",!1);var Zs=Qi("music",80),Cm=()=>_i?"Sound off":"Music "+Zs+"%",Ne={mode:"story"},Ni=Mi[Qi("difficulty")]?Qi("difficulty"):"full",Wn={foes:["gal"],rules:[],difficulty:"full"},Xy=null;u0(Ga)||(Ga=rn.map((n,e)=>e));var xc=()=>Qi("secret",!1)||bi>=9||is.every(n=>Ir[n]),Lr=()=>it("Pace: "+Mi[Ni].name,"pace");function qy(){de("audio").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9Z"/><path d="'+(_i?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")+'"/></svg>',de("audio").title=_i?"Unmute":"Mute"}qy();var dc=new Map;function So(n){return Ba[n]?Promise.resolve(Ba[n]):(dc.has(n)||dc.set(n,g3(n).finally(()=>dc.delete(n))),dc.get(n))}async function g3(n){for(let e=0;e<3;e++){let t=new AbortController,i=setTimeout(()=>t.abort(),7500);try{let s=await fetch("assets/"+n+".mp3",{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw new Error("Audio response "+s.status);let r=await Et.decodeAudioData(await s.arrayBuffer());return Ba[n]=r,r}catch{e<2&&await new Promise(s=>setTimeout(s,350*(e+1)))}finally{clearTimeout(i)}}}function If(){if(!Et||Et.state==="closed"){try{Et=new AudioContext}catch{return}let n=Et.createDynamicsCompressor();n.threshold.value=-6,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.14,n.connect(Et.destination),Ao=Et.createGain(),Ao.gain.value=.72,Ao.connect(n),Rr=new Mc(Et,n,So),So("standup"),So("score-menu").then(()=>{Zt==="home"&&So("score-crawl")});for(let e of["pew","jesse","upgrade","toast","crash","blam","rack","orbit","royal","riff","kit","crashkit","paddle","hen","perfect","bottle"])So(e)}Et.state!=="running"&&Et.resume().catch(()=>{})}function Yy(){_i||(!Et||Et.state!=="running"?(If(),Eo()):!Rr.current&&!dc.size&&Eo())}function lt(n,e,t,i="triangle",s=.12){if(!Et||_i)return;let r=Et.createOscillator(),o=Et.createGain(),a=Et.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=s,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(Ao),r.start(a),r.stop(a+t+.01)}function ym(n,e,t,i){let s=Et.sampleRate*t|0,r=Et.createBuffer(1,s,Et.sampleRate),o=r.getChannelData(0);for(let f=0;f<s;f++)o[f]=Math.random()*2-1;let a=Et.createBufferSource(),c=Et.createBiquadFilter(),h=Et.createGain(),u=Et.currentTime;a.buffer=r,c.type="bandpass",c.Q.value=1.1,c.frequency.value=n,c.frequency.exponentialRampToValueAtTime(e,u+t),h.gain.value=i,h.gain.setValueAtTime(i,u+t*.55),h.gain.exponentialRampToValueAtTime(1e-4,u+t),a.connect(c).connect(h).connect(Ao),a.start()}function ti(n,e=.65,t=1,i=!1){if(!Et||_i)return;if(n==="flush"){ym(2600,240,1.25,.5),lt(260,70,.9,"sine",.16);return}if(n==="fizz"){lt(1700*t,420,.045,"square",e*.2),ym(7200*t,3100,.46,e*.42);return}if(n==="cans"){for(let o=0;o<7;o++)setTimeout(()=>{let a=1e3+Math.random()*1500;lt(a,a*.62,.07,"triangle",e*.3),lt(a*2.4,a*2,.03,"sine",e*.16)},o*52+Math.random()*34);return}if(n==="snap"){lt(900,90,.06,"square",e*.3),lt(230,58,.5,"triangle",e*.4),setTimeout(()=>lt(120,330,.24,"triangle",e*.22),90);return}if(n==="engine"){lt(62*t,128*t,.95,"sawtooth",.13),lt(41*t,86*t,1,"square",.07),ym(300,900,.8,.1);return}if(n==="hum"){lt(180,840,.95,"sine",.12),lt(271,1270,.95,"sine",.06);return}if(n==="bell"){for(let[o,a]of[2093,2637,2093,2637].entries())setTimeout(()=>lt(a,a*.995,.42,"sine",.11),o*85);return}if(n==="hop"){lt(106,410,.2,"triangle",.27),lt(69,42,.1,"sine",.28);return}if(n==="land"){lt(118,34,.19,"sine",e),lt(309,46,.086,"triangle",e*.53);return}if(n==="launch"){lt(99,780,.47,"triangle",.29),lt(295,1260,.37,"sine",.126);return}if(n==="call"){lt(720,1230,.22,"sine",.19),lt(1080,1845,.29,"sine",.13);return}if(n==="clink"){lt(1950*t,635*t,.073,"sine",e*.57),lt(611*t,96,.052,"triangle",e*.44);return}if(n==="scan"){lt(1250,1350,.104,"square",e*.25),lt(2540,2090,.15,"sine",e*.34);return}if(n==="ping"&&(lt(984*t,618*t,.077,"sine",e*.37),lt(1230*t,985*t,.035,"triangle",e*.24),n="paddle"),n==="chirp"&&(n="hen"),n==="whiff"){lt(1500*t,340*t,.13,"sine",e*.5),lt(240*t,520*t,.1,"triangle",e*.3);return}if(n==="parry"&&(lt(85,41,.33,"sine",.42),n="perfect",e=.87),n==="warn")return lt(338*t,190*t,.34,"triangle",.21);if(n==="dash"){lt(130,990,.18,"sine",.22),lt(190,53,.16,"triangle",.28);return}if(n==="pew"&&e>=.3&&(lt(176,39,.137,"sine",.33),lt(720,110,.06,"triangle",.17)),n==="toast"&&e===.7&&t<1.2&&(lt(115,31,.255,"sine",.46),lt(268,52,.124,"triangle",.29)),n==="hurt")return lt(115,42,.27,"sawtooth",.18);if(n.startsWith("voice-"))return x3(n.slice(6),e);if(!Ba[n])return;let s=Et.createBufferSource(),r=Et.createGain();return s.buffer=Ba[n],s.loop=i,s.playbackRate.value=t,r.gain.value=e,s.connect(r).connect(Ao),s.start(),s}var vm=null;function x3(n,e){let[t,i]=Qf[n],s=Ba["amir-voice"];try{vm?.stop()}catch{}if(vm=null,!s){So("amir-voice");return}let r=Et.createBufferSource(),o=Et.createGain();r.buffer=s,o.gain.value=e*1.15,r.connect(o).connect(Ao),r.start(0,t,i+.08),vm=r,Rr?.duck?.(i)}function Sm(){Rr?.stop()}var Mm=()=>tt.director?tt.director.wave>4:tt.foes.some(n=>n.enraged),Zy=0;function Eo(){if(!Et||_i||!Zs||document.hidden){Sm();return}let n=Km(Zt);Dn?Rr.play(tt.data.id,Mm(),.0065*Zs,mc):Zt==="intro"||Zt==="briefing"?Rr.play(rn[ni].id,!1,.0039*Zs,mc):n==="crawl"?Rr.play(n,!1,.0065*Zs,n,{since:Et.currentTime-(performance.now()-Zy)/1e3,backup:!1}):n?Rr.play(n,!1,.0036*Zs,n,{backup:!1}):Sm()}function Jy(){If(),_i=!_i,Ln("mute",_i),qy(),_i||lt(350,770,.16),Eo();let n=un.querySelector("[data-cmd=music]");n&&Ft(n,Cm())}de("audio").onclick=Jy;de("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.fullscreenEnabled||(de("full").hidden=!0);for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+(17+Math.random()*83)+"%;animation-duration:"+(3+Math.random()*6)+"s;animation-delay:-"+Math.random()*9+"s",de("sparks").append(e)}function Nn(n,e,t,i){Am?.(),Am=null,Zt=n,Dn=!1,Cr=null,Df(),document.pointerLockElement&&document.exitPointerLock(),_m.hidden=!1,Vn.hidden=!0,_m.className=n,un.innerHTML=e,de("foot").textContent=t||"ASE WARS  /  TEL AVIV",de("stamp").textContent=i||"",un.getAnimations().forEach(s=>{s.cancel(),s.play()}),Eo(),(n==="intro"||n==="briefing")&&C3()}var y3=n=>String(n+1).padStart(2,"0"),$s=n=>n.toFixed(1)+"s",Ky=n=>'<a class="link" download="ASE-'+n+'.gif" href="clips/'+n+'.gif">Save GIF</a>',Ha=()=>is.filter(n=>Ir[n]).length;function Im(){$p(),ji.catchUp();let n=bi>0&&bi<10;Ne={mode:"story"},Nn("home",'<section class="hero"><h1>ASE<b>WARS</b></h1><div class="ribbon">EPISODES I \u2013 IX</div><p>Nine coworkers went to the dark side.<br>HR is not coming.</p>'+Jt(n?"Continue \u2022 "+$a(bi):bi===10?"Play again":"Start campaign",n?"continue":"start")+Jt("Game modes","modes","btn levels")+'<div class="actions">'+(n?it("Restart","start"):"")+it("Episodes","choose")+it("Daily","mode-daily")+it("Office Cam","reels")+(ji.on?it("High scores","scores"):"")+"</div></section>","ASE WARS   /   TEL AVIV",Ha()?Ha()+" / 9   DEFEATED":"SIX MODES   //   TEN BOSSES")}function $y(){let n=Zt==="pause",e='<div class="ends">'+(n?"":Lr())+(n?it("\u2039 Resume","resume"):it("\u2039 Menu"))+"</div>";Nn("choose",'<section class="pick"><div class="hline"><h2>Pick an <span>episode</span></h2>'+e+'</div><div class="rivals">'+rn.map((t,i)=>{let s=Ir[t.id],r=i===9&&!xc();return'<button class="rival tile'+(i===9?" secret":"")+(r?" locked":"")+'" data-cmd="duel-'+i+'"'+(r?" disabled":"")+' aria-label="Episode '+$a(i)+" \xB7 "+(r?"Locked":qn(t.id)+" \xB7 "+t.room)+(s?" \xB7 Best "+$s(s):"")+'" style="--color:'+t.color+";--arena:url(assets/level-"+t.id+'.webp)"><small>'+$a(i)+"</small>"+(s?"<strong>\u2713 "+$s(s)+"</strong>":"")+ss(t.id)+"<div><h3>"+(r?"???":qn(t.id))+"</h3><p>"+(r?"Finish the campaign":t.room)+"</p></div></button>"}).join("")+"</div></section>",dn?"Campaign progress stays saved":"1 \u2013 9, 0  /  Pick an episode   \u2022   Campaign progress stays saved",Ha()+" of 9 beaten")}function Pm(){return'<div class="film"><canvas width="960" height="416" id="reel"></canvas><i id="progress"></i><p id="caption"></p></div>'}function Lm(n){Cr={h:n,hit:n==="elad"?3.2:2.58,time:0,ctx:de("reel").getContext("2d"),frame:-1},jy(0)}function jy(n){let e=Cr,t=e.time+=n;if(e.pet&&(e.pet=Ks(0,e.pet-n)),t>e.hit+3.13&&(e.time=t=0,e.impact=!1),Tf(t*16)!==e.frame){if(e.frame=Tf(t*16),t>=e.hit&&!e.impact&&(e.impact=!0,e.h!=="daniel"&&ti(e.h==="jesse"?"jesse":e.h==="gal"?"royal":e.h==="michael"?"blam":"rack",.43,1.13)),e.impact&&!e.effect&&(e.effect=!0,e.h==="sean"&&ti("hen",.45,1.17),e.h==="tal"&&ti("bottle",.88,1),e.h==="yaron"&&ti("ping",.48,1),e.h==="yehuda"&&ti("scan",.29)),e.impact||(e.effect=!1),e.h==="daniel"){let s=[.5,1.5,2.25,2.58,2.98,3.38,3.58,3.78,4.38,4.58,4.78].findLastIndex(r=>t>=r);s>=0&&s!==e.note&&ti(s<3?"riff":s===7||s===10?"crashkit":"kit",.65,[1,.86,1.12,1,.9,1.1,1.2,1,.97,1.13,1][s]),e.note=s}e.h==="gal"&&t<e.hit+.57&&(e.rang=!1),e.h==="gal"&&t>=e.hit+.57&&!e.rang&&(e.rang=!0,ti("call")),Oy(e.ctx,e.h,t,e.pet),de("caption").textContent="\u201C"+Lo[e.h][e.impact?2:1]+"\u201D",de("progress").style.transform="scaleX("+t/(e.hit+3.13)+")"}}function wm(n){let e=sr[(n+sr.length)%sr.length];Nn("gallery",'<section class="cinema"><div class="hline"><h2>'+e+" <span>/ Office Cam</span></h2>"+it("\u2039 Menu")+"</div>"+Pm()+'<div class="row">'+it("\u2039 Prev","prev")+Ky(e)+(e==="jesse"?Jt("Pet Jesse","pet"):Jt("Fight "+e,"duel-"+is.indexOf(e)))+it("Next \u203A","next")+"</div></section>","OFFICE CAM   /   "+Lo[e][4],y3(sr.indexOf(e))+" / 10"),Lm(e)}function Dm(){return'<div class="keys">'+(dn?"<b>Drag Fire</b> to aim and shoot &nbsp; <b>Stick</b> move &nbsp; <b>Jump</b> vault &nbsp; <b>Swap</b> 3 guns":"<b>Mouse</b> aim &nbsp; <b>Click / F</b> fire &nbsp; <b>1 2 3</b> guns &nbsp; <b>Space</b> jump &nbsp; <b>WASD</b> move &nbsp; <b>Shift</b> dash &nbsp; <b>Q</b> shield")+'</div><p class="fine tones"><span style="--c:#ff3048">Red path hits you</span><span style="--c:#3dffb0">Green path misses</span>'+[["#35fffa","Shoot it back"],["#c168ff","Shoot it down"],["#ffc629","Jump over it"]].map(([n,e])=>'<span style="--c:'+n+'">'+e+"</span>").join("")+"</p>"}var Nm=n=>"Episode "+$a(n),gc=()=>vi?ni:Ys,Qy=()=>{Ln("campaign",{}),xc()&&Ln("secret",!0),Ga=h0(Math.random()*1e9>>>0),bi=0,Ln("order",Ga),Ln("round",0),E3()},pc=n=>{Ys=n,Fa(Ga[n])};function Fa(n,e=!1){ni=n,vi=e,Ne={mode:"story"},mc={};let t=rn[ni];Nn("intro",'<section class="brief"><div class="reelwrap">'+(n===9?Uc(["amir"]):Pm())+'</div><div class="info">'+Hr(Nm(gc())+"  \u2022  "+t.room)+"<h2>"+qn(t.id)+"</h2><h3>"+t.title+'</h3><p class="tip">'+t.tip+'</p><div class="row">'+Jt("Fight "+qn(t.id),"go")+Lr()+it("Back",vi?"choose":"home")+'</div></div><div class="instructions">'+Dm()+"</div></section>","Jump over shots. Land an airborne hit for 50% more damage.",Ir[t.id]?"Best   "+$s(Ir[t.id]):""),n<9&&Lm(t.id)}var ji=new Nc({read:Qi,store:Ln}),Af=0;function Tm(n,e,t){if(!ji.on||!(e>0))return;let i=++Af,s=document.createElement("div");s.className="post",un.querySelector(".row").before(s);let r=()=>i===Af&&s.isConnected,o=async()=>{s.textContent="Filing your score\u2026";try{let a=await ji.post(n,e,t);if(!r()||!a)return;s.innerHTML=(a.rank?"<b>#"+a.rank+"</b> on the shared board"+(a.best>e?" with your best, "+bn(a.best):""):"Not in the top 25 yet")+it("See the board","scores-"+n.split("-")[0]),a.rank===1&&a.best===Math.floor(e)&&ti("royal",.8,1.2)}catch{r()&&(s.textContent="The board is out of office. Your score is saved and will be sent later.")}};if(ji.name.length>1)return o();s.innerHTML=$f(),s.firstChild.onsubmit=a=>{a.preventDefault(),ji.name=s.querySelector("input").value,ji.name.length>1?o():s.querySelector("input").focus()}}async function Hy(n="campaign"){kc[n]||(n="campaign");let e=++Af,t=n==="daily"?"daily-"+Pc().number:n,i=(o,a)=>{Nn("scores",D0({tab:n,list:o,note:a,name:ji.name}),"Your best run in each mode","")};i(null,"Asking the database nicely\u2026");let s=null,r="Nobody yet. This could be you.";try{s=await ji.top(t)}catch{r="The board is out of office. Try again in a minute."}e===Af&&Zt==="scores"&&i(s,r)}var ev=()=>Mi[Ni].name,vn=n=>Qi(n,{});function km(){let n=Pc(),e=vn("daily"),t=vn("overtime"),i=vn("inbox"),s=Object.keys(vn("pairs")).length;Nn("modes",R0({campaign:Ha()?Ha()+" / 9":"",overtime:t.n?"Shift "+t.n:"",pairs:s?s+" / "+ir.length:"",inbox:i.n?"Wave "+i.n:"",daily:e.key===n.key?"\u2713 "+bn(e.score):"#"+n.number},Lr()),dn?"":"1 \u2013 6  /  Pick a mode","")}function Um(n){if(n==="campaign")return bi>0&&bi<10?pc(bi):Qy();if(n==="pairs")return Nn("pairs",C0(vn("pairs"),Lr()),"Hit one and the other keeps talking","");if(n==="custom")return Sf();if(n==="daily")return tv();Ne={mode:n,seed:Math.random()*1e9>>>0,n:1,owned:[],score:0,carry:null},n==="inbox"?_3():v3()}function yc(n,e,t){ni=n.level??wi(n.foes[0]),mc={},Nn("briefing",I0({guide:Dm(),...n}),e,t)}function v3(){let n=vn("overtime"),e=Ic(Ne.seed,1);yc({art:0,level:wi(e.foes[0]),over:"Overtime  \u2022  Endless",name:"One more <span>shift</span>",sub:"It\u2019s 17:59",tip:"Your health carries over. Win a shift, pick a perk. Every fourth shift is double-booked, and every tenth goes to A.M.I.R.",buttons:Jt("Clock in","go")+Lr()+it("Back","modes")},"First up: "+ws(e.foes),n.n?"Best   Shift "+n.n+"   /   "+bn(n.score):"")}function _3(){let n=vn("inbox");yc({art:2,level:8,over:"Inbox Zero  \u2022  Survival",name:"99+ <span>unread</span>",sub:"All of it marked urgent",tip:"Shoot the mail before it reaches you. Leave the green phishing mail alone and let it drift past. A perk every third wave.",buttons:Jt("Open inbox","go")+Lr()+it("Back","modes")},"The PDF-614 clears a crowd. Aim it at your feet to jump higher.",n.n?"Best   Wave "+n.n+"   /   "+bn(n.score):"")}function b3(n){let e=ir[n];Ne={mode:"pairs",foes:e.foes,rules:[],pair:n},yc({foes:e.foes,over:"Double-booked  \u2022  "+(n+1)+" of "+ir.length,name:e.name,sub:ws(e.foes),tip:e.line+" They take turns attacking. Knock one out and the other gets angry.",buttons:Jt("Fight","go")+Lr()+it("Back","mode-pairs")},"Your shots go to whoever you\u2019re aiming at",vn("pairs")[n]?"Best   "+bn(vn("pairs")[n]):"")}function tv(){let n=Pc(),e=vn("daily"),t=e.key===n.key,i=vn("attendance");Ne={mode:"daily",foes:n.foes,rules:n.rules,day:n,difficulty:"full"},yc({foes:n.foes,over:"Daily stand-up  \u2022  #"+n.number,name:ws(n.foes),rules:n.rules,tip:t?"You already attended. Your best today is "+bn(e.score)+". Try to look better.":"Everyone on the team gets this exact fight until midnight. Best score counts.",buttons:Jt(t?"Try again":"Attend","go")+(t?it("Share","share"):"")+it("Back","modes")},"Same fight, same rules, full-time pace for everyone",i.n>1?i.n+" days in a row":"")}function Sf(n){let e=(Wn.foes.length?ws(Wn.foes):"Nobody invited yet")+(Wn.rules.length?"  \u2022  "+Wn.rules.length+(Wn.rules.length>1?" conditions":" condition"):"  \u2022  No conditions"),t=P0(Wn,xc()||Wn.foes.includes("amir"),e);if(!n)return Nn("custom",t,"Copy the link and send it to someone who deserves it","");let i=document.activeElement?.dataset?.cmd;un.innerHTML=t,un.querySelector('[data-cmd="'+i+'"]')?.focus()}function S3(){let n=Xy;Ne={mode:"invite",foes:n.foes,rules:n.rules,difficulty:n.difficulty,beat:n.beat},yc({foes:n.foes,over:"You\u2019re invited  \u2022  Attendance required",name:ws(n.foes),rules:n.rules,tip:n.beat?"Whoever sent this scored "+bn(n.beat)+". Your calendar shows you\u2019re free.":"A colleague set this up especially for you. Your calendar shows you\u2019re free.",buttons:Jt("Accept","go")+it("Decline")},Mi[n.difficulty].name+" pace",n.beat?"Score to beat   "+bn(n.beat):"")}function Vy(n,e,t){let i=n.indexOf(e);i>=0?n.splice(i,1):(n.push(e),n.length>t&&n.shift())}async function Wy(n,e){try{Cf&&navigator.share?await navigator.share({text:n}):(await navigator.clipboard.writeText(n),Ft(e,"Copied!"))}catch(t){if(t?.name==="AbortError")return;let i=document.createElement("textarea");i.className="copy",i.readOnly=!0,i.value=n,e.after(i),i.focus(),i.select()}}function nv(n,e,t){let i=Ne.mode==="inbox",s=i?tt.director.wave:Ne.n;Nn("perks",L0(p0(Ne.seed,s,Ne.owned,i),{over:n,name:e,next:t,owned:Ne.owned}),dn?"":"1 \u2013 3  /  Pick one","")}function M3(n){if(!(Zt!=="perks"||!On[n])){if(Ne.owned.push(n),ti("upgrade",.6,1.2),Ne.mode==="inbox"){let e=tt,t=e.tune;return On[n].set(t),e.maxHP=t.maxHP,e.cap=t.cap,e.ammo=e.cap,e.hp=yi(e.maxHP,e.hp+(On[n].heal||0)),n==="bubbly"&&(e.charge=10),n==="fetch"&&(e.fetchIn=1),Mo(!0)}Ne.carry.hp+=On[n].heal||0,Ne.n++,Mo()}}var w3=()=>Ne.mode==="daily"?v0(Ne.day,Ne.last?.g||vn("daily"),Ne.last?.total||vn("daily").score):Xf({foes:Ne.foes,rules:Ne.rules||[],difficulty:Ne.difficulty||Ni},Ne.last?.total);function T3(n){let e=tt,{parts:t,total:i}=Lc(e),s=Ne.mode;if(ti(n?"upgrade":"crash",.75),s==="overtime"&&n){Ne.score+=i;let a=Ic(Ne.seed,Ne.n+1);return Ne.carry={hp:yi(e.maxHP,e.hp+14),charge:e.charge},nv("Shift "+Ne.n+" done  \u2022  +"+bn(i),"Pick a <span>perk</span>","<b>Next, shift "+a.n+":</b> "+ws(a.foes)+" "+a.rules.map(Zf).join(""))}if(s==="overtime"||s==="inbox"){let a=s==="inbox"?e.director.wave:Ne.n,c=Ne.score+(s==="inbox"?Rf(e.points):i),h=vn(s),u=h.score&&c>h.score;h.score>=c||Ln(s,{n:a,score:c}),Ne.last={g:e,total:c};let f=s==="inbox"?[["Reached wave",a],["Mail handled",e.director.read],["Best streak",e.bestStreak],["Perks",Ne.owned.length]]:[["Reached shift",a],["Shifts finished",a-1],["Perks",Ne.owned.length],["Near misses",e.grazes]];return Nn("loss over",Kf({art:s==="inbox"?2:0,over:s==="inbox"?"Inbox Zero":"Overtime",title:s==="inbox"?"Marked as <span>unread</span>":"Clocked <span>out</span>",quip:s==="inbox"?"You were removed from the thread. The thread continues.":rn[wi(e.boss.type)].loss,parts:f,total:c,record:u,scale:yi(5,Tf(a/(s==="inbox"?3:2))),buttons:Jt("Go again","mode-"+s)+it("Modes","modes")+it("Menu")}),"",h.n?"Best   "+(s==="inbox"?"Wave ":"Shift ")+Ks(h.n,a):""),Tm(s,c,(s==="inbox"?"Wave ":"Shift ")+a+" \u2022 "+ev())}Ne.last={g:e,total:i};let r=!1;if(s==="pairs"){let a=vn("pairs"),c=a[Ne.pair]||0;r=c>0&&i>c,n&&i>c&&Ln("pairs",{...a,[Ne.pair]:i})}if(s==="daily"){let{day:a}=Ne,c=vn("daily");r=c.key===a.key&&i>c.score,(c.key!==a.key||r)&&Ln("daily",{key:a.key,score:i,result:e.result,endTime:e.endTime,hp:e.hp});let h=vn("attendance");n&&h.last!==a.number&&Ln("attendance",{last:a.number,n:h.last===a.number-1?h.n+1:1})}let o=s==="pairs"&&n&&Ne.pair<ir.length-1?Jt("Next match","pair-"+(Ne.pair+1))+it("Rematch","retry"):Jt(n?"Rematch":"Retry","retry");Nn((n?"victory":"loss")+" over",Kf({foes:Ne.foes,over:s==="daily"?"Daily stand-up  \u2022  #"+Ne.day.number:s==="pairs"?"Double-booked":"Custom invite",title:n?"Meeting <span>adjourned</span>":"Motion <span>denied</span>",quip:n?rn[wi(e.boss.type)].ko:rn[wi(e.boss.type)].loss,parts:t,total:i,record:r,beat:Ne.beat,buttons:o+it(s==="daily"?"Share result":"Challenge a colleague","share")+it(s==="pairs"?"Matches":"Modes",s==="pairs"?"mode-pairs":"modes")+it("Menu")}),n?"KO in "+$s(e.endTime)+"   \u2022   "+e.grazes+" near misses":"Move sideways to dodge",qf[yi(5,Tf(e.promotions?5:e.style))]),s==="daily"&&Tm("daily-"+Ne.day.number,i,n?"KO in "+$s(e.endTime):"Did not survive")}function iv(n){if(Ne.mode!=="story")return T3(n);let e=tt.data,t=e.id,i=tt.endTime,s=Ir[t];if(n){if((!s||s>i)&&(Ir[t]=i,Ln("duels",Ir)),!vi){bi=Ys+1,Ln("round",bi);let a=vn("campaign");a[Ys]=Ks(a[Ys]||0,Lc(tt).total),Ln("campaign",a)}(ni===8||bi>=9)&&Ln("secret",!0)}ti(n?"upgrade":"crash",.75);let r=vi?ni<8?ni+1:-1:Ys<8?Ga[Ys+1]:-1,o=r>=0?Jt("Next \u2022 "+qn(rn[r].id),"nextboss"):ni===9?Jt("Game modes","modes"):vi?Jt("Episodes","choose"):Jt("Jesse\u2019s review","review");if(Nn(n?"victory":"loss",'<section class="result"><div class="spot">'+ss(t,n&&qr[t]?"-ko":"")+"</div><div>"+Hr(Nm(gc())+"   \u2022   "+e.room)+"<h2>"+qn(t)+(n?" <span>KO!</span>":" wins")+'</h2><p class="quip">'+(n?e.ko:e.loss)+'</p><p class="fine">'+(n?(s&&s>i?"Personal best   /   ":"")+$s(i)+"   \u2022   "+tt.hp+" HP left   \u2022   "+tt.parries+" counters   \u2022   "+tt.grazes+" near misses   \u2022   "+bn(Lc(tt).total)+" points":e.tip)+'</p><div class="row">'+(n?o:Jt("Retry","retry"))+it(n?"Rematch":"See intro",n?"retry":"intro")+(n?"":Lr())+(n&&vi&&ni===8?"":it("Episodes","choose"))+it("Menu")+"</div></div></section>",n?!vi&&Ys===9?"Campaign complete. The next one is in a different order":"Rival defeated":"Move sideways to dodge",Ha()+" / 9   DEFEATED"),n&&!vi){let a=Object.values(vn("campaign"));Tm("campaign",a.reduce((c,h)=>c+h,0),a.length+(a.length>1?" bosses":" boss")+" \u2022 "+ev())}}function A3(){Nn("review",'<section class="cinema"><div class="hline"><h2>9 bosses <span>down!</span></h2>'+Jt("Episode X",vi?"duel-9":"nextboss")+"</div>"+Pm()+'<div class="row">'+it("Main menu")+it("Pet Jesse","pet")+it("Game modes","modes")+Ky("jesse")+"</div></section>","Unlocked   /   Episode X: something in the server room woke up",vi?"":"One to go"),Lm("jesse"),ti("jesse",.83)}var Am=null;function E3(){Zy=performance.now(),Nn("crawl",N0,"",""),Am=Y1(un.querySelector("canvas"),{cue:ti,still:matchMedia("(prefers-reduced-motion:reduce)").matches,done(){Zt==="crawl"&&pc(0)}})}function vc(){if(!Dn||tt.result)return;let n=tt,e=Ne.mode==="overtime"||Ne.mode==="inbox",t=Ne.mode==="story",i=n.director?"the inbox":ws(n.living.map(s=>s.type));Nn("pause",'<div class="paused">'+Hr("On hold  /  "+n.data.room)+"<h2>Beat <span>"+i+'</span></h2><p class="tip">'+(n.director?"Green mail on a hook is phishing. Let it go past. Everything else, shoot.":n.boss.data.tip)+"</p>"+Dm()+'<div class="row">'+Jt("Resume","resume")+it("Sensitivity "+Rf(Js*100)+"%","sensitivity")+it(Cm(),"music")+(e?it("Clock out","quit"):it("Retry","retry"))+(t?it("Episodes","choose"):"")+it("Menu")+"</div></div>","Blue pads launch you. Gold pickups double damage for 6 seconds.")}function sv(n=!1){let e={play:ti,finish:iv},t=Ne.mode;if(t==="story")return new no(ni,e,{tune:f0(gc(),Ni,rn[ni].id),round:gc(),entrance:!n});if(t==="inbox")return new no(wi("yariv"),e,{foes:["yariv"],mode:t,seed:Ne.seed,tune:nr({difficulty:Ni})});if(t==="overtime"){let i=Ne.shift=Ic(Ne.seed,Ne.n);return new no(wi(i.foes[0]),e,{foes:i.foes,mode:t,tune:d0(i,Ne.owned,Ni),carry:Ne.carry||{}})}return new no(wi(Ne.foes[0]),e,{foes:Ne.foes,mode:t,tune:m0(Ne.foes,Ne.difficulty||Ni,Ne.rules)})}var R3=()=>{let n=Ne.mode,e=n==="overtime"?Ne.shift.rules:Ne.rules||[];return[n==="story"?Nm(gc()):n==="overtime"?"Overtime  /  Shift "+Ne.n:n==="inbox"?"Inbox Zero":n==="daily"?"Daily  #"+Ne.day.number:n==="pairs"?"Double-booked":"Custom invite",e]};function Mo(n=!1,e=!1){if(Mf=!0,!n)try{Zt!=="intro"&&Zt!=="briefing"&&(mc={}),tt=sv(e),ni=tt.level,dn&&(Zt==="intro"||Zt==="briefing")&&!tt.director&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(tt.introTime=.86),Ne.mode==="overtime"&&tt.pop("SHIFT "+Ne.n+"   /   "+ws(tt.foes.map(s=>s.type)).toUpperCase(),1.6),gm(tt),_f(tt)}catch(s){console.error(s),Nn("error",'<div><h2>Renderer offline</h2><p class="tip">Enable WebGL 2 in your browser and reload the page.</p>'+Jt("Menu","home")+"</div>");return}if(Et&&tt.foes.some(s=>s.type==="amir")&&So("amir-voice"),Df(),dn||rv(),Cr=null,_m.hidden=!0,Vn.hidden=!1,Zt="game",Dn=!0,!n){let s=tt.data,r=s.id==="yariv"?'<span class="duo">'+ss("yariv")+ss("jesse")+"</span>":ss(s.id);de("reveal").innerHTML=r+"<div><b>"+qn(s.id)+' &nbsp; / &nbsp; PHASE 2</b><h3 id="joke">'+s.enrage+'</h3><p id="punchline">'+(s.phaseTip||s.line)+"</p></div>",de("others").innerHTML=tt.foes.length>1?tt.foes.map(o=>'<div style="--color:'+o.data.color+'"><span>'+qn(o.type)+"</span><i></i></div>").join(""):""}let[t,i]=R3();de("stage").innerHTML=t+"<span>"+tt.data.room+"</span>",de("rules").innerHTML=i.map(Zf).join("")+(Ne.owned||[]).map(s=>'<span class="chip own" title="'+On[s].name+'">'+Gr(On[s].icon)+"</span>").join(""),Vn.classList.toggle("mail",!!tt.director),Vn.classList.toggle("crowd",tt.foes.length>1),n||(de("lastHP").style.transition="none",Di(de("lastHP"),1),Em=!1),Eo(),lv(),Rm=performance.now()}var Em=!1,Mf=!1;function C3(){Mf||setTimeout(()=>{if(!(Mf||Dn||!["intro","briefing"].includes(Zt))){Mf=!0;try{let n=sv();gm(n),_f(n)}catch{}}},420)}function wf(n){if(!n)return;If(),lt(275,640,.092,"square",.037);let[e,t]=n.split("-");switch(e){case"start":Qy();break;case"skip":pc(0);break;case"modes":km();break;case"scores":Hy(t);break;case"rename":{let i=document.createElement("div");i.className="post",i.innerHTML=$f(ji.name,"New name, from your next score"),i.querySelector(".btn").textContent="Save",un.querySelector(".post")?.remove(),un.querySelector(".row").before(i),i.querySelector("input").select(),i.firstChild.onsubmit=s=>{s.preventDefault();let r=i.querySelector("input").value;Ja(r).length>1&&(ji.name=r,Hy(un.querySelector(".tabs .on").dataset.cmd.slice(7)))};break}case"mode":Um(t);break;case"pair":b3(+t);break;case"perk":M3(t);break;case"face":Vy(Wn.foes,t,3),Sf(!0);break;case"rule":Vy(Wn.rules,t,12),Sf(!0);break;case"tempo":Wn.difficulty=t,Sf(!0);break;case"play":if(!Wn.foes.length)break;Ne={mode:"invite",foes:Wn.foes.slice(),rules:Wn.rules.slice(),difficulty:Wn.difficulty},Mo();break;case"copyinvite":Wn.foes.length&&Wy(Xf(Wn),un.querySelector("[data-cmd=copyinvite]"));break;case"share":Wy(w3(),un.querySelector("[data-cmd=share]"));break;case"quit":tt.result="lose",tt.endTime=tt.time,iv(!1);break;case"pace":{let i=Object.keys(Mi);Ni=i[(i.indexOf(Ni)+1)%i.length],Ln("difficulty",Ni),Ft(un.querySelector("[data-cmd=pace]"),"Pace: "+Mi[Ni].name),de("foot").textContent=Mi[Ni].blurb;break}case"continue":pc(bi);break;case"choose":$y();break;case"reels":wm(0);break;case"next":case"prev":wm(sr.indexOf(Cr.h)+(e==="next"?1:-1));break;case"pet":Cr&&(Cr.pet=1),ti("jesse",.9),de("foot").textContent="JESSE APPROVES   /   +1 GOOD HUMAN";break;case"duel":(+t<9||xc())&&Fa(+t,!0);break;case"nextboss":vi?Fa(ni+1,!0):pc(yi(9,Ys+1));break;case"intro":Fa(ni,vi);break;case"review":A3();break;case"go":Mo();break;case"retry":Mo(!1,!0);break;case"resume":Mo(!0);break;case"music":{if(_i)Jy();else{let i=[0,25,50,80,100];Zs=i[(i.indexOf(Zs)+1)%i.length],Ln("music",Zs),Ft(un.querySelector("[data-cmd=music]"),Cm())}break}case"sensitivity":{let i=[.35,.5,.7,1,1.35,1.7];Js=i[(i.indexOf(Js)+1)%i.length],Ln("sensitivity",Js),Ft(un.querySelector("[data-cmd=sensitivity]"),"Sensitivity "+Rf(Js*100)+"%");break}default:Im()}}un.addEventListener("click",n=>wf(n.target.closest("[data-cmd]")?.dataset.cmd));var xi={},fn={x:0,y:0,mx:0,my:0,turn:0,fire:!1,doDash:!1},Va=new wc,wo=!1,bf=!1;function rv(){if(!To.requestPointerLock||document.pointerLockElement||wo)return;wo=!0;let n=e=>{if(Dn&&!dn&&e?.name==="NotSupportedError")try{To.requestPointerLock()?.catch(()=>{wo=!1});return}catch{}wo=!1};try{To.requestPointerLock({unadjustedMovement:!0})?.catch(n)}catch(e){n(e)}}function Om(){Va.flush(fn,Js),tt.trigger(fn)}var _c=!1,Pr=null,Ro=null,Pf=0,Lf=0;function Df(){Va.reset(),Object.keys(xi).forEach(n=>delete xi[n]),_c=!1,Pr=Ro=null,Pf=Lf=0,fn.mx=fn.my=0,fn.doDash=fn.doJump=!1,de("stick").firstChild.style.transform=""}function I3(){Zt="intermission",Dn=!1,Sm(),Df(),document.pointerLockElement&&document.exitPointerLock(),de("advance").focus({preventScroll:!0})}function ov(){Zt!=="intermission"||!tt.cutIn||(Df(),tt.continueFight(),If(),lt(275,640,.092,"square",.037),Mo(!0))}de("advance").onclick=ov;de("pause").onclick=vc;document.addEventListener("keydown",n=>{if(!n.target.matches?.("input")){if(n.code==="KeyV"&&!n.repeat){de("audio").click();return}if(Zt==="intermission"){["Enter","NumpadEnter","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Enter"||n.code==="NumpadEnter")&&ov();return}if(!Dn){if(n.repeat)return;let e=[...un.querySelectorAll(".tile:not(:disabled)")];if(e.length){if(/^[0-9]$/.test(n.key)){e[(Number(n.key)+9)%10]?.click();return}let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.code];if(t){if(n.preventDefault(),!e.includes(document.activeElement)){e[0].focus();return}let i=document.activeElement.getBoundingClientRect(),s=1/0,r=null;for(let o of e){let a=o.getBoundingClientRect(),c=a.x+a.width/2-i.x-i.width/2,h=a.y+a.height/2-i.y-i.height/2,u=c*t[0]+h*t[1],f=Math.abs(c*t[1]+h*t[0]);u>9&&u+f*3<s&&(s=u+f*3,r=o)}r?.focus();return}}if(Zt==="crawl"&&["Enter","Space","Escape"].includes(n.code)){n.preventDefault(),wf("skip");return}if(n.code==="Escape")if(["pairs","custom","briefing"].includes(Zt))Zt==="briefing"&&Ne.mode==="pairs"?Um("pairs"):km();else{if(Zt==="perks")return;Zt==="pause"||Zt==="choose"&&un.querySelector("[data-cmd=resume]")?wf("resume"):Im()}else Zt==="gallery"&&["ArrowLeft","ArrowRight"].includes(n.code)?wf(n.code==="ArrowLeft"?"prev":"next"):n.code==="Enter"&&n.target.tagName!=="BUTTON"&&un.querySelector(".btn,.rival")?.click();return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat)switch(Yy(),xi[n.code]=!0,n.code){case"Escape":case"KeyP":vc();break;case"ShiftLeft":case"ShiftRight":fn.doDash=!0;break;case"Space":case"KeyJ":fn.doJump=!0;break;case"KeyF":Om();break;case"KeyQ":tt.ability();break;case"KeyE":tt.swap();break;case"KeyR":tt.refill();break;case"Digit1":case"Digit2":case"Digit3":tt.equip(Number(n.key)-1);break}}});document.addEventListener("keyup",n=>delete xi[n.code]);document.addEventListener("pointerlockerror",()=>{wo=!1});document.addEventListener("pointerlockchange",()=>{let n=bf;wo=!1,bf=document.pointerLockElement===To,Va.reset(),fn.mx=fn.my=0,bf&&(!Dn||dn)?document.exitPointerLock():n&&!bf&&Dn&&!dn&&vc()});document.addEventListener("visibilitychange",()=>{document.hidden&&vc(),Eo()});window.addEventListener("blur",()=>vc());"serviceWorker"in navigator&&!location.hostname.startsWith("127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});To.oncontextmenu=n=>n.preventDefault();document.addEventListener("pointerdown",Yy,!0);To.onpointerdown=n=>{Dn&&(n.pointerType==="mouse"&&!Cf?(n.button===2&&tt.swap(),n.button===0&&(_c=!0,Om()),dn&&(dn=!1,Vn.classList.remove("touch")),rv()):(n.clientX<innerWidth*.42&&Pr==null?(Pr=n.pointerId,zm(n)):Ro=n.pointerId,To.setPointerCapture(n.pointerId)))};var Ef={};function zm(n){let e=de("stick").getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=Ks(1,Math.hypot(t,i)/(.38*e.width));Pf=t/s/(.38*e.width),Lf=-i/s/(.38*e.width),de("stick").firstChild.style.transform="translate("+t/s+"px,"+i/s+"px)"}document.addEventListener("pointerdown",n=>{Ef[n.pointerId]=[n.clientX,n.clientY]},{capture:!0});document.addEventListener("pointermove",n=>{if(Dn){if(n.pointerType==="mouse"){if(dn||wo&&!document.pointerLockElement)return;let e=n.getCoalescedEvents?.();if(e?.length)for(let t of e)Va.move(t.movementX,t.movementY);else Va.move(n.movementX,n.movementY)}else if(Pr===n.pointerId)zm(n);else if(Ro===n.pointerId){let e=Ef[n.pointerId];if(!e)return;fn.mx+=(n.clientX-e[0])*3.6*Js/Ks(innerWidth,innerHeight*.71),fn.my+=(n.clientY-e[1])*1.18*Js/innerHeight,Ef[n.pointerId]=[n.clientX,n.clientY]}}});function av(n){delete Ef[n.pointerId],(n.pointerType==="mouse"||n.target===de("blast"))&&(_c=!1),Pr===n.pointerId&&(Pr=null,Pf=Lf=0,de("stick").firstChild.style.transform=""),Ro===n.pointerId&&(Ro=null)}document.addEventListener("pointerup",av);document.addEventListener("pointercancel",av);de("stick").onpointerdown=n=>{Pr=n.pointerId,n.target.setPointerCapture(Pr),zm(n)};de("blast").onpointerdown=n=>{Ro==null&&n.pointerType!=="mouse"&&(Ro=n.pointerId),n.target.setPointerCapture(n.pointerId),_c=!0,Om()};de("jump").onpointerdown=()=>fn.doJump=!0;de("dash").onpointerdown=()=>fn.doDash=!0;de("power").onpointerdown=()=>tt.ability();de("swap").onpointerdown=()=>tt.swap();function Ft(n,e){n.textContent!==e&&(n.textContent=e)}var Nf=n=>de(n).querySelector(".meter i"),P3=Nf("vitals"),L3=Nf("boss"),D3=Nf("skill"),N3=Nf("gun"),Di=(n,e)=>n.style.transform="scaleX("+e+")";function lv(){let n=tt,e=n.boss,t=n.director,i=n.foes.length>1,s=n.cutIn;de("rage").hidden===s&&(de("rage").hidden=!s,Vn.classList.toggle("intermission",s),s&&I3()),Ne.mode!=="story"&&Mm()!==Em&&(Em=Mm(),Eo());let r=de("stage").firstElementChild;t?Ft(r,t.rest>0&&t.wave?"Coffee break":t.left+" unread"):!i&&n.jesse?Ft(r,e.type==="yariv"?"Dodge Jesse  /  Hit Yariv":"Dodge Jesse too"):!i&&e.type==="gal"&&Ft(r,"Week "+Ks(1,e.week)+"  /  "+(e.reserve?"On base":"In office"));let o=n.foes.find(T=>T.wind>0&&!T.downAt),a=!!o,c=n.foes.flatMap(T=>T.zones),h=c.some(T=>Td(T,n.p)),u=t?t.size?t.left/t.size:0:e.hp/e.max;Ft(de("bossName"),t?t.wave?"Wave "+t.wave+"   /   "+t.title:"Checking for new mail\u2026":e.ghost&&(n.arrival||e.mode==="entrance")?"? ? ?":qn(e.type)+(e.type==="gal"?"  \u2022  "+(e.reserve?"MILUIM":"OFFICE"):"")+"   /   "+Math.ceil(100*u)+"%"),i&&[...de("others").children].forEach((T,M)=>{let I=n.foes[M];Di(T.lastElementChild,I.hp/I.max),T.className=I.downAt?"out":I===e?"on":""}),X1(n,de("cracks"),de("denied")),V1(n,de("sprint")),H1(n,de("radar"),fc()),W1(n,de("threats"),fc()),n.time>.025&&(de("lastHP").style.transition=""),Di(de("burn").firstElementChild,ag(e)),de("burn").classList.toggle("out",e.burnt>0),de("burn").hidden=!!t||!!e.small,Di(de("lastHP"),yi(1,u));let f=n.boost>0,d=n.tune.bolt,g=n.streak%d===d-1;Vn.classList.toggle("approach",!!n.introTime),Vn.classList.toggle("boosted",f),Vn.classList.toggle("knockout",n.result==="win"),Vn.classList.toggle("focus",n.focus>0),Vn.classList.toggle("critical",!!n.crit),Vn.classList.toggle("chargedShot",g),de("runner").classList.toggle("empty",!!n.dash),Di(de("runner").querySelector("i"),1-yi(1,n.dash/n.tune.dash)),Ft(de("dashStatus"),n.dash?"Dash "+$s(n.dash):dn?"Dash ready":"Shift  /  Dash"),Ft(de("altitude"),n.result?"":n.high?"2\xD7 DAMAGE   /   "+$s(n.high):n.sticky?"STICKY FLOOR":n.p.grounded?n.p.y>1?"HIGH GROUND":"":"AIRBORNE   /   +50%"),Ft(de("chain"),!n.result&&n.streak>=3?g?"POWER SHOT READY":n.streak+"\xD7   HIT STREAK":""),de("chain").style.opacity=yi(1,n.streakTime*4),de("chain").style.transform="skew(-8deg) scale("+(1+(e.hit||0)*.85)+")";let l=Br(n);Ft(de("rank"),qf[l]),Ft(de("points"),bn(n.points+(Ne.score||0))),Ft(de("times"),"x"+Yf(n).toFixed(2).replace(/0$/,"")),Di(de("flair").querySelector("i"),n.promoted?n.promoted/5:n.style-l),de("flair").dataset.rank=l,de("flair").style.scale=1+n.rankUp*.4,Di(L3,yi(1,u)),Di(P3,n.hp/n.maxHP),Di(D3,n.charge/10),Di(N3,n.ammo/n.cap),de("boss").classList.toggle("mad",!t&&e.enraged),de("hit").hidden=!n.hit,de("target").style.transform="translate(-50%,-50%) scale("+(1+n.recoil*(n.gun?.81:.31))+")";let x=Yc(n)||Qc(n);de("target").style.color=x?"#70fff6":n.onTarget()?"#ffdf42":"#fff",de("target").classList.toggle("lob",n.gun===2);let m=de("warning");if(m.hidden=!a,a){let T=o;Ft(m.firstChild,(i?qn(T.type)+"  \u2022  ":"")+T.label),m.dataset.caller!==(T.delegate||"")&&(m.dataset.caller=T.delegate||"",m.querySelector("img")?.remove(),T.delegate&&m.insertAdjacentHTML("beforeend",ss(T.delegate)));let M=T.zones.length?h?T.move==="cross"?"Dodge diagonally":"Move sideways":"Clear!":T.locked?"Now!":"Dodge the volley";["ruler","discs","return","serve","rally"].includes(T.move)&&(M="Shoot it back!"),T.move==="eggs"&&(M="Shoot the eggs!"),T.move==="papers"&&(M="Shoot the papers back!"),T.move==="prompt"&&(M="Keep strafing"),T.move==="horizon"&&(M="Jump the edge!"),["soda","bread","fetch"].includes(T.move)&&(M="Leave the circles"),T.move==="paperJam"&&(M="Slip between the pages"),T.move==="cans"&&(M="Keep moving"),T.move==="tasks"&&(M="Shoot the blue ones back!"),T.move==="hallucinate"&&(M="Dodge the solid ones"),T.move==="chairs"&&(M="Shoot the chairs!"),T.move==="stomp"&&(M="Jump!");let I=T.move==="papers"?"he":"en";m.firstChild.lang!==I&&(m.firstChild.lang=I),(T.reserve||T.move==="riff"||T.move==="solo")&&(M="Jump or strafe"),(T.move==="fill"||T.move==="encore")&&(M=h?"Keep moving":"Clear!"),Ft(m.children[1],M),m.classList.toggle("clear",M==="Clear!"),m.classList.toggle("now",!!T.locked),Di(m.children[2],T.wind/T.delay)}let p=n.talker||e,v=sh(Rn(n.p,p)-n.p.a),S=de("bubble");if(S.hidden=!n.talk||!!p.wind&&!(n.voiced>n.time)||!!p.downAt||Math.abs(v)>fc()*.95,!S.hidden){Ft(S,n.banter);let T=By(p),M=T.x<-.12?1:-1,I=innerWidth<=innerHeight,U=I?12:Math.min(23,14*innerHeight/innerWidth+5),z=50+50*T.x+U*M;S.classList.toggle("right",M>0),S.style.left=Ks(20,yi(80,z))+"%",S.style.top=Ks(23,yi(41,50-50*T.y-(I?6:1)))+"%"}let _=o||e,R=sh(Rn(n.p,_)-n.p.a),w=de("behind"),y=_.ghost?"? ? ?":qn(_.type);Ft(w,!t&&Math.abs(R)>fc()&&!n.result?R<0?"\u25C0  "+y:y+"  \u25B6":""),w.classList.toggle("left",R<0),de("blood").style.color=n.ouch?"#ff2025":"#39faf0",de("blood").style.opacity=n.ouch?n.ouch*2.4:n.shield?.33:n.rush?.25:h?.18:n.high?.12:0,h&&!n.shield&&!n.rush?de("blood").style.color="#ff2840":!n.ouch&&n.high&&(de("blood").style.color="#ffc21f"),Ft(de("pop"),n.result?n.result==="win"?"K.O.!":"DOWN!":n.popTime>0?n.banner:"");let b=n.time-n.began,N=n.arrival?dn?"Press fire to skip":"Click to skip":n.introTime?"Blue pads launch   \u2022   Gold tokens double damage":!n.rounds&&b<5?dn?"Drag Fire to aim and shoot":"Aim with mouse   \u2022   Click to fire":n.reload?"Reloading\u2026":x?"Fire to return!":!t&&Or(n)&&!n.onTarget()?Or(n)?.block.solid?"Jump to climb   /   Dash to flank":"Break cover for supplies":b<6&&!a?dn?"Jump over shots   /   Dash to counter":"Space   \u2022   Jump      /      Shift   \u2022   Dash":"",L=de("pounce");if(L.hidden=!n.jesse?.mark,!L.hidden){let T=!Vf(n);L.classList.toggle("clear",T),Ft(L.querySelector("span"),T?"Clear!":"Pounce \u2022 Dodge!"),Di(L.querySelector("i"),Ec(n.jesse))}let E=n.boss===n.sasson&&n.sasson.mode==="entrance"&&!n.result;Vn.classList.toggle("opening",E),Vn.classList.toggle("arriving",!!n.arrival),de("pop").classList.toggle("title",E&&n.banner[1]===" "),Ft(de("hint"),E||n.result||a||n.popTime||!L.hidden?"":N),Ft(de("hp"),n.hp+" HP"),Ft(de("gunname"),f?"Rapid "+Math.ceil(n.boost)+"s":["CC-9000","Panini","PDF-614"][n.gun]),Ft(de("ammo"),n.ammo+" / "+n.cap),Ft(de("ability"),n.shield?"Shield active":n.charge===10?dn?"Tap shield":"Q   \u2022   Shield ready":"Shield"),Ft(de("skill").children[1],n.shield?$s(n.shield):Rf(n.charge*10)+"%"),de("skill").classList.toggle("charged",n.charge===10||n.shield>0),de("vitals").classList.toggle("low",n.hp<n.maxHP*.34),de("power").style.opacity=n.charge===10?1:.52,de("dash").style.opacity=n.dash?.48:1,n.perkDue&&!n.result&&Dn&&(n.perkDue=!1,nv("Wave "+t.wave+" cleared","Pick a <span>perk</span>","<b>"+bn(n.points)+"</b> points so far"))}var Rm=0;function cv(n){requestAnimationFrame(cv);let e=yi(.1,Ks(1e-4,(n-Rm)/1e3));if(Rm=n,Cr&&jy(e),!!Dn){for(Va.flush(fn,Js),fn.x=+!!xi.KeyD-+!!xi.KeyA+Pf,fn.y=+!!(xi.KeyW||xi.ArrowUp)-+!!(xi.KeyS||xi.ArrowDown)+Lf,fn.turn=+!!xi.ArrowRight-+!!xi.ArrowLeft,fn.fire=!!(_c||xi.KeyF);Dn&&e>0;){let t=yi(e,.02);tt.step(t,fn),e-=t}Dn&&((!tt.cutIn||de("rage").hidden)&&_f(tt),lv())}}Promise.all([Uy,document.fonts.load("32px Impactful"),document.fonts.load("24px Display"),document.fonts.load("48px Hebrew","\u05DB\u05E9\u05E8\u05D5\u05EA")]).then(([n])=>{if(!n)throw new Error("Texture missing");let e=new URLSearchParams(location.search),t=e.get("cam");sr.includes(t)?wm(sr.indexOf(t)):(Xy=b0(e))?S3():e.has("daily")?tv():e.has("modes")?km():["overtime","inbox","pairs","custom"].includes(e.get("mode"))?Um(e.get("mode")):e.has("levels")?$y():is.includes(e.get("boss"))?Fa(is.indexOf(e.get("boss")),!0):e.get("boss")==="amir"&&xc()?Fa(9,!0):Im(),requestAnimationFrame(cv)}).catch(n=>{console.error(n),un.innerHTML='<div><h2>Paper jam</h2><p class="summary">Some game files failed to load. Check your connection and reload.</p></div>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
